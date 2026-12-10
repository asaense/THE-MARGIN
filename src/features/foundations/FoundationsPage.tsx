import {useEffect, useMemo, useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {TopBar} from '@/src/components/TopBar';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {useMargin} from '@/src/context/MarginContext';
import {LEARNING_UNITS} from '@/src/data/units';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {playArchiveSound} from '@/src/utils/sound';
import {useTranslation} from '@/src/i18n/useTranslation';
import {getLocalizedUnit, getOptionDisplayLabel} from '@/src/i18n/contentSelectors';

export function FoundationsIndexPage() {
  const {lessonProgress, bookProgress, isBookmarked, toggleBookmark} = useMargin();
  const {t, language} = useTranslation();
  const [filter, setFilter] = useState<'all' | 'completed' | 'remaining'>('all');

  const completedIds = bookProgress['foundations']?.completedModuleIds ?? [];
  const lastModuleId = bookProgress['foundations']?.lastModuleId || 'unit-01';

  const visibleUnits = useMemo(() => {
    return LEARNING_UNITS.filter((u) => {
      const done = completedIds.includes(u.id);
      if (filter === 'completed') return done;
      if (filter === 'remaining') return !done;
      return true;
    }).map((u) => getLocalizedUnit(language, u));
  }, [completedIds, filter, language]);

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <TopBar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 pb-8 md:py-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C7A96B]/20 pb-5">
          <div>
            <Link to="/archive" className="text-xs text-[#E4C88B] hover:underline">
              &larr; {t('common.backToArchive')}
            </Link>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B8C2D4] mt-2">
              {t('foundations.eyebrow')}
            </p>
            <h1 className="archive-display-title font-display font-semibold text-[#F5EFE4] mt-1">
              {t('foundations.title')}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-mono-tabular text-[#E4C88B]">
              {t('foundations.unitsCompleted', {
                done: completedIds.length,
                total: LEARNING_UNITS.length,
              })}
            </span>
            <Link
              to={`/books/foundations/${lastModuleId}`}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-[#C7A96B] text-[#111C30] text-sm font-semibold hover:bg-[#E4C88B] transition-colors"
            >
              <span>{t('foundations.continueStudy')}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t('foundations.filterAria')}>
          {(['all', 'remaining', 'completed'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`min-h-[44px] px-3.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                filter === tab
                  ? 'border-[#E4C88B] bg-[#192742] text-[#E4C88B]'
                  : 'border-[#C7A96B]/25 text-[#B8C2D4] hover:text-[#F5EFE4]'
              }`}
            >
              {tab === 'all'
                ? t('foundations.filterAll')
                : tab === 'remaining'
                  ? t('foundations.filterRemaining')
                  : t('foundations.filterCompleted')}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleUnits.map((unit) => {
            const prog = lessonProgress[unit.id];
            const bookmarked = isBookmarked('lesson', unit.id);
            const masteryLabel =
              prog?.masteryStatus === 'practised'
                ? t('common.practised')
                : prog?.masteryStatus === 'in_progress'
                  ? t('common.inProgress')
                  : t('common.notStarted');

            return (
              <div
                key={unit.id}
                className="parchment-surface rounded-xl border border-[#C7A96B] p-5 flex flex-col justify-between gap-4 shadow-md"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs font-mono-tabular text-[#7A5B21] flex flex-wrap items-center gap-x-2">
                      <span>
                        {t('common.unit')} {String(unit.unitNumber).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{unit.chapterTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span>{unit.difficulty}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookmark('lesson', unit.id)}
                      aria-label={
                        bookmarked
                          ? `${t('common.bookmarked')}: ${unit.title}`
                          : `${t('common.bookmark')}: ${unit.title}`
                      }
                      className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded hover:bg-[#E8DEC9] cursor-pointer shrink-0 -mt-1 -mr-1 ${
                        bookmarked ? 'text-[#7A5B21]' : 'text-[#4A5568]'
                      }`}
                    >
                      <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <h2 className="font-display text-2xl font-semibold text-[#182235]">
                    {unit.title}
                  </h2>
                  <p className="text-sm text-[#4A5568] leading-relaxed">
                    {unit.learningObjective}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#C7A96B]/30 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-mono-tabular text-[#4A5568] flex items-center gap-2">
                    <span
                      className={
                        prog?.masteryStatus === 'practised'
                          ? 'text-[#2E4F3A] font-semibold'
                          : 'text-[#182235]'
                      }
                    >
                      {masteryLabel}
                    </span>
                    {prog && prog.bestScore > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{t('common.bestScore', {score: prog.bestScore})}</span>
                      </>
                    )}
                  </div>

                  <Link
                    to={`/books/foundations/${unit.id}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-[#111C30] text-[#F5EFE4] text-xs font-semibold hover:bg-[#192742] transition-colors"
                  >
                    <span>
                      {prog?.status === 'completed'
                        ? t('foundations.reviewUnit')
                        : t('foundations.openSanctum')}
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <ArchiveFooter />
    </div>
  );
}

export function LearningSanctumPage() {
  const {lessonId} = useParams<{lessonId: string}>();
  const navigate = useNavigate();
  const {
    profile,
    touchLessonAccess,
    completeLearningUnit,
    isBookmarked,
    toggleBookmark,
  } = useMargin();
  const {t, language} = useTranslation();

  const rawUnit = LEARNING_UNITS.find((u) => u.id === lessonId) ?? LEARNING_UNITS[0];
  const unitIndex = LEARNING_UNITS.findIndex((u) => u.id === rawUnit.id);
  const rawNextUnit = LEARNING_UNITS[unitIndex + 1] ?? null;

  const unit = getLocalizedUnit(language, rawUnit);
  const nextUnit = rawNextUnit ? getLocalizedUnit(language, rawNextUnit) : null;

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedExampleId, setSelectedExampleId] = useState<string>(
    rawUnit.examples[0]?.id ?? ''
  );
  const [inspectedExampleIds, setInspectedExampleIds] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [completionSummary, setCompletionSummary] = useState<{
    score: number;
    correctCount: number;
    shardsEarned: number;
    newlyDiscoveredIds: string[];
  } | null>(null);

  const soundEnabled = profile?.preferences.soundEnabled ?? true;

  useEffect(() => {
    setStep(1);
    setSelectedExampleId(rawUnit.examples[0]?.id ?? '');
    setInspectedExampleIds(rawUnit.examples[0] ? [rawUnit.examples[0].id] : []);
    setAnswers({});
    setRevealedHints({});
    setCompletionSummary(null);
    touchLessonAccess(rawUnit.id, 1);
  }, [rawUnit.id]);

  const handleInspectExample = (exId: string) => {
    setSelectedExampleId(exId);
    setInspectedExampleIds((prev) => (prev.includes(exId) ? prev : [...prev, exId]));
    playArchiveSound('open', soundEnabled);
  };

  const activeExample =
    unit.examples.find((e) => e.id === selectedExampleId) ?? unit.examples[0];

  const allQuestionsAnswered = unit.practiceQuestions.every((q) => Boolean(answers[q.id]));

  const evaluatePracticeAndGoFeedback = () => {
    setStep(4);
    touchLessonAccess(unit.id, 4);
  };

  const handleFinalizeUnit = () => {
    let correctCount = 0;
    unit.practiceQuestions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) correctCount += 1;
    });
    const score = Math.round((correctCount / unit.practiceQuestions.length) * 100);
    const result = completeLearningUnit({
      unitId: unit.id,
      score,
      connectorIds: unit.connectorIds,
    });
    setCompletionSummary({
      score,
      correctCount,
      shardsEarned: result.shardsEarned,
      newlyDiscoveredIds: result.newlyDiscoveredIds,
    });
    setStep(5);
  };

  const bookmarked = isBookmarked('lesson', unit.id);

  const stepLabels = [
    {num: 1, label: t('foundations.step1')},
    {num: 2, label: t('foundations.step2')},
    {num: 3, label: t('foundations.step3')},
    {num: 4, label: t('foundations.step4')},
    {num: 5, label: t('foundations.step5')},
  ] as const;

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <TopBar />

      <div className="relative flex-1 flex flex-col">
        <div
          className="fixed inset-0 top-16 pointer-events-none bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('/src/assets/images/learning_sanctum_desk_1796809359456.jpg')",
          }}
          aria-hidden="true"
        />

        <main className="relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 pb-8 md:py-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/books/foundations"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[#E4C88B] hover:underline"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>{t('foundations.allChapters')}</span>
            </Link>

            <button
              type="button"
              onClick={() => toggleBookmark('lesson', unit.id)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-md border border-[#C7A96B]/40 bg-[#192742] text-xs text-[#F5EFE4] hover:border-[#E4C88B] cursor-pointer"
            >
              <Bookmark size={13} fill={bookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
              <span>{bookmarked ? t('common.bookmarked') : t('foundations.bookmarkUnit')}</span>
            </button>
          </div>

          {/* 5-Step Sanctum Stepper */}
          <nav aria-label={t('foundations.stepsAria')} className="grid grid-cols-5 gap-1.5">
            {stepLabels.map((s) => {
              const active = step === s.num;
              const completed = step > s.num;
              return (
                <div
                  key={s.num}
                  className={`rounded-md border px-2 py-2 text-center text-xs font-medium ${
                    active
                      ? 'border-[#E4C88B] bg-[#192742] text-[#E4C88B]'
                      : completed
                        ? 'border-[#8FB39A]/50 bg-[#192742]/60 text-[#8FB39A]'
                        : 'border-[#C7A96B]/20 bg-[#111C30]/70 text-[#B8C2D4]'
                  }`}
                >
                  <span className="font-mono-tabular">{s.num}. </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
              );
            })}
          </nav>

          {/* Central Parchment Folio */}
          <article className="parchment-surface rounded-xl border border-[#C7A96B] shadow-2xl p-6 sm:p-8 space-y-6">
            <header className="border-b border-[#C7A96B]/35 pb-4 space-y-1">
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#7A5B21]">
                {t('common.unit')} {String(unit.unitNumber).padStart(2, '0')} · {unit.chapterTitle} ·{' '}
                {unit.difficulty}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#182235]">
                {unit.title}
              </h1>
              <p className="text-sm text-[#4A5568]">{unit.learningObjective}</p>
            </header>

            {step === 1 && (
              <div className="space-y-5">
                <section className="space-y-2">
                  <h2 className="font-display text-2xl font-semibold text-[#182235]">
                    {t('foundations.sec1Title')}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#182235]">
                    {unit.functionAndMeaning}
                  </p>
                </section>

                <section className="rounded-lg border border-[#C7A96B]/45 bg-[#E8DEC9]/65 p-4 space-y-2">
                  <h3 className="text-sm font-semibold text-[#182235]">
                    {t('foundations.keyUsageRules')}
                  </h3>
                  <ul className="list-disc pl-5 text-sm text-[#182235] space-y-1.5">
                    {unit.usageNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </section>

                {unit.concisenessPairs && unit.concisenessPairs.length > 0 && (
                  <section className="space-y-2.5">
                    <h3 className="text-sm font-semibold text-[#182235]">
                      {t('foundations.concisenessTitle')}
                    </h3>
                    <div className="sm:hidden space-y-2.5">
                      {unit.concisenessPairs.map((pair, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border border-[#C7A96B]/45 bg-white/80 p-3.5 text-xs space-y-1.5"
                        >
                          <p className="text-[#A62B21]">
                            <span className="font-semibold">{t('foundations.wordyLabel')}</span>{' '}
                            {pair.wordy}
                          </p>
                          <p className="text-[#2E4F3A]">
                            <span className="font-semibold">{t('foundations.conciseLabel')}</span>{' '}
                            {pair.concise}
                          </p>
                          <p className="text-[#4A5568]">{pair.example}</p>
                        </div>
                      ))}
                    </div>
                    <div className="hidden sm:block overflow-x-auto rounded-lg border border-[#C7A96B]/45">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#E8DEC9] text-[#182235]">
                          <tr>
                            <th className="p-2.5 font-semibold">{t('foundations.wordyCol')}</th>
                            <th className="p-2.5 font-semibold">{t('foundations.conciseCol')}</th>
                            <th className="p-2.5 font-semibold">{t('foundations.exampleCol')}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#C7A96B]/25 bg-white/70">
                          {unit.concisenessPairs.map((pair, idx) => (
                            <tr key={idx}>
                              <td className="p-2.5 text-[#A62B21]">{pair.wordy}</td>
                              <td className="p-2.5 font-semibold text-[#2E4F3A]">{pair.concise}</td>
                              <td className="p-2.5 text-[#4A5568]">{pair.example}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}

                <section className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#182235]">
                    {t('foundations.commonPitfalls')}
                  </h3>
                  <div className="space-y-2.5">
                    {unit.commonMistakes.map((m, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-[#C7A96B]/35 bg-white/75 p-3.5 text-sm space-y-1"
                      >
                        <p className="text-[#A62B21]">
                          <span className="font-semibold">{t('common.incorrect')}:</span> {m.wrong}
                        </p>
                        <p className="text-[#2E4F3A]">
                          <span className="font-semibold">{t('common.revised')}:</span> {m.right}
                        </p>
                        <p className="text-xs text-[#4A5568]">{m.why}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep(2);
                      touchLessonAccess(unit.id, 2);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742] cursor-pointer"
                  >
                    <span>{t('foundations.inspectExamples')}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-semibold text-[#182235]">
                    {t('foundations.sec2Title')}
                  </h2>
                  <p className="text-sm text-[#4A5568]">{t('foundations.sec2Desc')}</p>
                </div>

                <div className="space-y-3">
                  {unit.examples.map((ex) => {
                    const isSelected = activeExample?.id === ex.id;
                    const inspected = inspectedExampleIds.includes(ex.id);
                    return (
                      <div
                        key={ex.id}
                        className={`rounded-lg border p-4 transition-colors ${
                          isSelected
                            ? 'border-[#111C30] bg-white shadow-sm'
                            : 'border-[#C7A96B]/45 bg-white/60'
                        }`}
                      >
                        <p className="text-base leading-relaxed text-[#182235]">
                          {ex.sentenceBefore}{' '}
                          <button
                            type="button"
                            onClick={() => handleInspectExample(ex.id)}
                            className="inline-flex items-center px-2 py-0.5 rounded bg-[#111C30] text-[#E4C88B] font-semibold hover:bg-[#192742] cursor-pointer"
                          >
                            {ex.highlightedConnector}
                          </button>{' '}
                          {ex.sentenceAfter}
                        </p>
                        {language === 'id' && ex.translation && (
                          <p className="text-xs text-[#4A5568] italic mt-1.5">
                            {t('common.indonesianGloss')}: {ex.translation}
                          </p>
                        )}
                        <p className="text-xs text-[#4A5568] mt-2">
                          {inspected ? t('foundations.inspected') : t('foundations.tapHighlighted')}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {activeExample && (
                  <div className="rounded-lg border border-[#C7A96B] bg-[#E8DEC9]/75 p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono-tabular uppercase tracking-wider text-[#7A5B21] font-semibold">
                        {t('foundations.connectorAnalysis')} · {activeExample.functionLabel}
                      </span>
                      <Link
                        to={`/books/connection/${activeExample.connectorId}`}
                        className="text-xs font-medium text-[#111C30] underline"
                      >
                        {t('foundations.openInExplorer')}
                      </Link>
                    </div>
                    <p className="text-sm text-[#182235]">
                      <strong>{t('foundations.usageLabel')}</strong> {activeExample.usageNote}
                    </p>
                    <p className="text-sm text-[#182235]">
                      <strong>{t('foundations.punctuationLabel')}</strong>{' '}
                      {activeExample.punctuationNote}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2 rounded-md border border-[#C7A96B]/60 text-sm font-medium text-[#182235] hover:bg-[#E8DEC9] cursor-pointer"
                  >
                    {t('foundations.back')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(3);
                      touchLessonAccess(unit.id, 3);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742] cursor-pointer"
                  >
                    <span>
                      {t('foundations.beginPractice', {count: unit.practiceQuestions.length})}
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#182235]">
                      {t('foundations.sec3Title')}
                    </h2>
                    <p className="text-sm text-[#4A5568]">
                      {t('foundations.sec3Desc', {count: unit.practiceQuestions.length})}
                    </p>
                  </div>
                  <span className="text-xs font-mono-tabular text-[#7A5B21]">
                    {t('foundations.answeredRatio', {
                      answered: Object.keys(answers).length,
                      total: unit.practiceQuestions.length,
                    })}
                  </span>
                </div>

                <div className="space-y-5">
                  {unit.practiceQuestions.map((q, idx) => {
                    const selected = answers[q.id];
                    const showHint = revealedHints[q.id];
                    return (
                      <fieldset
                        key={q.id}
                        className="rounded-lg border border-[#C7A96B]/50 bg-white/80 p-4 space-y-3"
                      >
                        <legend className="text-xs font-mono-tabular uppercase tracking-wider text-[#7A5B21] px-1">
                          {t('foundations.questionLegend', {num: idx + 1, level: q.levelLabel})}
                        </legend>
                        <p className="text-sm font-semibold text-[#182235]">{q.prompt}</p>
                        <p className="text-sm bg-[#F3EBDD] rounded p-3 border border-[#C7A96B]/30 text-[#182235]">
                          {q.sentence}
                        </p>

                        <div className="space-y-2">
                          {q.options.map((option) => {
                            const active = selected === option;
                            const displayLabel = getOptionDisplayLabel(option, q.optionLabels);
                            return (
                              <label
                                key={option}
                                className={`flex items-center gap-2.5 p-3 rounded-md border text-sm cursor-pointer transition-colors ${
                                  active
                                    ? 'border-[#111C30] bg-[#E8DEC9] font-medium text-[#182235]'
                                    : 'border-[#C7A96B]/35 bg-white hover:bg-[#F3EBDD]/60 text-[#182235]'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={q.id}
                                  value={option}
                                  checked={active}
                                  onChange={() =>
                                    setAnswers((prev) => ({...prev, [q.id]: option}))
                                  }
                                  className="accent-[#111C30]"
                                />
                                <span>{displayLabel}</span>
                              </label>
                            );
                          })}
                        </div>

                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedHints((prev) => ({...prev, [q.id]: !prev[q.id]}))
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A5B21] hover:underline cursor-pointer"
                          >
                            <Lightbulb size={13} aria-hidden="true" />
                            <span>{showHint ? t('common.hideHint') : t('common.showHint')}</span>
                          </button>
                          {showHint && (
                            <p className="mt-1.5 text-xs text-[#4A5568] bg-[#E8DEC9]/60 p-2.5 rounded">
                              {q.hint}
                            </p>
                          )}
                        </div>
                      </fieldset>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2 rounded-md border border-[#C7A96B]/60 text-sm font-medium text-[#182235] hover:bg-[#E8DEC9] cursor-pointer"
                  >
                    {t('foundations.backToExamples')}
                  </button>
                  <button
                    type="button"
                    disabled={!allQuestionsAnswered}
                    onClick={evaluatePracticeAndGoFeedback}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>{t('foundations.checkAnswers')}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#182235]">
                    {t('foundations.sec4Title')}
                  </h2>
                  <p className="text-sm text-[#4A5568]">{t('foundations.sec4Desc')}</p>
                </div>

                <div className="space-y-3.5">
                  {unit.practiceQuestions.map((q, idx) => {
                    const picked = answers[q.id];
                    const isCorrect = picked === q.correctAnswer;
                    const pickedDisplay = getOptionDisplayLabel(picked ?? '', q.optionLabels);
                    const expectedDisplay = getOptionDisplayLabel(q.correctAnswer, q.optionLabels);
                    return (
                      <div
                        key={q.id}
                        className={`rounded-lg border p-4 space-y-2 ${
                          isCorrect
                            ? 'border-[#2E4F3A]/45 bg-[#2E4F3A]/5'
                            : 'border-[#A62B21]/45 bg-[#A62B21]/5'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono-tabular font-semibold">
                            {t('foundations.questionLabel', {num: idx + 1})}
                          </span>
                          <span
                            className={`text-xs font-semibold ${
                              isCorrect ? 'text-[#2E4F3A]' : 'text-[#A62B21]'
                            }`}
                          >
                            {isCorrect ? t('common.correct') : t('common.needsReview')}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#182235]">{q.sentence}</p>
                        <p className="text-xs text-[#4A5568]">
                          {t('common.yourAnswer')}:{' '}
                          <strong className="text-[#182235]">{pickedDisplay}</strong> ·{' '}
                          {t('common.expected')}:{' '}
                          <strong className="text-[#2E4F3A]">{expectedDisplay}</strong>
                        </p>
                        <p className="text-sm text-[#182235] bg-white/80 rounded p-2.5 border border-[#C7A96B]/25">
                          <strong>{t('common.reason')}:</strong> {q.reason}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#C7A96B]/60 text-sm font-medium text-[#182235] hover:bg-[#E8DEC9] cursor-pointer"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>{t('foundations.retryPractice')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleFinalizeUnit}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742] cursor-pointer"
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{t('foundations.completeAndClaim')}</span>
                  </button>
                </div>
              </div>
            )}

            {step === 5 && completionSummary && (
              <div className="space-y-6">
                <div className="rounded-xl border border-[#C7A96B] bg-[#111C30] text-[#F5EFE4] p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#E4C88B] text-xs uppercase tracking-wider">
                    <Sparkles size={15} aria-hidden="true" />
                    <span>{t('foundations.unitRecorded')}</span>
                  </div>
                  <h2 className="font-display text-3xl font-semibold">
                    {t('foundations.unitCompletedHeading', {title: unit.title})}
                  </h2>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-mono-tabular pt-1">
                    <span>
                      {t('foundations.scoreLabel')}{' '}
                      <strong className="text-[#E4C88B]">{completionSummary.score}%</strong> (
                      {completionSummary.correctCount}/{unit.practiceQuestions.length})
                    </span>
                    <span>
                      {t('foundations.shardsEarnedLabel')}{' '}
                      <strong className="text-[#E4C88B]">+{completionSummary.shardsEarned}</strong>
                    </span>
                    <span>
                      {t('foundations.masteryLabel')}{' '}
                      <strong className="text-[#8FB39A]">
                        {completionSummary.score >= 70
                          ? t('common.practised')
                          : t('common.inProgress')}
                      </strong>
                    </span>
                  </div>
                </div>

                {completionSummary.newlyDiscoveredIds.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-[#182235]">
                      {t('foundations.newlyUnlocked')}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {completionSummary.newlyDiscoveredIds.map((cId) => {
                        const entry = CONNECTORS_CATALOG.find((c) => c.id === cId);
                        if (!entry) return null;
                        return (
                          <Link
                            key={cId}
                            to={`/books/connection/${cId}`}
                            className="px-3 py-1.5 rounded-md border border-[#C7A96B] bg-[#E8DEC9] text-xs font-semibold text-[#182235] hover:bg-[#C7A96B]/30"
                          >
                            {entry.word}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#C7A96B]/30">
                  <Link
                    to="/books/foundations"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#C7A96B]/60 text-sm font-medium text-[#182235] hover:bg-[#E8DEC9]"
                  >
                    <HelpCircle size={14} aria-hidden="true" />
                    <span>{t('foundations.all12Units')}</span>
                  </Link>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => navigate('/books/writers-challenge')}
                      className="px-4 py-2 rounded-md border border-[#111C30]/40 text-sm font-medium text-[#182235] hover:bg-[#E8DEC9] cursor-pointer"
                    >
                      {t('foundations.tryTrials')}
                    </button>
                    {nextUnit && (
                      <button
                        type="button"
                        onClick={() => navigate(`/books/foundations/${nextUnit.id}`)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742] cursor-pointer"
                      >
                        <span>
                          {t('foundations.nextUnit', {
                            num: String(nextUnit.unitNumber).padStart(2, '0'),
                          })}
                        </span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </article>
        </main>
      </div>

      <ArchiveFooter />
    </div>
  );
}
