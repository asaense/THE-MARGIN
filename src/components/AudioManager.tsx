import {useEffect, useState} from 'react';
import {useLocation} from 'react-router-dom';
import {resolveMoodForPath} from '@/src/data/audioTracks';
import {useMargin} from '@/src/context/MarginContext';
import {ambientAudio, clampMusicVolume} from '@/src/utils/ambientAudio';

const GUEST_AUDIO_PREFS_KEY = 'connext_guest_audio_prefs_v1';

export interface GuestAudioPrefs {
  musicEnabled: boolean;
  musicVolume: number;
  soundEnabled: boolean;
}

export function readGuestAudioPrefs(): GuestAudioPrefs {
  try {
    const raw = window.localStorage.getItem(GUEST_AUDIO_PREFS_KEY);
    if (!raw) return {musicEnabled: true, musicVolume: 0.25, soundEnabled: true};
    const parsed = JSON.parse(raw) as Partial<GuestAudioPrefs>;
    return {
      musicEnabled: parsed.musicEnabled !== false,
      musicVolume:
        typeof parsed.musicVolume === 'number' ? clampMusicVolume(parsed.musicVolume) : 0.25,
      soundEnabled: parsed.soundEnabled !== false,
    };
  } catch {
    return {musicEnabled: true, musicVolume: 0.25, soundEnabled: true};
  }
}

export function writeGuestAudioPrefs(updates: Partial<GuestAudioPrefs>) {
  const current = readGuestAudioPrefs();
  const next: GuestAudioPrefs = {
    musicEnabled:
      typeof updates.musicEnabled === 'boolean' ? updates.musicEnabled : current.musicEnabled,
    musicVolume:
      typeof updates.musicVolume === 'number'
        ? clampMusicVolume(updates.musicVolume)
        : current.musicVolume,
    soundEnabled:
      typeof updates.soundEnabled === 'boolean' ? updates.soundEnabled : current.soundEnabled,
  };
  try {
    window.localStorage.setItem(GUEST_AUDIO_PREFS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage restriction silently
  }
  window.dispatchEvent(new CustomEvent('connext-guest-audio-change', {detail: next}));
}

export function AudioManager() {
  const location = useLocation();
  const {isAuthenticated, profile} = useMargin();
  const [guestPrefs, setGuestPrefs] = useState<GuestAudioPrefs>(() => readGuestAudioPrefs());

  useEffect(() => {
    const handleGuestChange = () => {
      setGuestPrefs(readGuestAudioPrefs());
    };
    window.addEventListener('connext-guest-audio-change', handleGuestChange);
    return () => {
      window.removeEventListener('connext-guest-audio-change', handleGuestChange);
    };
  }, []);

  useEffect(() => {
    const handleFirstInteraction = () => {
      ambientAudio.unlockFromGesture();
    };
    window.addEventListener('pointerdown', handleFirstInteraction, {passive: true});
    window.addEventListener('keydown', handleFirstInteraction, {passive: true});
    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const mood = resolveMoodForPath(location.pathname);
  const musicEnabled = isAuthenticated && profile ? profile.preferences.musicEnabled : guestPrefs.musicEnabled;
  const musicVolume = isAuthenticated && profile ? profile.preferences.musicVolume : guestPrefs.musicVolume;

  useEffect(() => {
    ambientAudio.updateConfig({
      mood,
      enabled: musicEnabled,
      volume: musicVolume,
    });
  }, [mood, musicEnabled, musicVolume]);

  return null;
}
