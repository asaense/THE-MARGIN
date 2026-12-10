import {useState} from 'react';
import {Navigate, useNavigate} from 'react-router-dom';
import {ArrowRight, BookOpen, Check, Sparkles} from 'lucide-react';
import {useMargin} from '@/src/context/MarginContext';
import {LanguageSwitcher} from '@/src/components/LanguageSwitcher';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {useTranslation} from '@/src/i18n/useTranslation';
import {getLocalizedBooks} from '@/src/i18n/contentSelectors';

export function OnboardingPage() {
  const navigate = useNavigate();
  const {profile, isAuthenticated, completeOnboarding, updatePreferences} = useMargin();
  const {t, language} = useTranslation();
  const [step, setStep] = useState(1);

  if (!isAuthenticated || !profile) {
    return <Navigate to="/login" replace />;
  }

  const books = getLocalizedBooks(language);

  const finish = (skipped: boolean) => {
    completeOnboarding(skipped);
    navigate('/archive');
  };

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <main className="flex-1 flex items-center justify-center p-4 py-8">
        <div className="parchment-surface max-w-2xl w-full rounded-xl border border-[#C7A96B] shadow-2xl p-5 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#C7A96B]/30 pb-4">
            <div>
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#7A5B21]">
                {t('onboarding.stepLabel', {step})}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#182235] mt-1">
                {t('onboarding.welcome', {name: profile.displayName})}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => finish(true)}
              className="min-h-[44px] px-2 text-xs font-medium text-[#4A5568] hover:text-[#182235] underline cursor-pointer shrink-0"
            >
              {t('onboarding.skipTour')}
            </button>
          </div>

          {step === 1 && (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="p-2.5 rounded-lg bg-[#111C30] text-[#E4C88B] shrink-0">
                  <Sparkles size={20} aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-semibold text-[#182235]">
                    {t('onboarding.step1Title')}
                  </h2>
                  <p className="text-sm text-[#182235] leading-relaxed">
                    {t('onboarding.step1BodyBefore')}
                    <strong>{t('onboarding.step1BodyStrong')}</strong>
                    {t('onboarding.step1BodyAfter')}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-[#C7A96B]/45 bg-[#E8DEC9]/55 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-[#182235]">
                    {t('onboarding.languageLabel')}
                  </p>
                  <p className="text-xs text-[#4A5568] leading-relaxed">
                    {t('onboarding.languageHint')}
                  </p>
                </div>
                <LanguageSwitcher variant="parchment" size="standard" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('onboarding.step2Title')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {books.map((book) => (
                  <div
                    key={book.id}
                    className="rounded-lg border border-[#C7A96B]/45 bg-[#E8DEC9]/60 p-3.5 space-y-1"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-[#7A5B21] font-medium">
                      {book.volumeLabel}
                    </p>
                    <p className="font-display text-lg font-semibold text-[#182235]">{book.title}</p>
                    <p className="text-xs text-[#4A5568]">{book.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#182235]">
                {t('onboarding.step3Title')}
              </h2>
              <p className="text-sm text-[#4A5568]">{t('onboarding.step3Subtitle')}</p>
              <div className="space-y-2.5">
                <label className="flex items-center justify-between gap-3 rounded-lg border border-[#C7A96B]/45 bg-[#E8DEC9]/50 p-3.5 cursor-pointer">
                  <span className="text-sm font-medium text-[#182235]">
                    {t('onboarding.reduceMotion')}
                  </span>
                  <input
                    type="checkbox"
                    checked={profile.preferences.reducedMotion}
                    onChange={(e) => updatePreferences({reducedMotion: e.target.checked})}
                    className="w-4 h-4 accent-[#111C30]"
                  />
                </label>
                <label className="flex items-center justify-between gap-3 rounded-lg border border-[#C7A96B]/45 bg-[#E8DEC9]/50 p-3.5 cursor-pointer">
                  <span className="text-sm font-medium text-[#182235]">
                    {t('onboarding.highContrast')}
                  </span>
                  <input
                    type="checkbox"
                    checked={profile.preferences.highContrastText}
                    onChange={(e) => updatePreferences({highContrastText: e.target.checked})}
                    className="w-4 h-4 accent-[#111C30]"
                  />
                </label>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#C7A96B]/30">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="min-h-[44px] px-4 py-2 rounded-md border border-[#C7A96B]/60 text-sm font-medium text-[#182235] hover:bg-[#E8DEC9] cursor-pointer"
              >
                {t('onboarding.previous')}
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-medium hover:bg-[#192742] cursor-pointer"
              >
                <span>{t('onboarding.continue')}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => finish(false)}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-medium hover:bg-[#192742] cursor-pointer"
              >
                <BookOpen size={15} aria-hidden="true" />
                <span>{t('onboarding.enterArchive')}</span>
                <Check size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </main>

      <ArchiveFooter variant="auth" clearMobileNav={false} />
    </div>
  );
}
