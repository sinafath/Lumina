import "server-only";

import { Currency, Language } from "@/database/generated/prisma/client";
import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { getExperienceCardDataNotCached } from "@/database/repositories/experience/experience-by-slug";
import formatCurrency from "@/ui/lib/localization/formatCurrency";
import formatRelativeTime from "@/ui/lib/localization/formatRelativeTime";

async function getExperienceCardDataById(
  experienceId: number,
  currency: Currency = Currency.USD,
  locale: Language
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.ExperienceCardById);
  const experience = await getExperienceCardDataNotCached(
    { id: experienceId }, locale, currency,
  );
  if (!experience) return null;
  const {
    location: {
      city: { translations: [city] },
    },
    translations: [{ title }],
    prices: [{ amountCents }],
    createdAt,
    review: {
      averageRating,
      count
    },
    ...rest
  } = experience;
  return {
    ...rest,
    title,
    city,
    createdAt: formatRelativeTime(createdAt, locale),
    price: formatCurrency(amountCents, currency, locale),
    amountCents,
    currency,
    review: {
      averageRating: averageRating ?? 0,
      count
    }
  };
}

export { getExperienceCardDataById };
export default getExperienceCardDataById;
