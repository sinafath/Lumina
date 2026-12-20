import { Currency, Language } from "@/database/generated/prisma/enums";
import { getExperienceCardData } from "@/database/repositories/experience/experience-by-slug";
import experienceTransformation from "../data-transformation/experience";

async function getExperienceCardDataBySlug(
  slug: string,
  language: Language,
  currency: Currency = Currency.USD,
) {
  return experienceTransformation(await getExperienceCardData({ slug }, language, currency));
}

export { getExperienceCardDataBySlug }