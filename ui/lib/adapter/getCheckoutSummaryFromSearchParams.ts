import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { searchSchema } from "@/database/schema/searchSchema";
import getCheckoutSummary from "@/database/services/checkout/getCheckoutSummary";

type NextSearchParams = Record<string, string | string[] | undefined>;

function getCheckoutSummaryFromSearchParams(
      searchParams: NextSearchParams | URLSearchParams,
){
    
  const paramsValues = searchParamsToValues(searchParams, searchSchema)
    return getCheckoutSummary(paramsValues)
}
export default getCheckoutSummaryFromSearchParams