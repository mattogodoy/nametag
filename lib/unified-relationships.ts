/**
 * Unified relationships (issue #71, Option C).
 *
 * Relationships live in two places:
 * - person-to-person Relationship rows, and
 * - Person.relationshipToUserId, the person's relationship to the user
 *   (deprecated as a storage model, but kept fully working because API
 *   consumers depend on it).
 *
 * This module synthesises Relationship-shaped entries for the second
 * source so a single query can return every relationship in a network.
 * Synthesised entries are flagged with isUserRelationship / virtual /
 * source so consumers can tell them apart from stored rows, and their
 * ids are deterministic (`user-relationship-<personId>`).
 */

export interface UserRelationshipPerson {
  id: string;
  name: string;
  surname: string | null;
  nickname: string | null;
  displayNameOverride: string | null;
  createdAt: Date;
  updatedAt: Date;
  relationshipToUserId: string | null;
  relationshipToUser: {
    id: string;
    name: string;
    label: string;
    color: string | null;
  } | null;
}

export interface SynthesizedUserRelationship {
  id: string;
  personId: string;
  relatedPersonId: string;
  relationshipTypeId: string;
  notes: null;
  createdAt: Date;
  updatedAt: Date;
  isUserRelationship: true;
  virtual: true;
  source: 'relationshipToUser';
  person: {
    id: string;
    name: string;
    surname: string | null;
    nickname: string | null;
    displayNameOverride: string | null;
  };
  relatedPerson: {
    id: string;
    name: string;
    surname: string | null;
    nickname: string | null;
    displayNameOverride: string | null;
  } | null;
  relationshipType: {
    id: string;
    name: string;
    label: string;
    color: string | null;
  };
}

export function synthesizedUserRelationshipId(personId: string): string {
  return `user-relationship-${personId}`;
}

/**
 * Build the synthesised user-relationship entry for one person, or null
 * when the person has no relationship to the user. The endpoint that
 * represents the user is the linked self person when there is one,
 * otherwise the synthetic `user-<userId>` node id used by the graph.
 */
export function synthesizeUserRelationship(
  person: UserRelationshipPerson,
  options: {
    userId: string;
    selfPersonId: string | null;
    selfPerson?: {
      id: string;
      name: string;
      surname: string | null;
      nickname: string | null;
      displayNameOverride: string | null;
    } | null;
  },
): SynthesizedUserRelationship | null {
  if (!person.relationshipToUserId || !person.relationshipToUser) {
    return null;
  }

  // The self person does not have a relationship to itself.
  if (options.selfPersonId && person.id === options.selfPersonId) {
    return null;
  }

  return {
    id: synthesizedUserRelationshipId(person.id),
    personId: person.id,
    relatedPersonId: options.selfPersonId ?? `user-${options.userId}`,
    relationshipTypeId: person.relationshipToUserId,
    notes: null,
    createdAt: person.createdAt,
    updatedAt: person.updatedAt,
    isUserRelationship: true,
    virtual: true,
    source: 'relationshipToUser',
    person: {
      id: person.id,
      name: person.name,
      surname: person.surname,
      nickname: person.nickname,
      displayNameOverride: person.displayNameOverride,
    },
    relatedPerson: options.selfPerson
      ? {
          id: options.selfPerson.id,
          name: options.selfPerson.name,
          surname: options.selfPerson.surname,
          nickname: options.selfPerson.nickname,
          displayNameOverride: options.selfPerson.displayNameOverride,
        }
      : null,
    relationshipType: {
      id: person.relationshipToUser.id,
      name: person.relationshipToUser.name,
      label: person.relationshipToUser.label,
      color: person.relationshipToUser.color,
    },
  };
}

export function synthesizeUserRelationships(
  people: UserRelationshipPerson[],
  options: {
    userId: string;
    selfPersonId: string | null;
    selfPerson?: SynthesizedUserRelationship['relatedPerson'];
  },
): SynthesizedUserRelationship[] {
  return people
    .map((person) => synthesizeUserRelationship(person, options))
    .filter((entry) => entry !== null);
}
