import {
    Carousel,
    CarouselProvider,
    CarouselProviderServer,
} from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/components/Base/carousel";
import { CardDetails, CardImage, Cards, CarouselCard, DetailsRow, Metadata, Rating, WrapperImage } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes";
import Pagination from "@/ui/features/Pagination/Pagination";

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
            <CarouselProviderServer>
                <Cards>
                    <Carousel >
                        <CarouselContent
                            className="
                         lg:gap-5 
                         lg:grid
                         lg:grid-cols-4 l
                         g:w-full">
                            {experiences.map(({ title, details, image, rating }, key) => (
                                <CarouselCard key={key}>
                                    <CardDetails>
                                        <H3>{title}</H3>
                                        <DetailsRow>
                                            <Metadata>{details}</Metadata>
                                            {rating && <Rating>{rating}</Rating>}
                                        </DetailsRow>
                                    </CardDetails>
                                    <WrapperImage>
                                        <CardImage src={image} alt={title} />
                                    </WrapperImage>
                                </CarouselCard>
                            )
                            )}
                        </CarouselContent>
                    </Carousel>
                </Cards>
                <Pagination />
            </CarouselProviderServer>
        </section>
    );
}

export default ExperienceSection