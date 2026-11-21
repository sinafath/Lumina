import {
    Carousel,
    CarouselProviderServer,
} from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/components/Base/carousel";
import { CardDetails, CardImage, Cards, CarouselCard, DetailsRow, WrapperImage } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes/index"
import { MoreLink } from "@/ui/components/Links";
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

function FeaturedExperienceSection() {

    return (
        <section className="w-full">
            <CarouselProviderServer>
                <Cards>
                    <Carousel>
                        <CarouselContent className="lg:gap-5 ms-0 lg:w-full lg:grid lg:grid-cols-2">
                            {experiences.map(({ title, image }, key) => (
                                <CarouselCard className="p-3 lg:ps-4 lg:p-4" key={key}>
                                    <CardDetails className="p-0 pb-2 lg:p-0 lg:pb-3">
                                        <DetailsRow>
                                            <H3>{title}</H3>
                                            <MoreLink href="/experience/private-sunset-yacht" />
                                        </DetailsRow>
                                    </CardDetails>
                                    <WrapperImage className="border-t-0 p-0 lg:p-0" >
                                        <CardImage
                                            className="lg:h-115.75 h-70.75"
                                            src={image} alt={title} />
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

export default FeaturedExperienceSection