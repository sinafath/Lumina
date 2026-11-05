import { Container, HeroTextContent, ContentColumn, ParagraphBig, ArrowButton, H1 } from "../../styles/Home/Hero";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function Hero({ children, image }: { children?: React.ReactNode, image?: React.ReactNode }) {
    const {
        dictionary: {
            home: {
                discover,
                experiencesCopy,
                explore,
            },
        },
    } = await getCurrentDictionary();

    return (
        <Container>
            <ContentColumn>
                {children}
                <HeroTextContent>
                    <H1><span className="whitespace-pre-line">{discover}</span></H1>
                    <ParagraphBig>
                        {experiencesCopy}
                    </ParagraphBig>
                    <ArrowButton size="big">
                        {explore}
                    </ArrowButton>
                </HeroTextContent>
            </ContentColumn>
            {image}
        </Container>
    );
}

export default Hero;
