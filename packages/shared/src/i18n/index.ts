import { am } from './translations/am.js';
import { en } from './translations/en.js';
import type { Locale, TranslationKey, TranslationMap } from './types.js';

const translations: Record<string, TranslationMap> = { am, en };

let currentLocale: Locale = 'am';

export function setLocale(locale: Locale): void {
  currentLocale = locale;
}

export function getLocale(): Locale {
  return currentLocale;
}

export function t(key: TranslationKey, locale?: Locale): string {
  const l = locale ?? currentLocale;
  const map = translations[l] ?? translations['en'];
  return map?.[key] ?? key;
}

export function registerTranslations(locale: Locale, map: TranslationMap): void {
  translations[locale] = { ...translations[locale], ...map };
}

export type { Locale, TranslationKey, TranslationMap } from './types.js';
