import {useCallback} from 'react';
import {useMargin} from '@/src/context/MarginContext';
import {UI_DICTIONARIES, type UiKey} from '@/src/i18n/ui';
import type {AppLanguage} from '@/src/types/margin';

export function translateUi(
  language: AppLanguage,
  key: UiKey,
  vars?: Record<string, string | number>
): string {
  const dict = UI_DICTIONARIES[language] ?? UI_DICTIONARIES.en;
  let template = dict[key] ?? UI_DICTIONARIES.en[key] ?? key;
  if (vars) {
    for (const [varName, value] of Object.entries(vars)) {
      template = template.replace(new RegExp(`\\{${varName}\\}`, 'g'), String(value));
    }
  }
  return template;
}

export function useTranslation() {
  const {language, setLanguage} = useMargin();

  const t = useCallback(
    (key: UiKey, vars?: Record<string, string | number>) =>
      translateUi(language, key, vars),
    [language]
  );

  return {language, setLanguage, t};
}
