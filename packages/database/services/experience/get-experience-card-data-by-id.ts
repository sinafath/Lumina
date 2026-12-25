import "server-only";
import { withObservability } from "../../lib/observability/with-observability";

import { Currency, Language } from "@/database/generated/prisma/client";
import { getExperienceCardDataNotCached } from "@/database/repositories/experience/experience-by-slug";
import formatCurrency from "@/shared/localization/formatCurrency";
import formatRelativeTime from "@/shared/localization/formatRelativeTime";

async function getExperienceCardDataByIdImpl(
  experienceId: number,
  currency: Currency = Currency.USD,
  locale: Language
) {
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

export const getExperienceCardDataById = withObservability(
  { module: "get-experience-card-data-by-id", operation: "getExperienceCardDataById", layer: "service" },
  getExperienceCardDataByIdImpl,
);

export default getExperienceCardDataById;
