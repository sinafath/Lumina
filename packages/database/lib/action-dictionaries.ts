import "server-only";
import { getDictionary, hasLocale } from "@/ui/lib/i18n/dictionary";
import type { Dictionary, Locale } from "@/ui/lib/i18n/dictionary";
import { cookies } from "next/headers";

const getCurrentLocale = async (): Promise<Locale> => {
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get("NEXT_LOCALE")?.value;
  if (localeCookie && hasLocale(localeCookie)) {
    return localeCookie;
  }
  return "en";
};

const getCurrentActionDictionary = async (): Promise<{
  locale: Locale;
  dictionary: Dictionary;
}> => {
  const currentLocale = await getCurrentLocale();
  return {
    locale: currentLocale,
    dictionary: await getDictionary(currentLocale),
  };
};

export { getCurrentActionDictionary };
export default getCurrentLocale;
