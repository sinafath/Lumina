import { ParagraphSmall } from "@/ui/components/Paragraphs";
import { Count, Message } from "../../styles/Home/TravelerTrust";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function TravelerTrustMessage() {
    const {
        dictionary: {
            home: { numberOfTrusted, travelers, trustedBy },
        },

    } = await getCurrentDictionary();

    return (
        <Message>
            <ParagraphSmall>
                {trustedBy} <Count>{numberOfTrusted}</Count> {travelers}
            </ParagraphSmall>
        </Message>
    );
}

export default TravelerTrustMessage;
