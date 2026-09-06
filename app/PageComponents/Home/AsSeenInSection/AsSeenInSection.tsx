import CarouselPagination from "@/components/Carousel/CarouselPagination";
import { ContainerAsSeenIn, Heading, Logo, LogoContainer, CarouselPaginationContainer } from "./";
import {  CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Carousel from "./Carousel";
import TravelerTrustMessage from "../TravelerTrust/TravelerTrust";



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
        </>
    );
}
export default AsSeenInSection