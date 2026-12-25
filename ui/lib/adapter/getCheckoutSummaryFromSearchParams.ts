import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { searchSchema } from "@/database/lib/schema/searchSchema";
import getCheckoutSummary from "@/database/services/checkout/get-checkout-summary";
import { getCurrentLocale } from "../i18n/dictionaries";

type NextSearchParams = Record<string, string | string[] | undefined>;

async function getCheckoutSummaryFromSearchParams(
      searchParams: NextSearchParams | URLSearchParams,
){
    
  const paramsValues = searchParamsToValues(searchParams, searchSchema)
    return getCheckoutSummary(paramsValues,await getCurrentLocale())
}
export default getCheckoutSummaryFromSearchParams