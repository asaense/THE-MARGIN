import type {BookMeta} from '@/src/types/margin';

export const BOOKS_CATALOG: BookMeta[] = [
  {
    id: 'foundations',
    volumeLabel: 'Volume I · The Foundations',
    title: 'The Foundations',
    subtitle: 'The Architecture of Academic Flow',
    description:
      'Master all 12 structured units from the University of Staffordshire guide—from Addition and Contrast to Analysing Results, Conjunctions, and Conciseness.',
    difficulty: 'Beginner',
    coverImage: '/src/assets/images/book_foundations_1796809358436.jpg',
    accentColor: '#C7A96B',
    route: '/books/foundations',
    totalUnitsLabel: '12 Units',
  },
  {
    id: 'connection',
    volumeLabel: 'Volume II · The Art of Connection',
    title: 'The Art of Connection',
    subtitle: 'Encyclopedia of Linking Words',
    description:
      'Search, filter, and compare academic connectors by logical function, sentence grammar, and punctuation rules—never confuse similar words again.',
    difficulty: 'Reference',
    coverImage: '/src/assets/images/book_connection_1796809358393.jpg',
    accentColor: '#8FB39A',
    route: '/books/connection',
    totalUnitsLabel: '55 Connectors',
  },
  {
    id: 'writers-challenge',
    volumeLabel: "Volume III · The Writer's Challenge",
    title: "The Writer's Challenge",
    subtitle: 'Trial Chamber & Writing Lab',
    description:
      'Enter the ancient Trial Chamber to repair broken sentences, assemble coherent passages, and apply linking words in guided academic paragraphs.',
    difficulty: 'Intermediate–Advanced',
    coverImage: '/src/assets/images/book_writers_challenge_1796809358453.jpg',
    accentColor: '#E4C88B',
    route: '/books/writers-challenge',
    totalUnitsLabel: '5 Trials',
  },
  {
    id: 'scholars-journal',
    volumeLabel: "Volume IV · The Scholar's Journal",
    title: "The Scholar's Journal",
    subtitle: 'Chronicle, Lexicon & Reflections',
    description:
      'Review your learning chronicle, inspect discovered connectors and bookmarks, monitor mastery per topic, and record personal writing reflections.',
    difficulty: 'Personal Record',
    coverImage: '/src/assets/images/book_scholars_journal_1796809357642.jpg',
    accentColor: '#C7A96B',
    route: '/books/scholars-journal',
    totalUnitsLabel: '4 Sections',
  },
];
