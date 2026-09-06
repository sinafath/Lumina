import CarouselPagination from "@/components/Carousel/CarouselPagination";
import { ContainerAsSeenIn, Heading, Logo, LogoContainer, Message, Count, CarouselPaginationContainer } from "./";
import { Carousel, CarouselContent, CarouselItem} from "@/components/ui/carousel";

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
                </Carousel>
                <CarouselPaginationContainer>
                    <CarouselPagination />
                </CarouselPaginationContainer>
            </ContainerAsSeenIn>
            <Message>
                Trusted by <Count>12,000+</Count> discerning travelers
            </Message>
        </>
    );
}
export default AsSeenInSection