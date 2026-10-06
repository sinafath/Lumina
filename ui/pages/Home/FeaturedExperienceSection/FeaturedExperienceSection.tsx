import {
    Carousel,
    CarouselPagination,
    CarouselPaginationBordered,
    CarouselProvider,
} from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/shadcn/carousel";
import { CardDetails, CardImage, Cards, CarouselCard, DetailsRow } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes/index"
import { MoreLink } from "@/ui/components/Links";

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
                        <CarouselContent className="lg:gap-5 ms-0 lg:w-full lg:grid lg:grid-cols-2">
                            {experiences.map(({ title, details, image, rating }, key) => (
                                <CarouselCard className="p-3 lg:ps-4 lg:p-4" key={key}>
                                    <CardDetails className="p-0 pb-2  lg:p-0 lg:pb-3">
                                        <DetailsRow>
                                            <H3>{title}</H3>
                                            <MoreLink href="/experience/private-sunset-yacht" />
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