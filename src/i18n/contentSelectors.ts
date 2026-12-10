import type {AudioTrackMeta} from '@/src/data/audioTracks';
import {BOOKS_CATALOG} from '@/src/data/books';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {
  ACHIEVEMENTS_ID,
  AUDIO_TRACKS_ID,
  AVATARS_ID,
  BOOKS_ID,
  TRIALS_ID,
  UNITS_ID,
} from '@/src/i18n/contentUnitsId';
import {CONNECTORS_ID} from '@/src/i18n/contentConnectorsId';
import {translateUi} from '@/src/i18n/useTranslation';
import type {
  AchievementDefinition,
  AppLanguage,
  BookMeta,
  ConnectorCategory,
  ConnectorEntry,
  GrammarStructure,
  LearningUnit,
  LessonExample,
  LessonQuestion,
  QuickCheckQuestion,
  ScholarAvatar,
  TrialDefinition,
  TrialQuestion,
} from '@/src/types/margin';

export interface LocalizedBookMeta extends Omit<BookMeta, 'difficulty'> {
  difficulty: string;
}

export interface LocalizedLessonExample extends LessonExample {
  translation?: string;
}

export interface LocalizedLessonQuestion extends LessonQuestion {
  levelLabel: string;
  optionLabels?: Record<string, string>;
}

export interface LocalizedLearningUnit extends Omit<LearningUnit, 'difficulty' | 'examples' | 'practiceQuestions'> {
  difficulty: string;
  examples: LocalizedLessonExample[];
  practiceQuestions: LocalizedLessonQuestion[];
}

export interface LocalizedConnectorExample {
  before: string;
  connector: string;
  after: string;
  contextNote: string;
  translation?: string;
}

export interface LocalizedQuickCheckQuestion extends QuickCheckQuestion {
  optionLabels?: Record<string, string>;
}

export interface LocalizedConnectorEntry
  extends Omit<ConnectorEntry, 'examples' | 'quickCheck'> {
  examples: LocalizedConnectorExample[];
  quickCheck: LocalizedQuickCheckQuestion;
}

export interface LocalizedTrialDefinition
  extends Omit<TrialDefinition, 'difficulty' | 'passageTask'> {
  difficulty: string;
  passageTask?: NonNullable<TrialDefinition['passageTask']> & {
    sentenceTranslations?: Record<string, string>;
  };
}

export function getBookTotalUnitsLabel(language: AppLanguage, book: BookMeta): string {
  if (book.id === 'connection') {
    const count = CONNECTORS_CATALOG.length;
    return language === 'id' ? `${count} Konektor` : `${count} Connectors`;
  }
  if (language === 'id') {
    return BOOKS_ID[book.id]?.totalUnitsLabel ?? book.totalUnitsLabel;
  }
  return book.totalUnitsLabel;
}

export function getLocalizedBook(language: AppLanguage, book: BookMeta): LocalizedBookMeta {
  const totalUnitsLabel = getBookTotalUnitsLabel(language, book);
  if (language !== 'id') {
    return {...book, totalUnitsLabel};
  }
  const tr = BOOKS_ID[book.id];
  if (!tr) return {...book, totalUnitsLabel};
  return {
    ...book,
    volumeLabel: tr.volumeLabel,
    subtitle: tr.subtitle,
    description: tr.description,
    difficulty: tr.difficulty,
    totalUnitsLabel,
  };
}

export function getLocalizedBooks(
  language: AppLanguage,
  books: BookMeta[] = BOOKS_CATALOG
): LocalizedBookMeta[] {
  return books.map((book) => getLocalizedBook(language, book));
}

function defaultLevelLabel(level: LessonQuestion['level']): string {
  if (level === 'identify') return 'Identify';
  if (level === 'choose') return 'Choose';
  return 'Correct';
}

export function getLocalizedUnit(language: AppLanguage, unit: LearningUnit): LocalizedLearningUnit {
  if (language !== 'id') {
    return {
      ...unit,
      examples: unit.examples.map((ex) => ({...ex})),
      practiceQuestions: unit.practiceQuestions.map((q) => ({
        ...q,
        levelLabel: defaultLevelLabel(q.level),
      })),
    };
  }
  const tr = UNITS_ID[unit.id];
  if (!tr) {
    return {
      ...unit,
      examples: unit.examples.map((ex) => ({...ex})),
      practiceQuestions: unit.practiceQuestions.map((q) => ({
        ...q,
        levelLabel: defaultLevelLabel(q.level),
      })),
    };
  }

  return {
    ...unit,
    chapterTitle: tr.chapterTitle,
    difficulty: tr.difficulty,
    learningObjective: tr.learningObjective,
    functionAndMeaning: tr.functionAndMeaning,
    usageNotes: tr.usageNotes.length > 0 ? tr.usageNotes : unit.usageNotes,
    examples: unit.examples.map((ex) => {
      const exTr = tr.examples[ex.id];
      if (!exTr) return {...ex};
      return {
        ...ex,
        functionLabel: exTr.functionLabel,
        usageNote: exTr.usageNote,
        punctuationNote: exTr.punctuationNote,
        translation: exTr.translation,
      };
    }),
    commonMistakes: unit.commonMistakes.map((cm, idx) => ({
      ...cm,
      why: tr.commonMistakesWhy[idx] ?? cm.why,
    })),
    concisenessPairs: unit.concisenessPairs?.map((pair, idx) => ({
      ...pair,
      example: tr.concisenessExamples?.[idx] ?? pair.example,
    })),
    practiceQuestions: unit.practiceQuestions.map((q) => {
      const qTr = tr.practiceQuestions[q.id];
      if (!qTr) {
        return {...q, levelLabel: defaultLevelLabel(q.level)};
      }
      return {
        ...q,
        levelLabel: qTr.levelLabel,
        prompt: qTr.prompt,
        hint: qTr.hint,
        reason: qTr.reason,
        optionLabels: qTr.optionLabels,
      };
    }),
  };
}

export function getLocalizedConnector(
  language: AppLanguage,
  connector: ConnectorEntry
): LocalizedConnectorEntry {
  if (language !== 'id') {
    return {
      ...connector,
      examples: connector.examples.map((ex) => ({...ex})),
      quickCheck: {...connector.quickCheck},
    };
  }
  const tr = CONNECTORS_ID[connector.id];
  if (!tr) {
    return {
      ...connector,
      examples: connector.examples.map((ex) => ({...ex})),
      quickCheck: {...connector.quickCheck},
    };
  }

  return {
    ...connector,
    subFunction: tr.subFunction,
    meaning: tr.meaning,
    punctuationRule: tr.punctuationRule,
    examples: connector.examples.map((ex, idx) => ({
      ...ex,
      contextNote: tr.examples[idx]?.contextNote ?? ex.contextNote,
      translation: tr.examples[idx]?.translation,
    })),
    commonMistake: {
      ...connector.commonMistake,
      explanation: tr.commonMistakeExplanation,
    },
    comparisons: connector.comparisons.map((cmp) => ({
      ...cmp,
      difference: tr.comparisons[cmp.connectorId] ?? cmp.difference,
    })),
    quickCheck: {
      ...connector.quickCheck,
      prompt: tr.quickCheck.prompt,
      hint: tr.quickCheck.hint,
      reason: tr.quickCheck.reason,
      optionLabels: tr.quickCheck.optionLabels,
    },
  };
}

export function getLocalizedTrial(
  language: AppLanguage,
  trial: TrialDefinition
): LocalizedTrialDefinition {
  if (language !== 'id') {
    return {...trial};
  }
  const tr = TRIALS_ID[trial.id];
  if (!tr) {
    return {...trial};
  }

  const questions: TrialQuestion[] | undefined = trial.questions?.map((q) => {
    const qTr = tr.questions?.[q.id];
    if (!qTr) return q;
    return {
      ...q,
      prompt: qTr.prompt,
      hint: qTr.hint,
      reason: qTr.reason,
    };
  });

  const passageTask = trial.passageTask
    ? {
        ...trial.passageTask,
        hint: tr.passageTask?.hint ?? trial.passageTask.hint,
        sentenceTranslations: tr.passageTask?.sentenceTranslations,
        blanks: trial.passageTask.blanks.map((blank) => {
          const bTr = tr.passageTask?.blanks[blank.id];
          if (!bTr) return blank;
          return {
            ...blank,
            prompt: bTr.prompt,
            reason: bTr.reason,
          };
        }),
      }
    : undefined;

  const writingLabTask = trial.writingLabTask
    ? {
        ...trial.writingLabTask,
        topic: tr.writingLabTask?.topic ?? trial.writingLabTask.topic,
        writingPrompt: tr.writingLabTask?.writingPrompt ?? trial.writingLabTask.writingPrompt,
        selfCheckItems:
          tr.writingLabTask?.selfCheckItems ?? trial.writingLabTask.selfCheckItems,
        hint: tr.writingLabTask?.hint ?? trial.writingLabTask.hint,
        blanks: trial.writingLabTask.blanks.map((blank) => {
          const bTr = tr.writingLabTask?.blanks[blank.id];
          if (!bTr) return blank;
          return {
            ...blank,
            reason: bTr.reason,
          };
        }),
      }
    : undefined;

  return {
    ...trial,
    trialNumber: tr.trialNumber,
    subtitle: tr.subtitle,
    difficulty: tr.difficulty,
    description: tr.description,
    questions,
    passageTask,
    writingLabTask,
  };
}

export function getLocalizedAchievement(
  language: AppLanguage,
  achievement: AchievementDefinition
): AchievementDefinition {
  if (language !== 'id') return achievement;
  const tr = ACHIEVEMENTS_ID[achievement.id];
  if (!tr) return achievement;
  return {
    ...achievement,
    title: tr.title,
    description: tr.description,
    criteriaLabel: tr.criteriaLabel,
  };
}

export function getLocalizedAvatar(
  language: AppLanguage,
  avatar: ScholarAvatar
): ScholarAvatar {
  if (language !== 'id') return avatar;
  const tr = AVATARS_ID[avatar.id];
  if (!tr) return avatar;
  return {
    ...avatar,
    title: tr.title,
  };
}

export function getLocalizedAudioTrack(
  language: AppLanguage,
  track: AudioTrackMeta
): AudioTrackMeta {
  if (language !== 'id') return track;
  const tr = AUDIO_TRACKS_ID[track.id];
  if (!tr) return track;
  return {
    ...track,
    wingLabel: tr.wingLabel,
    title: tr.title,
    instrumentation: tr.instrumentation,
  };
}

export function getCategoryLabel(
  language: AppLanguage,
  category: ConnectorCategory
): string {
  return translateUi(language, `category.${category}`);
}

export function getGrammarLabel(
  language: AppLanguage,
  grammar: GrammarStructure
): string {
  return translateUi(language, `grammar.${grammar}`);
}

export function getOptionDisplayLabel(
  option: string,
  optionLabels?: Record<string, string>
): string {
  return optionLabels?.[option] ?? option;
}
