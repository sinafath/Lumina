import ParagraphSmall from "@/components/Paragraphs/ParagraphSmall";
import { Count, Message } from "./index";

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