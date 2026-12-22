import { describe, it, expect, beforeEach, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  userFindUnique: vi.fn(),
  userUpdate: vi.fn(),
  personFindMany: vi.fn(),
  personFindFirst: vi.fn(),
  personUpdate: vi.fn(),
  relationshipFindMany: vi.fn(),
  relationshipFindFirst: vi.fn(),
  relationshipUpdate: vi.fn(),
  relationshipUpdateMany: vi.fn(),
  queryRaw: vi.fn(),
  transaction: vi.fn(),
  createPerson: vi.fn(),
  db: null as unknown,
}));

vi.mock('@/lib/prisma', () => {
  const db = {
    user: { findUnique: mocks.userFindUnique, update: mocks.userUpdate },
    person: {
      findMany: mocks.personFindMany,
      findFirst: mocks.personFindFirst,
      update: mocks.personUpdate,
    },
    relationship: {
      findMany: mocks.relationshipFindMany,
      findFirst: mocks.relationshipFindFirst,
      update: mocks.relationshipUpdate,
      updateMany: mocks.relationshipUpdateMany,
    },
    $queryRaw: mocks.queryRaw,
  };
  mocks.db = db;
  return {
    prisma: {
      ...db,
      $transaction: mocks.transaction,
    },
  };
});

vi.mock('@/lib/services/person', () => ({
  createPerson: mocks.createPerson,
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

import { GET, PUT, POST } from '@/app/api/user/self-person/route';

function jsonRequest(method: string, body: unknown) {
  return new Request('http://localhost/api/user/self-person', {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('/api/user/self-person', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.transaction.mockImplementation(
      async (fn: (tx: unknown) => Promise<unknown>) => fn(mocks.db),
    );
    mocks.queryRaw.mockResolvedValue([]);
    mocks.userUpdate.mockResolvedValue({ id: 'user-1' });
    mocks.personUpdate.mockResolvedValue({ id: 'person-1' });
    mocks.relationshipFindMany.mockResolvedValue([]);
    mocks.relationshipFindFirst.mockResolvedValue(null);
    mocks.relationshipUpdate.mockResolvedValue({ id: 'rel' });
    mocks.relationshipUpdateMany.mockResolvedValue({ count: 0 });
  });

  it('GET returns the linked self person and the link candidates', async () => {
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-self' });
    mocks.personFindFirst
      .mockResolvedValueOnce({ id: 'person-self' }) // getSelfPersonId: link still valid
      .mockResolvedValueOnce({ id: 'person-self', name: 'Me', surname: null, nickname: null, displayNameOverride: null }); // GET self person
    mocks.personFindMany.mockResolvedValue([
      { id: 'person-self', name: 'Me', surname: null, nickname: null, displayNameOverride: null },
    ]);

    const response = await GET(new Request('http://localhost/api/user/self-person'));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.selfPersonId).toBe('person-self');
    expect(body.selfPerson?.id).toBe('person-self');
    expect(body.people).toHaveLength(1);
  });

  it('PUT links an owned, non-deleted person', async () => {
    mocks.personFindFirst.mockResolvedValue({ id: 'person-1' });
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: null });

    const response = await PUT(jsonRequest('PUT', { personId: 'person-1' }));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.selfPersonId).toBe('person-1');
    expect(mocks.userUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ data: { selfPersonId: 'person-1' } }),
    );
  });

  it('PUT clears the linked person\'s stored relationship to the user', async () => {
    mocks.personFindFirst.mockResolvedValue({ id: 'person-1' });
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: null });

    await PUT(jsonRequest('PUT', { personId: 'person-1' }));

    expect(mocks.personUpdate).toHaveBeenCalledWith({
      where: { id: 'person-1' },
      data: { relationshipToUserId: null },
    });
  });

  it('PUT removes relationship rows with the previous self person when relinking', async () => {
    mocks.personFindFirst.mockResolvedValue({ id: 'person-1' });
    mocks.userFindUnique.mockResolvedValue({ selfPersonId: 'person-old-self' });
    // The rows between the new self person and the previous one cannot
    // move (a person cannot be related to themself), so they are
    // soft-deleted by the switch.
    mocks.relationshipFindMany.mockResolvedValue([
      { id: 'rel-1', personId: 'person-1', relatedPersonId: 'person-old-self' },
      { id: 'rel-2', personId: 'person-old-self', relatedPersonId: 'person-1' },
    ]);

    await PUT(jsonRequest('PUT', { personId: 'person-1' }));

    expect(mocks.relationshipUpdate).toHaveBeenCalledWith({
      where: { id: 'rel-1' },
      data: { deletedAt: expect.any(Date) },
    });
    expect(mocks.relationshipUpdate).toHaveBeenCalledWith({
      where: { id: 'rel-2' },
      data: { deletedAt: expect.any(Date) },
    });
  });

  it('PUT with null unlinks', async () => {
    const response = await PUT(jsonRequest('PUT', { personId: null }));
    expect(response.status).toBe(200);
    expect(mocks.userUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ data: { selfPersonId: null } }),
    );
  });

  it('PUT rejects a person that is not owned or is deleted', async () => {
    mocks.personFindFirst.mockResolvedValue(null);

    const response = await PUT(jsonRequest('PUT', { personId: 'person-other' }));
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.code).toBe('invalid_person_ids');
    expect(mocks.userUpdate).not.toHaveBeenCalled();
  });

  it('POST creates a person through the person service and links it', async () => {
    mocks.createPerson.mockResolvedValue({ id: 'person-new', name: 'New Me' });

    const response = await POST(jsonRequest('POST', { name: 'New Me' }));
    const body = await response.json();

    expect(response.status).toBe(201);
    expect(body.selfPersonId).toBe('person-new');
    expect(mocks.createPerson).toHaveBeenCalledWith(
      'user-1',
      expect.objectContaining({ name: 'New Me' }),
    );
    expect(mocks.userUpdate).toHaveBeenCalledWith(
      expect.objectContaining({ data: { selfPersonId: 'person-new' } }),
    );
  });
});
