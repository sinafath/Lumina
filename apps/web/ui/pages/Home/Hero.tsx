import {  Link } from "@/ui/components/Buttons";
import { Container, HeroTextContent, ContentColumn, ParagraphBig, H1 } from "@/web/ui/styles/Home/Hero";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";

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
                    <Link href={"/search"} hasArrowIcon size="big">
                        {explore}
                    </Link>
                </HeroTextContent>
            </ContentColumn>
            {image}
        </Container>
    );
}

export default Hero;
