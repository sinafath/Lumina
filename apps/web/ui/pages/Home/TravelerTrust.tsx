import { ParagraphSmall } from "@/ui/components/Paragraphs";
import { Count, Message } from "@/web/ui/styles/Home/TravelerTrust";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";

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
