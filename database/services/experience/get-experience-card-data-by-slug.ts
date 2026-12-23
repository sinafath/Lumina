import "server-only";

import { Currency } from "@/database/generated/prisma/client";
import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { getExperienceCardData } from "@/database/repositories/experience/experience-by-slug";
import { Locale } from "@/ui/lib/i18n/locales";
import formatCurrency from "@/ui/lib/localization/formatCurrency";

async function getExperienceCardDataBySlug(
  locale: Locale,
  slug: string,
  currency: Currency = Currency.USD,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.experienceCardBySlug);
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
