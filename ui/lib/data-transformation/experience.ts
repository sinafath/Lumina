import formatCurrency from "../localization/formatCurrency";
import { getExperienceCardData } from "@/database/repositories/experience/experience-by-slug";

function experienceTransformation(
  experience: Awaited<ReturnType<typeof getExperienceCardData>>
) {
  if (!experience) return null;
  const {
    language,
    location: {
      city: { translations: [city] },
    },
    translations:[{title}],
    prices: [{ amountCents, currency }],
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

export default experienceTransformation;