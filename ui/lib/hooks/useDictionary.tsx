"use client";

import { useParams } from "next/navigation";
import { messages } from "../i18n/dictionary-data";
import { defaultLocale, isLocale, type Locale } from "../i18n/locales";

export function useDictionary(): {
  locale: Locale;
  dictionary: (typeof messages)[Locale];
} {
  const { lang } = useParams<{ lang?: string }>();
  const locale =
    typeof lang === "string" && isLocale(lang) ? lang : defaultLocale;

  return {
    locale,
    dictionary: messages[locale],
  };
}
