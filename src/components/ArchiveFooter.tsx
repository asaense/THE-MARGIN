import {useMargin} from '@/src/context/MarginContext';

export const MANDATORY_FOOTER_ATTRIBUTION =
  'Developed as part of the TRANSLATING course by Anisa Putri (23030250085).';

interface ArchiveFooterProps {
  variant?: 'dark' | 'room' | 'auth';
  clearMobileNav?: boolean;
  rightSlot?: React.ReactNode;
  centered?: boolean;
}

export function ArchiveFooter({
  variant = 'dark',
  clearMobileNav,
  rightSlot,
  centered = false,
}: ArchiveFooterProps) {
  const {isAuthenticated} = useMargin();
  const needsBottomNavClearance = clearMobileNav ?? isAuthenticated;

  const containerClasses =
    variant === 'room'
      ? 'relative z-20 border-t border-[#C7A96B]/25 bg-[#080E1A]/85 backdrop-blur-sm text-[#B8C2D4]'
      : variant === 'auth'
        ? 'border-t border-[#C7A96B]/20 bg-[#0D1628]/70 text-[#B8C2D4]'
        : 'border-t border-[#C7A96B]/20 bg-[#0D1628]/85 text-[#B8C2D4]';

  const spacingClasses = needsBottomNavClearance
    ? 'pt-4 pb-[calc(5rem+env(safe-area-inset-bottom))] md:py-5'
    : 'py-5';

  return (
    <footer className={`${containerClasses} ${spacingClasses} px-4 sm:px-6 text-xs`}>
      {centered ? (
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-2 text-center">
          <p className="text-[#D5DFEE] leading-relaxed text-xs sm:text-[13px]">
            {MANDATORY_FOOTER_ATTRIBUTION}
          </p>
          {rightSlot ? <div className="flex items-center justify-center">{rightSlot}</div> : null}
        </div>
      ) : (
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-[#D5DFEE] leading-relaxed">{MANDATORY_FOOTER_ATTRIBUTION}</p>
          {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
        </div>
      )}
    </footer>
  );
}
