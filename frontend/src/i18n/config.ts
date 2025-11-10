/**
 * i18n Configuration for FOLIO LMS
 *
 * Bilingual support for Ministry of Oman deployment
 * Supports English (en) and Arabic (ar) with RTL
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation resources
import enTranslations from './locales/en/translation.json';
import arTranslations from './locales/ar/translation.json';

// Available languages
export const SUPPORTED_LANGUAGES = ['en', 'ar'] as const;
export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number];

// RTL languages
export const RTL_LANGUAGES: SupportedLanguage[] = ['ar'];

// Language metadata
export const LANGUAGE_INFO = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    dir: 'ltr' as const,
  },
  ar: {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    flag: '🇴🇲', // Oman flag
    dir: 'rtl' as const,
  },
};

// Initialize i18next
i18n
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Pass i18n instance to react-i18next
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      ar: {
        translation: arTranslations,
      },
    },

    // Default language (Arabic for Ministry of Oman)
    fallbackLng: 'ar',
    // Remove hardcoded lng to allow language detector to work properly from localStorage

    // Supported languages
    supportedLngs: SUPPORTED_LANGUAGES,

    // Language detection options
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },

    // Interpolation options
    interpolation: {
      escapeValue: false, // React already escapes values
    },

    // React options
    react: {
      useSuspense: true,
      bindI18n: 'languageChanged loaded',
      bindI18nStore: 'added removed',
    },

    // Development options
    debug: import.meta.env.DEV,

    // Namespace
    ns: ['translation'],
    defaultNS: 'translation',

    // Key separator
    keySeparator: '.',

    // Nested separator
    nsSeparator: ':',
  });

// Helper function to set document direction
const setDocumentDirection = (lng: string) => {
  const dir = RTL_LANGUAGES.includes(lng as SupportedLanguage) ? 'rtl' : 'ltr';
  document.documentElement.dir = dir;
  document.documentElement.lang = lng;
  localStorage.setItem('direction', dir);
};

// Set document direction on language change
i18n.on('languageChanged', (lng) => {
  setDocumentDirection(lng);
});

// Set initial direction after i18next is fully initialized
i18n.on('initialized', () => {
  setDocumentDirection(i18n.language);
});

export default i18n;
