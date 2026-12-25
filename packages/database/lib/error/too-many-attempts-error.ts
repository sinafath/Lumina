import { ErrorPromise } from "@/ui/components/Form/FormAction";
import { getDictionary } from "@/ui/lib/i18n/dictionary";
import { Locale } from "@/ui/lib/i18n/locales";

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