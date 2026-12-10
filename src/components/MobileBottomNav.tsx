import {Link, useLocation} from 'react-router-dom';
import {BookOpen, Compass, Feather, Library, ShieldCheck} from 'lucide-react';
import {useMargin} from '@/src/context/MarginContext';
import {useTranslation} from '@/src/i18n/useTranslation';
import type {UiKey} from '@/src/i18n/ui';

const MOBILE_TABS: {labelKey: UiKey; to: string; icon: typeof Library}[] = [
  {labelKey: 'nav.archive', to: '/archive', icon: Library},
  {labelKey: 'nav.foundations', to: '/books/foundations', icon: BookOpen},
  {labelKey: 'nav.connectionShort', to: '/books/connection', icon: Compass},
  {labelKey: 'nav.trials', to: '/books/writers-challenge', icon: ShieldCheck},
  {labelKey: 'nav.journal', to: '/books/scholars-journal', icon: Feather},
];

export function MobileBottomNav() {
  const {isAuthenticated} = useMargin();
  const {t} = useTranslation();
  const location = useLocation();

  if (!isAuthenticated) return null;
  if (location.pathname.startsWith('/onboarding')) return null;

  return (
    <nav
      aria-label={t('nav.mobileNavAria')}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#C7A96B]/25 bg-[#111C30]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 items-stretch max-w-lg mx-auto">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active =
            location.pathname === tab.to ||
            (tab.to !== '/archive' && location.pathname.startsWith(tab.to));
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`min-h-[50px] py-1.5 px-1 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                active
                  ? 'text-[#E4C88B] bg-[#192742]/80 border-t-2 border-[#E4C88B]'
                  : 'text-[#B8C2D4] hover:text-[#F5EFE4]'
              }`}
            >
              <Icon size={17} aria-hidden="true" />
              <span className="truncate max-w-full">{t(tab.labelKey)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
