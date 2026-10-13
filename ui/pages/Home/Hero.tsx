import { Container, HeroTextContent, ContentColumn, ParagraphBig, ArrowButton, H1 } from "../../styles/Home/Hero";

function Hero({ children, image }: { children?: React.ReactNode, image?: React.ReactNode }) {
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
                    <ArrowButton size="big" >
                        Explore Experiences
                    </ArrowButton>
                </HeroTextContent>
            </ContentColumn>
            {image}
        </Container>
    );
}

export default Hero;