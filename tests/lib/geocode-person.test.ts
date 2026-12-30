import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  personFindUnique: vi.fn(),
  addressUpdateMany: vi.fn(),
  cacheFindUnique: vi.fn(),
  cacheUpsert: vi.fn(),
  geocodeAddress: vi.fn(),
}));

const envValues = vi.hoisted(() => ({
  DISABLE_GEOCODING: false,
  GEOCODER_URL: 'https://geocoder.test',
  GEOCODER_PROVIDER: 'nominatim',
}));

vi.mock('../../lib/prisma', () => ({
  prisma: {
    person: { findUnique: mocks.personFindUnique },
    personAddress: { updateMany: mocks.addressUpdateMany },
    geocodeCache: { findUnique: mocks.cacheFindUnique, upsert: mocks.cacheUpsert },
  },
}));

vi.mock('@/lib/env', () => ({
  env: envValues,
}));

vi.mock('../../lib/geocoding/provider', () => ({
  geocodeAddress: mocks.geocodeAddress,
  GeocodingProviderError: class GeocodingProviderError extends Error {
    readonly status?: number;
    readonly timedOut: boolean;
    constructor(message: string, status?: number, timedOut = false) {
      super(message);
      this.status = status;
      this.timedOut = timedOut;
    }
  },
}));

// Run queue tasks immediately in tests
vi.mock('../../lib/geocoding/queue', () => ({
  enqueueGeocodeRequest: <T>(task: () => Promise<T>) => task(),
}));

import { geocodeSingleAddress, geocodePersonAddresses } from '../../lib/geocoding/geocode-person';
// Resolves to the mocked module above, so instanceof checks in the
// implementation and these tests use the same class.
import { GeocodingProviderError } from '../../lib/geocoding/provider';
import { buildAddressHash } from '../../lib/geocoding/hash';
import { currentGeocoderSource } from '../../lib/geocoding/retry-policy';
import type { PersonAddress } from '@prisma/client';

function makeAddress(overrides: Partial<PersonAddress> = {}): PersonAddress {
  return {
    id: 'addr-1',
    personId: 'person-1',
    type: 'home',
    streetLine1: '123 Main St',
    streetLine2: null,
    locality: 'Springfield',
    region: 'IL',
    postalCode: '62701',
    country: 'US',
    latitude: null,
    longitude: null,
    geocodedAt: null,
    geocodeStatus: null,
    geocodeHash: null,
    geocodeSource: null,
    geocodeAttempts: 0,
    geocodeRetryAt: null,
    createdAt: new Date('2026-01-01'),
    ...overrides,
  } as PersonAddress;
}

describe('geocodeSingleAddress', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.addressUpdateMany.mockResolvedValue({ count: 1 });
    mocks.cacheUpsert.mockResolvedValue({});
  });

  it('marks empty addresses failed without calling the provider', async () => {
    const address = makeAddress({ streetLine1: null, locality: null, region: null, postalCode: null, country: null });
    const outcome = await geocodeSingleAddress(address);
    expect(outcome).toBe('skipped');
    expect(mocks.geocodeAddress).not.toHaveBeenCalled();
    expect(mocks.addressUpdateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'addr-1' },
        data: expect.objectContaining({ geocodeStatus: 'failed' }),
      })
    );
  });

  it('skips addresses whose hash is unchanged since last attempt', async () => {
    const address = makeAddress();
    const upToDate = makeAddress({ geocodeStatus: 'success', geocodeHash: buildAddressHash(address) });
    const outcome = await geocodeSingleAddress(upToDate);
    expect(outcome).toBe('skipped');
    expect(mocks.geocodeAddress).not.toHaveBeenCalled();
    expect(mocks.cacheFindUnique).not.toHaveBeenCalled();
  });

  it('resolves from the cache without calling the provider', async () => {
    mocks.cacheFindUnique.mockResolvedValue({ hash: 'x', latitude: 1.5, longitude: 2.5, status: 'success' });
    const outcome = await geocodeSingleAddress(makeAddress());
    expect(outcome).toBe('success');
    expect(mocks.geocodeAddress).not.toHaveBeenCalled();
    expect(mocks.addressUpdateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'addr-1' },
        data: expect.objectContaining({ latitude: 1.5, longitude: 2.5, geocodeStatus: 'success' }),
      })
    );
  });

  it('calls the provider, stores the result and caches it', async () => {
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress.mockResolvedValue({ latitude: 39.78, longitude: -89.65 });

    const outcome = await geocodeSingleAddress(makeAddress());

    expect(outcome).toBe('success');
    expect(mocks.cacheUpsert).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { hash: buildAddressHash(makeAddress()) },
        create: expect.objectContaining({ latitude: 39.78, longitude: -89.65, status: 'success' }),
      })
    );
    expect(mocks.addressUpdateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ latitude: 39.78, longitude: -89.65, geocodeStatus: 'success' }),
      })
    );
  });

  it('records failed when the provider finds nothing, and caches the failure', async () => {
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress.mockResolvedValue(null);

    const outcome = await geocodeSingleAddress(makeAddress());

    expect(outcome).toBe('failed');
    expect(mocks.cacheUpsert).toHaveBeenCalledWith(
      expect.objectContaining({ create: expect.objectContaining({ status: 'failed' }) })
    );
  });

  it('leaves the address pending on transient provider errors', async () => {
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress.mockRejectedValue(new Error('network down'));

    const outcome = await geocodeSingleAddress(makeAddress());

    expect(outcome).toBe('pending');
    expect(mocks.cacheUpsert).not.toHaveBeenCalled();
    expect(mocks.addressUpdateMany).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ geocodeStatus: 'pending' }) })
    );
  });

  it('retries once when the provider fails transiently, then succeeds', async () => {
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress
      .mockRejectedValueOnce(new GeocodingProviderError('stale connection'))
      .mockResolvedValueOnce({ latitude: 39.78, longitude: -89.65 });

    const outcome = await geocodeSingleAddress(makeAddress());

    expect(outcome).toBe('success');
    expect(mocks.geocodeAddress).toHaveBeenCalledTimes(2);
    expect(mocks.addressUpdateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ latitude: 39.78, longitude: -89.65, geocodeStatus: 'success' }),
      })
    );
  });

  it('goes pending when the retry also fails', async () => {
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress.mockRejectedValue(new GeocodingProviderError('still down'));

    const outcome = await geocodeSingleAddress(makeAddress());

    expect(outcome).toBe('pending');
    expect(mocks.geocodeAddress).toHaveBeenCalledTimes(2);
    expect(mocks.cacheUpsert).not.toHaveBeenCalled();
  });

  it('does not retry unexpected non-provider errors', async () => {
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress.mockRejectedValue(new Error('unexpected'));

    const outcome = await geocodeSingleAddress(makeAddress());

    expect(outcome).toBe('pending');
    expect(mocks.geocodeAddress).toHaveBeenCalledTimes(1);
  });

  it('backs off without retrying when the provider rate limits', async () => {
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress.mockRejectedValue(new GeocodingProviderError('slow down', 429));

    const outcome = await geocodeSingleAddress(makeAddress());

    expect(outcome).toBe('rate_limited');
    expect(mocks.geocodeAddress).toHaveBeenCalledTimes(1);
    expect(mocks.cacheUpsert).not.toHaveBeenCalled();
    expect(mocks.addressUpdateMany).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ geocodeStatus: 'pending' }) })
    );
  });

  it('does not retry right away after a timeout', async () => {
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress.mockRejectedValue(new GeocodingProviderError('timed out', undefined, true));

    expect(await geocodeSingleAddress(makeAddress())).toBe('pending');
    expect(mocks.geocodeAddress).toHaveBeenCalledTimes(1);
  });

  it('returns rate_limited when the retry hits a 429', async () => {
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress
      .mockRejectedValueOnce(new GeocodingProviderError('stale connection'))
      .mockRejectedValueOnce(new GeocodingProviderError('slow down', 429));

    const outcome = await geocodeSingleAddress(makeAddress());

    expect(outcome).toBe('rate_limited');
    expect(mocks.geocodeAddress).toHaveBeenCalledTimes(2);
  });
});

describe('retrying failures', () => {
  const NOW = new Date('2026-06-15T12:00:00Z');
  const MINUTE = 60_000;
  const DAY = 24 * 60 * MINUTE;
  const at = (ms: number) => new Date(NOW.getTime() + ms);

  beforeEach(() => {
    vi.resetAllMocks();
    vi.useFakeTimers({ now: NOW });
    mocks.addressUpdateMany.mockResolvedValue({ count: 1 });
    mocks.cacheUpsert.mockResolvedValue({});
    mocks.geocodeAddress.mockResolvedValue({ latitude: 1, longitude: 2 });
    mocks.cacheFindUnique.mockResolvedValue(null);
  });

  afterEach(() => {
    vi.useRealTimers();
    envValues.GEOCODER_URL = 'https://geocoder.test';
  });

  const cachedFailure = (overrides = {}) => ({
    hash: buildAddressHash(makeAddress()),
    latitude: null,
    longitude: null,
    status: 'failed',
    source: currentGeocoderSource(),
    expiresAt: at(DAY),
    ...overrides,
  });

  it('reuses a recent failure from the same geocoder, until that failure expires', async () => {
    mocks.cacheFindUnique.mockResolvedValue(cachedFailure());

    expect(await geocodeSingleAddress(makeAddress())).toBe('failed');
    expect(mocks.geocodeAddress).not.toHaveBeenCalled();
    expect(mocks.addressUpdateMany).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ geocodeRetryAt: at(DAY) }) })
    );
  });

  it.each([
    ['expired', { expiresAt: at(-1) }],
    ['came from another geocoder', { source: 'another' }],
    ['was saved before this was tracked', { source: null, expiresAt: null }],
  ])('asks again when the cached failure %s', async (_name, overrides) => {
    mocks.cacheFindUnique.mockResolvedValue(cachedFailure(overrides));

    expect(await geocodeSingleAddress(makeAddress({ geocodeStatus: 'failed' }))).toBe('success');
    expect(mocks.geocodeAddress).toHaveBeenCalledTimes(1);
  });

  it('asks again after GEOCODER_URL changes, on the address and in the cache', async () => {
    const address = makeAddress({
      geocodeStatus: 'failed',
      geocodeHash: buildAddressHash(makeAddress()),
      geocodeSource: currentGeocoderSource(),
      geocodeRetryAt: at(DAY),
    });
    mocks.cacheFindUnique.mockResolvedValue(cachedFailure());
    expect(await geocodeSingleAddress(address)).toBe('skipped');

    envValues.GEOCODER_URL = 'https://other.test';
    expect(await geocodeSingleAddress(address)).toBe('success');
  });

  it('keeps using a cached location found by another geocoder', async () => {
    mocks.cacheFindUnique.mockResolvedValue(
      cachedFailure({ status: 'success', latitude: 5, longitude: 6, source: 'another', expiresAt: null })
    );

    expect(await geocodeSingleAddress(makeAddress())).toBe('success');
    expect(mocks.geocodeAddress).not.toHaveBeenCalled();
  });

  it('trusts a new failure for 30 days', async () => {
    mocks.geocodeAddress.mockResolvedValue(null);

    await geocodeSingleAddress(makeAddress());

    expect(mocks.cacheUpsert).toHaveBeenCalledWith(
      expect.objectContaining({ create: expect.objectContaining({ expiresAt: at(30 * DAY) }) })
    );
    expect(mocks.addressUpdateMany).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ geocodeRetryAt: at(30 * DAY) }) })
    );
  });

  it.each([
    [0, 5 * MINUTE],
    [1, 20 * MINUTE],
    [3, 320 * MINUTE],
    [5, DAY],
    [5000, DAY],
  ])('after %i earlier temporary failures, waits %i ms', async (attempts, wait) => {
    mocks.geocodeAddress.mockRejectedValue(new GeocodingProviderError('down', 503));

    await geocodeSingleAddress(makeAddress({ geocodeStatus: 'pending', geocodeAttempts: attempts }));

    expect(mocks.addressUpdateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { geocodeStatus: 'pending', geocodeAttempts: attempts + 1, geocodeRetryAt: at(wait) },
      })
    );
  });

  it('does not write to an address that was already pending when rate limited', async () => {
    mocks.geocodeAddress.mockRejectedValue(new GeocodingProviderError('slow down', 429));

    expect(await geocodeSingleAddress(makeAddress({ geocodeStatus: 'pending' }))).toBe('rate_limited');
    expect(mocks.addressUpdateMany).not.toHaveBeenCalled();
  });

  it('does not keep the API key from GEOCODER_URL readable', () => {
    envValues.GEOCODER_URL = 'https://geocoder.test/ck_secret';
    expect(currentGeocoderSource()).toMatch(/^[a-f0-9]{64}$/);
  });
});

describe('geocodePersonAddresses', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.addressUpdateMany.mockResolvedValue({ count: 1 });
    envValues.DISABLE_GEOCODING = false;
  });

  afterEach(() => {
    envValues.DISABLE_GEOCODING = false;
  });

  it('does nothing when the instance-wide kill switch is enabled', async () => {
    envValues.DISABLE_GEOCODING = true;

    await geocodePersonAddresses('person-1');

    expect(mocks.personFindUnique).not.toHaveBeenCalled();
    expect(mocks.geocodeAddress).not.toHaveBeenCalled();
  });

  it('does nothing for missing or soft-deleted people', async () => {
    mocks.personFindUnique.mockResolvedValue(null);
    await geocodePersonAddresses('person-1');
    expect(mocks.personFindUnique).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'person-1', deletedAt: null } })
    );
    expect(mocks.geocodeAddress).not.toHaveBeenCalled();
  });

  it('marks addresses disabled when the user opted out', async () => {
    mocks.personFindUnique.mockResolvedValue({
      id: 'person-1',
      addresses: [makeAddress()],
      user: { geocodingEnabled: false },
    });

    await geocodePersonAddresses('person-1');

    expect(mocks.geocodeAddress).not.toHaveBeenCalled();
    expect(mocks.addressUpdateMany).toHaveBeenCalledWith({
      where: { personId: 'person-1', geocodeStatus: null },
      data: { geocodeStatus: 'disabled' },
    });
  });

  it('geocodes every address for an opted-in user', async () => {
    mocks.personFindUnique.mockResolvedValue({
      id: 'person-1',
      addresses: [makeAddress(), makeAddress({ id: 'addr-2', locality: 'Shelbyville' })],
      user: { geocodingEnabled: true },
    });
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress.mockResolvedValue({ latitude: 1, longitude: 2 });

    await geocodePersonAddresses('person-1');

    expect(mocks.geocodeAddress).toHaveBeenCalledTimes(2);
  });

  it('stops geocoding the remaining addresses when rate limited', async () => {
    mocks.personFindUnique.mockResolvedValue({
      id: 'person-1',
      addresses: [makeAddress(), makeAddress({ id: 'addr-2', locality: 'Shelbyville' })],
      user: { geocodingEnabled: true },
    });
    mocks.cacheFindUnique.mockResolvedValue(null);
    mocks.geocodeAddress.mockRejectedValue(new GeocodingProviderError('slow down', 429));

    await geocodePersonAddresses('person-1');

    expect(mocks.geocodeAddress).toHaveBeenCalledTimes(1);
  });
});
