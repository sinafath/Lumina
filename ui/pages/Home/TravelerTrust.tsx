import { ParagraphSmall } from "@/ui/components/Paragraphs";
import { Count, Message } from "../../styles/Home/TravelerTrust";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function TravelerTrustMessage() {
    const { dictionary } = await getCurrentDictionary();
    return (
        <Message>
            <ParagraphSmall>
                {dictionary["home.trustedBy"]} <Count>{dictionary["home.numberOfTrusted"]}</Count>{" "}
                {dictionary["home.travelers"]}
            </ParagraphSmall>
        </Message>
    );
}

export default TravelerTrustMessage