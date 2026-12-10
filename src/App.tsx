import {type ReactNode} from 'react';
import {BrowserRouter, Link, Navigate, Route, Routes} from 'react-router-dom';
import {AlertTriangle, Award, X} from 'lucide-react';
import {ErrorBoundary} from '@/src/components/ErrorBoundary';
import {MarginProvider, useMargin} from '@/src/context/MarginContext';
import {BookPreviewModal} from '@/src/components/BookPreviewModal';
import {OfflineIndicator} from '@/src/components/OfflineIndicator';
import {AudioManager} from '@/src/components/AudioManager';
import {MobileBottomNav} from '@/src/components/MobileBottomNav';
import {ArchiveFooter} from '@/src/components/ArchiveFooter';
import {useTranslation} from '@/src/i18n/useTranslation';
import {
  ForgotPasswordPage,
  LoginPage,
  SignUpPage,
  WelcomeGatePage,
} from '@/src/features/auth/AuthPages';
import {OnboardingPage} from '@/src/features/onboarding/OnboardingPage';
import {GrandArchivePage} from '@/src/features/archive/GrandArchivePage';
import {FoundationsIndexPage, LearningSanctumPage} from '@/src/features/foundations/FoundationsPage';
import {ConnectionIndexPage, ConnectorDetailPage} from '@/src/features/connection/ConnectionPage';
import {
  TrialChamberPage,
  WritersChallengeIndexPage,
} from '@/src/features/writers-challenge/WritersChallengePage';
import {ScholarsJournalPage} from '@/src/features/journal/ScholarsJournalPage';
import {ProfilePage} from '@/src/features/profile/ProfilePage';
import {SettingsPage} from '@/src/features/settings/SettingsPage';
import {HelpPage} from '@/src/features/help/HelpPage';

function AuthLoadingScreen() {
  const {t} = useTranslation();
  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex items-center justify-center p-4">
      <div className="text-center space-y-2">
        <p className="font-display text-2xl text-[#E4C88B]">{t('app.openingArchive')}</p>
        <p className="text-xs text-[#B8C2D4]">{t('app.restoringProgress')}</p>
      </div>
    </div>
  );
}

function ProtectedRoute({children}: {children: ReactNode}) {
  const {isAuthenticated, authReady, cloudLoading} = useMargin();
  if (!authReady || cloudLoading) {
    return <AuthLoadingScreen />;
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function NotFoundPage() {
  const {isAuthenticated} = useMargin();
  const {t} = useTranslation();
  return (
    <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="parchment-surface max-w-md w-full rounded-xl border border-[#C7A96B] p-7 text-center space-y-4">
          <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#7A5B21]">
            {t('app.notFoundCode')}
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#182235]">
            {t('app.notFoundTitle')}
          </h1>
          <p className="text-sm text-[#4A5568]">{t('app.notFoundDesc')}</p>
          <Link
            to={isAuthenticated ? '/archive' : '/'}
            className="inline-block px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742]"
          >
            {isAuthenticated ? t('app.returnArchive') : t('app.returnEntrance')}
          </Link>
        </div>
      </div>
      <ArchiveFooter variant="auth" />
    </div>
  );
}

function GlobalBanners() {
  const {toast, dismissToast, cloudError, pendingSyncCount, retryCloudSync, clearCloudError} =
    useMargin();
  const {t} = useTranslation();
  return (
    <>
      {cloudError && (
        <div
          role="alert"
          className="fixed top-20 right-4 z-50 max-w-md rounded-xl border border-[#F28B82] bg-[#192742] text-[#F5EFE4] p-4 shadow-2xl flex items-start gap-3"
        >
          <AlertTriangle size={18} className="text-[#F28B82] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 text-xs space-y-2 break-words">
            <p className="font-semibold text-[#F28B82]">{t('app.cloudSyncNotice')}</p>
            <p className="text-[#B8C2D4]">{cloudError}</p>
            <div className="flex flex-wrap items-center gap-2">
              {pendingSyncCount > 0 && (
                <button
                  type="button"
                  onClick={() => void retryCloudSync()}
                  className="px-2.5 py-1 rounded bg-[#C7A96B] text-[#111C30] font-semibold hover:bg-[#E4C88B] cursor-pointer"
                >
                  {t('app.retrySyncCount', {count: pendingSyncCount})}
                </button>
              )}
              <button
                type="button"
                onClick={clearCloudError}
                className="px-2.5 py-1 rounded border border-[#C7A96B]/40 text-[#B8C2D4] hover:text-[#F5EFE4] cursor-pointer"
              >
                {t('common.dismiss')}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-4 left-3 right-3 sm:left-auto sm:right-4 z-50 sm:max-w-sm rounded-xl border border-[#E4C88B] bg-[#192742] text-[#F5EFE4] p-4 shadow-2xl flex items-start gap-3"
        >
          <Award size={18} className="text-[#E4C88B] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 space-y-0.5">
            <p className="text-xs font-semibold text-[#E4C88B]">{toast.title}</p>
            <p className="text-xs text-[#B8C2D4]">{toast.detail}</p>
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label={t('app.dismissNotification')}
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-[#B8C2D4] hover:text-[#F5EFE4] cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MarginProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<WelcomeGatePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/help" element={<HelpPage />} />

            <Route
              path="/onboarding"
              element={
                <ProtectedRoute>
                  <OnboardingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/archive"
              element={
                <ProtectedRoute>
                  <GrandArchivePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/books/foundations"
              element={
                <ProtectedRoute>
                  <FoundationsIndexPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/books/foundations/:lessonId"
              element={
                <ProtectedRoute>
                  <LearningSanctumPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/books/connection"
              element={
                <ProtectedRoute>
                  <ConnectionIndexPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/books/connection/:connectorId"
              element={
                <ProtectedRoute>
                  <ConnectorDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/books/writers-challenge"
              element={
                <ProtectedRoute>
                  <WritersChallengeIndexPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/books/writers-challenge/:trialId"
              element={
                <ProtectedRoute>
                  <TrialChamberPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/books/scholars-journal"
              element={
                <ProtectedRoute>
                  <ScholarsJournalPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>

          <AudioManager />
          <BookPreviewModal />
          <MobileBottomNav />
          <GlobalBanners />
          <OfflineIndicator />
        </BrowserRouter>
      </MarginProvider>
    </ErrorBoundary>
  );
}
