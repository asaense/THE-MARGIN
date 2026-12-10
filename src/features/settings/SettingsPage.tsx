import {useEffect, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {AlertTriangle, Cloud, Globe, LogOut, Music, Shield, Trash2, Volume2} from 'lucide-react';
import {TopBar} from '@/src/components/TopBar';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {LanguageSwitcher} from '@/src/components/LanguageSwitcher';
import {useMargin} from '@/src/context/MarginContext';
import {ORDERED_AUDIO_TRACKS, type AudioMoodId} from '@/src/data/audioTracks';
import {ambientAudio, type AudioStatusSnapshot} from '@/src/utils/ambientAudio';
import {playArchiveSound} from '@/src/utils/sound';
import {useTranslation} from '@/src/i18n/useTranslation';
import {getLocalizedAudioTrack} from '@/src/i18n/contentSelectors';

export function SettingsPage() {
  const navigate = useNavigate();
  const {
    profile,
    authMode,
    cloudLoading,
    syncStatus,
    pendingSyncCount,
    retryCloudSync,
    updatePreferences,
    signInWithGoogle,
    signOut,
    deleteAccount,
  } = useMargin();
  const {t, language} = useTranslation();

  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [audioSnap, setAudioSnap] = useState<AudioStatusSnapshot>(() => ambientAudio.getSnapshot());
  const [slotStatus, setSlotStatus] = useState<Partial<Record<AudioMoodId, boolean>>>({});

  useEffect(() => {
    const unsub = ambientAudio.subscribe(setAudioSnap);
    void ambientAudio.probeAllSlots().then(setSlotStatus);
    return unsub;
  }, []);

  if (!profile) return null;

  const volumePercent = Math.round(profile.preferences.musicVolume * 100);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const handleDeleteConfirm = async () => {
    setActionError(null);
    setDeleting(true);
    try {
      await deleteAccount();
      navigate('/');
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : t('settings.deleteErrorFallback')
      );
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <TopBar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 pt-6 pb-8 md:py-8 space-y-6">
        <div className="border-b border-[#C7A96B]/20 pb-4">
          <Link to="/archive" className="text-xs text-[#E4C88B] hover:underline">
            &larr; {t('common.backToArchive')}
          </Link>
          <h1 className="archive-display-title font-display font-semibold text-[#F5EFE4] mt-2">
            {t('settings.title')}
          </h1>
        </div>

        {/* Interface Language */}
        <section className="parchment-surface rounded-xl border border-[#C7A96B] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#182235]">
            <Globe size={18} className="text-[#7A5B21]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold">
              {t('settings.languageSectionTitle')}
            </h2>
          </div>

          <div className="rounded-lg border border-[#C7A96B]/40 bg-white/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#182235]">{t('settings.languageTitle')}</p>
              <p className="text-xs text-[#4A5568] leading-relaxed">{t('settings.languageDesc')}</p>
            </div>
            <LanguageSwitcher variant="parchment" size="standard" />
          </div>
        </section>

        {/* Ambient Music & Sound Design */}
        <section className="parchment-surface rounded-xl border border-[#C7A96B] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#182235]">
            <Music size={18} className="text-[#7A5B21]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold">
              {t('settings.audioSectionTitle')}
            </h2>
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between gap-4 rounded-lg border border-[#C7A96B]/40 bg-white/80 p-4 min-h-[64px] cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#182235]">
                  {t('settings.ambientMusicTitle')}
                </p>
                <p className="text-xs text-[#4A5568]">{t('settings.ambientMusicDesc')}</p>
              </div>
              <input
                type="checkbox"
                checked={profile.preferences.musicEnabled}
                onChange={(e) => {
                  ambientAudio.unlockFromGesture();
                  updatePreferences({musicEnabled: e.target.checked});
                }}
                className="w-5 h-5 accent-[#111C30] shrink-0"
              />
            </label>

            <div className="rounded-lg border border-[#C7A96B]/40 bg-white/80 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="settings-music-volume"
                  className="text-sm font-semibold text-[#182235] inline-flex items-center gap-2"
                >
                  <Volume2 size={15} className="text-[#7A5B21]" aria-hidden="true" />
                  <span>{t('settings.ambientVolume')}</span>
                </label>
                <span className="font-mono-tabular text-xs font-semibold text-[#7A5B21]">
                  {volumePercent}%
                </span>
              </div>
              <input
                id="settings-music-volume"
                type="range"
                min={0}
                max={100}
                step={5}
                value={volumePercent}
                disabled={!profile.preferences.musicEnabled}
                onChange={(e) => {
                  ambientAudio.unlockFromGesture();
                  updatePreferences({musicVolume: Number(e.target.value) / 100});
                }}
                className="w-full h-2.5 rounded-lg accent-[#111C30] cursor-pointer disabled:opacity-45"
              />
              <p className="text-xs text-[#4A5568]">
                {t('settings.activeWingSource')}{' '}
                <strong className="text-[#182235]">
                  {audioSnap.sourceMode === 'external_file'
                    ? t('settings.sourceCustomMp3')
                    : audioSnap.sourceMode === 'muted'
                      ? t('settings.sourceMuted')
                      : t('settings.sourceProcedural')}
                </strong>
                . {t('settings.volumeDefaultNote')}
              </p>
            </div>

            <label className="flex items-center justify-between gap-4 rounded-lg border border-[#C7A96B]/40 bg-white/80 p-4 min-h-[64px] cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#182235]">{t('settings.sfxTitle')}</p>
                <p className="text-xs text-[#4A5568]">{t('settings.sfxDesc')}</p>
              </div>
              <input
                type="checkbox"
                checked={profile.preferences.soundEnabled}
                onChange={(e) => {
                  ambientAudio.unlockFromGesture();
                  const next = e.target.checked;
                  updatePreferences({soundEnabled: next});
                  if (next) playArchiveSound('hint', true);
                }}
                className="w-5 h-5 accent-[#111C30] shrink-0"
              />
            </label>
          </div>

          <div className="rounded-lg border border-[#C7A96B]/35 bg-[#E8DEC9]/65 p-4 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7A5B21]">
              {t('settings.wingAtmospheres')}
            </p>
            <div className="divide-y divide-[#C7A96B]/25 text-xs">
              {ORDERED_AUDIO_TRACKS.map((rawTrack) => {
                const track = getLocalizedAudioTrack(language, rawTrack);
                const isCurrent = audioSnap.mood === track.id;
                const hasCustomFile = Boolean(slotStatus[track.id]);
                return (
                  <div
                    key={track.id}
                    className="py-2 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-semibold text-[#182235]">
                        {track.wingLabel}
                        {isCurrent ? ` ${t('settings.currentWingTag')}` : ''}
                      </p>
                      <p className="text-[#4A5568]">
                        {track.title} · {track.instrumentation}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-[#7A5B21]">
                      {hasCustomFile ? t('settings.customMp3Ready') : t('settings.proceduralSynth')}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-[#4A5568]">
              {t('settings.customAudioHintBefore')}
              <code className="font-mono-tabular">public/audio/</code>
              {t('settings.customAudioHintMiddle')}
              <code className="font-mono-tabular">public/audio/README.md</code>
              {t('settings.customAudioHintAfter')}
            </p>
          </div>
        </section>

        <section className="parchment-surface rounded-xl border border-[#C7A96B] p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#182235]">
            {t('settings.readingSectionTitle')}
          </h2>

          <div className="space-y-3">
            <label className="flex items-center justify-between gap-4 rounded-lg border border-[#C7A96B]/40 bg-white/80 p-4 min-h-[64px] cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#182235]">
                  {t('settings.reducedMotionTitle')}
                </p>
                <p className="text-xs text-[#4A5568]">{t('settings.reducedMotionDesc')}</p>
              </div>
              <input
                type="checkbox"
                checked={profile.preferences.reducedMotion}
                onChange={(e) => updatePreferences({reducedMotion: e.target.checked})}
                className="w-5 h-5 accent-[#111C30] shrink-0"
              />
            </label>

            <label className="flex items-center justify-between gap-4 rounded-lg border border-[#C7A96B]/40 bg-white/80 p-4 min-h-[64px] cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#182235]">
                  {t('settings.highContrastTitle')}
                </p>
                <p className="text-xs text-[#4A5568]">{t('settings.highContrastDesc')}</p>
              </div>
              <input
                type="checkbox"
                checked={profile.preferences.highContrastText}
                onChange={(e) => updatePreferences({highContrastText: e.target.checked})}
                className="w-5 h-5 accent-[#111C30] shrink-0"
              />
            </label>
          </div>
        </section>

        <section className="rounded-xl border border-[#C7A96B]/30 bg-[#192742]/75 p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#E4C88B]">
            <Cloud size={18} aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#F5EFE4]">
              {t('settings.syncSectionTitle')}
            </h2>
          </div>

          {authMode === 'firebase' ? (
            <div className="space-y-3">
              <p className="text-sm text-[#8FB39A] leading-relaxed">
                {t('settings.cloudActiveDesc', {email: profile.email})}
              </p>
              {(syncStatus === 'error' || pendingSyncCount > 0) && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#F28B82]/50 bg-[#111C30] p-3 text-xs">
                  <span className="text-[#F28B82]">
                    {t('settings.waitingToSync', {count: pendingSyncCount})}
                  </span>
                  <button
                    type="button"
                    onClick={() => void retryCloudSync()}
                    className="min-h-[40px] px-3 py-1.5 rounded bg-[#C7A96B] text-[#111C30] font-semibold hover:bg-[#E4C88B] cursor-pointer"
                  >
                    {t('settings.retrySyncNow')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-[#B8C2D4] leading-relaxed">
                {t('settings.localProfileDesc')}
              </p>
              <button
                type="button"
                disabled={cloudLoading}
                onClick={async () => {
                  const res = await signInWithGoogle();
                  if (!res.ok && res.error) setActionError(res.error);
                }}
                className="min-h-[44px] px-4 py-2 rounded-md bg-[#C7A96B] text-[#111C30] text-xs font-semibold hover:bg-[#E4C88B] cursor-pointer"
              >
                {cloudLoading ? t('settings.connecting') : t('settings.connectGoogleSync')}
              </button>
            </div>
          )}
        </section>

        <section className="parchment-surface rounded-xl border border-[#C7A96B] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#182235]">
            <Shield size={18} className="text-[#7A5B21]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold">
              {t('settings.accountActionsTitle')}
            </h2>
          </div>

          {actionError && (
            <div role="alert" className="rounded-md border border-[#A62B21]/40 bg-[#A62B21]/10 px-3.5 py-2.5 text-xs text-[#A62B21]">
              {actionError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md border border-[#111C30]/40 text-sm font-semibold text-[#182235] hover:bg-[#E8DEC9] cursor-pointer"
            >
              <LogOut size={15} aria-hidden="true" />
              <span>{t('settings.signOutBtn')}</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmDeleteOpen(true)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md border border-[#A62B21]/50 text-sm font-semibold text-[#A62B21] hover:bg-[#A62B21]/10 cursor-pointer"
            >
              <Trash2 size={15} aria-hidden="true" />
              <span>{t('settings.deleteAccountBtn')}</span>
            </button>
          </div>

          {confirmDeleteOpen && (
            <div
              role="alertdialog"
              aria-labelledby="delete-account-heading"
              className="rounded-lg border border-[#A62B21] bg-white p-4 space-y-3"
            >
              <div className="flex items-start gap-2.5 text-[#A62B21]">
                <AlertTriangle size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 id="delete-account-heading" className="text-sm font-semibold">
                    {t('settings.deleteConfirmTitle')}
                  </h3>
                  <p className="text-xs text-[#4A5568] mt-1">
                    {t('settings.deleteConfirmDesc')}
                    {authMode === 'firebase' ? t('settings.deleteGoogleExtra') : ''}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setConfirmDeleteOpen(false)}
                  className="min-h-[44px] px-4 py-1.5 rounded-md border border-[#C7A96B]/50 text-xs font-medium text-[#182235] cursor-pointer"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDeleteConfirm}
                  className="min-h-[44px] px-4 py-1.5 rounded-md bg-[#A62B21] text-white text-xs font-semibold hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  {deleting ? t('settings.deletingBtn') : t('settings.confirmDeleteBtn')}
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <ArchiveFooter />
    </div>
  );
}
