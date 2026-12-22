/**
 * Person service — centralised create / update / delete / restore / merge logic.
 *
 * HTTP concerns (auth, validation, billing, photo upload) stay in the route
 * layer.  This module handles only the Prisma writes and CardDAV side-effects.
 */

import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { prisma, prismaIncludingDeleted } from '@/lib/prisma';
import { createPersonSchema, updatePersonSchema } from '@/lib/validations';
import { sanitizeName, sanitizeNotes } from '@/lib/sanitize';
import { yearUnknownDate } from '@/lib/date-format';
import { autoExportPerson, autoUpdatePerson } from '@/lib/carddav/auto-export';
import { geocodePersonAddresses } from '@/lib/geocoding/geocode-person';
import { personUpdateInclude, personDetailsInclude } from '@/lib/prisma-queries';
import {
  setUserRelationship,
  attachDerivedRelationshipToUser,
  getDerivedRelationshipToUserId,
} from '@/lib/services/user-relationship';
import { createModuleLogger } from '@/lib/logger';
import { lockUserRow } from '@/lib/db/user-lock';
import { withDeadlockRetry } from '@/lib/db/deadlock';

const log = createModuleLogger('person-service');

// ---------------------------------------------------------------------------
// Exported types
// ---------------------------------------------------------------------------

export type PersonInput = z.infer<typeof createPersonSchema>;
export type PersonUpdateInput = z.infer<typeof updatePersonSchema>;

/** Scalar field overrides accepted by mergePeople. */
export type MergeOverrides = {
  name?: string;
  surname?: string | null;
  middleName?: string | null;
  secondLastName?: string | null;
  nickname?: string | null;
  displayNameOverride?: string | null;
  /** @deprecated alias for displayNameOverride, kept for API compatibility. */
  cardDavDisplayName?: string | null;
  prefix?: string | null;
  suffix?: string | null;
  organization?: string | null;
  jobTitle?: string | null;
  gender?: string | null;
  photo?: string | null;
  notes?: string | null;
  anniversary?: string | null;
  lastContact?: string | null;
  relationshipToUserId?: string | null;
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Resolve the displayNameOverride value from an input that may still use the
 * deprecated cardDavDisplayName alias. An explicit displayNameOverride always
 * wins (including an explicit null to clear the field).
 */
function resolveDisplayNameOverride(
  displayNameOverride: string | null | undefined,
  cardDavDisplayName: string | null | undefined,
): string | null | undefined {
  return displayNameOverride !== undefined ? displayNameOverride : cardDavDisplayName;
}

/** Convert an importantDate input to the Prisma create shape. */
function mapImportantDate(date: NonNullable<PersonInput['importantDates']>[number]) {
  // Calendar dates are stored as UTC midnight. `setFullYear` would rewrite the
  // year in local time and store a different instant than the important-dates
  // API and the CardDAV importer do for the same day, so read and rebuild the
  // UTC components instead.
  const parsed = new Date(date.date);
  const dateValue = date.yearUnknown
    ? yearUnknownDate(parsed.getUTCMonth(), parsed.getUTCDate())
    : parsed;

  return {
    title: date.title,
    type: date.type ?? null,
    date: dateValue,
    reminderEnabled: date.reminderEnabled ?? false,
    reminderType: date.reminderEnabled ? date.reminderType : null,
    reminderInterval:
      date.reminderEnabled && date.reminderType === 'RECURRING' ? date.reminderInterval : null,
    reminderIntervalUnit:
      date.reminderEnabled && date.reminderType === 'RECURRING' ? date.reminderIntervalUnit : null,
    reminderLeadDays: date.reminderEnabled ? date.reminderLeadDays ?? null : null,
  };
}

/** The reminder bookkeeping columns, as they should be written on a recreate. */
interface ReminderStamps {
  lastReminderSent: Date | null;
  lastLeadReminderSent: Date | null;
}

/** The stored columns a recreate needs in order to decide what to carry over. */
interface ExistingImportantDate extends ReminderStamps {
  date: Date;
  reminderType: string | null;
  reminderInterval: number | null;
  reminderIntervalUnit: string | null;
  reminderLeadDays: number | null;
}

/**
 * Decide which reminder timestamps survive the delete-and-recreate of a kept
 * important date.
 *
 * Keeping them matters because the recreate would otherwise re-arm mail that
 * already went out: saving an unrelated field on a person would resend the
 * advance notice for every date still inside its lead window, and the day-of
 * reminder for anything due today.
 *
 * Dropping them matters just as much once the schedule itself changes. A stamp
 * records "the reminder for this schedule already fired", so carrying it onto a
 * different schedule silences the new one: correcting a birthday from August to
 * September after the August mail had gone out would leave lastReminderSent in
 * the current year, and the yearly branch would then skip September entirely.
 * A changed schedule starts with a clean slate.
 *
 * The lead stamp additionally depends on the lead time, since the window it was
 * recorded against moves when that value changes.
 */
function carriedReminderStamps(
  incoming: ReturnType<typeof mapImportantDate>,
  previous: ExistingImportantDate | undefined
): ReminderStamps | undefined {
  if (!previous) return undefined;

  const sameSchedule =
    previous.date.getTime() === incoming.date.getTime() &&
    previous.reminderType === incoming.reminderType &&
    previous.reminderInterval === incoming.reminderInterval &&
    previous.reminderIntervalUnit === incoming.reminderIntervalUnit;

  if (!sameSchedule) return undefined;

  return {
    lastReminderSent: previous.lastReminderSent,
    lastLeadReminderSent:
      previous.reminderLeadDays === incoming.reminderLeadDays
        ? previous.lastLeadReminderSent
        : null,
  };
}

// ---------------------------------------------------------------------------
// createPerson
// ---------------------------------------------------------------------------

/**
 * Create a new person with all nested writes and schedule CardDAV auto-export.
 *
 * Does NOT handle:
 * - Auth / session checks
 * - Billing limit checks
 * - Photo upload (call savePhoto in the route, then pass the filename)
 * - `connectedThroughId` relationship creation (route concern)
 */
export async function createPerson(userId: string, data: PersonInput) {
  const {
    name,
    surname,
    middleName,
    secondLastName,
    nickname,
    prefix,
    suffix,
    uid,
    organization,
    jobTitle,
    photo,
    gender,
    anniversary,
    lastContact,
    notes,
    relationshipToUserId,
    groupIds,
    importantDates,
    contactReminderEnabled,
    contactReminderInterval,
    contactReminderIntervalUnit,
    cardDavSyncEnabled,
    displayNameOverride,
    cardDavDisplayName,
    phoneNumbers,
    emails,
    addresses,
    urls,
    imHandles,
    locations,
    customFields,
  } = data;

  const sanitizedName = sanitizeName(name) || name;
  const sanitizedSurname = surname ? sanitizeName(surname) : null;
  const sanitizedMiddleName = middleName ? sanitizeName(middleName) : null;
  const sanitizedSecondLastName = secondLastName ? sanitizeName(secondLastName) : null;
  const sanitizedNickname = nickname ? sanitizeName(nickname) : null;
  const resolvedDisplayNameOverride = resolveDisplayNameOverride(displayNameOverride, cardDavDisplayName);
  const sanitizedDisplayNameOverride = resolvedDisplayNameOverride
    ? sanitizeName(resolvedDisplayNameOverride)
    : null;
  const sanitizedNotes = notes ? sanitizeNotes(notes) : null;

  const person = await prisma.person.create({
    data: {
      user: { connect: { id: userId } },
      name: sanitizedName,
      surname: sanitizedSurname,
      middleName: sanitizedMiddleName,
      secondLastName: sanitizedSecondLastName,
      nickname: sanitizedNickname,
      prefix: prefix ?? null,
      suffix: suffix ?? null,
      uid: uid ?? null,
      organization: organization ?? null,
      jobTitle: jobTitle ?? null,
      photo: photo ?? null,
      gender: gender ?? null,
      anniversary: anniversary ? new Date(anniversary) : null,
      lastContact: lastContact ? new Date(lastContact) : null,
      notes: sanitizedNotes,
      contactReminderEnabled: contactReminderEnabled ?? false,
      contactReminderInterval: contactReminderEnabled ? contactReminderInterval : null,
      contactReminderIntervalUnit: contactReminderEnabled ? contactReminderIntervalUnit : null,
      cardDavSyncEnabled: cardDavSyncEnabled ?? true,
      displayNameOverride: sanitizedDisplayNameOverride,
      groups: groupIds
        ? { create: groupIds.map((groupId) => ({ groupId })) }
        : undefined,
      importantDates:
        importantDates && importantDates.length > 0
          ? { create: importantDates.map(mapImportantDate) }
          : undefined,
      phoneNumbers:
        phoneNumbers && phoneNumbers.length > 0
          ? { create: phoneNumbers.map((p) => ({ type: p.type, number: p.number })) }
          : undefined,
      emails:
        emails && emails.length > 0
          ? { create: emails.map((e) => ({ type: e.type, email: e.email })) }
          : undefined,
      addresses:
        addresses && addresses.length > 0
          ? {
              create: addresses.map((a) => ({
                type: a.type,
                streetLine1: a.streetLine1 ?? null,
                streetLine2: a.streetLine2 ?? null,
                locality: a.locality ?? null,
                region: a.region ?? null,
                postalCode: a.postalCode ?? null,
                country: a.country ?? null,
              })),
            }
          : undefined,
      urls:
        urls && urls.length > 0
          ? { create: urls.map((u) => ({ type: u.type, url: u.url })) }
          : undefined,
      imHandles:
        imHandles && imHandles.length > 0
          ? { create: imHandles.map((im) => ({ protocol: im.protocol, handle: im.handle })) }
          : undefined,
      locations:
        locations && locations.length > 0
          ? {
              create: locations.map((loc) => ({
                type: loc.type,
                latitude: loc.latitude,
                longitude: loc.longitude,
              })),
            }
          : undefined,
      customFields:
        customFields && customFields.length > 0
          ? {
              create: customFields.map((f) => ({
                key: f.key,
                value: f.value,
                type: f.type ?? null,
              })),
            }
          : undefined,
    },
    include: personDetailsInclude(),
  });

  // A relationship to the user is stored as Relationship rows with the
  // self person (issue #71); the legacy relationshipToUserId input is
  // converted, never stored. The returned person carries the derived
  // relationshipToUserId / relationshipToUser values for API readers.
  if (relationshipToUserId) {
    await setUserRelationship(userId, person.id, relationshipToUserId);
    await attachDerivedRelationshipToUser(userId, [person]);
  }

  // Auto-export to CardDAV (background, non-blocking)
  if (cardDavSyncEnabled !== false) {
    autoExportPerson(person.id).catch((error: unknown) => {
      log.error(
        {
          err: error instanceof Error ? error : new Error(String(error)),
          personId: person.id,
        },
        'Auto-export failed',
      );
    });
  }

  // Geocode addresses for the map (background, non-blocking)
  geocodePersonAddresses(person.id).catch((error: unknown) => {
    log.error(
      {
        err: error instanceof Error ? error : new Error(String(error)),
        personId: person.id,
      },
      'Background geocoding failed',
    );
  });

  return person;
}

// ---------------------------------------------------------------------------
// updatePerson
// ---------------------------------------------------------------------------

/**
 * Update a person.  Only fields present in `data` are written.
 * Multi-value relations use the deleteMany + create pattern.
 *
 * Does NOT handle:
 * - Auth / session checks
 * - Billing limit checks
 * - Photo upload (pass the filename in `data.photo`)
 */
export async function updatePerson(id: string, userId: string, data: PersonUpdateInput) {
  // Verify ownership
  const existingPerson = await prisma.person.findUnique({
    where: { id, userId, deletedAt: null },
  });

  if (!existingPerson) {
    return null;
  }

  const {
    name,
    surname,
    middleName,
    secondLastName,
    nickname,
    prefix,
    suffix,
    uid,
    organization,
    jobTitle,
    photo,
    gender,
    anniversary,
    lastContact,
    notes,
    relationshipToUserId,
    groupIds,
    importantDates,
    contactReminderEnabled,
    contactReminderInterval,
    contactReminderIntervalUnit,
    cardDavSyncEnabled,
    displayNameOverride,
    cardDavDisplayName,
    phoneNumbers,
    emails,
    addresses,
    urls,
    imHandles,
    locations,
    customFields,
  } = data;

  const sanitizedName = name !== undefined ? sanitizeName(name) || name : undefined;
  const sanitizedSurname = surname !== undefined ? (surname ? sanitizeName(surname) : null) : undefined;
  const sanitizedMiddleName = middleName !== undefined ? (middleName ? sanitizeName(middleName) : null) : undefined;
  const sanitizedSecondLastName = secondLastName !== undefined ? (secondLastName ? sanitizeName(secondLastName) : null) : undefined;
  const sanitizedNickname = nickname !== undefined ? (nickname ? sanitizeName(nickname) : null) : undefined;
  const sanitizedNotes = notes !== undefined ? (notes ? sanitizeNotes(notes) : null) : undefined;

  const updateData: Prisma.PersonUpdateInput = {};

  if (name !== undefined) updateData.name = sanitizedName;
  if (surname !== undefined) updateData.surname = sanitizedSurname;
  if (middleName !== undefined) updateData.middleName = sanitizedMiddleName;
  if (secondLastName !== undefined) updateData.secondLastName = sanitizedSecondLastName;
  if (nickname !== undefined) updateData.nickname = sanitizedNickname;
  if (prefix !== undefined) updateData.prefix = prefix ?? null;
  if (suffix !== undefined) updateData.suffix = suffix ?? null;
  if (uid !== undefined) updateData.uid = uid ?? null;
  if (organization !== undefined) updateData.organization = organization ?? null;
  if (jobTitle !== undefined) updateData.jobTitle = jobTitle ?? null;
  if (photo !== undefined) updateData.photo = photo ?? null;
  if (gender !== undefined) updateData.gender = gender ?? null;
  if (anniversary !== undefined) updateData.anniversary = anniversary ? new Date(anniversary) : null;
  if (lastContact !== undefined) updateData.lastContact = lastContact ? new Date(lastContact) : null;
  if (notes !== undefined) updateData.notes = sanitizedNotes;

  if (contactReminderEnabled !== undefined) {
    updateData.contactReminderEnabled = contactReminderEnabled;
    updateData.contactReminderInterval = contactReminderEnabled ? contactReminderInterval : null;
    updateData.contactReminderIntervalUnit = contactReminderEnabled ? contactReminderIntervalUnit : null;
  }

  if (cardDavSyncEnabled !== undefined) {
    updateData.cardDavSyncEnabled = cardDavSyncEnabled;
  }

  const resolvedDisplayNameOverride = resolveDisplayNameOverride(displayNameOverride, cardDavDisplayName);
  if (resolvedDisplayNameOverride !== undefined) {
    const sanitized = resolvedDisplayNameOverride ? sanitizeName(resolvedDisplayNameOverride) : null;
    updateData.displayNameOverride = sanitized || null;
  }

  if (groupIds !== undefined) {
    updateData.groups = {
      deleteMany: {},
      create: groupIds.map((groupId) => ({ groupId })),
    };
  }

  if (importantDates !== undefined) {
    // Soft-delete removed dates instead of hard-deleting everything.
    // IDs present in the input are kept; missing IDs are soft-deleted.
    const incomingIds = importantDates
      .map((d) => d.id)
      .filter((idVal): idVal is string => idVal != null);

    const existingDates = await prisma.importantDate.findMany({
      where: { personId: id, deletedAt: null },
      select: {
        id: true,
        date: true,
        reminderType: true,
        reminderInterval: true,
        reminderIntervalUnit: true,
        reminderLeadDays: true,
        lastReminderSent: true,
        lastLeadReminderSent: true,
      },
    });

    const existingById = new Map(existingDates.map((d) => [d.id, d]));

    const removedIds = existingDates
      .map((d) => d.id)
      .filter((existingId) => !incomingIds.includes(existingId));

    if (removedIds.length > 0) {
      await prisma.importantDate.updateMany({
        where: { id: { in: removedIds } },
        data: { deletedAt: new Date() },
      });
    }

    // Hard-delete only the kept dates (they'll be recreated with fresh data).
    // New dates (no id) are just created. Scoped to this person so a caller
    // cannot name an id belonging to someone else's record and delete it.
    if (incomingIds.length > 0) {
      await prisma.importantDate.deleteMany({
        where: { personId: id, id: { in: incomingIds } },
      });
    }

    updateData.importantDates = {
      create: importantDates.map((date) => {
        const mapped = mapImportantDate(date);
        return {
          ...mapped,
          ...carriedReminderStamps(mapped, date.id ? existingById.get(date.id) : undefined),
        };
      }),
    };
  }

  if (phoneNumbers !== undefined) {
    updateData.phoneNumbers = {
      deleteMany: {},
      create: phoneNumbers.map((p) => ({ type: p.type, number: p.number })),
    };
  }

  if (emails !== undefined) {
    updateData.emails = {
      deleteMany: {},
      create: emails.map((e) => ({ type: e.type, email: e.email })),
    };
  }

  if (addresses !== undefined) {
    updateData.addresses = {
      deleteMany: {},
      create: addresses.map((a) => ({
        type: a.type,
        streetLine1: a.streetLine1 ?? null,
        streetLine2: a.streetLine2 ?? null,
        locality: a.locality ?? null,
        region: a.region ?? null,
        postalCode: a.postalCode ?? null,
        country: a.country ?? null,
      })),
    };
  }

  if (urls !== undefined) {
    updateData.urls = {
      deleteMany: {},
      create: urls.map((u) => ({ type: u.type, url: u.url })),
    };
  }

  if (imHandles !== undefined) {
    updateData.imHandles = {
      deleteMany: {},
      create: imHandles.map((im) => ({ protocol: im.protocol, handle: im.handle })),
    };
  }

  if (locations !== undefined) {
    updateData.locations = {
      deleteMany: {},
      create: locations.map((loc) => ({
        type: loc.type,
        latitude: loc.latitude,
        longitude: loc.longitude,
      })),
    };
  }

  if (customFields !== undefined) {
    updateData.customFields = {
      deleteMany: {},
      create: customFields.map((f) => ({
        key: f.key,
        value: f.value,
        type: f.type ?? null,
      })),
    };
  }

  const person = await prisma.person.update({
    where: { id },
    data: updateData,
    include: personUpdateInclude(),
  });

  // A relationship to the user is stored as Relationship rows with the
  // self person (issue #71); a supplied relationshipToUserId (including
  // an explicit null) is converted into rows, never stored. The
  // returned person carries the derived values for API readers.
  if (relationshipToUserId !== undefined) {
    await setUserRelationship(userId, id, relationshipToUserId);
    await attachDerivedRelationshipToUser(userId, [person]);
  }

  // CardDAV sync — use stored value as default when input doesn't specify.
  // Skip when sync was just toggled ON: the route handler handles that
  // transition with an explicit autoExportPerson call. Running both would
  // race and create duplicate vCards / hit the unique constraint on personId.
  const shouldSync = cardDavSyncEnabled ?? existingPerson.cardDavSyncEnabled;
  const justEnabled = cardDavSyncEnabled === true && !existingPerson.cardDavSyncEnabled;
  if (shouldSync !== false && !justEnabled) {
    autoUpdatePerson(person.id).catch((error: unknown) => {
      log.error(
        {
          err: error instanceof Error ? error : new Error(String(error)),
          personId: person.id,
        },
        'Auto-update failed',
      );
    });
  }

  // Geocode addresses for the map (background, non-blocking)
  geocodePersonAddresses(person.id).catch((error: unknown) => {
    log.error(
      {
        err: error instanceof Error ? error : new Error(String(error)),
        personId: person.id,
      },
      'Background geocoding failed',
    );
  });

  return person;
}

// ---------------------------------------------------------------------------
// deletePerson
// ---------------------------------------------------------------------------

/**
 * Soft-delete a person (sets deletedAt).
 *
 * Returns the deleted person's id, or null if not found / not owned.
 */
export async function deletePerson(id: string, userId: string): Promise<string | null> {
  const existingPerson = await prisma.person.findUnique({
    where: { id, userId, deletedAt: null },
  });

  if (!existingPerson) {
    return null;
  }

  // Delete CardDAV mapping so the contact can be re-imported if it still exists on server
  await prisma.cardDavMapping.deleteMany({
    where: { personId: id },
  });

  await prisma.person.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  // If the deleted person was the user's self person, clear the link
  // now (at delete time) so reads never have to repair it.
  await prisma.user.updateMany({
    where: { id: userId, selfPersonId: id },
    data: { selfPersonId: null },
  });

  return id;
}

// ---------------------------------------------------------------------------
// restorePerson
// ---------------------------------------------------------------------------

/**
 * Restore a soft-deleted person (clears deletedAt).
 *
 * Returns the restored person's id, or null if not found / not owned.
 */
export async function restorePerson(id: string, userId: string): Promise<string | null> {
  const existingPerson = await prismaIncludingDeleted.person.findUnique({
    where: { id, userId },
  });

  if (!existingPerson || existingPerson.deletedAt === null) {
    return null;
  }

  await prismaIncludingDeleted.person.update({
    where: { id },
    data: { deletedAt: null },
  });

  return id;
}

// ---------------------------------------------------------------------------
// mergePeople
// ---------------------------------------------------------------------------

const SCALAR_STRING_FIELDS = [
  'name', 'surname', 'middleName', 'secondLastName', 'nickname',
  'displayNameOverride',
  'prefix', 'suffix', 'organization', 'jobTitle', 'gender', 'photo', 'notes',
] as const;

type ScalarStringField = typeof SCALAR_STRING_FIELDS[number];

/** Full include used when fetching people for merge. */
const mergeFullInclude = {
  groups: true,
  relationshipsFrom: { where: { deletedAt: null } },
  relationshipsTo: { where: { deletedAt: null } },
  phoneNumbers: true,
  emails: true,
  addresses: true,
  urls: true,
  imHandles: true,
  locations: true,
  customFields: true,
  customFieldValues: true,
  importantDates: true,
} as const;

/**
 * Merge `sourceId` into `targetId` in a single transaction.
 * The source is soft-deleted after the merge.
 *
 * Returns the targetId, or null if either person is not found / not owned.
 */
export async function mergePeople(
  targetId: string,
  sourceId: string,
  userId: string,
  overrides?: MergeOverrides,
): Promise<string | null> {
  const [target, source] = await Promise.all([
    prisma.person.findUnique({
      where: { id: targetId, userId, deletedAt: null },
      include: mergeFullInclude,
    }),
    prisma.person.findUnique({
      where: { id: sourceId, userId, deletedAt: null },
      include: mergeFullInclude,
    }),
  ]);

  if (!target || !source) {
    return null;
  }

  // Build scalar updates from overrides + auto-transfer empty fields
  const scalarUpdates: Prisma.PersonUpdateInput = {};

  if (overrides) {
    // Honor the deprecated cardDavDisplayName alias, matching create/update.
    const resolved = resolveDisplayNameOverride(overrides.displayNameOverride, overrides.cardDavDisplayName);
    if (resolved !== undefined) {
      overrides = { ...overrides, displayNameOverride: resolved };
    }
    for (const field of SCALAR_STRING_FIELDS) {
      if (field in overrides) {
        (scalarUpdates as Record<string, unknown>)[field] = overrides[field as ScalarStringField];
      }
    }
    if ('anniversary' in overrides) {
      scalarUpdates.anniversary = overrides.anniversary ? new Date(overrides.anniversary) : null;
    }
    if ('lastContact' in overrides) {
      scalarUpdates.lastContact = overrides.lastContact ? new Date(overrides.lastContact) : null;
    }
  }

  // Auto-transfer scalar fields that are empty on target
  for (const field of SCALAR_STRING_FIELDS) {
    if (!(field in scalarUpdates) && !target[field] && source[field]) {
      scalarUpdates[field] = source[field];
    }
  }
  for (const dateField of ['anniversary', 'lastContact'] as const) {
    if (!(dateField in scalarUpdates) && !target[dateField] && source[dateField]) {
      scalarUpdates[dateField] = source[dateField];
    }
  }
  // Relationships to the user live in Relationship rows with the self
  // person (issue #71), not in a Person column, so merge resolves them
  // through the derived values and applies the outcome after the
  // transaction: an explicit override wins, otherwise the target keeps
  // its own relationship and inherits the source's only when it has
  // none.
  const [targetUserRelationshipTypeId, sourceUserRelationshipTypeId] = await Promise.all([
    getDerivedRelationshipToUserId(userId, targetId),
    getDerivedRelationshipToUserId(userId, sourceId),
  ]);

  let mergedUserRelationshipTypeId: string | null | undefined;
  if (overrides && 'relationshipToUserId' in overrides) {
    mergedUserRelationshipTypeId = overrides.relationshipToUserId ?? null;
  } else if (!targetUserRelationshipTypeId && sourceUserRelationshipTypeId) {
    mergedUserRelationshipTypeId = sourceUserRelationshipTypeId;
  }

  // Determine groups to add
  const targetGroupIds = new Set(target.groups.map((g) => g.groupId));
  const newGroupIds = source.groups
    .filter((g) => !targetGroupIds.has(g.groupId))
    .map((g) => g.groupId);

  // Deduplicate multi-value fields
  const targetPhones = new Set(target.phoneNumbers.map((p) => p.number));
  const targetEmails = new Set(target.emails.map((e) => e.email.toLowerCase()));
  const targetUrls = new Set(target.urls.map((u) => u.url.toLowerCase()));
  const targetImHandles = new Set(target.imHandles.map((im) => `${im.protocol}:${im.handle}`.toLowerCase()));
  const targetAddresses = new Set(
    target.addresses.map((a) =>
      [a.streetLine1, a.streetLine2, a.locality, a.region, a.postalCode, a.country]
        .map((v) => (v ?? '').toLowerCase().trim())
        .join('|')
    )
  );
  const targetLocations = new Set(target.locations.map((l) => `${l.latitude},${l.longitude}`));
  const targetCustomFields = new Set(target.customFields.map((f) => `${f.key}:${f.value}`));
  const targetTemplateIds = new Set(
    target.customFieldValues?.map((v) => v.templateId) ?? []
  );
  const targetImportantDates = new Set(
    target.importantDates.map((d) =>
      `${d.title}:${d.date instanceof Date ? d.date.toISOString() : d.date}`
    )
  );

  const phonesToTransfer = source.phoneNumbers.filter((p) => !targetPhones.has(p.number));
  const emailsToTransfer = source.emails.filter((e) => !targetEmails.has(e.email.toLowerCase()));
  const urlsToTransfer = source.urls.filter((u) => !targetUrls.has(u.url.toLowerCase()));
  const imHandlesToTransfer = source.imHandles.filter(
    (im) => !targetImHandles.has(`${im.protocol}:${im.handle}`.toLowerCase())
  );
  const addressesToTransfer = source.addresses.filter((a) => {
    const key = [a.streetLine1, a.streetLine2, a.locality, a.region, a.postalCode, a.country]
      .map((v) => (v ?? '').toLowerCase().trim())
      .join('|');
    return !targetAddresses.has(key);
  });
  const locationsToTransfer = source.locations.filter(
    (l) => !targetLocations.has(`${l.latitude},${l.longitude}`)
  );
  const customFieldsToTransfer = source.customFields.filter(
    (f) => !targetCustomFields.has(`${f.key}:${f.value}`)
  );
  const customFieldValuesToTransfer = (source.customFieldValues ?? []).filter(
    (v) => !targetTemplateIds.has(v.templateId)
  );
  const importantDatesToTransfer = source.importantDates.filter((d) => {
    const key = `${d.title}:${d.date instanceof Date ? d.date.toISOString() : d.date}`;
    return !targetImportantDates.has(key);
  });

  // Determine relationships to re-parent
  const targetRelatedFromIds = new Set(target.relationshipsFrom.map((r) => r.relatedPersonId));
  const targetRelatedToIds = new Set(target.relationshipsTo.map((r) => r.personId));

  const relsFromToTransfer = source.relationshipsFrom.filter((r) => {
    if (r.relatedPersonId === targetId) return false;
    if (targetRelatedFromIds.has(r.relatedPersonId)) return false;
    return true;
  });

  const relsToToTransfer = source.relationshipsTo.filter((r) => {
    if (r.personId === targetId) return false;
    if (targetRelatedToIds.has(r.personId)) return false;
    return true;
  });

  const transferredRelIds = new Set([
    ...relsFromToTransfer.map((r) => r.id),
    ...relsToToTransfer.map((r) => r.id),
  ]);

  const leftoverRelIds = [
    ...source.relationshipsFrom.map((r) => r.id),
    ...source.relationshipsTo.map((r) => r.id),
  ].filter((relId) => !transferredRelIds.has(relId));

  // Takes the user lock first so it queues behind other multi-contact
  // writes instead of deadlocking with them (lib/db/deadlock.ts).
  await withDeadlockRetry(() => prisma.$transaction(async (tx) => {
    await lockUserRow(tx, userId);

    // (a) Apply scalar updates
    if (Object.keys(scalarUpdates).length > 0) {
      await tx.person.update({ where: { id: targetId }, data: scalarUpdates });
    }

    // (b) Transfer multi-value fields (re-parent non-duplicates, cleanup rest)
    type MultiValueOp = {
      items: Array<{ id: string }>;
      transfer: (ids: string[]) => Promise<unknown>;
      cleanup: () => Promise<unknown>;
    };

    const multiValueOps: MultiValueOp[] = [
      {
        items: phonesToTransfer,
        transfer: (ids) => tx.personPhone.updateMany({ where: { id: { in: ids } }, data: { personId: targetId } }),
        cleanup: () => tx.personPhone.deleteMany({ where: { personId: sourceId } }),
      },
      {
        items: emailsToTransfer,
        transfer: (ids) => tx.personEmail.updateMany({ where: { id: { in: ids } }, data: { personId: targetId } }),
        cleanup: () => tx.personEmail.deleteMany({ where: { personId: sourceId } }),
      },
      {
        items: addressesToTransfer,
        transfer: (ids) => tx.personAddress.updateMany({ where: { id: { in: ids } }, data: { personId: targetId } }),
        cleanup: () => tx.personAddress.deleteMany({ where: { personId: sourceId } }),
      },
      {
        items: urlsToTransfer,
        transfer: (ids) => tx.personUrl.updateMany({ where: { id: { in: ids } }, data: { personId: targetId } }),
        cleanup: () => tx.personUrl.deleteMany({ where: { personId: sourceId } }),
      },
      {
        items: imHandlesToTransfer,
        transfer: (ids) => tx.personIM.updateMany({ where: { id: { in: ids } }, data: { personId: targetId } }),
        cleanup: () => tx.personIM.deleteMany({ where: { personId: sourceId } }),
      },
      {
        items: locationsToTransfer,
        transfer: (ids) => tx.personLocation.updateMany({ where: { id: { in: ids } }, data: { personId: targetId } }),
        cleanup: () => tx.personLocation.deleteMany({ where: { personId: sourceId } }),
      },
      {
        items: customFieldsToTransfer,
        transfer: (ids) => tx.personCustomField.updateMany({ where: { id: { in: ids } }, data: { personId: targetId } }),
        cleanup: () => tx.personCustomField.deleteMany({ where: { personId: sourceId } }),
      },
      {
        items: customFieldValuesToTransfer,
        transfer: (ids) => tx.personCustomFieldValue.updateMany({ where: { id: { in: ids } }, data: { personId: targetId } }),
        cleanup: () => tx.personCustomFieldValue.deleteMany({ where: { personId: sourceId } }),
      },
      {
        items: importantDatesToTransfer,
        transfer: (ids) => tx.importantDate.updateMany({ where: { id: { in: ids } }, data: { personId: targetId } }),
        cleanup: () => tx.importantDate.deleteMany({ where: { personId: sourceId } }),
      },
    ];

    for (const { items, transfer } of multiValueOps) {
      if (items.length > 0) {
        await transfer(items.map((x) => x.id));
      }
    }

    // (c) Transfer groups
    if (newGroupIds.length > 0) {
      await tx.personGroup.createMany({
        data: newGroupIds.map((groupId) => ({ personId: targetId, groupId })),
      });
    }

    // (d) Re-parent relationships
    if (relsFromToTransfer.length > 0) {
      await tx.relationship.updateMany({
        where: { id: { in: relsFromToTransfer.map((r) => r.id) } },
        data: { personId: targetId },
      });
    }
    if (relsToToTransfer.length > 0) {
      await tx.relationship.updateMany({
        where: { id: { in: relsToToTransfer.map((r) => r.id) } },
        data: { relatedPersonId: targetId },
      });
    }

    // (d2) Re-parent journal entry references; remove any that would collide
    // with an existing target reference (the join has @@unique on
    // [journalEntryId, personId]). Without this step, the source's join rows
    // remain pointing at a soft-deleted person and disappear from the journal
    // UI, which filters out people with deletedAt set.
    const targetJournalRefs = await tx.journalEntryPerson.findMany({
      where: { personId: targetId },
      select: { journalEntryId: true },
    });
    const targetJournalEntryIds = targetJournalRefs.map((r) => r.journalEntryId);

    if (targetJournalEntryIds.length > 0) {
      await tx.journalEntryPerson.deleteMany({
        where: {
          personId: sourceId,
          journalEntryId: { in: targetJournalEntryIds },
        },
      });
    }

    await tx.journalEntryPerson.updateMany({
      where: { personId: sourceId },
      data: { personId: targetId },
    });

    // (e) Delete source's CardDAV mapping
    await tx.cardDavMapping.deleteMany({ where: { personId: sourceId } });

    // (f) Delete source's remaining group memberships
    await tx.personGroup.deleteMany({ where: { personId: sourceId } });

    // Soft-delete leftover self-referential relationships
    if (leftoverRelIds.length > 0) {
      await tx.relationship.updateMany({
        where: { id: { in: leftoverRelIds } },
        data: { deletedAt: new Date() },
      });
    }

    // Cleanup remaining source multi-value records
    for (const { cleanup } of multiValueOps) {
      await cleanup();
    }

    // (g) Soft-delete the source
    await tx.person.update({
      where: { id: sourceId },
      data: { deletedAt: new Date() },
    });

    // If the source was the user's self person, clear the link now.
    await tx.user.updateMany({
      where: { id: userId, selfPersonId: sourceId },
      data: { selfPersonId: null },
    });
  }));

  if (mergedUserRelationshipTypeId !== undefined) {
    await setUserRelationship(userId, targetId, mergedUserRelationshipTypeId);
  }

  log.info({ targetId, sourceId, userId }, 'Successfully merged contacts');

  return targetId;
}
