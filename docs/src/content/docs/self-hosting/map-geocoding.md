---
title: Map & Geocoding
description: Configure the geocoder that powers the Map tab.
sidebar:
  order: 7
---

The [Map tab](/features/map/) shows your contacts plotted by address. To do that, Nametag needs to turn a street address into latitude and longitude, a process called geocoding. This page covers how that works for self-hosted instances and how to configure or disable it.

## How geocoding works

When you add or edit a contact's address, Nametag geocodes it right away in the background. If that immediate attempt fails (a transient network error, a rate-limited geocoder, and so on), the address is left in a pending state and picked up by a background job.

That background job runs on a schedule via `GET /api/cron/geocode`, the same cron mechanism used for reminders and CardDAV sync. See [Cron Jobs](/self-hosting/cron-jobs/) for how it's wired up in `docker-compose.yml`. Each run processes up to 50 addresses that are due, at a rate of 1 request per second against your configured geocoder, so a full backlog clears gradually rather than hammering the geocoding service.

### When an address is tried again

- **Temporary problems** (the geocoder is down, too slow, or sends back something unexpected): the address stays pending. Nametag tries again after 5 minutes, then waits longer each time, up to once a day. It never gives up.
- **Address not found**: Nametag tries again after 30 days, or as soon as you change `GEOCODER_URL` or `GEOCODER_PROVIDER`. To try right away, use the retry button next to the address on the contact's page.
- **Address found**: the location is kept, and only looked up again if the address changes.

## The default geocoder

By default, `GEOCODER_URL` points at the public OpenStreetMap Nominatim instance:

```bash
GEOCODER_URL=https://nominatim.openstreetmap.org
```

This requires no setup and works out of the box. It's rate-limited and intended for light use; Nametag's 1 request/second cadence respects Nominatim's usage policy, but if you have a large number of contacts or want to avoid sending addresses to a third-party service at all, consider running your own instance.

## Running your own geocoder

Point `GEOCODER_URL` at any server that implements the [Nominatim API](https://nominatim.org/release-docs/latest/api/Search/), such as a self-hosted [Nominatim](https://nominatim.org/) instance:

```bash
GEOCODER_URL=https://nominatim.yourdomain.com
```

This is worth doing if:

- You have a large dataset and don't want to wait through the 50-address, 1-per-second cadence against the public instance
- You'd rather keep contact addresses from leaving your own infrastructure
- You're hitting rate limits on the public instance regularly

Self-hosting Nominatim requires downloading OpenStreetMap data for the regions you care about and is a heavier piece of infrastructure than Nametag itself; consult the [Nominatim installation docs](https://nominatim.org/release-docs/latest/admin/Installation/) if you go this route.

## Using Photon

[Photon](https://photon.komoot.io/) is an open-source geocoder built on OpenStreetMap data. It's lighter to self-host than Nominatim, and some services host it for you. Photon has its own API, so set `GEOCODER_PROVIDER` as well as the URL:

```bash
GEOCODER_URL=https://photon.yourdomain.com
GEOCODER_PROVIDER=photon
```

`GEOCODER_URL` is the base address of the Photon server, without `/api` at the end. Nametag adds the path itself.

The public demo at `photon.komoot.io` works for trying this out, but komoot asks that it only be used for occasional searches, so run your own instance or use a hosted service for real use.

After you switch providers or change `GEOCODER_URL`, the background job retries the addresses the previous geocoder couldn't find, 50 per run. Addresses that were already placed on the map keep their location.

### Hosted Photon example with ChibiGeo

To use [ChibiGeo](https://chibigeo.com/docs/api-doc/), create a dedicated [API key](https://app.chibigeo.com/keys) and set these variables in Nametag's `.env` file:

```bash
GEOCODER_PROVIDER=photon
GEOCODER_URL=https://app.chibigeo.com/v1/photon/ck_your_key_here
```

Replace `ck_your_key_here` with the full key, including `ck_`. Nametag appends `/api` automatically. Keep the whole URL private, including in logs and support requests. Contact addresses will be sent to ChibiGeo for geocoding.

With the included Docker Compose setup, run `docker compose up -d --force-recreate app`. To check the setup, add a new test contact with a public address and look for the marker on the Map tab.

## Technical details

- `GEOCODER_PROVIDER` accepts `nominatim` (the default) or `photon`. Any other value stops the app at startup.
- With Nominatim, Nametag calls `/search` with `format=jsonv2&limit=1`. It tries a structured query first (street, city, state, postal code and country as separate fields), then free text with and without the second address line.
- With Photon, Nametag calls `/api` with `limit=1` and free text only, with and without the second address line. It skips Photon's structured endpoint because that endpoint needs the house number in a separate field and the country as an ISO code, which Nametag addresses don't guarantee.
- Every request, with either provider, goes through the same queue at about one request per second.
- A request that takes longer than 10 seconds is cancelled and counts as a temporary problem.
- Nametag stores a hash of the provider and URL with each result, never the URL itself, since it can contain an API key. Changing the key in the URL also counts as a new geocoder.

If your contacts are in one country, [GridPin](https://gridpin.dev/geocoding-server) is a lighter option: an open-source geocoder that runs from a single country file and answers in the Nominatim format Nametag reads. It only knows addresses in that country, so check the [list of countries](https://gridpin.dev/countries) first. With a container named `gridpin` on the same Docker network:

```bash
GEOCODER_URL=http://gridpin:8080
```

## Disabling geocoding entirely

To turn off address geocoding instance-wide, regardless of individual user settings:

```bash
DISABLE_GEOCODING=true
```

With this set, the cron endpoint returns immediately without processing anything, and new or edited addresses are never sent to a geocoder. The Map tab still exists, but contacts without existing coordinates won't appear on it.

## Per-user opt-out

Even without the instance-wide flag, individual users can turn off geocoding for their own account under **Settings > Map**. This is useful on a multi-user self-hosted instance where not everyone wants their contacts' addresses geocoded, even against your own private Nominatim instance.

## Technical specs

| Setting | Value |
| --- | --- |
| Batch size | 50 addresses per cron run |
| Rate limit | 1 request per second to the geocoder |
| Request timeout | 10 seconds |
| Retry after a temporary problem | 5 minutes, 20 minutes, 80 minutes, and so on, up to 24 hours |
| Retry when an address isn't found | 30 days, or when the geocoder changes |
| Default provider | OSM Nominatim (`https://nominatim.openstreetmap.org`) |
