import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import { searchSchema } from "@/database/schema/searchSchema";
import formatCurrency from "../../../ui/lib/localization/formatCurrency";
import formatNumber from "../../../ui/lib/localization/formatNumber";
import { getExperienceCardDataBySlugLocalized } from "../../../ui/lib/localization/services/getExperienceCardDataBySlugLocalized";
import z from "zod";
import { getExperienceCardDataBySlug } from "../experience/get-experience-card-data-by-slug";
import { Locale } from "@/ui/lib/i18n/locales";

async function getCheckoutSummary(
  {
    experience: slug,
    guests: { adults, children },
    dateRange,
  }: z.output<typeof searchSchema>,
  locale:Locale
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.checkoutSummary);

  if (!slug) return null;
  
  const totalGuests = adults + children;
  if (totalGuests < 1) return null;

  const experience = await getExperienceCardDataBySlug(locale ,slug);
  if (!experience) return null;
  const { price, amountCents, currency, language,...rest } = experience

  return {
    ...rest,
    language,
    slug,
    guests: { adults, children },
    dateRange,
    totalGuests,
    pricePerPerson: price,
    subtotal:
      amountCents != null && currency
        ? formatCurrency(amountCents * totalGuests, currency, language)
        : "0",
    numberOfGuests:  formatNumber(totalGuests, language),
    
  };
}

export { getCheckoutSummary };
export default getCheckoutSummary;
