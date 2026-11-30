import { describe, it, expect, beforeEach, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  personFindUnique: vi.fn(),
  personFindMany: vi.fn(),
  userFindUnique: vi.fn(),
}));

vi.mock('@/lib/prisma', () => ({
  prisma: {
    person: { findUnique: mocks.personFindUnique, findMany: mocks.personFindMany },
    user: { findUnique: mocks.userFindUnique, update: vi.fn() },
  },
}));

vi.mock('@/lib/services/self-person', () => ({
  resolveSelfPersonId: vi.fn(() => Promise.resolve(null)),
  userNodeId: vi.fn((userId: string, selfPersonId: string | null) => selfPersonId ?? `user-${userId}`),
  personNameSelect: {},
}));

vi.mock('next-intl/server', () => ({
  getTranslations: vi.fn(() => Promise.resolve((key: string) => (key === 'you' ? 'You' : key))),
}));

vi.mock('@/lib/logger', () => ({
  createModuleLogger: vi.fn(() => ({
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  })),
}));

vi.mock('@/lib/auth', () => ({
  auth: vi.fn(() =>
    Promise.resolve({
      user: { id: 'user-1', email: 'test@example.com', name: 'Test' },
    }),
  ),
}));

import { GET } from '@/app/api/people/[id]/path/route';

const peopleFixture = [
  {
    id: 'person-a',
    name: 'Alice',
    surname: null,
    nickname: null,
    displayNameOverride: null,
    relationshipToUser: null,
    relationshipsFrom: [
      {
        personId: 'person-a',
        relatedPersonId: 'person-b',
        relationshipType: {
          label: 'Parent',
          color: '#000000',
          inverse: { label: 'Child', color: '#000000' },
        },
      },
    ],
  },
  {
    id: 'person-b',
    name: 'Bob',
    surname: null,
    nickname: null,
    displayNameOverride: null,
    relationshipToUser: null,
    relationshipsFrom: [],
  },
  {
    id: 'person-c',
    name: 'Carol',
    surname: null,
    nickname: null,
    displayNameOverride: null,
    relationshipToUser: null,
    relationshipsFrom: [],
  },
];

function call(id: string, query: string) {
  const request = new Request(`http://localhost/api/people/${id}/path${query}`);
  return GET(request, { params: Promise.resolve({ id }) });
}

describe('GET /api/people/[id]/path', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.userFindUnique.mockResolvedValue({ nameOrder: 'WESTERN', nameDisplayFormat: 'FULL' });
    mocks.personFindMany.mockResolvedValue(peopleFixture);
    mocks.personFindUnique.mockImplementation(({ where }: { where: { id: string } }) =>
      Promise.resolve(peopleFixture.find((p) => p.id === where.id) ?? null),
    );
  });

  it('returns the shortest path between two people', async () => {
    const response = await call('person-a', '?targetId=person-b');
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.path.length).toBe(1);
    expect(body.path.nodes.map((n: { id: string }) => n.id)).toEqual(['person-a', 'person-b']);
    expect(body.path.steps[0].label).toBe('Parent');
  });

  it('uses the inverse label in the reverse direction', async () => {
    const response = await call('person-b', '?targetId=person-a');
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.path.steps[0].label).toBe('Child');
  });

  it('returns path null when there is no connection', async () => {
    const response = await call('person-a', '?targetId=person-c');
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.path).toBeNull();
  });

  it('rejects a missing targetId with invalid_query', async () => {
    const response = await call('person-a', '');
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.code).toBe('invalid_query');
  });

  it('404s for an unknown source person', async () => {
    const response = await call('person-zzz', '?targetId=person-b');
    expect(response.status).toBe(404);
  });

  it('404s for an unknown or deleted target person', async () => {
    const response = await call('person-a', '?targetId=person-zzz');
    expect(response.status).toBe(404);
  });
});
