import {
  updateProfileSchema, updatePasswordSchema,
  setSelfPersonSchema, createSelfPersonSchema,
  updateThemeSchema, updateDateFormatSchema, updateNameOrderSchema,
  updateNameDisplayFormatSchema, updateGraphDisplaySchema,
  updateGeocodingSchema,
  updateReminderLeadDaysSchema, updateWeeklyDigestSchema,
  importDataSchema,
} from '../validations';
import { SUPPORTED_LOCALES } from '../locale';
import { zodBody, jsonBody, jsonResponse, ref400, ref401, ref404, refMessage, resp, sessionOrToken, sessionOnly, pathParam } from './helpers';

export function userPaths(): Record<string, Record<string, unknown>> {
  return {
    '/api/user/sessions': {
      get: {
        tags: ['User Settings'],
        summary: 'List signed-in devices',
        description: 'Lists the native apps signed in to this account. `current` marks the calling device.',
        security: sessionOnly(),
        responses: {
          '200': jsonResponse('Devices', {
            type: 'object',
            properties: {
              sessions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    name: { type: 'string' },
                    platform: { type: 'string', enum: ['IOS', 'ANDROID'] },
                    appVersion: { type: 'string' },
                    lastUsedAt: { type: 'string', format: 'date-time' },
                    createdAt: { type: 'string', format: 'date-time' },
                    current: { type: 'boolean' },
                  },
                  required: ['id', 'name', 'platform', 'appVersion', 'lastUsedAt', 'createdAt', 'current'],
                },
              },
            },
            required: ['sessions'],
          }),
          '401': ref401(),
        },
      },
      delete: {
        tags: ['User Settings'],
        summary: 'Sign out all other devices',
        description: 'Signs out every native app except the calling one.',
        security: sessionOnly(),
        responses: { '204': { description: 'Signed out' }, '401': ref401() },
      },
    },
    '/api/user/sessions/{id}': {
      delete: {
        tags: ['User Settings'],
        summary: 'Sign out a device',
        security: sessionOnly(),
        parameters: [pathParam('id', 'Device session ID')],
        responses: { '204': { description: 'Signed out' }, '401': ref401(), '404': ref404() },
      },
    },
    '/api/user/profile': {
      get: {
        tags: ['User Settings'],
        summary: 'Get current user profile',
        description: 'Returns the authenticated user\'s profile information and preferences.',
        security: sessionOrToken(),
        responses: {
          '200': jsonResponse('User profile', {
            type: 'object',
            properties: { user: { $ref: '#/components/schemas/UserProfile' } },
          }),
          '401': ref401(),
        },
      },
      put: {
        tags: ['User Settings'],
        summary: 'Update user profile',
        description: 'Updates name, surname, nickname, and/or email. If email is changed, a verification email is sent and the account is marked as unverified.',
        security: sessionOrToken(),
        requestBody: zodBody(updateProfileSchema),
        responses: {
          '200': jsonResponse('Profile updated', {
            type: 'object',
            properties: {
              user: { $ref: '#/components/schemas/UserProfile' },
              emailChanged: { type: 'boolean' },
            },
          }),
          '400': ref400(),
          '401': ref401(),
          '409': resp('Email already in use (code email_in_use)'),
        },
      },
    },
    '/api/user/self-person': {
      get: {
        tags: ['User Settings'],
        summary: 'Get the linked self person',
        description: 'Returns the Person linked as the authenticated user ("me"), if any, plus every person that could be linked. The link is explicit: it is set through this endpoint, in Settings, or by the data migration that converted relationshipToUserId values into Relationship rows. It is never guessed from relationship data at read time.',
        security: sessionOrToken(),
        responses: {
          '200': jsonResponse('Self person link', {
            type: 'object',
            properties: {
              selfPersonId: { type: ['string', 'null'] },
              selfPerson: { oneOf: [{ $ref: '#/components/schemas/PersonSummary' }, { type: 'null' }] },
              people: { type: 'array', items: { $ref: '#/components/schemas/PersonSummary' } },
            },
          }),
          '401': ref401(),
        },
      },
      put: {
        tags: ['User Settings'],
        summary: 'Link or unlink the self person',
        description: 'Links an existing person as the authenticated user, or unlinks it when personId is null. The person must belong to the user and must not be deleted. Linking clears the person\'s own relationship to the user: any relationship rows between them and the previously linked self person are removed, because a person cannot be related to themself.',
        security: sessionOrToken(),
        requestBody: zodBody(setSelfPersonSchema),
        responses: {
          '200': jsonResponse('Self person link updated', {
            type: 'object',
            properties: { selfPersonId: { type: ['string', 'null'] } },
          }),
          '400': resp("The person cannot be linked (code: 'invalid_person_ids')"),
          '401': ref401(),
        },
      },
      post: {
        tags: ['User Settings'],
        summary: 'Create a person for yourself and link it',
        description: 'Creates a new person from the given name and links it as the authenticated user. Runs on an explicit request; a self person is otherwise created on demand only by write paths that need one to store a relationship to the user.',
        security: sessionOrToken(),
        requestBody: zodBody(createSelfPersonSchema),
        responses: {
          '201': jsonResponse('Self person created and linked', {
            type: 'object',
            properties: {
              selfPersonId: { type: 'string' },
              person: { $ref: '#/components/schemas/Person' },
            },
          }),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/password': {
      put: {
        tags: ['User Settings'],
        summary: 'Change password',
        description: 'Changes the user\'s password. Requires the current password for verification.',
        security: sessionOrToken(),
        requestBody: zodBody(updatePasswordSchema),
        responses: {
          '200': refMessage(),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/theme': {
      put: {
        tags: ['User Settings'],
        summary: 'Update theme preference',
        security: sessionOrToken(),
        requestBody: zodBody(updateThemeSchema),
        responses: {
          '200': jsonResponse('Theme updated', {
            type: 'object',
            properties: {
              user: {
                type: 'object',
                description: 'Only the identifier and the updated preference are returned.',
                properties: {
                  id: { type: 'string' },
                  theme: { type: 'string', enum: ['LIGHT', 'DARK'] },
                },
              },
            },
          }),
          '401': ref401(),
        },
      },
    },
    '/api/user/date-format': {
      put: {
        tags: ['User Settings'],
        summary: 'Update date format preference',
        security: sessionOrToken(),
        requestBody: zodBody(updateDateFormatSchema),
        responses: {
          '200': jsonResponse('Date format updated', {
            type: 'object',
            properties: {
              user: {
                type: 'object',
                description: 'Only the identifier and the updated preference are returned.',
                properties: {
                  id: { type: 'string' },
                  dateFormat: { type: 'string', enum: ['MDY', 'DMY', 'YMD'] },
                },
              },
            },
          }),
          '401': ref401(),
        },
      },
    },
    '/api/user/reminder-lead-days': {
      put: {
        tags: ['User Settings'],
        summary: 'Update the default reminder lead time',
        description:
          'Sets how many days before an important date its reminder should fire. 0 means the day of the event only. Applies to every important date that has not set its own reminderLeadDays.',
        security: sessionOrToken(),
        requestBody: zodBody(updateReminderLeadDaysSchema),
        responses: {
          '200': jsonResponse('Reminder lead time updated', {
            type: 'object',
            properties: { user: { $ref: '#/components/schemas/UserProfile' } },
          }),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/weekly-digest': {
      put: {
        tags: ['User Settings'],
        summary: 'Update weekly digest preferences',
        description:
          'Enables or disables the opt-in weekly summary of upcoming events, and sets the weekday it is sent on (0 = Sunday through 6 = Saturday). The send hour is determined by the instance cron schedule.',
        security: sessionOrToken(),
        requestBody: zodBody(updateWeeklyDigestSchema),
        responses: {
          '200': jsonResponse('Weekly digest preferences updated', {
            type: 'object',
            properties: { user: { $ref: '#/components/schemas/UserProfile' } },
          }),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/graph-display': {
      put: {
        tags: ['User Settings'],
        summary: 'Update network-graph display preferences',
        description: 'Updates the user\'s network-graph display mode (individuals or bubbles).',
        security: sessionOrToken(),
        requestBody: zodBody(updateGraphDisplaySchema),
        responses: {
          '200': jsonResponse('Graph display settings updated', {
            type: 'object',
            properties: {
              user: {
                type: 'object',
                description: 'Only the identifier and the updated preference are returned.',
                properties: {
                  id: { type: 'string' },
                  graphMode: { type: 'string', enum: ['individuals', 'bubbles'] },
                },
              },
            },
          }),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/geocoding': {
      put: {
        tags: ['User Settings'],
        summary: 'Update address geocoding preference',
        description:
          'Enables or disables automatic geocoding of contact addresses for the map. Re-enabling queues previously skipped addresses for the background geocoder.',
        security: sessionOrToken(),
        requestBody: zodBody(updateGeocodingSchema),
        responses: {
          '200': jsonResponse('Geocoding preference updated', {
            type: 'object',
            properties: {
              user: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  geocodingEnabled: { type: 'boolean' },
                },
              },
            },
          }),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/name-order': {
      put: {
        tags: ['User Settings'],
        summary: 'Update name display order preference',
        security: sessionOrToken(),
        requestBody: zodBody(updateNameOrderSchema),
        responses: {
          '200': jsonResponse('Name order updated', {
            type: 'object',
            properties: {
              user: {
                type: 'object',
                description: 'Only the identifier and the updated preference are returned.',
                properties: {
                  id: { type: 'string' },
                  nameOrder: { type: 'string', enum: ['WESTERN', 'EASTERN'] },
                },
              },
            },
          }),
          '401': ref401(),
        },
      },
    },
    '/api/user/name-display-format': {
      put: {
        tags: ['User Settings'],
        summary: 'Update name display format preference',
        security: sessionOrToken(),
        requestBody: zodBody(updateNameDisplayFormatSchema),
        responses: {
          '200': jsonResponse('Name display format updated', {
            type: 'object',
            properties: {
              user: {
                type: 'object',
                description: 'Only the identifier and the updated preference are returned.',
                properties: {
                  id: { type: 'string' },
                  nameDisplayFormat: { type: 'string', enum: ['FULL', 'NICKNAME_PREFERRED', 'SHORT'] },
                },
              },
            },
          }),
          '401': ref401(),
        },
      },
    },
    '/api/user/language': {
      put: {
        tags: ['User Settings'],
        summary: 'Update language preference',
        security: sessionOrToken(),
        requestBody: jsonBody({
          type: 'object',
          properties: {
            // Derived from the canonical locale list so the spec cannot drift
            // when a new language is added.
            language: { type: 'string', enum: [...SUPPORTED_LOCALES] },
          },
          required: ['language'],
        }),
        responses: {
          '200': jsonResponse('Language updated', {
            type: 'object',
            properties: { success: { type: 'boolean' }, language: { type: 'string' } },
          }),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/export': {
      get: {
        tags: ['User Settings'],
        summary: 'Export user data',
        description: 'Exports all user data (people, groups, relationships, relationship types) as JSON. Optionally filter by groups.',
        security: sessionOrToken(),
        parameters: [
          { name: 'groupIds', in: 'query', schema: { type: 'string' }, description: 'Comma-separated group IDs to filter export' },
        ],
        responses: {
          '200': jsonResponse('Exported data', {
            type: 'object',
            properties: {
              version: { type: 'string' },
              exportDate: { type: 'string', format: 'date-time' },
              user: { type: 'object' },
              groups: { type: 'array', items: { type: 'object' } },
              people: { type: 'array', items: { type: 'object' } },
              relationshipTypes: { type: 'array', items: { type: 'object' } },
              journalEntries: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    title: { type: 'string' },
                    date: { type: 'string', format: 'date-time' },
                    body: { type: 'string' },
                    people: { type: 'array', items: { type: 'string' }, description: 'Canonical person names, kept for readability and older imports' },
                    peopleIds: { type: 'array', items: { type: 'string' }, description: 'Person IDs, preferred by import for re-linking' },
                  },
                },
              },
              customFieldTemplates: { type: 'array', items: { type: 'object' } },
            },
          }),
          '401': ref401(),
        },
      },
    },
    '/api/user/import/validate': {
      post: {
        tags: ['User Settings'],
        summary: 'Validate import data',
        description: 'Validates a data import payload without actually importing. Returns counts and conflict information.',
        security: sessionOrToken(),
        requestBody: jsonBody({ type: 'object', description: 'Export-format JSON data' }),
        responses: {
          '200': jsonResponse('Validation result', {
            type: 'object',
            properties: {
              valid: { type: 'boolean' },
              newPeopleCount: { type: 'integer' },
              newGroupsCount: { type: 'integer' },
              error: { type: 'string', enum: ['people', 'groups'], description: 'Resource that would exceed the plan limit (valid is false)' },
              message: { type: 'string' },
              code: { type: 'string', enum: ['plan_limit_reached'], description: 'Present with a plan limit refusal' },
              params: {
                type: 'object',
                description: 'Present with a plan limit refusal',
                properties: { resource: { type: 'string', enum: ['people', 'groups'] }, limit: { type: 'integer' } },
              },
            },
          }),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/import': {
      post: {
        tags: ['User Settings'],
        summary: 'Import user data',
        description: 'Imports people, groups, relationships, and relationship types from a Nametag export JSON file.',
        security: sessionOrToken(),
        requestBody: zodBody(importDataSchema),
        responses: {
          '200': jsonResponse('Import result', {
            type: 'object',
            properties: {
              success: { type: 'boolean' },
              imported: {
                type: 'object',
                properties: {
                  groups: { type: 'integer' },
                  people: { type: 'integer' },
                  relationshipTypes: { type: 'integer' },
                  journalEntries: { type: 'integer' },
                  customFieldTemplates: { type: 'integer' },
                },
              },
            },
          }),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/delete': {
      delete: {
        tags: ['User Settings'],
        summary: 'Delete account',
        description: 'Permanently deletes the user account and all associated data. Requires typing "DELETE" to confirm.',
        security: sessionOrToken(),
        requestBody: jsonBody({
          type: 'object',
          properties: {
            password: { type: 'string', description: 'Current password (required for credential accounts)' },
            confirmationText: { type: 'string', description: 'Must be exactly "DELETE"' },
          },
          required: ['confirmationText'],
        }),
        responses: {
          '200': refMessage(),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
    '/api/user/photo': {
      post: {
        tags: ['Photos'],
        summary: 'Upload or replace user photo',
        description: 'Upload a photo for the logged-in user. The image is cropped to 256x256, converted to JPEG, and EXIF data is stripped.',
        security: sessionOrToken(),
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  photo: {
                    type: 'string',
                    format: 'binary',
                    description: 'Photo image file',
                  },
                },
                required: ['photo'],
              },
            },
          },
        },
        responses: {
          '200': jsonResponse('Photo uploaded', {
            type: 'object',
            properties: {
              photo: { type: 'string', description: 'Saved photo filename' },
            },
            required: ['photo'],
          }),
          '400': resp('Validation error or invalid image (code photo_missing when no file is sent)'),
          '401': ref401(),
          '413': resp('Photo too large (code photo_too_large, params.maxBytes)'),
        },
      },
      delete: {
        tags: ['Photos'],
        summary: 'Remove user photo',
        description: 'Deletes the photo associated with the logged-in user.',
        security: sessionOrToken(),
        responses: {
          '200': refMessage(),
          '401': ref401(),
        },
      },
    },
  };
}
