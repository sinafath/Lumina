import { ErrorPromise } from "@/types";
import { getDictionary, Locale } from "@/shared/i18n/dictionary";
import AppError from "./AppError";

async function unexpectedErrorAction(
  locale: Locale,
): ErrorPromise {
  const { auth: { error: {
    unexpected,
  } } } = await getDictionary(locale)
  return {
    success: false,
    code: "UNEXPECTED" as const,
    error: unexpected,
  };
}
async function unexpectedError(locale: Locale): Promise<never> {
  const {
    auth: {
      error: { unexpected },
    },
  } = await getDictionary(locale);

  throw new AppError("UNEXPECTED", unexpected);
}

export { unexpectedErrorAction };
export default unexpectedError