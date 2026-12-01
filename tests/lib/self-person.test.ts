import { describe, it, expect, beforeEach, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  userFindUnique: vi.fn(),
  userUpdate: vi.fn(),
  userUpdateMany: vi.fn(),
  personFindFirst: vi.fn(),
  personCreate: vi.fn(),
  personUpdate: vi.fn(),
  relationshipUpdateMany: vi.fn(),
}));

vi.mock('@/lib/prisma', () => ({
  prisma: {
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
    relationship: { updateMany: mocks.relationshipUpdateMany },
  },
}));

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
    mocks.userUpdate.mockResolvedValue({ id: 'user-1' });
    mocks.personUpdate.mockResolvedValue({ id: 'person-1' });
    mocks.relationshipUpdateMany.mockResolvedValue({ count: 2 });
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
  });

  it('removes relationship rows between the new self person and the previous one', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-old-self' });

    await setSelfPersonId('user-1', 'person-1');

    expect(mocks.relationshipUpdateMany).toHaveBeenCalledWith({
      where: {
        deletedAt: null,
        OR: [
          { personId: 'person-1', relatedPersonId: 'person-old-self' },
          { personId: 'person-old-self', relatedPersonId: 'person-1' },
        ],
      },
      data: { deletedAt: expect.any(Date) },
    });
  });

  it('does not touch relationship rows when relinking the same person', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-1' });

    await setSelfPersonId('user-1', 'person-1');

    expect(mocks.relationshipUpdateMany).not.toHaveBeenCalled();
  });

  it('unlinks with null without touching people or relationships', async () => {
    await setSelfPersonId('user-1', null);

    expect(mocks.personUpdate).not.toHaveBeenCalled();
    expect(mocks.relationshipUpdateMany).not.toHaveBeenCalled();
    expect(mocks.userUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ data: { selfPersonId: null } }),
    );
  });
});

describe('ensureSelfPersonId', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.userUpdate.mockResolvedValue({ id: 'user-1' });
  });

  it('returns the existing valid link without creating anyone', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-self' });
    mocks.personFindFirst.mockResolvedValue({ id: 'person-self' });

    await expect(ensureSelfPersonId('user-1')).resolves.toBe('person-self');
    expect(mocks.personCreate).not.toHaveBeenCalled();
  });

  it('creates a self person named after the user and links it', async () => {
    mocks.userFindUnique
      .mockResolvedValueOnce({ selfPersonId: null })
      .mockResolvedValueOnce({ name: 'Test User' });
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
});
