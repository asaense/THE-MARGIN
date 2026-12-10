import {useRef, useState, type FormEvent} from 'react';
import {Link, Navigate, useNavigate} from 'react-router-dom';
import {ArrowRight, BookOpen, Compass, Feather, HelpCircle, ShieldCheck} from 'lucide-react';
import {useMargin} from '@/src/context/MarginContext';
import {CONNECTORS_CATALOG} from '@/src/data/connectors';
import {SCHOLAR_AVATARS} from '@/src/data/avatars';
import {ScholarAvatar} from '@/src/components/ScholarAvatar';
import {PWAInstallButton} from '@/src/components/PWAInstallButton';
import {AudioControlPopover} from '@/src/components/AudioControlPopover';
import {LanguageSwitcher} from '@/src/components/LanguageSwitcher';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {useTranslation} from '@/src/i18n/useTranslation';
import {getLocalizedBooks} from '@/src/i18n/contentSelectors';

export function WelcomeGatePage() {
  const {isAuthenticated, profile} = useMargin();
  const {t, language} = useTranslation();

  if (isAuthenticated && profile) {
    if (!profile.onboardingCompleted && !profile.onboardingSkipped) {
      return <Navigate to="/onboarding" replace />;
    }
    return <Navigate to="/archive" replace />;
  }

  const books = getLocalizedBooks(language);

  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <header className="border-b border-[#C7A96B]/20 bg-[#111C30]/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-md border border-[#C7A96B]/60 bg-[#192742] flex items-center justify-center shrink-0">
              <BookOpen size={17} className="text-[#E4C88B]" aria-hidden="true" />
            </span>
            <span className="font-display text-base sm:text-lg font-semibold tracking-wide truncate">
              THE MARGIN
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <PWAInstallButton />
            <AudioControlPopover />
            <LanguageSwitcher variant="dark" size="compact" />
            <Link
              to="/login"
              className="inline-flex items-center min-h-[44px] px-3 sm:px-3.5 rounded-md border border-[#C7A96B]/50 text-xs font-medium text-[#E4C88B] hover:bg-[#192742] transition-colors whitespace-nowrap"
            >
              {t('nav.signIn')}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-[#C7A96B]/20">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{backgroundImage: "url('/src/assets/images/grand_archive_scene_1796809358000.jpg')"}}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#111C30] via-[#111C30]/90 to-[#111C30]/70"
            aria-hidden="true"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#E4C88B] font-medium">
                {t('welcome.eyebrow')}
              </p>
              <h1 className="archive-hero-title font-display font-semibold text-[#F5EFE4]">
                {t('welcome.heroTitle')}
              </h1>
              <p className="text-base sm:text-lg text-[#B8C2D4] max-w-2xl leading-relaxed">
                {t('welcome.heroDesc')}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-md bg-[#C7A96B] text-[#111C30] font-semibold text-sm hover:bg-[#E4C88B] transition-colors"
                >
                  <span>{t('welcome.beginJourney')}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-md border border-[#C7A96B]/60 bg-[#192742]/80 text-[#F5EFE4] font-medium text-sm hover:bg-[#192742] transition-colors"
                >
                  <span>{t('welcome.returnDesk')}</span>
                </Link>
              </div>

              <div className="pt-2 flex items-start gap-2.5 text-xs text-[#B8C2D4] max-w-xl">
                <ShieldCheck size={16} className="text-[#8FB39A] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{t('welcome.syncNote')}</p>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="rounded-lg border border-[#C7A96B]/30 bg-[#192742]/85 p-3 flex flex-col gap-2.5"
                >
                  <img
                    src={book.coverImage}
                    alt={`${book.title} volume`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover rounded border border-[#C7A96B]/30"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#E4C88B]">
                      {book.totalUnitsLabel}
                    </p>
                    <h2 className="font-display text-lg font-semibold text-[#F5EFE4] leading-snug">
                      {book.title}
                    </h2>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg border border-[#C7A96B]/20 bg-[#192742]/60 p-5 space-y-2">
            <Compass size={20} className="text-[#E4C88B]" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-[#F5EFE4]">
              {t('welcome.f1Title')}
            </h3>
            <p className="text-sm text-[#B8C2D4] leading-relaxed">{t('welcome.f1Desc')}</p>
          </div>
          <div className="rounded-lg border border-[#C7A96B]/20 bg-[#192742]/60 p-5 space-y-2">
            <BookOpen size={20} className="text-[#8FB39A]" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-[#F5EFE4]">
              {t('welcome.f2Title', {count: CONNECTORS_CATALOG.length})}
            </h3>
            <p className="text-sm text-[#B8C2D4] leading-relaxed">{t('welcome.f2Desc')}</p>
          </div>
          <div className="rounded-lg border border-[#C7A96B]/20 bg-[#192742]/60 p-5 space-y-2">
            <Feather size={20} className="text-[#E4C88B]" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-[#F5EFE4]">
              {t('welcome.f3Title')}
            </h3>
            <p className="text-sm text-[#B8C2D4] leading-relaxed">{t('welcome.f3Desc')}</p>
          </div>
        </section>
      </main>

      <ArchiveFooter
        variant="auth"
        clearMobileNav={false}
        centered
        rightSlot={
          <Link
            to="/help"
            className="inline-flex items-center justify-center gap-1.5 text-xs text-[#B8C2D4] hover:text-[#E4C88B] transition-colors py-0.5"
          >
            <HelpCircle size={14} aria-hidden="true" />
            <span>{t('welcome.footerGuide')}</span>
          </Link>
        }
      />
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const {signIn, signInWithGoogle, isAuthenticated, cloudLoading} = useMargin();
  const {t} = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const googleClickLockRef = useRef(false);

  if (isAuthenticated) {
    return <Navigate to="/archive" replace />;
  }

  const handleGoogleSignIn = async () => {
    if (googleClickLockRef.current || cloudLoading) return;
    googleClickLockRef.current = true;
    setError(null);
    try {
      const res = await signInWithGoogle();
      if (!res.ok) {
        setError(res.error ?? t('auth.errGoogleFallback'));
        return;
      }
      navigate(res.isNewOnboarding ? '/onboarding' : '/archive');
    } finally {
      googleClickLockRef.current = false;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = signIn(email, password);
    if (!res.ok) {
      setError(res.error ?? t('auth.errSignInFallback'));
      return;
    }
    navigate('/archive');
  };

  return (
    <div className="min-h-screen bg-[#111C30] flex flex-col">
      <header className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-4 flex items-center justify-end">
        <LanguageSwitcher variant="dark" size="compact" />
      </header>

      <main className="flex-1 flex items-center justify-center p-4 py-8">
        <div className="parchment-surface max-w-md w-full rounded-xl border border-[#C7A96B] shadow-2xl p-5 sm:p-7 space-y-6">
          <div className="space-y-1">
            <Link to="/" className="text-xs font-medium uppercase tracking-wider text-[#7A5B21] hover:underline">
              &larr; {t('common.backToGate')}
            </Link>
            <h1 className="font-display text-3xl font-semibold text-[#182235]">
              {t('auth.loginTitle')}
            </h1>
            <p className="text-sm text-[#4A5568]">{t('auth.loginSubtitle')}</p>
          </div>

          {error && (
            <div role="alert" className="rounded-md border border-[#A62B21]/40 bg-[#A62B21]/10 px-3.5 py-2.5 text-sm text-[#A62B21]">
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={cloudLoading}
            onClick={handleGoogleSignIn}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-md bg-[#111C30] text-[#E4C88B] text-sm font-semibold hover:bg-[#192742] transition-colors disabled:opacity-50 cursor-pointer"
          >
            {cloudLoading ? t('auth.connectingCloud') : t('auth.continueGoogle')}
          </button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-[#C7A96B]/35" />
            <span className="shrink mx-3 text-[11px] uppercase tracking-wider text-[#4A5568]">
              {t('auth.orLocalProfile')}
            </span>
            <div className="flex-grow border-t border-[#C7A96B]/35" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-[#182235] mb-1">
                {t('auth.emailLabel')}
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="scholar@example.com"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#C7A96B]/60 bg-white text-[#182235] text-sm focus:outline-none focus:ring-2 focus:ring-[#111C30]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="login-password" className="block text-sm font-medium text-[#182235]">
                  {t('auth.passwordLabel')}
                </label>
                <Link to="/forgot-password" className="text-xs text-[#7A5B21] hover:underline">
                  {t('auth.forgotPassword')}
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#C7A96B]/60 bg-white text-[#182235] text-sm focus:outline-none focus:ring-2 focus:ring-[#111C30]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-md border border-[#111C30] text-[#182235] text-sm font-semibold hover:bg-[#E8DEC9] transition-colors cursor-pointer"
            >
              {t('auth.signInLocal')}
            </button>
          </form>

          <p className="text-xs text-[#4A5568] border-t border-[#C7A96B]/30 pt-4 text-center">
            {t('auth.newHere')}{' '}
            <Link to="/signup" className="font-semibold text-[#182235] hover:underline">
              {t('auth.createAccountLink')}
            </Link>
          </p>
        </div>
      </main>

      <ArchiveFooter variant="auth" clearMobileNav={false} />
    </div>
  );
}

export function SignUpPage() {
  const navigate = useNavigate();
  const {signUp, signInWithGoogle, isAuthenticated, cloudLoading} = useMargin();
  const {t} = useTranslation();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avatarId, setAvatarId] = useState(SCHOLAR_AVATARS[0].id);
  const [error, setError] = useState<string | null>(null);
  const googleClickLockRef = useRef(false);

  if (isAuthenticated) {
    return <Navigate to="/archive" replace />;
  }

  const handleGoogleSignUp = async () => {
    if (googleClickLockRef.current || cloudLoading) return;
    googleClickLockRef.current = true;
    setError(null);
    try {
      const res = await signInWithGoogle();
      if (!res.ok) {
        setError(res.error ?? t('auth.errGoogleFallback'));
        return;
      }
      navigate(res.isNewOnboarding ? '/onboarding' : '/archive');
    } finally {
      googleClickLockRef.current = false;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = signUp({displayName, email, password, avatarId});
    if (!res.ok) {
      setError(res.error ?? t('auth.errSignUpFallback'));
      return;
    }
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-[#111C30] flex flex-col">
      <header className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-4 flex items-center justify-end">
        <LanguageSwitcher variant="dark" size="compact" />
      </header>

      <main className="flex-1 flex items-center justify-center p-4 py-8">
        <div className="parchment-surface max-w-lg w-full rounded-xl border border-[#C7A96B] shadow-2xl p-5 sm:p-7 space-y-6">
          <div className="space-y-1">
            <Link to="/" className="text-xs font-medium uppercase tracking-wider text-[#7A5B21] hover:underline">
              &larr; {t('common.backToGate')}
            </Link>
            <h1 className="font-display text-3xl font-semibold text-[#182235]">
              {t('auth.signUpTitle')}
            </h1>
            <p className="text-sm text-[#4A5568]">{t('auth.signUpSubtitle')}</p>
          </div>

          {error && (
            <div role="alert" className="rounded-md border border-[#A62B21]/40 bg-[#A62B21]/10 px-3.5 py-2.5 text-sm text-[#A62B21]">
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={cloudLoading}
            onClick={handleGoogleSignUp}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-md bg-[#111C30] text-[#E4C88B] text-sm font-semibold hover:bg-[#192742] transition-colors disabled:opacity-50 cursor-pointer"
          >
            {cloudLoading ? t('auth.connectingCloud') : t('auth.continueGoogle')}
          </button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-[#C7A96B]/35" />
            <span className="shrink mx-3 text-[11px] uppercase tracking-wider text-[#4A5568]">
              {t('auth.orLocalProfile')}
            </span>
            <div className="flex-grow border-t border-[#C7A96B]/35" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="signup-name" className="block text-sm font-medium text-[#182235] mb-1">
                {t('auth.displayNameLabel')}
              </label>
              <input
                id="signup-name"
                type="text"
                required
                minLength={2}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={t('auth.displayNamePlaceholder')}
                className="w-full px-3.5 py-2.5 rounded-md border border-[#C7A96B]/60 bg-white text-[#182235] text-sm focus:outline-none focus:ring-2 focus:ring-[#111C30]"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-[#182235] mb-1">
                {t('auth.emailLabel')}
              </label>
              <input
                id="signup-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="scholar@example.com"
                className="w-full px-3.5 py-2.5 rounded-md border border-[#C7A96B]/60 bg-white text-[#182235] text-sm focus:outline-none focus:ring-2 focus:ring-[#111C30]"
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-sm font-medium text-[#182235] mb-1">
                {t('auth.passwordMinLabel')}
              </label>
              <input
                id="signup-password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('auth.passwordPlaceholder')}
                className="w-full px-3.5 py-2.5 rounded-md border border-[#C7A96B]/60 bg-white text-[#182235] text-sm focus:outline-none focus:ring-2 focus:ring-[#111C30]"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-[#182235] mb-2">
                {t('auth.chooseCrest')}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SCHOLAR_AVATARS.map((av) => {
                  const selected = avatarId === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setAvatarId(av.id)}
                      className={`flex items-center gap-2 min-h-[44px] p-2 rounded-md border text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#111C30] bg-[#E8DEC9]'
                          : 'border-[#C7A96B]/40 bg-white/70 hover:bg-[#E8DEC9]/60'
                      }`}
                    >
                      <ScholarAvatar avatarId={av.id} size="sm" />
                      <span className="text-xs font-medium text-[#182235] leading-tight">
                        {av.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742] transition-colors cursor-pointer"
            >
              {t('auth.createAndEnter')}
            </button>
          </form>

          <p className="text-xs text-[#4A5568] border-t border-[#C7A96B]/30 pt-4 text-center">
            {t('auth.alreadyRegistered')}{' '}
            <Link to="/login" className="font-semibold text-[#182235] hover:underline">
              {t('nav.signIn')}
            </Link>
          </p>
        </div>
      </main>

      <ArchiveFooter variant="auth" clearMobileNav={false} />
    </div>
  );
}

export function ForgotPasswordPage() {
  const {resetLocalPassword} = useMargin();
  const {t} = useTranslation();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const res = resetLocalPassword(email, newPassword);
    if (!res.ok) {
      setError(res.error ?? t('auth.errResetFallback'));
      return;
    }
    setMessage(t('auth.resetSuccess'));
    setNewPassword('');
  };

  return (
    <div className="min-h-screen bg-[#111C30] flex flex-col">
      <header className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-4 flex items-center justify-end">
        <LanguageSwitcher variant="dark" size="compact" />
      </header>

      <main className="flex-1 flex items-center justify-center p-4 py-8">
        <div className="parchment-surface max-w-md w-full rounded-xl border border-[#C7A96B] shadow-2xl p-7 space-y-5">
          <div>
            <Link to="/login" className="text-xs font-medium uppercase tracking-wider text-[#7A5B21] hover:underline">
              &larr; {t('auth.backToSignIn')}
            </Link>
            <h1 className="font-display text-3xl font-semibold text-[#182235] mt-1">
              {t('auth.resetTitle')}
            </h1>
            <p className="text-sm text-[#4A5568]">{t('auth.resetSubtitle')}</p>
          </div>

          {error && (
            <div role="alert" className="rounded-md border border-[#A62B21]/40 bg-[#A62B21]/10 px-3.5 py-2.5 text-sm text-[#A62B21]">
              {error}
            </div>
          )}

          {message && (
            <div role="status" className="rounded-md border border-[#2E4F3A]/40 bg-[#2E4F3A]/10 px-3.5 py-2.5 text-sm text-[#2E4F3A]">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="reset-email" className="block text-sm font-medium text-[#182235] mb-1">
                {t('auth.registeredEmail')}
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md border border-[#C7A96B]/60 bg-white text-[#182235] text-sm"
              />
            </div>
            <div>
              <label htmlFor="reset-password" className="block text-sm font-medium text-[#182235] mb-1">
                {t('auth.newPassword')}
              </label>
              <input
                id="reset-password"
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md border border-[#C7A96B]/60 bg-white text-[#182235] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742] cursor-pointer"
            >
              {t('auth.updatePassword')}
            </button>
          </form>
        </div>
      </main>

      <ArchiveFooter variant="auth" clearMobileNav={false} />
    </div>
  );
}
