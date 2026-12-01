/**
 * Self person service: the link between a user account and the Person
 * record that represents that user ("me").
 *
 * Issue #71: the link is the nullable User.selfPersonId column, and a
 * person's relationship to the user is an ordinary Relationship row
 * between that person and the self person (see
 * lib/services/user-relationship.ts). Person.relationshipToUserId is
 * no longer written by the application; a data migration converted the
 * stored values into rows.
 *
 * Reads are pure: getSelfPersonId only looks the link up and validates
 * that the linked person still exists, belongs to the user and is not
 * soft-deleted. It never writes and never guesses a self person from
 * relationship data. The link changes only through explicit writes:
 * setSelfPersonId (Settings / the self-person API), ensureSelfPersonId
 * (write paths that need a self person to attach a relationship to),
 * and deletePerson, which clears the link when the linked person is
 * soft-deleted.
 */

import { prisma } from '@/lib/prisma';

export const personNameSelect = {
  id: true,
  name: true,
  surname: true,
  nickname: true,
  displayNameOverride: true,
} as const;

/**
 * The user's linked self person id, or null when there is no valid
 * link. Pure query, no writes, so it is safe to call from GET handlers.
 * A stale link (person soft-deleted or no longer owned) reads as null;
 * it is cleared on the write paths, not here.
 */
export async function getSelfPersonId(userId: string): Promise<string | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { selfPersonId: true },
  });

  if (!user?.selfPersonId) {
    return null;
  }

  const linked = await prisma.person.findFirst({
    where: { id: user.selfPersonId, userId, deletedAt: null },
    select: { id: true },
  });

  return linked?.id ?? null;
}

/**
 * Set or clear the explicit self person link. The caller is responsible
 * for validating that a non-null personId belongs to the user and is
 * not soft-deleted.
 *
 * Linking a person also settles their relationship to the user: any
 * Person.relationshipToUserId value they still carry is cleared, and
 * relationship rows between them and the previous self person are
 * removed, because a person cannot be related to themself.
 */
export async function setSelfPersonId(
  userId: string,
  selfPersonId: string | null,
): Promise<void> {
  if (selfPersonId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { selfPersonId: true },
    });
    const previousSelfPersonId = user?.selfPersonId ?? null;

    await prisma.person.update({
      where: { id: selfPersonId },
      data: { relationshipToUserId: null },
    });

    if (previousSelfPersonId && previousSelfPersonId !== selfPersonId) {
      await prisma.relationship.updateMany({
        where: {
          deletedAt: null,
          OR: [
            { personId: selfPersonId, relatedPersonId: previousSelfPersonId },
            { personId: previousSelfPersonId, relatedPersonId: selfPersonId },
          ],
        },
        data: { deletedAt: new Date() },
      });
    }
  }

  await prisma.user.update({
    where: { id: userId },
    data: { selfPersonId },
    select: { id: true },
  });
}

/**
 * Return the user's self person id, creating and linking a self person
 * first when none is linked. Write paths only: this is the on-demand
 * creation the data model relies on instead of guessing from
 * relationship data at read time. The created person is named after
 * the user record.
 */
export async function ensureSelfPersonId(userId: string): Promise<string> {
  const existing = await getSelfPersonId(userId);
  if (existing) {
    return existing;
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true },
  });

  if (!user) {
    throw new Error(`Cannot create a self person for unknown user ${userId}`);
  }

  const person = await prisma.person.create({
    data: { userId, name: user.name },
    select: { id: true },
  });

  await prisma.user.update({
    where: { id: userId },
    data: { selfPersonId: person.id },
    select: { id: true },
  });

  return person.id;
}

/**
 * The graph node id representing the user: the linked self person when
 * there is one, otherwise the synthetic user node id used historically.
 */
export function userNodeId(userId: string, selfPersonId: string | null): string {
  return selfPersonId ?? `user-${userId}`;
}
