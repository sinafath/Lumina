import { Currency, Language } from "@/database/generated/prisma/enums";
import { getExperienceCardData } from "@/database/repositories/experience/experience-by-slug";
import experienceTransformation from "../data-transformation/experience";

async function getExperienceCardDataById(
  experienceId: number,
  language: Language,
  currency: Currency = Currency.USD,
) {
  return experienceTransformation(await getExperienceCardData(
    { id: experienceId }, language, currency,
  ));
}
export { getExperienceCardDataById }
export default getExperienceCardDataById