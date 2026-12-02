import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  importantDateFindMany: vi.fn(),
  personFindMany: vi.fn(),
  userFindUnique: vi.fn(),
}));

vi.mock('@/lib/prisma', () => ({
  prisma: {
    importantDate: { findMany: mocks.importantDateFindMany },
    person: { findMany: mocks.personFindMany },
    user: { findUnique: mocks.userFindUnique },
  },
}));
vi.mock('@/lib/nameUtils', () => ({ formatGraphName: () => 'John Doe' }));
vi.mock('@/lib/i18n-utils', () => ({
  getTranslationsForLocale: () => Promise.resolve((key: string) => key),
}));
vi.mock('@/lib/locale', () => ({ getUserLocale: () => Promise.resolve('en') }));

import { getUpcomingEvents } from '@/lib/upcoming-events';

function birthday(date: Date, lastReminderSent: Date | null) {
  return {
    id: 'date-1', title: 'Birthday', type: 'BIRTHDAY', date,
    reminderEnabled: true, reminderType: 'RECURRING',
    reminderInterval: 1, reminderIntervalUnit: 'YEARS', lastReminderSent,
    person: { id: 'p1', name: 'John', surname: 'Doe', nickname: null, displayNameOverride: null, photo: null },
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 1, 12, 36)); // Dec 1 2026, 12:36 local
  mocks.personFindMany.mockResolvedValue([]);
  mocks.userFindUnique.mockResolvedValue({ nameOrder: 'WESTERN', language: 'en', nameDisplayFormat: 'FULL' });
});
afterEach(() => vi.useRealTimers());

describe('birthday that is today', () => {
  it('shows before the day-of reminder has gone out', async () => {
    mocks.importantDateFindMany.mockResolvedValue([
      birthday(new Date(Date.UTC(1990, 11, 1)), new Date(2025, 11, 1, 8)),
    ]);
    const events = await getUpcomingEvents('u1');
    expect(events.map((e) => e.daysUntil)).toEqual([0]);
  });

  it('still shows after the day-of reminder went out this morning', async () => {
    mocks.importantDateFindMany.mockResolvedValue([
      birthday(new Date(Date.UTC(1990, 11, 1)), new Date(2026, 11, 1, 8)),
    ]);
    const events = await getUpcomingEvents('u1');
    expect(events.map((e) => e.daysUntil)).toEqual([0]);
  });

  it('year-unknown birthday still shows after the reminder went out', async () => {
    mocks.importantDateFindMany.mockResolvedValue([
      birthday(new Date(Date.UTC(1604, 11, 1)), new Date(2026, 11, 1, 8)),
    ]);
    const events = await getUpcomingEvents('u1');
    expect(events.map((e) => e.daysUntil)).toEqual([0]);
  });
});
