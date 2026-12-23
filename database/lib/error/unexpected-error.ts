import {  getDictionary, Locale } from "@/ui/lib/i18n/dictionary";
import ErrorPromise from "./type";

async function unexpectedError(
  locale: Locale,
):ErrorPromise {
  const { auth: { error: {
    unexpected,
  } } } = await getDictionary(locale)
  return {
    success: false,
    code: "UNEXPECTED" as const,
    error: unexpected,
  };
}

export default unexpectedError