import { Link } from "@/ui/components/Buttons";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import {
    ErrorEyebrow,
    ErrorPage,
    ErrorPanel,
    ErrorTitle,
} from "@/web/ui/styles/shares/Errors/Errors";

export default async function DestinationsNotFound() {
    const {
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
                <Link href={`/destinations`}>{search}</Link>
            </ErrorPanel>
        </ErrorPage>
    );
}
