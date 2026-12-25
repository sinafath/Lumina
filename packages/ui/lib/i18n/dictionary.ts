import "server-only";
import { isLocale, type Locale } from "./locales";
import type { messages } from "./dictionary-data";

type DeepStringify<T> = {
  readonly [K in keyof T]: T[K] extends string
    ? string
    : DeepStringify<T[K]>;
};

type Dictionary = DeepStringify<(typeof messages)["en"]>;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionary-data").then((module) => module.messages.en),
  fa: () => import("./dictionary-data").then((module) => module.messages.fa),
};

export function hasLocale(locale: string): locale is Locale {
  return isLocale(locale);
}

export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  "use cache";
  return dictionaries[locale]();
};


export type { Dictionary, Locale };
export default dictionaries;
