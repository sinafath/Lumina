import {
    Carousel,
    CarouselPagination,
    CarouselPaginationContainer,
    CarouselProvider,
} from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/shadcn/carousel";
import { CardDetails, CardImage, Cards, CarouselCard, DetailsRow, Metadata, Rating } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes";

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
                <Cards>
                    <Carousel >
                        <CarouselContent className="lg:gap-5 lg:grid lg:grid-cols-4 lg:w-full">
                            {experiences.map(({ title, details, image, rating }, key) => (
                                <CarouselCard key={key}>
                                        <CardDetails>
                                            <H3>{title}</H3>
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
                <CarouselPaginationContainer bordered={true}>
                    <CarouselPagination />
                </CarouselPaginationContainer>
            </CarouselProvider>
        </section>
    );
}

export default ExperienceSection