import "server-only";

import { createCheckoutSession, verifyCheckoutSession } from "@/database/lib/sessions/checkout-session";
import { checkIpRateLimit } from "@/database/lib/rate-limit/rate-limit";
import { enforceIpRateLimit } from "@/database/lib/rate-limit/rate-limit-guard";
import { RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit/policies";
import { verifyUserSession } from "@/database/lib/sessions/user-session";
import { checkoutDetailsSchema } from "@/database/schema/checkoutDetailsSchema";
import { searchSchema } from "@/database/schema/searchSchema";
import searchParamsToValues from "@/database/lib/searchParamsToValues";
import formatCurrency from "@/ui/lib/localization/formatCurrency";
import type { Language } from "@/database/generated/prisma/client";
import type { ActionResult } from "@/ui/components/Form/FormAction";
import { getProfile } from "./user-service";

type NextSearchParams = Record<string, string | string[] | undefined>;

export async function getCheckoutSummary(
  searchParams: NextSearchParams | URLSearchParams,
  language: Language,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.checkoutSummary);
  const {
    experience: slug,
    guests: { adults, children },
    dateRange,
  } = searchParamsToValues(searchParams, searchSchema);

  if (!slug) return null;

  const { getExperienceCardDataBySlug } = await import("./experience-service");
  const experience = await getExperienceCardDataBySlug(slug, language);
  if (!experience) return null;

  const totalGuests = adults + children;

  return {
    slug,
    experience,
    guests: { adults, children },
    dateRange,
    totalGuests,
    pricePerPerson: experience.formattedPrice,
    subtotal: formatCurrency(
      experience.price.amountCents * totalGuests,
      experience.price.currency,
      language,
    ),
    numberOfGuests: new Intl.NumberFormat(language).format(totalGuests),
  };
}

export async function getCheckoutGuestDetails() {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.checkoutGuestDetails);
  const { userId } = await verifyUserSession();
  const { phoneNumber, specialRequests } = await verifyCheckoutSession();
const profile = userId ? await getProfile(Number(userId)) : null;
const data = { firstName: profile?.firstName ?? undefined, lastName: profile?.lastName ?? undefined };
  return { ...data, phoneNumber, specialRequests };
}

export async function submitCheckoutDetails(
  values: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    specialRequests: string;
  },
  requiredField: string,
): Promise<ActionResult> {
  const ipRateLimit = await checkIpRateLimit(
    RATE_LIMIT_POLICIES.checkoutSubmit,
  );
  if (!ipRateLimit.ok) {
    return { success: false, error: "Too many attempts. Please try again later." };
  }

  const result = checkoutDetailsSchema(requiredField).safeParse(values);

  if (!result.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string") {
        fieldErrors[field] = [issue.message];
      }
    }

    return {
      success: false,
      error: result.error.issues[0]?.message,
      fieldErrors,
    };
  }

  await createCheckoutSession(result.data);
  return { success: true };
}