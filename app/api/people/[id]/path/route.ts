import { prisma } from '@/lib/prisma';
import { findPersonById } from '@/lib/prisma-queries';
import { apiError } from '@/lib/api-errors';
import { apiResponse, handleApiError, withAuth } from '@/lib/api-utils';
import { buildUnifiedGraphEdges } from '@/lib/graph-utils';
import { findRelationshipPath } from '@/lib/relationship-path';
import { resolveSelfPersonId, userNodeId } from '@/lib/services/self-person';
import { formatGraphName } from '@/lib/nameUtils';
import { getTranslations } from 'next-intl/server';

// GET /api/people/[id]/path?targetId=<id> - Shortest relationship path (issue #233)
//
// The path runs over the unified relationship network: stored
// person-to-person rows plus the synthesised user relationships, so a
// path may pass through the node representing the user (the linked
// self person, or the synthetic You node when none is linked). Deleted
// people are excluded from the network and can never be path nodes.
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

    const selfPersonId = await resolveSelfPersonId(session.user.id);
    const userId = userNodeId(session.user.id, selfPersonId);

    const people = await prisma.person.findMany({
      where: { userId: session.user.id, deletedAt: null },
      select: {
        id: true,
        name: true,
        surname: true,
        nickname: true,
        displayNameOverride: true,
        relationshipToUser: {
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

    const t = await getTranslations('people');
    const nodes = people.map((person) => ({
      id: person.id,
      label: formatGraphName(person, user?.nameOrder, user?.nameDisplayFormat),
    }));
    if (!selfPersonId) {
      nodes.push({ id: userId, label: t('you') });
    }

    const edges = buildUnifiedGraphEdges({
      relationships: people.flatMap((person) => person.relationshipsFrom),
      peopleWithUserRelationship: people,
      userNodeId: userId,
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
