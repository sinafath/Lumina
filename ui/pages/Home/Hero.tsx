import { Button } from "@/ui/components/Buttons";
import { Container, HeroTextContent, ContentColumn, ParagraphBig, H1 } from "../../styles/Home/Hero";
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
                    <H1>{discover}</H1>
                    <ParagraphBig>
                        {experiencesCopy}
                    </ParagraphBig>
                    <Button hasArrowIcon size="big">
                        {explore}
                    </Button>
                </HeroTextContent>
            </ContentColumn>
            {image}
        </Container>
    );
}

export default Hero;
