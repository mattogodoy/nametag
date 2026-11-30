import { describe, it, expect, beforeEach, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  userFindUnique: vi.fn(),
  userUpdate: vi.fn(),
  personFindMany: vi.fn(),
  personFindFirst: vi.fn(),
}));

vi.mock('@/lib/prisma', () => ({
  prisma: {
    user: { findUnique: mocks.userFindUnique, update: mocks.userUpdate },
    person: { findMany: mocks.personFindMany, findFirst: mocks.personFindFirst },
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
  findSelfPersonCandidateIds,
  resolveSelfPersonId,
} from '@/lib/services/self-person';

describe('self-person service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.userUpdate.mockResolvedValue({ id: 'user-1' });
  });

  it('finds candidates through the SELF relationship type, soft-delete filtered', async () => {
    mocks.personFindMany.mockResolvedValue([{ id: 'person-self' }]);

    await expect(findSelfPersonCandidateIds('user-1')).resolves.toEqual(['person-self']);
    expect(mocks.personFindMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          userId: 'user-1',
          deletedAt: null,
          relationshipToUser: expect.objectContaining({ deletedAt: null }),
        }),
      }),
    );
  });

  it('returns an explicit link that is still valid, without touching candidates', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-self' });
    mocks.personFindFirst.mockResolvedValue({ id: 'person-self' });

    await expect(resolveSelfPersonId('user-1')).resolves.toBe('person-self');
    expect(mocks.personFindMany).not.toHaveBeenCalled();
    expect(mocks.userUpdate).not.toHaveBeenCalled();
  });

  it('clears a stale link and falls through to candidate resolution', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-gone' });
    mocks.personFindFirst.mockResolvedValue(null);
    mocks.personFindMany.mockResolvedValue([{ id: 'person-self' }]);

    await expect(resolveSelfPersonId('user-1')).resolves.toBe('person-self');
    expect(mocks.userUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ data: { selfPersonId: null } }),
    );
    expect(mocks.userUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ data: { selfPersonId: 'person-self' } }),
    );
  });

  it('persists the link when exactly one candidate exists (lazy backfill)', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: null });
    mocks.personFindMany.mockResolvedValue([{ id: 'person-self' }]);

    await expect(resolveSelfPersonId('user-1')).resolves.toBe('person-self');
    expect(mocks.userUpdate).toHaveBeenCalledTimes(1);
  });

  it('leaves the link unset with zero candidates', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: null });
    mocks.personFindMany.mockResolvedValue([]);

    await expect(resolveSelfPersonId('user-1')).resolves.toBeNull();
    expect(mocks.userUpdate).not.toHaveBeenCalled();
  });

  it('leaves the link unset with multiple candidates (ambiguous)', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: null });
    mocks.personFindMany.mockResolvedValue([{ id: 'person-a' }, { id: 'person-b' }]);

    await expect(resolveSelfPersonId('user-1')).resolves.toBeNull();
    expect(mocks.userUpdate).not.toHaveBeenCalled();
  });

  it('returns null for an unknown user', async () => {
    mocks.userFindUnique.mockResolvedValue(null);
    await expect(resolveSelfPersonId('user-404')).resolves.toBeNull();
  });
});
