'use client'

import { useParams, usePathname } from 'next/navigation'

const locales = ['en', 'fa'] as const
export type Locale = (typeof locales)[number]
const defaultLocale: Locale = 'en'

export function useLocale(): Locale {
  const params = useParams()
  const pathname = usePathname()

  // 1. Prefer the dynamic segment [locale]
  if (params?.locale && locales.includes(params.locale as Locale)) {
    return params.locale as Locale
  }

  // 2. Fallback: extract from the pathname
  const maybeLocale = pathname.split('/')[1]
  if (locales.includes(maybeLocale as Locale)) {
    return maybeLocale as Locale
  }

  return defaultLocale
}