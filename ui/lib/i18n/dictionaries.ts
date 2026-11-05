import "server-only";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, type Locale } from "./locales";
import type { messages } from "./dictionary-data";

// تبدیل تایپ‌های متنی تحت‌اللفظی (Literal) به string در تمام سطوح درخت
type DeepStringify<T> = {
  readonly [K in keyof T]: T[K] extends string
    ? string
    : DeepStringify<T[K]>;
};

// تایپ استاندارد دیکشنری که هم برای en و هم برای fa معتبر است
export type Dictionary = DeepStringify<(typeof messages)["en"]>;
export type SectionKey = keyof Dictionary;
export type { Locale };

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

export default dictionaries;
