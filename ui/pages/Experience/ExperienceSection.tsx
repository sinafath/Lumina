import {
    Carousel,
    CarouselProviderServer,
} from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/components/Base/carousel";
import { CardDetails, CardImage, Cards, CarouselCard, DetailsRow, Metadata, Rating, WrapperImage } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes";
import MoreLink from "@/ui/components/Links/MoreLink";
import { ParagraphSmall } from "@/ui/components/Paragraphs";
import SectionHeader from "../../features/SectionHeader/SectionHeader";
import Empty from "@/ui/components/Empty";
import Pagination from "@/ui/features/Pagination/Pagination";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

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

async function ExperienceMoreSection({id}:{id:number}) {
    const {
        dictionary: {
            experience: {
                seeMore,
                title: experienceTitle,
            },
        },
    } = await getCurrentDictionary();

    return (
        <section className="w-full mt-5  lg:mt-0 gap-5 lg:mb-5 xl:grid xl:grid-cols-3">
            <Empty />
            <CarouselProviderServer>
                <Cards className=" xl:col-span-2">
                    <SectionHeader className="lg:border-s">
                        <ParagraphSmall>{seeMore}</ParagraphSmall>
                        <MoreLink href="/experience/private-sunset-yacht" />
                    </SectionHeader>
                    <Carousel>
                        <CarouselContent className=" lg:grid lg:border-s-gray-400 
                        lg:border-s lg:grid-cols-2 lg:w-full">
                            {experiences.map(({ title, details, image, rating }, key) => (
                                <CarouselCard className="lg:border-s-0" key={key}>
                                    <WrapperImage className="border-t-0" >
                                          <CardImage className="lg:h-90" src={image} alt={title} />
                                    </WrapperImage>
                                   <CardDetails className="pt-0 lg:pt-0">
                                        <H3>{experienceTitle}</H3>
                                        <DetailsRow>
                                            <Metadata>{details}</Metadata>
                                            {rating && <Rating className="text-white">{rating}</Rating>}
                                        </DetailsRow>
                                    </CardDetails>
                                </CarouselCard>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </Cards>
                <Pagination />
            </CarouselProviderServer>
        </section>
    );
}

export default ExperienceMoreSection;
