import CarouselPaginationContainer, { CarouselPaginationBordered } from "@/components/Carousel/CarouselPaginationContainer";
import CarouselPagination from "@/components/Carousel/CarouselPagination";
import { CarouselContent, CarouselItem } from "@/components/ui/carousel";
import CarouselProvider from "@/components/Carousel/CarouselContext";
import { cn } from "@/lib/utils";
import Carousel from "@/components/Carousel/Carousel";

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

function FeaturedExperienceSection() {
    return (
        <section className="w-full">

            <CarouselProvider>
                <div className="border border-[#AAA] lg:border-0  ">
                    <Carousel >
                        <CarouselContent className="lg:gap-5 lg:w-full">
                            {experiences.map(({ title, details, image, rating }, key) => (
                                <CarouselItem key={key} className={cn("lg:basis-[calc((100%-3.75rem)/4)] lg:border lg:border-[#AAA]")}>
                                    <div className="flex flex-col items-start justify-between gap-1 lg:gap-2 p-3 lg:p-4">
                                        <h2 className="text-lg text-white">{title}</h2>
                                        <div className=" flex flex-row  justify-between items-start w-full">
                                            <p className="text-base text-[#EBEBEA]">{details}</p>
                                            <span className="text-base text-[#F4B942]">{rating}</span>
                                        </div>
                                    </div>
                                    <div className="border-t border-[#AAA] p-3 lg:p-4">    
                                        <img src={image} className="h-[283px] w-full object-cover" alt={title} />
                                    </div>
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

export default FeaturedExperienceSection