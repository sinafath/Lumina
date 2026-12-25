import "server-only";

import { Currency } from "@/database/generated/prisma/client";
import { getExperienceCardData } from "@/database/repositories/experience/experience-by-slug";
import { Locale } from "@/shared/i18n/locales";
import formatCurrency from "@/shared/localization/formatCurrency";

async function getExperienceCardDataBySlug(
  locale: Locale,
  slug: string,
  currency: Currency = Currency.USD,
) {
  const experience = await getExperienceCardData(
    { slug },
    locale, currency
  )

  if (!experience) return null;
  const {
    language,
    location: {
      city: { translations: [city] },
    },
    translations: [{ title }],
    prices: [{ amountCents }],
    ...rest
  } = experience;
  return {
    ...rest,
    title,
    language,
    city,
    price: formatCurrency(amountCents, currency, language),
    amountCents,
    currency,
  };
}

export { getExperienceCardDataBySlug };
export default getExperienceCardDataBySlug;
