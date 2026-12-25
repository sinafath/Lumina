import { Currency, Language } from "@/database/generated/prisma/enums";
import { getCurrentLocale } from "../../i18n/dictionaries";
import { getExperienceCardDataById } from "@/database/services";

type GetExperienceCardDataByIdArgs = [
  experienceId: number,
  currency?: Currency,
];
async function getExperienceCardDataByIdLocalized(
  ...args: GetExperienceCardDataByIdArgs) {
  return getExperienceCardDataById(
    ...args,
    await getCurrentLocale()
  )
}

export { getExperienceCardDataByIdLocalized }
