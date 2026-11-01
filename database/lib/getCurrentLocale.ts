import { hasLocale } from "@/ui/lib/i18n/dictionaries";
import { Locale } from "@/ui/lib/i18n/types";
import { cookies } from "next/headers";

export const getCurrentLocale = async (): Promise<Locale> => {
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get("NEXT_LOCALE")?.value;
  
  if (localeCookie && hasLocale(localeCookie)) {
    return localeCookie;
  }
  return "en";
};
