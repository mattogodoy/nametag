import { prisma } from '@/lib/prisma';
import { apiError } from '@/lib/api-errors';
import {
  setSelfPersonSchema,
  createSelfPersonSchema,
  validateRequest,
} from '@/lib/validations';
import { apiResponse, handleApiError, parseRequestBody, withAuth } from '@/lib/api-utils';
import {
  resolveSelfPersonId,
  setSelfPersonId,
  personNameSelect,
} from '@/lib/services/self-person';
import { createPerson } from '@/lib/services/person';

// GET /api/user/self-person - The Person linked as "me", plus link candidates
export const GET = withAuth(async (_request, session) => {
  try {
    const selfPersonId = await resolveSelfPersonId(session.user.id);

    const [selfPerson, people] = await Promise.all([
      selfPersonId
        ? prisma.person.findFirst({
            where: { id: selfPersonId, userId: session.user.id, deletedAt: null },
            select: personNameSelect,
          })
        : Promise.resolve(null),
      prisma.person.findMany({
        where: { userId: session.user.id, deletedAt: null },
        select: personNameSelect,
        orderBy: { name: 'asc' },
      }),
    ]);

    return apiResponse.ok({ selfPersonId, selfPerson, people });
  } catch (error) {
    return handleApiError(error, 'user-self-person-get');
  }
});

// PUT /api/user/self-person - Link an existing person as "me" (or unlink with null)
export const PUT = withAuth(async (request, session) => {
  try {
    const body = await parseRequestBody(request);
    const validation = validateRequest(setSelfPersonSchema, body);

    if (!validation.success) {
      return validation.response;
    }

    const { personId } = validation.data;

    if (personId !== null) {
      const person = await prisma.person.findFirst({
        where: { id: personId, userId: session.user.id, deletedAt: null },
        select: { id: true },
      });

      if (!person) {
        return apiError(
          'invalid_person_ids',
          'The self person must be one of your people and must not be deleted',
        );
      }
    }

    await setSelfPersonId(session.user.id, personId);

    return apiResponse.ok({ selfPersonId: personId });
  } catch (error) {
    return handleApiError(error, 'user-self-person-update');
  }
});

// POST /api/user/self-person - Create a new person for yourself and link it as "me"
// Only ever runs on an explicit user action; nothing auto-creates a self person.
export const POST = withAuth(async (request, session) => {
  try {
    const body = await parseRequestBody(request);
    const validation = validateRequest(createSelfPersonSchema, body);

    if (!validation.success) {
      return validation.response;
    }

    const person = await createPerson(session.user.id, {
      name: validation.data.name,
      surname: validation.data.surname ?? undefined,
      nickname: validation.data.nickname ?? undefined,
    });

    await setSelfPersonId(session.user.id, person.id);

    return apiResponse.created({ selfPersonId: person.id, person });
  } catch (error) {
    return handleApiError(error, 'user-self-person-create');
  }
});
