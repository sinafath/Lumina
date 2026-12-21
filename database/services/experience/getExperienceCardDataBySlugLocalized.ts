import { Currency, Language } from "@/database/generated/prisma/enums";
import { getExperienceCardDataCached } from "@/database/repositories/experience/experience-by-slug";
import experienceTransformation from "../../../ui/lib/data-transformation/experience";
import { getCurrentLocale } from "../../../ui/lib/i18n/dictionaries";
import { enforceIpRateLimit, RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";

async function getExperienceCardDataBySlugLocalized(
  slug: string,
  currency: Currency = Currency.USD,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.experienceCardBySlug);
  return experienceTransformation(
    await getExperienceCardDataCached(
      { slug },
      await getCurrentLocale(), currency
    )
  );
}

export { getExperienceCardDataBySlugLocalized }