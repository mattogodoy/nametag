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
 *
 * Because relationships to the user are rows anchored at the self
 * person, setSelfPersonId moves those rows when the link switches to
 * a different person: every row that pointed at the previous self
 * person is re-pointed at the new one, so the relationships survive
 * the switch. Rows that cannot move (they would relate the new self
 * person to themself, or the same direction already has a live row)
 * are removed instead of duplicated.
 */

import { prisma } from '@/lib/prisma';
import { lockUserRow } from '@/lib/db/user-lock';
import { withDeadlockRetry } from '@/lib/db/deadlock';

type TransactionCallback = Parameters<typeof prisma.$transaction>[0];
type TxClient = TransactionCallback extends (tx: infer T) => unknown ? T : never;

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
 * Re-point every live relationship row that involves the previous
 * self person at the new self person. Both directions of each pair
 * move, so a person's relationship to the user (and its inverse) keep
 * working after the link switches. A row is removed instead when
 * moving it would relate the new self person to themself (rows
 * between the old and the new self person, or a self-row) or when a
 * live row already exists in the same direction between the same two
 * people, matching the one-row-per-direction invariant the rest of
 * the application keeps for a pair.
 */
async function moveUserRelationships(
  tx: TxClient,
  previousSelfPersonId: string,
  newSelfPersonId: string,
): Promise<void> {
  const rows = await tx.relationship.findMany({
    where: {
      deletedAt: null,
      OR: [
        { personId: previousSelfPersonId },
        { relatedPersonId: previousSelfPersonId },
      ],
    },
    select: {
      id: true,
      personId: true,
      relatedPersonId: true,
    },
  });

  const now = new Date();

  for (const row of rows) {
    const movedPersonId =
      row.personId === previousSelfPersonId ? newSelfPersonId : row.personId;
    const movedRelatedPersonId =
      row.relatedPersonId === previousSelfPersonId
        ? newSelfPersonId
        : row.relatedPersonId;

    if (movedPersonId === movedRelatedPersonId) {
      await tx.relationship.update({
        where: { id: row.id },
        data: { deletedAt: now },
      });
      continue;
    }

    const existing = await tx.relationship.findFirst({
      where: {
        id: { not: row.id },
        personId: movedPersonId,
        relatedPersonId: movedRelatedPersonId,
        deletedAt: null,
      },
      select: { id: true },
    });

    if (existing) {
      await tx.relationship.update({
        where: { id: row.id },
        data: { deletedAt: now },
      });
    } else {
      await tx.relationship.update({
        where: { id: row.id },
        data: { personId: movedPersonId, relatedPersonId: movedRelatedPersonId },
      });
    }
  }
}

/**
 * Set or clear the explicit self person link. The caller is responsible
 * for validating that a non-null personId belongs to the user and is
 * not soft-deleted.
 *
 * Linking a person also settles their relationship to the user: any
 * Person.relationshipToUserId value they still carry is cleared, and
 * relationship rows between them and the previous self person are
 * removed, because a person cannot be related to themself. Every other
 * relationship row that pointed at the previous self person moves to
 * the new one, so relationships to the user survive the switch.
 *
 * Clearing the link (null) only clears the link: the rows stay with
 * the previously linked person as ordinary relationships, since there
 * is no new self person to move them to.
 *
 * The whole change runs in one transaction, so a failure cannot leave
 * the link switched with the rows left behind.
 */
export async function setSelfPersonId(
  userId: string,
  selfPersonId: string | null,
): Promise<void> {
  await withDeadlockRetry(() =>
    prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { id: userId },
        select: { selfPersonId: true },
      });
      const previousSelfPersonId = user?.selfPersonId ?? null;

      if (selfPersonId) {
        await tx.person.update({
          where: { id: selfPersonId },
          data: { relationshipToUserId: null },
        });

        if (previousSelfPersonId && previousSelfPersonId !== selfPersonId) {
          await moveUserRelationships(tx, previousSelfPersonId, selfPersonId);
        }
      }

      await tx.user.update({
        where: { id: userId },
        data: { selfPersonId },
        select: { id: true },
      });
    }),
  );
}

/**
 * Return the user's self person id, creating and linking a self person
 * first when none is linked. Write paths only: this is the on-demand
 * creation the data model relies on instead of guessing from
 * relationship data at read time. The created person is named after
 * the user record.
 *
 * Creation and linking happen in one transaction under the user row
 * lock, with the link re-checked after the lock is taken, so two
 * concurrent calls cannot each create a self person.
 */
export async function ensureSelfPersonId(userId: string): Promise<string> {
  const existing = await getSelfPersonId(userId);
  if (existing) {
    return existing;
  }

  return withDeadlockRetry(() =>
    prisma.$transaction(async (tx) => {
      await lockUserRow(tx, userId);

      const user = await tx.user.findUnique({
        where: { id: userId },
        select: { name: true, selfPersonId: true },
      });

      if (!user) {
        throw new Error(`Cannot create a self person for unknown user ${userId}`);
      }

      if (user.selfPersonId) {
        const linked = await tx.person.findFirst({
          where: { id: user.selfPersonId, userId, deletedAt: null },
          select: { id: true },
        });
        if (linked) {
          return linked.id;
        }
      }

      // Deliberately skips canCreateResource: the self person does not
      // count toward the plan's people limit (see getUserUsage in
      // lib/billing/subscription.ts), so creating it must not be
      // blocked when the user is at that limit either.
      const person = await tx.person.create({
        data: { userId, name: user.name },
        select: { id: true },
      });

      await tx.user.update({
        where: { id: userId },
        data: { selfPersonId: person.id },
        select: { id: true },
      });

      return person.id;
    }),
  );
}

/**
 * The graph node id representing the user: the linked self person when
 * there is one, otherwise the synthetic user node id used historically.
 */
export function userNodeId(userId: string, selfPersonId: string | null): string {
  return selfPersonId ?? `user-${userId}`;
}
