import "server-only";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import dictionaries, {
  getDictionary,
  hasLocale,
  type Dictionary,
  type Locale,
} from "./dictionary";

export { getDictionary, hasLocale };
export type { Dictionary, Locale };
export type SectionKey = keyof Dictionary;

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
