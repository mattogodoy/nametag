import { describe, it, expect } from 'vitest';
import { buildUnifiedGraphEdges } from '@/lib/graph-utils';

const friendType = {
  label: 'Friend',
  color: '#10B981',
  inverse: { label: 'Friend', color: '#10B981' },
};

describe('buildUnifiedGraphEdges', () => {
  it('combines stored rows and synthesised user edges, flagging the latter', () => {
    const edges = buildUnifiedGraphEdges({
      relationships: [
        {
          personId: 'person-1',
          relatedPersonId: 'person-2',
          relationshipType: friendType,
        },
      ],
      peopleWithUserRelationship: [
        {
          id: 'person-1',
          relationshipToUser: {
            label: 'Child',
            color: '#F59E0B',
            inverse: { label: 'Parent', color: '#F59E0B' },
          },
        },
      ],
      userNodeId: 'user-user-1',
    });

    const stored = edges.filter((e) => !e.isUserRelationship);
    const synthesised = edges.filter((e) => e.isUserRelationship);

    expect(stored).toHaveLength(2); // forward + inverse
    expect(synthesised).toHaveLength(2); // person to user + user to person
    expect(synthesised.every((e) => e.virtual)).toBe(true);
    expect(synthesised.map((e) => e.type).sort()).toEqual(['Child', 'Parent']);
  });

  it('deduplicates a stored row that appears twice', () => {
    const row = {
      personId: 'person-1',
      relatedPersonId: 'person-2',
      relationshipType: friendType,
    };
    const edges = buildUnifiedGraphEdges({
      relationships: [row, row],
      peopleWithUserRelationship: [],
      userNodeId: 'user-user-1',
    });
    expect(edges).toHaveLength(2);
  });

  it('skips user edges for the self person so no self-loop appears', () => {
    const edges = buildUnifiedGraphEdges({
      relationships: [],
      peopleWithUserRelationship: [
        {
          id: 'person-self',
          relationshipToUser: {
            label: 'Self',
            color: '#EF4444',
            inverse: { label: 'Self', color: '#EF4444' },
          },
        },
      ],
      userNodeId: 'person-self',
    });
    expect(edges).toHaveLength(0);
  });

  it('attaches user edges to the self person id when linked', () => {
    const edges = buildUnifiedGraphEdges({
      relationships: [],
      peopleWithUserRelationship: [
        {
          id: 'person-1',
          relationshipToUser: {
            label: 'Spouse',
            color: '#EC4899',
            inverse: { label: 'Spouse', color: '#EC4899' },
          },
        },
      ],
      userNodeId: 'person-self',
    });
    expect(edges.map((e) => [e.source, e.target])).toEqual([
      ['person-1', 'person-self'],
      ['person-self', 'person-1'],
    ]);
  });
});
