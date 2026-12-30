import { describe, it, expect, afterAll, beforeEach, vi } from 'vitest';
import type { Prisma } from '@prisma/client';
import { testPrisma, createUser, resetDb } from './client';

// Reached through api-utils; next-auth does not load outside Next.
vi.mock('@/lib/auth', () => ({ auth: vi.fn() }));

// Skip the one-request-per-second spacing.
vi.mock('@/lib/geocoding/queue', () => ({
  enqueueGeocodeRequest: <T,>(task: () => Promise<T>) => task(),
}));

const DAY = 24 * 60 * 60 * 1000;
const past = new Date(Date.now() - DAY);
const future = new Date(Date.now() + DAY);

async function runCron(): Promise<void> {
  const { GET } = await import('@/app/api/cron/geocode/route');
  const response = await GET(
    new Request('http://localhost/api/cron/geocode', {
      headers: { authorization: `Bearer ${process.env.CRON_SECRET}` },
    })
  );
  expect(response.status).toBe(200);
}

describe('geocode cron', () => {
  let personId: string;
  let source: string;
  const fetchMock = vi.fn();

  beforeEach(async () => {
    await resetDb();
    await testPrisma.geocodeCache.deleteMany({});
    const userId = (await createUser()).id;
    personId = (await testPrisma.person.create({ data: { userId, name: 'Ana' } })).id;
    source = (await import('@/lib/geocoding/retry-policy')).currentGeocoderSource();
    fetchMock.mockReset();
    fetchMock.mockImplementation(async () => new Response('[{"lat":"1.5","lon":"2.5"}]'));
    vi.stubGlobal('fetch', fetchMock);
  });

  afterAll(async () => {
    vi.unstubAllGlobals();
    await resetDb();
    await testPrisma.geocodeCache.deleteMany({});
    await testPrisma.$disconnect();
    await (await import('@/lib/prisma')).prisma.$disconnect();
  });

  const add = (streetLine1: string, data: Partial<Prisma.PersonAddressUncheckedCreateInput> = {}) =>
    testPrisma.personAddress.create({ data: { personId, type: 'home', streetLine1, ...data } });

  const located = async () =>
    (await testPrisma.personAddress.findMany({ where: { geocodeStatus: 'success' } }))
      .map((a) => a.streetLine1)
      .sort();

  it('looks up only the addresses that are due', async () => {
    await add('new');
    await add('pending, never tried', { geocodeStatus: 'pending' });
    await add('pending, wait over', { geocodeStatus: 'pending', geocodeRetryAt: past });
    await add('pending, waiting', { geocodeStatus: 'pending', geocodeRetryAt: future });
    await add('failed before this was tracked', { geocodeStatus: 'failed' });
    await add('failed, expired', { geocodeStatus: 'failed', geocodeSource: source, geocodeRetryAt: past });
    await add('failed, recent', { geocodeStatus: 'failed', geocodeSource: source, geocodeRetryAt: future });
    await add('failed, other geocoder', { geocodeStatus: 'failed', geocodeSource: 'other', geocodeRetryAt: future });
    await add('disabled', { geocodeStatus: 'disabled' });

    await runCron();

    expect(await located()).toEqual([
      'failed before this was tracked',
      'failed, expired',
      'failed, other geocoder',
      'new',
      'pending, never tried',
      'pending, wait over',
    ]);
  });

  it('is not held up by a full batch of older addresses that keep failing', async () => {
    await testPrisma.personAddress.createMany({
      data: Array.from({ length: 60 }, (_, i) => ({
        personId,
        type: 'home',
        streetLine1: `stuck ${i}`,
        geocodeStatus: 'pending',
        geocodeRetryAt: past,
        createdAt: past,
      })),
    });
    await add('new');

    await runCron();

    expect(await located()).toContain('new');
  });

  it('does not touch a failing address again until its wait is over', async () => {
    fetchMock.mockImplementation(async () => new Response('', { status: 503 }));
    await add('new');

    await runCron();
    const requests = fetchMock.mock.calls.length;
    expect(requests).toBeGreaterThan(0);
    await runCron();

    expect(fetchMock).toHaveBeenCalledTimes(requests);
  });

  it('checks an address without any text once, not on every run', async () => {
    const { id } = await add('', { geocodeStatus: 'failed' });

    await runCron();

    const row = await testPrisma.personAddress.findUniqueOrThrow({ where: { id } });
    expect(row.geocodeSource).toBe(source);
    expect(row.geocodeRetryAt!.getTime()).toBeGreaterThan(Date.now() + 29 * DAY);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
