import { getDictionary, Locale } from "@/ui/lib/i18n/dictionary";
import AppError from "./AppError";

async function userNotFoundError(locale: Locale): Promise<never> {
    const {
        auth: {
            error: { userNotFound },
        },
    } = await getDictionary(locale);

    throw new AppError("USER_NOT_FOUND", userNotFound);
}

export default userNotFoundError;