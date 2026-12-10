import {Component, type ErrorInfo, type ReactNode} from 'react';
import {readStoredGuestLanguage} from '@/src/i18n/languageStorage';
import {translateUi} from '@/src/i18n/useTranslation';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {hasError: false, message: ''};

  static getDerivedStateFromError(error: Error): State {
    return {hasError: true, message: error.message || 'An unexpected error occurred.'};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const lang = readStoredGuestLanguage();
      return (
        <div className="min-h-screen bg-[#111C30] text-[#F5EFE4] flex items-center justify-center p-4">
          <div className="parchment-surface max-w-lg w-full rounded-xl border border-[#C7A96B] p-7 space-y-4">
            <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#A62B21]">
              {translateUi(lang, 'app.errorEyebrow')}
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#182235]">
              {translateUi(lang, 'app.errorTitle')}
            </h1>
            <p className="text-sm text-[#4A5568] break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-md bg-[#111C30] text-[#F5EFE4] text-sm font-semibold hover:bg-[#192742] cursor-pointer"
            >
              {translateUi(lang, 'app.reloadApp')}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
