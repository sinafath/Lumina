import {
    Carousel,
    CarouselPagination,
    CarouselPaginationBordered,
    CarouselProvider,
} from "@/components/Carousel";
import { CarouselContent } from "@/components/ui/carousel";
import { CardDetails, CardImage, Cards, CarouselCard, DetailsRow, Metadata, Rating, Title } from "@/components/Card";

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
        <section>
            <CarouselProvider>
                <Cards>
                    <Carousel >
                        <CarouselContent className="lg:gap-5 lg:w-full">
                            {experiences.map(({ title, details, image, rating }, key) => (
                                <CarouselCard key={key}>
                                        <CardDetails>
                                            <Title>{title}</Title>
                                            <DetailsRow>
                                                <Metadata>{details}</Metadata>
                                                {rating && <Rating>{rating}</Rating>}
                                            </DetailsRow>
                                        </CardDetails>
                                        <CardImage src={image} alt={title} />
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