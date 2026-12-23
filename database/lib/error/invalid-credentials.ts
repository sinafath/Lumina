import { getDictionary, Locale } from "@/ui/lib/i18n/dictionary"
import ErrorPromise from "./type"

async function invalidCredentials(locale:Locale):ErrorPromise{
      const { auth: { error: {
        invalidCredentials
      } } } = await getDictionary(locale)
    return {
      code:"INVALID_CREDENTIALS",
        success: false,
        error: invalidCredentials,
      }
}

export default invalidCredentials