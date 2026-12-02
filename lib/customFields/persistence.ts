import { prisma as prismaClient } from '@/lib/prisma';
import { withDeadlockRetry } from '@/lib/db/deadlock';
import { validateRawValue, isEmptyRawValue } from './values';

// Type that accepts the extended Prisma client (with soft-delete extension)
type PrismaClientLike = typeof prismaClient;

export class CustomFieldValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CustomFieldValidationError';
  }
}

export interface CustomFieldValueInput {
  templateId: string;
  value: string;
}

/**
 * Validate customFieldValues inputs against the user's templates without persisting anything.
 *
 * Use this before creating a person so validation errors can be returned before any DB writes
 * to Person occur, avoiding the need for a hard-delete rollback.
 *
 * Throws CustomFieldValidationError on any validation failure.
 */
export async function validateCustomFieldValues(
  prisma: PrismaClientLike,
  userId: string,
  inputs: CustomFieldValueInput[]
): Promise<void> {
  if (inputs.length === 0) return;

  for (const input of inputs) {
    if (isEmptyRawValue(input.value)) {
      throw new CustomFieldValidationError(
        'Empty custom field values must be omitted from the request, not sent'
      );
    }
  }

  const templateIds = Array.from(new Set(inputs.map((i) => i.templateId)));
  const templates = await prisma.customFieldTemplate.findMany({
    where: {
      id: { in: templateIds },
      userId,
      deletedAt: null,
    },
  });
  const byId = new Map(templates.map((t) => [t.id, t]));
  const seen = new Set<string>();

  for (const input of inputs) {
    const template = byId.get(input.templateId);
    if (!template) {
      throw new CustomFieldValidationError(
        `Custom field template ${input.templateId} not found`
      );
    }
    const result = validateRawValue(template.type, input.value, template.options);
    if (!result.ok) {
      throw new CustomFieldValidationError(`${template.name}: ${result.error}`);
    }
    const key = template.allowMultiple ? `${input.templateId}\u0000${input.value}` : input.templateId;
    if (seen.has(key)) {
      throw new CustomFieldValidationError(
        template.allowMultiple
          ? `${template.name}: duplicate value`
          : `${template.name}: only one value allowed`
      );
    }
    seen.add(key);
  }
}

/**
 * Diff and apply customFieldValues for a person.
 *
 * Behavior:
 *   - inputs is what the client sent. undefined means "don't touch existing values" — caller should
 *     not call this function in that case.
 *   - Empty array means "clear all values for this person".
 *   - Non-empty array: validate each entry against its template's type, then replace all rows.
 *     A multi-select template may appear once per selected option.
 *
 * Throws CustomFieldValidationError on validation failures. Caller should convert that into a 400.
 */
export async function applyCustomFieldValues(
  prisma: PrismaClientLike,
  userId: string,
  personId: string,
  inputs: CustomFieldValueInput[]
): Promise<void> {
  if (inputs.length === 0) {
    await prisma.personCustomFieldValue.deleteMany({ where: { personId } });
    return;
  }

  // Validate first — throws CustomFieldValidationError on any failure
  await validateCustomFieldValues(prisma, userId, inputs);

  // A multi-select template has one row per option, so diff per (template, value):
  // drop rows that are gone, insert the new ones, leave unchanged rows alone.
  const valuesByTemplate = new Map<string, string[]>();
  for (const input of inputs) {
    valuesByTemplate.set(input.templateId, [...(valuesByTemplate.get(input.templateId) ?? []), input.value]);
  }
  // Retried as a whole on a sync deadlock (lib/db/deadlock.ts). The queries
  // are built inside the callback: a batch's queries run once, so a retry
  // needs fresh ones.
  await withDeadlockRetry(() => prisma.$transaction([
    prisma.personCustomFieldValue.deleteMany({
      where: {
        personId,
        OR: [
          { templateId: { notIn: [...valuesByTemplate.keys()] } },
          ...[...valuesByTemplate].map(([templateId, values]) => ({
            templateId,
            value: { notIn: values },
          })),
        ],
      },
    }),
    prisma.personCustomFieldValue.createMany({
      data: inputs.map((input) => ({ personId, templateId: input.templateId, value: input.value })),
      skipDuplicates: true,
    }),
  ]));
}

/**
 * `_count.values` counts rows, but a multi-select template has one row per selected
 * option. Replace it with the number of distinct people for those templates.
 */
export async function withPeopleCounts<
  T extends { id: string; allowMultiple: boolean; _count: { values: number } },
>(prisma: PrismaClientLike, templates: T[]): Promise<T[]> {
  const multiIds = templates.filter((t) => t.allowMultiple).map((t) => t.id);
  if (multiIds.length === 0) return templates;
  const pairs = await prisma.personCustomFieldValue.groupBy({
    by: ['templateId', 'personId'],
    where: { templateId: { in: multiIds } },
  });
  const people = new Map<string, number>();
  for (const p of pairs) people.set(p.templateId, (people.get(p.templateId) ?? 0) + 1);
  return templates.map((t) =>
    t.allowMultiple ? { ...t, _count: { ...t._count, values: people.get(t.id) ?? 0 } } : t
  );
}
