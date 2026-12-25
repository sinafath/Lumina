import { getDictionary } from "@/ui/lib/i18n/dictionary";
import { Locale } from "@/ui/lib/i18n/locales";
import { ErrorPromise } from "@/ui/components/Form/FormAction";
import AppError from "./AppError";

async function emailTakenErrorAction(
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

async function emailTakenError(locale: Locale): Promise<never> {
  const {
    auth: {
      error: { emailTaken },
    },
  } = await getDictionary(locale);

  throw new AppError("EMAIL_TAKEN", emailTaken, {
    email: [emailTaken],
  });
}

export {emailTakenErrorAction}
export default emailTakenError