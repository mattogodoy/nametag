import { describe, it, expect } from 'vitest';
import { buildGraphEdges } from '@/lib/graph-utils';

const friendType = {
  label: 'Friend',
  color: '#10B981',
  inverse: { label: 'Friend', color: '#10B981' },
};

const parentType = {
  label: 'Parent',
  color: '#F59E0B',
  inverse: { label: 'Child', color: '#F59E0B' },
};

describe('buildGraphEdges', () => {
  it('emits the stored direction and its inverse for each row', () => {
    const edges = buildGraphEdges({
      relationships: [
        {
          personId: 'person-1',
          relatedPersonId: 'person-2',
          relationshipType: friendType,
        },
      ],
    });

    expect(edges).toHaveLength(2);
    expect(edges.map((e) => [e.source, e.target, e.type])).toEqual([
      ['person-1', 'person-2', 'Friend'],
      ['person-2', 'person-1', 'Friend'],
    ]);
  });

  it('uses the inverse type label for the inverse edge', () => {
    const edges = buildGraphEdges({
      relationships: [
        {
          personId: 'person-1',
          relatedPersonId: 'person-self',
          relationshipType: parentType,
        },
      ],
    });

    expect(edges.map((e) => [e.source, e.target, e.type])).toEqual([
      ['person-1', 'person-self', 'Parent'],
      ['person-self', 'person-1', 'Child'],
    ]);
  });

  it('deduplicates a stored row that appears twice', () => {
    const row = {
      personId: 'person-1',
      relatedPersonId: 'person-2',
      relationshipType: friendType,
    };
    const edges = buildGraphEdges({ relationships: [row, row] });
    expect(edges).toHaveLength(2);
  });

  it('deduplicates the pair of rows stored for one relationship', () => {
    // Relationships are stored in both directions (the row and its
    // inverse); the builder must collapse them into one edge pair.
    const edges = buildGraphEdges({
      relationships: [
        { personId: 'person-1', relatedPersonId: 'person-2', relationshipType: parentType },
        {
          personId: 'person-2',
          relatedPersonId: 'person-1',
          relationshipType: { label: 'Child', color: '#F59E0B', inverse: parentType },
        },
      ],
    });

    expect(edges).toHaveLength(2);
    expect(edges.map((e) => [e.source, e.target, e.type]).sort()).toEqual([
      ['person-1', 'person-2', 'Parent'],
      ['person-2', 'person-1', 'Child'],
    ]);
  });

  it('keeps two different types between the same pair', () => {
    const edges = buildGraphEdges({
      relationships: [
        { personId: 'person-1', relatedPersonId: 'person-2', relationshipType: friendType },
        { personId: 'person-1', relatedPersonId: 'person-2', relationshipType: parentType },
      ],
    });
    expect(edges).toHaveLength(4);
  });

  it('skips rows without a relationship type', () => {
    const edges = buildGraphEdges({
      relationships: [
        { personId: 'person-1', relatedPersonId: 'person-2', relationshipType: null },
      ],
    });
    expect(edges).toHaveLength(0);
  });
});
