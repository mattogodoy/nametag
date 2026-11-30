import { describe, it, expect, vi, beforeEach } from 'vitest';
import { auth } from '@/lib/auth';

const mocks = vi.hoisted(() => ({ updateMany: vi.fn() }));

vi.mock('@/lib/auth');
vi.mock('@/lib/rate-limit', () => ({ checkRateLimit: () => null }));
vi.mock('@/lib/prisma', () => ({
  prisma: { cardDavPendingImport: { updateMany: mocks.updateMany } },
}));
vi.mock('@/lib/logger', () => ({
  createModuleLogger: () => ({ info: vi.fn(), error: vi.fn(), warn: vi.fn(), debug: vi.fn() }),
  logger: { info: vi.fn(), error: vi.fn(), warn: vi.fn(), debug: vi.fn() },
}));

import { POST } from '@/app/api/carddav/import/ignore/route';

const req = (body: unknown) =>
  new Request('http://localhost/api/carddav/import/ignore', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

describe('POST /api/carddav/import/ignore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (auth as ReturnType<typeof vi.fn>).mockResolvedValue({ user: { id: 'user-1', email: 'u@example.com' } });
    mocks.updateMany.mockResolvedValue({ count: 2 });
  });

  it('sets ignoredAt only on imports under the caller\'s own connection', async () => {
    const res = await POST(req({ importIds: ['a', 'b'], ignored: true }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ updated: 2 });
    const args = mocks.updateMany.mock.calls[0][0];
    expect(args.where).toEqual({ id: { in: ['a', 'b'] }, connection: { userId: 'user-1' } });
    expect(args.data.ignoredAt).toBeInstanceOf(Date);
  });

  it('clears ignoredAt when restoring', async () => {
    await POST(req({ importIds: ['a'], ignored: false }));
    expect(mocks.updateMany.mock.calls[0][0].data).toEqual({ ignoredAt: null });
  });

  it('rejects an empty selection without touching the database', async () => {
    const res = await POST(req({ importIds: [], ignored: true }));
    expect(res.status).toBe(400);
    expect(mocks.updateMany).not.toHaveBeenCalled();
  });
});
