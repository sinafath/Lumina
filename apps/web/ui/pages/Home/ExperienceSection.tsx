import { Carousel, CarouselProviderServer } from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/components/Base/carousel";
import { Cards } from "@/ui/components/Card";
import Pagination from "@/web/ui/features/Pagination/Pagination";
import { ReactNode } from "react";

type ExperienceSectionProps = {
    children: ReactNode;
};

function ExperienceSection({ children }: ExperienceSectionProps) {
    return (
        <section className="w-full">
            <CarouselProviderServer>
                <Cards>
                    <Carousel >
                        <CarouselContent
                            className="
                         lg:gap-5 
                         lg:grid
                         lg:grid-cols-4 l
                         g:w-full">
                            {children}
                        </CarouselContent>
                    </Carousel>
                </Cards>
                <Pagination />
            </CarouselProviderServer>
        </section>
    );
}

export default ExperienceSection