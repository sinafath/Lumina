"use client"

import { useParams } from "next/navigation"
import { defaultLocale, isLocale, type Locale } from "./locales"
import { messages } from "./dictionary-data"

export function useDictionary(): {
  locale: Locale
  dictionary: (typeof messages)[Locale]
} {
  const { lang } = useParams<{ lang?: string }>()
  const locale =
    typeof lang === "string" && isLocale(lang) ? lang : defaultLocale

  return {
    locale,
    dictionary: messages[locale],
  }
}
