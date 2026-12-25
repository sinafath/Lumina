import {
    Carousel,
    CarouselProviderServer,
} from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/components/Base/carousel";
import { Cards } from "@/ui/components/Card";
import Pagination from "@/web/ui/features/Pagination/Pagination";
import { ReactNode } from "react";

type FeaturedCategorySectionProps = {
    children: ReactNode;
};

function FeaturedCategorySection({ children }: FeaturedCategorySectionProps) {
    return (
        <section className="w-full">
            <CarouselProviderServer>
                <Cards>
                    <Carousel>
                        <CarouselContent className="lg:gap-5 ms-0 lg:w-full lg:grid lg:grid-cols-2">
                            {children}
                        </CarouselContent>
                    </Carousel>
                </Cards>
                <Pagination />
            </CarouselProviderServer>
        </section>
    );
}

export default FeaturedCategorySection