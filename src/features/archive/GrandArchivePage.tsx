import {useEffect, useState, type MouseEvent} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {
  Award,
  BookOpen,
  Compass,
  DoorOpen,
  Feather,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import {TopBar} from '@/src/components/TopBar';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {useMargin} from '@/src/context/MarginContext';
import {BOOKS_CATALOG} from '@/src/data/books';
import {LEARNING_UNITS} from '@/src/data/units';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {TRIALS_CATALOG} from '@/src/data/trials';
import {ACHIEVEMENTS_CATALOG} from '@/src/data/achievements';
import {useTranslation} from '@/src/i18n/useTranslation';
import {getLocalizedBook, getLocalizedBooks, getLocalizedUnit} from '@/src/i18n/contentSelectors';
import type {BookId} from '@/src/types/margin';

export function GrandArchivePage() {
  const navigate = useNavigate();
  const {
    profile,
    bookProgress,
    collections,
    journalEntries,
    achievements,
    openBookModal,
  } = useMargin();
  const {t, language} = useTranslation();

  const [pointer, setPointer] = useState({x: 0, y: 0});
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [canHoverParallax, setCanHoverParallax] = useState(false);

  const userReducedMotion = profile?.preferences.reducedMotion ?? false;

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncCapabilities = () => {
      setCanHoverParallax(hoverQuery.matches && !motionQuery.matches && !userReducedMotion);
    };
    syncCapabilities();
    hoverQuery.addEventListener('change', syncCapabilities);
    motionQuery.addEventListener('change', syncCapabilities);
    return () => {
      hoverQuery.removeEventListener('change', syncCapabilities);
      motionQuery.removeEventListener('change', syncCapabilities);
    };
  }, [userReducedMotion]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canHoverParallax) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({x: nx * 10, y: ny * 7});
  };

  const handleMouseLeave = () => {
    setPointer({x: 0, y: 0});
  };

  const completedUnits = bookProgress['foundations']?.completedModuleIds.length ?? 0;
  const discoveredConnectors = Object.values(collections).filter(
    (c) => c.itemType === 'connector'
  ).length;
  const passedTrials = bookProgress['writers-challenge']?.completedModuleIds.length ?? 0;
  const activeNotes = journalEntries.filter((e) => !e.isArchived).length;
  const lastUnitId = bookProgress['foundations']?.lastModuleId || 'unit-01';
  const rawLastUnit = LEARNING_UNITS.find((u) => u.id === lastUnitId) ?? LEARNING_UNITS[0];
  const lastUnit = getLocalizedUnit(language, rawLastUnit);
  const unlockedCount = Object.keys(achievements).length;

  const localizedBooks = getLocalizedBooks(language);
  const shelfBooks = localizedBooks.filter(
    (b) => b.id === 'foundations' || b.id === 'connection' || b.id === 'writers-challenge'
  );
  const rawJournalBook = BOOKS_CATALOG.find((b) => b.id === 'scholars-journal')!;
  const journalBook = getLocalizedBook(language, rawJournalBook);

  const getBookMetric = (bookId: BookId): string => {
    const status = bookProgress[bookId];
    const done = status?.completedModuleIds.length ?? 0;
    if (bookId === 'foundations') {
      return t('archive.metricUnits', {done, total: LEARNING_UNITS.length});
    }
    if (bookId === 'connection') {
      return t('archive.metricWords', {
        done: discoveredConnectors,
        total: CONNECTORS_CATALOG.length,
      });
    }
    if (bookId === 'writers-challenge') {
      return t('archive.metricTrials', {done, total: TRIALS_CATALOG.length});
    }
    return t('archive.metricNotes', {count: activeNotes});
  };

  const shelfTilts: Record<string, string> = {
    foundations: 'lg:-rotate-2',
    connection: 'lg:rotate-0',
    'writers-challenge': 'lg:rotate-2',
  };

  return (
    <div className="min-h-screen bg-[#080E1A] text-[#F5EFE4] flex flex-col">
      <TopBar />

      {/* Responsive Hybrid 2.5D Interactive Library Room */}
      <main
        aria-label={t('archive.roomAria')}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative flex-1 min-h-[calc(100dvh-4rem)] overflow-x-clip flex flex-col justify-between pb-6"
      >
        {/* DEPTH LAYER 1 — BACKGROUND: Moonlit Hall & Vignette */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out"
          style={{
            backgroundImage:
              "url('/src/assets/images/grand_archive_scene_1796809358000.jpg')",
            transform: canHoverParallax
              ? `translate3d(${-pointer.x * 0.7}px, ${-pointer.y * 0.7}px, 0) scale(1.06)`
              : 'scale(1.02)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 24%, rgba(228,200,139,0.16) 0%, rgba(17,28,48,0.72) 48%, rgba(8,14,26,0.96) 95%)',
          }}
          aria-hidden="true"
        />

        {/* Ambient Candlelight & Dust Motes */}
        {!userReducedMotion && (
          <div className="pointer-events-none hidden md:block absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="animate-candle-breathe absolute top-16 left-[18%] w-64 h-64 rounded-full bg-[#E4C88B]/12 blur-3xl" />
            <div className="animate-candle-breathe absolute bottom-28 right-[16%] w-72 h-72 rounded-full bg-[#C7A96B]/14 blur-3xl" />
            <span className="animate-float-dust absolute top-[18%] left-[20%] w-1.5 h-1.5 rounded-full bg-[#E4C88B]/70" />
            <span className="animate-float-dust absolute top-[34%] left-[44%] w-1 h-1 rounded-full bg-[#F5EFE4]/60" />
            <span className="animate-float-dust absolute top-[24%] right-[24%] w-1.5 h-1.5 rounded-full bg-[#E4C88B]/65" />
            <span className="animate-float-dust absolute top-[52%] left-[72%] w-1 h-1 rounded-full bg-[#F5EFE4]/55" />
          </div>
        )}

        {/* DEPTH LAYER 3 — FOREGROUND ARCHITECTURAL PILLARS */}
        <div
          className="pointer-events-none hidden xl:block absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#070B14] via-[#070B14]/75 to-transparent transition-transform duration-300 ease-out"
          style={{
            transform: canHoverParallax
              ? `translate3d(${pointer.x * 1.1}px, ${pointer.y * 0.35}px, 0)`
              : 'none',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden xl:block absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#070B14] via-[#070B14]/75 to-transparent transition-transform duration-300 ease-out"
          style={{
            transform: canHoverParallax
              ? `translate3d(${pointer.x * 1.1}px, ${pointer.y * 0.35}px, 0)`
              : 'none',
          }}
          aria-hidden="true"
        />

        {/* TOP ARCHIVE HUD & DIRECTORY TRIGGER */}
        <div className="relative z-20 max-w-[1360px] w-full mx-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-2 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#E4C88B]">
              {t('archive.eyebrow')}
            </p>
            <h1 className="archive-display-title font-display font-semibold text-[#F5EFE4] drop-shadow">
              {t('archive.title')}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="rounded-lg border border-[#C7A96B]/35 bg-[#0D1628]/88 px-3 py-2 text-[11px] sm:text-xs text-[#D5DFEE] font-mono-tabular flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{t('archive.hudUnits', {done: completedUnits})}</span>
              <span aria-hidden="true">·</span>
              <span>
                {t('archive.hudWords', {
                  done: discoveredConnectors,
                  total: CONNECTORS_CATALOG.length,
                })}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t('archive.hudTrials', {
                  done: passedTrials,
                  total: TRIALS_CATALOG.length,
                })}
              </span>
              <span aria-hidden="true" className="hidden xs:inline">
                ·
              </span>
              <span className="text-[#E4C88B] font-semibold">
                {t('archive.hudShards', {count: profile?.knowledgeShards ?? 0})}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setDirectoryOpen((prev) => !prev)}
              aria-expanded={directoryOpen}
              aria-controls="archive-index-drawer"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg border border-[#C7A96B]/55 bg-[#111C30]/92 text-xs font-semibold text-[#E4C88B] hover:border-[#E4C88B] hover:bg-[#192742] transition-colors cursor-pointer shrink-0"
            >
              <Layers size={14} aria-hidden="true" />
              <span>{t('archive.indexBtn')}</span>
            </button>
          </div>
        </div>

        {/* COLLAPSIBLE ACCESSIBLE ARCHIVE DIRECTORY DRAWER */}
        {directoryOpen && (
          <aside
            id="archive-index-drawer"
            aria-label={t('archive.indexDrawerAria')}
            className="relative z-30 max-w-[1360px] w-full mx-auto px-4 sm:px-6 pb-3"
          >
            <div className="rounded-xl border border-[#C7A96B]/60 bg-[#0F192D]/95 p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs uppercase tracking-[0.18em] text-[#E4C88B]">
                  {t('archive.indexHeader')}
                </p>
                <button
                  type="button"
                  onClick={() => setDirectoryOpen(false)}
                  aria-label={t('archive.closeIndexAria')}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-[#B8C2D4] hover:text-[#F5EFE4] hover:bg-[#192742] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2">
                {localizedBooks.map((b) => (
                  <Link
                    key={b.id}
                    to={b.route}
                    className="min-h-[48px] px-3 py-2.5 rounded-lg border border-[#C7A96B]/30 bg-[#192742]/80 hover:border-[#E4C88B] text-xs transition-colors flex flex-col justify-center"
                  >
                    <p className="font-semibold text-[#F5EFE4]">{b.title}</p>
                    <p className="text-[11px] text-[#B8C2D4] mt-0.5">{getBookMetric(b.id)}</p>
                  </Link>
                ))}
                <Link
                  to="/profile"
                  className="min-h-[48px] px-3 py-2.5 rounded-lg border border-[#C7A96B]/30 bg-[#192742]/80 hover:border-[#E4C88B] text-xs transition-colors flex flex-col justify-center"
                >
                  <p className="font-semibold text-[#F5EFE4]">{t('archive.scholarProfile')}</p>
                  <p className="text-[11px] text-[#E4C88B] mt-0.5">
                    {t('archive.badgesRatio', {
                      done: unlockedCount,
                      total: ACHIEVEMENTS_CATALOG.length,
                    })}
                  </p>
                </Link>
                <Link
                  to="/help"
                  className="min-h-[48px] px-3 py-2.5 rounded-lg border border-[#C7A96B]/30 bg-[#192742]/80 hover:border-[#E4C88B] text-xs transition-colors flex flex-col justify-center"
                >
                  <p className="font-semibold text-[#F5EFE4]">{t('archive.masteryGuide')}</p>
                  <p className="text-[11px] text-[#B8C2D4] mt-0.5">{t('archive.sourcesRules')}</p>
                </Link>
              </div>
            </div>
          </aside>
        )}

        {/* MOBILE VERTICAL LIBRARY COMPOSITION (< md) */}
        <div className="md:hidden relative z-10 w-full max-w-xl mx-auto px-4 pt-2 space-y-4">
          <button
            type="button"
            onClick={() => navigate(`/books/foundations/${lastUnit.id}`)}
            className="w-full text-left rounded-xl border border-[#C7A96B]/65 bg-[#F3EBDD] text-[#182235] p-4 shadow-xl active:scale-[0.99] transition-transform cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#7A5B21] font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <Compass size={14} aria-hidden="true" />
                <span>{t('archive.deskFolioResume')}</span>
              </span>
              <span>
                {t('common.unit')} {String(lastUnit.unitNumber).padStart(2, '0')} &rarr;
              </span>
            </div>
            <p className="font-display text-xl font-semibold text-[#182235] mt-1 leading-snug">
              {lastUnit.title}
            </p>
            <p className="text-xs text-[#4A5568] mt-0.5">
              {lastUnit.staffordshireCategory} · {t('archive.tapToContinue')}
            </p>
          </button>

          <section
            aria-label={t('archive.mobileShelfAria')}
            className="rounded-2xl border border-[#C7A96B]/45 bg-gradient-to-b from-[#1A1412]/90 via-[#131928]/92 to-[#171210]/96 p-4 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#C7A96B]/25">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#E4C88B]">
                {t('archive.theFourVolumes')}
              </span>
              <span className="text-[11px] text-[#B8C2D4]">{t('archive.tapBookInspect')}</span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {localizedBooks.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => openBookModal(book.id)}
                  aria-label={t('archive.inspectBookAria', {
                    title: book.title,
                    metric: getBookMetric(book.id),
                  })}
                  className="archive-book-card flex flex-col items-stretch text-left rounded-lg border border-[#C7A96B]/45 bg-[#0F182A]/95 p-2.5 shadow-lg cursor-pointer"
                >
                  <div className="relative flex items-stretch rounded-r-md rounded-l-sm overflow-hidden shadow-md">
                    <div
                      aria-hidden="true"
                      className="w-1.5 shrink-0 bg-gradient-to-r from-[#2D1F14] via-[#543B24] to-[#231914] border-y border-l border-[#C7A96B]/60"
                    />
                    <div className="relative flex-1 aspect-[3/4] overflow-hidden border-y border-[#C7A96B]/60 bg-[#111C30]">
                      <img
                        src={book.coverImage}
                        alt={`${book.title} cover`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080E1A]/95 via-[#080E1A]/70 to-transparent p-2 pt-5"
                      >
                        <p className="text-[9px] uppercase tracking-[0.14em] text-[#E4C88B]">
                          {book.volumeLabel.split('·')[0].trim()}
                        </p>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="w-1.5 shrink-0 bg-gradient-to-r from-[#D5C3A1] via-[#F3EBDD] to-[#B79D73] border-y border-r border-[#7A5B21]/60"
                    />
                  </div>

                  <div className="pt-2 space-y-0.5">
                    <p className="font-display text-sm font-semibold text-[#F5EFE4] leading-tight line-clamp-1">
                      {book.title}
                    </p>
                    <p className="text-[11px] font-mono-tabular text-[#E4C88B] flex items-center gap-1">
                      <BookOpen size={11} aria-hidden="true" />
                      <span>{getBookMetric(book.id)}</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div
              aria-hidden="true"
              className="h-2 rounded-sm bg-gradient-to-b from-[#6B4A2E] via-[#47301D] to-[#26190E] border-t border-[#C7A96B]/50"
            />
          </section>

          <button
            type="button"
            onClick={() => navigate('/books/writers-challenge')}
            className="w-full rounded-xl border-2 border-[#C7A96B]/55 bg-gradient-to-r from-[#1A2A44]/95 to-[#101A2D]/95 p-4 flex items-center justify-between gap-3 text-left shadow-xl active:scale-[0.99] transition-transform cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-11 h-11 rounded-full border border-[#E4C88B]/60 bg-[#111C30] flex items-center justify-center text-[#E4C88B] shrink-0">
                <DoorOpen size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#E4C88B]">
                  {t('archive.trialChamber')}
                </p>
                <p className="font-display text-lg font-semibold text-[#F5EFE4] leading-tight">
                  {t('archive.enterWritingTrials')}
                </p>
                <p className="text-xs text-[#D5DFEE] truncate">{t('archive.trialChamberDesc')}</p>
              </div>
            </div>
            <span className="font-mono-tabular text-xs text-[#E4C88B] shrink-0">
              {passedTrials}/{TRIALS_CATALOG.length} &rarr;
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to="/books/connection"
              className="min-h-[46px] px-3 py-2.5 rounded-xl border border-[#C7A96B]/40 bg-[#121C30]/92 flex items-center justify-center gap-2 text-xs font-medium text-[#F5EFE4]"
            >
              <Sparkles size={14} className="text-[#E4C88B]" aria-hidden="true" />
              <span>{t('archive.linkingWordsCta', {count: CONNECTORS_CATALOG.length})}</span>
            </Link>
            <Link
              to="/profile"
              className="min-h-[46px] px-3 py-2.5 rounded-xl border border-[#C7A96B]/40 bg-[#121C30]/92 flex items-center justify-center gap-2 text-xs font-medium text-[#E4C88B]"
            >
              <Award size={14} aria-hidden="true" />
              <span>
                {t('archive.badgesRatio', {
                  done: unlockedCount,
                  total: ACHIEVEMENTS_CATALOG.length,
                })}
              </span>
            </Link>
          </div>
        </div>

        {/* TABLET & DESKTOP 2.5D ARCHIVE ROOM (md+) */}
        <div
          className="hidden md:flex relative z-10 max-w-[1360px] w-full mx-auto px-6 pt-2 flex-1 flex-col justify-between gap-6 transition-transform duration-300 ease-out"
          style={{
            perspective: '1200px',
            transform: canHoverParallax
              ? `translate3d(${pointer.x * 0.25}px, ${pointer.y * 0.2}px, 0)`
              : 'none',
          }}
        >
          <div className="grid grid-cols-12 gap-5 lg:gap-6 items-end pt-2">
            <section
              aria-label={t('archive.shelfAria')}
              className="col-span-8 lg:col-span-9 relative rounded-t-2xl border border-[#C7A96B]/45 bg-gradient-to-b from-[#1A1412]/86 via-[#131928]/88 to-[#171210]/95 shadow-2xl px-5 lg:px-7 pt-5 pb-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#C7A96B]/25">
                <span className="text-xs uppercase tracking-[0.2em] text-[#E4C88B]">
                  {t('archive.highShelfTitle')}
                </span>
                <span className="text-xs text-[#B8C2D4]">{t('archive.highShelfHint')}</span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4 lg:gap-6 items-end">
                {shelfBooks.map((book) => {
                  const tiltClass = shelfTilts[book.id] ?? '';
                  return (
                    <div key={book.id} className="flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => openBookModal(book.id)}
                        aria-label={t('archive.inspectBookAria', {
                          title: book.title,
                          metric: getBookMetric(book.id),
                        })}
                        className={`archive-book-card group relative w-full max-w-[175px] lg:max-w-[192px] text-left cursor-pointer ${tiltClass} focus-visible:-translate-y-2 focus-visible:rotate-0`}
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-2 rounded-xl bg-[#E4C88B]/0 group-hover:bg-[#E4C88B]/20 group-focus-visible:bg-[#E4C88B]/20 blur-md transition-colors duration-300"
                        />

                        <div className="relative flex items-stretch rounded-r-md rounded-l-sm shadow-[0_22px_34px_-10px_rgba(0,0,0,0.9)] group-hover:shadow-[0_24px_42px_-8px_rgba(228,200,139,0.42)] transition-shadow">
                          <div
                            aria-hidden="true"
                            className="w-2.5 shrink-0 rounded-l-sm bg-gradient-to-r from-[#2D1F14] via-[#543B24] to-[#231914] border-y border-l border-[#C7A96B]/60"
                          />

                          <div className="relative flex-1 aspect-[3/4] overflow-hidden border-y border-[#C7A96B]/70 bg-[#111C30]">
                            <img
                              src={book.coverImage}
                              alt={`${book.title} leather-bound volume`}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080E1A]/95 via-[#080E1A]/75 to-transparent p-2.5 pt-8"
                            >
                              <p className="text-[10px] uppercase tracking-[0.16em] text-[#E4C88B]">
                                {book.volumeLabel.split('·')[0].trim()}
                              </p>
                              <p className="font-display text-sm lg:text-base font-semibold text-[#F5EFE4] leading-tight">
                                {book.title}
                              </p>
                            </div>
                          </div>

                          <div
                            aria-hidden="true"
                            className="w-2 shrink-0 rounded-r-sm bg-gradient-to-r from-[#D5C3A1] via-[#F3EBDD] to-[#B79D73] border-y border-r border-[#7A5B21]/60"
                          />
                        </div>

                        <span
                          aria-hidden="true"
                          className="block mx-auto w-3 h-2.5 bg-[#9E2A2B] border-x border-b border-[#C7A96B]/40 rounded-b-sm shadow"
                        />

                        <div className="mt-1.5 rounded-md border border-[#C7A96B]/55 bg-[#0F182A]/95 px-2.5 py-2 text-center group-hover:border-[#E4C88B] transition-colors">
                          <p className="text-xs font-semibold text-[#F5EFE4] truncate">
                            {book.title}
                          </p>
                          <p className="text-[11px] font-mono-tabular text-[#E4C88B] mt-0.5 flex items-center justify-center gap-1.5">
                            <BookOpen size={11} aria-hidden="true" />
                            <span>{getBookMetric(book.id)}</span>
                          </p>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              <div
                aria-hidden="true"
                className="mt-4 h-3 rounded-sm bg-gradient-to-b from-[#6B4A2E] via-[#47301D] to-[#26190E] border-t border-[#C7A96B]/55 shadow-[0_10px_24px_rgba(0,0,0,0.85)]"
              />
            </section>

            <section
              aria-label={t('archive.trialPortalAria')}
              className="col-span-4 lg:col-span-3 flex flex-col items-center justify-end"
            >
              <button
                type="button"
                onClick={() => navigate('/books/writers-challenge')}
                aria-label={t('archive.enterTrialAria', {
                  done: passedTrials,
                  total: TRIALS_CATALOG.length,
                })}
                className="group relative w-full rounded-t-[100px] rounded-b-xl border-2 border-[#C7A96B]/60 bg-gradient-to-b from-[#2A3F5F]/70 via-[#152238]/92 to-[#0D1627] p-5 lg:p-6 pt-9 lg:pt-10 text-center shadow-2xl hover:border-[#E4C88B] hover:-translate-y-1 transition-all cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 top-5 rounded-t-[85px] bg-gradient-to-b from-[#E4C88B]/28 via-[#C7A96B]/10 to-transparent group-hover:from-[#E4C88B]/42 transition-colors"
                />

                <div className="relative z-10 flex flex-col items-center space-y-2.5 lg:space-y-3">
                  <span className="w-11 h-11 lg:w-12 lg:h-12 rounded-full border border-[#E4C88B]/60 bg-[#111C30]/90 flex items-center justify-center text-[#E4C88B] shadow-lg group-hover:scale-105 transition-transform">
                    <DoorOpen size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] lg:text-[11px] uppercase tracking-[0.2em] text-[#E4C88B]">
                      {t('archive.glowingArchway')}
                    </p>
                    <h2 className="font-display text-xl lg:text-2xl font-semibold text-[#F5EFE4] mt-1">
                      {t('archive.trialChamber')}
                    </h2>
                    <p className="text-xs text-[#D5DFEE] mt-1 leading-relaxed">
                      {t('archive.trialChamberDesc')}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E4C88B]/50 bg-[#111C30]/85 text-xs font-mono-tabular text-[#E4C88B]">
                    <span>
                      {t('archive.passedRatio', {
                        done: passedTrials,
                        total: TRIALS_CATALOG.length,
                      })}
                    </span>
                  </span>
                </div>
              </button>
            </section>
          </div>

          <section
            aria-label={t('archive.deskAria')}
            className="relative rounded-2xl border-t-2 border-x border-b border-[#C7A96B]/55 bg-gradient-to-b from-[#2B1E16]/92 via-[#1E1612]/96 to-[#130E0B] px-6 lg:px-8 py-5 shadow-[0_-10px_45px_rgba(0,0,0,0.85)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#E4C88B]/80 to-transparent"
            />

            <div className="grid grid-cols-12 gap-4 lg:gap-5 items-center">
              <div className="col-span-5">
                <button
                  type="button"
                  onClick={() => navigate(`/books/foundations/${lastUnit.id}`)}
                  className="group w-full text-left rounded-xl border border-[#C7A96B]/55 bg-[#F3EBDD] text-[#182235] p-4 shadow-xl hover:border-[#E4C88B] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#7A5B21] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Compass size={14} aria-hidden="true" />
                      <span>{t('archive.deskFolioResumeDesktop')}</span>
                    </span>
                    <span>
                      {t('common.unit')} {String(lastUnit.unitNumber).padStart(2, '0')} &rarr;
                    </span>
                  </div>
                  <p className="font-display text-xl lg:text-2xl font-semibold text-[#182235] mt-1 leading-snug">
                    {lastUnit.title}
                  </p>
                  <p className="text-xs text-[#4A5568] mt-0.5 truncate">
                    {lastUnit.staffordshireCategory} · {t('archive.continueWhereLeft')}
                  </p>
                </button>
              </div>

              <div className="col-span-4">
                <div className="rounded-xl border border-[#C7A96B]/45 bg-[#121A2B]/90 p-3.5 flex items-center gap-3.5 shadow-lg">
                  <button
                    type="button"
                    onClick={() => openBookModal('scholars-journal')}
                    aria-label={t('archive.inspectBookAria', {
                      title: journalBook.title,
                      metric: getBookMetric('scholars-journal'),
                    })}
                    className="group relative w-14 lg:w-16 shrink-0 rounded-md overflow-hidden border border-[#C7A96B]/70 shadow-md hover:scale-105 transition-transform cursor-pointer"
                  >
                    <img
                      src={journalBook.coverImage}
                      alt={`${journalBook.title} leather journal`}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[3/4] object-cover"
                    />
                  </button>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#E4C88B]">
                      {t('archive.onTheDesk')}
                    </p>
                    <h2 className="font-display text-lg lg:text-xl font-semibold text-[#F5EFE4] leading-tight">
                      {journalBook.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => openBookModal('scholars-journal')}
                        className="text-xs font-medium text-[#E4C88B] hover:underline cursor-pointer"
                      >
                        {t('archive.inspectTome')}
                      </button>
                      <span aria-hidden="true" className="text-[#C7A96B]/40">
                        ·
                      </span>
                      <Link
                        to="/books/scholars-journal"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5EFE4] hover:text-[#E4C88B]"
                      >
                        <Feather size={12} aria-hidden="true" />
                        <span>{t('archive.openLedger', {count: activeNotes})}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-3 flex flex-col justify-between gap-2.5 border-l border-[#C7A96B]/25 pl-4">
                <div className="flex items-center justify-between text-xs gap-1">
                  <span className="inline-flex items-center gap-1.5 text-[#E4C88B] font-semibold">
                    <Award size={14} aria-hidden="true" />
                    <span>{t('archive.scholarCrest')}</span>
                  </span>
                  <span className="font-mono-tabular text-[#F5EFE4]">
                    {t('archive.badgesRatio', {
                      done: unlockedCount,
                      total: ACHIEVEMENTS_CATALOG.length,
                    })}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    to="/books/connection"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-md border border-[#C7A96B]/45 bg-[#192742]/90 text-xs font-medium text-[#F5EFE4] hover:border-[#E4C88B]"
                  >
                    <Sparkles size={12} className="text-[#E4C88B]" aria-hidden="true" />
                    <span>{t('archive.shortWordsCta', {count: CONNECTORS_CATALOG.length})}</span>
                  </Link>
                  <Link
                    to="/profile"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-md border border-[#C7A96B]/45 bg-[#192742]/90 text-xs font-medium text-[#E4C88B] hover:border-[#E4C88B]"
                  >
                    <span>{t('archive.profileBtn')}</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <ArchiveFooter variant="room" clearMobileNav />
    </div>
  );
}
