import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  getUserLocale,
  detectBrowserLocale,
  isSupportedLocale,
  normalizeLocale,
} from '@/lib/locale';
import { prisma } from '@/lib/prisma';

// Mock prisma
vi.mock('@/lib/prisma', () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
    },
  },
}));

// Mock next/headers
vi.mock('next/headers', () => ({
  cookies: vi.fn(),
  headers: vi.fn(),
}));

describe('Locale Utilities', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('isSupportedLocale', () => {
    it('should return true for "en"', () => {
      expect(isSupportedLocale('en')).toBe(true);
    });

    it('should return true for "es-ES"', () => {
      expect(isSupportedLocale('es-ES')).toBe(true);
    });

    it('should return true for "ja-JP"', () => {
      expect(isSupportedLocale('ja-JP')).toBe(true);
    });

    it('should return true for "nb-NO"', () => {
      expect(isSupportedLocale('nb-NO')).toBe(true);
    });

    it('should return true for "de-DE"', () => {
      expect(isSupportedLocale('de-DE')).toBe(true);
    });

    it('should return true for "it-IT"', () => {
      expect(isSupportedLocale('it-IT')).toBe(true);
    });

    it('should return true for "ru-RU"', () => {
      expect(isSupportedLocale('ru-RU')).toBe(true);
    });

    it('should return true for "nl-NL"', () => {
      expect(isSupportedLocale('nl-NL')).toBe(true);
    });

    it('should return true for "fr-FR"', () => {
      expect(isSupportedLocale('fr-FR')).toBe(true);
    });

    it('should return true for "pl-PL"', () => {
      expect(isSupportedLocale('pl-PL')).toBe(true);
    });

    it('should return true for "pt-BR"', () => {
      expect(isSupportedLocale('pt-BR')).toBe(true);
    });

    it('should return false for unsupported locales', () => {
      expect(isSupportedLocale('pt')).toBe(false);
    });
  });

  describe('normalizeLocale', () => {
    it('should pass through exact matches', () => {
      expect(normalizeLocale('en')).toBe('en');
      expect(normalizeLocale('es-ES')).toBe('es-ES');
      expect(normalizeLocale('ja-JP')).toBe('ja-JP');
      expect(normalizeLocale('nb-NO')).toBe('nb-NO');
      expect(normalizeLocale('de-DE')).toBe('de-DE');
      expect(normalizeLocale('it-IT')).toBe('it-IT');
      expect(normalizeLocale('ru-RU')).toBe('ru-RU');
      expect(normalizeLocale('nl-NL')).toBe('nl-NL');
      expect(normalizeLocale('fr-FR')).toBe('fr-FR');
      expect(normalizeLocale('pl-PL')).toBe('pl-PL');
      expect(normalizeLocale('pt-BR')).toBe('pt-BR');
    });

    it('should map "es" to "es-ES"', () => {
      expect(normalizeLocale('es')).toBe('es-ES');
    });

    it('should map "en-US" to "en"', () => {
      expect(normalizeLocale('en-US')).toBe('en');
    });

    it('should map "ja" to "ja-JP"', () => {
      expect(normalizeLocale('ja')).toBe('ja-JP');
    });

    it('should map "nb" to "nb-NO"', () => {
      expect(normalizeLocale('nb')).toBe('nb-NO');
    });

    it('should map "no" to "nb-NO"', () => {
      expect(normalizeLocale('no')).toBe('nb-NO');
    });

    it('should map "de" to "de-DE"', () => {
      expect(normalizeLocale('de')).toBe('de-DE');
    });

    it('should map "it" to "it-IT"', () => {
      expect(normalizeLocale('it')).toBe('it-IT');
    });

    it('should map "ru" to "ru-RU"', () => {
      expect(normalizeLocale('ru')).toBe('ru-RU');
    });

    it('should map "nl" to "nl-NL"', () => {
      expect(normalizeLocale('nl')).toBe('nl-NL');
    });

    it('should map "fr" to "fr-FR"', () => {
      expect(normalizeLocale('fr')).toBe('fr-FR');
    });

    it('should map "pl" to "pl-PL"', () => {
      expect(normalizeLocale('pl')).toBe('pl-PL');
    });

    it('should map "pt" to "pt-BR"', () => {
      expect(normalizeLocale('pt')).toBe('pt-BR');
    });

    it('should default to "en" for unsupported locales', () => {
      expect(normalizeLocale('xx-XX')).toBe('en');
      expect(normalizeLocale('xx')).toBe('en');
    });
  });

  describe('getUserLocale', () => {
    it('should return user language preference if set', async () => {
      vi.mocked(prisma.user.findUnique).mockResolvedValue({
        id: 'user1',
        selfPersonId: null,
        syncSeq: BigInt(0),
        syncTombstoneFloor: BigInt(0),
        language: 'es-ES',
        email: 'test@example.com',
        password: 'hash',
        emailVerified: false,
        emailVerifyToken: null,
        emailVerifyExpires: null,
        emailVerifySentAt: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        sessionsInvalidatedAt: null,
        passwordResetSentAt: null,
        lastLoginAt: null,
        failedLoginAttempts: 0,
        lockedUntil: null,
        provider: null,
        providerAccountId: null,
        name: '',
        surname: null,
        nickname: null,
        photo: null,
        theme: 'LIGHT',
        dateFormat: 'MDY',
        nameOrder: 'WESTERN',
        nameDisplayFormat: 'FULL',
        graphMode: null,
        geocodingEnabled: true,
        defaultReminderLeadDays: 0,
        weeklyDigestEnabled: false,
        emailRemindersEnabled: true,
        weeklyDigestWeekday: 1,
        lastWeeklyDigestSent: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const locale = await getUserLocale('user1');

      expect(locale).toBe('es-ES');
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: 'user1' },
        select: { language: true },
      });
    });

    it('should return "en" if user language is not set', async () => {
      vi.mocked(prisma.user.findUnique).mockResolvedValue({
        id: 'user1',
        selfPersonId: null,
        syncSeq: BigInt(0),
        syncTombstoneFloor: BigInt(0),
        language: null,
        email: 'test@example.com',
        password: 'hash',
        emailVerified: false,
        emailVerifyToken: null,
        emailVerifyExpires: null,
        emailVerifySentAt: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        sessionsInvalidatedAt: null,
        passwordResetSentAt: null,
        lastLoginAt: null,
        failedLoginAttempts: 0,
        lockedUntil: null,
        provider: null,
        providerAccountId: null,
        name: '',
        surname: null,
        nickname: null,
        photo: null,
        theme: 'LIGHT',
        dateFormat: 'MDY',
        nameOrder: 'WESTERN',
        nameDisplayFormat: 'FULL',
        graphMode: null,
        geocodingEnabled: true,
        defaultReminderLeadDays: 0,
        weeklyDigestEnabled: false,
        emailRemindersEnabled: true,
        weeklyDigestWeekday: 1,
        lastWeeklyDigestSent: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const { cookies, headers } = await import('next/headers');

      vi.mocked(cookies).mockResolvedValue({
        get: vi.fn().mockReturnValue(null),
      } as any);

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue(null),
      } as any);

      const locale = await getUserLocale('user1');

      expect(locale).toBe('en');
    });

    it('should return "en" if user not found', async () => {
      vi.mocked(prisma.user.findUnique).mockResolvedValue(null);

      const { cookies, headers } = await import('next/headers');

      vi.mocked(cookies).mockResolvedValue({
        get: vi.fn().mockReturnValue(null),
      } as any);

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue(null),
      } as any);

      const locale = await getUserLocale('user1');

      expect(locale).toBe('en');
    });

    it('should return "en" if no userId provided', async () => {
      const { cookies, headers } = await import('next/headers');

      vi.mocked(cookies).mockResolvedValue({
        get: vi.fn().mockReturnValue(null),
      } as any);

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue(null),
      } as any);

      const locale = await getUserLocale();

      expect(locale).toBe('en');
      expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });
  });

  describe('detectBrowserLocale', () => {
    it('should detect Spanish from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('es-ES,es;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('es-ES');
    });

    it('should map "es" to "es-ES"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('es,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('es-ES');
    });

    it('should detect English from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('en-US,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('en');
    });

    it('should detect Japanese from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('ja-JP,ja;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('ja-JP');
    });

    it('should map "ja" to "ja-JP"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('ja,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('ja-JP');
    });

    it('should detect Norwegian Bokmål from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('nb-NO,nb;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('nb-NO');
    });

    it('should map "nb" to "nb-NO"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('nb,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('nb-NO');
    });

    it('should map "no" to "nb-NO"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('no,no-NO;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('nb-NO');
    });

    it('should map "pl" to "pl-PL"', async () => {
      const { headers } = await import('next/headers');
      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('pl,pl-PL;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('pl-PL');
    });

    it('should detect German from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('de-DE,de;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('de-DE');
    });

    it('should map "de" to "de-DE"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('de,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('de-DE');
    });

    it('should detect Italian from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('it-IT,it;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('it-IT');
    });

    it('should map "it" to "it-IT"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('it,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('it-IT');
    });

    it('should detect Russian from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('ru-RU,ru;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('ru-RU');
    });

    it('should map "ru" to "ru-RU"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('ru,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('ru-RU');
    });

    it('should detect Dutch from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('nl-NL,nl;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('nl-NL');
    });

    it('should map "nl" to "nl-NL"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('nl,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('nl-NL');
    });

    it('should detect French from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('fr-FR,fr;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('fr-FR');
    });

    it('should map "fr" to "fr-FR"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('fr,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('fr-FR');
    });

    it('should detect Portuguese (Brazil) from Accept-Language header', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('pt-BR,pt;q=0.9,en;q=0.8'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('pt-BR');
    });

    it('should map "pt" to "pt-BR"', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('pt,en;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('pt-BR');
    });

    it('should default to "en" for unsupported languages', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue('xx-XX,xx;q=0.9'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('en');
    });

    it('should default to "en" if no header provided', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue(null),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('en');
    });

    it('should default to "en" if header is empty', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi.fn().mockReturnValue(''),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('en');
    });

    it('should handle complex Accept-Language headers', async () => {
      const { headers } = await import('next/headers');

      vi.mocked(headers).mockResolvedValue({
        get: vi
          .fn()
          .mockReturnValue('pt-BR,pt;q=0.9,es-ES;q=0.8,es;q=0.7,en;q=0.6'),
      } as any);

      const locale = await detectBrowserLocale();

      expect(locale).toBe('pt-BR');
    });
  });
});
