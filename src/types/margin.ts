export type BookId = 'foundations' | 'connection' | 'writers-challenge' | 'scholars-journal';

export type ProgressStatus = 'not_started' | 'in_progress' | 'completed';
export type MasteryStatus = 'not_started' | 'in_progress' | 'practised';

export type ConnectorCategory =
  | 'Addition'
  | 'Comparison'
  | 'Contrast & Alternatives'
  | 'Cause & Effect'
  | 'Sequencing'
  | 'Examples & Clarification'
  | 'Emphasis & Rephrasing'
  | 'Summary & Conclusion'
  | 'Conjunctions';

export type GrammarStructure =
  | 'sentence_connector'
  | 'subordinating_conjunction'
  | 'coordinating_conjunction'
  | 'prepositional_phrase'
  | 'verb_phrase';

export type AppLanguage = 'en' | 'id';

export interface UserPreferences {
  reducedMotion: boolean;
  soundEnabled: boolean;
  musicEnabled: boolean;
  musicVolume: number;
  highContrastText: boolean;
  language: AppLanguage;
}

export interface UserProfileDoc {
  displayName: string;
  email: string;
  avatarId: string;
  photoURL: string | null;
  onboardingCompleted: boolean;
  onboardingSkipped: boolean;
  knowledgeShards: number;
  preferences: UserPreferences;
  schemaVersion: number;
  createdAt: string;
  updatedAt: string;
}

export interface BookProgressDoc {
  bookId: BookId;
  completedModuleIds: string[];
  lastModuleId: string | null;
  status: ProgressStatus;
  updatedAt: string;
}

export interface LessonProgressDoc {
  lessonId: string;
  bookId: 'foundations' | 'writers-challenge';
  status: ProgressStatus;
  masteryStatus: MasteryStatus;
  currentStep: number;
  bestScore: number;
  lastScore: number | null;
  attemptsCount: number;
  completedAt: string | null;
  lastAccessedAt: string;
  updatedAt: string;
}

export type TrialType =
  | 'missing_link'
  | 'broken_sentence'
  | 'fragmented_passage'
  | 'final_trial'
  | 'writing_lab';

export interface ChallengeAttemptDoc {
  attemptId: string;
  challengeId: string;
  trialType: TrialType;
  attemptNumber: number;
  status: 'draft' | 'submitted' | 'completed';
  answers: Record<string, string | string[]>;
  responseText: string | null;
  score: number;
  totalQuestions: number;
  correctCount: number;
  shardsEarned: number;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface JournalEntryDoc {
  entryId: string;
  title: string;
  content: string;
  linkedConnectorIds: string[];
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CollectionItemDoc {
  itemId: string;
  itemType: 'connector' | 'bookmark';
  targetType: 'connector' | 'book' | 'lesson';
  targetId: string;
  masteryStatus?: MasteryStatus;
  discoveredAt: string;
  updatedAt: string;
}

export interface UserAchievementDoc {
  achievementId: string;
  unlockedAt: string;
  progressSnapshot: number;
}

export interface BookMeta {
  id: BookId;
  volumeLabel: string;
  title: string;
  subtitle: string;
  description: string;
  difficulty: 'Beginner' | 'Reference' | 'Intermediate–Advanced' | 'Personal Record';
  coverImage: string;
  accentColor: string;
  route: string;
  totalUnitsLabel: string;
}

export interface ConnectorComparison {
  connectorId: string;
  word: string;
  difference: string;
}

export interface QuickCheckQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  reason: string;
}

export interface ConnectorEntry {
  id: string;
  word: string;
  primaryCategory: ConnectorCategory;
  subFunction: string;
  meaning: string;
  formality: 'academic_formal' | 'neutral';
  grammarStructure: GrammarStructure;
  punctuationRule: string;
  examples: {
    before: string;
    connector: string;
    after: string;
    contextNote: string;
  }[];
  commonMistake: {
    incorrect: string;
    corrected: string;
    explanation: string;
  };
  comparisons: ConnectorComparison[];
  relatedUnitId: string;
  quickCheck: QuickCheckQuestion;
}

export interface LessonQuestion {
  id: string;
  level: 'identify' | 'choose' | 'correct';
  prompt: string;
  sentence: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  reason: string;
}

export interface LessonExample {
  id: string;
  sentenceBefore: string;
  highlightedConnector: string;
  sentenceAfter: string;
  connectorId: string;
  functionLabel: string;
  usageNote: string;
  punctuationNote: string;
}

export interface LearningUnit {
  id: string;
  unitNumber: number;
  chapterTitle: string;
  title: string;
  staffordshireCategory: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  learningObjective: string;
  functionAndMeaning: string;
  connectorIds: string[];
  examples: LessonExample[];
  usageNotes: string[];
  commonMistakes: {
    wrong: string;
    right: string;
    why: string;
  }[];
  concisenessPairs?: {
    wordy: string;
    concise: string;
    example: string;
  }[];
  practiceQuestions: LessonQuestion[];
}

export interface TrialQuestion {
  id: string;
  prompt: string;
  sentence: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  reason: string;
  connectorId?: string;
}

export interface PassageReorderItem {
  id: string;
  sentences: {
    id: string;
    text: string;
  }[];
  correctOrder: string[];
  blanks: {
    id: string;
    prompt: string;
    options: string[];
    correctAnswer: string;
    reason: string;
  }[];
  hint: string;
}

export interface WritingLabPrompt {
  id: string;
  title: string;
  topic: string;
  passageSegments: string[];
  blanks: {
    id: string;
    options: string[];
    correctAnswer: string;
    reason: string;
  }[];
  writingPrompt: string;
  requiredTargetConnectors: string[];
  selfCheckItems: string[];
  hint: string;
}

export interface TrialDefinition {
  id: string;
  trialNumber: string;
  title: string;
  subtitle: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Intermediate–Advanced' | 'Mastery' | 'Application';
  trialType: TrialType;
  passingScore: number;
  shardsReward: number;
  description: string;
  questions?: TrialQuestion[];
  passageTask?: PassageReorderItem;
  writingLabTask?: WritingLabPrompt;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  criteriaLabel: string;
  iconName: 'compass' | 'sparkles' | 'book' | 'award' | 'shield' | 'crown' | 'feather' | 'scroll';
}

export interface ScholarAvatar {
  id: string;
  name: string;
  title: string;
  primaryColor: string;
  accentColor: string;
}
