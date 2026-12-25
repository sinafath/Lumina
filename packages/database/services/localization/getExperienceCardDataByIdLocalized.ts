import { Currency } from "@/database/generated/prisma/enums";
import { getExperienceCardDataById } from "@/database/services";
import { getCurrentLocale } from "@/shared/i18n/dictionaries";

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
