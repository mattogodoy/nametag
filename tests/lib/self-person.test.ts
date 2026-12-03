import { describe, it, expect, beforeEach, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  userFindUnique: vi.fn(),
  userUpdate: vi.fn(),
  userUpdateMany: vi.fn(),
  personFindFirst: vi.fn(),
  personCreate: vi.fn(),
  personUpdate: vi.fn(),
  relationshipFindMany: vi.fn(),
  relationshipFindFirst: vi.fn(),
  relationshipUpdate: vi.fn(),
  relationshipUpdateMany: vi.fn(),
  queryRaw: vi.fn(),
  transaction: vi.fn(),
  db: null as unknown,
}));

vi.mock('@/lib/prisma', () => {
  const db = {
    user: {
      findUnique: mocks.userFindUnique,
      update: mocks.userUpdate,
      updateMany: mocks.userUpdateMany,
    },
    person: {
      findFirst: mocks.personFindFirst,
      create: mocks.personCreate,
      update: mocks.personUpdate,
    },
    relationship: {
      findMany: mocks.relationshipFindMany,
      findFirst: mocks.relationshipFindFirst,
      update: mocks.relationshipUpdate,
      updateMany: mocks.relationshipUpdateMany,
    },
    $queryRaw: mocks.queryRaw,
  };
  mocks.db = db;
  return {
    prisma: {
      ...db,
      $transaction: mocks.transaction,
    },
  };
});

vi.mock('@/lib/logger', () => ({
  createModuleLogger: vi.fn(() => ({
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  })),
}));

import {
  getSelfPersonId,
  setSelfPersonId,
  ensureSelfPersonId,
} from '@/lib/services/self-person';

describe('getSelfPersonId', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns a valid explicit link', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-self' });
    mocks.personFindFirst.mockResolvedValue({ id: 'person-self' });

    await expect(getSelfPersonId('user-1')).resolves.toBe('person-self');
  });

  it('is a pure read: it never writes, even for a stale link', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-gone' });
    mocks.personFindFirst.mockResolvedValue(null);

    await expect(getSelfPersonId('user-1')).resolves.toBeNull();
    expect(mocks.userUpdate).not.toHaveBeenCalled();
    expect(mocks.userUpdateMany).not.toHaveBeenCalled();
    expect(mocks.personUpdate).not.toHaveBeenCalled();
    expect(mocks.personCreate).not.toHaveBeenCalled();
  });

  it('returns null when no link is stored', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: null });

    await expect(getSelfPersonId('user-1')).resolves.toBeNull();
    expect(mocks.personFindFirst).not.toHaveBeenCalled();
  });

  it('returns null for an unknown user', async () => {
    mocks.userFindUnique.mockResolvedValue(null);
    await expect(getSelfPersonId('user-404')).resolves.toBeNull();
  });
});

describe('setSelfPersonId', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.transaction.mockImplementation(
      async (fn: (tx: unknown) => Promise<unknown>) => fn(mocks.db),
    );
    mocks.userUpdate.mockResolvedValue({ id: 'user-1' });
    mocks.personUpdate.mockResolvedValue({ id: 'person-1' });
    mocks.relationshipFindMany.mockResolvedValue([]);
    mocks.relationshipFindFirst.mockResolvedValue(null);
    mocks.relationshipUpdate.mockResolvedValue({ id: 'rel' });
    mocks.relationshipUpdateMany.mockResolvedValue({ count: 0 });
  });

  it('links a person and clears their stored relationship to the user', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: null });

    await setSelfPersonId('user-1', 'person-1');

    expect(mocks.personUpdate).toHaveBeenCalledWith({
      where: { id: 'person-1' },
      data: { relationshipToUserId: null },
    });
    expect(mocks.userUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ data: { selfPersonId: 'person-1' } }),
    );
    expect(mocks.relationshipFindMany).not.toHaveBeenCalled();
  });

  it('does not touch relationship rows when relinking the same person', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-1' });

    await setSelfPersonId('user-1', 'person-1');

    expect(mocks.relationshipFindMany).not.toHaveBeenCalled();
    expect(mocks.relationshipUpdate).not.toHaveBeenCalled();
  });

  it('unlinks with null without touching people or relationships', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-1' });

    await setSelfPersonId('user-1', null);

    expect(mocks.personUpdate).not.toHaveBeenCalled();
    expect(mocks.relationshipFindMany).not.toHaveBeenCalled();
    expect(mocks.relationshipUpdate).not.toHaveBeenCalled();
    expect(mocks.userUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ data: { selfPersonId: null } }),
    );
  });

  describe('switching the self person', () => {
    interface Row {
      id: string;
      personId: string;
      relatedPersonId: string;
      relationshipTypeId: string | null;
      deletedAt: Date | null;
    }

    const OLD = 'person-old-self';
    const NEW = 'person-new-self';
    let rows: Row[];

    const liveRows = () => rows.filter((r) => r.deletedAt === null);
    const rowBetween = (personId: string, relatedPersonId: string) =>
      liveRows().find(
        (r) => r.personId === personId && r.relatedPersonId === relatedPersonId,
      );

    beforeEach(() => {
      rows = [
        // Person X is the user's friend (pair anchored at the old self).
        { id: 'r1', personId: 'person-x', relatedPersonId: OLD, relationshipTypeId: 'type-friend', deletedAt: null },
        { id: 'r2', personId: OLD, relatedPersonId: 'person-x', relationshipTypeId: 'type-friend', deletedAt: null },
        // Person Y is the user's child (pair anchored at the old self).
        { id: 'r3', personId: 'person-y', relatedPersonId: OLD, relationshipTypeId: 'type-child', deletedAt: null },
        { id: 'r4', personId: OLD, relatedPersonId: 'person-y', relationshipTypeId: 'type-parent', deletedAt: null },
        // The new self person is related to the old one; those rows
        // cannot survive the switch (a person cannot relate to themself).
        { id: 'r5', personId: NEW, relatedPersonId: OLD, relationshipTypeId: 'type-friend', deletedAt: null },
        { id: 'r6', personId: OLD, relatedPersonId: NEW, relationshipTypeId: 'type-friend', deletedAt: null },
        // Person X already has a pair with the new self person, so the
        // rows anchored at the old self must not be duplicated.
        { id: 'r7', personId: 'person-x', relatedPersonId: NEW, relationshipTypeId: 'type-friend', deletedAt: null },
        { id: 'r8', personId: NEW, relatedPersonId: 'person-x', relationshipTypeId: 'type-friend', deletedAt: null },
        // An unrelated pair that does not involve the old self person.
        { id: 'r9', personId: 'person-x', relatedPersonId: 'person-y', relationshipTypeId: 'type-sibling', deletedAt: null },
      ];

      mocks.userFindUnique.mockResolvedValue({ selfPersonId: OLD });
      mocks.relationshipFindMany.mockImplementation(
        async (args: { where: { OR: Array<Record<string, string>> } }) => {
          const anchor = args.where.OR[0].personId;
          return liveRows().filter(
            (r) => r.personId === anchor || r.relatedPersonId === anchor,
          );
        },
      );
      mocks.relationshipFindFirst.mockImplementation(
        async (args: {
          where: { id: { not: string }; personId: string; relatedPersonId: string };
        }) => {
          const { id, personId, relatedPersonId } = args.where;
          return (
            liveRows().find(
              (r) =>
                r.id !== id.not &&
                r.personId === personId &&
                r.relatedPersonId === relatedPersonId,
            ) ?? null
          );
        },
      );
      mocks.relationshipUpdate.mockImplementation(
        async (args: {
          where: { id: string };
          data: Partial<Row>;
        }) => {
          const row = rows.find((r) => r.id === args.where.id);
          if (row) Object.assign(row, args.data);
          return row;
        },
      );
    });

    it('moves the relationships to the user to the new self person', async () => {
      await setSelfPersonId('user-1', NEW);

      expect(mocks.userUpdate).toHaveBeenCalledWith(
        expect.objectContaining({ data: { selfPersonId: NEW } }),
      );

      // No live row still points at the old self person.
      expect(
        liveRows().filter(
          (r) => r.personId === OLD || r.relatedPersonId === OLD,
        ),
      ).toEqual([]);

      // Y's relationship to the user survived the switch, in both
      // directions and with its types intact.
      expect(rowBetween('person-y', NEW)?.relationshipTypeId).toBe('type-child');
      expect(rowBetween(NEW, 'person-y')?.relationshipTypeId).toBe('type-parent');

      // X's relationship to the user also survived, via the pair that
      // already existed with the new self person; the moved rows were
      // removed instead of duplicated.
      expect(rowBetween('person-x', NEW)?.id).toBe('r7');
      expect(rowBetween(NEW, 'person-x')?.id).toBe('r8');
      expect(rows.find((r) => r.id === 'r1')?.deletedAt).toBeInstanceOf(Date);
      expect(rows.find((r) => r.id === 'r2')?.deletedAt).toBeInstanceOf(Date);

      // Rows between the old and the new self person were removed.
      expect(rows.find((r) => r.id === 'r5')?.deletedAt).toBeInstanceOf(Date);
      expect(rows.find((r) => r.id === 'r6')?.deletedAt).toBeInstanceOf(Date);

      // The unrelated pair was not touched.
      expect(rows.find((r) => r.id === 'r9')?.deletedAt).toBeNull();
    });
  });
});

describe('ensureSelfPersonId', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.transaction.mockImplementation(
      async (fn: (tx: unknown) => Promise<unknown>) => fn(mocks.db),
    );
    mocks.queryRaw.mockResolvedValue([]);
    mocks.userUpdate.mockResolvedValue({ id: 'user-1' });
  });

  it('returns the existing valid link without creating anyone', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-self' });
    mocks.personFindFirst.mockResolvedValue({ id: 'person-self' });

    await expect(ensureSelfPersonId('user-1')).resolves.toBe('person-self');
    expect(mocks.personCreate).not.toHaveBeenCalled();
    expect(mocks.transaction).not.toHaveBeenCalled();
  });

  it('creates a self person named after the user and links it', async () => {
    mocks.userFindUnique
      .mockResolvedValueOnce({ selfPersonId: null })
      .mockResolvedValueOnce({ name: 'Test User', selfPersonId: null });
    mocks.personCreate.mockResolvedValue({ id: 'person-new-self' });

    await expect(ensureSelfPersonId('user-1')).resolves.toBe('person-new-self');
    expect(mocks.personCreate).toHaveBeenCalledWith({
      data: { userId: 'user-1', name: 'Test User' },
      select: { id: true },
    });
    expect(mocks.userUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ data: { selfPersonId: 'person-new-self' } }),
    );
  });

  it('returns a link created concurrently instead of creating a second self person', async () => {
    mocks.userFindUnique
      .mockResolvedValueOnce({ selfPersonId: null })
      .mockResolvedValueOnce({ name: 'Test User', selfPersonId: 'person-raced' });
    mocks.personFindFirst.mockResolvedValue({ id: 'person-raced' });

    await expect(ensureSelfPersonId('user-1')).resolves.toBe('person-raced');
    expect(mocks.personCreate).not.toHaveBeenCalled();
  });

  it('throws for an unknown user', async () => {
    mocks.userFindUnique.mockResolvedValue(null);

    await expect(ensureSelfPersonId('user-404')).rejects.toThrow(
      'Cannot create a self person for unknown user user-404',
    );
    expect(mocks.personCreate).not.toHaveBeenCalled();
  });
});
