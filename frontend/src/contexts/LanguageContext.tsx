/**
 * Language Context - Integrates with i18next
 *
 * Provides bilingual support (English/Arabic) for Ministry of Oman deployment
 * RTL support included for Arabic
 */

import { createContext, useContext, useEffect, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { SupportedLanguage, RTL_LANGUAGES } from '../i18n/config'

export type Language = SupportedLanguage

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string, params?: Record<string, any>) => string
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

interface LanguageProviderProps {
  children: ReactNode
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const { t, i18n } = useTranslation()
  const currentLanguage = (i18n.language || 'ar') as Language

  // Check if current language is RTL
  const isRTL = RTL_LANGUAGES.includes(currentLanguage)

  const setLanguage = (lang: Language) => {
    i18n.changeLanguage(lang)
    // Immediately update document direction for better test reliability
    const dir = RTL_LANGUAGES.includes(lang) ? 'rtl' : 'ltr'
    document.documentElement.dir = dir
    document.documentElement.lang = lang
    localStorage.setItem('direction', dir)
    localStorage.setItem('i18nextLng', lang)
  }

  // Set document direction on mount and language change
  useEffect(() => {
    const dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.dir = dir
    document.documentElement.lang = currentLanguage

    // Store direction and language preferences
    localStorage.setItem('direction', dir)
    localStorage.setItem('i18nextLng', currentLanguage)
  }, [currentLanguage, isRTL])

  const value: LanguageContextType = {
    language: currentLanguage,
    setLanguage,
    t,
    isRTL,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
