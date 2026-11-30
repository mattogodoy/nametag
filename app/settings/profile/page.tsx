import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import ProfileForm from '@/components/ProfileForm';
import SelfPersonSettings from '@/components/SelfPersonSettings';
import { getTranslations } from 'next-intl/server';
import { prisma } from '@/lib/prisma';
import { resolveSelfPersonId, personNameSelect } from '@/lib/services/self-person';

export default async function ProfileSettingsPage() {
  const session = await auth();
  const t = await getTranslations('settings.profile');

  if (!session?.user) {
    redirect('/login');
  }

  const selfPersonId = await resolveSelfPersonId(session.user.id);
  const people = await prisma.person.findMany({
    where: { userId: session.user.id, deletedAt: null },
    select: personNameSelect,
    orderBy: { name: 'asc' },
  });
  const selfPerson = people.find((person) => person.id === selfPersonId) ?? null;

  return (
    <>
      <div className="bg-surface shadow rounded-lg p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">
          {t('title')}
        </h2>
        <p className="text-muted mb-6">
          {t('pageDescription')}
        </p>
        <ProfileForm
          userId={session.user.id}
          currentName={session.user.name || ''}
          currentSurname={session.user.surname || ''}
          currentNickname={session.user.nickname || ''}
          currentEmail={session.user.email || ''}
          currentPhoto={session.user.photo || null}
        />
      </div>
      <SelfPersonSettings
        people={people}
        selfPerson={selfPerson}
        defaultName={session.user.name || ''}
        defaultSurname={session.user.surname || ''}
      />
    </>
  );
}
