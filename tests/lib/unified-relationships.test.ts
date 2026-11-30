import { describe, it, expect } from 'vitest';
import {
  synthesizeUserRelationship,
  synthesizeUserRelationships,
  synthesizedUserRelationshipId,
  type UserRelationshipPerson,
} from '@/lib/unified-relationships';

const basePerson: UserRelationshipPerson = {
  id: 'person-1',
  name: 'Alice',
  surname: 'Smith',
  nickname: null,
  displayNameOverride: null,
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-02T00:00:00Z'),
  relationshipToUserId: 'type-friend',
  relationshipToUser: { id: 'type-friend', name: 'FRIEND', label: 'Friend', color: '#10B981' },
};

const selfPerson = {
  id: 'person-self',
  name: 'Me',
  surname: 'Mine',
  nickname: null,
  displayNameOverride: null,
};

describe('unified-relationships', () => {
  it('synthesises a flagged entry pointing at the synthetic user node when no self person is linked', () => {
    const entry = synthesizeUserRelationship(basePerson, {
      userId: 'user-1',
      selfPersonId: null,
      selfPerson: null,
    });

    expect(entry).not.toBeNull();
    expect(entry?.id).toBe(synthesizedUserRelationshipId('person-1'));
    expect(entry?.personId).toBe('person-1');
    expect(entry?.relatedPersonId).toBe('user-user-1');
    expect(entry?.relatedPerson).toBeNull();
    expect(entry?.relationshipTypeId).toBe('type-friend');
    expect(entry?.isUserRelationship).toBe(true);
    expect(entry?.virtual).toBe(true);
    expect(entry?.source).toBe('relationshipToUser');
  });

  it('attaches the entry to the linked self person when one is set', () => {
    const entry = synthesizeUserRelationship(basePerson, {
      userId: 'user-1',
      selfPersonId: 'person-self',
      selfPerson,
    });

    expect(entry?.relatedPersonId).toBe('person-self');
    expect(entry?.relatedPerson).toEqual(selfPerson);
  });

  it('returns null when the person has no relationship to the user', () => {
    const entry = synthesizeUserRelationship(
      { ...basePerson, relationshipToUserId: null, relationshipToUser: null },
      { userId: 'user-1', selfPersonId: null, selfPerson: null },
    );
    expect(entry).toBeNull();
  });

  it('never synthesises a relationship from the self person to itself', () => {
    const entry = synthesizeUserRelationship(
      { ...basePerson, id: 'person-self' },
      { userId: 'user-1', selfPersonId: 'person-self', selfPerson },
    );
    expect(entry).toBeNull();
  });

  it('synthesises a list, skipping people without a user relationship', () => {
    const entries = synthesizeUserRelationships(
      [
        basePerson,
        { ...basePerson, id: 'person-2', relationshipToUserId: null, relationshipToUser: null },
      ],
      { userId: 'user-1', selfPersonId: null, selfPerson: null },
    );
    expect(entries).toHaveLength(1);
    expect(entries[0].personId).toBe('person-1');
  });
});
