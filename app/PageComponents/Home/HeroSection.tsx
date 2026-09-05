import Image from "next/image";
import ArrowButtonBig from "../../components/Buttons/ArrowButtonBig";
import Polygon from "../../components/Icons/Polygon";
import ParagraphBig from "../../components/Paragraphs/ParagraphBig";
import H2 from "../../components/Titltes/H2";
import {
    Container,
    ContentColumn,
    HeroTextContent,
    ImageColumn,
    ImageControl,
    ImageFrame,
    RoundButton,
} from "./HeroSection/index";

 function HeroSection({children}: {children?: React.ReactNode}) {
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
            <ImageColumn>
                <ImageFrame>
                    <Image
                    src="/Image2.png"
                    fill
                    objectFit="cover"
                    alt="image 3"
                    />
                </ImageFrame>
                <ImageControl>
                    <RoundButton>
                        <Polygon className="mt-0.5 ms-0.5" />
                    </RoundButton>
                </ImageControl>
            </ImageColumn>
        </Container>
    );
}

export default HeroSection;