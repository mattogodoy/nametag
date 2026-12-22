'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Button } from './ui/Button';
import PersonAutocomplete from './PersonAutocomplete';
import { formatGraphName } from '@/lib/nameUtils';

interface SelfPersonOption {
  id: string;
  name: string;
  surname: string | null;
  nickname: string | null;
  displayNameOverride: string | null;
}

interface SelfPersonSettingsProps {
  people: SelfPersonOption[];
  selfPerson: SelfPersonOption | null;
  defaultName: string;
  defaultSurname: string;
}

/**
 * Settings card for issue #71: link the Person record that represents
 * the signed-in user ("me"), pick a different one, create one, or unlink.
 * Linking is always an explicit user action.
 */
export default function SelfPersonSettings({
  people,
  selfPerson,
  defaultName,
  defaultSurname,
}: SelfPersonSettingsProps) {
  const t = useTranslations('settings.profile.selfPerson');
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(selfPerson?.id ?? '');
  const [isSaving, setIsSaving] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [createName, setCreateName] = useState(defaultName);
  const [createSurname, setCreateSurname] = useState(defaultSurname);

  const saveLink = async (personId: string | null) => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/user/self-person', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ personId }),
      });
      if (!response.ok) {
        toast.error(t('errorUpdate'));
        return;
      }
      toast.success(t('successUpdate'));
      router.refresh();
    } catch {
      toast.error(t('errorUpdate'));
    } finally {
      setIsSaving(false);
    }
  };

  const handleLinkSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedId) {
      await saveLink(selectedId);
    }
  };

  const handleCreate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const response = await fetch('/api/user/self-person', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: createName,
          surname: createSurname || null,
        }),
      });
      if (!response.ok) {
        toast.error(t('errorUpdate'));
        return;
      }
      toast.success(t('successUpdate'));
      setShowCreate(false);
      router.refresh();
    } catch {
      toast.error(t('errorUpdate'));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-surface shadow rounded-lg p-6 mt-6">
      <h2 className="text-xl font-bold text-foreground mb-4">{t('title')}</h2>
      <p className="text-muted mb-6">{t('description')}</p>

      {selfPerson ? (
        <p className="text-foreground mb-4">
          {t('currentlyLinked')}{' '}
          <strong>{formatGraphName(selfPerson)}</strong>
        </p>
      ) : (
        <p className="text-muted mb-4">{t('notLinked')}</p>
      )}

      <form onSubmit={handleLinkSubmit} className="space-y-4">
        <div>
          <label htmlFor="self-person-picker" className="block text-sm font-medium text-muted mb-1">
            {t('pickerLabel')}
          </label>
          <PersonAutocomplete
            people={people}
            value={selectedId}
            onChange={(personId) => setSelectedId(personId)}
            placeholder={t('pickerPlaceholder')}
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={isSaving || !selectedId}>
            {t('linkButton')}
          </Button>
          {selfPerson && (
            <Button
              type="button"
              variant="secondary"
              disabled={isSaving}
              onClick={() => saveLink(null)}
            >
              {t('unlinkButton')}
            </Button>
          )}
          <Button
            type="button"
            variant="secondary"
            disabled={isSaving}
            onClick={() => setShowCreate((value) => !value)}
          >
            {t('createButton')}
          </Button>
        </div>
      </form>

      {showCreate && (
        <form onSubmit={handleCreate} className="space-y-4 mt-6 border-t border-border pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="self-person-name" className="block text-sm font-medium text-muted mb-1">
                {t('createNameLabel')}
              </label>
              <input
                type="text"
                id="self-person-name"
                required
                value={createName}
                onChange={(e) => setCreateName(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-surface text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="self-person-surname" className="block text-sm font-medium text-muted mb-1">
                {t('createSurnameLabel')}
              </label>
              <input
                type="text"
                id="self-person-surname"
                value={createSurname}
                onChange={(e) => setCreateSurname(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-surface text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <Button type="submit" disabled={isSaving || !createName}>
            {t('createSubmit')}
          </Button>
        </form>
      )}
    </div>
  );
}
