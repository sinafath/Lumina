'use client'

import { useParams } from 'next/navigation'
import { type Locale, defaultLocale, isLocale } from '../i18n/locales'

export function useLocale(): Locale {
  const { locale } = useParams()
  if (locale && isLocale(locale as Locale)) {
    return locale as Locale
  }
  return defaultLocale
}