import { getDictionary, Locale } from "@/ui/lib/i18n/dictionary";
import z from "zod";
import { ErrorPromise } from "@/ui/components/Form/FormAction";


export function getFieldErrors<T>(
  error: z.ZodError<T>,
): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field !== "string") continue;

    (fieldErrors[field] ??= []).push(issue.message);
  }
  return fieldErrors;
}

async function schemaErrorAction<TOutput extends z.ZodType>(
    error: z.ZodError<z.output<TOutput>>,
    locale: Locale,
):ErrorPromise {

  const { auth: { error: {
    invalidInput
  } } } = await getDictionary(locale)
   return {
    code:"INVALID_INPUT",
      success: false,
      error: error.issues[0]?.message ?? invalidInput,
      fieldErrors: getFieldErrors(error),
    }
}
export default schemaErrorAction