import { getDictionary } from "@/ui/lib/i18n/dictionary";
import { Locale } from "@/ui/lib/i18n/locales";
import ErrorPromise from "./type";

async function emailTakenError(
  locale: Locale
):ErrorPromise {
  const { auth: { error: { emailTaken } } } = await getDictionary(locale)
  return {
    code: "EMAIL_TAKEN" as const,
    success: false,
    error: emailTaken,
    fieldErrors: { email: [emailTaken] },
  };
}

export default emailTakenError