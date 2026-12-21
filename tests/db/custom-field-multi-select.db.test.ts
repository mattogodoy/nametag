import { describe, it, expect, afterAll, beforeEach } from 'vitest';
import { testPrisma, createUser, resetDb } from './client';
import { prisma } from '@/lib/prisma';
import {
  applyCustomFieldValues,
  withPeopleCounts,
  CustomFieldValidationError,
} from '@/lib/customFields/persistence';

describe('multi-select custom fields', () => {
  let userId: string;
  let personId: string;
  let multiId: string;
  let singleId: string;

  beforeEach(async () => {
    await resetDb();
    userId = (await createUser()).id;
    personId = (await testPrisma.person.create({ data: { userId, name: 'A' } }))
      .id;
    multiId = (
      await testPrisma.customFieldTemplate.create({
        data: {
          userId,
          name: 'Diet',
          slug: 'diet',
          type: 'SELECT',
          options: ['vegan', 'nut-free', 'halal'],
          allowMultiple: true,
        },
      })
    ).id;
    singleId = (
      await testPrisma.customFieldTemplate.create({
        data: {
          userId,
          name: 'Tier',
          slug: 'tier',
          type: 'SELECT',
          options: ['gold', 'silver'],
        },
      })
    ).id;
  });

  afterAll(async () => {
    await resetDb();
    await testPrisma.$disconnect();
    await prisma.$disconnect();
  });

  const values = async () =>
    (
      await testPrisma.personCustomFieldValue.findMany({
        where: { personId },
        orderBy: { value: 'asc' },
      })
    ).map((v) => `${v.templateId === multiId ? 'diet' : 'tier'}=${v.value}`);

  it('stores one row per selected option and diffs on update, keeping unchanged rows', async () => {
    await applyCustomFieldValues(prisma, userId, personId, [
      { templateId: multiId, value: 'vegan' },
      { templateId: multiId, value: 'nut-free' },
      { templateId: singleId, value: 'gold' },
    ]);
    expect(await values()).toEqual([
      'tier=gold',
      'diet=nut-free',
      'diet=vegan',
    ]);
    const kept = await testPrisma.personCustomFieldValue.findFirstOrThrow({
      where: { personId, value: 'vegan' },
    });

    await applyCustomFieldValues(prisma, userId, personId, [
      { templateId: multiId, value: 'vegan' },
      { templateId: multiId, value: 'halal' },
    ]);
    expect(await values()).toEqual(['diet=halal', 'diet=vegan']);
    const after = await testPrisma.personCustomFieldValue.findFirstOrThrow({
      where: { personId, value: 'vegan' },
    });
    expect(after.id).toBe(kept.id);
  });

  it('rejects several values for a single-value template and duplicate options', async () => {
    await expect(
      applyCustomFieldValues(prisma, userId, personId, [
        { templateId: singleId, value: 'gold' },
        { templateId: singleId, value: 'silver' },
      ]),
    ).rejects.toThrow(CustomFieldValidationError);
    await expect(
      applyCustomFieldValues(prisma, userId, personId, [
        { templateId: multiId, value: 'vegan' },
        { templateId: multiId, value: 'vegan' },
      ]),
    ).rejects.toThrow(CustomFieldValidationError);
    expect(await values()).toEqual([]);
  });

  it('counts people, not rows, for multi-select templates', async () => {
    await applyCustomFieldValues(prisma, userId, personId, [
      { templateId: multiId, value: 'vegan' },
      { templateId: multiId, value: 'halal' },
    ]);
    const templates = await prisma.customFieldTemplate.findMany({
      where: { userId, deletedAt: null },
      include: { _count: { select: { values: true } } },
    });
    const counted = await withPeopleCounts(prisma, templates);
    expect(counted.find((t) => t.id === multiId)?._count.values).toBe(1);
  });
});
