/**
 * Relationship path finder (issue #233).
 *
 * Pure BFS shortest path over a directed edge list, typically the
 * unified graph edges from buildUnifiedGraphEdges: every relationship
 * contributes a forward edge labelled with its type and an inverse edge
 * labelled with the inverse type, so traversing an edge "backwards"
 * naturally reports the inverse label. Paths may pass through the node
 * representing the user (the linked self person, or the synthetic
 * user node when no self person is linked).
 *
 * The node list is authoritative: edges touching a node that is not in
 * the list are ignored, which is how soft-deleted people (excluded
 * from the node list by callers) can never appear in a path.
 */

export interface RelationshipPathNode {
  id: string;
  label: string;
}

export interface RelationshipPathEdge {
  source: string;
  target: string;
  type: string;
}

export interface RelationshipPathStep {
  from: RelationshipPathNode;
  to: RelationshipPathNode;
  /** The relationship label as seen when travelling from -> to. */
  label: string;
}

export interface RelationshipPath {
  nodes: RelationshipPathNode[];
  steps: RelationshipPathStep[];
  /** Number of edges in the path. */
  length: number;
}

/**
 * Find the shortest path (fewest hops) from startId to targetId.
 * Returns null when either endpoint is unknown or no path exists.
 * On ties, the first path found in edge order wins.
 */
export function findRelationshipPath(
  nodes: RelationshipPathNode[],
  edges: RelationshipPathEdge[],
  startId: string,
  targetId: string,
): RelationshipPath | null {
  const nodeById = new Map(nodes.map((node) => [node.id, node]));

  if (!nodeById.has(startId) || !nodeById.has(targetId)) {
    return null;
  }

  if (startId === targetId) {
    return { nodes: [nodeById.get(startId)!], steps: [], length: 0 };
  }

  // Adjacency over known nodes only.
  const adjacency = new Map<string, RelationshipPathEdge[]>();
  for (const edge of edges) {
    if (!nodeById.has(edge.source) || !nodeById.has(edge.target)) {
      continue;
    }
    const list = adjacency.get(edge.source);
    if (list) {
      list.push(edge);
    } else {
      adjacency.set(edge.source, [edge]);
    }
  }

  // Breadth-first search, remembering the edge used to reach each node.
  const visited = new Set<string>([startId]);
  const reachedBy = new Map<string, RelationshipPathEdge>();
  const queue: string[] = [startId];

  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const edge of adjacency.get(current) ?? []) {
      if (visited.has(edge.target)) {
        continue;
      }
      visited.add(edge.target);
      reachedBy.set(edge.target, edge);
      if (edge.target === targetId) {
        queue.length = 0;
        break;
      }
      queue.push(edge.target);
    }
  }

  if (!reachedBy.has(targetId)) {
    return null;
  }

  // Walk the reaching edges back from the target to the start.
  const steps: RelationshipPathStep[] = [];
  let cursor = targetId;
  while (cursor !== startId) {
    const edge = reachedBy.get(cursor)!;
    steps.unshift({
      from: nodeById.get(edge.source)!,
      to: nodeById.get(edge.target)!,
      label: edge.type,
    });
    cursor = edge.source;
  }

  return {
    nodes: [nodeById.get(startId)!, ...steps.map((step) => step.to)],
    steps,
    length: steps.length,
  };
}
