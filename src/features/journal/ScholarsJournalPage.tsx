import {useState, type FormEvent} from 'react';
import {Link} from 'react-router-dom';
import {Archive, ArrowRight, Bookmark, Edit3, Feather, Plus, RotateCcw} from 'lucide-react';
import {TopBar} from '@/src/components/TopBar';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {useMargin} from '@/src/context/MarginContext';
import {LEARNING_UNITS} from '@/src/data/units';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {BOOKS_CATALOG} from '@/src/data/books';
import {TRIALS_CATALOG} from '@/src/data/trials';
import {useTranslation} from '@/src/i18n/useTranslation';
import {
  getCategoryLabel,
  getLocalizedBook,
  getLocalizedConnector,
  getLocalizedTrial,
  getLocalizedUnit,
} from '@/src/i18n/contentSelectors';

type JournalTab = 'chronicle' | 'collection' | 'mastery' | 'reflections';

export function ScholarsJournalPage() {
  const {
    profile,
    bookProgress,
    lessonProgress,
    challengeAttempts,
    collections,
    journalEntries,
    createJournalEntry,
    updateJournalEntry,
    toggleArchiveJournalEntry,
    toggleBookmark,
  } = useMargin();
  const {t, language} = useTranslation();

  const [tab, setTab] = useState<JournalTab>('chronicle');
  const [showArchived, setShowArchived] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [linkedIds, setLinkedIds] = useState<string[]>([]);

  const completedUnits = bookProgress['foundations']?.completedModuleIds ?? [];
  const lastUnitId = bookProgress['foundations']?.lastModuleId || 'unit-01';
  const rawLastUnit = LEARNING_UNITS.find((u) => u.id === lastUnitId) ?? LEARNING_UNITS[0];
  const lastUnit = getLocalizedUnit(language, rawLastUnit);

  const discoveredConnectors = Object.values(collections)
    .filter((c) => c.itemType === 'connector')
    .map((c) => CONNECTORS_CATALOG.find((entry) => entry.id === c.targetId))
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
    .map((entry) => getLocalizedConnector(language, entry));

  const bookmarks = Object.values(collections).filter((c) => c.itemType === 'bookmark');

  const handleToggleConnectorTag = (id: string) => {
    setLinkedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSaveReflection = (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    if (editingId) {
      updateJournalEntry(editingId, {title, content, linkedConnectorIds: linkedIds});
    } else {
      createJournalEntry({title, content, linkedConnectorIds: linkedIds});
    }
    setEditingId(null);
    setTitle('');
    setContent('');
    setLinkedIds([]);
  };

  const startEdit = (entryId: string) => {
    const found = journalEntries.find((e) => e.entryId === entryId);
    if (!found) return;
    setEditingId(found.entryId);
    setTitle(found.title);
    setContent(found.content);
    setLinkedIds(found.linkedConnectorIds);
  };

  const filteredReflections = journalEntries.filter((e) =>
    showArchived ? e.isArchived : !e.isArchived
  );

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
              {t('journal.eyebrow')}
            </p>
            <h1 className="archive-display-title font-display font-semibold text-[#F5EFE4] mt-1">
              {t('journal.title')}
            </h1>
          </div>

          <p className="text-sm font-mono-tabular text-[#E4C88B]">
            {profile?.knowledgeShards ?? 0} {t('common.knowledgeShards')}
          </p>
        </div>

        {/* 4 Journal Sections */}
        <div
          className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
          role="tablist"
          aria-label={t('journal.tabsAria')}
        >
          {(
            [
              {id: 'chronicle', label: t('journal.tabChronicle')},
              {id: 'collection', label: t('journal.tabCollection')},
              {id: 'mastery', label: t('journal.tabMastery')},
              {id: 'reflections', label: t('journal.tabReflections')},
            ] as const
          ).map((tabItem) => (
            <button
              key={tabItem.id}
              type="button"
              role="tab"
              aria-selected={tab === tabItem.id}
              onClick={() => setTab(tabItem.id)}
              className={`min-h-[44px] px-4 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                tab === tabItem.id
                  ? 'border-[#E4C88B] bg-[#192742] text-[#E4C88B]'
                  : 'border-[#C7A96B]/25 text-[#B8C2D4] hover:text-[#F5EFE4]'
              }`}
            >
              {tabItem.label}
            </button>
          ))}
        </div>

        {tab === 'chronicle' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 parchment-surface rounded-xl border border-[#C7A96B] p-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('journal.archiveChronicle')}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-lg border border-[#C7A96B]/40 bg-white/80 p-3.5">
                  <p className="text-xs text-[#4A5568]">{t('journal.unitsCompleted')}</p>
                  <p className="font-mono-tabular text-2xl font-semibold text-[#182235] mt-1">
                    {completedUnits.length}/{LEARNING_UNITS.length}
                  </p>
                </div>
                <div className="rounded-lg border border-[#C7A96B]/40 bg-white/80 p-3.5">
                  <p className="text-xs text-[#4A5568]">{t('journal.connectorsUnlocked')}</p>
                  <p className="font-mono-tabular text-2xl font-semibold text-[#182235] mt-1">
                    {discoveredConnectors.length}/{CONNECTORS_CATALOG.length}
                  </p>
                </div>
                <div className="rounded-lg border border-[#C7A96B]/40 bg-white/80 p-3.5">
                  <p className="text-xs text-[#4A5568]">{t('journal.reflectionsStat')}</p>
                  <p className="font-mono-tabular text-2xl font-semibold text-[#182235] mt-1">
                    {journalEntries.filter((e) => !e.isArchived).length}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-sm font-semibold text-[#182235]">
                  {t('journal.recentTrials')}
                </h3>
                {challengeAttempts.filter((a) => a.status !== 'draft').length === 0 ? (
                  <p className="text-sm text-[#4A5568]">{t('journal.noTrialsYet')}</p>
                ) : (
                  <div className="space-y-2">
                    {challengeAttempts
                      .filter((a) => a.status !== 'draft')
                      .slice(0, 5)
                      .map((att) => {
                        const rawT = TRIALS_CATALOG.find((x) => x.id === att.challengeId);
                        const trialLabel = rawT
                          ? getLocalizedTrial(language, rawT).trialNumber
                          : att.challengeId;
                        return (
                          <div
                            key={att.attemptId}
                            className="rounded-md border border-[#C7A96B]/35 bg-white/75 px-3.5 py-2.5 flex items-center justify-between text-xs"
                          >
                            <span className="font-medium text-[#182235]">
                              {t('journal.attemptLine', {
                                id: trialLabel,
                                num: att.attemptNumber,
                              })}
                            </span>
                            <span className="font-mono-tabular text-[#7A5B21]">
                              {att.score}% (+{att.shardsEarned} {t('common.shards')})
                            </span>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-[#C7A96B]/35 bg-[#192742]/80 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-wider text-[#E4C88B]">
                  {t('journal.continueReading')}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#F5EFE4]">
                  {t('common.unit')} {String(lastUnit.unitNumber).padStart(2, '0')}: {lastUnit.title}
                </h3>
                <p className="text-xs text-[#B8C2D4] leading-relaxed">
                  {lastUnit.learningObjective}
                </p>
              </div>
              <Link
                to={`/books/foundations/${lastUnit.id}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#C7A96B] text-[#111C30] text-sm font-semibold hover:bg-[#E4C88B]"
              >
                <span>{t('journal.resumeUnit')}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {tab === 'collection' && (
          <div className="space-y-6">
            <section className="parchment-surface rounded-xl border border-[#C7A96B] p-6 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('journal.discoveredTitle', {count: discoveredConnectors.length})}
              </h2>
              {discoveredConnectors.length === 0 ? (
                <p className="text-sm text-[#4A5568]">{t('journal.noDiscoveredYet')}</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {discoveredConnectors.map((c) => (
                    <Link
                      key={c.id}
                      to={`/books/connection/${c.id}`}
                      className="rounded-lg border border-[#C7A96B]/45 bg-white/85 p-3.5 hover:border-[#111C30] transition-colors space-y-1"
                    >
                      <p className="text-[11px] font-mono-tabular text-[#7A5B21]">
                        {getCategoryLabel(language, c.primaryCategory)}
                      </p>
                      <p className="font-display text-xl font-semibold text-[#182235]">{c.word}</p>
                      <p className="text-xs text-[#4A5568] line-clamp-2">{c.meaning}</p>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            <section className="parchment-surface rounded-xl border border-[#C7A96B] p-6 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('journal.bookmarksTitle', {count: bookmarks.length})}
              </h2>
              {bookmarks.length === 0 ? (
                <p className="text-sm text-[#4A5568]">{t('journal.noBookmarksYet')}</p>
              ) : (
                <div className="space-y-2">
                  {bookmarks.map((bm) => {
                    let label = bm.targetId;
                    let to = '/archive';
                    if (bm.targetType === 'book') {
                      const rawBook = BOOKS_CATALOG.find((x) => x.id === bm.targetId);
                      const b = rawBook ? getLocalizedBook(language, rawBook) : null;
                      label = b ? t('journal.volumeLabel', {title: b.title}) : bm.targetId;
                      to = b?.route ?? '/archive';
                    } else if (bm.targetType === 'lesson') {
                      const rawU = LEARNING_UNITS.find((x) => x.id === bm.targetId);
                      const u = rawU ? getLocalizedUnit(language, rawU) : null;
                      label = u ? `${t('common.unit')} ${u.unitNumber}: ${u.title}` : bm.targetId;
                      to = `/books/foundations/${bm.targetId}`;
                    } else if (bm.targetType === 'connector') {
                      const c = CONNECTORS_CATALOG.find((x) => x.id === bm.targetId);
                      label = c
                        ? `${c.word} (${getCategoryLabel(language, c.primaryCategory)})`
                        : bm.targetId;
                      to = `/books/connection/${bm.targetId}`;
                    }
                    return (
                      <div
                        key={bm.itemId}
                        className="rounded-lg border border-[#C7A96B]/40 bg-white/80 px-4 py-2.5 flex items-center justify-between gap-3"
                      >
                        <Link to={to} className="text-sm font-medium text-[#182235] hover:underline">
                          {label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(bm.targetType, bm.targetId)}
                          aria-label={`${t('journal.removeBtn')} ${label}`}
                          className="min-h-[40px] px-2 text-xs text-[#7A5B21] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
                        >
                          <Bookmark size={13} fill="currentColor" aria-hidden="true" />
                          <span>{t('journal.removeBtn')}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}

        {tab === 'mastery' && (
          <section className="parchment-surface rounded-xl border border-[#C7A96B] p-6 space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('journal.masteryTitle')}
              </h2>
              <p className="text-sm text-[#4A5568]">{t('journal.masteryDesc')}</p>
            </div>

            <div className="divide-y divide-[#C7A96B]/30">
              {LEARNING_UNITS.map((rawUnit) => {
                const unit = getLocalizedUnit(language, rawUnit);
                const prog = lessonProgress[unit.id];
                const status = prog?.masteryStatus ?? 'not_started';
                const statusText =
                  status === 'practised'
                    ? t('common.practised')
                    : status === 'in_progress'
                      ? t('common.needsReview')
                      : t('common.notStarted');

                return (
                  <div
                    key={unit.id}
                    className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#182235]">
                        {t('common.unit')} {String(unit.unitNumber).padStart(2, '0')} · {unit.title}
                      </p>
                      <p className="text-xs text-[#4A5568]">{unit.chapterTitle}</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-mono-tabular">
                      <span
                        className={
                          status === 'practised'
                            ? 'text-[#2E4F3A] font-semibold'
                            : status === 'in_progress'
                              ? 'text-[#7A5B21] font-semibold'
                              : 'text-[#4A5568]'
                        }
                      >
                        {statusText}
                        {prog && prog.bestScore > 0 ? ` (${prog.bestScore}%)` : ''}
                      </span>
                      <Link
                        to={`/books/foundations/${unit.id}`}
                        className="text-[#111C30] font-semibold underline"
                      >
                        {t('common.open')}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {tab === 'reflections' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <form
              onSubmit={handleSaveReflection}
              className="lg:col-span-5 parchment-surface rounded-xl border border-[#C7A96B] p-6 space-y-4 h-fit"
            >
              <div className="flex items-center gap-2 text-[#182235]">
                <Feather size={17} className="text-[#7A5B21]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold">
                  {editingId ? t('journal.editReflection') : t('journal.newMarginNote')}
                </h2>
              </div>

              <div>
                <label htmlFor="jr-title" className="block text-xs font-semibold text-[#182235] mb-1">
                  {t('journal.titleLabel')}
                </label>
                <input
                  id="jr-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t('journal.titlePlaceholder')}
                  className="w-full px-3 py-2 rounded-md border border-[#C7A96B]/60 bg-white text-sm text-[#182235]"
                />
              </div>

              <div>
                <label htmlFor="jr-body" className="block text-xs font-semibold text-[#182235] mb-1">
                  {t('journal.bodyLabel')}
                </label>
                <textarea
                  id="jr-body"
                  rows={5}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={t('journal.bodyPlaceholder')}
                  className="w-full p-3 rounded-md border border-[#C7A96B]/60 bg-white text-sm text-[#182235]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#182235] mb-1.5">
                  {t('journal.linkConnectorsOptional')}
                </span>
                <div className="max-h-32 overflow-y-auto flex flex-wrap gap-1.5 p-2 rounded border border-[#C7A96B]/35 bg-white/70">
                  {CONNECTORS_CATALOG.slice(0, 14).map((c) => {
                    const selected = linkedIds.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleToggleConnectorTag(c.id)}
                        className={`px-2 py-1 rounded text-[11px] border cursor-pointer ${
                          selected
                            ? 'border-[#111C30] bg-[#111C30] text-[#E4C88B]'
                            : 'border-[#C7A96B]/40 bg-white text-[#182235]'
                        }`}
                      >
                        {c.word}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md bg-[#111C30] text-[#F5EFE4] text-xs font-semibold hover:bg-[#192742] cursor-pointer"
                >
                  <Plus size={14} aria-hidden="true" />
                  <span>{editingId ? t('journal.saveChanges') : t('journal.saveReflection')}</span>
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setTitle('');
                      setContent('');
                      setLinkedIds([]);
                    }}
                    className="min-h-[44px] px-3 py-2 rounded-md border border-[#C7A96B]/60 text-xs font-medium text-[#182235] cursor-pointer"
                  >
                    {t('common.cancel')}
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[#F5EFE4]">
                  {showArchived ? t('journal.archivedNotes') : t('journal.savedReflections')}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowArchived((s) => !s)}
                  className="text-xs font-medium text-[#E4C88B] hover:underline cursor-pointer"
                >
                  {showArchived ? t('journal.viewActive') : t('journal.viewArchived')}
                </button>
              </div>

              {filteredReflections.length === 0 ? (
                <div className="rounded-xl border border-[#C7A96B]/25 bg-[#192742]/60 p-6 text-sm text-[#B8C2D4]">
                  {showArchived ? t('journal.noArchivedYet') : t('journal.noReflectionsYet')}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredReflections.map((entry) => (
                    <article
                      key={entry.entryId}
                      className="parchment-surface rounded-xl border border-[#C7A96B] p-5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold text-[#182235]">
                          {entry.title}
                        </h3>
                        <div className="flex items-center gap-2 text-xs">
                          <button
                            type="button"
                            onClick={() => startEdit(entry.entryId)}
                            className="inline-flex items-center gap-1 text-[#7A5B21] hover:underline cursor-pointer"
                          >
                            <Edit3 size={13} aria-hidden="true" />
                            <span>{t('journal.editBtn')}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleArchiveJournalEntry(entry.entryId)}
                            className="inline-flex items-center gap-1 text-[#4A5568] hover:text-[#182235] cursor-pointer"
                          >
                            {entry.isArchived ? (
                              <>
                                <RotateCcw size={13} aria-hidden="true" />
                                <span>{t('journal.restoreBtn')}</span>
                              </>
                            ) : (
                              <>
                                <Archive size={13} aria-hidden="true" />
                                <span>{t('journal.archiveBtn')}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-[#182235] whitespace-pre-wrap leading-relaxed">
                        {entry.content}
                      </p>
                      {entry.linkedConnectorIds.length > 0 && (
                        <div className="pt-1 flex flex-wrap gap-2 text-xs font-mono-tabular text-[#7A5B21]">
                          {entry.linkedConnectorIds.map((cId) => {
                            const found = CONNECTORS_CATALOG.find((c) => c.id === cId);
                            if (!found) return null;
                            return (
                              <Link
                                key={cId}
                                to={`/books/connection/${cId}`}
                                className="underline"
                              >
                                {found.word}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <ArchiveFooter />
    </div>
  );
}
