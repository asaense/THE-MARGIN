import type {AchievementDefinition} from '@/src/types/margin';

export const ACHIEVEMENTS_CATALOG: AchievementDefinition[] = [
  {
    id: 'first_discovery',
    title: 'First Discovery',
    description: 'Completed your very first unit inside The Foundations.',
    criteriaLabel: 'Complete 1 unit in The Foundations',
    iconName: 'compass',
  },
  {
    id: 'connecting_ideas',
    title: 'Connecting Ideas',
    description: 'Mastered both Addition and Contrast & Alternatives.',
    criteriaLabel: 'Complete Unit 02 (Addition) & Unit 04 (Contrast)',
    iconName: 'sparkles',
  },
  {
    id: 'connector_explorer_10',
    title: 'Connector Explorer',
    description: 'Catalogued at least 10 unique linking words in your Archive collection.',
    criteriaLabel: 'Discover 10 unique connectors',
    iconName: 'book',
  },
  {
    id: 'connector_master_25',
    title: 'Lexicon Keeper',
    description: 'Unlocked 25 unique academic connectors across functions.',
    criteriaLabel: 'Discover 25 unique connectors',
    iconName: 'award',
  },
  {
    id: 'trial_beginner',
    title: 'Trial Beginner',
    description: 'Cleared Trial I: The Missing Link in the Trial Chamber.',
    criteriaLabel: 'Pass Trial I (≥ 70%)',
    iconName: 'shield',
  },
  {
    id: 'final_trial_cleared',
    title: 'Master of Coherence',
    description: 'Conquered Trial IV: The Final Trial with high accuracy.',
    criteriaLabel: 'Pass Trial IV (≥ 75%)',
    iconName: 'crown',
  },
  {
    id: 'journal_keeper',
    title: 'Thoughtful Scribe',
    description: 'Recorded at least 3 personal academic writing reflections.',
    criteriaLabel: 'Save 3 reflections in Scholar’s Journal',
    iconName: 'feather',
  },
  {
    id: 'archive_scholar',
    title: 'Grand Archive Scholar',
    description: 'Completed all 12 units of The Foundations and cleared at least 3 Trials.',
    criteriaLabel: '12/12 Units + 3 Trials passed',
    iconName: 'scroll',
  },
];
