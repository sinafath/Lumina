import {
    Carousel,
    CarouselPagination,
    CarouselPaginationBordered,
    CarouselProvider,
} from "@/components/Carousel";
import { CarouselContent } from "@/components/ui/carousel";
import { CardDetails, CardImage, Cards, CarouselCard, DetailsRow, Metadata, Rating } from "@/components/Card";
import { H3 } from "@/components/Titltes/index"
import { MediumArrow } from "@/components/Icons/Arrows";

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
                <Cards>
                    <Carousel >
                        <CarouselContent className="lg:gap-5 ms-0 lg:w-full lg:flex-wrap">
                            {experiences.map(({ title, details, image, rating }, key) => (
                                <CarouselCard className="lg:basis-[calc((100%-1.25rem)/2)]  p-3 lg:ps-4 lg:p-4" key={key}>
                                    <CardDetails className="p-0 pb-2  lg:p-0 lg:pb-3">
                                        <DetailsRow>
                                            <H3>{title}</H3>
                                            <a className=" text-[#E8C670] flex gap-1 items-center lg:gap-2">
                                                <span>more</span>
                                             <MediumArrow className={{ path: "fill-[#E8C670]" }} />
                                             </a>
                                        </DetailsRow>
                                    </CardDetails>
                                    <CardImage className="border-t-0 p-0 lg:p-0" ImageClassName="lg:h-[28.9375rem] h-[17.6875rem]" src={image} alt={title} />
                                </CarouselCard>
                            )
                            )}
                        </CarouselContent>
                    </Carousel>
                </Cards>
                <CarouselPaginationBordered>
                    <CarouselPagination />
                </CarouselPaginationBordered>
            </CarouselProvider>
        </section>
    );
}

export default FeaturedExperienceSection