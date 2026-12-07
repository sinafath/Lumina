import { Link } from "@/ui/components/Buttons";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import {
    ErrorEyebrow,
    ErrorPage,
    ErrorPanel,
    ErrorTitle,
} from "@/ui/styles/shares/Errors/Errors";

export default async function DestinationsNotFound() {
    const {
        locale,
        dictionary: {
            common: { noCitiesFound, search },
        },
    } = await getCurrentDictionary();

    return (
        <ErrorPage>
            <ErrorPanel>
                <ErrorEyebrow>
                    404
                </ErrorEyebrow>
                <ErrorTitle className="mb-8">
                    {noCitiesFound}
                </ErrorTitle>
                <Link href={`/${locale}/destinations`}>{search}</Link>
            </ErrorPanel>
        </ErrorPage>
    );
}
