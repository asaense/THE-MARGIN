import {useEffect, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {Music, Volume2, VolumeX} from 'lucide-react';
import {AUDIO_TRACKS} from '@/src/data/audioTracks';
import {useMargin} from '@/src/context/MarginContext';
import {
  readGuestAudioPrefs,
  writeGuestAudioPrefs,
  type GuestAudioPrefs,
} from '@/src/components/AudioManager';
import {getLocalizedAudioTrack} from '@/src/i18n/contentSelectors';
import {useTranslation} from '@/src/i18n/useTranslation';
import {ambientAudio, type AudioStatusSnapshot} from '@/src/utils/ambientAudio';
import {playArchiveSound} from '@/src/utils/sound';

export function AudioControlPopover() {
  const {isAuthenticated, profile, updatePreferences} = useMargin();
  const {language, t} = useTranslation();
  const [open, setOpen] = useState(false);
  const [snap, setSnap] = useState<AudioStatusSnapshot>(() => ambientAudio.getSnapshot());
  const [guestPrefs, setGuestPrefs] = useState<GuestAudioPrefs>(() => readGuestAudioPrefs());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = ambientAudio.subscribe(setSnap);
    const onGuest = () => setGuestPrefs(readGuestAudioPrefs());
    window.addEventListener('connext-guest-audio-change', onGuest);
    return () => {
      unsub();
      window.removeEventListener('connext-guest-audio-change', onGuest);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const musicEnabled =
    isAuthenticated && profile ? profile.preferences.musicEnabled : guestPrefs.musicEnabled;
  const musicVolume =
    isAuthenticated && profile ? profile.preferences.musicVolume : guestPrefs.musicVolume;
  const soundEnabled =
    isAuthenticated && profile ? profile.preferences.soundEnabled : guestPrefs.soundEnabled;

  const currentTrack = getLocalizedAudioTrack(language, AUDIO_TRACKS[snap.mood]);
  const volumePct = Math.round(musicVolume * 100);

  const toggleMusic = () => {
    ambientAudio.unlockFromGesture();
    const next = !musicEnabled;
    if (isAuthenticated && profile) {
      updatePreferences({musicEnabled: next});
    } else {
      writeGuestAudioPrefs({musicEnabled: next});
    }
  };

  const toggleSound = () => {
    ambientAudio.unlockFromGesture();
    const next = !soundEnabled;
    if (isAuthenticated && profile) {
      updatePreferences({soundEnabled: next});
    } else {
      writeGuestAudioPrefs({soundEnabled: next});
    }
    if (next) {
      playArchiveSound('hint', true);
    }
  };

  const handleVolumeChange = (pct: number) => {
    ambientAudio.unlockFromGesture();
    const nextVol = Math.min(1, Math.max(0, Math.round(pct) / 100));
    if (isAuthenticated && profile) {
      updatePreferences({musicVolume: nextVol});
    } else {
      writeGuestAudioPrefs({musicVolume: nextVol});
    }
  };

  let statusDescription = t('audio.builtInSource');
  if (!musicEnabled) {
    statusDescription = t('audio.mutedSource');
  } else if (!snap.unlocked) {
    statusDescription = t('audio.tapToStartSource');
  } else if (snap.sourceMode === 'external_file') {
    statusDescription = t('audio.licensedSource');
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          ambientAudio.unlockFromGesture();
          setOpen((prev) => !prev);
        }}
        aria-label={t('audio.controlsAria')}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 rounded-md border transition-colors cursor-pointer ${
          musicEnabled
            ? 'border-[#C7A96B]/45 bg-[#192742] text-[#E4C88B] hover:border-[#C7A96B]'
            : 'border-[#C7A96B]/25 bg-[#111C30] text-[#B8C2D4] hover:text-[#F5EFE4]'
        }`}
      >
        {musicEnabled ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
        <span className="hidden xl:inline ml-1.5 text-xs font-medium">
          {musicEnabled ? t('audio.audioLabel') : t('audio.mutedLabel')}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t('audio.dialogAria')}
          className="absolute right-0 mt-2 w-72 sm:w-80 rounded-xl border border-[#C7A96B]/50 bg-[#192742] text-[#F5EFE4] shadow-2xl p-4 space-y-4 z-50"
        >
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#C7A96B]/20">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-[#E4C88B] flex items-center gap-1.5">
                <Music size={12} aria-hidden="true" />
                <span>{currentTrack.wingLabel}</span>
              </p>
              <p className="font-display text-lg font-semibold text-[#F5EFE4] truncate mt-0.5">
                {currentTrack.title}
              </p>
              <p className="text-xs text-[#B8C2D4]">{currentTrack.instrumentation}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-[#F5EFE4]">{t('audio.ambientMusic')}</p>
                <p className="text-[11px] text-[#B8C2D4]">{statusDescription}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={musicEnabled}
                onClick={toggleMusic}
                className={`min-h-[44px] px-3.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                  musicEnabled
                    ? 'border-[#8FB39A] bg-[#2E4F3A]/60 text-[#F5EFE4]'
                    : 'border-[#C7A96B]/30 bg-[#111C30] text-[#B8C2D4]'
                }`}
              >
                {musicEnabled ? t('common.on') : t('common.off')}
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="topbar-music-volume" className="text-[#F5EFE4] font-medium">
                  {t('audio.musicVolume')}
                </label>
                <span className="font-mono-tabular text-[#E4C88B]">{volumePct}%</span>
              </div>
              <input
                id="topbar-music-volume"
                type="range"
                min={0}
                max={100}
                step={5}
                value={volumePct}
                disabled={!musicEnabled}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="w-full h-2 rounded-lg accent-[#C7A96B] cursor-pointer disabled:opacity-45"
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <div>
                <p className="text-sm font-medium text-[#F5EFE4]">{t('audio.soundEffects')}</p>
                <p className="text-[11px] text-[#B8C2D4]">{t('audio.soundEffectsDesc')}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={soundEnabled}
                onClick={toggleSound}
                className={`min-h-[44px] px-3.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                  soundEnabled
                    ? 'border-[#8FB39A] bg-[#2E4F3A]/60 text-[#F5EFE4]'
                    : 'border-[#C7A96B]/30 bg-[#111C30] text-[#B8C2D4]'
                }`}
              >
                {soundEnabled ? t('common.on') : t('common.off')}
              </button>
            </div>
          </div>

          {isAuthenticated && (
            <div className="pt-2 border-t border-[#C7A96B]/20 flex justify-end">
              <Link
                to="/settings"
                onClick={() => setOpen(false)}
                className="text-xs font-medium text-[#E4C88B] hover:underline py-1"
              >
                {t('audio.fullSettingsLink')}
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
