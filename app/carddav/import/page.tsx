import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getTranslations } from 'next-intl/server';
import { getAlreadyMappedPersonUids } from '@/lib/carddav/mapped-uids';
import ImportContactsList from '@/components/ImportContactsList';
import Navigation from '@/components/Navigation';

export default async function ImportPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string }>;
}) {
  const session = await auth();
  const t = await getTranslations('settings.carddav.import');
  const params = await searchParams;

  if (!session?.user) {
    redirect('/login');
  }

  // Get user for navigation
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      email: true,
      name: true,
      nickname: true,
      photo: true,
    },
  });

  const isFileImport = params.source === 'file';

  if (!isFileImport) {
    // CardDAV import: verify user has a connection
    const connection = await prisma.cardDavConnection.findUnique({
      where: { userId: session.user.id },
    });

    if (!connection) {
      redirect('/settings/carddav');
    }
  }

  // Get pending imports scoped to this user
  const allPendingImports = await prisma.cardDavPendingImport.findMany({
    where: isFileImport
      ? {
          // File imports: owned by user, no connection
          uploadedByUserId: session.user.id,
          connectionId: null,
        }
      : {
          // CardDAV imports: scoped via connection
          connection: { userId: session.user.id },
        },
    orderBy: {
      displayName: 'asc',
    },
  });

  // Filter out pending imports whose person is already mapped (under any UID).
  // These are stale entries from before the discovery-level fix; new ones won't
  // be created but old ones may still exist until cleaned up.
  let pendingImports = allPendingImports;
  if (!isFileImport && allPendingImports.length > 0) {
    const alreadyMappedPersonUids = await getAlreadyMappedPersonUids(session.user.id);
    pendingImports = allPendingImports.filter(
      (p) => !alreadyMappedPersonUids.has(p.uid)
    );
  }

  // PostgreSQL default ordering is case-sensitive and doesn't handle accented
  // characters well. Re-sort with locale-aware comparison so "álvaro" sorts
  // near "A" and lowercase names aren't pushed to the end.
  pendingImports.sort((a, b) =>
    a.displayName.localeCompare(b.displayName, undefined, { sensitivity: 'base' })
  );

  // Ignored contacts stay in the table (so discovery skips them) but are
  // listed separately, collapsed, so the user can change their mind.
  const ignoredImports = pendingImports.filter((p) => p.ignoredAt !== null);
  pendingImports = pendingImports.filter((p) => p.ignoredAt === null);

  // If file import with no pending imports, redirect back
  if (isFileImport && pendingImports.length === 0) {
    redirect('/settings/account');
  }

  // Detect which pending imports already exist as active persons (by UID).
  // This lets the UI show an "Already in Nametag" badge and offer an update option.
  const pendingUids = pendingImports.map((p) => p.uid).filter(Boolean);
  const existingPersonsByUid = pendingUids.length > 0
    ? await prisma.person.findMany({
        where: {
          uid: { in: pendingUids },
          userId: session.user.id,
          deletedAt: null,
        },
        select: { uid: true },
      })
    : [];
  const existingUids = existingPersonsByUid.map((p) => p.uid!).filter(Boolean);

  // Get user's groups and relationship types for assignment
  const [groups, relationshipTypes] = await Promise.all([
    prisma.group.findMany({
      where: { userId: session.user.id, deletedAt: null },
      orderBy: { name: 'asc' },
    }),
    prisma.relationshipType.findMany({
      where: { userId: session.user.id, deletedAt: null },
      orderBy: { label: 'asc' },
      select: { id: true, label: true, color: true },
    }),
  ]);

  return (
    <>
      <Navigation
        userEmail={user?.email}
        userName={user?.name}
        userNickname={user?.nickname}
        userPhoto={user?.photo}
        currentPath="/carddav/import"
      />

      <div className="container mx-auto px-4 py-8">
        <div className="bg-surface shadow rounded-lg p-6">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            {isFileImport ? t('titleFile') : t('title')}
          </h1>

          {pendingImports.length === 0 && ignoredImports.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📥</div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                {isFileImport ? t('noPendingFile') : t('noPending')}
              </h2>
              <p className="text-muted">
                {t('noPendingDescription')}
              </p>
            </div>
          ) : (
            <>
              <p className="text-muted mb-6">
                {pendingImports.length === 0
                  ? t('noPending')
                  : existingUids.length > 0
                  ? t('descriptionWithDuplicates', {
                      count: pendingImports.length,
                      duplicates: existingUids.length,
                    })
                  : t('description', { count: pendingImports.length })}
              </p>

              <ImportContactsList
                pendingImports={pendingImports}
                groups={groups}
                relationshipTypes={relationshipTypes}
                isFileImport={isFileImport}
                existingUids={existingUids}
                ignoredImports={ignoredImports}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
}
