export type Locale = 'am' | 'om' | 'ti' | 'en';

export type TranslationKey = string;
export type TranslationMap = Record<TranslationKey, string>;
export type Translations = Record<Locale, TranslationMap>;
