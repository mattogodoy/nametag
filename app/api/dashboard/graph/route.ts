import { prisma } from '@/lib/prisma';
import { apiResponse, handleApiError, withAuth } from '@/lib/api-utils';
import type { GraphNode } from '@/lib/graph-utils';
import {
  userToGraphNode,
  personToGraphNode,
  buildUnifiedGraphEdges,
} from '@/lib/graph-utils';
import { resolveSelfPersonId, userNodeId } from '@/lib/services/self-person';

type DashboardGraphPerson = {
  id: string;
  name: string;
  surname: string | null;
  nickname: string | null;
  displayNameOverride: string | null;
  photo: string | null;
  relationshipToUser: {
    label: string;
    color: string | null;
    inverse: {
      label: string;
      color: string | null;
    } | null;
  } | null;
  groups: Array<{
    group: {
      id: string;
      name: string;
      color: string | null;
    };
  }>;
  relationshipsFrom: Array<{
    personId: string;
    relatedPersonId: string;
    relationshipType: {
      label: string;
      color: string | null;
      inverse: {
        label: string;
        color: string | null;
      } | null;
    } | null;
  }>;
};

export const GET = withAuth(async (request, session) => {
  try {
    // Parse query parameters for filtering
    const { searchParams } = new URL(request.url);

    const parseGroupIds = (value: string | null) =>
      Array.from(
        new Set(
          (value ?? '')
            .split(',')
            .map((groupId) => groupId.trim())
            .filter(Boolean),
        ),
      );

    const includeGroupIds = parseGroupIds(searchParams.get('includeGroupIds'));
    const excludeGroupIds = parseGroupIds(searchParams.get('excludeGroupIds'));
    const limit = searchParams.get('limit');
    const includePredicates: Array<Record<string, unknown>> = [];
    const excludePredicates: Array<Record<string, unknown>> = [];

    // Build atomic predicates for included and excluded groups
    includeGroupIds.forEach((groupId) => {
      includePredicates.push({
        groups: {
          some: {
            groupId,
            group: {
              deletedAt: null,
            },
          },
        },
      });
    });

    excludeGroupIds.forEach((groupId) => {
      excludePredicates.push({
        NOT: {
          groups: {
            some: {
              groupId,
              group: {
                deletedAt: null,
              },
            },
          },
        },
      });
    });

    // Build where clause
    const groupOperator = searchParams.get('groupMatchOperator') === 'and' ? 'AND' : 'OR';
    const includeGroupClause =
      includePredicates.length > 0 ? { [groupOperator]: includePredicates } : null;
    const filterPredicates: Array<Record<string, unknown>> = [];

    if (includeGroupClause) {
      filterPredicates.push(includeGroupClause);
    }
    filterPredicates.push(...excludePredicates);

    const whereClause = {
      userId: session.user.id,
      deletedAt: null,
      ...(filterPredicates.length > 0 ? { AND: filterPredicates } : {}),
    };

    // Fetch people with optimized select to minimize payload
    const people = (await prisma.person.findMany({
      where: whereClause,
      select: {
        id: true,
        name: true,
        surname: true,
        nickname: true,
        displayNameOverride: true,
        photo: true,
        relationshipToUser: {
          where: {
            deletedAt: null,
          },
          select: {
            label: true,
            color: true,
            inverse: {
              where: {
                deletedAt: null,
              },
              select: {
                label: true,
                color: true,
              },
            },
          },
        },
        groups: {
          where: {
            group: {
              deletedAt: null,
            },
          },
          select: {
            group: {
              select: {
                id: true,
                name: true,
                color: true,
              },
            },
          },
        },
        relationshipsFrom: {
          where: {
            deletedAt: null,
            relatedPerson: {
              deletedAt: null,
            },
          },
          select: {
            personId: true,
            relatedPersonId: true,
            relationshipType: {
              where: {
                deletedAt: null,
              },
              select: {
                label: true,
                color: true,
                inverse: {
                  where: {
                    deletedAt: null,
                  },
                  select: {
                    label: true,
                    color: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
      ...(limit ? { take: parseInt(limit) } : {}),
    })) as unknown as DashboardGraphPerson[];

    // Build graph data
    const nodes: GraphNode[] = [];
    const nodeIds = new Set<string>();

    // Fetch user photo and name order preference for the center node
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { photo: true, nameOrder: true, nameDisplayFormat: true },
    });
    const nameOrder = user?.nameOrder;
    const nameDisplayFormat = user?.nameDisplayFormat;

    // Issue #71: when the user has a linked self person, that person IS
    // the center node and user relationships attach to it directly. With
    // no link, keep the historical synthetic "You" node as fallback.
    const selfPersonId = await resolveSelfPersonId(session.user.id);
    const userId = userNodeId(session.user.id, selfPersonId);

    if (!selfPersonId) {
      nodes.push(userToGraphNode(userId, true, user?.photo));
      nodeIds.add(userId);
    }

    // Add all people as nodes (the self person, when linked, is the center)
    people.forEach((person) => {
      nodes.push(personToGraphNode(person, person.id === selfPersonId, nameOrder, nameDisplayFormat));
      nodeIds.add(person.id);
    });

    // One unified edge list: person-to-person rows plus the synthesised
    // user relationships, deduplicated by the builder.
    const edges = buildUnifiedGraphEdges({
      relationships: people.flatMap((person) =>
        person.relationshipsFrom.filter((r) => nodeIds.has(r.relatedPersonId)),
      ),
      peopleWithUserRelationship: people,
      userNodeId: userId,
    });

    // Enrich edges with source and target labels for tooltip display
    const nodeLabels = new Map<string, string>();
    nodes.forEach((n) => nodeLabels.set(n.id, n.label));

    // Strip the unified-builder flags so the graph response keeps its
    // historical shape exactly.
    const enrichedEdges = edges.map((e) => {
      const { isUserRelationship: _isUserRelationship, virtual: _virtual, ...edge } = e;
      return {
        ...edge,
        sourceLabel: nodeLabels.get(e.source) || '',
        targetLabel: nodeLabels.get(e.target) || '',
      };
    });

    return apiResponse.ok({ nodes, edges: enrichedEdges });
  } catch (error) {
    return handleApiError(error, 'dashboard-graph');
  }
});
