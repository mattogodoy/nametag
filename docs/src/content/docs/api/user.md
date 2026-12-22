---
title: User
description: API endpoints for profile information, preferences, photo, and account deletion.
sidebar:
  order: 11
---

These endpoints manage the authenticated user's own profile, display preferences, and account. For data export/import, see [Import & Export](/api/import-export/). For API tokens, see [API Tokens](/api/tokens/).

All endpoints require authentication and operate only on the authenticated user's own account.

## Profile

### Get current user profile

```
GET /api/user/profile
```

```bash
curl https://your-instance.example.com/api/user/profile \
  -H "Authorization: Bearer ntag_xxx"
```

```json
{
  "user": {
    "id": "clxuser1",
    "email": "ada@example.com",
    "name": "Ada",
    "surname": "Lovelace",
    "theme": "DARK",
    "dateFormat": "MDY",
    "language": "en",
    "graphMode": "individuals",
    "emailVerified": true
  }
}
```

### Update user profile

```
PUT /api/user/profile
```

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string | Required, 1-100 characters. |
| `surname` | string or null | |
| `nickname` | string or null | |
| `email` | string | Required, valid email. |

If `email` changes, a verification email is sent and the account is marked unverified until confirmed. Returns `409` with `code` `email_in_use` if another account already uses that email.

```bash
curl -X PUT https://your-instance.example.com/api/user/profile \
  -H "Authorization: Bearer ntag_xxx" \
  -H "Content-Type: application/json" \
  -d '{ "name": "Ada", "surname": "Lovelace", "email": "ada@example.com" }'
```

```json
{ "user": { "id": "clxuser1", "email": "ada@example.com" }, "emailChanged": false }
```

## Your contact card

Your relationships to people ("this person is my cousin") are stored as regular relationships between each person and a contact card that represents you: an ordinary person in your own network, called your **contact card** or **self person**. Because it is a real person, your relationships appear in the network graph, in relationship lists, and in [relationship paths](/api/people/#find-the-relationship-path-between-two-people) with no special cases. These endpoints manage which person is your contact card.

### Get your contact card

```
GET /api/user/self-person
```

Returns the ID of your linked contact card (or `null`), the card itself, and the people you can link.

```bash
curl https://your-instance.example.com/api/user/self-person \
  -H "Authorization: Bearer <redacted>"
```

```json
{
  "selfPersonId": "clx1",
  "selfPerson": { "id": "clx1", "name": "Ada", "surname": "Lovelace" },
  "people": [ { "id": "clx1", "name": "Ada", "surname": "Lovelace" } ]
}
```

### Link an existing person as your contact card

```
PUT /api/user/self-person
```

| Field | Type | Notes |
| --- | --- | --- |
| `personId` | string or null | The person to link, or `null` to unlink. Must be one of your people and not deleted. |

Linking a person clears any "relationship to you" they had stored and removes any relationship rows between them and your previous contact card (a person cannot be related to themselves). Returns `400` for a person you do not own.

### Create a contact card

```
POST /api/user/self-person
```

Creates a new person with the given name and links it as your contact card, replacing any previous link.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string | Required. |
| `surname`, `nickname` | string or null | Optional. |

Returns `201` with the new `selfPersonId` and the created person.

## Password

### Change password

```
PUT /api/user/password
```

| Field | Type | Notes |
| --- | --- | --- |
| `currentPassword` | string | Required. |
| `newPassword` | string | Required. Min 8 characters, must include uppercase, lowercase, a number, and a special character. |

```bash
curl -X PUT https://your-instance.example.com/api/user/password \
  -H "Authorization: Bearer ntag_xxx" \
  -H "Content-Type: application/json" \
  -d '{ "currentPassword": "OldPass1!", "newPassword": "NewPass2@" }'
```

```json
{ "message": "Password updated" }
```

A successful change signs out every session: all web sessions issued before the change are rejected and all device sessions (native app tokens) are deleted, including the one used for this request. Sign in again with the new password.

## Preferences

Each preference has its own small PUT endpoint. All return a `user` object containing the account id and the preference that changed, and nothing else (except language, see below). They deliberately do not return the full profile: use `GET /api/user/profile` when you need that.

```json
{ "user": { "id": "clxuser1", "theme": "DARK" } }
```

### Update theme

```
PUT /api/user/theme
```

Body: `{ "theme": "LIGHT" | "DARK" }`

```bash
curl -X PUT https://your-instance.example.com/api/user/theme \
  -H "Authorization: Bearer ntag_xxx" \
  -H "Content-Type: application/json" \
  -d '{ "theme": "DARK" }'
```

### Update date format

```
PUT /api/user/date-format
```

Body: `{ "dateFormat": "MDY" | "DMY" | "YMD" }`

### Update name display order

```
PUT /api/user/name-order
```

Body: `{ "nameOrder": "WESTERN" | "EASTERN" }`

### Update name display format

```
PUT /api/user/name-display-format
```

Body: `{ "nameDisplayFormat": "FULL" | "NICKNAME_PREFERRED" | "SHORT" }`

### Update network-graph display mode

```
PUT /api/user/graph-display
```

Body: `{ "graphMode": "individuals" | "bubbles" }`

```bash
curl -X PUT https://your-instance.example.com/api/user/graph-display \
  -H "Authorization: Bearer ntag_xxx" \
  -H "Content-Type: application/json" \
  -d '{ "graphMode": "bubbles" }'
```

### Update address geocoding preference

```
PUT /api/user/geocoding
```

Body: `{ "geocodingEnabled": true }`. Re-enabling queues previously skipped addresses for the background geocoder.

```json
{ "user": { "id": "clxuser1", "geocodingEnabled": true } }
```

### Update reminder lead time

```
PUT /api/user/reminder-lead-days
```

Body: `{ "days": 7 }`. Integer from 0 to 365. This sets how many days before an important date its advance-notice reminder email should fire. A value of 0 means day-of only: the day-of reminder still fires, but no separate advance-notice email is sent. The advance-notice reminder is always in addition to the day-of reminder, it never replaces it. Applies to every important date that has not set its own lead time override.

```bash
curl -X PUT https://your-instance.example.com/api/user/reminder-lead-days \
  -H "Authorization: Bearer ntag_xxx" \
  -H "Content-Type: application/json" \
  -d '{ "days": 7 }'
```

```json
{ "user": { "id": "clxuser1", "defaultReminderLeadDays": 7 } }
```

### Update weekly digest preferences

```
PUT /api/user/weekly-digest
```

| Field | Type | Notes |
| --- | --- | --- |
| `enabled` | boolean | Required. The weekly digest is opt-in and off by default. |
| `weekday` | integer | Required, 0 to 6, where 0 is Sunday and 6 is Saturday. |

The two fields are saved together because a weekday is meaningless without the toggle. When enabled, a weekly email summarizing upcoming events is sent on the chosen weekday. If there are no upcoming events that week, no email is sent.

```bash
curl -X PUT https://your-instance.example.com/api/user/weekly-digest \
  -H "Authorization: Bearer ntag_xxx" \
  -H "Content-Type: application/json" \
  -d '{ "enabled": true, "weekday": 1 }'
```

```json
{ "user": { "id": "clxuser1", "weeklyDigestEnabled": true, "weeklyDigestWeekday": 1 } }
```

### Update language

```
PUT /api/user/language
```

Body: `{ "language": "en" | "es-ES" | "ja-JP" | "nb-NO" | "de-DE" | "fr-FR" }`

```bash
curl -X PUT https://your-instance.example.com/api/user/language \
  -H "Authorization: Bearer ntag_xxx" \
  -H "Content-Type: application/json" \
  -d '{ "language": "es-ES" }'
```

```json
{ "success": true, "language": "es-ES" }
```

## Photo

### Upload or replace user photo

```
POST /api/user/photo
```

`multipart/form-data` with a `photo` field. Cropped to 256x256, converted to JPEG, EXIF stripped. Returns `400` with `code` `photo_missing` if no `photo` field is sent, and `413` with `code` `photo_too_large` (`params.maxBytes`) if the file exceeds 50 MB.

```bash
curl -X POST https://your-instance.example.com/api/user/photo \
  -H "Authorization: Bearer ntag_xxx" \
  -F "photo=@ada.jpg"
```

```json
{ "photo": "clxuser1-a1b2c3.jpg" }
```

### Remove user photo

```
DELETE /api/user/photo
```

```bash
curl -X DELETE https://your-instance.example.com/api/user/photo \
  -H "Authorization: Bearer ntag_xxx"
```

```json
{ "message": "Photo deleted" }
```

### Get current user photo

```
GET /api/photos/user
```

```bash
curl https://your-instance.example.com/api/photos/user \
  -H "Authorization: Bearer ntag_xxx" \
  -o me.jpg
```

Like person photos, the response has an `ETag` and answers `304 Not Modified` to a matching `If-None-Match`.

## Account deletion

```
DELETE /api/user/delete
```

Permanently deletes the account and all associated data. This cannot be undone.

| Field | Type | Notes |
| --- | --- | --- |
| `password` | string | Required for credential-based accounts (not OAuth/OIDC). |
| `confirmationText` | string | Required, must be exactly `"DELETE"`. |

```bash
curl -X DELETE https://your-instance.example.com/api/user/delete \
  -H "Authorization: Bearer ntag_xxx" \
  -H "Content-Type: application/json" \
  -d '{ "password": "CurrentPass1!", "confirmationText": "DELETE" }'
```

```json
{ "message": "Account deleted" }
```
