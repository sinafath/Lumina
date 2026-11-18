"use server";

import getCurrentLocale ,{getCurrentActionDictionary} from "@/database/lib/action-dictionaries";
import { getCities } from "@/database/repositories";

type SearchItemsResult =
  | { ok: true; items: string[] }
  | { ok: false; error: "SEARCH_FAILED" };

export async function searchItems(
  query = "",
): Promise<SearchItemsResult> {
  try {
    const locale = await getCurrentLocale();
    const normalizedQuery = query.trim().slice(0, 100);

    const cities = await getCities(normalizedQuery, locale);

    return {
      ok: true,
      items: cities
        .map((city) => city.translations[0]?.name)
        .filter((name): name is string => Boolean(name)),
    };
  } catch (error) {
    // Keep detailed error information in server logs only.
    console.error("searchItems failed", {
      query: query.slice(0, 100),
      error,
    });
    return { ok: false, error: "SEARCH_FAILED" };
  }
}
