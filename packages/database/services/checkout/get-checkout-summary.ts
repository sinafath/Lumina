import { withObservability } from "../../lib/observability/with-observability";
import { searchSchema } from "@/database/lib/schema/searchSchema";
import formatCurrency from "@/shared/localization/formatCurrency";
import formatNumber from "@/shared/localization/formatNumber";
import z from "zod";
import { getExperienceCardDataBySlug } from "../experience/get-experience-card-data-by-slug";
import { Locale } from "@/shared/i18n/locales";

async function getCheckoutSummaryImpl(
  {
    experience: slug,
    guests: { adults, children },
    dateRange,
  }: z.output<typeof searchSchema>,
  locale:Locale
) {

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

export const getCheckoutSummary = withObservability(
  { module: "get-checkout-summary", operation: "getCheckoutSummary", layer: "service" },
  getCheckoutSummaryImpl,
);

export default getCheckoutSummary;
