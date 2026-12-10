import {useEffect, useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Lightbulb,
  Save,
  Shield,
  Sparkles,
} from 'lucide-react';
import {TopBar} from '@/src/components/TopBar';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {useMargin} from '@/src/context/MarginContext';
import {TRIALS_CATALOG} from '@/src/data/trials';
import {useTranslation} from '@/src/i18n/useTranslation';
import {getLocalizedTrial} from '@/src/i18n/contentSelectors';
import type {ChallengeAttemptDoc} from '@/src/types/margin';

export function WritersChallengeIndexPage() {
  const {lessonProgress, challengeAttempts, bookProgress} = useMargin();
  const {t, language} = useTranslation();
  const clearedIds = bookProgress['writers-challenge']?.completedModuleIds ?? [];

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
              {t('challenge.eyebrow')}
            </p>
            <h1 className="archive-display-title font-display font-semibold text-[#F5EFE4] mt-1">
              {t('challenge.title')}
            </h1>
          </div>

          <span className="text-sm font-mono-tabular text-[#E4C88B]">
            {t('challenge.clearedCount', {
              done: clearedIds.length,
              total: TRIALS_CATALOG.length,
            })}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRIALS_CATALOG.map((rawTrial) => {
            const trial = getLocalizedTrial(language, rawTrial);
            const prog = lessonProgress[trial.id];
            const draftsCount = challengeAttempts.filter(
              (a) => a.challengeId === trial.id && a.status === 'draft'
            ).length;
            const passed = clearedIds.includes(trial.id) || prog?.status === 'completed';

            return (
              <div
                key={trial.id}
                className="parchment-surface rounded-xl border border-[#C7A96B] p-5 flex flex-col justify-between gap-4 shadow-md"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular text-[#7A5B21]">
                    <span>
                      {trial.trialNumber} · {trial.difficulty}
                    </span>
                    <span>
                      {t('challenge.cardMeta', {
                        score: trial.passingScore,
                        shards: trial.shardsReward,
                      })}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#182235]">
                    {trial.title}
                  </h2>
                  <p className="text-xs font-medium text-[#4A5568]">{trial.subtitle}</p>
                  <p className="text-sm text-[#182235] leading-relaxed">{trial.description}</p>
                </div>

                <div className="pt-3 border-t border-[#C7A96B]/30 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-mono-tabular text-[#4A5568] flex items-center gap-2">
                    <span className={passed ? 'text-[#2E4F3A] font-semibold' : 'text-[#182235]'}>
                      {passed
                        ? t('challenge.statusCleared')
                        : draftsCount > 0
                          ? t('challenge.statusDraft')
                          : prog?.attemptsCount
                            ? t('challenge.statusAttempted')
                            : t('challenge.statusReady')}
                    </span>
                    {prog && prog.bestScore > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{t('common.bestScore', {score: prog.bestScore})}</span>
                      </>
                    )}
                  </div>

                  <Link
                    to={`/books/writers-challenge/${trial.id}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-[#111C30] text-[#F5EFE4] text-xs font-semibold hover:bg-[#192742]"
                  >
                    <Shield size={13} aria-hidden="true" />
                    <span>
                      {passed ? t('challenge.replayTrial') : t('challenge.enterChamber')}
                    </span>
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

export function TrialChamberPage() {
  const {trialId} = useParams<{trialId: string}>();
  const navigate = useNavigate();
  const {challengeAttempts, saveTrialDraft, submitTrialAttempt} = useMargin();
  const {t, language} = useTranslation();

  const rawTrial = TRIALS_CATALOG.find((tItem) => tItem.id === trialId) ?? TRIALS_CATALOG[0];
  const trialIndex = TRIALS_CATALOG.findIndex((tItem) => tItem.id === rawTrial.id);
  const rawNextTrial = TRIALS_CATALOG[trialIndex + 1] ?? null;

  const trial = getLocalizedTrial(language, rawTrial);
  const nextTrial = rawNextTrial ? getLocalizedTrial(language, rawNextTrial) : null;

  const existingDraft = challengeAttempts.find(
    (a) => a.challengeId === rawTrial.id && a.status === 'draft'
  );

  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [responseText, setResponseText] = useState<string>('');
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [draftNotice, setDraftNotice] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<{
    attempt: ChallengeAttemptDoc;
    passed: boolean;
    shardsEarned: number;
  } | null>(null);

  useEffect(() => {
    setSubmissionResult(null);
    setDraftNotice(null);
    setShowHint({});
    if (existingDraft) {
      setAnswers(existingDraft.answers);
      setResponseText(existingDraft.responseText ?? '');
      return;
    }
    if (rawTrial.trialType === 'fragmented_passage' && rawTrial.passageTask) {
      setAnswers({order: rawTrial.passageTask.sentences.map((s) => s.id)});
      setResponseText('');
    } else if (rawTrial.trialType === 'writing_lab') {
      setAnswers({selfCheck: []});
      setResponseText('');
    } else {
      setAnswers({});
      setResponseText('');
    }
  }, [rawTrial.id]);

  const movePassageSentence = (index: number, delta: -1 | 1) => {
    const current = Array.isArray(answers['order']) ? [...(answers['order'] as string[])] : [];
    const target = index + delta;
    if (target < 0 || target >= current.length) return;
    const temp = current[index];
    current[index] = current[target];
    current[target] = temp;
    setAnswers((prev) => ({...prev, order: current}));
  };

  const toggleSelfCheck = (canonicalItem: string) => {
    const current = Array.isArray(answers['selfCheck']) ? (answers['selfCheck'] as string[]) : [];
    const next = current.includes(canonicalItem)
      ? current.filter((x) => x !== canonicalItem)
      : [...current, canonicalItem];
    setAnswers((prev) => ({...prev, selfCheck: next}));
  };

  const handleSaveDraft = () => {
    saveTrialDraft({
      trial: rawTrial,
      answers,
      responseText: rawTrial.trialType === 'writing_lab' ? responseText : null,
    });
    setDraftNotice(t('challenge.draftSavedNotice'));
  };

  const handleSubmit = () => {
    const res = submitTrialAttempt({
      trial: rawTrial,
      answers,
      responseText: rawTrial.trialType === 'writing_lab' ? responseText : null,
    });
    if (res) {
      setSubmissionResult({
        attempt: res.attempt,
        passed: res.passed,
        shardsEarned: res.shardsEarned,
      });
    }
  };

  const canSubmit = (() => {
    if (rawTrial.questions) {
      return rawTrial.questions.every((q) => typeof answers[q.id] === 'string' && answers[q.id]);
    }
    if (rawTrial.passageTask) {
      return rawTrial.passageTask.blanks.every(
        (b) => typeof answers[b.id] === 'string' && answers[b.id]
      );
    }
    if (rawTrial.writingLabTask) {
      return (
        rawTrial.writingLabTask.blanks.every(
          (b) => typeof answers[b.id] === 'string' && answers[b.id]
        ) && responseText.trim().length >= 15
      );
    }
    return false;
  })();

  const rawSelfCheckItems = rawTrial.writingLabTask?.selfCheckItems ?? [];

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <TopBar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 pb-8 md:py-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/books/writers-challenge"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[#E4C88B] hover:underline"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{t('challenge.backToChamber')}</span>
          </Link>
          <span className="text-xs font-mono-tabular text-[#B8C2D4]">
            {t('challenge.thresholdHeader', {
              score: trial.passingScore,
              shards: trial.shardsReward,
            })}
          </span>
        </div>

        <article className="parchment-surface rounded-xl border border-[#C7A96B] shadow-2xl p-5 sm:p-8 space-y-6">
          <header className="border-b border-[#C7A96B]/35 pb-4 space-y-1">
            <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#7A5B21]">
              {trial.trialNumber} · {trial.difficulty}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#182235]">
              {trial.title}
            </h1>
            <p className="text-sm text-[#4A5568]">{trial.description}</p>
          </header>

          {draftNotice && (
            <div role="status" className="rounded-md border border-[#2E4F3A]/40 bg-[#2E4F3A]/10 px-4 py-2.5 text-xs font-medium text-[#2E4F3A]">
              {draftNotice}
            </div>
          )}

          {/* Standard Question Trials */}
          {trial.questions && (
            <div className="space-y-5">
              {trial.questions.map((q, idx) => {
                const picked = answers[q.id];
                const hintOpen = Boolean(showHint[q.id]);
                const isCorrect = submissionResult && picked === q.correctAnswer;
                return (
                  <fieldset
                    key={q.id}
                    className="rounded-lg border border-[#C7A96B]/50 bg-white/80 p-4 space-y-3"
                  >
                    <legend className="text-xs font-mono-tabular uppercase tracking-wider text-[#7A5B21] px-1">
                      {t('challenge.taskLabel', {num: idx + 1})}
                    </legend>
                    <p className="text-sm font-semibold text-[#182235]">{q.prompt}</p>
                    <p className="text-sm bg-[#F3EBDD] rounded p-3 border border-[#C7A96B]/30 text-[#182235]">
                      {q.sentence}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt) => (
                        <label
                          key={opt}
                          className={`flex items-center gap-2.5 p-3 rounded-md border text-sm cursor-pointer ${
                            picked === opt
                              ? 'border-[#111C30] bg-[#E8DEC9] font-medium'
                              : 'border-[#C7A96B]/35 bg-white hover:bg-[#F3EBDD]/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={opt}
                            checked={picked === opt}
                            onChange={() =>
                              setAnswers((prev) => ({...prev, [q.id]: opt}))
                            }
                            className="accent-[#111C30]"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setShowHint((prev) => ({...prev, [q.id]: !prev[q.id]}))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A5B21] hover:underline cursor-pointer"
                    >
                      <Lightbulb size={13} aria-hidden="true" />
                      <span>{hintOpen ? t('common.hideHint') : t('common.showHint')}</span>
                    </button>
                    {hintOpen && (
                      <p className="text-xs text-[#4A5568] bg-[#E8DEC9]/65 p-2.5 rounded">
                        {q.hint}
                      </p>
                    )}

                    {submissionResult && (
                      <div
                        className={`rounded-md border p-3 text-xs space-y-1 ${
                          isCorrect
                            ? 'border-[#2E4F3A]/45 bg-[#2E4F3A]/10 text-[#182235]'
                            : 'border-[#A62B21]/45 bg-[#A62B21]/10 text-[#182235]'
                        }`}
                      >
                        <p className="font-semibold">
                          {isCorrect
                            ? t('common.correct')
                            : t('challenge.expectedAnswer', {answer: q.correctAnswer})}
                        </p>
                        <p className="text-[#4A5568]">{q.reason}</p>
                      </div>
                    )}
                  </fieldset>
                );
              })}
            </div>
          )}

          {/* Trial III: Accessible Fragmented Passage Ordering */}
          {trial.trialType === 'fragmented_passage' && trial.passageTask && (
            <div className="space-y-6">
              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-[#182235]">
                    {t('challenge.partATitle')}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setShowHint((prev) => ({...prev, passage: !prev.passage}))
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#7A5B21] hover:underline cursor-pointer"
                  >
                    <Lightbulb size={13} aria-hidden="true" />
                    <span>{showHint['passage'] ? t('common.hideHint') : t('common.showHint')}</span>
                  </button>
                </div>
                {showHint['passage'] && (
                  <p className="text-xs text-[#4A5568] bg-[#E8DEC9]/75 p-3 rounded">
                    {trial.passageTask.hint}
                  </p>
                )}

                <ol className="space-y-2.5">
                  {(Array.isArray(answers['order']) ? (answers['order'] as string[]) : []).map(
                    (sentId, idx, arr) => {
                      const sentenceObj = trial.passageTask!.sentences.find(
                        (s) => s.id === sentId
                      );
                      if (!sentenceObj) return null;
                      const gloss = trial.passageTask!.sentenceTranslations?.[sentId];
                      return (
                        <li
                          key={sentId}
                          className="rounded-lg border border-[#C7A96B]/55 bg-white p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3">
                            <span className="font-mono-tabular text-xs font-semibold text-[#7A5B21] mt-0.5">
                              {idx + 1}.
                            </span>
                            <div>
                              <p className="text-sm text-[#182235]">{sentenceObj.text}</p>
                              {language === 'id' && gloss && (
                                <p className="text-xs text-[#4A5568] italic mt-1">
                                  {t('common.indonesianGloss')}: {gloss}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => movePassageSentence(idx, -1)}
                              aria-label={t('challenge.moveUpAria', {num: idx + 1})}
                              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded border border-[#C7A96B]/45 hover:bg-[#E8DEC9] disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowUp size={15} />
                            </button>
                            <button
                              type="button"
                              disabled={idx === arr.length - 1}
                              onClick={() => movePassageSentence(idx, 1)}
                              aria-label={t('challenge.moveDownAria', {num: idx + 1})}
                              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded border border-[#C7A96B]/45 hover:bg-[#E8DEC9] disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowDown size={15} />
                            </button>
                          </div>
                        </li>
                      );
                    }
                  )}
                </ol>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#182235]">
                  {t('challenge.partBTitle')}
                </h2>
                {trial.passageTask.blanks.map((blank) => (
                  <div
                    key={blank.id}
                    className="rounded-lg border border-[#C7A96B]/50 bg-white/80 p-4 space-y-2.5"
                  >
                    <p className="text-sm font-medium text-[#182235]">{blank.prompt}</p>
                    <div className="flex flex-wrap gap-2">
                      {blank.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({...prev, [blank.id]: opt}))
                          }
                          className={`px-3.5 py-2 rounded-md border text-xs font-semibold cursor-pointer ${
                            answers[blank.id] === opt
                              ? 'border-[#111C30] bg-[#111C30] text-[#E4C88B]'
                              : 'border-[#C7A96B]/50 bg-white text-[#182235] hover:bg-[#E8DEC9]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {submissionResult && (
                      <p className="text-xs text-[#4A5568] pt-1">
                        {t('common.expected')}:{' '}
                        <strong className="text-[#2E4F3A]">{blank.correctAnswer}</strong> —{' '}
                        {blank.reason}
                      </p>
                    )}
                  </div>
                ))}
              </section>
            </div>
          )}

          {/* Writing Lab */}
          {trial.trialType === 'writing_lab' && trial.writingLabTask && (
            <div className="space-y-6">
              <section className="rounded-lg border border-[#C7A96B]/50 bg-white/85 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-[#182235]">
                    {t('challenge.labPartATitle')}
                  </h2>
                  <span className="text-xs font-mono-tabular text-[#7A5B21]">
                    {trial.writingLabTask.topic}
                  </span>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#182235]">
                  {trial.writingLabTask.passageSegments[0]}
                  <strong className="px-2 py-0.5 rounded bg-[#E8DEC9] text-[#111C30]">
                    [{(answers['wl-b1'] as string) || t('challenge.blankLabel', {num: 1})}]
                  </strong>
                  {trial.writingLabTask.passageSegments[1]}
                  <strong className="px-2 py-0.5 rounded bg-[#E8DEC9] text-[#111C30]">
                    [{(answers['wl-b2'] as string) || t('challenge.blankLabel', {num: 2})}]
                  </strong>
                  {trial.writingLabTask.passageSegments[2]}
                  <strong className="px-2 py-0.5 rounded bg-[#E8DEC9] text-[#111C30]">
                    [{(answers['wl-b3'] as string) || t('challenge.blankLabel', {num: 3})}]
                  </strong>
                  {trial.writingLabTask.passageSegments[3]}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {trial.writingLabTask.blanks.map((b, i) => (
                    <div key={b.id} className="space-y-1.5">
                      <label
                        htmlFor={b.id}
                        className="block text-xs font-mono-tabular font-semibold text-[#7A5B21]"
                      >
                        {t('challenge.blankLabel', {num: i + 1})}
                      </label>
                      <select
                        id={b.id}
                        value={(answers[b.id] as string) || ''}
                        onChange={(e) =>
                          setAnswers((prev) => ({...prev, [b.id]: e.target.value}))
                        }
                        className="w-full px-3 py-2 rounded-md border border-[#C7A96B]/60 bg-white text-sm text-[#182235]"
                      >
                        <option value="">{t('challenge.chooseConnector')}</option>
                        {b.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {submissionResult && (
                        <p className="text-[11px] text-[#4A5568]">
                          {t('challenge.keyLabel')} <strong>{b.correctAnswer}</strong> — {b.reason}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-[#182235]">
                    {t('challenge.labPartBTitle')}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => ({...prev, wl: !prev.wl}))}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#7A5B21] hover:underline cursor-pointer"
                  >
                    <Lightbulb size={13} aria-hidden="true" />
                    <span>{showHint['wl'] ? t('common.hideHint') : t('common.showHint')}</span>
                  </button>
                </div>
                <p className="text-sm text-[#4A5568]">{trial.writingLabTask.writingPrompt}</p>
                {showHint['wl'] && (
                  <p className="text-xs text-[#4A5568] bg-[#E8DEC9]/75 p-2.5 rounded">
                    {trial.writingLabTask.hint}
                  </p>
                )}

                <label htmlFor="writing-lab-textarea" className="sr-only">
                  {t('challenge.textareaAria')}
                </label>
                <textarea
                  id="writing-lab-textarea"
                  rows={4}
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  placeholder={t('challenge.textareaPlaceholder')}
                  className="w-full p-3.5 rounded-lg border border-[#C7A96B]/60 bg-white text-sm text-[#182235]"
                />

                <div className="rounded-lg border border-[#C7A96B]/40 bg-[#E8DEC9]/55 p-4 space-y-2">
                  <p className="text-xs font-semibold text-[#182235]">
                    {t('challenge.selfCheckTitle')}
                  </p>
                  {trial.writingLabTask.selfCheckItems.map((itemLabel, idx) => {
                    const canonicalItem = rawSelfCheckItems[idx] ?? itemLabel;
                    const checked =
                      Array.isArray(answers['selfCheck']) &&
                      (answers['selfCheck'] as string[]).includes(canonicalItem);
                    return (
                      <label
                        key={canonicalItem}
                        className="flex items-start gap-2.5 text-xs text-[#182235] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSelfCheck(canonicalItem)}
                          className="mt-0.5 accent-[#111C30]"
                        />
                        <span>{itemLabel}</span>
                      </label>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {submissionResult && (
            <div className="rounded-xl border border-[#C7A96B] bg-[#111C30] text-[#F5EFE4] p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#E4C88B]">
                <Sparkles size={14} aria-hidden="true" />
                <span>
                  {submissionResult.passed
                    ? t('challenge.trialCleared')
                    : t('challenge.trialEvaluated')}
                </span>
              </div>
              <p className="font-display text-2xl font-semibold">
                {t('challenge.scoreSummary', {
                  score: submissionResult.attempt.score,
                  correct: submissionResult.attempt.correctCount,
                  total: submissionResult.attempt.totalQuestions,
                  shards: submissionResult.shardsEarned,
                })}
              </p>
              <p className="text-xs text-[#B8C2D4]">
                {submissionResult.passed
                  ? t('challenge.passedBenchmark', {score: trial.passingScore})
                  : t('challenge.retryBenchmark', {score: trial.passingScore})}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#C7A96B]/30">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md border border-[#C7A96B]/60 text-xs font-semibold text-[#182235] hover:bg-[#E8DEC9] cursor-pointer"
            >
              <Save size={14} aria-hidden="true" />
              <span>{t('challenge.saveDraft')}</span>
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!canSubmit}
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>
                  {submissionResult ? t('challenge.resubmitTrial') : t('challenge.submitTrial')}
                </span>
              </button>

              {submissionResult?.passed && nextTrial && (
                <button
                  type="button"
                  onClick={() => navigate(`/books/writers-challenge/${nextTrial.id}`)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-md bg-[#C7A96B] text-[#111C30] text-sm font-semibold hover:bg-[#E4C88B] cursor-pointer"
                >
                  <span>{t('challenge.nextTrial', {num: nextTrial.trialNumber})}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </article>
      </main>

      <ArchiveFooter />
    </div>
  );
}
