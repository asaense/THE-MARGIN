import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut, type User} from 'firebase/auth';
import {ACHIEVEMENTS_CATALOG} from '@/src/data/achievements';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {LEARNING_UNITS} from '@/src/data/units';
import {
  auth,
  firebaseAppConfig,
  googleProvider,
  popupRedirectResolver,
  runWithSinglePopup,
} from '@/src/lib/firebase/client';
import {
  bootstrapAndLoadUserArchive,
  createAchievementCloud,
  createJournalEntryCloud,
  deleteCollectionItemCloud,
  deleteUserAccountCloud,
  saveChallengeAttemptCloud,
  toggleArchiveJournalEntryCloud,
  updateJournalEntryCloud,
  updateKnowledgeShardsCloud,
  updateProfileFieldsCloud,
  upsertBookProgressCloud,
  upsertCollectionItemCloud,
  upsertLessonProgressCloud,
  type CloudArchiveState,
} from '@/src/lib/firebase/repository';
import {
  computeMasteryStatus,
  evaluateUnlockedAchievements,
  gradeStandardTrial,
} from '@/src/utils/assessment';
import {playArchiveSound} from '@/src/utils/sound';
import type {
  AppLanguage,
  BookId,
  BookProgressDoc,
  ChallengeAttemptDoc,
  CollectionItemDoc,
  JournalEntryDoc,
  LessonProgressDoc,
  TrialDefinition,
  UserAchievementDoc,
  UserPreferences,
  UserProfileDoc,
} from '@/src/types/margin';
import {
  normalizeLanguage,
  readStoredGuestLanguage,
  writeStoredGuestLanguage,
} from '@/src/i18n/languageStorage';
import {getLocalizedAchievement} from '@/src/i18n/contentSelectors';
import {translateUi} from '@/src/i18n/useTranslation';

export interface MarginAccountRecord {
  uid: string;
  passwordHash: string;
  profile: UserProfileDoc;
  bookProgress: Record<string, BookProgressDoc>;
  lessonProgress: Record<string, LessonProgressDoc>;
  challengeAttempts: ChallengeAttemptDoc[];
  journalEntries: JournalEntryDoc[];
  collections: Record<string, CollectionItemDoc>;
  achievements: Record<string, UserAchievementDoc>;
}

interface LocalVault {
  activeUid: string | null;
  accounts: Record<string, MarginAccountRecord>;
}

const VAULT_KEY = 'connext_margin_stage1_vault_v1';

function simpleHash(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `h_${(h >>> 0).toString(16)}`;
}

function nowIso(): string {
  return new Date().toISOString();
}

function createInitialAccount(params: {
  uid: string;
  displayName: string;
  email: string;
  password: string;
  avatarId?: string;
}): MarginAccountRecord {
  const ts = nowIso();
  return {
    uid: params.uid,
    passwordHash: simpleHash(params.password),
    profile: {
      displayName: params.displayName.trim(),
      email: params.email.trim().toLowerCase(),
      avatarId: params.avatarId || 'scholar_01',
      photoURL: null,
      onboardingCompleted: false,
      onboardingSkipped: false,
      knowledgeShards: 0,
      preferences: {
        reducedMotion: false,
        soundEnabled: true,
        musicEnabled: true,
        musicVolume: 0.25,
        highContrastText: false,
        language: readStoredGuestLanguage(),
      },
      schemaVersion: 1,
      createdAt: ts,
      updatedAt: ts,
    },
    bookProgress: {
      foundations: {
        bookId: 'foundations',
        completedModuleIds: [],
        lastModuleId: 'unit-01',
        status: 'not_started',
        updatedAt: ts,
      },
      connection: {
        bookId: 'connection',
        completedModuleIds: [],
        lastModuleId: null,
        status: 'not_started',
        updatedAt: ts,
      },
      'writers-challenge': {
        bookId: 'writers-challenge',
        completedModuleIds: [],
        lastModuleId: 'trial-01',
        status: 'not_started',
        updatedAt: ts,
      },
      'scholars-journal': {
        bookId: 'scholars-journal',
        completedModuleIds: [],
        lastModuleId: null,
        status: 'not_started',
        updatedAt: ts,
      },
    },
    lessonProgress: {},
    challengeAttempts: [],
    journalEntries: [],
    collections: {},
    achievements: {},
  };
}

function readVault(): LocalVault {
  try {
    const raw = window.localStorage.getItem(VAULT_KEY);
    if (!raw) return {activeUid: null, accounts: {}};
    const parsed = JSON.parse(raw) as LocalVault;
    if (!parsed || typeof parsed !== 'object' || !parsed.accounts) {
      return {activeUid: null, accounts: {}};
    }
    const normalizedAccounts: Record<string, MarginAccountRecord> = {};
    for (const [key, acc] of Object.entries(parsed.accounts)) {
      const prefs = (acc.profile?.preferences ?? {}) as Partial<UserPreferences>;
      normalizedAccounts[key] = {
        ...acc,
        profile: {
          ...acc.profile,
          preferences: {
            reducedMotion: Boolean(prefs.reducedMotion),
            soundEnabled: prefs.soundEnabled !== false,
            musicEnabled: prefs.musicEnabled !== false,
            musicVolume:
              typeof prefs.musicVolume === 'number' && Number.isFinite(prefs.musicVolume)
                ? Math.min(1, Math.max(0, Math.round(prefs.musicVolume * 100) / 100))
                : 0.25,
            highContrastText: Boolean(prefs.highContrastText),
            language: normalizeLanguage(prefs.language),
          },
        },
      };
    }
    return {activeUid: parsed.activeUid ?? null, accounts: normalizedAccounts};
  } catch {
    return {activeUid: null, accounts: {}};
  }
}

function writeVault(vault: LocalVault) {
  try {
    window.localStorage.setItem(VAULT_KEY, JSON.stringify(vault));
  } catch {
    // Ignore storage quota errors silently
  }
}

export interface MarginToast {
  id: string;
  title: string;
  detail: string;
}

interface MarginContextValue {
  uid: string | null;
  profile: UserProfileDoc | null;
  isAuthenticated: boolean;
  authReady: boolean;
  authMode: 'firebase' | 'local' | null;
  cloudLoading: boolean;
  cloudError: string | null;
  syncStatus: 'idle' | 'syncing' | 'error';
  pendingSyncCount: number;
  retryCloudSync: () => Promise<void>;
  clearCloudError: () => void;
  bookProgress: Record<string, BookProgressDoc>;
  lessonProgress: Record<string, LessonProgressDoc>;
  challengeAttempts: ChallengeAttemptDoc[];
  journalEntries: JournalEntryDoc[];
  collections: Record<string, CollectionItemDoc>;
  achievements: Record<string, UserAchievementDoc>;
  selectedBookModal: BookId | null;
  openBookModal: (bookId: BookId) => void;
  closeBookModal: () => void;
  toast: MarginToast | null;
  dismissToast: () => void;
  signInWithGoogle: () => Promise<{ok: boolean; isNewOnboarding?: boolean; error?: string}>;
  signUp: (params: {
    displayName: string;
    email: string;
    password: string;
    avatarId?: string;
  }) => {ok: boolean; error?: string};
  signIn: (email: string, password: string) => {ok: boolean; error?: string};
  signOut: () => Promise<void>;
  resetLocalPassword: (email: string, newPassword: string) => {ok: boolean; error?: string};
  updateProfile: (updates: {displayName?: string; avatarId?: string}) => void;
  updatePreferences: (updates: Partial<UserPreferences>) => void;
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
  completeOnboarding: (skipped?: boolean) => void;
  deleteAccount: () => Promise<void>;
  toggleBookmark: (targetType: 'book' | 'lesson' | 'connector', targetId: string) => void;
  isBookmarked: (targetType: 'book' | 'lesson' | 'connector', targetId: string) => boolean;
  discoverConnector: (connectorId: string, awardShards?: number) => boolean;
  touchLessonAccess: (lessonId: string, step: number) => void;
  completeLearningUnit: (params: {
    unitId: string;
    score: number;
    connectorIds: string[];
  }) => {shardsEarned: number; newlyDiscoveredIds: string[]; newlyUnlockedAchievements: string[]};
  saveTrialDraft: (params: {
    trial: TrialDefinition;
    answers: Record<string, string | string[]>;
    responseText: string | null;
  }) => ChallengeAttemptDoc | null;
  submitTrialAttempt: (params: {
    trial: TrialDefinition;
    answers: Record<string, string | string[]>;
    responseText: string | null;
  }) => {
    attempt: ChallengeAttemptDoc;
    passed: boolean;
    shardsEarned: number;
    newlyUnlockedAchievements: string[];
  } | null;
  createJournalEntry: (params: {
    title: string;
    content: string;
    linkedConnectorIds: string[];
  }) => JournalEntryDoc | null;
  updateJournalEntry: (
    entryId: string,
    updates: {title: string; content: string; linkedConnectorIds: string[]}
  ) => void;
  toggleArchiveJournalEntry: (entryId: string) => void;
}

const MarginContext = createContext<MarginContextValue | null>(null);

export function MarginProvider({children}: {children: ReactNode}) {
  const [vault, setVault] = useState<LocalVault>(() => readVault());
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [cloudState, setCloudState] = useState<CloudArchiveState | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [cloudLoading, setCloudLoading] = useState(false);
  const [cloudError, setCloudError] = useState<string | null>(null);

  const [selectedBookModal, setSelectedBookModal] = useState<BookId | null>(null);
  const [toast, setToast] = useState<MarginToast | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'error'>('idle');
  const [pendingSyncCount, setPendingSyncCount] = useState(0);
  const [guestLanguage, setGuestLanguage] = useState<AppLanguage>(() => readStoredGuestLanguage());

  const cloudStateRef = useRef<CloudArchiveState | null>(null);
  cloudStateRef.current = cloudState;
  const activeWritesRef = useRef(0);
  const failedTasksRef = useRef<Map<string, () => Promise<unknown>>>(new Map());
  const taskQueuesRef = useRef<Map<string, Promise<void>>>(new Map());

  const languageRef = useRef<AppLanguage>(guestLanguage);
  languageRef.current = activeDataLanguagePlaceholder();

  function activeDataLanguagePlaceholder(): AppLanguage {
    const activeLoc = vault.activeUid ? vault.accounts[vault.activeUid] ?? null : null;
    if (firebaseUser && cloudState) return cloudState.profile.preferences.language;
    if (activeLoc) return activeLoc.profile.preferences.language;
    return guestLanguage;
  }

  const formatCloudError = (err: unknown): string => {
    const lang = languageRef.current;
    const code = (err as {code?: string})?.code;
    if (code === 'auth/popup-blocked') {
      return translateUi(lang, 'auth.errPopupBlocked');
    }
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return translateUi(lang, 'auth.errPopupClosed');
    }
    const raw = err instanceof Error ? err.message : String(err);
    if (raw.includes('Pending promise was never set') || raw.includes('INTERNAL ASSERTION FAILED')) {
      return translateUi(lang, 'auth.errPopupTimeout');
    }
    if (raw.includes('Quota exceeded')) {
      return `Firestore daily free-tier quota exceeded (resets midnight Pacific). Upgrade link: https://console.firebase.google.com/project/${firebaseAppConfig.projectId}/firestore/databases/${firebaseAppConfig.firestoreDatabaseId}/data?openUpgradeDialog=true`;
    }
    return raw;
  };

  useEffect(() => {
    let active = true;
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!active) return;
      setFirebaseUser(user);
      if (!user) {
        setCloudState(null);
        setCloudError(null);
        setAuthReady(true);
        return;
      }
      setCloudLoading(true);
      setCloudError(null);
      try {
        const loaded = await bootstrapAndLoadUserArchive(user);
        if (!active || auth.currentUser?.uid !== user.uid) return;
        setCloudState(loaded);
      } catch (err) {
        if (!active) return;
        setCloudError(formatCloudError(err));
      } finally {
        if (active) {
          setCloudLoading(false);
          setAuthReady(true);
        }
      }
    });
    return () => {
      active = false;
      unsub();
    };
  }, []);

  useEffect(() => {
    writeVault(vault);
  }, [vault]);

  const localAccount = vault.activeUid ? vault.accounts[vault.activeUid] ?? null : null;
  const authMode: 'firebase' | 'local' | null =
    firebaseUser && cloudState ? 'firebase' : localAccount ? 'local' : null;

  const activeData =
    authMode === 'firebase' && cloudState
      ? {
          uid: firebaseUser!.uid,
          profile: cloudState.profile,
          bookProgress: cloudState.bookProgress,
          lessonProgress: cloudState.lessonProgress,
          challengeAttempts: cloudState.challengeAttempts,
          journalEntries: cloudState.journalEntries,
          collections: cloudState.collections,
          achievements: cloudState.achievements,
        }
      : authMode === 'local' && localAccount
        ? {
            uid: localAccount.uid,
            profile: localAccount.profile,
            bookProgress: localAccount.bookProgress,
            lessonProgress: localAccount.lessonProgress,
            challengeAttempts: localAccount.challengeAttempts,
            journalEntries: localAccount.journalEntries,
            collections: localAccount.collections,
            achievements: localAccount.achievements,
          }
        : null;

  const language: AppLanguage = activeData?.profile.preferences.language ?? guestLanguage;

  useEffect(() => {
    const prefs = activeData?.profile.preferences;
    const root = document.documentElement;
    if (prefs?.reducedMotion) {
      root.setAttribute('data-reduced-motion', 'true');
    } else {
      root.removeAttribute('data-reduced-motion');
    }
    if (prefs?.highContrastText) {
      root.setAttribute('data-high-contrast', 'true');
    } else {
      root.removeAttribute('data-high-contrast');
    }
  }, [activeData?.profile.preferences]);

  useEffect(() => {
    writeStoredGuestLanguage(language);
  }, [language]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const soundEnabled = activeData?.profile.preferences.soundEnabled ?? true;

  const enqueueCloudTask = (taskKey: string, executor: () => Promise<unknown>) => {
    activeWritesRef.current += 1;
    setSyncStatus('syncing');
    const prevQueue = taskQueuesRef.current.get(taskKey) ?? Promise.resolve();
    const nextQueue = prevQueue
      .catch(() => undefined)
      .then(() => executor())
      .then(() => {
        failedTasksRef.current.delete(taskKey);
        setPendingSyncCount(failedTasksRef.current.size);
      })
      .catch((err) => {
        failedTasksRef.current.set(taskKey, executor);
        setPendingSyncCount(failedTasksRef.current.size);
        setCloudError(formatCloudError(err));
      })
      .finally(() => {
        if (taskQueuesRef.current.get(taskKey) === nextQueue) {
          taskQueuesRef.current.delete(taskKey);
        }
        activeWritesRef.current = Math.max(0, activeWritesRef.current - 1);
        if (activeWritesRef.current === 0) {
          setSyncStatus(failedTasksRef.current.size > 0 ? 'error' : 'idle');
        }
      });
    taskQueuesRef.current.set(taskKey, nextQueue);
  };

  const retryCloudSync = async () => {
    if (failedTasksRef.current.size === 0) {
      setCloudError(null);
      setSyncStatus('idle');
      return;
    }
    setSyncStatus('syncing');
    setCloudError(null);
    const entries = Array.from(failedTasksRef.current.entries());
    for (const [key, exec] of entries) {
      try {
        await exec();
        failedTasksRef.current.delete(key);
      } catch (err) {
        setCloudError(formatCloudError(err));
      }
    }
    setPendingSyncCount(failedTasksRef.current.size);
    setSyncStatus(failedTasksRef.current.size > 0 ? 'error' : 'idle');
  };

  const clearCloudError = () => {
    setCloudError(null);
  };

  const evaluateAndRecordAchievements = (stateSlice: {
    lessonProgress: Record<string, LessonProgressDoc>;
    bookProgress: Record<string, BookProgressDoc>;
    collections: Record<string, CollectionItemDoc>;
    journalEntries: JournalEntryDoc[];
    achievements: Record<string, UserAchievementDoc>;
    soundEnabled: boolean;
  }): {nextAchievements: Record<string, UserAchievementDoc>; unlockedIds: string[]; addedDocs: UserAchievementDoc[]} => {
    const unlocked = evaluateUnlockedAchievements({
      lessonProgress: stateSlice.lessonProgress,
      bookProgress: stateSlice.bookProgress,
      collections: stateSlice.collections,
      journalEntries: stateSlice.journalEntries,
      existingAchievements: stateSlice.achievements,
    });
    if (unlocked.length === 0) {
      return {nextAchievements: stateSlice.achievements, unlockedIds: [], addedDocs: []};
    }
    const ts = nowIso();
    const nextAchievements = {...stateSlice.achievements};
    const addedDocs: UserAchievementDoc[] = [];
    unlocked.forEach((u) => {
      const docItem: UserAchievementDoc = {
        achievementId: u.achievementId,
        unlockedAt: ts,
        progressSnapshot: u.progressSnapshot,
      };
      nextAchievements[u.achievementId] = docItem;
      addedDocs.push(docItem);
    });
    const firstDef = ACHIEVEMENTS_CATALOG.find((a) => a.id === unlocked[0].achievementId);
    if (firstDef) {
      const lang = languageRef.current;
      const localizedDef = getLocalizedAchievement(lang, firstDef);
      setToast({
        id: `${firstDef.id}_${Date.now()}`,
        title: translateUi(lang, 'app.achievementUnlocked', {title: localizedDef.title}),
        detail: localizedDef.description,
      });
      playArchiveSound('unlock', stateSlice.soundEnabled);
    }
    return {
      nextAchievements,
      unlockedIds: unlocked.map((u) => u.achievementId),
      addedDocs,
    };
  };

  const signInWithGoogle: MarginContextValue['signInWithGoogle'] = async () => {
    setCloudLoading(true);
    setCloudError(null);
    try {
      const cred = await runWithSinglePopup(() =>
        signInWithPopup(auth, googleProvider, popupRedirectResolver)
      );
      const loaded = await bootstrapAndLoadUserArchive(cred.user);
      setFirebaseUser(cred.user);
      setCloudState(loaded);
      playArchiveSound('open', loaded.profile.preferences.soundEnabled);
      return {
        ok: true,
        isNewOnboarding:
          !loaded.profile.onboardingCompleted && !loaded.profile.onboardingSkipped,
      };
    } catch (err) {
      // Recover gracefully if Firebase Auth signed in the user right as the popup timed out or threw an internal state assertion.
      if (auth.currentUser && !auth.currentUser.isAnonymous) {
        try {
          const loaded = await bootstrapAndLoadUserArchive(auth.currentUser);
          setFirebaseUser(auth.currentUser);
          setCloudState(loaded);
          playArchiveSound('open', loaded.profile.preferences.soundEnabled);
          return {
            ok: true,
            isNewOnboarding:
              !loaded.profile.onboardingCompleted && !loaded.profile.onboardingSkipped,
          };
        } catch (bootstrapErr) {
          const msg = formatCloudError(bootstrapErr);
          setCloudError(msg);
          return {ok: false, error: msg};
        }
      }
      const msg = formatCloudError(err);
      setCloudError(msg);
      return {ok: false, error: msg};
    } finally {
      setCloudLoading(false);
    }
  };

  const signUp: MarginContextValue['signUp'] = ({displayName, email, password, avatarId}) => {
    const lang = languageRef.current;
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = displayName.trim();
    if (cleanName.length < 2) {
      return {ok: false, error: translateUi(lang, 'auth.errNameShort')};
    }
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      return {ok: false, error: translateUi(lang, 'auth.errEmailInvalid')};
    }
    if (password.length < 6) {
      return {ok: false, error: translateUi(lang, 'auth.errPasswordShort')};
    }
    const duplicate = Object.values(vault.accounts).find(
      (a) => a.profile.email === cleanEmail
    );
    if (duplicate) {
      return {ok: false, error: translateUi(lang, 'auth.errDuplicateEmail')};
    }

    const uid = `scholar_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const record = createInitialAccount({
      uid,
      displayName: cleanName,
      email: cleanEmail,
      password,
      avatarId,
    });
    setVault((prev) => ({
      activeUid: uid,
      accounts: {
        ...prev.accounts,
        [uid]: record,
      },
    }));
    playArchiveSound('open', true);
    return {ok: true};
  };

  const signIn: MarginContextValue['signIn'] = (email, password) => {
    const lang = languageRef.current;
    const cleanEmail = email.trim().toLowerCase();
    const found = Object.values(vault.accounts).find((a) => a.profile.email === cleanEmail);
    if (!found) {
      return {ok: false, error: translateUi(lang, 'auth.errNoAccount')};
    }
    if (found.passwordHash !== simpleHash(password)) {
      return {ok: false, error: translateUi(lang, 'auth.errWrongPassword')};
    }
    setVault((prev) => ({
      ...prev,
      activeUid: found.uid,
    }));
    playArchiveSound('open', found.profile.preferences.soundEnabled);
    return {ok: true};
  };

  const signOut = async () => {
    setSelectedBookModal(null);
    if (firebaseUser) {
      await firebaseSignOut(auth);
      setCloudState(null);
    }
    setVault((prev) => ({
      ...prev,
      activeUid: null,
    }));
  };

  const resetLocalPassword: MarginContextValue['resetLocalPassword'] = (email, newPassword) => {
    const lang = languageRef.current;
    const cleanEmail = email.trim().toLowerCase();
    if (newPassword.length < 6) {
      return {ok: false, error: translateUi(lang, 'auth.errNewPasswordShort')};
    }
    const found = Object.values(vault.accounts).find((a) => a.profile.email === cleanEmail);
    if (!found) {
      return {ok: false, error: translateUi(lang, 'auth.errNoLocalEmail')};
    }
    setVault((prev) => ({
      ...prev,
      accounts: {
        ...prev.accounts,
        [found.uid]: {
          ...found,
          passwordHash: simpleHash(newPassword),
          profile: {
            ...found.profile,
            updatedAt: nowIso(),
          },
        },
      },
    }));
    return {ok: true};
  };

  const updateLocalAccount = (updater: (acc: MarginAccountRecord) => MarginAccountRecord) => {
    setVault((prev) => {
      if (!prev.activeUid || !prev.accounts[prev.activeUid]) return prev;
      const updated = updater(prev.accounts[prev.activeUid]);
      return {
        ...prev,
        accounts: {
          ...prev.accounts,
          [prev.activeUid]: updated,
        },
      };
    });
  };

  const updateProfile: MarginContextValue['updateProfile'] = (updates) => {
    if (authMode === 'firebase' && firebaseUser && cloudState) {
      const nextName =
        updates.displayName !== undefined
          ? updates.displayName.trim() || cloudState.profile.displayName
          : cloudState.profile.displayName;
      const nextAvatar = updates.avatarId ?? cloudState.profile.avatarId;
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              profile: {
                ...prev.profile,
                displayName: nextName,
                avatarId: nextAvatar,
                updatedAt: nowIso(),
              },
            }
          : prev
      );
      enqueueCloudTask('profile:identity', () =>
        updateProfileFieldsCloud(firebaseUser.uid, {
          displayName: nextName,
          avatarId: nextAvatar,
        })
      );
      return;
    }

    updateLocalAccount((acc) => ({
      ...acc,
      profile: {
        ...acc.profile,
        displayName:
          updates.displayName !== undefined
            ? updates.displayName.trim() || acc.profile.displayName
            : acc.profile.displayName,
        avatarId: updates.avatarId ?? acc.profile.avatarId,
        updatedAt: nowIso(),
      },
    }));
  };

  const updatePreferences: MarginContextValue['updatePreferences'] = (updates) => {
    const normalizedUpdates: Partial<UserPreferences> = {...updates};
    if (typeof updates.musicVolume === 'number' && Number.isFinite(updates.musicVolume)) {
      normalizedUpdates.musicVolume = Math.min(
        1,
        Math.max(0, Math.round(updates.musicVolume * 100) / 100)
      );
    }
    if (updates.language !== undefined) {
      const nextLang = normalizeLanguage(updates.language);
      normalizedUpdates.language = nextLang;
      setGuestLanguage(nextLang);
      writeStoredGuestLanguage(nextLang);
    }

    if (authMode === 'firebase' && firebaseUser && cloudState) {
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              profile: {
                ...prev.profile,
                preferences: {...prev.profile.preferences, ...normalizedUpdates},
                updatedAt: nowIso(),
              },
            }
          : prev
      );
      enqueueCloudTask('profile:preferences', () =>
        updateProfileFieldsCloud(firebaseUser.uid, normalizedUpdates)
      );
      return;
    }

    updateLocalAccount((acc) => ({
      ...acc,
      profile: {
        ...acc.profile,
        preferences: {...acc.profile.preferences, ...normalizedUpdates},
        updatedAt: nowIso(),
      },
    }));
  };

  const setLanguage: MarginContextValue['setLanguage'] = (nextLang) => {
    const cleanLang = normalizeLanguage(nextLang);
    setGuestLanguage(cleanLang);
    writeStoredGuestLanguage(cleanLang);
    if (activeData) {
      updatePreferences({language: cleanLang});
    }
  };

  const completeOnboarding: MarginContextValue['completeOnboarding'] = (skipped = false) => {
    if (authMode === 'firebase' && firebaseUser && cloudState) {
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              profile: {
                ...prev.profile,
                onboardingCompleted: !skipped,
                onboardingSkipped: skipped,
                updatedAt: nowIso(),
              },
            }
          : prev
      );
      enqueueCloudTask('profile:onboarding', () =>
        updateProfileFieldsCloud(firebaseUser.uid, {
          onboardingCompleted: !skipped,
          onboardingSkipped: skipped,
        })
      );
      return;
    }

    updateLocalAccount((acc) => ({
      ...acc,
      profile: {
        ...acc.profile,
        onboardingCompleted: !skipped,
        onboardingSkipped: skipped,
        updatedAt: nowIso(),
      },
    }));
  };

  const deleteAccount: MarginContextValue['deleteAccount'] = async () => {
    setSelectedBookModal(null);
    if (authMode === 'firebase' && firebaseUser) {
      await deleteUserAccountCloud(firebaseUser);
      failedTasksRef.current.clear();
      setPendingSyncCount(0);
      setSyncStatus('idle');
      setCloudError(null);
      setCloudState(null);
      return;
    }
    setVault((prev) => {
      if (!prev.activeUid) return prev;
      const nextAccounts = {...prev.accounts};
      delete nextAccounts[prev.activeUid];
      return {activeUid: null, accounts: nextAccounts};
    });
  };

  const isBookmarked: MarginContextValue['isBookmarked'] = (targetType, targetId) => {
    if (!activeData) return false;
    return Boolean(activeData.collections[`bm_${targetType}_${targetId}`]);
  };

  const toggleBookmark: MarginContextValue['toggleBookmark'] = (targetType, targetId) => {
    const key = `bm_${targetType}_${targetId}`;
    if (authMode === 'firebase' && firebaseUser && cloudState) {
      const existingItem = cloudState.collections[key];
      const nextCollections = {...cloudState.collections};
      if (existingItem) {
        delete nextCollections[key];
        setCloudState((prev) => (prev ? {...prev, collections: nextCollections} : prev));
        enqueueCloudTask(`col:${key}`, () => deleteCollectionItemCloud(firebaseUser.uid, key));
      } else {
        const ts = nowIso();
        const item: CollectionItemDoc = {
          itemId: key,
          itemType: 'bookmark',
          targetType,
          targetId,
          discoveredAt: ts,
          updatedAt: ts,
        };
        nextCollections[key] = item;
        setCloudState((prev) => (prev ? {...prev, collections: nextCollections} : prev));
        enqueueCloudTask(`col:${key}`, () => upsertCollectionItemCloud(firebaseUser.uid, item, true));
      }
      return;
    }

    updateLocalAccount((acc) => {
      const nextCollections = {...acc.collections};
      if (nextCollections[key]) {
        delete nextCollections[key];
      } else {
        const ts = nowIso();
        nextCollections[key] = {
          itemId: key,
          itemType: 'bookmark',
          targetType,
          targetId,
          discoveredAt: ts,
          updatedAt: ts,
        };
      }
      return {...acc, collections: nextCollections};
    });
  };

  const discoverConnector: MarginContextValue['discoverConnector'] = (
    connectorId,
    awardShards = 5
  ) => {
    if (!activeData) return false;
    const valid = CONNECTORS_CATALOG.some((c) => c.id === connectorId);
    if (!valid) return false;
    const key = `conn_${connectorId}`;
    const alreadyDiscovered = Boolean(activeData.collections[key]);
    if (alreadyDiscovered) return false;

    const ts = nowIso();
    const newItem: CollectionItemDoc = {
      itemId: key,
      itemType: 'connector',
      targetType: 'connector',
      targetId: connectorId,
      masteryStatus: 'practised',
      discoveredAt: ts,
      updatedAt: ts,
    };

    const existingBook = activeData.bookProgress['connection'];
    const nextBook: BookProgressDoc = {
      bookId: 'connection',
      completedModuleIds: Array.from(
        new Set([...(existingBook?.completedModuleIds ?? []), connectorId])
      ),
      lastModuleId: connectorId,
      status: 'in_progress',
      updatedAt: ts,
    };
    const nextShards = activeData.profile.knowledgeShards + awardShards;
    const nextCollections = {...activeData.collections, [key]: newItem};
    const nextBookProgress = {...activeData.bookProgress, connection: nextBook};

    const achRes = evaluateAndRecordAchievements({
      lessonProgress: activeData.lessonProgress,
      bookProgress: nextBookProgress,
      collections: nextCollections,
      journalEntries: activeData.journalEntries,
      achievements: activeData.achievements,
      soundEnabled,
    });

    if (authMode === 'firebase' && firebaseUser) {
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              profile: {...prev.profile, knowledgeShards: nextShards, updatedAt: ts},
              collections: nextCollections,
              bookProgress: nextBookProgress,
              achievements: achRes.nextAchievements,
            }
          : prev
      );
      enqueueCloudTask(`col:${newItem.itemId}`, () =>
        upsertCollectionItemCloud(firebaseUser.uid, newItem, true)
      );
      enqueueCloudTask('book:connection', () =>
        upsertBookProgressCloud(firebaseUser.uid, nextBook, !existingBook)
      );
      enqueueCloudTask('profile:shards', () =>
        updateKnowledgeShardsCloud(firebaseUser.uid, nextShards)
      );
      achRes.addedDocs.forEach((docItem) =>
        enqueueCloudTask(`ach:${docItem.achievementId}`, () =>
          createAchievementCloud(firebaseUser.uid, docItem)
        )
      );
    } else {
      updateLocalAccount((acc) => ({
        ...acc,
        profile: {...acc.profile, knowledgeShards: nextShards, updatedAt: ts},
        collections: nextCollections,
        bookProgress: nextBookProgress,
        achievements: achRes.nextAchievements,
      }));
    }

    playArchiveSound('success', soundEnabled);
    return true;
  };

  const touchLessonAccess: MarginContextValue['touchLessonAccess'] = (lessonId, step) => {
    if (!activeData) return;
    const ts = nowIso();
    const existingLesson = activeData.lessonProgress[lessonId];
    const nextLesson: LessonProgressDoc = existingLesson
      ? {
          ...existingLesson,
          currentStep: Math.max(existingLesson.currentStep, step),
          lastAccessedAt: ts,
          updatedAt: ts,
        }
      : {
          lessonId,
          bookId: 'foundations',
          status: 'in_progress',
          masteryStatus: 'in_progress',
          currentStep: step,
          bestScore: 0,
          lastScore: null,
          attemptsCount: 0,
          completedAt: null,
          lastAccessedAt: ts,
          updatedAt: ts,
        };

    const existingBook = activeData.bookProgress['foundations'];
    const nextBook: BookProgressDoc = {
      bookId: 'foundations',
      completedModuleIds: existingBook?.completedModuleIds ?? [],
      lastModuleId: lessonId,
      status: existingBook?.status === 'completed' ? 'completed' : 'in_progress',
      updatedAt: ts,
    };

    if (authMode === 'firebase' && firebaseUser) {
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              lessonProgress: {...prev.lessonProgress, [lessonId]: nextLesson},
              bookProgress: {...prev.bookProgress, foundations: nextBook},
            }
          : prev
      );
      enqueueCloudTask(`lesson:${lessonId}`, () =>
        upsertLessonProgressCloud(firebaseUser.uid, nextLesson, !existingLesson)
      );
      enqueueCloudTask('book:foundations', () =>
        upsertBookProgressCloud(firebaseUser.uid, nextBook, !existingBook)
      );
      return;
    }

    updateLocalAccount((acc) => ({
      ...acc,
      lessonProgress: {...acc.lessonProgress, [lessonId]: nextLesson},
      bookProgress: {...acc.bookProgress, foundations: nextBook},
    }));
  };

  const completeLearningUnit: MarginContextValue['completeLearningUnit'] = ({
    unitId,
    score,
    connectorIds,
  }) => {
    if (!activeData) {
      return {shardsEarned: 0, newlyDiscoveredIds: [], newlyUnlockedAchievements: []};
    }
    const ts = nowIso();
    const boundedScore = Math.min(100, Math.max(0, Math.round(score)));
    const existingLesson = activeData.lessonProgress[unitId];
    const isFirstCompletion = existingLesson?.status !== 'completed';
    const bestScore = Math.max(existingLesson?.bestScore ?? 0, boundedScore);
    const masteryStatus = computeMasteryStatus(bestScore, true);

    const newlyDiscoveredIds: string[] = [];
    const addedCollections: CollectionItemDoc[] = [];
    const nextCollections = {...activeData.collections};
    connectorIds.forEach((cId) => {
      const key = `conn_${cId}`;
      if (!nextCollections[key] && CONNECTORS_CATALOG.some((c) => c.id === cId)) {
        newlyDiscoveredIds.push(cId);
        const item: CollectionItemDoc = {
          itemId: key,
          itemType: 'connector',
          targetType: 'connector',
          targetId: cId,
          masteryStatus: boundedScore >= 70 ? 'practised' : 'in_progress',
          discoveredAt: ts,
          updatedAt: ts,
        };
        nextCollections[key] = item;
        addedCollections.push(item);
      }
    });

    const shardsEarned = (isFirstCompletion ? 20 : 5) + newlyDiscoveredIds.length * 5;
    const nextShards = Math.min(50000, activeData.profile.knowledgeShards + shardsEarned);
    const existingBook = activeData.bookProgress['foundations'];
    const completedModuleIds = Array.from(
      new Set([...(existingBook?.completedModuleIds ?? []), unitId])
    );

    const nextLesson: LessonProgressDoc = {
      lessonId: unitId,
      bookId: 'foundations',
      status: 'completed',
      masteryStatus,
      currentStep: 5,
      bestScore,
      lastScore: boundedScore,
      attemptsCount: (existingLesson?.attemptsCount ?? 0) + 1,
      completedAt: existingLesson?.completedAt ?? ts,
      lastAccessedAt: ts,
      updatedAt: ts,
    };

    const nextUnitIndex = LEARNING_UNITS.findIndex((u) => u.id === unitId) + 1;
    const nextSuggestedId = LEARNING_UNITS[nextUnitIndex]?.id ?? unitId;
    const nextBook: BookProgressDoc = {
      bookId: 'foundations',
      completedModuleIds,
      lastModuleId: nextSuggestedId,
      status: completedModuleIds.length >= LEARNING_UNITS.length ? 'completed' : 'in_progress',
      updatedAt: ts,
    };

    const nextLessonProgress = {...activeData.lessonProgress, [unitId]: nextLesson};
    const nextBookProgress = {...activeData.bookProgress, foundations: nextBook};

    const achRes = evaluateAndRecordAchievements({
      lessonProgress: nextLessonProgress,
      bookProgress: nextBookProgress,
      collections: nextCollections,
      journalEntries: activeData.journalEntries,
      achievements: activeData.achievements,
      soundEnabled,
    });

    if (authMode === 'firebase' && firebaseUser) {
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              profile: {...prev.profile, knowledgeShards: nextShards, updatedAt: ts},
              collections: nextCollections,
              lessonProgress: nextLessonProgress,
              bookProgress: nextBookProgress,
              achievements: achRes.nextAchievements,
            }
          : prev
      );
      enqueueCloudTask(`lesson:${unitId}`, () =>
        upsertLessonProgressCloud(firebaseUser.uid, nextLesson, !existingLesson)
      );
      enqueueCloudTask('book:foundations', () =>
        upsertBookProgressCloud(firebaseUser.uid, nextBook, !existingBook)
      );
      addedCollections.forEach((item) =>
        enqueueCloudTask(`col:${item.itemId}`, () =>
          upsertCollectionItemCloud(firebaseUser.uid, item, true)
        )
      );
      enqueueCloudTask('profile:shards', () =>
        updateKnowledgeShardsCloud(firebaseUser.uid, nextShards)
      );
      achRes.addedDocs.forEach((docItem) =>
        enqueueCloudTask(`ach:${docItem.achievementId}`, () =>
          createAchievementCloud(firebaseUser.uid, docItem)
        )
      );
    } else {
      updateLocalAccount((acc) => ({
        ...acc,
        profile: {...acc.profile, knowledgeShards: nextShards, updatedAt: ts},
        collections: nextCollections,
        lessonProgress: nextLessonProgress,
        bookProgress: nextBookProgress,
        achievements: achRes.nextAchievements,
      }));
    }

    playArchiveSound('success', soundEnabled);
    return {
      shardsEarned,
      newlyDiscoveredIds,
      newlyUnlockedAchievements: achRes.unlockedIds,
    };
  };

  const saveTrialDraft: MarginContextValue['saveTrialDraft'] = ({
    trial,
    answers,
    responseText,
  }) => {
    if (!activeData) return null;
    const ts = nowIso();
    const existingDraft = activeData.challengeAttempts.find(
      (a) => a.challengeId === trial.id && a.status === 'draft'
    );
    const attemptNumber = existingDraft
      ? existingDraft.attemptNumber
      : activeData.challengeAttempts.filter((a) => a.challengeId === trial.id).length + 1;

    const draft: ChallengeAttemptDoc = {
      attemptId: existingDraft?.attemptId ?? `draft_${trial.id}_${Date.now()}`,
      challengeId: trial.id,
      trialType: trial.trialType,
      attemptNumber,
      status: 'draft',
      answers,
      responseText,
      score: 0,
      totalQuestions: trial.questions?.length ?? trial.writingLabTask?.blanks.length ?? 0,
      correctCount: 0,
      shardsEarned: 0,
      createdAt: existingDraft?.createdAt ?? ts,
      updatedAt: ts,
      completedAt: null,
    };

    const existingBook = activeData.bookProgress['writers-challenge'];
    const nextBook: BookProgressDoc = {
      bookId: 'writers-challenge',
      completedModuleIds: existingBook?.completedModuleIds ?? [],
      lastModuleId: trial.id,
      status: existingBook?.status === 'completed' ? 'completed' : 'in_progress',
      updatedAt: ts,
    };

    const nextAttempts = [
      draft,
      ...activeData.challengeAttempts.filter(
        (a) => !(a.challengeId === trial.id && a.status === 'draft')
      ),
    ];

    if (authMode === 'firebase' && firebaseUser) {
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              challengeAttempts: nextAttempts,
              bookProgress: {...prev.bookProgress, 'writers-challenge': nextBook},
            }
          : prev
      );
      enqueueCloudTask(`attempt:${draft.attemptId}`, () =>
        saveChallengeAttemptCloud(firebaseUser.uid, draft, Boolean(existingDraft))
      );
      enqueueCloudTask('book:writers-challenge', () =>
        upsertBookProgressCloud(firebaseUser.uid, nextBook, !existingBook)
      );
    } else {
      updateLocalAccount((acc) => ({
        ...acc,
        challengeAttempts: nextAttempts,
        bookProgress: {...acc.bookProgress, 'writers-challenge': nextBook},
      }));
    }
    return draft;
  };

  const submitTrialAttempt: MarginContextValue['submitTrialAttempt'] = ({
    trial,
    answers,
    responseText,
  }) => {
    if (!activeData) return null;
    const ts = nowIso();
    const mergedAnswers =
      responseText !== null ? {...answers, writingResponse: responseText} : answers;
    const graded = gradeStandardTrial(trial, mergedAnswers);

    const existingLesson = activeData.lessonProgress[trial.id];
    const alreadyPassed = existingLesson?.status === 'completed';
    const shardsEarned = graded.passed ? (alreadyPassed ? 10 : trial.shardsReward) : 5;
    const nextShards = activeData.profile.knowledgeShards + shardsEarned;

    const existingDraft = activeData.challengeAttempts.find(
      (a) => a.challengeId === trial.id && a.status === 'draft'
    );
    const attemptNumber =
      activeData.challengeAttempts.filter(
        (a) => a.challengeId === trial.id && a.status !== 'draft'
      ).length + 1;

    const attempt: ChallengeAttemptDoc = {
      attemptId: existingDraft?.attemptId ?? `att_${trial.id}_${Date.now()}`,
      challengeId: trial.id,
      trialType: trial.trialType,
      attemptNumber,
      status: 'completed',
      answers: mergedAnswers,
      responseText,
      score: graded.score,
      totalQuestions: graded.totalQuestions,
      correctCount: graded.correctCount,
      shardsEarned,
      createdAt: existingDraft?.createdAt ?? ts,
      updatedAt: ts,
      completedAt: ts,
    };

    const nextBest = Math.max(existingLesson?.bestScore ?? 0, graded.score);
    const nextStatus = alreadyPassed || graded.passed ? 'completed' : 'in_progress';
    const nextLesson: LessonProgressDoc = {
      lessonId: trial.id,
      bookId: 'writers-challenge',
      status: nextStatus,
      masteryStatus: computeMasteryStatus(nextBest, nextStatus === 'completed'),
      currentStep: 1,
      bestScore: nextBest,
      lastScore: graded.score,
      attemptsCount: (existingLesson?.attemptsCount ?? 0) + 1,
      completedAt: existingLesson?.completedAt ?? (graded.passed ? ts : null),
      lastAccessedAt: ts,
      updatedAt: ts,
    };

    const existingBook = activeData.bookProgress['writers-challenge'];
    const completedIds = graded.passed
      ? Array.from(new Set([...(existingBook?.completedModuleIds ?? []), trial.id]))
      : existingBook?.completedModuleIds ?? [];
    const nextBook: BookProgressDoc = {
      bookId: 'writers-challenge',
      completedModuleIds: completedIds,
      lastModuleId: trial.id,
      status: completedIds.length >= 4 ? 'completed' : 'in_progress',
      updatedAt: ts,
    };

    const nextCollections = {...activeData.collections};
    const addedCollections: CollectionItemDoc[] = [];
    if (graded.passed && trial.questions) {
      trial.questions.forEach((q) => {
        if (q.connectorId && !nextCollections[`conn_${q.connectorId}`]) {
          const item: CollectionItemDoc = {
            itemId: `conn_${q.connectorId}`,
            itemType: 'connector',
            targetType: 'connector',
            targetId: q.connectorId,
            masteryStatus: 'practised',
            discoveredAt: ts,
            updatedAt: ts,
          };
          nextCollections[`conn_${q.connectorId}`] = item;
          addedCollections.push(item);
        }
      });
    }

    const nextLessonProgress = {...activeData.lessonProgress, [trial.id]: nextLesson};
    const nextBookProgress = {...activeData.bookProgress, 'writers-challenge': nextBook};
    const nextAttempts = [
      attempt,
      ...activeData.challengeAttempts.filter(
        (a) => !(a.challengeId === trial.id && a.status === 'draft')
      ),
    ];

    const achRes = evaluateAndRecordAchievements({
      lessonProgress: nextLessonProgress,
      bookProgress: nextBookProgress,
      collections: nextCollections,
      journalEntries: activeData.journalEntries,
      achievements: activeData.achievements,
      soundEnabled,
    });

    if (authMode === 'firebase' && firebaseUser) {
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              profile: {...prev.profile, knowledgeShards: nextShards, updatedAt: ts},
              collections: nextCollections,
              lessonProgress: nextLessonProgress,
              bookProgress: nextBookProgress,
              challengeAttempts: nextAttempts,
              achievements: achRes.nextAchievements,
            }
          : prev
      );
      enqueueCloudTask(`attempt:${attempt.attemptId}`, () =>
        saveChallengeAttemptCloud(firebaseUser.uid, attempt, Boolean(existingDraft))
      );
      enqueueCloudTask(`lesson:${trial.id}`, () =>
        upsertLessonProgressCloud(firebaseUser.uid, nextLesson, !existingLesson)
      );
      enqueueCloudTask('book:writers-challenge', () =>
        upsertBookProgressCloud(firebaseUser.uid, nextBook, !existingBook)
      );
      addedCollections.forEach((item) =>
        enqueueCloudTask(`col:${item.itemId}`, () =>
          upsertCollectionItemCloud(firebaseUser.uid, item, true)
        )
      );
      enqueueCloudTask('profile:shards', () =>
        updateKnowledgeShardsCloud(firebaseUser.uid, nextShards)
      );
      achRes.addedDocs.forEach((docItem) =>
        enqueueCloudTask(`ach:${docItem.achievementId}`, () =>
          createAchievementCloud(firebaseUser.uid, docItem)
        )
      );
    } else {
      updateLocalAccount((acc) => ({
        ...acc,
        profile: {...acc.profile, knowledgeShards: nextShards, updatedAt: ts},
        collections: nextCollections,
        lessonProgress: nextLessonProgress,
        bookProgress: nextBookProgress,
        challengeAttempts: nextAttempts,
        achievements: achRes.nextAchievements,
      }));
    }

    playArchiveSound(graded.passed ? 'success' : 'hint', soundEnabled);
    return {
      attempt,
      passed: graded.passed,
      shardsEarned,
      newlyUnlockedAchievements: achRes.unlockedIds,
    };
  };

  const createJournalEntry: MarginContextValue['createJournalEntry'] = ({
    title,
    content,
    linkedConnectorIds,
  }) => {
    if (!activeData) return null;
    const ts = nowIso();
    const entry: JournalEntryDoc = {
      entryId: `jr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: title.trim() || translateUi(languageRef.current, 'journal.untitledFallback'),
      content: content.trim(),
      linkedConnectorIds: linkedConnectorIds.slice(0, 20),
      isArchived: false,
      createdAt: ts,
      updatedAt: ts,
    };

    const nextEntries = [entry, ...activeData.journalEntries];
    const existingBook = activeData.bookProgress['scholars-journal'];
    const nextBook: BookProgressDoc = {
      bookId: 'scholars-journal',
      completedModuleIds: existingBook?.completedModuleIds ?? [],
      lastModuleId: entry.entryId,
      status: 'in_progress',
      updatedAt: ts,
    };
    const nextBookProgress = {...activeData.bookProgress, 'scholars-journal': nextBook};

    const achRes = evaluateAndRecordAchievements({
      lessonProgress: activeData.lessonProgress,
      bookProgress: nextBookProgress,
      collections: activeData.collections,
      journalEntries: nextEntries,
      achievements: activeData.achievements,
      soundEnabled,
    });

    if (authMode === 'firebase' && firebaseUser) {
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              journalEntries: nextEntries,
              bookProgress: nextBookProgress,
              achievements: achRes.nextAchievements,
            }
          : prev
      );
      enqueueCloudTask(`journal:${entry.entryId}`, () =>
        createJournalEntryCloud(firebaseUser.uid, entry)
      );
      enqueueCloudTask('book:scholars-journal', () =>
        upsertBookProgressCloud(firebaseUser.uid, nextBook, !existingBook)
      );
      achRes.addedDocs.forEach((docItem) =>
        enqueueCloudTask(`ach:${docItem.achievementId}`, () =>
          createAchievementCloud(firebaseUser.uid, docItem)
        )
      );
    } else {
      updateLocalAccount((acc) => ({
        ...acc,
        journalEntries: nextEntries,
        bookProgress: nextBookProgress,
        achievements: achRes.nextAchievements,
      }));
    }

    playArchiveSound('success', soundEnabled);
    return entry;
  };

  const updateJournalEntry: MarginContextValue['updateJournalEntry'] = (entryId, updates) => {
    if (!activeData) return;
    const ts = nowIso();
    const nextEntries = activeData.journalEntries.map((entry) =>
      entry.entryId === entryId
        ? {
            ...entry,
            title: updates.title.trim() || entry.title,
            content: updates.content.trim(),
            linkedConnectorIds: updates.linkedConnectorIds.slice(0, 20),
            updatedAt: ts,
          }
        : entry
    );

    if (authMode === 'firebase' && firebaseUser) {
      setCloudState((prev) => (prev ? {...prev, journalEntries: nextEntries} : prev));
      enqueueCloudTask(`journal:${entryId}`, () =>
        updateJournalEntryCloud(firebaseUser.uid, entryId, updates)
      );
      return;
    }

    updateLocalAccount((acc) => ({...acc, journalEntries: nextEntries}));
  };

  const toggleArchiveJournalEntry: MarginContextValue['toggleArchiveJournalEntry'] = (entryId) => {
    if (!activeData) return;
    const target = activeData.journalEntries.find((e) => e.entryId === entryId);
    if (!target) return;
    const nextArchived = !target.isArchived;
    const nextEntries = activeData.journalEntries.map((entry) =>
      entry.entryId === entryId
        ? {...entry, isArchived: nextArchived, updatedAt: nowIso()}
        : entry
    );

    const achRes = evaluateAndRecordAchievements({
      lessonProgress: activeData.lessonProgress,
      bookProgress: activeData.bookProgress,
      collections: activeData.collections,
      journalEntries: nextEntries,
      achievements: activeData.achievements,
      soundEnabled,
    });

    if (authMode === 'firebase' && firebaseUser) {
      setCloudState((prev) =>
        prev
          ? {
              ...prev,
              journalEntries: nextEntries,
              achievements: achRes.nextAchievements,
            }
          : prev
      );
      enqueueCloudTask(`journal:${entryId}`, () =>
        toggleArchiveJournalEntryCloud(firebaseUser.uid, entryId, nextArchived)
      );
      achRes.addedDocs.forEach((docItem) =>
        enqueueCloudTask(`ach:${docItem.achievementId}`, () =>
          createAchievementCloud(firebaseUser.uid, docItem)
        )
      );
      return;
    }

    updateLocalAccount((acc) => ({
      ...acc,
      journalEntries: nextEntries,
      achievements: achRes.nextAchievements,
    }));
  };

  const value = useMemo<MarginContextValue>(
    () => ({
      uid: activeData?.uid ?? null,
      profile: activeData?.profile ?? null,
      isAuthenticated: Boolean(activeData),
      authReady,
      authMode,
      cloudLoading,
      cloudError,
      syncStatus,
      pendingSyncCount,
      retryCloudSync,
      clearCloudError,
      bookProgress: activeData?.bookProgress ?? {},
      lessonProgress: activeData?.lessonProgress ?? {},
      challengeAttempts: activeData?.challengeAttempts ?? [],
      journalEntries: activeData?.journalEntries ?? [],
      collections: activeData?.collections ?? {},
      achievements: activeData?.achievements ?? {},
      selectedBookModal,
      openBookModal: (bookId) => {
        playArchiveSound('open', soundEnabled);
        setSelectedBookModal(bookId);
      },
      closeBookModal: () => setSelectedBookModal(null),
      toast,
      dismissToast: () => setToast(null),
      signInWithGoogle,
      signUp,
      signIn,
      signOut,
      resetLocalPassword,
      updateProfile,
      updatePreferences,
      language,
      setLanguage,
      completeOnboarding,
      deleteAccount,
      toggleBookmark,
      isBookmarked,
      discoverConnector,
      touchLessonAccess,
      completeLearningUnit,
      saveTrialDraft,
      submitTrialAttempt,
      createJournalEntry,
      updateJournalEntry,
      toggleArchiveJournalEntry,
    }),
    [
      activeData,
      authReady,
      authMode,
      cloudLoading,
      cloudError,
      syncStatus,
      pendingSyncCount,
      selectedBookModal,
      toast,
      soundEnabled,
      language,
    ]
  );

  return <MarginContext.Provider value={value}>{children}</MarginContext.Provider>;
}

export function useMargin(): MarginContextValue {
  const ctx = useContext(MarginContext);
  if (!ctx) {
    throw new Error('useMargin must be used within MarginProvider');
  }
  return ctx;
}
