import type {AppLanguage} from '@/src/types/margin';

export const GUEST_LANGUAGE_STORAGE_KEY = 'connext_language_v1';

export function normalizeLanguage(value: unknown): AppLanguage {
  return value === 'id' ? 'id' : 'en';
}

export function readStoredGuestLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'en';
  try {
    return normalizeLanguage(window.localStorage.getItem(GUEST_LANGUAGE_STORAGE_KEY));
  } catch {
    return 'en';
  }
}

export function writeStoredGuestLanguage(language: AppLanguage): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language;
  }
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GUEST_LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Ignore storage quota errors silently
  }
}
