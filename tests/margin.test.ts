import test from 'node:test';
import assert from 'node:assert/strict';
import {CONNECTORS_CATALOG} from '../src/data/connectors.ts';
import {LEARNING_UNITS} from '../src/data/units.ts';
import {TRIALS_CATALOG} from '../src/data/trials.ts';
import {BOOKS_CATALOG} from '../src/data/books.ts';
import {ACHIEVEMENTS_CATALOG} from '../src/data/achievements.ts';
import {
  computeMasteryStatus,
  evaluateUnlockedAchievements,
  gradeStandardTrial,
} from '../src/utils/assessment.ts';
import {
  AUDIO_TRACKS,
  ORDERED_AUDIO_TRACKS,
  resolveMoodForPath,
} from '../src/data/audioTracks.ts';
import {clampMusicVolume} from '../src/utils/ambientAudio.ts';
import type {
  BookProgressDoc,
  CollectionItemDoc,
  JournalEntryDoc,
  LessonProgressDoc,
  UserAchievementDoc,
} from '../src/types/margin.ts';

test('Books catalog contains all 4 primary Archive volumes', () => {
  assert.equal(BOOKS_CATALOG.length, 4);
  const ids = BOOKS_CATALOG.map((b) => b.id);
  assert.deepEqual(ids, [
    'foundations',
    'connection',
    'writers-challenge',
    'scholars-journal',
  ]);
});

test('Connectors catalog has at least 50 unique entries with valid cross-references', () => {
  assert.ok(
    CONNECTORS_CATALOG.length >= 50,
    `Expected >= 50 connectors, found ${CONNECTORS_CATALOG.length}`
  );

  const unitIds = new Set(LEARNING_UNITS.map((u) => u.id));
  const connectorIds = new Set<string>();
  const quickCheckIds = new Set<string>();

  for (const c of CONNECTORS_CATALOG) {
    assert.ok(!connectorIds.has(c.id), `Duplicate connector id: ${c.id}`);
    connectorIds.add(c.id);

    assert.ok(!quickCheckIds.has(c.quickCheck.id), `Duplicate quickCheck id: ${c.quickCheck.id}`);
    quickCheckIds.add(c.quickCheck.id);

    assert.ok(c.word.trim().length > 0, `Empty word on ${c.id}`);
    assert.ok(c.meaning.trim().length > 0, `Empty meaning on ${c.id}`);
    assert.ok(c.punctuationRule.trim().length > 0, `Empty punctuationRule on ${c.id}`);
    assert.ok(c.examples.length >= 1, `Missing examples on ${c.id}`);
    assert.ok(unitIds.has(c.relatedUnitId), `Invalid relatedUnitId ${c.relatedUnitId} on ${c.id}`);

    assert.ok(
      c.quickCheck.options.includes(c.quickCheck.correctAnswer),
      `QuickCheck answer not in options for ${c.id}`
    );
    assert.ok(c.quickCheck.hint.trim().length > 0, `Missing hint on ${c.id}`);
    assert.ok(c.quickCheck.reason.trim().length > 0, `Missing reason on ${c.id}`);
  }

  for (const c of CONNECTORS_CATALOG) {
    for (const comp of c.comparisons) {
      assert.ok(
        connectorIds.has(comp.connectorId),
        `Invalid comparison connectorId ${comp.connectorId} inside ${c.id}`
      );
      assert.notEqual(comp.connectorId, c.id, `Self comparison inside ${c.id}`);
    }
  }

  // Verify complete FANBOYS set
  for (const fanboy of [
    'for-conj',
    'and-conj',
    'nor-conj',
    'but-conj',
    'or-conj',
    'yet-conj',
    'so-conj',
  ]) {
    assert.ok(connectorIds.has(fanboy), `Missing FANBOYS connector: ${fanboy}`);
  }
});

test('Foundations contains 12 complete sequential units with valid connector links and quiz bank', () => {
  assert.equal(LEARNING_UNITS.length, 12);
  const connectorIds = new Set(CONNECTORS_CATALOG.map((c) => c.id));
  const seenUnits = new Set<string>();

  LEARNING_UNITS.forEach((unit, idx) => {
    assert.equal(unit.unitNumber, idx + 1);
    assert.ok(!seenUnits.has(unit.id), `Duplicate unit id: ${unit.id}`);
    seenUnits.add(unit.id);

    assert.ok(unit.connectorIds.length >= 2, `Unit ${unit.id} missing connectorIds`);
    unit.connectorIds.forEach((cid) => {
      assert.ok(connectorIds.has(cid), `Unit ${unit.id} references unknown connector ${cid}`);
    });
    unit.examples.forEach((ex) => {
      assert.ok(
        connectorIds.has(ex.connectorId),
        `Example ${ex.id} in ${unit.id} references unknown connector ${ex.connectorId}`
      );
    });

    assert.ok(unit.practiceQuestions.length >= 3, `Unit ${unit.id} needs >= 3 practice questions`);
    unit.practiceQuestions.forEach((q) => {
      assert.ok(q.options.includes(q.correctAnswer), `Question ${q.id} answer not in options`);
      assert.ok(q.hint.trim().length > 0, `Question ${q.id} missing hint`);
      assert.ok(q.reason.trim().length > 0, `Question ${q.id} missing reason`);
    });
  });
});

test('Trials catalog covers Trials I–IV and Writing Lab cleanly', () => {
  assert.equal(TRIALS_CATALOG.length, 5);
  const connectorIds = new Set(CONNECTORS_CATALOG.map((c) => c.id));

  for (const trial of TRIALS_CATALOG) {
    if (trial.questions) {
      for (const q of trial.questions) {
        assert.ok(q.options.includes(q.correctAnswer), `Trial question ${q.id} answer missing`);
        assert.ok(q.hint.trim().length > 0 && q.reason.trim().length > 0);
        if (q.connectorId) {
          assert.ok(connectorIds.has(q.connectorId), `Unknown connectorId ${q.connectorId}`);
        }
      }
    }
  }
});

test('computeMasteryStatus respects completion and 70% threshold', () => {
  assert.equal(computeMasteryStatus(0, false), 'not_started');
  assert.equal(computeMasteryStatus(50, false), 'in_progress');
  assert.equal(computeMasteryStatus(65, true), 'in_progress');
  assert.equal(computeMasteryStatus(70, true), 'practised');
  assert.equal(computeMasteryStatus(100, true), 'practised');
});

test('gradeStandardTrial scores standard MCQ, fragmented passage, and writing lab accurately', () => {
  const trial1 = TRIALS_CATALOG.find((t) => t.id === 'trial-01')!;
  const perfectT1Answers: Record<string, string> = {};
  trial1.questions!.forEach((q) => {
    perfectT1Answers[q.id] = q.correctAnswer;
  });
  const res1 = gradeStandardTrial(trial1, perfectT1Answers);
  assert.equal(res1.score, 100);
  assert.equal(res1.passed, true);

  const partialRes1 = gradeStandardTrial(trial1, {'t1-q1': trial1.questions![0].correctAnswer});
  assert.equal(partialRes1.passed, false);
  assert.equal(partialRes1.correctCount, 1);

  const trial3 = TRIALS_CATALOG.find((t) => t.id === 'trial-03')!;
  const res3Perfect = gradeStandardTrial(trial3, {
    order: trial3.passageTask!.correctOrder,
    't3-b1': trial3.passageTask!.blanks[0].correctAnswer,
    't3-b2': trial3.passageTask!.blanks[1].correctAnswer,
  });
  assert.equal(res3Perfect.score, 100);
  assert.equal(res3Perfect.passed, true);

  const res3OrderOnly = gradeStandardTrial(trial3, {
    order: trial3.passageTask!.correctOrder,
  });
  assert.equal(res3OrderOnly.score, 50);
  assert.equal(res3OrderOnly.passed, false);

  const lab = TRIALS_CATALOG.find((t) => t.id === 'writing-lab-01')!;
  const labAnswers: Record<string, string | string[]> = {
    writingResponse: 'Overall, structured study habits help learners apply academic connectors cleanly.',
    selfCheck: lab.writingLabTask!.selfCheckItems,
  };
  lab.writingLabTask!.blanks.forEach((b) => {
    labAnswers[b.id] = b.correctAnswer;
  });
  const resLab = gradeStandardTrial(lab, labAnswers);
  assert.equal(resLab.score, 100);
  assert.equal(resLab.passed, true);
});

test('evaluateUnlockedAchievements enforces real prerequisites and prevents duplicates', () => {
  const emptyBookProgress: Record<string, BookProgressDoc> = {
    foundations: {
      bookId: 'foundations',
      completedModuleIds: [],
      lastModuleId: null,
      status: 'not_started',
      updatedAt: '2026-01-01T00:00:00Z',
    },
    'writers-challenge': {
      bookId: 'writers-challenge',
      completedModuleIds: [],
      lastModuleId: null,
      status: 'not_started',
      updatedAt: '2026-01-01T00:00:00Z',
    },
  };
  const emptyLessons: Record<string, LessonProgressDoc> = {};
  const emptyCollections: Record<string, CollectionItemDoc> = {};
  const emptyJournals: JournalEntryDoc[] = [];
  const emptyAch: Record<string, UserAchievementDoc> = {};

  assert.deepEqual(
    evaluateUnlockedAchievements({
      lessonProgress: emptyLessons,
      bookProgress: emptyBookProgress,
      collections: emptyCollections,
      journalEntries: emptyJournals,
      existingAchievements: emptyAch,
    }),
    []
  );

  // Build collections of 10 connectors + 3 non-archived notes + all 12 units + 4 trials
  const tenConnectors: Record<string, CollectionItemDoc> = {};
  CONNECTORS_CATALOG.slice(0, 10).forEach((c) => {
    tenConnectors[`conn_${c.id}`] = {
      itemId: `conn_${c.id}`,
      itemType: 'connector',
      targetType: 'connector',
      targetId: c.id,
      discoveredAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-01-01T00:00:00Z',
    };
  });

  const journalEntries: JournalEntryDoc[] = [1, 2, 3].map((i) => ({
    entryId: `jr_${i}`,
    title: `Note ${i}`,
    content: 'Academic flow practice.',
    linkedConnectorIds: [],
    isArchived: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  }));

  const unlocked = evaluateUnlockedAchievements({
    lessonProgress: emptyLessons,
    bookProgress: {
      foundations: {
        bookId: 'foundations',
        completedModuleIds: LEARNING_UNITS.map((u) => u.id),
        lastModuleId: 'unit-12',
        status: 'completed',
        updatedAt: '2026-01-01T00:00:00Z',
      },
      'writers-challenge': {
        bookId: 'writers-challenge',
        completedModuleIds: ['trial-01', 'trial-02', 'trial-03', 'trial-04'],
        lastModuleId: 'trial-04',
        status: 'completed',
        updatedAt: '2026-01-01T00:00:00Z',
      },
    },
    collections: tenConnectors,
    journalEntries,
    existingAchievements: {
      first_discovery: {
        achievementId: 'first_discovery',
        unlockedAt: '2026-01-01T00:00:00Z',
        progressSnapshot: 1,
      },
    },
  });

  const unlockedIds = unlocked.map((u) => u.achievementId);
  assert.ok(!unlockedIds.includes('first_discovery'), 'Should not duplicate already unlocked achievement');
  assert.ok(unlockedIds.includes('connecting_ideas'));
  assert.ok(unlockedIds.includes('connector_explorer_10'));
  assert.ok(!unlockedIds.includes('connector_master_25'));
  assert.ok(unlockedIds.includes('trial_beginner'));
  assert.ok(unlockedIds.includes('final_trial_cleared'));
  assert.ok(unlockedIds.includes('journal_keeper'));
  assert.ok(unlockedIds.includes('archive_scholar'));
  assert.equal(ACHIEVEMENTS_CATALOG.length, 8);
});

test('Ambient audio tracks define all 5 wing atmospheres and map routes accurately', () => {
  assert.equal(ORDERED_AUDIO_TRACKS.length, 5);
  assert.equal(Object.keys(AUDIO_TRACKS).length, 5);

  for (const track of ORDERED_AUDIO_TRACKS) {
    assert.ok(track.title.trim().length > 0);
    assert.ok(track.instrumentation.trim().length > 0);
    assert.ok(track.filePath.startsWith('/audio/'));
    assert.ok(track.filePath.endsWith('.mp3'));
  }

  assert.equal(resolveMoodForPath('/archive'), 'grand-archive');
  assert.equal(resolveMoodForPath('/'), 'grand-archive');
  assert.equal(resolveMoodForPath('/help'), 'grand-archive');
  assert.equal(resolveMoodForPath('/books/foundations'), 'foundations');
  assert.equal(resolveMoodForPath('/books/foundations/unit-03'), 'foundations');
  assert.equal(resolveMoodForPath('/books/connection'), 'connection');
  assert.equal(resolveMoodForPath('/books/connection/however'), 'connection');
  assert.equal(resolveMoodForPath('/books/writers-challenge'), 'writers-challenge');
  assert.equal(resolveMoodForPath('/books/writers-challenge/trial-02'), 'writers-challenge');
  assert.equal(resolveMoodForPath('/books/scholars-journal'), 'scholars-journal');
  assert.equal(resolveMoodForPath('/settings'), 'scholars-journal');
  assert.equal(resolveMoodForPath('/profile'), 'scholars-journal');
});

test('clampMusicVolume keeps music level safely within 0 to 1', () => {
  assert.equal(clampMusicVolume(-0.4), 0);
  assert.equal(clampMusicVolume(0.25), 0.25);
  assert.equal(clampMusicVolume(1.5), 1);
  assert.equal(clampMusicVolume(Number.NaN), 0.25);
});

test('Mandatory footer attribution string is verbatim and matches requirements', async () => {
  const {readFile} = await import('node:fs/promises');
  const footerSrc = await readFile(
    new URL('../src/components/ArchiveFooter.tsx', import.meta.url),
    'utf8'
  );
  assert.ok(
    footerSrc.includes(
      'Developed as part of the TRANSLATING course by Anisa Putri (23030250085).'
    ),
    'ArchiveFooter must contain exact verbatim attribution text'
  );
});

test('UI_EN and UI_ID have matching non-empty keys and interpolation works', async () => {
  const {UI_EN, UI_ID} = await import('../src/i18n/ui.ts');
  const {translateUi} = await import('../src/i18n/useTranslation.ts');

  const enKeys = Object.keys(UI_EN).sort();
  const idKeys = Object.keys(UI_ID).sort();
  assert.deepEqual(idKeys, enKeys);

  for (const key of enKeys as Array<keyof typeof UI_EN>) {
    assert.ok(UI_EN[key].trim().length > 0, `Empty UI_EN value for ${key}`);
    assert.ok(UI_ID[key].trim().length > 0, `Empty UI_ID value for ${key}`);
  }

  assert.equal(
    translateUi('id', 'onboarding.stepLabel', {step: 2}),
    'Orientasi Arsip · Langkah 2 dari 3'
  );
  assert.equal(translateUi('en', 'nav.archive'), 'Archive');
});

test('Indonesian content overlays cover 100% of units, connectors, trials, achievements, avatars, and audio tracks while preserving English academic examples', async () => {
  const {
    ACHIEVEMENTS_ID,
    AUDIO_TRACKS_ID,
    AVATARS_ID,
    BOOKS_ID,
    TRIALS_ID,
    UNITS_ID,
  } = await import('../src/i18n/contentUnitsId.ts');
  const {CONNECTORS_ID} = await import('../src/i18n/contentConnectorsId.ts');
  const {SCHOLAR_AVATARS} = await import('../src/data/avatars.ts');
  const {
    getLocalizedBook,
    getLocalizedConnector,
    getLocalizedTrial,
    getLocalizedUnit,
    getOptionDisplayLabel,
  } = await import('../src/i18n/contentSelectors.ts');

  for (const book of BOOKS_CATALOG) {
    assert.ok(BOOKS_ID[book.id], `Missing BOOKS_ID entry for ${book.id}`);
    const loc = getLocalizedBook('id', book);
    assert.equal(loc.title, book.title);
    if (book.id === 'connection') {
      assert.equal(loc.totalUnitsLabel, `${CONNECTORS_CATALOG.length} Konektor`);
    }
  }

  for (const unit of LEARNING_UNITS) {
    const tr = UNITS_ID[unit.id];
    assert.ok(tr, `Missing UNITS_ID entry for ${unit.id}`);
    const loc = getLocalizedUnit('id', unit);
    assert.equal(loc.examples.length, unit.examples.length);
    loc.examples.forEach((ex, i) => {
      assert.equal(ex.highlightedConnector, unit.examples[i].highlightedConnector);
      assert.equal(ex.sentenceBefore, unit.examples[i].sentenceBefore);
      assert.equal(ex.sentenceAfter, unit.examples[i].sentenceAfter);
    });
    unit.practiceQuestions.forEach((q, i) => {
      assert.ok(tr.practiceQuestions[q.id], `Missing unit question translation ${q.id}`);
      assert.deepEqual(loc.practiceQuestions[i].options, q.options);
      assert.equal(loc.practiceQuestions[i].correctAnswer, q.correctAnswer);
    });
  }

  assert.equal(Object.keys(CONNECTORS_ID).length, CONNECTORS_CATALOG.length);
  for (const c of CONNECTORS_CATALOG) {
    assert.ok(CONNECTORS_ID[c.id], `Missing CONNECTORS_ID entry for ${c.id}`);
    const loc = getLocalizedConnector('id', c);
    assert.equal(loc.word, c.word);
    assert.deepEqual(loc.quickCheck.options, c.quickCheck.options);
    assert.equal(loc.quickCheck.correctAnswer, c.quickCheck.correctAnswer);
  }

  // Conceptual MCQ display label maps cleanly without mutating canonical answer
  const unit1Id = getLocalizedUnit('id', LEARNING_UNITS[0]);
  const conceptualQ = unit1Id.practiceQuestions[0];
  assert.notEqual(
    getOptionDisplayLabel(conceptualQ.correctAnswer, conceptualQ.optionLabels),
    conceptualQ.correctAnswer
  );

  for (const trial of TRIALS_CATALOG) {
    assert.ok(TRIALS_ID[trial.id], `Missing TRIALS_ID entry for ${trial.id}`);
    const loc = getLocalizedTrial('id', trial);
    if (trial.questions && loc.questions) {
      assert.equal(loc.questions.length, trial.questions.length);
      const ans: Record<string, string> = {};
      loc.questions.forEach((q) => {
        ans[q.id] = q.correctAnswer;
      });
      // Canonical English answers score 100% even when derived from localized trial
      const result = gradeStandardTrial(trial, ans);
      assert.equal(result.score, 100);
    }
  }

  for (const ach of ACHIEVEMENTS_CATALOG) {
    assert.ok(ACHIEVEMENTS_ID[ach.id], `Missing ACHIEVEMENTS_ID entry for ${ach.id}`);
  }
  for (const av of SCHOLAR_AVATARS) {
    assert.ok(AVATARS_ID[av.id], `Missing AVATARS_ID entry for ${av.id}`);
  }
  for (const track of ORDERED_AUDIO_TRACKS) {
    assert.ok(AUDIO_TRACKS_ID[track.id], `Missing AUDIO_TRACKS_ID entry for ${track.id}`);
  }
});

