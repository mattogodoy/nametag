'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Button } from './ui/Button';
import PersonAutocomplete from './PersonAutocomplete';
import { formatGraphName } from '@/lib/nameUtils';

interface PathPersonOption {
  id: string;
  name: string;
  surname: string | null;
  nickname: string | null;
  displayNameOverride: string | null;
}

interface PathStep {
  from: { id: string; label: string };
  to: { id: string; label: string };
  label: string;
}

interface PathResult {
  nodes: { id: string; label: string }[];
  steps: PathStep[];
  length: number;
}

interface RelationshipPathFinderProps {
  personId: string;
  people: PathPersonOption[];
}

/**
 * "Find relationship with..." control (issue #233): pick another person
 * and show the shortest chain of relationships connecting the two,
 * using the inverse label whenever a step runs against a stored
 * relationship's direction.
 */
export default function RelationshipPathFinder({ personId, people }: RelationshipPathFinderProps) {
  const t = useTranslations('relationships.pathFinder');
  const [targetId, setTargetId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [path, setPath] = useState<PathResult | null>(null);

  const candidates = people.filter((person) => person.id !== personId);

  const findPath = async () => {
    if (!targetId) {
      return;
    }
    setIsSearching(true);
    setSearched(false);
    try {
      const response = await fetch(
        `/api/people/${personId}/path?targetId=${encodeURIComponent(targetId)}`,
      );
      if (!response.ok) {
        toast.error(t('error'));
        return;
      }
      const data = await response.json();
      setPath(data.path ?? null);
      setSearched(true);
    } catch {
      toast.error(t('error'));
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="border-t border-border pt-4 mt-4">
      <h4 className="font-medium text-foreground mb-2">{t('title')}</h4>
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="flex-1">
          <PersonAutocomplete
            people={candidates}
            value={targetId}
            onChange={(id) => {
              setTargetId(id);
              setSearched(false);
              setPath(null);
            }}
            placeholder={t('placeholder')}
          />
        </div>
        <Button type="button" onClick={findPath} disabled={isSearching || !targetId}>
          {t('findButton')}
        </Button>
      </div>

      {searched && path && (
        <div className="mt-3 text-sm text-foreground" aria-live="polite">
          <p className="text-muted mb-1">
            {t('pathLength', { count: path.length })}
          </p>
          <ol className="space-y-1">
            {path.steps.map((step, index) => (
              <li key={index}>
                <strong>{step.from.label}</strong>
                {' '}
                <span className="text-muted">{step.label}</span>
                {' '}
                <strong>{step.to.label}</strong>
              </li>
            ))}
          </ol>
        </div>
      )}

      {searched && !path && (
        <p className="mt-3 text-sm text-muted" aria-live="polite">
          {t('noPath', {
            name: formatGraphName(candidates.find((p) => p.id === targetId) ?? {
              name: '',
              surname: null,
              nickname: null,
              displayNameOverride: null,
            }),
          })}
        </p>
      )}
    </div>
  );
}
