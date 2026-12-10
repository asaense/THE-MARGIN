import {useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {BookOpen, HelpCircle, Menu, Settings, Sparkles, User, X} from 'lucide-react';
import {useMargin} from '@/src/context/MarginContext';
import {ScholarAvatar} from '@/src/components/ScholarAvatar';
import {PWAInstallButton} from '@/src/components/PWAInstallButton';
import {AudioControlPopover} from '@/src/components/AudioControlPopover';
import {LanguageSwitcher} from '@/src/components/LanguageSwitcher';
import {useTranslation} from '@/src/i18n/useTranslation';
import type {UiKey} from '@/src/i18n/ui';

const NAV_ITEMS: {labelKey: UiKey; to: string}[] = [
  {labelKey: 'nav.archive', to: '/archive'},
  {labelKey: 'nav.foundations', to: '/books/foundations'},
  {labelKey: 'nav.connection', to: '/books/connection'},
  {labelKey: 'nav.trials', to: '/books/writers-challenge'},
  {labelKey: 'nav.journal', to: '/books/scholars-journal'},
];

export function TopBar() {
  const {profile, isAuthenticated} = useMargin();
  const {t} = useTranslation();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#C7A96B]/20 bg-[#111C30]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          to={isAuthenticated ? '/archive' : '/'}
          className="flex items-center gap-2 sm:gap-2.5 text-[#F5EFE4] hover:text-[#E4C88B] transition-colors shrink-0 min-h-[44px]"
        >
          <span className="w-9 h-9 rounded-md border border-[#C7A96B]/60 bg-[#192742] flex items-center justify-center shrink-0">
            <BookOpen size={17} className="text-[#E4C88B]" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base sm:text-lg font-semibold tracking-wide whitespace-nowrap">
              THE MARGIN
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#B8C2D4] whitespace-nowrap">
              CONNEXT Archive
            </span>
          </span>
        </Link>

        {isAuthenticated && (
          <nav aria-label={t('nav.archiveNavAria')} className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                location.pathname === item.to ||
                (item.to !== '/archive' && location.pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#192742] text-[#E4C88B] border border-[#C7A96B]/50'
                      : 'text-[#B8C2D4] hover:text-[#F5EFE4] hover:bg-[#192742]/60'
                  }`}
                >
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageSwitcher variant="dark" size="compact" />

          <PWAInstallButton />

          <AudioControlPopover />

          <Link
            to="/help"
            aria-label={t('nav.helpAria')}
            className="hidden sm:inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-[#C7A96B]/25 text-[#B8C2D4] hover:text-[#E4C88B] hover:border-[#C7A96B]/60 transition-colors"
          >
            <HelpCircle size={17} />
          </Link>

          {isAuthenticated && profile ? (
            <>
              <Link
                to="/books/scholars-journal"
                title={t('common.knowledgeShards')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-md border border-[#C7A96B]/30 bg-[#192742] text-xs font-mono-tabular text-[#E4C88B] whitespace-nowrap shrink-0"
              >
                <Sparkles size={13} aria-hidden="true" />
                <span>
                  {profile.knowledgeShards} {t('common.shards')}
                </span>
              </Link>

              <Link
                to="/settings"
                aria-label={t('nav.settings')}
                className="hidden sm:inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-[#C7A96B]/25 text-[#B8C2D4] hover:text-[#E4C88B] hover:border-[#C7A96B]/60 transition-colors"
              >
                <Settings size={17} />
              </Link>

              <Link
                to="/profile"
                aria-label={t('nav.profileAria', {name: profile.displayName})}
                className="inline-flex items-center gap-2 pl-1.5 pr-2 sm:pr-2.5 min-h-[44px] rounded-md border border-[#C7A96B]/30 bg-[#192742] hover:border-[#C7A96B]/70 transition-colors shrink-0"
              >
                <ScholarAvatar
                  avatarId={profile.avatarId}
                  photoURL={profile.photoURL}
                  displayName={profile.displayName}
                  size="sm"
                />
                <span className="hidden lg:inline text-xs font-medium text-[#F5EFE4] max-w-[120px] truncate">
                  {profile.displayName}
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                aria-expanded={mobileOpen}
                className="sm:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-[#C7A96B]/35 bg-[#192742] text-[#F5EFE4] cursor-pointer"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-md border border-[#C7A96B]/60 bg-[#192742] text-xs font-medium text-[#E4C88B] hover:bg-[#C7A96B]/15 transition-colors whitespace-nowrap shrink-0"
            >
              <User size={14} aria-hidden="true" />
              <span>{t('nav.signIn')}</span>
            </Link>
          )}
        </div>
      </div>

      {isAuthenticated && mobileOpen && (
        <div className="sm:hidden border-t border-[#C7A96B]/20 bg-[#111C30] px-4 py-3 space-y-1.5">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-[#C7A96B]/15">
            <span className="text-[#B8C2D4] truncate pr-2">{profile?.displayName}</span>
            <span className="font-mono-tabular text-[#E4C88B] shrink-0">
              {profile?.knowledgeShards ?? 0} {t('common.shards')}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              to="/profile"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] px-3 rounded-md border border-[#C7A96B]/25 bg-[#192742] flex items-center gap-2 text-xs font-medium text-[#F5EFE4]"
            >
              <User size={14} className="text-[#E4C88B]" aria-hidden="true" />
              <span>{t('nav.scholarCrest')}</span>
            </Link>
            <Link
              to="/settings"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] px-3 rounded-md border border-[#C7A96B]/25 bg-[#192742] flex items-center gap-2 text-xs font-medium text-[#F5EFE4]"
            >
              <Settings size={14} className="text-[#E4C88B]" aria-hidden="true" />
              <span>{t('nav.settings')}</span>
            </Link>
            <Link
              to="/help"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] px-3 rounded-md border border-[#C7A96B]/25 bg-[#192742] flex items-center gap-2 text-xs font-medium text-[#F5EFE4] col-span-2"
            >
              <HelpCircle size={14} className="text-[#E4C88B]" aria-hidden="true" />
              <span>{t('nav.helpMobile')}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
