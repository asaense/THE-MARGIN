import {useEffect, useState} from 'react';
import {Download, Share, X} from 'lucide-react';
import {useTranslation} from '@/src/i18n/useTranslation';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'}>;
}

export function PWAInstallButton() {
  const {t} = useTranslation();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as {standalone?: boolean}).standalone === true;
    setIsInstalled(standalone);

    const ios =
      /iPad|iPhone|iPod/.test(window.navigator.userAgent) &&
      !(window as unknown as {MSStream?: unknown}).MSStream;
    setIsIOS(ios);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (isInstalled) return null;

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const {outcome} = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  if (deferredPrompt) {
    return (
      <button
        type="button"
        onClick={handleInstall}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#C7A96B]/60 bg-[#192742] text-[#E4C88B] text-xs font-medium hover:bg-[#C7A96B]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download size={14} aria-hidden="true" />
        <span>{t('pwa.installApp')}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#C7A96B]/60 bg-[#192742] text-[#E4C88B] text-xs font-medium hover:bg-[#C7A96B]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Share size={14} aria-hidden="true" />
          <span>{t('pwa.install')}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t('pwa.iosAria')}
            className="fixed inset-0 z-50 bg-[#0B1220]/80 flex items-center justify-center p-4"
          >
            <div className="parchment-surface max-w-sm w-full rounded-xl p-6 border border-[#C7A96B] shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-semibold text-[#182235]">
                  {t('pwa.iosTitle')}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t('pwa.iosCloseAria')}
                  className="p-1 rounded-md text-[#4A5568] hover:text-[#182235] cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <ol className="text-sm text-[#182235] space-y-2 list-decimal pl-5">
                <li>{t('pwa.iosStep1')}</li>
                <li>{t('pwa.iosStep2')}</li>
                <li>{t('pwa.iosStep3')}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-medium hover:bg-[#192742] cursor-pointer"
              >
                {t('pwa.gotIt')}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
