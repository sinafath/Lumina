"use server";

import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { getCities } from "@/database/repositories";
import z from "zod";
 const searchItemsInputSchema = z.object({
  query: z.string().trim().max(100).default(""),
});

type SearchItemsResult =
  | { ok: true; items: string[] }
  | { ok: false; error: string };

export async function searchCities(
  query = "",
): Promise<SearchItemsResult> {
  const { locale, dictionary } = await getCurrentActionDictionary();
  console.log({locale})
  try {
    const { data, success } = searchItemsInputSchema.shape.query.safeParse(query);
    if (!success) {
      return {
        ok: false,
        error: dictionary.common.citySearchFailure,
      };
    }
    const cities = await getCities(data, locale);
    return {
      ok: true,
      items: cities
        .map((city) => city.translations[0]?.name)
        .filter((name): name is string => Boolean(name)),
    };
  } catch (error) {
    console.error("searchItems failed", {
      query: query.slice(0, 100),
      error,
    });
    return { ok: false, error: dictionary.common.citySearchFailure };
  }
}
