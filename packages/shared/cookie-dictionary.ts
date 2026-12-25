import { getDictionary, hasLocale } from "./i18n/dictionary";
import type { Dictionary, Locale } from "./i18n/dictionary";
import { cookies } from "next/headers";

const getCurrentLocale = async (): Promise<Locale> => {
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get("NEXT_LOCALE")?.value;
  if (localeCookie && hasLocale(localeCookie)) {
    return localeCookie;
  }
  return "en";
};

const getCurrentCookieDictionary = async (): Promise<{
  locale: Locale;
  dictionary: Dictionary;
}> => {
  const currentLocale = await getCurrentLocale();
  return {
    locale: currentLocale,
    dictionary: await getDictionary(currentLocale),
  };
};

export { getCurrentCookieDictionary };
export default getCurrentLocale;
