import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

// Use vi.hoisted to create mocks before hoisting
const mocks = vi.hoisted(() => ({
  personFindMany: vi.fn(),
  userFindUnique: vi.fn(),
}));

// Mock Prisma
vi.mock('@/lib/prisma', () => ({
  prisma: {
    person: {
      findMany: mocks.personFindMany,
    },
    user: {
      findUnique: mocks.userFindUnique,
    },
  },
}));

// Mock auth
vi.mock('@/lib/auth', () => ({
  auth: vi.fn(() =>
    Promise.resolve({
      user: { id: 'user123', email: 'test@example.com', name: 'Test' },
    }),
  ),
}));

// Mock logger
vi.mock('@/lib/logger', () => ({
  logger: {
    error: vi.fn(),
    warn: vi.fn(),
    info: vi.fn(),
    debug: vi.fn(),
  },
  createModuleLogger: vi.fn(() => ({
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  })),
}));

// Import after mocking
import { GET } from '@/app/api/dashboard/graph/route';

const { personFindMany, userFindUnique } = mocks;

describe('Dashboard Graph API Route', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    userFindUnique.mockResolvedValue({ photo: null });
  });

  it('should deduplicate when same edge is defined from both persons', async () => {
    const request = new NextRequest(
      'http://localhost:3000/api/dashboard/graph',
    );

    const peopleWithMutualRelationships = [
      {
        id: 'person-1',
        name: 'Alice',
        surname: null,
        nickname: null,
        relationshipToUser: null,
        groups: [],
        relationshipsFrom: [
          {
            personId: 'person-1',
            relatedPersonId: 'person-2',
            relationshipType: {
              label: 'friend',
              color: '#00FF00',
              lineType: 'SOLID',
              inverse: {
                label: 'friend',
                color: '#00FF00',
                lineType: 'SOLID',
              },
            },
          },
        ],
      },
      {
        id: 'person-2',
        name: 'Bob',
        surname: null,
        nickname: null,
        relationshipToUser: null,
        groups: [],
        relationshipsFrom: [
          {
            personId: 'person-2',
            relatedPersonId: 'person-1',
            relationshipType: {
              label: 'friend',
              color: '#00FF00',
              lineType: 'SOLID',
              inverse: {
                label: 'friend',
                color: '#00FF00',
                lineType: 'SOLID',
              },
            },
          },
        ],
      },
    ];

    personFindMany.mockResolvedValue(peopleWithMutualRelationships);

    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    // Should have 2 edges: person-1 -> person-2 (forward) and person-2 -> person-1 (inverse)
    expect(body.edges).toHaveLength(2);
    expect(body.edges).toContainEqual({
      source: 'person-1',
      target: 'person-2',
      type: 'friend',
      color: '#00FF00',
      lineType: 'SOLID',
      sourceLabel: 'Alice',
      targetLabel: 'Bob',
    });
    expect(body.edges).toContainEqual({
      source: 'person-2',
      target: 'person-1',
      type: 'friend',
      color: '#00FF00',
      lineType: 'SOLID',
      sourceLabel: 'Bob',
      targetLabel: 'Alice',
    });
  });

  it('should handle complex network with multiple people and deduplicate edges', async () => {
    const request = new NextRequest(
      'http://localhost:3000/api/dashboard/graph',
    );

    const peopleWithComplexNetwork = [
      {
        id: 'person-1',
        name: 'Alice',
        surname: null,
        nickname: null,
        relationshipToUser: null,
        groups: [],
        relationshipsFrom: [
          {
            personId: 'person-1',
            relatedPersonId: 'person-2',
            relationshipType: {
              label: 'friend',
              color: '#00FF00',
              lineType: 'SOLID',
              inverse: {
                label: 'friend',
                color: '#00FF00',
                lineType: 'SOLID',
              },
            },
          },
          {
            personId: 'person-1',
            relatedPersonId: 'person-3',
            relationshipType: {
              label: 'family',
              color: '#FF0000',
              lineType: 'SOLID',
              inverse: {
                label: 'family',
                color: '#FF0000',
                lineType: 'SOLID',
              },
            },
          },
        ],
      },
      {
        id: 'person-2',
        name: 'Bob',
        surname: null,
        nickname: null,
        relationshipToUser: null,
        groups: [],
        relationshipsFrom: [
          {
            personId: 'person-2',
            relatedPersonId: 'person-1',
            relationshipType: {
              label: 'friend',
              color: '#00FF00',
              lineType: 'SOLID',
              inverse: {
                label: 'friend',
                color: '#00FF00',
                lineType: 'SOLID',
              },
            },
          },
          {
            personId: 'person-2',
            relatedPersonId: 'person-3',
            relationshipType: {
              label: 'colleague',
              color: '#0000FF',
              lineType: 'SOLID',
              inverse: {
                label: 'colleague',
                color: '#0000FF',
                lineType: 'SOLID',
              },
            },
          },
        ],
      },
      {
        id: 'person-3',
        name: 'Charlie',
        surname: null,
        nickname: null,
        relationshipToUser: null,
        groups: [],
        relationshipsFrom: [
          {
            personId: 'person-3',
            relatedPersonId: 'person-1',
            relationshipType: {
              label: 'family',
              color: '#FF0000',
              lineType: 'SOLID',
              inverse: {
                label: 'family',
                color: '#FF0000',
                lineType: 'SOLID',
              },
            },
          },
          {
            personId: 'person-3',
            relatedPersonId: 'person-2',
            relationshipType: {
              label: 'colleague',
              color: '#0000FF',
              lineType: 'SOLID',
              inverse: {
                label: 'colleague',
                color: '#0000FF',
                lineType: 'SOLID',
              },
            },
          },
        ],
      },
    ];

    personFindMany.mockResolvedValue(peopleWithComplexNetwork);

    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    // person-1 -> person-2 (forward + inverse) = 2 edges
    // person-1 -> person-3 (forward + inverse) = 2 edges
    // person-2 -> person-3 (forward + inverse) = 2 edges
    // Total: 6 edges
    expect(body.edges).toHaveLength(6);
    expect(body.edges).toContainEqual({
      source: 'person-1',
      target: 'person-2',
      type: 'friend',
      color: '#00FF00',
      lineType: 'SOLID',
      sourceLabel: 'Alice',
      targetLabel: 'Bob',
    });
    expect(body.edges).toContainEqual({
      source: 'person-2',
      target: 'person-1',
      type: 'friend',
      color: '#00FF00',
      lineType: 'SOLID',
      sourceLabel: 'Bob',
      targetLabel: 'Alice',
    });
    expect(body.edges).toContainEqual({
      source: 'person-1',
      target: 'person-3',
      type: 'family',
      color: '#FF0000',
      lineType: 'SOLID',
      sourceLabel: 'Alice',
      targetLabel: 'Charlie',
    });
    expect(body.edges).toContainEqual({
      source: 'person-3',
      target: 'person-1',
      type: 'family',
      color: '#FF0000',
      lineType: 'SOLID',
      sourceLabel: 'Charlie',
      targetLabel: 'Alice',
    });
    expect(body.edges).toContainEqual({
      source: 'person-2',
      target: 'person-3',
      type: 'colleague',
      color: '#0000FF',
      lineType: 'SOLID',
      sourceLabel: 'Bob',
      targetLabel: 'Charlie',
    });
    expect(body.edges).toContainEqual({
      source: 'person-3',
      target: 'person-2',
      type: 'colleague',
      color: '#0000FF',
      lineType: 'SOLID',
      sourceLabel: 'Charlie',
      targetLabel: 'Bob',
    });
  });


  it('should build AND include filter with AND exclusions', async () => {
    const request = new NextRequest(
      'http://localhost:3000/api/dashboard/graph?groupMatchOperator=and&includeGroupIds=g1,g2&excludeGroupIds=g3,g4',
    );

    personFindMany.mockResolvedValue([]);

    const response = await GET(request);

    expect(response.status).toBe(200);
    expect(personFindMany).toHaveBeenCalledTimes(1);

    const queryArg = personFindMany.mock.calls[0][0];
    // Result should be: (g1 AND g2) AND (NOT g3) AND (NOT g4)
    expect(queryArg.where).toEqual({
      userId: 'user123',
      deletedAt: null,
      AND: [
        {
          AND: [
            {
              groups: {
                some: {
                  groupId: 'g1',
                  group: {
                    deletedAt: null,
                  },
                },
              },
            },
            {
              groups: {
                some: {
                  groupId: 'g2',
                  group: {
                    deletedAt: null,
                  },
                },
              },
            },
          ],
        },
        {
          NOT: {
            groups: {
              some: {
                groupId: 'g3',
                group: {
                  deletedAt: null,
                },
              },
            },
          },
        },
        {
          NOT: {
            groups: {
              some: {
                groupId: 'g4',
                group: {
                  deletedAt: null,
                },
              },
            },
          },
        },
      ],
    });
  });

  it('should build OR include filter with AND exclusions', async () => {
    const request = new NextRequest(
      'http://localhost:3000/api/dashboard/graph?groupMatchOperator=or&includeGroupIds=g1,g2&excludeGroupIds=g3,g4',
    );

    personFindMany.mockResolvedValue([]);

    const response = await GET(request);

    expect(response.status).toBe(200);
    expect(personFindMany).toHaveBeenCalledTimes(1);

    const queryArg = personFindMany.mock.calls[0][0];
    // Result should be: (g1 OR g2) AND (NOT g3) AND (NOT g4)
    expect(queryArg.where).toEqual({
      userId: 'user123',
      deletedAt: null,
      AND: [
        {
          OR: [
            {
              groups: {
                some: {
                  groupId: 'g1',
                  group: {
                    deletedAt: null,
                  },
                },
              },
            },
            {
              groups: {
                some: {
                  groupId: 'g2',
                  group: {
                    deletedAt: null,
                  },
                },
              },
            },
          ],
        },
        {
          NOT: {
            groups: {
              some: {
                groupId: 'g3',
                group: {
                  deletedAt: null,
                },
              },
            },
          },
        },
        {
          NOT: {
            groups: {
              some: {
                groupId: 'g4',
                group: {
                  deletedAt: null,
                },
              },
            },
          },
        },
      ],
    });
  });

  it('should build include-only filter inside AND wrapper', async () => {
    const request = new NextRequest(
      'http://localhost:3000/api/dashboard/graph?groupMatchOperator=and&includeGroupIds=g1',
    );

    personFindMany.mockResolvedValue([]);

    const response = await GET(request);

    expect(response.status).toBe(200);
    expect(personFindMany).toHaveBeenCalledTimes(1);

    const queryArg = personFindMany.mock.calls[0][0];
    // Result should be: (g1)
    expect(queryArg.where).toEqual({
      userId: 'user123',
      deletedAt: null,
      AND: [
        {
          AND: [
            {
              groups: {
                some: {
                  groupId: 'g1',
                  group: {
                    deletedAt: null,
                  },
                },
              },
            },
          ],
        },
      ],
    });
  });

  it('should use displayNameOverride for person node labels', async () => {
    const request = new NextRequest(
      'http://localhost:3000/api/dashboard/graph',
    );

    personFindMany.mockResolvedValue([
      {
        id: 'person-1',
        name: 'Robert',
        surname: 'Johnson',
        nickname: 'Dad',
        displayNameOverride: 'Dad',
        photo: null,
        relationshipToUser: null,
        groups: [],
        relationshipsFrom: [],
      },
    ]);

    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.nodes).toContainEqual({
      id: 'person-1',
      label: 'Dad',
      groups: [],
      colors: [],
      isCenter: false,
      photo: null,
    });
  });

  it('should build exclude-only filter inside AND wrapper', async () => {
    const request = new NextRequest(
      'http://localhost:3000/api/dashboard/graph?excludeGroupIds=g1',
    );

    personFindMany.mockResolvedValue([]);

    const response = await GET(request);

    expect(response.status).toBe(200);
    expect(personFindMany).toHaveBeenCalledTimes(1);

    const queryArg = personFindMany.mock.calls[0][0];
    // Result should be: (NOT g1)
    expect(queryArg.where).toEqual({
      userId: 'user123',
      deletedAt: null,
      AND: [
        {
          NOT: {
            groups: {
              some: {
                groupId: 'g1',
                group: {
                  deletedAt: null,
                },
              },
            },
          },
        },
      ],
    });
  });
});
