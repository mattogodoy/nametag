import { prisma } from '@/lib/prisma';
import { createRelationshipSchema, validateRequest } from '@/lib/validations';
import { apiResponse, handleApiError, parseRequestBody, withAuth } from '@/lib/api-utils';
import { apiError } from '@/lib/api-errors';
import { resolveSelfPersonId, personNameSelect } from '@/lib/services/self-person';
import { synthesizeUserRelationships } from '@/lib/unified-relationships';

// GET /api/relationships - List all relationships for the current user
//
// Unified list (issue #71): stored person-to-person rows plus the
// relationships synthesised from Person.relationshipToUserId, flagged
// with isUserRelationship / virtual / source, so one query returns
// every relationship of a given type. Synthesised entries are read-only
// views of the person field; manage them through the person endpoints.
export const GET = withAuth(async (_request, session) => {
  try {
    const [relationships, selfPersonId, peopleWithUserRelationship] = await Promise.all([
      prisma.relationship.findMany({
        where: {
          person: { userId: session.user.id, deletedAt: null },
          relatedPerson: { deletedAt: null },
          OR: [
            { relationshipTypeId: null },
            { relationshipType: { deletedAt: null } },
          ],
        },
        include: {
          person: {
            select: { id: true, name: true, surname: true, nickname: true, displayNameOverride: true },
          },
          relatedPerson: {
            select: { id: true, name: true, surname: true, nickname: true, displayNameOverride: true },
          },
          relationshipType: {
            where: { deletedAt: null },
            select: { id: true, name: true, label: true, color: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      resolveSelfPersonId(session.user.id),
      prisma.person.findMany({
        where: {
          userId: session.user.id,
          deletedAt: null,
          relationshipToUserId: { not: null },
          relationshipToUser: { deletedAt: null },
        },
        select: {
          ...personNameSelect,
          createdAt: true,
          updatedAt: true,
          relationshipToUserId: true,
          relationshipToUser: {
            select: { id: true, name: true, label: true, color: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    const selfPerson = selfPersonId
      ? (peopleWithUserRelationship.find((person) => person.id === selfPersonId) ??
        (await prisma.person.findFirst({
          where: { id: selfPersonId, userId: session.user.id, deletedAt: null },
          select: personNameSelect,
        })))
      : null;

    const synthesized = synthesizeUserRelationships(peopleWithUserRelationship, {
      userId: session.user.id,
      selfPersonId,
      selfPerson,
    });

    const unified = [...relationships, ...synthesized].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );

    return apiResponse.ok({ relationships: unified });
  } catch (error) {
    return handleApiError(error, 'relationships-list');
  }
});

// POST /api/relationships - Create a new relationship (bidirectional)
export const POST = withAuth(async (request, session) => {
  try {
    const body = await parseRequestBody(request);
    const validation = validateRequest(createRelationshipSchema, body);

    if (!validation.success) {
      return validation.response;
    }

    const { personId, relatedPersonId, relationshipTypeId, notes } = validation.data;

    if (!relationshipTypeId) {
      return apiError('relationship_type_required', 'Relationship type is required');
    }

    // Prevent self-relationships
    if (personId === relatedPersonId) {
      return apiError('self_relationship', 'Cannot create a relationship with the same person');
    }

    // Check for duplicate relationship
    const existingRelationship = await prisma.relationship.findFirst({
      where: {
        personId,
        relatedPersonId,
        relationshipTypeId,
        deletedAt: null,
      },
    });

    if (existingRelationship) {
      return apiError('relationship_exists', 'This relationship already exists');
    }

    // Verify both people belong to the user
    const [person, relatedPerson, relationshipType] = await Promise.all([
      prisma.person.findUnique({
        where: { id: personId, userId: session.user.id, deletedAt: null },
      }),
      prisma.person.findUnique({
        where: { id: relatedPersonId, userId: session.user.id, deletedAt: null },
      }),
      prisma.relationshipType.findFirst({
        where: {
          id: relationshipTypeId,
          userId: session.user.id,
          deletedAt: null,
        },
      }),
    ]);

    if (!person || !relatedPerson) {
      return apiResponse.notFound('One or both people not found');
    }

    if (!relationshipType) {
      return apiResponse.notFound('Relationship type not found');
    }

    // Create the primary relationship
    const relationship = await prisma.relationship.create({
      data: {
        personId,
        relatedPersonId,
        relationshipTypeId,
        notes: notes || null,
      },
    });

    // Always create the inverse relationship
    // Use the inverse type if it exists, otherwise use the same type
    const inverseTypeId = relationshipType.inverseId || relationshipTypeId;

    // Check if inverse relationship already exists
    const existingInverse = await prisma.relationship.findFirst({
      where: {
        personId: relatedPersonId,
        relatedPersonId: personId,
        relationshipTypeId: inverseTypeId,
        deletedAt: null,
      },
    });

    // Only create if it doesn't exist
    if (!existingInverse) {
      await prisma.relationship.create({
        data: {
          personId: relatedPersonId,
          relatedPersonId: personId,
          relationshipTypeId: inverseTypeId,
          notes: notes || null,
        },
      });
    }

    return apiResponse.created({ relationship });
  } catch (error) {
    return handleApiError(error, 'relationships-create');
  }
});
