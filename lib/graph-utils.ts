import { Prisma } from '@prisma/client';
import { formatGraphName, type NameDisplayFormat } from './nameUtils';

export interface GraphNode {
  id: string;
  label: string;
  groups: string[];
  colors: string[];
  isCenter: boolean;
  photo?: string | null;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: string;
  color: string;
  sourceLabel?: string;
  targetLabel?: string;
}

type PersonId = Prisma.PersonGetPayload<{
  select: { id: true };
}>;

type RelationshipToUser = Prisma.RelationshipTypeGetPayload<{
  select: { label: true; color: true };
}>;

type InverseRelationship = RelationshipToUser;

interface PersonWithRelationshipToUser extends PersonId {
  relationshipToUser:
    | (RelationshipToUser & {
        inverse: InverseRelationship | null;
      })
    | null;
}

/**
 * Converts a person's relationship to the user into graph edges.
 */
export function relationshipsWithUserToGraphEdges(
  person: PersonWithRelationshipToUser,
  userId: string,
): GraphEdge[] {
  const edges: GraphEdge[] = [];

  if (person.relationshipToUser) {
    // Add edge from person to user (their relationship to you)
    edges.push({
      source: person.id,
      target: userId,
      type: person.relationshipToUser.label,
      color: person.relationshipToUser.color || '#9CA3AF',
    });

    // Add edge from user to person (your relationship to them)
    // Use inverse type if available, otherwise use the type itself
    // (correct for symmetric types where the inverse IS the same type)
    const inverseType = person.relationshipToUser.inverse || person.relationshipToUser;
    edges.push({
      source: userId,
      target: person.id,
      type: inverseType.label,
      color: inverseType.color || '#9CA3AF',
    });
  }
  return edges;
}

type Relationship = Prisma.RelationshipGetPayload<{
  select: {
    personId: true;
    relatedPersonId: true;
    relationshipType: { select: { label: true; color: true } };
  };
}>;

/**
 * Converts a relationship into a graph edge.
 * Returns undefined if the relationship type is missing.
 */
export function relationshipToGraphEdge(
  relationship: Relationship,
): GraphEdge | undefined {
  if (!relationship.relationshipType) {
    return;
  }
  return {
    source: relationship.personId,
    target: relationship.relatedPersonId,
    type: relationship.relationshipType.label,
    color: relationship.relationshipType.color || '#999999',
  };
}

interface RelationshipWithInverse extends Relationship {
  relationshipType:
    | (Relationship['relationshipType'] & {
        inverse: InverseRelationship | null;
      })
    | null;
}

/**
 * Converts the inverse relationship into a graph edge
 * E.g., if the relationship is "parent", this creates
 * the "child" edge.
 * Returns undefined if there is no inverse relationship.
 */
export function inverseRelationshipToGraphEdge(
  relationship: RelationshipWithInverse,
): GraphEdge | undefined {
  if (!relationship.relationshipType) {
    return;
  }
  // Use inverse type if available, otherwise use the type itself
  // (correct for symmetric types where the inverse IS the same type)
  const inverseType = relationship.relationshipType.inverse || relationship.relationshipType;
  return {
    source: relationship.relatedPersonId,
    target: relationship.personId,
    type: inverseType.label,
    color: inverseType.color || '#999999',
  };
}

type Group = Prisma.GroupGetPayload<{
  select: { id: true; name: true; color: true };
}>;

interface Person
  extends Prisma.PersonGetPayload<{
    select: { id: true; name: true; surname: true; nickname: true; displayNameOverride: true; photo: true };
  }> {
  groups: { group: Group }[];
}

export function personToGraphNode(
  person: Person,
  isCenter = false,
  nameOrder?: 'WESTERN' | 'EASTERN',
  nameDisplayFormat?: NameDisplayFormat
): GraphNode {
  return {
    id: person.id,
    label: formatGraphName(person, nameOrder, nameDisplayFormat),
    groups: person.groups.map((pg) => pg.group.id),
    colors: person.groups.map((pg) => pg.group.color || '#3B82F6'),
    isCenter,
    photo: person.photo,
  };
}

export function userToGraphNode(id: string, isCenter = false, photo?: string | null): GraphNode {
  return {
    id,
    label: 'You',
    groups: [],
    colors: [],
    isCenter,
    photo: photo || undefined,
  };
}

/**
 * A graph edge that knows where it came from. Edges synthesised from
 * Person.relationshipToUserId (issue #71) are flagged so consumers can
 * distinguish them from edges backed by a stored Relationship row.
 */
export interface UnifiedGraphEdge extends GraphEdge {
  isUserRelationship: boolean;
  virtual: boolean;
}

/**
 * The single builder for a unified edge list: person-to-person
 * Relationship rows plus the synthesised user relationships, both as
 * directed edges (each relationship contributes its stored direction
 * and its inverse). Edges are deduplicated by source, target and type,
 * matching the deduplication the graph routes used to do inline.
 *
 * userNodeId is the node representing the user: the linked self person
 * id when the user has one, otherwise the synthetic `user-<id>` id.
 */
export function buildUnifiedGraphEdges(input: {
  relationships: RelationshipWithInverse[];
  peopleWithUserRelationship: PersonWithRelationshipToUser[];
  userNodeId: string;
}): UnifiedGraphEdge[] {
  const deduped = new Map<string, UnifiedGraphEdge>();
  const add = (edge: GraphEdge | undefined, isUserRelationship: boolean) => {
    if (!edge) {
      return;
    }
    const unified: UnifiedGraphEdge = { ...edge, isUserRelationship, virtual: isUserRelationship };
    deduped.set(`${edge.source}-${edge.target}-${edge.type}`, unified);
  };

  for (const relationship of input.relationships) {
    add(relationshipToGraphEdge(relationship), false);
    add(inverseRelationshipToGraphEdge(relationship), false);
  }

  for (const person of input.peopleWithUserRelationship) {
    // A person has no user relationship to themselves: when the user node
    // is the linked self person, skip that person's synthesised edges so
    // no self-loop appears.
    if (person.id === input.userNodeId) {
      continue;
    }
    for (const edge of relationshipsWithUserToGraphEdges(person, input.userNodeId)) {
      add(edge, true);
    }
  }

  return [...deduped.values()];
}
