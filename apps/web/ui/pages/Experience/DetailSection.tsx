import { H1 } from "@/ui/components/Titles";
import { ParagraphSmall } from "@/ui/components/Paragraphs";
import ExperienceDescription from "./ExperienceDescription";
import { CarouselProviderServer, Carousel } from "@/ui/components/Carousel";
import { CarouselItem } from "@/ui/components/Base/carousel";
import {
    CarouselFrame,
    DetailArticle,
    DetailSectionContainer,
    GalleryContainer,
    ImageFrame,
} from "@/web/ui/features/DetailSection";
import {
    CarouselContent,
    CarouselPagination,
    CarouselPaginationContainer,
    CarouselViewport,
    Next,
    Previous,
} from "@/web/ui/styles/Experience/DetailSection";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import Image from "@/ui/components/Image/Image";

type DetailSectionProps = {
    title: string;
    locationDuration: string;
    images: {
    id: number;
    url: string;
    alt: string | null;
}[];
    preview: string;
    remainingDescription: string;
};

async function DetailSection({
    title,
    locationDuration,
    images,
    preview,
    remainingDescription,
}: DetailSectionProps) {
    const {
        dictionary: {
            experience: {
                more,
                less,
            },
        },
    } = await getCurrentDictionary();
    return (
        <DetailSectionContainer>
            <GalleryContainer>
                <CarouselProviderServer>
                    <CarouselFrame>
                        <Previous />
                        <CarouselViewport>
                            <Carousel opts={{ loop: true, align: "start" }}>
                                <CarouselContent>
                                    {images.map(({ url, id, alt }, key) => (
                                        <CarouselItem as="article" key={id || key}>
                                            <ImageFrame>
                                                <Image
                                                    src={url}
                                                    fill
                                                    sizes="(min-width: 1280px) 66vw, 100vw"
                                                    objectFit="cover"
                                                    alt={alt ?? ""}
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
                <H1>{title}</H1>
                <ParagraphSmall>{locationDuration}</ParagraphSmall>
                <ExperienceDescription
                    preview={preview}
                    remainingDescription={remainingDescription}
                    labels={{
                        more,
                        less,
                    }}
                />
            </DetailArticle>
        </DetailSectionContainer>
    );
}

export default DetailSection;
