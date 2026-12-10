import {useEffect, useMemo, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  Search,
  Sparkles,
} from 'lucide-react';
import {TopBar} from '@/src/components/TopBar';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {useMargin} from '@/src/context/MarginContext';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {useTranslation} from '@/src/i18n/useTranslation';
import {
  getCategoryLabel,
  getGrammarLabel,
  getLocalizedConnector,
  getOptionDisplayLabel,
} from '@/src/i18n/contentSelectors';
import type {ConnectorCategory} from '@/src/types/margin';

const CATEGORIES: ('All' | 'Discovered' | ConnectorCategory)[] = [
  'All',
  'Discovered',
  'Addition',
  'Comparison',
  'Contrast & Alternatives',
  'Cause & Effect',
  'Sequencing',
  'Examples & Clarification',
  'Emphasis & Rephrasing',
  'Summary & Conclusion',
  'Conjunctions',
];

export function ConnectionIndexPage() {
  const {collections, isBookmarked, toggleBookmark} = useMargin();
  const {t, language} = useTranslation();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Discovered' | ConnectorCategory>('All');

  const discoveredSet = useMemo(() => {
    const ids = new Set<string>();
    Object.values(collections).forEach((item) => {
      if (item.itemType === 'connector') ids.add(item.targetId);
    });
    return ids;
  }, [collections]);

  const localizedEntries = useMemo(
    () =>
      CONNECTORS_CATALOG.map((raw) => ({
        raw,
        loc: getLocalizedConnector(language, raw),
      })),
    [language]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedEntries
      .filter(({raw, loc}) => {
        if (activeCategory === 'Discovered' && !discoveredSet.has(raw.id)) return false;
        if (
          activeCategory !== 'All' &&
          activeCategory !== 'Discovered' &&
          raw.primaryCategory !== activeCategory
        ) {
          return false;
        }
        if (!q) return true;
        const localizedCategory = getCategoryLabel(language, raw.primaryCategory).toLowerCase();
        return (
          raw.word.toLowerCase().includes(q) ||
          raw.meaning.toLowerCase().includes(q) ||
          raw.subFunction.toLowerCase().includes(q) ||
          raw.primaryCategory.toLowerCase().includes(q) ||
          loc.meaning.toLowerCase().includes(q) ||
          loc.subFunction.toLowerCase().includes(q) ||
          localizedCategory.includes(q)
        );
      })
      .map((item) => item.loc);
  }, [query, activeCategory, discoveredSet, localizedEntries, language]);

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <TopBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 pb-8 md:py-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C7A96B]/20 pb-5">
          <div>
            <Link to="/archive" className="text-xs text-[#E4C88B] hover:underline">
              &larr; {t('common.backToArchive')}
            </Link>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B8C2D4] mt-2">
              {t('connection.eyebrow')}
            </p>
            <h1 className="archive-display-title font-display font-semibold text-[#F5EFE4] mt-1">
              {t('connection.title')}
            </h1>
          </div>

          <p className="text-sm font-mono-tabular text-[#E4C88B]">
            {t('connection.discoveredCount', {
              done: discoveredSet.size,
              total: CONNECTORS_CATALOG.length,
            })}
          </p>
        </div>

        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A5568]"
              aria-hidden="true"
            />
            <label htmlFor="connector-search" className="sr-only">
              {t('connection.searchLabel')}
            </label>
            <input
              id="connector-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('connection.searchPlaceholder')}
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-lg border border-[#C7A96B]/50 bg-[#F3EBDD] text-[#182235] text-sm placeholder:text-[#4A5568] focus:outline-none focus:ring-2 focus:ring-[#E4C88B]"
            />
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label={t('connection.filterAria')}
          >
            {CATEGORIES.map((cat) => {
              const label =
                cat === 'All'
                  ? t('connection.catAll')
                  : cat === 'Discovered'
                    ? t('connection.catDiscovered')
                    : getCategoryLabel(language, cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'border-[#E4C88B] bg-[#192742] text-[#E4C88B]'
                      : 'border-[#C7A96B]/25 text-[#B8C2D4] hover:text-[#F5EFE4]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#C7A96B]/30 bg-[#192742]/60 p-8 text-center space-y-2">
            <p className="font-display text-2xl text-[#F5EFE4]">{t('connection.emptyTitle')}</p>
            <p className="text-sm text-[#B8C2D4]">{t('connection.emptyDesc')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((entry) => {
              const discovered = discoveredSet.has(entry.id);
              const bookmarked = isBookmarked('connector', entry.id);
              return (
                <div
                  key={entry.id}
                  className="parchment-surface rounded-xl border border-[#C7A96B] p-5 flex flex-col justify-between gap-4 shadow-md"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-mono-tabular text-[#7A5B21]">
                        {getCategoryLabel(language, entry.primaryCategory)} ·{' '}
                        {getGrammarLabel(language, entry.grammarStructure)}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleBookmark('connector', entry.id)}
                        aria-label={
                          bookmarked
                            ? `${t('common.bookmarked')}: ${entry.word}`
                            : `${t('common.bookmark')}: ${entry.word}`
                        }
                        className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded hover:bg-[#E8DEC9] cursor-pointer shrink-0 -mt-1 -mr-1 ${
                          bookmarked ? 'text-[#7A5B21]' : 'text-[#4A5568]'
                        }`}
                      >
                        <Bookmark size={15} fill={bookmarked ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <h2 className="font-display text-2xl font-semibold text-[#182235]">
                      {entry.word}
                    </h2>
                    <p className="text-xs font-medium text-[#4A5568]">{entry.subFunction}</p>
                    <p className="text-sm text-[#182235] leading-relaxed">{entry.meaning}</p>
                  </div>

                  <div className="pt-3 border-t border-[#C7A96B]/30 flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-mono-tabular ${
                        discovered ? 'text-[#2E4F3A] font-semibold' : 'text-[#4A5568]'
                      }`}
                    >
                      {discovered ? t('common.unlocked') : t('connection.notUnlockedYet')}
                    </span>

                    <Link
                      to={`/books/connection/${entry.id}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-xs font-semibold hover:bg-[#192742]"
                    >
                      <span>{t('common.inspect')}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <ArchiveFooter />
    </div>
  );
}

export function ConnectorDetailPage() {
  const {connectorId} = useParams<{connectorId: string}>();
  const {collections, isBookmarked, toggleBookmark, discoverConnector} = useMargin();
  const {t, language} = useTranslation();

  const rawEntry =
    CONNECTORS_CATALOG.find((c) => c.id === connectorId) ?? CONNECTORS_CATALOG[0];
  const entry = getLocalizedConnector(language, rawEntry);

  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setSelectedAnswer('');
    setChecked(false);
    setShowHint(false);
  }, [rawEntry.id]);

  const isDiscovered = Boolean(collections[`conn_${entry.id}`]);
  const bookmarked = isBookmarked('connector', entry.id);

  const handleQuickCheck = () => {
    setChecked(true);
    if (selectedAnswer === entry.quickCheck.correctAnswer) {
      discoverConnector(entry.id, 5);
    }
  };

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <TopBar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 pb-8 md:py-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/books/connection"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[#E4C88B] hover:underline"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{t('connection.backToExplorer')}</span>
          </Link>

          <button
            type="button"
            onClick={() => toggleBookmark('connector', entry.id)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-md border border-[#C7A96B]/40 bg-[#192742] text-xs text-[#F5EFE4] hover:border-[#E4C88B] cursor-pointer"
          >
            <Bookmark size={13} fill={bookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
            <span>{bookmarked ? t('common.bookmarked') : t('connection.bookmarkConnector')}</span>
          </button>
        </div>

        <article className="parchment-surface rounded-xl border border-[#C7A96B] shadow-2xl p-6 sm:p-8 space-y-6">
          <header className="border-b border-[#C7A96B]/35 pb-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-[#7A5B21]">
              <span>
                {getCategoryLabel(language, entry.primaryCategory)} ·{' '}
                {getGrammarLabel(language, entry.grammarStructure)} ·{' '}
                {entry.formality === 'academic_formal'
                  ? t('connection.academicFormal')
                  : t('connection.neutralAcademic')}
              </span>
              <span className={isDiscovered ? 'text-[#2E4F3A] font-semibold' : 'text-[#4A5568]'}>
                {isDiscovered ? t('connection.inCollection') : t('connection.passQuickCheck')}
              </span>
            </div>
            <h1 className="font-display text-4xl font-semibold text-[#182235]">{entry.word}</h1>
            <p className="text-sm font-medium text-[#4A5568]">{entry.subFunction}</p>
            <p className="text-base text-[#182235] leading-relaxed pt-1">{entry.meaning}</p>
          </header>

          <section className="rounded-lg border border-[#C7A96B]/45 bg-[#E8DEC9]/65 p-4 space-y-1.5">
            <h2 className="text-sm font-semibold text-[#182235]">
              {t('connection.grammarRuleTitle')}
            </h2>
            <p className="text-sm text-[#182235]">{entry.punctuationRule}</p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#182235]">
              {t('connection.academicExamplesTitle')}
            </h2>
            {entry.examples.map((ex, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[#C7A96B]/35 bg-white/80 p-4 space-y-1.5"
              >
                <p className="text-base text-[#182235] leading-relaxed">
                  {ex.before}{' '}
                  <strong className="px-1.5 py-0.5 rounded bg-[#111C30] text-[#E4C88B]">
                    {ex.connector}
                  </strong>{' '}
                  {ex.after}
                </p>
                {language === 'id' && ex.translation && (
                  <p className="text-xs text-[#4A5568] italic">
                    {t('common.indonesianGloss')}: {ex.translation}
                  </p>
                )}
                <p className="text-xs text-[#4A5568]">{ex.contextNote}</p>
              </div>
            ))}
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#182235]">
              {t('connection.commonMistakeTitle')}
            </h2>
            <div className="rounded-lg border border-[#C7A96B]/40 bg-white/80 p-4 space-y-1.5 text-sm">
              <p className="text-[#A62B21]">
                <strong>{t('common.incorrect')}:</strong> {entry.commonMistake.incorrect}
              </p>
              <p className="text-[#2E4F3A]">
                <strong>{t('common.corrected')}:</strong> {entry.commonMistake.corrected}
              </p>
              <p className="text-xs text-[#4A5568] pt-1">{entry.commonMistake.explanation}</p>
            </div>
          </section>

          {entry.comparisons.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('connection.compareTitle')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {entry.comparisons.map((comp) => (
                  <Link
                    key={comp.connectorId}
                    to={`/books/connection/${comp.connectorId}`}
                    className="rounded-lg border border-[#C7A96B]/45 bg-[#E8DEC9]/55 p-3.5 hover:bg-[#E8DEC9] transition-colors space-y-1"
                  >
                    <p className="text-sm font-semibold text-[#182235]">
                      {entry.word} vs. {comp.word} &rarr;
                    </p>
                    <p className="text-xs text-[#4A5568] leading-relaxed">{comp.difference}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Quick Check Mini-Exercise */}
          <section className="rounded-xl border border-[#111C30]/30 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#182235]">
                <Sparkles size={16} className="text-[#7A5B21]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold">
                  {t('connection.quickCheckTitle')}
                </h2>
              </div>
              <Link
                to={`/books/foundations/${entry.relatedUnitId}`}
                className="text-xs font-medium text-[#7A5B21] underline"
              >
                {t('connection.studyRelatedLesson', {unitId: entry.relatedUnitId})}
              </Link>
            </div>

            <p className="text-sm text-[#182235] font-medium">{entry.quickCheck.prompt}</p>

            <div className="space-y-2">
              {entry.quickCheck.options.map((opt) => {
                const displayOpt = getOptionDisplayLabel(opt, entry.quickCheck.optionLabels);
                return (
                  <label
                    key={opt}
                    className={`flex items-center gap-2.5 p-3 rounded-md border text-sm cursor-pointer ${
                      selectedAnswer === opt
                        ? 'border-[#111C30] bg-[#E8DEC9] font-medium'
                        : 'border-[#C7A96B]/40 hover:bg-[#F3EBDD]/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`qc-${entry.id}`}
                      value={opt}
                      checked={selectedAnswer === opt}
                      onChange={() => {
                        setSelectedAnswer(opt);
                        setChecked(false);
                      }}
                      className="accent-[#111C30]"
                    />
                    <span>{displayOpt}</span>
                  </label>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A5B21] hover:underline cursor-pointer"
              >
                <Lightbulb size={13} aria-hidden="true" />
                <span>{showHint ? t('common.hideHint') : t('common.showHint')}</span>
              </button>

              <button
                type="button"
                disabled={!selectedAnswer}
                onClick={handleQuickCheck}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-[#111C30] text-[#F5EFE4] text-xs font-semibold hover:bg-[#192742] disabled:opacity-45 cursor-pointer"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>{t('connection.verifyAnswer')}</span>
              </button>
            </div>

            {showHint && (
              <p className="text-xs text-[#4A5568] bg-[#F3EBDD] p-3 rounded">
                {entry.quickCheck.hint}
              </p>
            )}

            {checked && (
              <div
                className={`rounded-md border p-3.5 text-sm space-y-1 ${
                  selectedAnswer === entry.quickCheck.correctAnswer
                    ? 'border-[#2E4F3A]/45 bg-[#2E4F3A]/10 text-[#182235]'
                    : 'border-[#A62B21]/45 bg-[#A62B21]/10 text-[#182235]'
                }`}
              >
                <p className="font-semibold">
                  {selectedAnswer === entry.quickCheck.correctAnswer
                    ? t('connection.quickCheckCorrect', {word: entry.word})
                    : t('connection.quickCheckWrong', {
                        answer: getOptionDisplayLabel(
                          entry.quickCheck.correctAnswer,
                          entry.quickCheck.optionLabels
                        ),
                      })}
                </p>
                <p className="text-xs text-[#4A5568]">{entry.quickCheck.reason}</p>
              </div>
            )}
          </section>
        </article>
      </main>

      <ArchiveFooter />
    </div>
  );
}
