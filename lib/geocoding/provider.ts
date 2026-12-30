import { z } from 'zod';
import { env } from '@/lib/env';
import type { AddressFields } from './hash';
import { enqueueGeocodeRequest } from './queue';

export interface GeocodeResult {
  latitude: number;
  longitude: number;
}

/** Transient provider failure (network, HTTP error, unusable response). Safe to retry later. */
export class GeocodingProviderError extends Error {
  /** HTTP status when the provider responded (e.g. 429); undefined for network errors */
  readonly status?: number;
  /** The provider did not answer in time, so more requests now would only wait again */
  readonly timedOut: boolean;

  constructor(message: string, status?: number, timedOut = false) {
    super(message);
    this.name = 'GeocodingProviderError';
    this.status = status;
    this.timedOut = timedOut;
  }
}

// Requests run one at a time, so one that never ends would block all the others.
const REQUEST_TIMEOUT_MS = 10_000;

const nominatimResponseSchema = z.array(z.object({ lat: z.string(), lon: z.string() }));

// Photon answers with GeoJSON. Coordinates are [lon, lat], in that order.
const photonResponseSchema = z.object({
  features: z.array(
    z.object({ geometry: z.object({ coordinates: z.tuple([z.number(), z.number()]).rest(z.number()) }) })
  ),
});

// Identify ourselves to the provider, required by the OSM Nominatim usage policy.
const USER_AGENT = 'Nametag (+https://github.com/mattogodoy/nametag)';

// A body in the wrong shape (an error message, another provider's format) says
// nothing about the address, so it must not count as "not found".
function unexpectedResponse(): GeocodingProviderError {
  return new GeocodingProviderError('Geocoder returned an unexpected response');
}

function toResult(latitude: number, longitude: number): GeocodeResult {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) throw unexpectedResponse();
  return { latitude, longitude };
}

function parseNominatim(body: unknown): GeocodeResult | null {
  const parsed = nominatimResponseSchema.safeParse(body);
  if (!parsed.success) throw unexpectedResponse();
  if (parsed.data.length === 0) return null;
  return toResult(Number.parseFloat(parsed.data[0].lat), Number.parseFloat(parsed.data[0].lon));
}

function parsePhoton(body: unknown): GeocodeResult | null {
  const parsed = photonResponseSchema.safeParse(body);
  if (!parsed.success) throw unexpectedResponse();
  if (parsed.data.features.length === 0) return null;
  const [longitude, latitude] = parsed.data.features[0].geometry.coordinates;
  return toResult(latitude, longitude);
}

/** Builds the request URL for the configured provider's search endpoint. */
function buildSearchUrl(params: URLSearchParams): string {
  const base = env.GEOCODER_URL.replace(/\/+$/, '');
  params.set('limit', '1');
  if (env.GEOCODER_PROVIDER === 'photon') {
    return `${base}/api?${params.toString()}`;
  }
  params.set('format', 'jsonv2');
  return `${base}/search?${params.toString()}`;
}

// Every HTTP request goes through the rate-limit queue individually. Wrapping
// anything coarser (a whole address, which may need a structured attempt plus
// a free-text fallback) lets bursts of back-to-back requests through and gets
// the instance 429-banned by the public Nominatim.
async function search(params: URLSearchParams): Promise<GeocodeResult | null> {
  const url = buildSearchUrl(params);

  return enqueueGeocodeRequest(async () => {
    const signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
    let body: unknown;
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
        signal,
      });
      if (!response.ok) {
        throw new GeocodingProviderError(`Geocoder responded with status ${response.status}`, response.status);
      }
      body = await response.json();
    } catch (error) {
      if (error instanceof GeocodingProviderError) throw error;
      throw new GeocodingProviderError(
        error instanceof Error ? error.message : 'Network error contacting geocoder',
        undefined,
        signal.aborted
      );
    }

    return env.GEOCODER_PROVIDER === 'photon' ? parsePhoton(body) : parseNominatim(body);
  });
}

/**
 * Geocode an address against the configured provider (Nominatim or Photon).
 * With Nominatim, tries a structured query first, then falls back to free
 * text, which copes better with unusual formats. Photon only gets free text
 * (see below). Returns null when the provider finds nothing.
 */
export async function geocodeAddress(address: AddressFields): Promise<GeocodeResult | null> {
  const line2 = address.streetLine2?.trim() || null;
  let firstTransientError: GeocodingProviderError | null = null;

  // Runs one lookup in the cascade. A 429 aborts the whole cascade (the
  // provider wants LESS traffic), and so does a timeout; other transient errors are remembered and
  // the cascade continues, so one flaky attempt cannot mask a fallback that
  // would have succeeded.
  const attempt = async (params: URLSearchParams): Promise<GeocodeResult | null> => {
    try {
      return await search(params);
    } catch (error) {
      if (!(error instanceof GeocodingProviderError)) throw error;
      if (error.status === 429 || error.timedOut) throw error;
      firstTransientError ??= error;
      return null;
    }
  };

  // 1. Structured query, first street line only. Nominatim's street
  // parameter expects "housenumber streetname"; unit numbers, building
  // names, or free-form annotations in the second line only break the
  // match, so the second line never participates here.
  const structured = new URLSearchParams();
  if (address.streetLine1) structured.set('street', address.streetLine1);
  if (address.locality) structured.set('city', address.locality);
  if (address.region) structured.set('state', address.region);
  if (address.postalCode) structured.set('postalcode', address.postalCode);
  if (address.country) structured.set('country', address.country);

  // Photon skips this step. Its /structured endpoint wants the house number
  // in a separate field (a combined "77 Main St" only matches the street, and
  // that coarse hit would stop the cascade), and it returns nothing at all
  // when country is a name instead of an ISO code. Its free-text search
  // handles whole addresses well.
  if (env.GEOCODER_PROVIDER !== 'photon' && [...structured.keys()].length > 0) {
    const result = await attempt(structured);
    if (result) return result;
  }

  // 2. Free text including the second line: the only query where legitimate
  // second-line content (building names, neighborhoods, colonias) can
  // contribute or disambiguate.
  const withoutLine2 = [
    address.streetLine1,
    address.locality,
    address.region,
    address.postalCode,
    address.country,
  ]
    .filter(Boolean)
    .join(', ');
  const withLine2 = [
    address.streetLine1,
    line2,
    address.locality,
    address.region,
    address.postalCode,
    address.country,
  ]
    .filter(Boolean)
    .join(', ');

  if (withLine2) {
    const result = await attempt(new URLSearchParams({ q: withLine2 }));
    if (result) return result;
  }

  // 3. Free text without the second line: rescues addresses whose second
  // line is noise the provider chokes on (annotations, unit numbers).
  if (line2 && withoutLine2) {
    const result = await attempt(new URLSearchParams({ q: withoutLine2 }));
    if (result) return result;
  }

  // Exhausted without a hit. If any attempt failed transiently, surface the
  // error so the caller keeps the address pending instead of caching a
  // permanent failure the provider never actually asserted.
  if (firstTransientError) throw firstTransientError;
  return null;
}
