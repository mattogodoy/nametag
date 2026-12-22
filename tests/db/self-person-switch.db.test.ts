import { describe, it, expect, afterAll, beforeEach } from 'vitest';
import { testPrisma, createUser, resetDb } from './client';

// './client' sets DATABASE_URL from TEST_DATABASE_URL, so import the
// services (and the real client behind them) lazily, after it.
async function services() {
  return {
    selfPerson: await import('@/lib/services/self-person'),
    userRelationship: await import('@/lib/services/user-relationship'),
  };
}

describe('self person switching (issue #71)', () => {
  let userId: string;
  let friendTypeId: string;
  let childTypeId: string;
  let parentTypeId: string;

  async function makePerson(name: string): Promise<string> {
    const person = await testPrisma.person.create({
      data: { userId, name },
      select: { id: true },
    });
    return person.id;
  }

  async function linkSelf(personId: string): Promise<void> {
    await testPrisma.user.update({
      where: { id: userId },
      data: { selfPersonId: personId },
    });
  }

  async function addRow(
    personId: string,
    relatedPersonId: string,
    relationshipTypeId: string,
  ): Promise<void> {
    await testPrisma.relationship.create({
      data: { personId, relatedPersonId, relationshipTypeId },
    });
  }

  async function liveRowsInvolving(personId: string) {
    return testPrisma.relationship.findMany({
      where: {
        deletedAt: null,
        OR: [{ personId }, { relatedPersonId: personId }],
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  beforeEach(async () => {
    await resetDb();
    userId = (await createUser()).id;

    const parent = await testPrisma.relationshipType.create({
      data: { userId, name: 'PARENT', label: 'Parent' },
      select: { id: true },
    });
    const child = await testPrisma.relationshipType.create({
      data: { userId, name: 'CHILD', label: 'Child', inverseId: parent.id },
      select: { id: true },
    });
    await testPrisma.relationshipType.update({
      where: { id: parent.id },
      data: { inverseId: child.id },
    });
    const friend = await testPrisma.relationshipType.create({
      data: { userId, name: 'FRIEND', label: 'Friend' },
      select: { id: true },
    });

    parentTypeId = parent.id;
    childTypeId = child.id;
    friendTypeId = friend.id;
  });

  afterAll(async () => {
    await resetDb();
    await testPrisma.$disconnect();
    await (await import('@/lib/prisma')).prisma.$disconnect();
  });

  it('moves relationships to the user when the self person switches', async () => {
    const { selfPerson } = await services();
    const { userRelationship } = await services();

    const oldSelf = await makePerson('Old Self');
    const newSelf = await makePerson('New Self');
    const friend = await makePerson('Friend');
    const kid = await makePerson('Kid');
    await linkSelf(oldSelf);

    // Friend and Kid carry relationships to the user, stored as row
    // pairs anchored at the old self person.
    await addRow(friend, oldSelf, friendTypeId);
    await addRow(oldSelf, friend, friendTypeId);
    await addRow(kid, oldSelf, childTypeId);
    await addRow(oldSelf, kid, parentTypeId);
    // The new self person is the old self person's friend; those rows
    // cannot survive the switch.
    await addRow(newSelf, oldSelf, friendTypeId);
    await addRow(oldSelf, newSelf, friendTypeId);

    await selfPerson.setSelfPersonId(userId, newSelf);

    // The relationships to the user are derived from the rows, and
    // they survived the switch.
    await expect(
      userRelationship.getDerivedRelationshipToUserId(userId, friend),
    ).resolves.toBe(friendTypeId);
    await expect(
      userRelationship.getDerivedRelationshipToUserId(userId, kid),
    ).resolves.toBe(childTypeId);

    // Both directions moved to the new self person.
    const kidRows = await liveRowsInvolving(kid);
    expect(kidRows).toHaveLength(2);
    expect(kidRows.map((r) => [r.personId, r.relatedPersonId])).toEqual(
      expect.arrayContaining([
        [kid, newSelf],
        [newSelf, kid],
      ]),
    );

    // Nothing live points at the old self person any more, and the
    // rows between the old and the new self person are gone.
    await expect(liveRowsInvolving(oldSelf)).resolves.toEqual([]);
  });

  it('does not duplicate a relationship the new self person already has', async () => {
    const { selfPerson } = await services();

    const oldSelf = await makePerson('Old Self');
    const newSelf = await makePerson('New Self');
    const friend = await makePerson('Friend');
    await linkSelf(oldSelf);

    await addRow(friend, oldSelf, friendTypeId);
    await addRow(oldSelf, friend, friendTypeId);
    // The same pair already exists with the new self person.
    await addRow(friend, newSelf, friendTypeId);
    await addRow(newSelf, friend, friendTypeId);

    await selfPerson.setSelfPersonId(userId, newSelf);

    const friendRows = await liveRowsInvolving(friend);
    const toNewSelf = friendRows.filter(
      (r) => r.personId === friend && r.relatedPersonId === newSelf,
    );
    const fromNewSelf = friendRows.filter(
      (r) => r.personId === newSelf && r.relatedPersonId === friend,
    );
    expect(toNewSelf).toHaveLength(1);
    expect(fromNewSelf).toHaveLength(1);
    await expect(liveRowsInvolving(oldSelf)).resolves.toEqual([]);
  });

  it('creates only one self person under concurrent ensure calls', async () => {
    const { selfPerson } = await services();

    const [first, second] = await Promise.all([
      selfPerson.ensureSelfPersonId(userId),
      selfPerson.ensureSelfPersonId(userId),
    ]);

    expect(second).toBe(first);
    const people = await testPrisma.person.findMany({
      where: { userId, deletedAt: null },
      select: { id: true },
    });
    expect(people).toEqual([{ id: first }]);
  });
});
