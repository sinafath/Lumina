'use client'

import { useParams } from 'next/navigation'

const locales = ['en', 'fa'] as const
export type Locale = (typeof locales)[number]
const defaultLocale: Locale = 'en'

export function useLocale(): Locale {
  const params = useParams()
  if (params?.locale && locales.includes(params.locale as Locale)) {
    return params.locale as Locale
  }
  return defaultLocale
}