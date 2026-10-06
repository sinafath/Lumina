import { H1 } from "@/ui/components/Titltes";
import { Container,HeroTextContent,ContentColumn,ParagraphBig ,ArrowButtonBig} from ".";

 function Hero({children,image}: {children?: React.ReactNode,image?: React.ReactNode}) {
    return (
        <Container>
            <ContentColumn>
                {children}
                <HeroTextContent>
                    <H1>
                        Discover<br />
                        Extraordinary <br />
                        Moments
                    </H1>
                    <ParagraphBig>
                        Experiences crafted for <br /> those who seek more
                    </ParagraphBig>
                    <ArrowButtonBig >
                        Explore Experiences
                    </ArrowButtonBig>
                </HeroTextContent>
            </ContentColumn>
            {image}
        </Container>
    );
}

export default Hero;