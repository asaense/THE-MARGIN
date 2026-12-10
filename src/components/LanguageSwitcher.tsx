import {Globe} from 'lucide-react';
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
      : 'inline-flex items-center rounded-md border border-[#C7A96B]/35 bg-[#192742] p-0.5';

  const activeBtnClass =
    variant === 'parchment'
      ? 'bg-[#111C30] text-[#E4C88B] shadow-sm'
      : 'bg-[#C7A96B] text-[#111C30] shadow-sm';

  const inactiveBtnClass =
    variant === 'parchment'
      ? 'text-[#4A5568] hover:text-[#182235]'
      : 'text-[#B8C2D4] hover:text-[#F5EFE4]';

  const btnHeightClass = size === 'standard' ? 'min-h-[40px] px-3' : 'min-h-[38px] px-2.5';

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
      <span
        className={`hidden sm:inline-flex items-center pl-2 pr-1 ${
          variant === 'parchment' ? 'text-[#7A5B21]' : 'text-[#E4C88B]'
        }`}
        aria-hidden="true"
      >
        <Globe size={13} />
      </span>
      {options.map((opt) => {
        const active = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLanguage(opt.code)}
            aria-pressed={active}
            aria-label={opt.name}
            className={`${btnHeightClass} rounded text-[11px] font-mono-tabular font-semibold tracking-wider transition-colors cursor-pointer ${
              active ? activeBtnClass : inactiveBtnClass
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
