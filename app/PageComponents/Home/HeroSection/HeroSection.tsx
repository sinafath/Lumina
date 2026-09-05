import { Container,HeroTextContent,ContentColumn,H2,ParagraphBig ,ArrowButtonBig} from "./";

 function HeroSection({children,image}: {children?: React.ReactNode,image?: React.ReactNode}) {
    return (
        <Container>
            <ContentColumn>
                {children}
                <HeroTextContent>
                    <H2>
                        Discover<br />
                        Extraordinary <br />
                        Moments
                    </H2>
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

export default HeroSection;