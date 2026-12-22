import { prisma } from '@/lib/prisma';
import { findPersonForGraph } from '@/lib/prisma-queries';
import { apiResponse, handleApiError, withAuth } from '@/lib/api-utils';
import type { GraphNode } from '@/lib/graph-utils';
import {
  userToGraphNode,
  personToGraphNode,
  buildGraphEdges,
} from '@/lib/graph-utils';
import { getSelfPersonId, userNodeId } from '@/lib/services/self-person';

export const GET = withAuth(async (_request, session, context) => {
  try {
    const { id } = await context.params;

    // Fetch the person with all their relationships
    const person = await findPersonForGraph(id, session.user.id);

    if (!person) {
      return apiResponse.notFound('Person not found');
    }

    // Build graph data
    const nodes: GraphNode[] = [];
    const nodeIds = new Set<string>();

    // Fetch user photo and name order preference
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { photo: true, nameOrder: true, nameDisplayFormat: true },
    });
    const nameOrder = user?.nameOrder;
    const nameDisplayFormat = user?.nameDisplayFormat;

    // Add center node (the person we're viewing)
    nodes.push(personToGraphNode(person, true, nameOrder, nameDisplayFormat));
    nodeIds.add(person.id);

    // Issue #71: the node representing the user is the linked self
    // person when there is one, otherwise the synthetic "You" node.
    const selfPersonId = await getSelfPersonId(session.user.id);
    const userId = userNodeId(session.user.id, selfPersonId);

    if (!nodeIds.has(userId)) {
      if (selfPersonId) {
        const selfPerson = await prisma.person.findFirst({
          where: { id: selfPersonId, userId: session.user.id, deletedAt: null },
          select: {
            id: true,
            name: true,
            surname: true,
            nickname: true,
            displayNameOverride: true,
            photo: true,
            groups: {
              where: { group: { deletedAt: null } },
              select: {
                group: { select: { id: true, name: true, color: true } },
              },
            },
          },
        });
        if (selfPerson) {
          nodes.push(personToGraphNode(selfPerson, false, nameOrder, nameDisplayFormat));
        } else {
          nodes.push(userToGraphNode(userId, false, user?.photo));
        }
      } else {
        nodes.push(userToGraphNode(userId, false, user?.photo));
      }
      nodeIds.add(userId);
    }

    // Add related people as nodes
    person.relationshipsFrom.forEach((rel) => {
      if (!nodeIds.has(rel.relatedPersonId)) {
        nodes.push(personToGraphNode(rel.relatedPerson, false, nameOrder, nameDisplayFormat));
        nodeIds.add(rel.relatedPersonId);
      }
    });

    // One edge list over everything in scope: the center person's
    // relationships and the relationships between related people.
    // Relationships to the user are ordinary rows with the self
    // person (issue #71), so they are covered by the same rows.
    const relationshipsInScope = [
      ...person.relationshipsFrom,
      ...person.relationshipsFrom.flatMap((rel) =>
        (rel.relatedPerson.relationshipsFrom ?? []).filter((r) =>
          nodeIds.has(r.relatedPersonId),
        ),
      ),
    ];

    const edges = buildGraphEdges({
      relationships: relationshipsInScope,
    });

    // Enrich edges with source and target labels for tooltip display
    const nodeLabels = new Map<string, string>();
    nodes.forEach((n) => nodeLabels.set(n.id, n.label));

    const enrichedEdges = edges.map((e) => ({
      ...e,
      sourceLabel: nodeLabels.get(e.source) || '',
      targetLabel: nodeLabels.get(e.target) || '',
    }));

    return apiResponse.ok({ nodes, edges: enrichedEdges });
  } catch (error) {
    return handleApiError(error, 'people-graph');
  }
});
