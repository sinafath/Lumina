import {
    Carousel,
    CarouselPagination,
    CarouselPaginationBordered,
    CarouselProvider,
} from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/shadcn/carousel";
import { CardDetails, CardImage, Cards, CarouselCard,  DetailsRow , Metadata, Rating } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes";
import MoreLink from "@/ui/components/Links/MoreLink";
import { ParagraphSmall } from "@/ui/components/Paragraphs";
import HeaderRow from "../../_share/HeaderRow/HeaderRow";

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
];

function ExperienceSection() {
    return (
        <section className="w-full">
            <CarouselProvider>
                <Cards>
                    <HeaderRow className="lg:border-s">
                        <ParagraphSmall >See more</ParagraphSmall>
                        <MoreLink href="/experience/private-sunset-yacht" />
                    </HeaderRow>
                    <Carousel >
                        <CarouselContent className=" lg:grid lg:border-s-[#AAA] 
                        lg:border-s lg:grid-cols-2 lg:w-full">
                            {experiences.map(({ title, details, image, rating }, key) => (
                                <CarouselCard className="lg:border-s-0" key={key}>
                                    
                                    <CardImage className="border-t-0" ImageClassName="lg:h-90" src={image} alt={title} />
                                    <CardDetails className="pt-0 lg:pt-0">
                                        <H3>{title}</H3>
                                        <DetailsRow>
                                            <Metadata>{details}</Metadata>
                                            {rating && <Rating className="text-white">{rating}</Rating>}
                                        </DetailsRow>
                                    </CardDetails>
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

export default ExperienceSection