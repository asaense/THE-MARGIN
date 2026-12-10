import {useNavigate} from 'react-router-dom';
import {Bookmark, BookOpen, X} from 'lucide-react';
import {BOOKS_CATALOG} from '@/src/data/books';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {LEARNING_UNITS} from '@/src/data/units';
import {TRIALS_CATALOG} from '@/src/data/trials';
import {useMargin} from '@/src/context/MarginContext';
import {getLocalizedBook} from '@/src/i18n/contentSelectors';
import {useTranslation} from '@/src/i18n/useTranslation';

export function BookPreviewModal() {
  const navigate = useNavigate();
  const {
    selectedBookModal,
    closeBookModal,
    bookProgress,
    collections,
    journalEntries,
    isBookmarked,
    toggleBookmark,
  } = useMargin();
  const {language, t} = useTranslation();

  if (!selectedBookModal) return null;

  const rawBook = BOOKS_CATALOG.find((b) => b.id === selectedBookModal);
  if (!rawBook) return null;
  const book = getLocalizedBook(language, rawBook);

  const bookmarked = isBookmarked('book', book.id);
  const progress = bookProgress[book.id];

  let progressLine = t('bookModal.notStartedYet');
  if (book.id === 'foundations') {
    const done = progress?.completedModuleIds.length ?? 0;
    progressLine = t('bookModal.unitsCompleted', {done, total: LEARNING_UNITS.length});
  } else if (book.id === 'connection') {
    const discovered = Object.values(collections).filter((c) => c.itemType === 'connector').length;
    progressLine = t('bookModal.connectorsDiscovered', {
      done: discovered,
      total: CONNECTORS_CATALOG.length,
    });
  } else if (book.id === 'writers-challenge') {
    const passed = progress?.completedModuleIds.length ?? 0;
    progressLine = t('bookModal.trialsCleared', {done: passed, total: TRIALS_CATALOG.length});
  } else if (book.id === 'scholars-journal') {
    const activeNotes = journalEntries.filter((e) => !e.isArchived).length;
    progressLine = t('bookModal.activeReflections', {count: activeNotes});
  }

  const handleOpenBook = () => {
    const targetRoute = book.route;
    closeBookModal();
    navigate(targetRoute);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-preview-title"
      className="fixed inset-0 z-50 bg-[#0B1220]/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-2 sm:p-4"
      onClick={closeBookModal}
    >
      <div
        className="parchment-surface max-w-2xl w-full max-h-[90dvh] overflow-y-auto rounded-xl border border-[#C7A96B] shadow-2xl grid grid-cols-1 sm:grid-cols-[175px_1fr] md:grid-cols-[220px_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#111C30] p-4 sm:p-5 flex items-center justify-center relative">
          <img
            src={book.coverImage}
            alt={`${book.title}`}
            referrerPolicy="no-referrer"
            className="w-28 sm:w-full aspect-[3/4] object-cover rounded-lg border border-[#C7A96B]/60 shadow-lg"
          />
          <button
            type="button"
            onClick={closeBookModal}
            aria-label={t('bookModal.closeAria')}
            className="sm:hidden absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md bg-[#192742]/90 text-[#F5EFE4] border border-[#C7A96B]/40 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#7A5B21]">
                  {book.volumeLabel}
                </p>
                <h2
                  id="book-preview-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#182235] mt-1"
                >
                  {book.title}
                </h2>
                <p className="text-sm font-medium text-[#4A5568]">{book.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={closeBookModal}
                aria-label={t('bookModal.closeAria')}
                className="hidden sm:inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-md text-[#4A5568] hover:text-[#182235] hover:bg-[#E8DEC9] cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm leading-relaxed text-[#182235]">{book.description}</p>

            <div className="pt-2 border-t border-[#C7A96B]/30 text-xs text-[#4A5568] flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tabular">
              <span>{book.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span>{book.totalUnitsLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#182235] font-medium">{progressLine}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => toggleBookmark('book', book.id)}
              className={`inline-flex items-center justify-center gap-2 px-3.5 min-h-[44px] rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                bookmarked
                  ? 'border-[#7A5B21] bg-[#E8DEC9] text-[#5E4312]'
                  : 'border-[#C7A96B]/60 text-[#4A5568] hover:text-[#182235]'
              }`}
            >
              <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
              <span>{bookmarked ? t('common.bookmarked') : t('bookModal.bookmarkVolume')}</span>
            </button>

            <div className="grid grid-cols-2 sm:flex items-center gap-2">
              <button
                type="button"
                onClick={closeBookModal}
                className="px-4 min-h-[44px] rounded-md border border-[#C7A96B]/50 text-sm font-medium text-[#4A5568] hover:text-[#182235] cursor-pointer"
              >
                {t('common.close')}
              </button>
              <button
                type="button"
                onClick={handleOpenBook}
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-medium hover:bg-[#192742] transition-colors cursor-pointer"
              >
                <BookOpen size={15} aria-hidden="true" />
                <span>{t('bookModal.openBook')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
