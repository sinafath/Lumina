import { ParagraphSmall } from "@/ui/components/Paragraphs";
import { Count, Message } from "./Styles";

function TravelerTrustMessage() {
    return (
        <Message>
            <ParagraphSmall>
                Trusted by <Count>12,000+</Count> discerning travelers
            </ParagraphSmall>
        </Message>
    );
}

export default TravelerTrustMessage