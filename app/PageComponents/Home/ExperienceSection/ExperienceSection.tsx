import CarouselPaginationContainer, { CarouselPaginationBordered } from "@/components/Carousel/CarouselPaginationContainer";
import { CarouselPaginationBordered } from "@/components/Carousel/CarouselPaginationContainer";
import CarouselPagination from "@/components/Carousel/CarouselPagination";
import { CarouselContent, CarouselItem } from "@/components/ui/carousel";
import CarouselProvider from "@/components/Carousel/CarouselContext";
import { cn } from "@/lib/utils";
import Carousel from "@/components/Carousel/Carousel";
import { ExperienceCard, ExperienceCardDetails, ExperienceCardImage } from "./index";

type ExperienceSectionProps = {
    title: string;
    details: string;
    image: string;
    rating?: string;
    action?: string;
};

const experiences = [
    {
        title: "Private Sunset Yacht",
        details: "Dubai • 4 hours",
        rating: "★ 4.98 (33)",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    },
    {
        title: "Private Sunset Yacht",
        details: "Dubai • 4 hours",
        rating: "★ 4.98 (33)",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    },
    {
        title: "Private Sunset Yacht",
        details: "Dubai • 4 hours",
        rating: "★ 4.98 (33)",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    }, {
        title: "Private Sunset Yacht",
        details: "Dubai • 4 hours",
        rating: "★ 4.98 (33)",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    },
];

function ExperienceSection() {
    return (
        <section className="w-full">
            <CarouselProvider>
                <div className="border border-[#AAA] lg:border-0">
                    <Carousel >
                        <CarouselContent className="lg:gap-5 lg:w-full">
                            {experiences.map(({ title, details, image, rating }, key) => (
                                <CarouselItem key={key} className={cn("lg:basis-[calc((100%-3.75rem)/4)] lg:border lg:border-[#AAA]")}>
                                    <ExperienceCard>
                                        <ExperienceCardDetails title={title} details={details} rating={rating} />
                                        <ExperienceCardImage src={image} alt={title} />
                                    </ExperienceCard>
                                </CarouselItem>
                            )
                            )}
                        </CarouselContent>
                    </Carousel>
                </div>
                <CarouselPaginationBordered>
                    <CarouselPagination />
                </CarouselPaginationBordered>
            </CarouselProvider>

        </section>
    );
}

export default ExperienceSection