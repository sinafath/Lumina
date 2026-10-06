import CarouselPagination from "@/ui/components/Carousel/CarouselPagination";
import { ContainerAsSeenIn, Heading, Logo,  } from ".";
import { CarouselContent, CarouselItem } from "@/ui/shadcn/carousel";
import CarouselPaginationContainer from "@/ui/components/Carousel/CarouselPaginationContainer";
import CarouselProvider from "@/ui/components/Carousel/CarouselContext";
import { cn } from "cn";
import AutoplayCarousel from "@/ui/components/Carousel/AutoplayCarousel";


function AsSeenIn() {
    return (
        <ContainerAsSeenIn>
            <Heading>
                As seen in:
            </Heading>
            <CarouselProvider>
                <AutoplayCarousel>
                    <CarouselContent>
                        {[1, 2, 3, 4].map((item) => (
                            <CarouselItem className={cn(item !== 4 && "lg:border-e",
                            " lg:basis-1/4  lg:border-[#AAA] ")} key={item}>
                                <Logo
                                    src="/Image 6.png"
                                    alt="image 6"
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </AutoplayCarousel>
                <CarouselPaginationContainer>
                    <CarouselPagination />
                </CarouselPaginationContainer>
            </CarouselProvider>
        </ContainerAsSeenIn>
    );
}
export default AsSeenIn