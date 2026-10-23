import Image from "next/image";
import { H1 } from "@/ui/components/Titltes";
import { ParagraphSmall } from "@/ui/components/Paragraphs";
import ExperienceDescription from "./ExperienceDescription";
import { CarouselProviderServer, Carousel } from "@/ui/components/Carousel";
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
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function DetailSection() {
    const { dictionary } = await getCurrentDictionary();
    return (
        <DetailSectionContainer>
            <GalleryContainer>
                <CarouselProviderServer>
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
                                                    alt={dictionary["common.image3"]}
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
                </CarouselProviderServer>
            </GalleryContainer>
            <DetailArticle>
                <H1>{dictionary["experience.title"]}</H1>
                <ParagraphSmall>{dictionary["experience.locationDuration"]}</ParagraphSmall>
                <ExperienceDescription
                    preview={dictionary["experience.discoverCopy"]}
                    remainingDescription={dictionary["experience.remainingCopy"]}
                    labels={{
                        more: dictionary["experience.more"],
                        less: dictionary["experience.less"],
                    }}
                />
            </DetailArticle>
        </DetailSectionContainer>
    );
}

export default DetailSection;
