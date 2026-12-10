import {ACHIEVEMENTS_CATALOG} from '@/src/data/achievements';
import type {
  BookProgressDoc,
  CollectionItemDoc,
  JournalEntryDoc,
  LessonProgressDoc,
  MasteryStatus,
  TrialDefinition,
  UserAchievementDoc,
} from '@/src/types/margin';

export function computeMasteryStatus(bestScore: number, completed: boolean): MasteryStatus {
  if (completed && bestScore >= 70) return 'practised';
  if (bestScore > 0) return 'in_progress';
  return 'not_started';
}

export function gradeStandardTrial(
  trial: TrialDefinition,
  answers: Record<string, string | string[]>
): {score: number; correctCount: number; totalQuestions: number; passed: boolean} {
  if (trial.trialType === 'fragmented_passage' && trial.passageTask) {
    const task = trial.passageTask;
    const orderAnswer = Array.isArray(answers['order']) ? answers['order'] : [];
    let orderCorrect = 0;
    task.correctOrder.forEach((id, idx) => {
      if (orderAnswer[idx] === id) orderCorrect += 1;
    });
    const orderScore = (orderCorrect / task.correctOrder.length) * 50;

    let blanksCorrect = 0;
    task.blanks.forEach((blank) => {
      if (answers[blank.id] === blank.correctAnswer) blanksCorrect += 1;
    });
    const blanksScore = (blanksCorrect / task.blanks.length) * 50;

    const score = Math.round(orderScore + blanksScore);
    const totalQuestions = task.correctOrder.length + task.blanks.length;
    const correctCount = orderCorrect + blanksCorrect;
    return {
      score,
      correctCount,
      totalQuestions,
      passed: score >= trial.passingScore,
    };
  }

  if (trial.trialType === 'writing_lab' && trial.writingLabTask) {
    const task = trial.writingLabTask;
    let blanksCorrect = 0;
    task.blanks.forEach((blank) => {
      if (answers[blank.id] === blank.correctAnswer) blanksCorrect += 1;
    });
    const rawText = typeof answers['writingResponse'] === 'string' ? answers['writingResponse'].trim() : '';
    const lowerText = rawText.toLowerCase();
    const hasConnector = task.requiredTargetConnectors.some((c) => lowerText.includes(c));
    const hasCommaAndPeriod = rawText.length >= 20 && /[,.;]/.test(rawText);
    const checklistDone = Array.isArray(answers['selfCheck']) && answers['selfCheck'].length === task.selfCheckItems.length;

    const blanksWeight = (blanksCorrect / task.blanks.length) * 60;
    const proseWeight = (hasConnector ? 20 : 0) + (hasCommaAndPeriod ? 10 : 0) + (checklistDone ? 10 : 0);
    const score = Math.round(blanksWeight + proseWeight);
    const totalQuestions = task.blanks.length + 2;
    const correctCount = blanksCorrect + (hasConnector ? 1 : 0) + (checklistDone ? 1 : 0);
    return {
      score,
      correctCount,
      totalQuestions,
      passed: score >= trial.passingScore,
    };
  }

  const questions = trial.questions ?? [];
  if (questions.length === 0) {
    return {score: 0, correctCount: 0, totalQuestions: 0, passed: false};
  }
  let correctCount = 0;
  questions.forEach((q) => {
    if (answers[q.id] === q.correctAnswer) correctCount += 1;
  });
  const score = Math.round((correctCount / questions.length) * 100);
  return {
    score,
    correctCount,
    totalQuestions: questions.length,
    passed: score >= trial.passingScore,
  };
}

export function evaluateUnlockedAchievements(params: {
  lessonProgress: Record<string, LessonProgressDoc>;
  bookProgress: Record<string, BookProgressDoc>;
  collections: Record<string, CollectionItemDoc>;
  journalEntries: JournalEntryDoc[];
  existingAchievements: Record<string, UserAchievementDoc>;
}): {achievementId: string; progressSnapshot: number}[] {
  const {lessonProgress, bookProgress, collections, journalEntries, existingAchievements} = params;

  const completedFoundations = bookProgress['foundations']?.completedModuleIds ?? [];
  const completedTrials = bookProgress['writers-challenge']?.completedModuleIds ?? [];
  const discoveredConnectorsCount = Object.values(collections).filter(
    (c) => c.itemType === 'connector'
  ).length;
  const activeJournalCount = journalEntries.filter((e) => !e.isArchived).length;

  const candidates: {id: string; met: boolean; snapshot: number}[] = [
    {
      id: 'first_discovery',
      met: completedFoundations.length >= 1,
      snapshot: completedFoundations.length,
    },
    {
      id: 'connecting_ideas',
      met: completedFoundations.includes('unit-02') && completedFoundations.includes('unit-04'),
      snapshot: completedFoundations.length,
    },
    {
      id: 'connector_explorer_10',
      met: discoveredConnectorsCount >= 10,
      snapshot: discoveredConnectorsCount,
    },
    {
      id: 'connector_master_25',
      met: discoveredConnectorsCount >= 25,
      snapshot: discoveredConnectorsCount,
    },
    {
      id: 'trial_beginner',
      met:
        completedTrials.includes('trial-01') ||
        (lessonProgress['trial-01']?.status === 'completed'),
      snapshot: completedTrials.length,
    },
    {
      id: 'final_trial_cleared',
      met:
        completedTrials.includes('trial-04') ||
        (lessonProgress['trial-04']?.status === 'completed'),
      snapshot: completedTrials.length,
    },
    {
      id: 'journal_keeper',
      met: activeJournalCount >= 3,
      snapshot: activeJournalCount,
    },
    {
      id: 'archive_scholar',
      met: completedFoundations.length >= 12 && completedTrials.length >= 3,
      snapshot: completedFoundations.length + completedTrials.length,
    },
  ];

  const validCatalogIds = new Set(ACHIEVEMENTS_CATALOG.map((a) => a.id));
  return candidates
    .filter((c) => validCatalogIds.has(c.id) && c.met && !existingAchievements[c.id])
    .map((c) => ({achievementId: c.id, progressSnapshot: c.snapshot}));
}
