import {
  customFieldTemplateCreateSchema,
  customFieldTemplateUpdateSchema,
  customFieldTemplateReorderSchema,
} from '../validations';
import { zodBody, pathParam, jsonResponse, ref400, ref401, ref404, refSuccess, resp, sessionOrToken } from './helpers';

export function customFieldsPaths(): Record<string, Record<string, unknown>> {
  return {
    '/api/custom-field-templates': {
      get: {
        tags: ['Custom Fields'],
        summary: 'List custom field templates',
        description: 'Returns active custom field templates for the authenticated user, ordered by display order.',
        security: sessionOrToken(),
        responses: {
          '200': jsonResponse('List of templates', {
            type: 'object',
            properties: {
              templates: {
                type: 'array',
                items: { $ref: '#/components/schemas/CustomFieldTemplate' },
              },
            },
          }),
          '401': ref401(),
        },
      },
      post: {
        tags: ['Custom Fields'],
        summary: 'Create a custom field template',
        description: 'Creates a typed custom field schema. Slug is derived from name and immutable.',
        security: sessionOrToken(),
        requestBody: zodBody(customFieldTemplateCreateSchema),
        responses: {
          '201': jsonResponse('Template created', {
            type: 'object',
            properties: { template: { $ref: '#/components/schemas/CustomFieldTemplate' } },
          }),
          '400': ref400(),
          '401': ref401(),
          '403': resp('Plan limit reached (code plan_limit_reached)'),
          '409': resp("A template with this name already exists (code: 'custom_field_name_taken')"),
        },
      },
    },
    '/api/custom-field-templates/{id}': {
      get: {
        tags: ['Custom Fields'],
        summary: 'Get a custom field template',
        security: sessionOrToken(),
        parameters: [pathParam('id', 'Template ID')],
        responses: {
          '200': jsonResponse('Template', {
            type: 'object',
            properties: { template: { $ref: '#/components/schemas/CustomFieldTemplate' } },
          }),
          '401': ref401(),
          '404': ref404(),
        },
      },
      put: {
        tags: ['Custom Fields'],
        summary: 'Update a custom field template',
        description: 'Updates name, options, allowMultiple and/or defaultOptions. Type and slug are immutable. allowMultiple can only be turned off when no person has more than one value. Default options follow an option rename and are dropped when their option is removed; turning allowMultiple off keeps only the first default.',
        security: sessionOrToken(),
        parameters: [pathParam('id', 'Template ID')],
        requestBody: zodBody(customFieldTemplateUpdateSchema),
        responses: {
          '200': jsonResponse('Template updated', {
            type: 'object',
            properties: { template: { $ref: '#/components/schemas/CustomFieldTemplate' } },
          }),
          '400': ref400(),
          '401': ref401(),
          '404': ref404(),
          '409': resp("allowMultiple cannot be turned off while a person has more than one value (code: 'custom_field_has_multiple_values')"),
        },
      },
      delete: {
        tags: ['Custom Fields'],
        summary: 'Soft-delete a custom field template',
        security: sessionOrToken(),
        parameters: [pathParam('id', 'Template ID')],
        responses: {
          '200': refSuccess(),
          '401': ref401(),
          '404': ref404(),
        },
      },
    },
    '/api/custom-field-templates/reorder': {
      put: {
        tags: ['Custom Fields'],
        summary: 'Reorder templates',
        description: "Reorders the user's custom field templates. The provided id list determines the new display order.",
        security: sessionOrToken(),
        requestBody: zodBody(customFieldTemplateReorderSchema),
        responses: {
          '200': refSuccess(),
          '400': ref400(),
          '401': ref401(),
        },
      },
    },
  };
}
