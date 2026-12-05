import { H1 } from "@/ui/components/Titltes";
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
import Image from "@/ui/components/Image/Image";

type DetailSectionProps = {
    title: string;
    locationDuration: string;
    images: { id: number; url: string; alt: string | null }[];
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
            common: { image3 },
            experience: {
                more,
                less,
            },
        },
    } = await getCurrentDictionary();

    const displayImages = images.length > 0 ? images : [{ id: 0, url: "/Image2.png", alt: image3 }];

    return (
        <DetailSectionContainer>
            <GalleryContainer>
                <CarouselProviderServer>
                    <CarouselFrame>
                        <Previous />
                        <CarouselViewport>
                            <Carousel opts={{ loop: true, align: "start" }}>
                                <CarouselContent>
                                    {displayImages.map((img, key) => (
                                        <CarouselItem as="article" key={img.id || key}>
                                            <ImageFrame>
                                                <Image
                                                    src={img.url}
                                                    fill
                                                    objectFit="cover"
                                                    alt={img.alt ?? image3}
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
