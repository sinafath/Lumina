import { withObservability } from "../../lib/observability/with-observability";
import { Currency } from "@/database/generated/prisma/enums";
import { getExperienceCardDataById } from "@/database/services";
import { getCurrentLocale } from "@/shared/i18n/dictionaries";

type GetExperienceCardDataByIdArgs = [
  experienceId: number,
  currency?: Currency,
];
async function getExperienceCardDataByIdLocalizedImpl(
  ...args: GetExperienceCardDataByIdArgs) {
  return getExperienceCardDataById(
    ...args,
    await getCurrentLocale()
  )
}

export { getExperienceCardDataByIdLocalized }

export const getExperienceCardDataByIdLocalized = withObservability(
  { module: "getExperienceCardDataByIdLocalized", operation: "getExperienceCardDataByIdLocalized", layer: "service" },
  getExperienceCardDataByIdLocalizedImpl,
);

