import {Link} from 'react-router-dom';
import {BookOpen, Compass, Globe, HelpCircle, Keyboard, Music, Sparkles} from 'lucide-react';
import {TopBar} from '@/src/components/TopBar';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {useMargin} from '@/src/context/MarginContext';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {useTranslation} from '@/src/i18n/useTranslation';

export function HelpPage() {
  const {isAuthenticated} = useMargin();
  const {t} = useTranslation();

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <TopBar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 pb-8 md:py-8 space-y-6">
        <div className="border-b border-[#C7A96B]/20 pb-4">
          <Link
            to={isAuthenticated ? '/archive' : '/'}
            className="text-xs text-[#E4C88B] hover:underline"
          >
            &larr; {isAuthenticated ? t('common.backToArchive') : t('app.returnEntrance')}
          </Link>
          <h1 className="archive-display-title font-display font-semibold text-[#F5EFE4] mt-2">
            {t('help.title')}
          </h1>
        </div>

        <article className="parchment-surface rounded-xl border border-[#C7A96B] p-5 sm:p-8 space-y-7">
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#7A5B21]">
              <BookOpen size={18} aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('help.sourceTitle')}
              </h2>
            </div>
            <p className="text-sm text-[#182235] leading-relaxed">
              {t('help.sourceBodyBefore')}
              <strong>{t('help.sourceBodyStrong')}</strong>
              {t('help.sourceBodyAfter')}
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#7A5B21]">
              <Compass size={18} aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('help.volumesTitle')}
              </h2>
            </div>
            <ul className="list-disc pl-5 text-sm text-[#182235] space-y-1.5">
              <li>
                <strong>{t('help.f1Title')}</strong>
                {t('help.f1Desc')}
              </li>
              <li>
                <strong>{t('help.f2Title', {count: CONNECTORS_CATALOG.length})}</strong>
                {t('help.f2Desc')}
              </li>
              <li>
                <strong>{t('help.f3Title')}</strong>
                {t('help.f3Desc')}
              </li>
              <li>
                <strong>{t('help.f4Title')}</strong>
                {t('help.f4Desc')}
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#7A5B21]">
              <Sparkles size={18} aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('help.masteryTitle')}
              </h2>
            </div>
            <p className="text-sm text-[#182235] leading-relaxed">{t('help.masteryBody')}</p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#7A5B21]">
              <Globe size={18} aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('help.bilingualTitle')}
              </h2>
            </div>
            <p className="text-sm text-[#182235] leading-relaxed">{t('help.bilingualBody')}</p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#7A5B21]">
              <Music size={18} aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('help.audioTitle')}
              </h2>
            </div>
            <p className="text-sm text-[#182235] leading-relaxed">
              {t('help.audioBodyBefore')}
              <Link to="/settings" className="underline font-semibold">
                {t('help.settingsLink')}
              </Link>
              {t('help.audioBodyAfter')}
            </p>
          </section>

          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[#7A5B21]">
              <Keyboard size={18} aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('help.a11yTitle')}
              </h2>
            </div>
            <p className="text-sm text-[#182235] leading-relaxed">
              {t('help.a11yBodyBefore')}
              <Link to="/settings" className="underline font-semibold">
                {t('help.settingsLink')}
              </Link>
              .
            </p>
          </section>

          <section className="pt-2 border-t border-[#C7A96B]/30 flex items-center gap-2 text-xs text-[#4A5568]">
            <HelpCircle size={14} aria-hidden="true" />
            <span>{t('help.mottoLine')}</span>
          </section>
        </article>
      </main>

      <ArchiveFooter />
    </div>
  );
}
