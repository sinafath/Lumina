'use client'

import { useParams } from 'next/navigation'
import { type Locale, defaultLocale, isLocale } from '@/shared/i18n/locales'

export function useLocale(): Locale {
  const { lang } = useParams<{ lang?: string }>()
  if (lang && isLocale(lang)) {
    return lang
  }
  return defaultLocale
}