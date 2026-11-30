import { validationFailed } from '@/lib/api-errors';
import { prisma } from '@/lib/prisma';
import { apiResponse, handleApiError, withAuth } from '@/lib/api-utils';
import { z } from 'zod';

const ignoreSchema = z.object({
  importIds: z.array(z.string()).min(1, 'No contacts selected'),
  ignored: z.boolean(),
});

// Mark CardDAV pending imports as ignored (or bring them back). Ignored rows
// stay in the table so discovery keeps skipping them on future syncs.
export const POST = withAuth(async (request, session) => {
  try {
    const body = await request.json();
    const validationResult = ignoreSchema.safeParse(body);

    if (!validationResult.success) {
      return validationFailed(validationResult.error.issues, 'Invalid input', validationResult.error.issues);
    }

    const { importIds, ignored } = validationResult.data;

    const result = await prisma.cardDavPendingImport.updateMany({
      where: {
        id: { in: importIds },
        connection: { userId: session.user.id },
      },
      data: { ignoredAt: ignored ? new Date() : null },
    });

    return apiResponse.ok({ updated: result.count });
  } catch (error) {
    return handleApiError(error, 'carddav-import-ignore');
  }
});
