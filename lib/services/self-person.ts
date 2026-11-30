/**
 * Self person service: the link between a user account and the Person
 * record that represents that user ("me").
 *
 * Issue #71, Option C (additive unification): the link is a nullable
 * User.selfPersonId column. Existing relationship storage
 * (Person.relationshipToUserId) is untouched; reads unify both sources.
 *
 * Resolution rules:
 * - An explicit link (set in Settings or by the migration backfill) wins,
 *   as long as the linked person still exists, belongs to the user and is
 *   not soft-deleted. A stale link is cleared.
 * - Otherwise, if exactly one non-deleted person has a relationship-to-user
 *   type named SELF, that person is linked lazily and the link persisted.
 * - Zero or multiple candidates means no link. Never auto-create a person.
 */

import { prisma } from '@/lib/prisma';
import { createModuleLogger } from '@/lib/logger';

const log = createModuleLogger('self-person-service');

export const SELF_RELATIONSHIP_TYPE_NAME = 'SELF';

export const personNameSelect = {
  id: true,
  name: true,
  surname: true,
  nickname: true,
  displayNameOverride: true,
} as const;

/**
 * IDs of people that claim to be the user via a SELF relationship type.
 * Pure query, no writes, so it is safe to call anywhere.
 */
export async function findSelfPersonCandidateIds(userId: string): Promise<string[]> {
  const candidates = await prisma.person.findMany({
    where: {
      userId,
      deletedAt: null,
      relationshipToUser: {
        deletedAt: null,
        name: { equals: SELF_RELATIONSHIP_TYPE_NAME, mode: 'insensitive' },
      },
    },
    select: { id: true },
    orderBy: { createdAt: 'asc' },
  });
  return candidates.map((person) => person.id);
}

/**
 * Resolve the user's self person id, applying the lazy backfill described
 * in the module comment. Returns null when there is no unambiguous self
 * person. Idempotent: once persisted, later calls return the stored link.
 */
export async function resolveSelfPersonId(userId: string): Promise<string | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { selfPersonId: true },
  });

  if (!user) {
    return null;
  }

  if (user.selfPersonId) {
    const linked = await prisma.person.findFirst({
      where: { id: user.selfPersonId, userId, deletedAt: null },
      select: { id: true },
    });
    if (linked) {
      return linked.id;
    }
    // Stale link (person deleted, trashed or no longer owned). Clear it and
    // fall through to candidate resolution.
    await prisma.user.update({
      where: { id: userId },
      data: { selfPersonId: null },
      select: { id: true },
    });
  }

  const candidates = await findSelfPersonCandidateIds(userId);
  if (candidates.length !== 1) {
    if (candidates.length > 1) {
      log.warn(
        { userId, candidateCount: candidates.length },
        'Multiple SELF people found; leaving self person unlinked',
      );
    }
    return null;
  }

  const selfPersonId = candidates[0];
  await prisma.user.update({
    where: { id: userId },
    data: { selfPersonId },
    select: { id: true },
  });
  return selfPersonId;
}

/**
 * Set or clear the explicit self person link. The caller is responsible
 * for validating that a non-null personId belongs to the user and is not
 * soft-deleted.
 */
export async function setSelfPersonId(
  userId: string,
  selfPersonId: string | null,
): Promise<void> {
  await prisma.user.update({
    where: { id: userId },
    data: { selfPersonId },
    select: { id: true },
  });
}

/**
 * The graph node id representing the user: the linked self person when
 * there is one, otherwise the synthetic user node id used historically.
 */
export function userNodeId(userId: string, selfPersonId: string | null): string {
  return selfPersonId ?? `user-${userId}`;
}
