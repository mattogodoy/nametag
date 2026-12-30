import type { PersonAddress, Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { env } from '@/lib/env';
import { createModuleLogger } from '@/lib/logger';
import { buildAddressHash, hasGeocodableContent } from './hash';
import { geocodeAddress, GeocodingProviderError, type GeocodeResult } from './provider';
import { currentGeocoderSource, FAILURE_TTL_MS, nextRetryAt } from './retry-policy';

const log = createModuleLogger('geocoding');

type Coordinate = PersonAddress['latitude'] | number;

export type GeocodeOutcome = 'success' | 'failed' | 'pending' | 'skipped' | 'rate_limited';

/**
 * Geocode one address row if it needs it. Uses updateMany for row updates
 * because person edits recreate address rows (deleteMany + create), so the
 * row may vanish mid-flight; updateMany makes that a harmless no-op.
 */
export async function geocodeSingleAddress(address: PersonAddress): Promise<GeocodeOutcome> {
  const hash = buildAddressHash(address);
  const source = currentGeocoderSource();
  const now = new Date();

  const update = (data: Prisma.PersonAddressUpdateManyMutationInput) =>
    prisma.personAddress.updateMany({ where: { id: address.id }, data });

  const failureStillHolds =
    address.geocodeStatus === 'failed' &&
    address.geocodeHash === hash &&
    address.geocodeSource === source &&
    address.geocodeRetryAt !== null &&
    address.geocodeRetryAt > now;

  if (failureStillHolds || (address.geocodeStatus === 'success' && address.geocodeHash === hash)) {
    return 'skipped';
  }

  const recordFailure = (retryAt: Date) =>
    update({
      latitude: null,
      longitude: null,
      geocodeStatus: 'failed',
      geocodedAt: now,
      geocodeHash: hash,
      geocodeSource: source,
      geocodeAttempts: 0,
      geocodeRetryAt: retryAt,
    });

  const recordSuccess = (latitude: Coordinate, longitude: Coordinate) =>
    update({
      latitude,
      longitude,
      geocodeStatus: 'success',
      geocodedAt: now,
      geocodeHash: hash,
      geocodeSource: source,
      geocodeAttempts: 0,
      geocodeRetryAt: null,
    });

  const failureExpiresAt = new Date(now.getTime() + FAILURE_TTL_MS);

  if (!hasGeocodableContent(address)) {
    await recordFailure(failureExpiresAt);
    return 'skipped';
  }

  const cached = await prisma.geocodeCache.findUnique({ where: { hash } });
  if (cached?.status === 'success') {
    await recordSuccess(cached.latitude, cached.longitude);
    return 'success';
  }
  if (cached?.source === source && cached.expiresAt && cached.expiresAt > now) {
    await recordFailure(cached.expiresAt);
    return 'failed';
  }

  try {
    const result = await lookUpWithRetry(address);

    const entry = {
      latitude: result?.latitude ?? null,
      longitude: result?.longitude ?? null,
      status: result ? 'success' : 'failed',
      source,
      expiresAt: result ? null : failureExpiresAt,
    };
    await prisma.geocodeCache.upsert({
      where: { hash },
      create: { hash, ...entry },
      update: entry,
    });

    if (!result) {
      await recordFailure(failureExpiresAt);
      return 'failed';
    }
    await recordSuccess(result.latitude, result.longitude);
    return 'success';
  } catch (error) {
    if (error instanceof GeocodingProviderError && error.status === 429) {
      // Says nothing about this address, so it does not count as an attempt.
      log.warn({ addressId: address.id }, 'Geocoder rate limited, backing off');
      if (address.geocodeStatus !== 'pending') {
        await update({ geocodeStatus: 'pending', geocodeRetryAt: null });
      }
      return 'rate_limited';
    }

    const attempts = address.geocodeAttempts + 1;
    const retryAt = nextRetryAt(attempts, now);
    log.warn(
      {
        err: error instanceof Error ? error : new Error(String(error)),
        addressId: address.id,
        attempts,
        retryAt,
      },
      'Geocoding attempt failed, leaving address pending'
    );
    await update({ geocodeStatus: 'pending', geocodeAttempts: attempts, geocodeRetryAt: retryAt });
    return 'pending';
  }
}

/**
 * Retries once, right away. The common cause of a transient failure is a stale
 * kept-alive connection, where the second attempt gets a fresh socket and
 * succeeds. Not after a 429 (the provider wants less traffic) or a timeout.
 */
async function lookUpWithRetry(address: PersonAddress): Promise<GeocodeResult | null> {
  try {
    return await geocodeAddress(address);
  } catch (error) {
    if (!(error instanceof GeocodingProviderError) || error.status === 429 || error.timedOut) {
      throw error;
    }
    return geocodeAddress(address);
  }
}

/**
 * Geocode all addresses of a person. Intended to run in the background after
 * person create/update; never throws for expected conditions.
 */
export async function geocodePersonAddresses(personId: string): Promise<void> {
  if (env.DISABLE_GEOCODING) {
    return;
  }

  const person = await prisma.person.findUnique({
    where: { id: personId, deletedAt: null },
    include: {
      addresses: true,
      user: { select: { geocodingEnabled: true } },
    },
  });
  if (!person) {
    return;
  }

  if (!person.user.geocodingEnabled) {
    await prisma.personAddress.updateMany({
      where: { personId, geocodeStatus: null },
      data: { geocodeStatus: 'disabled' },
    });
    return;
  }

  for (const address of person.addresses) {
    const outcome = await geocodeSingleAddress(address);
    if (outcome === 'rate_limited') {
      // The provider asked us to back off; the remaining addresses stay
      // eligible for the cron, which retries them later.
      break;
    }
  }
}
