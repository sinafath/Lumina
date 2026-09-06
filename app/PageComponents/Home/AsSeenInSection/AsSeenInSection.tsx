import CarouselDots from "@/app/components/CarouselDots/CarouselDots";
import { ContainerAsSeenIn,Heading,Logo,LogoContainer,Message,Count,CarouselDotsContainer } from "./";

 function AsSeenInSection() {
    return (
        <>
            <ContainerAsSeenIn>
                <Heading>
                    As seen in
                </Heading>
                <LogoContainer>
                        <Logo
                            src="/Image 6.png"
                            alt="image 6"
                        />
                </LogoContainer>
                <CarouselDotsContainer>
                  <CarouselDots />
                </CarouselDotsContainer>
            </ContainerAsSeenIn>
            <Message>
                Trusted by <Count>12,000+</Count> discerning travelers
            </Message>
        </>
    );
}
export default AsSeenInSection