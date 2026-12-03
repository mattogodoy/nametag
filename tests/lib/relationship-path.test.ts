import { describe, it, expect } from 'vitest';
import { findRelationshipPath } from '@/lib/relationship-path';
import { buildGraphEdges } from '@/lib/graph-utils';

const nodes = [
  { id: 'a', label: 'Alice' },
  { id: 'b', label: 'Bob' },
  { id: 'c', label: 'Carol' },
  { id: 'd', label: 'Dan' },
  { id: 'me', label: 'Me' },
];

/**
 * Edges as the graph builder emits them: every relationship appears
 * in both directions, the backwards direction carrying the inverse
 * label. Alice is Bob's parent; Bob is Carol's friend; Dan is only
 * connected through the self person ("me"), who is an ordinary node.
 */
const edges = [
  { source: 'a', target: 'b', type: 'Parent' },
  { source: 'b', target: 'a', type: 'Child' },
  { source: 'b', target: 'c', type: 'Friend' },
  { source: 'c', target: 'b', type: 'Friend' },
  { source: 'd', target: 'me', type: 'Cousin' },
  { source: 'me', target: 'd', type: 'Cousin' },
  { source: 'a', target: 'me', type: 'Self' },
  { source: 'me', target: 'a', type: 'Self' },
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
    // a -> me -> d is 2 hops; there is no shorter route to Dan.
    const path = findRelationshipPath(nodes, edges, 'a', 'd');
    expect(path?.length).toBe(2);
  });

  it('can pass through the self person', () => {
    const path = findRelationshipPath(nodes, edges, 'd', 'c');
    expect(path?.nodes.map((n) => n.id)).toEqual(['d', 'me', 'a', 'b', 'c']);
  });

  it('returns null when no path exists', () => {
    const withoutSelf = edges.filter((e) => e.source !== 'me' && e.target !== 'me');
    expect(findRelationshipPath(nodes, withoutSelf, 'd', 'a')).toBeNull();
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

  it('works over edges produced by the graph builder', () => {
    const built = buildGraphEdges({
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
        {
          // Bob's relationship to the user is an ordinary stored row
          // between Bob and the self person.
          personId: 'b',
          relatedPersonId: 'me',
          relationshipType: {
            label: 'Friend',
            color: '#111111',
            inverse: { label: 'Friend', color: '#111111' },
          },
        },
      ],
    });

    const path = findRelationshipPath(nodes, built, 'a', 'me');
    expect(path?.nodes.map((n) => n.id)).toEqual(['a', 'b', 'me']);
    expect(path?.steps.map((s) => s.label)).toEqual(['Parent', 'Friend']);
  });
});
