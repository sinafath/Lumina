import CarouselPagination from "@/ui/components/Carousel/CarouselPagination";
import { ContainerAsSeenIn, Heading, Logo, } from "../../styles/Home/AsSeenIn";
import { CarouselContent, CarouselItem } from "@/ui/shadcn/carousel";
import { cn } from "cn";
import { Carousel, CarouselPaginationContainer, CarouselProvider } from "@/ui/components/Carousel";

function AsSeenIn() {
    return (
        <ContainerAsSeenIn>
            <Heading>
                As seen in:
            </Heading>
            <CarouselProvider>
                <Carousel autoPlay={true}>
                    <CarouselContent>
                        {[1, 2, 3, 4].map((item) => (
                            <CarouselItem className={cn(item !== 4 && "lg:border-e",
                                " lg:basis-1/4  lg:border-gray-400 ")} key={item}>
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
export default AsSeenIn