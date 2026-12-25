import { getDictionary, Locale } from "@/shared/i18n/dictionary"
import { ErrorPromise } from "@/types";
import AppError from "./AppError";

async function invalidCredentialsAction(locale:Locale):ErrorPromise{
      const { auth: { error: {
        invalidCredentials
      } } } = await getDictionary(locale)
    return {
      code:"INVALID_CREDENTIALS",
        success: false,
        error: invalidCredentials,
      }
}
async function invalidCredentials(locale: Locale): Promise<never> {
  const {
    auth: {
      error: { invalidCredentials },
    },
  } = await getDictionary(locale);

  throw new AppError("INVALID_CREDENTIALS", invalidCredentials);
}
export {invalidCredentialsAction}
export default invalidCredentials