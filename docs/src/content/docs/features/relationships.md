---
title: Relationships
description: Map connections between people in your network.
sidebar:
  order: 3
---

Relationships are what turn a list of people into a network. Nametag tracks connections at two levels: how you relate to each person, and how the people in your network relate to each other.

## Two levels of relationships

**Your relationship to a person** describes how you know them: "this person is my cousin", "this person is my colleague". It's set on the person's detail or edit page and answers the question "how do I know this person?" Under the hood it is stored as a regular relationship between that person and your [contact card](/features/settings/#your-contact-card), the person in your network who represents you, so it behaves exactly like any other relationship in the graph and in relationship paths.

**Person-to-person relationships** describe how two contacts relate to each other, independent of you: "Alice is Bob's sibling", "Bob is Alice's manager". These are set from a person's detail page, by connecting them to another person in your network.

Both levels use the same set of relationship types.

## Relationship types

Nametag comes with a set of built-in relationship types: Parent, Child, Sibling, Spouse, Partner, Friend, Colleague, Acquaintance, Relative, and Other. You're not limited to these. You can create your own types to fit your family structure, your community, or however you naturally describe the people around you.

### Creating custom relationship types

Go to the Relationship Types page to manage them. Each type has:

- **Name**: an internal identifier
- **Label**: the display text shown throughout the app
- **Color**: a hex color used for the type's badge
- **Inverse type** (optional): the relationship type that should be applied automatically in the other direction

## Automatic inverse relationships

When a relationship type has an inverse configured, Nametag applies it automatically. If you set Alice as the parent of Bob, Bob is automatically shown as the child of Alice, you don't need to add both directions by hand. Symmetric types, like Sibling or Friend, use themselves as their own inverse.

## Viewing relationships

On a person's detail page, you'll see both their relationship to you (if any) and the full list of their connections to other people in your network, each shown with its relationship type.

## Find the relationship between two people

On a person's detail page, the **Find relationship with...** control lets you pick any other person in your network and see how the two are connected. Nametag finds the shortest chain of relationships between them and spells it out step by step, for example "Alice is the parent of Bob, who is the friend of Carol". The chain can pass through anyone in your network, including you: if you are the connection between two people, the path runs through your contact card. If two people are not connected at all, the control says so.

## Managing relationship types

From the Relationship Types page you can create, edit, and soft-delete types. Each type displays a usage count, how many relationships (both person-to-person and to you) currently use it, so you can see the impact before removing one. Soft-deleted types can be restored; see [Trash & Restore](/features/trash/) for details.

## Relationships in the network graph

Every relationship, whether it's your connection to someone or a connection between two other people, appears as an edge in the [network graph](/features/network-graph/), colored by relationship type. This is what turns your list of contacts into a visual map of how everyone connects.

## Field limits

| Field | Limit |
| --- | --- |
| Relationship type name | 1-50 characters |
| Relationship type label | 1-50 characters |
| Inverse label | up to 50 characters |
| Relationship notes | up to 1,000 characters |
