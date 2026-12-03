import { prisma } from '@/lib/prisma';
import { findPersonById } from '@/lib/prisma-queries';
import { apiError } from '@/lib/api-errors';
import { apiResponse, handleApiError, withAuth } from '@/lib/api-utils';
import { buildGraphEdges } from '@/lib/graph-utils';
import { findRelationshipPath } from '@/lib/relationship-path';
import { formatGraphName } from '@/lib/nameUtils';

// GET /api/people/[id]/path?targetId=<id> - Shortest relationship path (issue #233)
//
// The path runs over the stored relationship network. Relationships
// to the user are ordinary rows with the user's self person (issue
// #71), so a path may pass through the self person exactly like
// through anyone else. Deleted people are excluded from the network
// and can never be path nodes.
export const GET = withAuth(async (request, session, context) => {
  try {
    const { id } = await context.params;
    const targetId = new URL(request.url).searchParams.get('targetId');

    if (!targetId) {
      return apiError('invalid_query', 'Query parameter "targetId" is required');
    }

    const [source, target] = await Promise.all([
      findPersonById(id, session.user.id),
      findPersonById(targetId, session.user.id),
    ]);

    if (!source) {
      return apiResponse.notFound('Person not found');
    }
    if (!target) {
      return apiResponse.notFound('Target person not found');
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { nameOrder: true, nameDisplayFormat: true },
    });

    const people = await prisma.person.findMany({
      where: { userId: session.user.id, deletedAt: null },
      select: {
        id: true,
        name: true,
        surname: true,
        nickname: true,
        displayNameOverride: true,
        relationshipsFrom: {
          where: { deletedAt: null, relatedPerson: { deletedAt: null } },
          select: {
            personId: true,
            relatedPersonId: true,
            relationshipType: {
              where: { deletedAt: null },
              select: {
                label: true,
                color: true,
                inverse: {
                  where: { deletedAt: null },
                  select: { label: true, color: true },
                },
              },
            },
          },
        },
      },
    });

    const nodes = people.map((person) => ({
      id: person.id,
      label: formatGraphName(person, user?.nameOrder, user?.nameDisplayFormat),
    }));

    const edges = buildGraphEdges({
      relationships: people.flatMap((person) => person.relationshipsFrom),
    });

    const path = findRelationshipPath(nodes, edges, id, targetId);

    return apiResponse.ok({
      source: { id: source.id },
      target: { id: target.id },
      path,
    });
  } catch (error) {
    return handleApiError(error, 'people-path');
  }
});
