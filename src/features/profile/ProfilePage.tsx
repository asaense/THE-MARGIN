import {useState, type FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {Award, BookOpen, Check, Compass, Crown, Feather, ScrollText, Shield, Sparkles} from 'lucide-react';
import {TopBar} from '@/src/components/TopBar';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {ScholarAvatar} from '@/src/components/ScholarAvatar';
import {useMargin} from '@/src/context/MarginContext';
import {SCHOLAR_AVATARS} from '@/src/data/avatars';
import {ACHIEVEMENTS_CATALOG} from '@/src/data/achievements';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {LEARNING_UNITS} from '@/src/data/units';
import {TRIALS_CATALOG} from '@/src/data/trials';
import {useTranslation} from '@/src/i18n/useTranslation';
import {getLocalizedAchievement, getLocalizedAvatar} from '@/src/i18n/contentSelectors';
import type {AchievementDefinition} from '@/src/types/margin';

function renderAchievementIcon(iconName: AchievementDefinition['iconName'], unlocked: boolean) {
  const cls = unlocked ? 'text-[#7A5B21]' : 'text-[#4A5568]';
  switch (iconName) {
    case 'compass':
      return <Compass size={18} className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={18} className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen size={18} className={cls} aria-hidden="true" />;
    case 'award':
      return <Award size={18} className={cls} aria-hidden="true" />;
    case 'shield':
      return <Shield size={18} className={cls} aria-hidden="true" />;
    case 'crown':
      return <Crown size={18} className={cls} aria-hidden="true" />;
    case 'feather':
      return <Feather size={18} className={cls} aria-hidden="true" />;
    case 'scroll':
      return <ScrollText size={18} className={cls} aria-hidden="true" />;
  }
}

export function ProfilePage() {
  const {
    profile,
    bookProgress,
    collections,
    journalEntries,
    achievements,
    updateProfile,
  } = useMargin();
  const {t, language} = useTranslation();

  const [displayName, setDisplayName] = useState(profile?.displayName ?? '');
  const [avatarId, setAvatarId] = useState(profile?.avatarId ?? 'scholar_01');
  const [savedNotice, setSavedNotice] = useState(false);

  if (!profile) return null;

  const completedUnits = bookProgress['foundations']?.completedModuleIds.length ?? 0;
  const discoveredConnectors = Object.values(collections).filter(
    (c) => c.itemType === 'connector'
  ).length;
  const passedTrials = bookProgress['writers-challenge']?.completedModuleIds.length ?? 0;
  const activeNotes = journalEntries.filter((e) => !e.isArchived).length;
  const unlockedCount = Object.keys(achievements).length;

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({displayName, avatarId});
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <TopBar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 pb-8 md:py-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#C7A96B]/20 pb-5">
          <div className="flex items-center gap-4 min-w-0">
            <ScholarAvatar
              avatarId={profile.avatarId}
              photoURL={profile.photoURL}
              displayName={profile.displayName}
              size="lg"
            />
            <div className="min-w-0">
              <Link to="/archive" className="text-xs text-[#E4C88B] hover:underline">
                &larr; {t('common.backToArchive')}
              </Link>
              <h1 className="archive-display-title font-display font-semibold text-[#F5EFE4] mt-1 truncate">
                {profile.displayName}
              </h1>
              <p className="text-xs text-[#B8C2D4] font-mono-tabular break-all">
                {profile.email} · {profile.knowledgeShards} {t('common.knowledgeShards')}
              </p>
            </div>
          </div>

          <Link
            to="/settings"
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-md border border-[#C7A96B]/40 text-xs font-medium text-[#E4C88B] hover:bg-[#192742] shrink-0"
          >
            {t('profile.settingsBtn')}
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#C7A96B]/30 bg-[#192742]/75 p-4">
            <p className="text-xs text-[#B8C2D4]">{t('profile.unitsCompleted')}</p>
            <p className="font-mono-tabular text-2xl font-semibold text-[#E4C88B] mt-1">
              {completedUnits} / {LEARNING_UNITS.length}
            </p>
          </div>
          <div className="rounded-xl border border-[#C7A96B]/30 bg-[#192742]/75 p-4">
            <p className="text-xs text-[#B8C2D4]">{t('profile.connectorsUnlocked')}</p>
            <p className="font-mono-tabular text-2xl font-semibold text-[#E4C88B] mt-1">
              {discoveredConnectors} / {CONNECTORS_CATALOG.length}
            </p>
          </div>
          <div className="rounded-xl border border-[#C7A96B]/30 bg-[#192742]/75 p-4">
            <p className="text-xs text-[#B8C2D4]">{t('profile.trialsCleared')}</p>
            <p className="font-mono-tabular text-2xl font-semibold text-[#E4C88B] mt-1">
              {passedTrials} / {TRIALS_CATALOG.length}
            </p>
          </div>
          <div className="rounded-xl border border-[#C7A96B]/30 bg-[#192742]/75 p-4">
            <p className="text-xs text-[#B8C2D4]">{t('profile.journalNotes')}</p>
            <p className="font-mono-tabular text-2xl font-semibold text-[#E4C88B] mt-1">
              {activeNotes}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSave}
            className="lg:col-span-5 parchment-surface rounded-xl border border-[#C7A96B] p-6 space-y-4 h-fit"
          >
            <h2 className="font-display text-2xl font-semibold text-[#182235]">
              {t('profile.editIdentity')}
            </h2>

            {savedNotice && (
              <div role="status" className="rounded-md border border-[#2E4F3A]/40 bg-[#2E4F3A]/10 px-3 py-2 text-xs font-medium text-[#2E4F3A] flex items-center gap-1.5">
                <Check size={14} aria-hidden="true" />
                <span>{t('profile.updatedNotice')}</span>
              </div>
            )}

            <div>
              <label htmlFor="profile-name" className="block text-xs font-semibold text-[#182235] mb-1">
                {t('profile.displayName')}
              </label>
              <input
                id="profile-name"
                type="text"
                required
                minLength={2}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-[#C7A96B]/60 bg-white text-sm text-[#182235]"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#182235] mb-2">
                {t('profile.scholarCrest')}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {SCHOLAR_AVATARS.map((rawAv) => {
                  const av = getLocalizedAvatar(language, rawAv);
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setAvatarId(av.id)}
                      title={av.title}
                      className={`flex items-center gap-2 min-h-[44px] p-2 rounded-md border text-left cursor-pointer ${
                        avatarId === av.id
                          ? 'border-[#111C30] bg-[#E8DEC9]'
                          : 'border-[#C7A96B]/40 bg-white/75'
                      }`}
                    >
                      <ScholarAvatar avatarId={av.id} size="sm" />
                      <div className="min-w-0">
                        <span className="block text-xs font-medium text-[#182235] leading-tight truncate">
                          {av.name}
                        </span>
                        <span className="block text-[10px] text-[#4A5568] leading-tight truncate">
                          {av.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="min-h-[44px] px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-xs font-semibold hover:bg-[#192742] cursor-pointer"
            >
              {t('profile.saveProfile')}
            </button>
          </form>

          <section className="lg:col-span-7 parchment-surface rounded-xl border border-[#C7A96B] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('profile.archiveAchievements')}
              </h2>
              <span className="text-xs font-mono-tabular text-[#7A5B21]">
                {t('profile.unlockedRatio', {
                  done: unlockedCount,
                  total: ACHIEVEMENTS_CATALOG.length,
                })}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ACHIEVEMENTS_CATALOG.map((rawAch) => {
                const ach = getLocalizedAchievement(language, rawAch);
                const record = achievements[ach.id];
                const unlocked = Boolean(record);
                return (
                  <div
                    key={ach.id}
                    className={`rounded-lg border p-4 space-y-1.5 ${
                      unlocked
                        ? 'border-[#7A5B21] bg-white shadow-sm'
                        : 'border-[#C7A96B]/35 bg-[#E8DEC9]/45 opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {renderAchievementIcon(ach.iconName, unlocked)}
                        <h3 className="font-display text-lg font-semibold text-[#182235]">
                          {ach.title}
                        </h3>
                      </div>
                      <span
                        className={`text-[11px] font-mono-tabular ${
                          unlocked ? 'text-[#2E4F3A] font-semibold' : 'text-[#4A5568]'
                        }`}
                      >
                        {unlocked ? t('common.unlocked') : t('common.locked')}
                      </span>
                    </div>
                    <p className="text-xs text-[#182235] leading-relaxed">{ach.description}</p>
                    <p className="text-[11px] font-mono-tabular text-[#4A5568]">
                      {ach.criteriaLabel}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <ArchiveFooter />
    </div>
  );
}
