import CarouselPagination from "@/components/Carousel/CarouselPagination";
import { ContainerAsSeenIn, Heading, Logo, Carousel } from "./";
import { CarouselContent, CarouselItem } from "@/components/ui/carousel";
import CarouselPaginationContainer from "@/components/Carousel/CarouselPaginationContainer";
import CarouselProvider from "@/components/Carousel/CarouselContext";
import { cn } from "cn";



function AsSeenInSection() {
    return (
        <ContainerAsSeenIn>
            <Heading>
                As seen in
            </Heading>
            <CarouselProvider>
                <Carousel>
                    <CarouselContent>
                        {[1, 2, 3, 4].map((item) => (
                            <CarouselItem className={cn(item !== 4 && "lg:border-e"," lg:basis-1/4  lg:border-[#AAA] ")} key={item}>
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
            </CarouselProvider>
        </ContainerAsSeenIn>
    );
}
export default AsSeenInSection