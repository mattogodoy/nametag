'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import BulkDeleteModal from './BulkDeleteModal';
import BulkGroupAssignModal from './BulkGroupAssignModal';
import BulkRelationshipModal from './BulkRelationshipModal';
import PersonAvatar from './PersonPhoto';
import { formatCanonicalName, type NameDisplayFormat } from '@/lib/nameUtils';
import { formatDate, parseCalendarDate, type DateFormat } from '@/lib/date-format';
import CustomFieldFilter from './customFields/CustomFieldFilter';
import type { CustomFieldTemplate } from '@prisma/client';

interface PersonRow {
  id: string;
  name: string;
  middleName: string | null;
  surname: string | null;
  secondLastName: string | null;
  nickname: string | null;
  displayNameOverride?: string | null;
  photo: string | null;
  lastContact: Date | null;
  relationshipToUser: { label: string; color: string | null } | null;
  groups: Array<{ groupId: string; group: { name: string; color: string | null } }>;
  relationshipsFrom: Array<{ id: string }>;
  relationshipsTo: Array<{ id: string }>;
}

interface Group {
  id: string;
  name: string;
  color: string | null;
}

interface RelationshipType {
  id: string;
  label: string;
  color: string | null;
}

interface PeopleListClientProps {
  people: PersonRow[];
  selfPersonId?: string | null;
  totalCount: number;
  currentPage: number;
  totalPages: number;
  sortBy: string;
  order: string;
  groupFilter: string;
  relationshipFilter: string;
  cfFilter: { slug: string; value: string } | null;
  dateFormat: DateFormat;
  availableGroups: Group[];
  relationshipTypes: RelationshipType[];
  customFieldTemplates: CustomFieldTemplate[];
  nameOrder?: 'WESTERN' | 'EASTERN';
  nameDisplayFormat?: NameDisplayFormat;
  translations: {
    fullName: string;
    surname: string;
    nickname: string;
    relationshipToUser: string;
    groups: string;
    lastContact: string;
    actions: string;
    indirect: string;
    you: string;
    orphanWarning: string;
    showing: string;
    page: string;
    of: string;
  };
  commonTranslations: {
    name: string;
    edit: string;
    view: string;
    previous: string;
    next: string;
  };
}

/**
 * The linked name in a person row, plus the orphan marker and any display
 * override. Rendered twice per row: once for the combined mobile column and
 * once for the first-name column shown from md up.
 */
function NameCell({
  href,
  label,
  isOrphan,
  orphanWarning,
  displayNameOverride,
  isSelf,
  youLabel,
}: {
  href: string;
  label: string;
  isOrphan: boolean;
  orphanWarning: string;
  displayNameOverride?: string | null;
  isSelf?: boolean;
  youLabel?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <Link href={href} className="text-primary hover:underline font-medium">
          {label}
        </Link>
        {isSelf && youLabel && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/30">
            {youLabel}
          </span>
        )}
        {isOrphan && (
          <span className="relative group cursor-help">
            <span className="text-yellow-500">{'⚠️'}</span>
            <span className="invisible group-hover:visible absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-3 py-2 text-xs text-foreground bg-surface-elevated rounded-lg whitespace-normal max-w-xs z-50 shadow-lg border border-border">
              {orphanWarning}
              <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-surface-elevated"></span>
            </span>
          </span>
        )}
      </div>
      {displayNameOverride && (
        <div className="mt-1 text-xs text-muted">
          {displayNameOverride}
        </div>
      )}
    </div>
  );
}

export default function PeopleListClient({
  people,
  selfPersonId,
  totalCount,
  currentPage,
  totalPages,
  sortBy,
  order,
  groupFilter,
  relationshipFilter,
  cfFilter,
  dateFormat,
  availableGroups,
  relationshipTypes,
  customFieldTemplates,
  nameOrder,
  nameDisplayFormat,
  translations: tt,
  commonTranslations: tc,
}: PeopleListClientProps) {
  const t = useTranslations('people.bulk');
  const tPeople = useTranslations('people');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Save current people list URL so the "back to people" link can return here
  useEffect(() => {
    const url = searchParams.toString() ? `${pathname}?${searchParams.toString()}` : pathname;
    sessionStorage.setItem('backLink:/people', url);
  }, [pathname, searchParams]);

  // Selection state
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectAllPages, setSelectAllPages] = useState(false);

  // Modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showRelationshipModal, setShowRelationshipModal] = useState(false);

  // Group state (for inline creation in modal)
  const [groups, setGroups] = useState<Group[]>(availableGroups);

  const pageIds = useMemo(() => people.map((p) => p.id), [people]);
  const allPageSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.has(id));
  const someSelected = selectedIds.size > 0 || selectAllPages;

  const effectiveCount = selectAllPages ? totalCount : selectedIds.size;

  const togglePerson = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setSelectAllPages(false);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const togglePage = useCallback(() => {
    setSelectedIds((prev) => {
      if (allPageSelected) {
        const next = new Set(prev);
        pageIds.forEach((id) => next.delete(id));
        setSelectAllPages(false);
        return next;
      } else {
        const next = new Set(prev);
        pageIds.forEach((id) => next.add(id));
        return next;
      }
    });
  }, [allPageSelected, pageIds]);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
    setSelectAllPages(false);
  }, []);

  const handleSelectAllPages = useCallback(() => {
    setSelectAllPages(true);
    setSelectedIds(new Set(pageIds));
  }, [pageIds]);

  const selectedNames = useMemo(() => {
    const fullName = (p: PersonRow) =>
      formatCanonicalName(p, nameOrder);
    if (selectAllPages) {
      return people.map(fullName);
    }
    return people
      .filter((p) => selectedIds.has(p.id))
      .map(fullName);
  }, [selectedIds, selectAllPages, people, nameOrder]);

  const handleSuccess = useCallback(() => {
    clearSelection();
    setShowDeleteModal(false);
    setShowGroupModal(false);
    setShowRelationshipModal(false);
    router.refresh();
  }, [clearSelection, router]);

  const handleDeleteSuccess = useCallback(() => {
    const count = effectiveCount;
    handleSuccess();
    toast.success(t('deleteSuccess', { count }));
  }, [effectiveCount, handleSuccess, t]);

  const handleGroupCreated = useCallback((group: Group) => {
    setGroups((prev) => [...prev, group]);
  }, []);

  const buildFilterParams = () => {
    const params = new URLSearchParams();
    if (groupFilter) params.set('group', groupFilter);
    if (relationshipFilter) params.set('relationship', relationshipFilter);
    if (cfFilter) params.set('cf', `${cfFilter.slug}:${cfFilter.value}`);
    return params;
  };

  const buildSortUrl = (col: string) => {
    const params = buildFilterParams();
    params.set('sortBy', col);
    params.set('order', sortBy === col && order === 'asc' ? 'desc' : 'asc');
    params.set('page', String(currentPage));
    return `/people?${params.toString()}`;
  };

  // Sort the combined column by whichever part the reader sees first, so the
  // list looks alphabetical in the order it is actually displayed.
  const fullNameSortKey = nameOrder === 'EASTERN' ? 'surname' : 'name';

  const buildPageUrl = (page: number) => {
    const params = buildFilterParams();
    params.set('page', page.toString());
    if (sortBy !== 'name') params.set('sortBy', sortBy);
    if (order !== 'asc') params.set('order', order);
    return `/people?${params.toString()}`;
  };

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams();
    if (sortBy !== 'name') params.set('sortBy', sortBy);
    if (order !== 'asc') params.set('order', order);
    // Preserve existing filters, updating the changed one
    const filters: Record<string, string> = {
      group: groupFilter,
      relationship: relationshipFilter,
      cf: cfFilter ? `${cfFilter.slug}:${cfFilter.value}` : '',
      [key]: value,
    };
    if (filters.group) params.set('group', filters.group);
    if (filters.relationship) params.set('relationship', filters.relationship);
    if (filters.cf) params.set('cf', filters.cf);
    params.set('page', '1');
    router.push(`/people?${params.toString()}`);
  };

  return (
    <>
      {/* Showing count and filters */}
      <div className="mb-4 flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2">
        <span className="text-sm text-muted">
          {tt.showing}
        </span>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <select
            value={groupFilter}
            onChange={(e) => handleFilterChange('group', e.target.value)}
            className="flex-1 sm:flex-initial min-w-0 px-3 py-1.5 text-base sm:text-sm border border-border rounded-lg bg-surface-elevated text-foreground focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="">{tPeople('allGroups')}</option>
            <option value="none">{tPeople('noGroup')}</option>
            {availableGroups.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
          <select
            value={relationshipFilter}
            onChange={(e) => handleFilterChange('relationship', e.target.value)}
            className="flex-1 sm:flex-initial min-w-0 px-3 py-1.5 text-base sm:text-sm border border-border rounded-lg bg-surface-elevated text-foreground focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="">{tPeople('allRelationships')}</option>
            <option value="none">{tPeople('noRelationship')}</option>
            {relationshipTypes.map((rt) => (
              <option key={rt.id} value={rt.id}>{rt.label}</option>
            ))}
          </select>
          <CustomFieldFilter
            templates={customFieldTemplates}
            current={cfFilter}
            onChange={(value) => handleFilterChange('cf', value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface shadow-sm rounded-lg overflow-hidden border border-border">
        <div className="overflow-x-auto max-w-full">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-surface-elevated">
              <tr>
                <th className="pl-4 pr-2 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={allPageSelected}
                    onChange={togglePage}
                    className="w-4 h-4 text-primary bg-surface-elevated border-border rounded focus:ring-primary"
                    title={t('selectAll')}
                    aria-label={t('selectAll')}
                  />
                </th>
                <th className="w-[32px] py-3 px-2" />
                {/* Narrow screens have no room for the separate name parts, so
                    they get a single combined column instead (see the Name,
                    Surname and Nickname headers below). */}
                <th className="md:hidden px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <Link href={buildSortUrl(fullNameSortKey)} className="flex items-center gap-1 hover:text-foreground py-2 -my-2 min-h-11 sm:min-h-0">
                    {tt.fullName}
                    {sortBy === fullNameSortKey && <span className="text-primary">{order === 'asc' ? '\u2191' : '\u2193'}</span>}
                  </Link>
                </th>
                <th className="hidden md:table-cell px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <Link href={buildSortUrl('name')} className="flex items-center gap-1 hover:text-foreground py-2 -my-2 min-h-11 sm:min-h-0">
                    {tc.name}
                    {sortBy === 'name' && <span className="text-primary">{order === 'asc' ? '\u2191' : '\u2193'}</span>}
                  </Link>
                </th>
                <th className="hidden md:table-cell px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <Link href={buildSortUrl('surname')} className="flex items-center gap-1 hover:text-foreground py-2 -my-2 min-h-11 sm:min-h-0">
                    {tt.surname}
                    {sortBy === 'surname' && <span className="text-primary">{order === 'asc' ? '\u2191' : '\u2193'}</span>}
                  </Link>
                </th>
                <th className="hidden lg:table-cell px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <Link href={buildSortUrl('nickname')} className="flex items-center gap-1 hover:text-foreground py-2 -my-2 min-h-11 sm:min-h-0">
                    {tt.nickname}
                    {sortBy === 'nickname' && <span className="text-primary">{order === 'asc' ? '\u2191' : '\u2193'}</span>}
                  </Link>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <Link href={buildSortUrl('relationship')} className="flex items-center gap-1 hover:text-foreground py-2 -my-2 min-h-11 sm:min-h-0">
                    {tt.relationshipToUser}
                    {sortBy === 'relationship' && <span className="text-primary">{order === 'asc' ? '\u2191' : '\u2193'}</span>}
                  </Link>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <Link href={buildSortUrl('group')} className="flex items-center gap-1 hover:text-foreground py-2 -my-2 min-h-11 sm:min-h-0">
                    {tt.groups}
                    {sortBy === 'group' && <span className="text-primary">{order === 'asc' ? '\u2191' : '\u2193'}</span>}
                  </Link>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                  <Link href={buildSortUrl('lastContact')} className="flex items-center gap-1 hover:text-foreground py-2 -my-2 min-h-11 sm:min-h-0">
                    {tt.lastContact}
                    {sortBy === 'lastContact' && <span className="text-primary">{order === 'asc' ? '\u2191' : '\u2193'}</span>}
                  </Link>
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-muted uppercase tracking-wider">
                  {tt.actions}
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface divide-y divide-border">
              {people.map((person) => {
                const isOrphan = !person.relationshipToUser &&
                                 person.relationshipsFrom.length === 0 &&
                                 person.relationshipsTo.length === 0;
                const isChecked = selectAllPages || selectedIds.has(person.id);
                const fullDisplayName = formatCanonicalName(person, nameOrder);
                // What the combined mobile column shows. Unlike fullDisplayName
                // (avatar initials, checkbox label) this also applies the user's
                // name display format, so SHORT collapses it to a first name.
                const combinedName = formatCanonicalName(person, nameOrder, nameDisplayFormat);

                return (
                  <tr key={person.id} className={`hover:bg-surface-elevated transition-colors ${isChecked ? 'bg-primary/5' : ''}`}>
                    <td className="pl-4 pr-2 py-4 w-10">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => togglePerson(person.id)}
                        className="w-4 h-4 text-primary bg-surface-elevated border-border rounded focus:ring-primary"
                        aria-label={fullDisplayName}
                      />
                    </td>
                    <td className="w-[32px] py-4 px-2">
                      <PersonAvatar
                        personId={person.id}
                        name={fullDisplayName}
                        photo={person.photo}
                        size={32}
                      />
                    </td>
                    <td className="md:hidden px-6 py-4 whitespace-nowrap">
                      <NameCell
                        href={`/people/${person.id}`}
                        label={combinedName}
                        isOrphan={isOrphan}
                        orphanWarning={tt.orphanWarning}
                        displayNameOverride={person.displayNameOverride}
                        isSelf={person.id === selfPersonId}
                        youLabel={tt.you}
                      />
                    </td>
                    <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap">
                      <NameCell
                        href={`/people/${person.id}`}
                        label={person.name}
                        isOrphan={isOrphan}
                        orphanWarning={tt.orphanWarning}
                        displayNameOverride={person.displayNameOverride}
                        isSelf={person.id === selfPersonId}
                        youLabel={tt.you}
                      />
                    </td>
                    <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {person.surname || '\u2014'}
                    </td>
                    <td className="hidden lg:table-cell px-6 py-4 whitespace-nowrap text-sm text-muted">
                      {person.nickname ? `'${person.nickname}'` : '\u2014'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {person.relationshipToUser ? (
                        <span
                          className="inline-flex items-center px-2 py-1 rounded text-xs font-medium"
                          style={{
                            backgroundColor: person.relationshipToUser.color ? `${person.relationshipToUser.color}20` : 'var(--badge-bg)',
                            color: person.relationshipToUser.color || 'var(--badge-text)',
                          }}
                        >
                          {person.relationshipToUser.label}
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium text-muted bg-surface-elevated">
                          {tt.indirect}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1">
                        {person.groups.map((pg) => (
                          <span
                            key={pg.groupId}
                            className="inline-flex items-center px-2 py-1 rounded text-xs font-medium"
                            style={{
                              backgroundColor: pg.group.color ? `${pg.group.color}20` : 'var(--badge-bg)',
                              color: pg.group.color || 'var(--badge-text)',
                            }}
                          >
                            {pg.group.name}
                          </span>
                        ))}
                        {person.groups.length === 0 && <span className="text-sm text-muted">{'\u2014'}</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted">
                      {person.lastContact ? formatDate(parseCalendarDate(person.lastContact), dateFormat) : '\u2014'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex justify-end gap-3">
                        <Link href={`/people/${person.id}/edit`} className="text-primary hover:text-primary-dark transition-colors" title={tc.edit}>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Link>
                        <Link href={`/people/${person.id}`} className="text-muted hover:text-foreground transition-colors" title={tc.view}>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-surface px-4 py-3 border-t border-border sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 flex justify-between sm:hidden">
                {currentPage > 1 ? (
                  <Link href={buildPageUrl(currentPage - 1)} className="relative inline-flex items-center px-4 py-2 border border-border text-sm font-medium rounded-md text-foreground bg-surface-elevated hover:bg-surface-elevated/80 transition-colors">
                    {tc.previous}
                  </Link>
                ) : (
                  <span className="relative inline-flex items-center px-4 py-2 border border-border text-sm font-medium rounded-md text-muted bg-surface cursor-not-allowed">
                    {tc.previous}
                  </span>
                )}
                {currentPage < totalPages ? (
                  <Link href={buildPageUrl(currentPage + 1)} className="ml-3 relative inline-flex items-center px-4 py-2 border border-border text-sm font-medium rounded-md text-foreground bg-surface-elevated hover:bg-surface-elevated/80 transition-colors">
                    {tc.next}
                  </Link>
                ) : (
                  <span className="ml-3 relative inline-flex items-center px-4 py-2 border border-border text-sm font-medium rounded-md text-muted bg-surface cursor-not-allowed">
                    {tc.next}
                  </span>
                )}
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-foreground">
                    {tt.page} <span className="font-medium">{currentPage}</span> {tt.of}{' '}
                    <span className="font-medium">{totalPages}</span>
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                    {currentPage > 1 ? (
                      <Link href={buildPageUrl(currentPage - 1)} className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-border bg-surface-elevated text-sm font-medium text-foreground hover:bg-surface-elevated/80 transition-colors">
                        <span className="sr-only">{tc.previous}</span>{'\u2190'}
                      </Link>
                    ) : (
                      <span className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-border bg-surface text-sm font-medium text-muted cursor-not-allowed">
                        <span className="sr-only">{tc.previous}</span>{'\u2190'}
                      </span>
                    )}
                    {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 7) {
                        pageNum = i + 1;
                      } else if (currentPage <= 4) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 3) {
                        pageNum = totalPages - 6 + i;
                      } else {
                        pageNum = currentPage - 3 + i;
                      }
                      return pageNum === currentPage ? (
                        <span key={pageNum} className="relative inline-flex items-center px-4 py-2 border border-primary bg-primary/10 text-sm font-medium text-primary">
                          {pageNum}
                        </span>
                      ) : (
                        <Link key={pageNum} href={buildPageUrl(pageNum)} className="relative inline-flex items-center px-4 py-2 border border-border bg-surface-elevated text-sm font-medium text-foreground hover:bg-surface-elevated/80 transition-colors">
                          {pageNum}
                        </Link>
                      );
                    })}
                    {currentPage < totalPages ? (
                      <Link href={buildPageUrl(currentPage + 1)} className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-border bg-surface-elevated text-sm font-medium text-foreground hover:bg-surface-elevated/80 transition-colors">
                        <span className="sr-only">{tc.next}</span>{'\u2192'}
                      </Link>
                    ) : (
                      <span className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-border bg-surface text-sm font-medium text-muted cursor-not-allowed">
                        <span className="sr-only">{tc.next}</span>{'\u2192'}
                      </span>
                    )}
                  </nav>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating action bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300 ${
          someSelected ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <div className="bg-surface shadow-lg border border-border rounded-lg px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-foreground">
                {selectAllPages
                  ? t('allSelected', { count: totalCount })
                  : t('selected', { count: selectedIds.size })}
              </span>
              {allPageSelected && !selectAllPages && totalCount > people.length && (
                <>
                  <span className="text-muted">·</span>
                  <button
                    onClick={handleSelectAllPages}
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    {t('selectAllPages', { count: totalCount })}
                  </button>
                </>
              )}
              <button
                onClick={clearSelection}
                className="text-muted hover:text-foreground transition-colors"
                title={t('clearSelection')}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowGroupModal(true)}
                className="px-3 py-1.5 text-sm font-medium text-foreground bg-surface-elevated border border-border rounded-lg hover:bg-surface-elevated/80 transition-colors"
              >
                {t('addToGroups')}
              </button>
              <button
                onClick={() => setShowRelationshipModal(true)}
                className="px-3 py-1.5 text-sm font-medium text-foreground bg-surface-elevated border border-border rounded-lg hover:bg-surface-elevated/80 transition-colors"
              >
                {t('setRelationship')}
              </button>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
              >
                {t('delete')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <BulkDeleteModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        selectedIds={Array.from(selectedIds)}
        selectAll={selectAllPages}
        selectedNames={selectedNames}
        totalCount={totalCount}
        onSuccess={handleDeleteSuccess}
      />

      <BulkGroupAssignModal
        isOpen={showGroupModal}
        onClose={() => setShowGroupModal(false)}
        selectedIds={Array.from(selectedIds)}
        selectAll={selectAllPages}
        totalCount={totalCount}
        availableGroups={groups}
        onSuccess={handleSuccess}
        onGroupCreated={handleGroupCreated}
      />

      <BulkRelationshipModal
        isOpen={showRelationshipModal}
        onClose={() => setShowRelationshipModal(false)}
        selectedIds={Array.from(selectedIds)}
        selectAll={selectAllPages}
        totalCount={totalCount}
        relationshipTypes={relationshipTypes}
        onSuccess={handleSuccess}
      />
    </>
  );
}
