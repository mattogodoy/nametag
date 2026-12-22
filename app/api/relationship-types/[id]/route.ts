import { prisma } from '@/lib/prisma';
import { updateRelationshipTypeSchema, validateRequest } from '@/lib/validations';
import { apiResponse, handleApiError, parseRequestBody, withAuth } from '@/lib/api-utils';
import { apiError } from '@/lib/api-errors';
import { getRandomColor } from '@/lib/colors';

export const GET = withAuth(async (_request, session, context) => {
  const { id } = await context.params;

  const relationshipType = await prisma.relationshipType.findFirst({
    where: {
      id,
      userId: session.user.id,
      deletedAt: null,
    },
    include: {
      inverse: {
        select: {
          id: true,
          name: true,
          label: true,
        },
      },
    },
  });

  if (!relationshipType) {
    return apiResponse.notFound('Relationship type not found');
  }

  return apiResponse.ok({ relationshipType });
});

export const PUT = withAuth(async (request, session, context) => {
  try {
    const { id } = await context.params;

    // Check if this type exists and belongs to the user
    const existing = await prisma.relationshipType.findFirst({
      where: {
        id,
        userId: session.user.id,
        deletedAt: null,
      },
    });

    if (!existing) {
      return apiResponse.notFound('Relationship type not found');
    }

    const body = await parseRequestBody(request);
    const validation = validateRequest(updateRelationshipTypeSchema, body);

    if (!validation.success) {
      return validation.response;
    }

    const { name, label, color, lineType, inverseId, inverseLabel, symmetric } = validation.data;

    const normalizedName = name.toUpperCase().replace(/\s+/g, '_');

    // Check if another relationship type with this name already exists (case-insensitive)
    const duplicateType = await prisma.relationshipType.findFirst({
      where: {
        userId: session.user.id,
        name: { equals: normalizedName, mode: 'insensitive' },
        id: { not: id }, // Exclude the current type being updated
        deletedAt: null,
      },
    });

    if (duplicateType) {
      return apiError('relationship_type_name_taken', 'A relationship type with this name already exists');
    }

    // Handle symmetric relationships (e.g., friend <-> friend)
    if (symmetric) {
      const relationshipType = await prisma.relationshipType.update({
        where: { id },
        data: {
          name: normalizedName,
          label,
          color: color ?? existing.color ?? getRandomColor(),
          lineType,
          inverseId: id, // Points to itself
        },
        include: {
          inverse: {
            select: {
              id: true,
              name: true,
              label: true,
            },
          },
        },
      });

      return apiResponse.ok({ relationshipType });
    }

    let finalInverseId = inverseId || null;

    // If inverseLabel is provided (new type to create), create it first
    if (inverseLabel && !inverseId) {
      const inverseName = inverseLabel
        .toUpperCase()
        .trim()
        .replace(/[^A-Z0-9\s]/g, '')
        .replace(/\s+/g, '_');

      // Check if inverse type already exists
      const existingInverseType = await prisma.relationshipType.findFirst({
        where: {
          userId: session.user.id,
          name: { equals: inverseName, mode: 'insensitive' },
          deletedAt: null,
        },
      });

      if (existingInverseType) {
        return apiError(
          'relationship_type_name_taken',
          `The inverse relationship type "${inverseLabel}" already exists`,
          { name: inverseLabel }
        );
      }

      // Create the inverse type with the same color
      const inverseType = await prisma.relationshipType.create({
        data: {
          userId: session.user.id,
          name: inverseName,
          label: inverseLabel,
          color: color || getRandomColor(),
          inverseId: id, // Link back to the type being edited
        },
      });

      finalInverseId = inverseType.id;
    }

    const relationshipType = await prisma.relationshipType.update({
      where: { id },
      data: {
        name: normalizedName,
        label,
        color: color ?? existing.color ?? getRandomColor(),
        lineType,
        inverseId: finalInverseId,
      },
      include: {
        inverse: {
          select: {
            id: true,
            name: true,
            label: true,
          },
        },
      },
    });

    // Update inverse relationship's color to match
    if (finalInverseId && finalInverseId !== id) {
      await prisma.relationshipType.update({
        where: { id: finalInverseId },
        data: { color: color ?? existing.color ?? getRandomColor(), lineType },
      });
    }

    return apiResponse.ok({ relationshipType });
  } catch (error) {
    return handleApiError(error, 'relationship-types-update');
  }
});

export const DELETE = withAuth(async (_request, session, context) => {
  try {
    const { id } = await context.params;

    // Check if this type exists and belongs to the user
    const existing = await prisma.relationshipType.findFirst({
      where: {
        id,
        userId: session.user.id,
        deletedAt: null,
      },
    });

    if (!existing) {
      return apiResponse.notFound('Relationship type not found');
    }

    // Check if type is in use by active (non-deleted) people
    const inUseCount = await prisma.relationship.count({
      where: {
        relationshipTypeId: id,
        deletedAt: null,
        person: { deletedAt: null },
        relatedPerson: { deletedAt: null },
      },
    });

    if (inUseCount > 0) {
      return apiError(
        'bad_request',
        `Cannot delete relationship type that is in use by ${inUseCount} relationship(s)`
      );
    }

    // Soft delete the relationship type (set deletedAt instead of removing)
    await prisma.relationshipType.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });

    return apiResponse.success();
  } catch (error) {
    return handleApiError(error, 'relationship-types-delete');
  }
});
