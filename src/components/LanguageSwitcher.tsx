import {Fragment} from 'react';
import {useMargin} from '@/src/context/MarginContext';
import type {AppLanguage} from '@/src/types/margin';

interface LanguageSwitcherProps {
  variant?: 'dark' | 'parchment';
  size?: 'compact' | 'standard';
}

export function LanguageSwitcher({
  variant = 'dark',
  size = 'compact',
}: LanguageSwitcherProps) {
  const {language, setLanguage} = useMargin();

  const ariaGroupLabel =
    language === 'id' ? 'Pilih bahasa antarmuka' : 'Select interface language';

  const wrapperClass =
    variant === 'parchment'
      ? 'inline-flex items-center rounded-md border border-[#C7A96B]/60 bg-[#E8DEC9]/80 p-0.5'
      : 'inline-flex items-center rounded-md border border-[#C7A96B]/45 bg-transparent p-0.5';

  const activeBtnClass =
    variant === 'parchment'
      ? 'bg-[#C7A96B] text-[#111C30] shadow-sm'
      : 'bg-[#C7A96B] text-[#111C30] shadow-sm';

  const inactiveBtnClass =
    variant === 'parchment'
      ? 'bg-transparent text-[#4A5568] hover:text-[#182235]'
      : 'bg-transparent text-[#F5EFE4] hover:text-[#E4C88B]';

  const dividerClass =
    variant === 'parchment'
      ? 'text-[#7A5B21]/50'
      : 'text-[#C7A96B]/55';

  const btnSizeClass =
    size === 'standard'
      ? 'min-h-[38px] px-3 text-xs'
      : 'min-h-[32px] sm:min-h-[34px] px-2 sm:px-2.5 text-[11px]';

  const options: {code: AppLanguage; label: string; name: string}[] = [
    {code: 'en', label: 'EN', name: 'English'},
    {code: 'id', label: 'ID', name: 'Bahasa Indonesia'},
  ];

  return (
    <div
      role="group"
      aria-label={ariaGroupLabel}
      className={`${wrapperClass} shrink-0`}
    >
      {options.map((opt, idx) => {
        const active = language === opt.code;
        return (
          <Fragment key={opt.code}>
            {idx > 0 && (
              <span
                aria-hidden="true"
                className={`px-0.5 text-[11px] font-mono-tabular select-none ${dividerClass}`}
              >
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => setLanguage(opt.code)}
              aria-pressed={active}
              aria-label={opt.name}
              className={`${btnSizeClass} rounded font-mono-tabular font-semibold tracking-wider transition-colors cursor-pointer ${
                active ? activeBtnClass : inactiveBtnClass
              }`}
            >
              {opt.label}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}
