import "server-only";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "./locales";
import type { messages } from "./dictionary-data.ts";

const dictionaries = {
  en: () => import("./dictionary-data").then((module) => module.messages.en),
  fa: () => import("./dictionary-data").then((module) => module.messages.fa),
};

export type { Locale };
export type MessageKey = keyof (typeof messages)["en"];
export type Dictionary = Record<MessageKey, string>;

export function hasLocale(locale: string): locale is Locale {
  return isLocale(locale);
}

export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  "use cache";
  return dictionaries[locale]();
};

export const getCurrentDictionary = async (): Promise<{
  locale: Locale;
  dictionary: Dictionary;
}> => {
  "use cache";
  const currentLocale = await lang();
  if (!hasLocale(currentLocale)) notFound();

  return {
    locale: currentLocale,
    dictionary: await getDictionary(currentLocale),
  };
};

export const getCurrentLocale = async (): Promise<{currentLocale:Locale,otherLocale:Locale}> => {
  const currentLocale = await lang();
  if (!hasLocale(currentLocale)) notFound();
  return {
    currentLocale,
    otherLocale: currentLocale === "fa" ? "en" : "fa",};
};

export default dictionaries;
