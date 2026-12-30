import { createHash } from 'node:crypto';
import type { Prisma } from '@prisma/client';
import { env } from '@/lib/env';

const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * MINUTE_MS;

const FIRST_BACKOFF_MS = 5 * MINUTE_MS;
const BACKOFF_FACTOR = 4;
const MAX_BACKOFF_MS = DAY_MS;

/** How long "the geocoder found nothing" is trusted before asking again. */
export const FAILURE_TTL_MS = 30 * DAY_MS;

/**
 * Identifies the configured geocoder, so a failure recorded by one is not
 * held against another. Hashed because GEOCODER_URL can contain an API key.
 */
export function currentGeocoderSource(): string {
  const url = env.GEOCODER_URL.replace(/\/+$/, '');
  return createHash('sha256').update(`${env.GEOCODER_PROVIDER}|${url}`).digest('hex');
}

/**
 * When to try again after a temporary failure: 5 minutes, then 20, 80 and so
 * on, up to once a day. It never gives up, since the address may be fine.
 */
export function nextRetryAt(attempts: number, now: Date): Date {
  const delay = FIRST_BACKOFF_MS * BACKOFF_FACTOR ** (attempts - 1);
  return new Date(now.getTime() + Math.min(delay, MAX_BACKOFF_MS));
}

/** Addresses the cron should look up now. */
export function dueForGeocoding(source: string, now: Date): Prisma.PersonAddressWhereInput {
  const waitIsOver: Prisma.PersonAddressWhereInput[] = [
    { geocodeRetryAt: null },
    { geocodeRetryAt: { lte: now } },
  ];
  return {
    OR: [
      { geocodeStatus: null },
      { geocodeStatus: 'pending', OR: waitIsOver },
      {
        geocodeStatus: 'failed',
        // SQL's "not equal" never matches null, so null needs its own branch.
        OR: [...waitIsOver, { geocodeSource: null }, { geocodeSource: { not: source } }],
      },
    ],
  };
}
