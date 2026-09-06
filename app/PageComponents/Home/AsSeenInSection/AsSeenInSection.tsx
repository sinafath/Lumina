import CarouselDots from "@/components/CarouselDots/CarouselDots";
import { ContainerAsSeenIn, Heading, Logo, LogoContainer, Message, Count, CarouselDotsContainer } from "./";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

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
                <Carousel>
                    <CarouselContent>
                        {[1, 2, 3, 4].map((item) => (
                            <CarouselItem key={item}>
                                <Logo
                                    src="/Image 6.png"
                                    alt="image 6"
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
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