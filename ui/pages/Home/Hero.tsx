import { Container, HeroTextContent, ContentColumn, ParagraphBig, ArrowButton, H1 } from "../../styles/Home/Hero";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function Hero({ children, image }: { children?: React.ReactNode, image?: React.ReactNode }) {
    const { dictionary } = await getCurrentDictionary();
    return (
        <Container>
            <ContentColumn>
                {children}
                <HeroTextContent>
                    <H1><span className="whitespace-pre-line">{dictionary["home.discover"]}</span></H1>
                    <ParagraphBig>
                        {dictionary["home.experiencesCopy"]}
                    </ParagraphBig>
                    <ArrowButton size="big" >
                        {dictionary["home.explore"]}
                    </ArrowButton>
                </HeroTextContent>
            </ContentColumn>
            {image}
        </Container>
    );
}

export default Hero;