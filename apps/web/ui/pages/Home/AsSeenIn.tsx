import CarouselPagination from "@/ui/components/Carousel/CarouselPagination";
import { ContainerAsSeenIn, Heading, Logo, } from "@/web/ui/styles/Home/AsSeenIn";
import { CarouselContent, CarouselItem } from "@/ui/components/Base/carousel";
import { cn } from "cn";
import { Carousel, CarouselPaginationContainer, CarouselProviderServer } from "@/ui/components/Carousel";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";

async function AsSeenIn() {
    const {
        dictionary: {
            home: { asSeenIn },
        },
    } = await getCurrentDictionary();

    return (
        <ContainerAsSeenIn>
            <Heading>
                {asSeenIn}
            </Heading>
            <CarouselProviderServer>
                <Carousel autoPlay={true}>
                    <CarouselContent>
                        {[1, 2, 3, 4].map((item) => (
                            <CarouselItem className={cn(item !== 4 && "lg:border-e",
                                " lg:basis-1/4  lg:border-gray-400 ")} key={item}>
                                <Logo
                                    src={`/logo-${item}.svg`}
                                    alt={`Logo ${item}`}
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
                <CarouselPaginationContainer>
                    <CarouselPagination />
                </CarouselPaginationContainer>
            </CarouselProviderServer>
        </ContainerAsSeenIn>
    );
}

export default AsSeenIn;
