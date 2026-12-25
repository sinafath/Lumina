import { ErrorPromise } from "@/types";
import { getDictionary } from "@/shared/i18n/dictionary";
import { Locale } from "@/shared/i18n/locales";

async function tooManyAttemptsErrorAction(
    locale: Locale,
) :ErrorPromise{
    const { auth: { error: { tooManyAttempts } } } = await getDictionary(locale)
    return {
        code: "RATE_LIMITED" as const,
        success: false,
        error: tooManyAttempts,
    };
}

export default tooManyAttemptsErrorAction