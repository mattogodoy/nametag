/**
 * A person's relationship to the user (issue #71).
 *
 * The relationship is stored as ordinary Relationship rows between the
 * person and the user's self person: the primary row runs from the
 * person to the self person with the type that describes the person's
 * role toward the user (the semantics Person.relationshipToUserId used
 * to carry), and the inverse row runs back with the type's inverse,
 * matching how POST /api/relationships stores every relationship.
 *
 * Person.relationshipToUserId is kept only as an API compatibility
 * surface: writes that supply it are converted into rows here and the
 * column itself is never written, and reads derive the value (and the
 * relationshipToUser object) from the rows, so existing consumers,
 * including API clients that still send and read the field, keep
 * working unchanged. Dropping the column is left to a later release.
 */

import { prisma } from '@/lib/prisma';
import { withDeadlockRetry } from '@/lib/db/deadlock';
import { ensureSelfPersonId, getSelfPersonId } from '@/lib/services/self-person';

type TransactionCallback = Parameters<typeof prisma.$transaction>[0];
type TxClient = TransactionCallback extends (tx: infer T) => unknown ? T : never;

/** Soft-delete every relationship row between a person and the self person. */
async function softDeleteUserRelationshipRows(
  client: TxClient,
  personId: string,
  selfPersonId: string,
): Promise<void> {
  await client.relationship.updateMany({
    where: {
      deletedAt: null,
      OR: [
        { personId, relatedPersonId: selfPersonId },
        { personId: selfPersonId, relatedPersonId: personId },
      ],
    },
    data: { deletedAt: new Date() },
  });
}

/**
 * Set (or, with null, clear) a person's relationship to the user,
 * storing it as Relationship rows with the self person. Ensures a self
 * person exists when a type is given, creating one on demand. The self
 * person itself has no relationship to the user, so calls for it are
 * a no-op.
 */
export async function setUserRelationship(
  userId: string,
  personId: string,
  relationshipTypeId: string | null,
): Promise<void> {
  const linkedSelfPersonId = await getSelfPersonId(userId);

  if (personId === linkedSelfPersonId) {
    return;
  }

  if (!relationshipTypeId) {
    if (linkedSelfPersonId) {
      await withDeadlockRetry(() =>
        prisma.$transaction(async (tx) => {
          await softDeleteUserRelationshipRows(tx, personId, linkedSelfPersonId);
        }),
      );
    }
    return;
  }

  const relationshipType = await prisma.relationshipType.findFirst({
    where: { id: relationshipTypeId, userId, deletedAt: null },
    select: { id: true, inverseId: true },
  });

  if (!relationshipType) {
    throw new Error(`Relationship type not found: ${relationshipTypeId}`);
  }

  const selfPersonId = await ensureSelfPersonId(userId);

  if (personId === selfPersonId) {
    return;
  }

  // The soft-delete and both creates run in one transaction, so a
  // failure between them cannot leave a one-sided relationship behind.
  await withDeadlockRetry(() =>
    prisma.$transaction(async (tx) => {
      await softDeleteUserRelationshipRows(tx, personId, selfPersonId);

      await tx.relationship.create({
        data: {
          personId,
          relatedPersonId: selfPersonId,
          relationshipTypeId,
        },
      });

      await tx.relationship.create({
        data: {
          personId: selfPersonId,
          relatedPersonId: personId,
          relationshipTypeId: relationshipType.inverseId ?? relationshipTypeId,
        },
      });
    }),
  );
}

/**
 * The relationship type id of a person's relationship to the user,
 * derived from the stored row between the person and the self person,
 * or null when there is none.
 */
export async function getDerivedRelationshipToUserId(
  userId: string,
  personId: string,
): Promise<string | null> {
  const selfPersonId = await getSelfPersonId(userId);

  if (!selfPersonId || personId === selfPersonId) {
    return null;
  }

  const row = await prisma.relationship.findFirst({
    where: {
      personId,
      relatedPersonId: selfPersonId,
      deletedAt: null,
      relationshipTypeId: { not: null },
      relationshipType: { deletedAt: null },
    },
    select: { relationshipTypeId: true },
    orderBy: { createdAt: 'desc' },
  });

  return row?.relationshipTypeId ?? null;
}

/**
 * Overwrite relationshipToUserId and relationshipToUser on person
 * objects with the values derived from their relationship rows to the
 * self person. Person responses keep exposing both fields for API
 * compatibility even though the column is no longer written.
 */
export async function attachDerivedRelationshipToUser(
  userId: string,
  people: Array<{
    id: string;
    relationshipToUserId?: string | null;
    relationshipToUser?: unknown;
  }>,
): Promise<void> {
  if (people.length === 0) {
    return;
  }

  const selfPersonId = await getSelfPersonId(userId);
  const typeByPersonId = new Map<string, unknown>();

  if (selfPersonId) {
    const rows = await prisma.relationship.findMany({
      where: {
        relatedPersonId: selfPersonId,
        personId: { in: people.map((person) => person.id) },
        deletedAt: null,
        relationshipTypeId: { not: null },
        relationshipType: { deletedAt: null },
      },
      include: { relationshipType: true },
      orderBy: { createdAt: 'desc' },
    });

    for (const row of rows) {
      if (!typeByPersonId.has(row.personId) && row.relationshipType) {
        typeByPersonId.set(row.personId, row.relationshipType);
      }
    }
  }

  for (const person of people) {
    const relationshipType = (typeByPersonId.get(person.id) ?? null) as {
      id: string;
    } | null;
    person.relationshipToUserId = relationshipType?.id ?? null;
    person.relationshipToUser = relationshipType;
  }
}
