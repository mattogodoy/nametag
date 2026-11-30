import { describe, it, expect } from 'vitest';
import { findRelationshipPath } from '@/lib/relationship-path';
import { buildUnifiedGraphEdges } from '@/lib/graph-utils';

const nodes = [
  { id: 'a', label: 'Alice' },
  { id: 'b', label: 'Bob' },
  { id: 'c', label: 'Carol' },
  { id: 'd', label: 'Dan' },
  { id: 'user-user-1', label: 'You' },
];

/**
 * Edges as the unified builder emits them: every relationship appears
 * in both directions, the backwards direction carrying the inverse
 * label. Alice is Bob's parent; Bob is Carol's friend; Dan is only
 * connected through the user node.
 */
const edges = [
  { source: 'a', target: 'b', type: 'Parent' },
  { source: 'b', target: 'a', type: 'Child' },
  { source: 'b', target: 'c', type: 'Friend' },
  { source: 'c', target: 'b', type: 'Friend' },
  { source: 'd', target: 'user-user-1', type: 'Cousin' },
  { source: 'user-user-1', target: 'd', type: 'Cousin' },
  { source: 'a', target: 'user-user-1', type: 'Self' },
  { source: 'user-user-1', target: 'a', type: 'Self' },
];

describe('findRelationshipPath', () => {
  it('finds a direct path', () => {
    const path = findRelationshipPath(nodes, edges, 'a', 'b');
    expect(path?.length).toBe(1);
    expect(path?.steps).toEqual([
      { from: { id: 'a', label: 'Alice' }, to: { id: 'b', label: 'Bob' }, label: 'Parent' },
    ]);
  });

  it('uses the inverse label when travelling against the stored direction', () => {
    // Stored direction is Alice -Parent-> Bob; travelling Bob to Alice
    // must report the inverse label, Child.
    const path = findRelationshipPath(nodes, edges, 'b', 'a');
    expect(path?.steps[0].label).toBe('Child');
  });

  it('finds a multi-hop shortest path', () => {
    const path = findRelationshipPath(nodes, edges, 'a', 'c');
    expect(path?.length).toBe(2);
    expect(path?.nodes.map((n) => n.id)).toEqual(['a', 'b', 'c']);
    expect(path?.steps.map((s) => s.label)).toEqual(['Parent', 'Friend']);
  });

  it('prefers the shortest route when several exist', () => {
    // a -> user -> d is 2 hops; there is no shorter route to Dan.
    const path = findRelationshipPath(nodes, edges, 'a', 'd');
    expect(path?.length).toBe(2);
  });

  it('can pass through the user node', () => {
    const path = findRelationshipPath(nodes, edges, 'd', 'c');
    expect(path?.nodes.map((n) => n.id)).toEqual(['d', 'user-user-1', 'a', 'b', 'c']);
  });

  it('returns null when no path exists', () => {
    const withoutUser = edges.filter((e) => !e.source.includes('user') && !e.target.includes('user'));
    expect(findRelationshipPath(nodes, withoutUser, 'd', 'a')).toBeNull();
  });

  it('returns null for unknown endpoints', () => {
    expect(findRelationshipPath(nodes, edges, 'a', 'zzz')).toBeNull();
    expect(findRelationshipPath(nodes, edges, 'zzz', 'a')).toBeNull();
  });

  it('never routes through a node that is not in the node list (deleted person)', () => {
    // Bob is the only bridge between Alice and Carol. Excluding Bob
    // from the node list (as callers do for soft-deleted people) must
    // also exclude his edges, leaving no path.
    const visible = nodes.filter((n) => n.id !== 'b');
    expect(findRelationshipPath(visible, edges, 'a', 'c')).toBeNull();
  });

  it('returns a zero-length path from a person to themselves', () => {
    const path = findRelationshipPath(nodes, edges, 'a', 'a');
    expect(path?.length).toBe(0);
    expect(path?.nodes).toEqual([{ id: 'a', label: 'Alice' }]);
  });

  it('works over edges produced by the unified builder', () => {
    const unified = buildUnifiedGraphEdges({
      relationships: [
        {
          personId: 'a',
          relatedPersonId: 'b',
          relationshipType: {
            label: 'Parent',
            color: '#000000',
            inverse: { label: 'Child', color: '#000000' },
          },
        },
      ],
      peopleWithUserRelationship: [
        {
          id: 'b',
          relationshipToUser: {
            label: 'Friend',
            color: '#111111',
            inverse: { label: 'Friend', color: '#111111' },
          },
        },
      ],
      userNodeId: 'user-user-1',
    });

    const path = findRelationshipPath(nodes, unified, 'a', 'user-user-1');
    expect(path?.nodes.map((n) => n.id)).toEqual(['a', 'b', 'user-user-1']);
    expect(path?.steps.map((s) => s.label)).toEqual(['Parent', 'Friend']);
  });
});
