"use server";

import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { getCities } from "@/database/repositories";
import z from "zod";
 const searchItemsInputSchema = z.object({
  query: z.string().trim().max(100).default(""),
});

type SearchItemsResult =
  | { ok: true; items: { value: string; label: string }[] }
  | { ok: false; error: string };

export async function searchCities(
  query = "",
): Promise<SearchItemsResult> {
  const { locale, dictionary } = await getCurrentActionDictionary();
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
        .flatMap((city) => {
          const englishName = city.translations.find(
            ({ language }) => language === "en",
          )?.name;
          const label = city.translations.find(
            ({ language }) => language === locale,
          )?.name;
          const value = englishName?.toLowerCase();
          return value && label ? [{ value, label }] : [];
        }),
    };
  } catch (error) {
    console.error("searchItems failed", {
      query: query.slice(0, 100),
      error,
    });
    return { ok: false, error: dictionary.common.citySearchFailure };
  }
}
