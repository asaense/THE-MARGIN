import {deleteUser, reauthenticateWithPopup, type User} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  popupRedirectResolver,
  runWithSinglePopup,
} from '@/src/lib/firebase/client';
import type {
  AppLanguage,
  BookId,
  BookProgressDoc,
  ChallengeAttemptDoc,
  CollectionItemDoc,
  JournalEntryDoc,
  LessonProgressDoc,
  UserAchievementDoc,
  UserProfileDoc,
} from '@/src/types/margin';
import {normalizeLanguage, readStoredGuestLanguage} from '@/src/i18n/languageStorage';

export interface CloudArchiveState {
  profile: UserProfileDoc;
  bookProgress: Record<string, BookProgressDoc>;
  lessonProgress: Record<string, LessonProgressDoc>;
  challengeAttempts: ChallengeAttemptDoc[];
  journalEntries: JournalEntryDoc[];
  collections: Record<string, CollectionItemDoc>;
  achievements: Record<string, UserAchievementDoc>;
}

function toIso(val: unknown): string {
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

function toNullableIso(val: unknown): string | null {
  if (!val) return null;
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string') return val;
  return null;
}

const BOOK_DEFAULTS: {bookId: BookId; lastModuleId: string | null}[] = [
  {bookId: 'foundations', lastModuleId: 'unit-01'},
  {bookId: 'connection', lastModuleId: null},
  {bookId: 'writers-challenge', lastModuleId: 'trial-01'},
  {bookId: 'scholars-journal', lastModuleId: null},
];

const inFlightBootstraps = new Map<string, Promise<CloudArchiveState>>();

export function bootstrapAndLoadUserArchive(user: User): Promise<CloudArchiveState> {
  const existingPromise = inFlightBootstraps.get(user.uid);
  if (existingPromise) {
    return existingPromise;
  }

  const run = runBootstrapAndLoadUserArchive(user).finally(() => {
    if (inFlightBootstraps.get(user.uid) === run) {
      inFlightBootstraps.delete(user.uid);
    }
  });
  inFlightBootstraps.set(user.uid, run);
  return run;
}

async function runBootstrapAndLoadUserArchive(user: User): Promise<CloudArchiveState> {
  const userPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);

  let userSnap;
  try {
    userSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!userSnap.exists()) {
    const cleanName = (
      user.displayName?.trim() ||
      user.email?.split('@')[0]?.trim() ||
      'Scholar'
    ).slice(0, 80);
    const cleanEmail = (
      user.email ||
      user.providerData.find((p) => p.email)?.email ||
      ''
    )
      .trim()
      .slice(0, 160);
    const cleanPhoto = user.photoURL ? user.photoURL.slice(0, 500) : null;

    let createdHere = false;
    try {
      await setDoc(userRef, {
        displayName: cleanName,
        email: cleanEmail,
        avatarId: 'scholar_01',
        photoURL: cleanPhoto,
        onboardingCompleted: false,
        onboardingSkipped: false,
        knowledgeShards: 0,
        reducedMotion: false,
        soundEnabled: true,
        musicEnabled: true,
        musicVolume: 0.25,
        highContrastText: false,
        language: readStoredGuestLanguage(),
        schemaVersion: 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      createdHere = true;
    } catch (error) {
      // If a concurrent session/tab created the user profile milliseconds earlier, re-read it instead of failing.
      try {
        const checkSnap = await getDoc(userRef);
        if (checkSnap.exists()) {
          userSnap = checkSnap;
        } else {
          handleFirestoreError(error, OperationType.CREATE, userPath);
        }
      } catch (readErr) {
        if (readErr instanceof Error && readErr.message.startsWith('{')) {
          throw readErr;
        }
        handleFirestoreError(error, OperationType.CREATE, userPath);
      }
    }

    if (createdHere) {
      for (const def of BOOK_DEFAULTS) {
        const bpPath = `${userPath}/bookProgress/${def.bookId}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'bookProgress', def.bookId), {
            bookId: def.bookId,
            completedModuleIds: [],
            lastModuleId: def.lastModuleId,
            status: 'not_started',
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, bpPath);
        }
      }

      try {
        userSnap = await getDoc(userRef);
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, userPath);
      }
    }
  }

  const rawProfile = userSnap.data() || {};
  const profile: UserProfileDoc = {
    displayName: String(rawProfile.displayName || 'Scholar'),
    email: String(rawProfile.email || user.email || ''),
    avatarId: String(rawProfile.avatarId || 'scholar_01'),
    photoURL: typeof rawProfile.photoURL === 'string' ? rawProfile.photoURL : null,
    onboardingCompleted: Boolean(rawProfile.onboardingCompleted),
    onboardingSkipped: Boolean(rawProfile.onboardingSkipped),
    knowledgeShards: Number(rawProfile.knowledgeShards || 0),
    preferences: {
      reducedMotion: Boolean(rawProfile.reducedMotion),
      soundEnabled: rawProfile.soundEnabled !== false,
      musicEnabled: rawProfile.musicEnabled !== false,
      musicVolume:
        typeof rawProfile.musicVolume === 'number' && !Number.isNaN(rawProfile.musicVolume)
          ? Math.min(1, Math.max(0, Math.round(rawProfile.musicVolume * 100) / 100))
          : 0.25,
      highContrastText: Boolean(rawProfile.highContrastText),
      language:
        rawProfile.language !== undefined
          ? normalizeLanguage(rawProfile.language)
          : readStoredGuestLanguage(),
    },
    schemaVersion: Number(rawProfile.schemaVersion || 1),
    createdAt: toIso(rawProfile.createdAt),
    updatedAt: toIso(rawProfile.updatedAt),
  };

  const bookProgress: Record<string, BookProgressDoc> = {};
  const bpColPath = `${userPath}/bookProgress`;
  try {
    const bpSnap = await getDocs(
      query(collection(db, 'users', user.uid, 'bookProgress'), limit(20))
    );
    bpSnap.forEach((d) => {
      const data = d.data();
      bookProgress[d.id] = {
        bookId: data.bookId as BookId,
        completedModuleIds: Array.isArray(data.completedModuleIds) ? data.completedModuleIds : [],
        lastModuleId: typeof data.lastModuleId === 'string' ? data.lastModuleId : null,
        status: data.status,
        updatedAt: toIso(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, bpColPath);
  }

  const lessonProgress: Record<string, LessonProgressDoc> = {};
  const lpColPath = `${userPath}/lessonProgress`;
  try {
    const lpSnap = await getDocs(
      query(collection(db, 'users', user.uid, 'lessonProgress'), limit(100))
    );
    lpSnap.forEach((d) => {
      const data = d.data();
      lessonProgress[d.id] = {
        lessonId: data.lessonId,
        bookId: data.bookId,
        status: data.status,
        masteryStatus: data.masteryStatus,
        currentStep: Number(data.currentStep || 1),
        bestScore: Number(data.bestScore || 0),
        lastScore: typeof data.lastScore === 'number' ? data.lastScore : null,
        attemptsCount: Number(data.attemptsCount || 0),
        completedAt: toNullableIso(data.completedAt),
        lastAccessedAt: toIso(data.lastAccessedAt),
        updatedAt: toIso(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, lpColPath);
  }

  const challengeAttempts: ChallengeAttemptDoc[] = [];
  const caColPath = `${userPath}/challengeAttempts`;
  try {
    const caSnap = await getDocs(
      query(collection(db, 'users', user.uid, 'challengeAttempts'), limit(100))
    );
    caSnap.forEach((d) => {
      const data = d.data();
      challengeAttempts.push({
        attemptId: data.attemptId,
        challengeId: data.challengeId,
        trialType: data.trialType,
        attemptNumber: Number(data.attemptNumber || 1),
        status: data.status,
        answers: (data.answers as Record<string, string | string[]>) || {},
        responseText: typeof data.responseText === 'string' ? data.responseText : null,
        score: Number(data.score || 0),
        totalQuestions: Number(data.totalQuestions || 0),
        correctCount: Number(data.correctCount || 0),
        shardsEarned: Number(data.shardsEarned || 0),
        createdAt: toIso(data.createdAt),
        updatedAt: toIso(data.updatedAt),
        completedAt: toNullableIso(data.completedAt),
      });
    });
    challengeAttempts.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, caColPath);
  }

  const journalEntries: JournalEntryDoc[] = [];
  const jrColPath = `${userPath}/journalEntries`;
  try {
    const jrSnap = await getDocs(
      query(collection(db, 'users', user.uid, 'journalEntries'), limit(100))
    );
    jrSnap.forEach((d) => {
      const data = d.data();
      journalEntries.push({
        entryId: data.entryId,
        title: String(data.title || ''),
        content: String(data.content || ''),
        linkedConnectorIds: Array.isArray(data.linkedConnectorIds) ? data.linkedConnectorIds : [],
        isArchived: Boolean(data.isArchived),
        createdAt: toIso(data.createdAt),
        updatedAt: toIso(data.updatedAt),
      });
    });
    journalEntries.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, jrColPath);
  }

  const collections: Record<string, CollectionItemDoc> = {};
  const colPath = `${userPath}/collections`;
  try {
    const cSnap = await getDocs(
      query(collection(db, 'users', user.uid, 'collections'), limit(150))
    );
    cSnap.forEach((d) => {
      const data = d.data();
      collections[d.id] = {
        itemId: data.itemId,
        itemType: data.itemType,
        targetType: data.targetType,
        targetId: data.targetId,
        masteryStatus: data.masteryStatus ?? undefined,
        discoveredAt: toIso(data.discoveredAt),
        updatedAt: toIso(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }

  const achievements: Record<string, UserAchievementDoc> = {};
  const achPath = `${userPath}/achievements`;
  try {
    const aSnap = await getDocs(
      query(collection(db, 'users', user.uid, 'achievements'), limit(50))
    );
    aSnap.forEach((d) => {
      const data = d.data();
      achievements[d.id] = {
        achievementId: data.achievementId,
        unlockedAt: toIso(data.unlockedAt),
        progressSnapshot: Number(data.progressSnapshot || 0),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, achPath);
  }

  // Ensure all 4 book progress docs exist in Firestore so subsequent updates never target missing docs
  for (const def of BOOK_DEFAULTS) {
    if (!bookProgress[def.bookId]) {
      const bpPath = `${userPath}/bookProgress/${def.bookId}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'bookProgress', def.bookId), {
          bookId: def.bookId,
          completedModuleIds: [],
          lastModuleId: def.lastModuleId,
          status: 'not_started',
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, bpPath);
      }
      bookProgress[def.bookId] = {
        bookId: def.bookId,
        completedModuleIds: [],
        lastModuleId: def.lastModuleId,
        status: 'not_started',
        updatedAt: profile.updatedAt,
      };
    }
  }

  return {
    profile,
    bookProgress,
    lessonProgress,
    challengeAttempts,
    journalEntries,
    collections,
    achievements,
  };
}

export async function updateProfileFieldsCloud(
  uid: string,
  fields: Partial<{
    displayName: string;
    avatarId: string;
    onboardingCompleted: boolean;
    onboardingSkipped: boolean;
    reducedMotion: boolean;
    soundEnabled: boolean;
    musicEnabled: boolean;
    musicVolume: number;
    highContrastText: boolean;
    language: AppLanguage;
  }>
) {
  const path = `users/${uid}`;
  const sanitized: Record<string, unknown> = {updatedAt: serverTimestamp()};
  if (fields.displayName !== undefined) {
    sanitized.displayName = fields.displayName.trim().slice(0, 80) || 'Scholar';
  }
  if (fields.avatarId !== undefined) sanitized.avatarId = fields.avatarId.slice(0, 40);
  if (fields.onboardingCompleted !== undefined) {
    sanitized.onboardingCompleted = fields.onboardingCompleted;
  }
  if (fields.onboardingSkipped !== undefined) {
    sanitized.onboardingSkipped = fields.onboardingSkipped;
  }
  if (fields.reducedMotion !== undefined) sanitized.reducedMotion = fields.reducedMotion;
  if (fields.soundEnabled !== undefined) sanitized.soundEnabled = fields.soundEnabled;
  if (fields.musicEnabled !== undefined) sanitized.musicEnabled = fields.musicEnabled;
  if (fields.musicVolume !== undefined && Number.isFinite(fields.musicVolume)) {
    sanitized.musicVolume = Math.min(1, Math.max(0, Math.round(fields.musicVolume * 100) / 100));
  }
  if (fields.highContrastText !== undefined) sanitized.highContrastText = fields.highContrastText;
  if (fields.language === 'en' || fields.language === 'id') {
    sanitized.language = fields.language;
  }

  try {
    await updateDoc(doc(db, 'users', uid), sanitized);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateKnowledgeShardsCloud(uid: string, totalShards: number) {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      knowledgeShards: Math.min(50000, Math.max(0, Math.round(totalShards))),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function upsertBookProgressCloud(
  uid: string,
  bp: BookProgressDoc,
  isNew: boolean
) {
  const path = `users/${uid}/bookProgress/${bp.bookId}`;
  const ref = doc(db, 'users', uid, 'bookProgress', bp.bookId);
  try {
    if (isNew) {
      await setDoc(ref, {
        bookId: bp.bookId,
        completedModuleIds: bp.completedModuleIds.slice(0, 50),
        lastModuleId: bp.lastModuleId ? bp.lastModuleId.slice(0, 64) : null,
        status: bp.status,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        completedModuleIds: bp.completedModuleIds.slice(0, 50),
        lastModuleId: bp.lastModuleId ? bp.lastModuleId.slice(0, 64) : null,
        status: bp.status,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function upsertLessonProgressCloud(
  uid: string,
  lp: LessonProgressDoc,
  isNew: boolean
) {
  const path = `users/${uid}/lessonProgress/${lp.lessonId}`;
  const ref = doc(db, 'users', uid, 'lessonProgress', lp.lessonId);
  const completedAtVal = lp.completedAt
    ? Timestamp.fromDate(new Date(lp.completedAt))
    : lp.status === 'completed'
      ? serverTimestamp()
      : null;

  try {
    if (isNew) {
      await setDoc(ref, {
        lessonId: lp.lessonId,
        bookId: lp.bookId,
        status: lp.status,
        masteryStatus: lp.masteryStatus,
        currentStep: lp.currentStep,
        bestScore: lp.bestScore,
        lastScore: lp.lastScore,
        attemptsCount: lp.attemptsCount,
        completedAt: completedAtVal,
        lastAccessedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        status: lp.status,
        masteryStatus: lp.masteryStatus,
        currentStep: lp.currentStep,
        bestScore: lp.bestScore,
        lastScore: lp.lastScore,
        attemptsCount: lp.attemptsCount,
        completedAt: completedAtVal,
        lastAccessedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function saveChallengeAttemptCloud(
  uid: string,
  attempt: ChallengeAttemptDoc,
  isUpdateFromDraft: boolean
) {
  const path = `users/${uid}/challengeAttempts/${attempt.attemptId}`;
  const ref = doc(db, 'users', uid, 'challengeAttempts', attempt.attemptId);
  const cleanResponse =
    attempt.responseText !== null ? attempt.responseText.slice(0, 4000) : null;
  const cleanStatus = attempt.status === 'completed' ? 'completed' : 'draft';

  const cleanScore = Math.min(100, Math.max(0, Math.round(attempt.score)));
  const cleanCorrect = Math.max(0, Math.round(attempt.correctCount));
  const cleanShards = Math.min(200, Math.max(0, Math.round(attempt.shardsEarned)));

  try {
    if (isUpdateFromDraft) {
      await updateDoc(ref, {
        status: cleanStatus,
        answers: attempt.answers,
        responseText: cleanResponse,
        score: cleanScore,
        totalQuestions: attempt.totalQuestions,
        correctCount: cleanCorrect,
        shardsEarned: cleanShards,
        updatedAt: serverTimestamp(),
        completedAt: cleanStatus === 'completed' ? serverTimestamp() : null,
      });
    } else {
      await setDoc(ref, {
        attemptId: attempt.attemptId,
        challengeId: attempt.challengeId,
        trialType: attempt.trialType,
        attemptNumber: attempt.attemptNumber,
        status: cleanStatus,
        answers: attempt.answers,
        responseText: cleanResponse,
        score: cleanScore,
        totalQuestions: attempt.totalQuestions,
        correctCount: cleanCorrect,
        shardsEarned: cleanShards,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        completedAt: cleanStatus === 'completed' ? serverTimestamp() : null,
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      isUpdateFromDraft ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function createJournalEntryCloud(uid: string, entry: JournalEntryDoc) {
  const path = `users/${uid}/journalEntries/${entry.entryId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'journalEntries', entry.entryId), {
      entryId: entry.entryId,
      title: entry.title.slice(0, 140),
      content: entry.content.slice(0, 5000),
      linkedConnectorIds: entry.linkedConnectorIds.slice(0, 20),
      isArchived: entry.isArchived,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateJournalEntryCloud(
  uid: string,
  entryId: string,
  updates: {title: string; content: string; linkedConnectorIds: string[]}
) {
  const path = `users/${uid}/journalEntries/${entryId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'journalEntries', entryId), {
      title: updates.title.trim().slice(0, 140) || 'Untitled Margin Note',
      content: updates.content.trim().slice(0, 5000),
      linkedConnectorIds: updates.linkedConnectorIds.slice(0, 20),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function toggleArchiveJournalEntryCloud(
  uid: string,
  entryId: string,
  isArchived: boolean
) {
  const path = `users/${uid}/journalEntries/${entryId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'journalEntries', entryId), {
      isArchived,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function upsertCollectionItemCloud(
  uid: string,
  item: CollectionItemDoc,
  isNew: boolean
) {
  const path = `users/${uid}/collections/${item.itemId}`;
  const ref = doc(db, 'users', uid, 'collections', item.itemId);
  try {
    if (isNew) {
      await setDoc(ref, {
        itemId: item.itemId,
        itemType: item.itemType,
        targetType: item.targetType,
        targetId: item.targetId,
        masteryStatus: item.masteryStatus ?? null,
        discoveredAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        masteryStatus: item.masteryStatus ?? null,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteCollectionItemCloud(uid: string, itemId: string) {
  const path = `users/${uid}/collections/${itemId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'collections', itemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createAchievementCloud(
  uid: string,
  achievement: UserAchievementDoc
) {
  const path = `users/${uid}/achievements/${achievement.achievementId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'achievements', achievement.achievementId), {
      achievementId: achievement.achievementId,
      unlockedAt: serverTimestamp(),
      progressSnapshot: achievement.progressSnapshot,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteUserAccountCloud(currentUser: User) {
  const uid = currentUser.uid;
  const usesGoogle = currentUser.providerData.some((p) => p.providerId === 'google.com');
  const lastSignInMs = currentUser.metadata.lastSignInTime
    ? Date.parse(currentUser.metadata.lastSignInTime)
    : 0;
  const sessionAgeMs = lastSignInMs ? Date.now() - lastSignInMs : Number.MAX_SAFE_INTEGER;

  // Re-authenticate proactively BEFORE deleting Firestore records so cancellation leaves data intact.
  if (usesGoogle && sessionAgeMs > 3 * 60 * 1000) {
    try {
      await runWithSinglePopup(() =>
        reauthenticateWithPopup(currentUser, googleProvider, popupRedirectResolver)
      );
    } catch (error: unknown) {
      const code = (error as {code?: string})?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        throw new Error(
          'Re-authentication was cancelled. Your account and learning records were not deleted.'
        );
      }
      throw error;
    }
  }

  const subcollections = [
    'bookProgress',
    'lessonProgress',
    'challengeAttempts',
    'journalEntries',
    'collections',
    'achievements',
  ] as const;

  for (const sub of subcollections) {
    const colPath = `users/${uid}/${sub}`;
    try {
      const snap = await getDocs(collection(db, 'users', uid, sub));
      for (const d of snap.docs) {
        await deleteDoc(d.ref);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, colPath);
    }
  }

  try {
    await deleteDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `users/${uid}`);
  }

  try {
    await deleteUser(currentUser);
  } catch (error: unknown) {
    const code = (error as {code?: string})?.code;
    if (code === 'auth/requires-recent-login') {
      try {
        await runWithSinglePopup(() =>
          reauthenticateWithPopup(currentUser, googleProvider, popupRedirectResolver)
        );
        await deleteUser(currentUser);
        return;
      } catch (reauthErr: unknown) {
        const reCode = (reauthErr as {code?: string})?.code;
        if (reCode === 'auth/popup-closed-by-user' || reCode === 'auth/cancelled-popup-request') {
          throw new Error(
            'Final sign-in verification was cancelled. Please click Confirm Delete again to finish removing your login.'
          );
        }
        throw reauthErr;
      }
    }
    throw error;
  }
}
