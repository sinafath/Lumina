import Link from "next/link";
import { CardDetails, CardImage, CarouselCard, DetailsRow, Metadata, Rating, WrapperImage } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titles";

export type Experience = {
    title: string;
    slug: string;
    details?: string;
    rating?: string;
    image?: string;
};

type ExperienceItemProps = Experience;

async function ExperienceItem({ title, slug, details, rating, image }: ExperienceItemProps) {
    return (
        <CarouselCard>
            <Link href={`/experience/${slug}`} className="block">
                <CardDetails>
                    <H3 truncate>{title}</H3>
                    <DetailsRow>
                        <Metadata>{details}</Metadata>
                        {rating && <Rating>{rating}</Rating>}
                    </DetailsRow>
                </CardDetails>
                    <WrapperImage>
                        <CardImage
                            src={image}
                            alt={title}
                            sizes="(min-width: 1024px) 25vw, 100vw"
                        />
                    </WrapperImage>
            </Link>
        </CarouselCard>
    );
}

export default ExperienceItem
