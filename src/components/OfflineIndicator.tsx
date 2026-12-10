import {useEffect, useState} from 'react';
import {WifiOff} from 'lucide-react';
import {useTranslation} from '@/src/i18n/useTranslation';

export function OfflineIndicator() {
  const {t} = useTranslation();
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-4 left-3 right-3 sm:right-auto sm:left-4 z-50 flex items-center gap-2 rounded-lg border border-[#C7A96B]/60 bg-[#192742] px-3.5 py-2 text-xs text-[#F5EFE4] shadow-lg"
    >
      <WifiOff size={15} className="text-[#E4C88B] shrink-0" aria-hidden="true" />
      <span>{t('offline.notice')}</span>
    </div>
  );
}
