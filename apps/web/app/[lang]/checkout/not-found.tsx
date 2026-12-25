import { Link } from "@/ui/components/Buttons";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import {
    ErrorDescription,
    ErrorEyebrow,
    ErrorPage,
    ErrorPanel,
    ErrorTitle,
} from "@/web/ui/styles/shares/Errors/Errors";

export default async function CheckoutNotFound() {
    const {
        dictionary: {
            home: { explore },
            checkout: { notFoundTitle, notFoundDescription },
        },
    } = await getCurrentDictionary();

    return (
        <ErrorPage className="xl:my-4">
            <ErrorPanel>
                <ErrorEyebrow>
                    404
                </ErrorEyebrow>
                <ErrorTitle>
                    {notFoundTitle}
                </ErrorTitle>
                <ErrorDescription>
                    {notFoundDescription}
                </ErrorDescription>
                <Link href={`/search`}>{explore}</Link>
            </ErrorPanel>
        </ErrorPage>
    );
}
