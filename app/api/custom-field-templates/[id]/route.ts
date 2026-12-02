import { prisma } from '@/lib/prisma';
import { lockUserRow } from '@/lib/db/user-lock';
import { withDeadlockRetry } from '@/lib/db/deadlock';
import { customFieldTemplateUpdateSchema, validateRequest } from '@/lib/validations';
import { apiError } from '@/lib/api-errors';
import { apiResponse, handleApiError, parseRequestBody, withAuth } from '@/lib/api-utils';
import { sanitizeName } from '@/lib/sanitize';
import { withPeopleCounts } from '@/lib/customFields/persistence';
import { normalizeDefaultOptions } from '@/lib/customFields/defaults';

/**
 * Detects an unambiguous option rename by set-difference.
 *
 * Returns `{ from, to }` only when exactly one option was removed and one was
 * added — the single case where rename intent is clear. Pure adds, pure removes,
 * and multi-renames return null so the cascade is skipped safely (existing values
 * for removed options stay in the DB and surface as out-of-options warnings in UI).
 */
function detectOptionRename(
  oldOptions: string[],
  newOptions: string[]
): { from: string; to: string } | null {
  const oldSet = new Set(oldOptions);
  const newSet = new Set(newOptions);
  const removed = oldOptions.filter((o) => !newSet.has(o));
  const added = newOptions.filter((o) => !oldSet.has(o));

  if (removed.length === 1 && added.length === 1) {
    return { from: removed[0], to: added[0] };
  }
  return null;
}

// GET /api/custom-field-templates/[id] - Get a single custom field template
export const GET = withAuth(async (_request, session, context) => {
  try {
    const { id } = await context.params;

    const template = await prisma.customFieldTemplate.findFirst({
      where: {
        id,
        userId: session.user.id,
        deletedAt: null,
      },
      include: {
        _count: {
          select: { values: true },
        },
      },
    });

    if (!template) {
      return apiResponse.notFound('Custom field template not found');
    }

    return apiResponse.ok({ template: (await withPeopleCounts(prisma, [template]))[0] });
  } catch (error) {
    return handleApiError(error, 'custom-field-templates-get');
  }
});

// PUT /api/custom-field-templates/[id] - Update a custom field template
export const PUT = withAuth(async (request, session, context) => {
  try {
    const { id } = await context.params;

    const body = await parseRequestBody(request);
    const validation = validateRequest(customFieldTemplateUpdateSchema, body);

    if (!validation.success) {
      return validation.response;
    }

    const { name, options, allowMultiple, defaultOptions } = validation.data;

    // Load existing template
    const existing = await prisma.customFieldTemplate.findFirst({
      where: {
        id,
        userId: session.user.id,
        deletedAt: null,
      },
    });

    if (!existing) {
      return apiResponse.notFound('Custom field template not found');
    }

    // Build update data (slug is immutable — never updated)
    const updateData: { name?: string; options?: string[]; allowMultiple?: boolean; defaultOptions?: string[] } = {};
    if (name !== undefined) {
      updateData.name = sanitizeName(name) || name;
    }
    if (options !== undefined) {
      updateData.options = options;
    }
    if (allowMultiple !== undefined && existing.type === 'SELECT' && allowMultiple !== existing.allowMultiple) {
      // Turning multi-select off would have to drop values; refuse while anyone has more than one.
      if (!allowMultiple) {
        const multi = await prisma.personCustomFieldValue.groupBy({
          by: ['personId'],
          where: { templateId: id },
          having: { personId: { _count: { gt: 1 } } },
          take: 1,
        });
        if (multi.length > 0) {
          return apiError(
            'custom_field_has_multiple_values',
            'Some people have more than one value for this field. Remove the extra values before turning off multiple selection.'
          );
        }
      }
      updateData.allowMultiple = allowMultiple;
    }

    // Detect an unambiguous option rename for SELECT templates and cascade it.
    const rename =
      options !== undefined && existing.type === 'SELECT'
        ? detectOptionRename(existing.options, options)
        : null;

    // Keep defaults in step with the options: follow a rename, drop removed options,
    // and keep a single default when multi-select is off.
    if (existing.type === 'SELECT' && (options !== undefined || allowMultiple !== undefined || defaultOptions !== undefined)) {
      const base = defaultOptions ?? existing.defaultOptions.map((d) => (d === rename?.from ? rename.to : d));
      updateData.defaultOptions = normalizeDefaultOptions(
        base,
        options ?? existing.options,
        updateData.allowMultiple ?? existing.allowMultiple
      );
    }

    let template: Awaited<ReturnType<typeof prisma.customFieldTemplate.update<{
      where: { id: string };
      data: { name?: string; options?: string[]; allowMultiple?: boolean; defaultOptions?: string[] };
      include: { _count: { select: { values: true } } };
    }>>>;

    if (rename !== null) {
      // Wrap in a transaction to cascade the option rename
      // User lock first: the rename touches many contacts (lib/db/deadlock.ts).
      await withDeadlockRetry(() => prisma.$transaction(async (tx) => {
        await lockUserRow(tx, session.user.id);
        await tx.customFieldTemplate.update({
          where: { id },
          data: updateData,
        });

        await tx.personCustomFieldValue.updateMany({
          where: { templateId: id, value: rename.from },
          data: { value: rename.to },
        });
      }));

      // Reload with _count after transaction
      const reloaded = await prisma.customFieldTemplate.findFirst({
        where: { id, userId: session.user.id, deletedAt: null },
        include: { _count: { select: { values: true } } },
      });

      if (!reloaded) {
        return apiResponse.notFound('Custom field template not found');
      }

      template = reloaded;
    } else {
      template = await prisma.customFieldTemplate.update({
        where: { id },
        data: updateData,
        include: { _count: { select: { values: true } } },
      });
    }

    return apiResponse.ok({ template: (await withPeopleCounts(prisma, [template]))[0] });
  } catch (error) {
    return handleApiError(error, 'custom-field-templates-update');
  }
});

// DELETE /api/custom-field-templates/[id] - Soft-delete a custom field template
export const DELETE = withAuth(async (_request, session, context) => {
  try {
    const { id } = await context.params;

    const existing = await prisma.customFieldTemplate.findFirst({
      where: {
        id,
        userId: session.user.id,
        deletedAt: null,
      },
    });

    if (!existing) {
      return apiResponse.notFound('Custom field template not found');
    }

    await prisma.customFieldTemplate.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return apiResponse.success();
  } catch (error) {
    return handleApiError(error, 'custom-field-templates-delete');
  }
});
