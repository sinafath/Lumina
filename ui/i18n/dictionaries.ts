import "server-only"; 
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import type { messages } from "./dictionary-data.ts";

const dictionaries = {
  en: () => import("./dictionary-data").then((module) => module.messages.en),
  fa: () => import("./dictionary-data").then((module) => module.messages.fa),
};

export type Locale = keyof typeof dictionaries;
export type MessageKey = keyof (typeof messages)["en"];
export type Dictionary = Record<MessageKey, string>;

export function hasLocale(locale: string): locale is Locale {
  return Object.hasOwn(dictionaries, locale);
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

export const getCurrentLocale = async (): Promise<Locale> => {
  const currentLocale = await lang();
  if (!hasLocale(currentLocale)) notFound();
  return currentLocale;
};

export async function translateText(locale: Locale, text: string): Promise<string> {
  "use cache";

  const [dictionary, english] = await Promise.all([
    getDictionary(locale),
    getDictionary("en"),
  ]);
  const normalizedText = text.replace(/\s+/g, " ").trim().toLowerCase();
  const matchingKey = (Object.entries(english) as [MessageKey, string][]).find(
    ([, value]) => value.replace(/\s+/g, " ").trim().toLowerCase() === normalizedText,
  )?.[0];

  return matchingKey ? dictionary[matchingKey] : text;
}

export default dictionaries;
