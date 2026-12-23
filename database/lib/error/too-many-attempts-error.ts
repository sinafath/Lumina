import { getDictionary } from "@/ui/lib/i18n/dictionary";
import { Locale } from "@/ui/lib/i18n/locales";
import ErrorPromise from "./type";

async function tooManyAttemptsError(
    locale: Locale,
) :ErrorPromise{
    const { auth: { error: { tooManyAttempts } } } = await getDictionary(locale)
    return {
        code: "RATE_LIMITED" as const,
        success: false,
        error: tooManyAttempts,
    };
}

export default tooManyAttemptsError