import Image from "next/image";
import { H1 } from "@/ui/components/Titltes";
import { ParagraphSmall } from "@/ui/components/Paragraphs";
import ExperienceDescription from "./ExperienceDescription";
import { CarouselProvider, Carousel } from "@/ui/components/Carousel";
import { CarouselItem } from "@/ui/shadcn/carousel";
import {
    CarouselFrame,
    DetailArticle,
    DetailSectionContainer,
    GalleryContainer,
    ImageFrame,
} from "@/ui/features/DetailSection";
import {
    CarouselContent,
    CarouselPagination,
    CarouselPaginationContainer,
    CarouselViewport,
    Next,
    Previous,
} from "@/ui/styles/Experience/DetailSection";

function DetailSection() {
    return (
        <DetailSectionContainer>
            <GalleryContainer>
                <CarouselProvider>
                    <CarouselFrame>
                        <Previous />
                        <CarouselViewport>
                            <Carousel opts={{ loop: true, align: "start" }}>
                                <CarouselContent>
                                    {[1, 2, 3].map((_, key) => (
                                        <CarouselItem as="article" key={key}>
                                            <ImageFrame>
                                                <Image
                                                    src="/Image2.png"
                                                    fill
                                                    objectFit="cover"
                                                    alt="image 3"
                                                />
                                            </ImageFrame>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                            </Carousel>
                        </CarouselViewport>
                        <Next />
                    </CarouselFrame>

                    <CarouselPaginationContainer>
                        <CarouselPagination />
                    </CarouselPaginationContainer>
                </CarouselProvider>
            </GalleryContainer>
            <DetailArticle>
                <H1>Private Sunset Yacht</H1>
                <ParagraphSmall>Dubai • 4 hours</ParagraphSmall>
                <ExperienceDescription
                    preview="Discover the magic of the Mediterranean from a new perspective. Your private sunset yacht experience offers a secluded journey along the coast, away from crowded harbors and tourist boats"
                    remainingDescription="Accompanied by an experienced captain and a professional crew, you will enjoy a three-hour cruise featuring premium open-bar service, a bespoke charcuterie and seafood platter, and comfortable lounging areas both on deck and in the salon. This is more than a boat ride — it is a private, tailored moment of tranquility and elegance designed for those who appreciate the finer things in life."
                />
            </DetailArticle>
        </DetailSectionContainer>
    );
}

export default DetailSection;
