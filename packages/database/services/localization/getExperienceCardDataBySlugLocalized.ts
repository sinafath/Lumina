import { Currency, } from "@/database/generated/prisma/enums";
import { getCurrentLocale } from "@/shared/i18n/dictionaries";
import { getExperienceCardDataBySlug } from "@/database/services";

async function getExperienceCardDataBySlugLocalized(
  slug: string,
  currency: Currency = Currency.USD,
) {
  return await getExperienceCardDataBySlug(await getCurrentLocale(),
    slug,
    currency
  )

}

export { getExperienceCardDataBySlugLocalized }