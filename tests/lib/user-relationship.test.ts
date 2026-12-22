import { describe, it, expect, beforeEach, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  userFindUnique: vi.fn(),
  userUpdate: vi.fn(),
  personFindFirst: vi.fn(),
  personCreate: vi.fn(),
  relationshipFindFirst: vi.fn(),
  relationshipFindMany: vi.fn(),
  relationshipCreate: vi.fn(),
  relationshipUpdateMany: vi.fn(),
  relationshipTypeFindFirst: vi.fn(),
  queryRaw: vi.fn(),
  transaction: vi.fn(),
  db: null as unknown,
}));

vi.mock('@/lib/prisma', () => {
  const db = {
    user: { findUnique: mocks.userFindUnique, update: mocks.userUpdate },
    person: { findFirst: mocks.personFindFirst, create: mocks.personCreate },
    relationship: {
      findFirst: mocks.relationshipFindFirst,
      findMany: mocks.relationshipFindMany,
      create: mocks.relationshipCreate,
      updateMany: mocks.relationshipUpdateMany,
    },
    relationshipType: { findFirst: mocks.relationshipTypeFindFirst },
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
  setUserRelationship,
  getDerivedRelationshipToUserId,
  attachDerivedRelationshipToUser,
} from '@/lib/services/user-relationship';

const SELF = 'person-self';
const PERSON = 'person-1';

function linkSelf() {
  mocks.userFindUnique.mockResolvedValue({ selfPersonId: SELF });
  mocks.personFindFirst.mockResolvedValue({ id: SELF });
}

describe('setUserRelationship', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.transaction.mockImplementation(
      async (fn: (tx: unknown) => Promise<unknown>) => fn(mocks.db),
    );
    mocks.queryRaw.mockResolvedValue([]);
    mocks.userUpdate.mockResolvedValue({ id: 'user-1' });
    mocks.relationshipCreate.mockResolvedValue({ id: 'rel-new' });
    mocks.relationshipUpdateMany.mockResolvedValue({ count: 0 });
  });

  it('stores the relationship as a row pair with the self person, primary direction first', async () => {
    linkSelf();
    mocks.relationshipTypeFindFirst.mockResolvedValue({
      id: 'type-child',
      inverseId: 'type-parent',
    });

    await setUserRelationship('user-1', PERSON, 'type-child');

    expect(mocks.transaction).toHaveBeenCalled();
    expect(mocks.relationshipCreate).toHaveBeenCalledTimes(2);
    expect(mocks.relationshipCreate).toHaveBeenNthCalledWith(1, {
      data: { personId: PERSON, relatedPersonId: SELF, relationshipTypeId: 'type-child' },
    });
    expect(mocks.relationshipCreate).toHaveBeenNthCalledWith(2, {
      data: { personId: SELF, relatedPersonId: PERSON, relationshipTypeId: 'type-parent' },
    });
  });

  it('falls back to the same type for the inverse row when the type has no inverse', async () => {
    linkSelf();
    mocks.relationshipTypeFindFirst.mockResolvedValue({ id: 'type-friend', inverseId: null });

    await setUserRelationship('user-1', PERSON, 'type-friend');

    expect(mocks.relationshipCreate).toHaveBeenNthCalledWith(2, {
      data: { personId: SELF, relatedPersonId: PERSON, relationshipTypeId: 'type-friend' },
    });
  });

  it('replaces any existing rows between the person and the self person', async () => {
    linkSelf();
    mocks.relationshipTypeFindFirst.mockResolvedValue({ id: 'type-friend', inverseId: null });

    await setUserRelationship('user-1', PERSON, 'type-friend');

    expect(mocks.relationshipUpdateMany).toHaveBeenCalledWith({
      where: {
        deletedAt: null,
        OR: [
          { personId: PERSON, relatedPersonId: SELF },
          { personId: SELF, relatedPersonId: PERSON },
        ],
      },
      data: { deletedAt: expect.any(Date) },
    });
  });

  it('creates a self person on demand when none is linked', async () => {
    mocks.userFindUnique
      .mockResolvedValueOnce({ selfPersonId: null })
      .mockResolvedValueOnce({ selfPersonId: null })
      .mockResolvedValueOnce({ name: 'Test User' });
    mocks.personCreate.mockResolvedValue({ id: 'person-created-self' });
    mocks.relationshipTypeFindFirst.mockResolvedValue({ id: 'type-friend', inverseId: null });

    await setUserRelationship('user-1', PERSON, 'type-friend');

    expect(mocks.personCreate).toHaveBeenCalledWith({
      data: { userId: 'user-1', name: 'Test User' },
      select: { id: true },
    });
    expect(mocks.relationshipCreate).toHaveBeenNthCalledWith(1, {
      data: {
        personId: PERSON,
        relatedPersonId: 'person-created-self',
        relationshipTypeId: 'type-friend',
      },
    });
  });

  it('clears the rows when the type is null', async () => {
    linkSelf();

    await setUserRelationship('user-1', PERSON, null);

    expect(mocks.relationshipUpdateMany).toHaveBeenCalledTimes(1);
    expect(mocks.relationshipCreate).not.toHaveBeenCalled();
  });

  it('does nothing for the self person itself', async () => {
    linkSelf();

    await setUserRelationship('user-1', SELF, 'type-friend');

    expect(mocks.relationshipCreate).not.toHaveBeenCalled();
    expect(mocks.relationshipUpdateMany).not.toHaveBeenCalled();
  });

  it('throws for an unknown relationship type', async () => {
    linkSelf();
    mocks.relationshipTypeFindFirst.mockResolvedValue(null);

    await expect(setUserRelationship('user-1', PERSON, 'type-nope')).rejects.toThrow(
      'Relationship type not found',
    );
    expect(mocks.relationshipCreate).not.toHaveBeenCalled();
  });
});

describe('getDerivedRelationshipToUserId', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('derives the type from the stored row to the self person', async () => {
    linkSelf();
    mocks.relationshipFindFirst.mockResolvedValue({ relationshipTypeId: 'type-child' });

    await expect(getDerivedRelationshipToUserId('user-1', PERSON)).resolves.toBe('type-child');
    expect(mocks.relationshipFindFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ personId: PERSON, relatedPersonId: SELF }),
      }),
    );
  });

  it('returns null when there is no row', async () => {
    linkSelf();
    mocks.relationshipFindFirst.mockResolvedValue(null);

    await expect(getDerivedRelationshipToUserId('user-1', PERSON)).resolves.toBeNull();
  });

  it('returns null when no self person is linked', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: null });

    await expect(getDerivedRelationshipToUserId('user-1', PERSON)).resolves.toBeNull();
    expect(mocks.relationshipFindFirst).not.toHaveBeenCalled();
  });
});

describe('attachDerivedRelationshipToUser', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('overwrites both fields from the stored rows', async () => {
    linkSelf();
    const friendType = { id: 'type-friend', name: 'FRIEND', label: 'Friend' };
    mocks.relationshipFindMany.mockResolvedValue([
      { personId: PERSON, relationshipType: friendType },
    ]);

    const people: Array<{
      id: string;
      relationshipToUserId?: string | null;
      relationshipToUser?: unknown;
    }> = [
      { id: PERSON, relationshipToUserId: 'stale', relationshipToUser: null },
      { id: 'person-2', relationshipToUserId: 'stale', relationshipToUser: null },
    ];

    await attachDerivedRelationshipToUser('user-1', people);

    expect(people[0].relationshipToUserId).toBe('type-friend');
    expect(people[0].relationshipToUser).toEqual(friendType);
    expect(people[1].relationshipToUserId).toBeNull();
    expect(people[1].relationshipToUser).toBeNull();
  });

  it('nulls both fields when no self person is linked', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: null });

    const people: Array<{
      id: string;
      relationshipToUserId?: string | null;
      relationshipToUser?: unknown;
    }> = [{ id: PERSON, relationshipToUserId: 'stale', relationshipToUser: { id: 'x' } }];

    await attachDerivedRelationshipToUser('user-1', people);

    expect(people[0].relationshipToUserId).toBeNull();
    expect(people[0].relationshipToUser).toBeNull();
    expect(mocks.relationshipFindMany).not.toHaveBeenCalled();
  });
});
