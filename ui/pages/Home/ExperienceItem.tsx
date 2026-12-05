import Link from "next/link";
import { CardDetails, CardImage, CarouselCard, DetailsRow, Metadata, Rating, WrapperImage } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";

export type Experience = {
    title: string;
    slug: string;
    details: string;
    rating?: string;
    image?: string;
};

type ExperienceItemProps = Experience;

async function ExperienceItem({ title, slug, details, rating, image }: ExperienceItemProps) {
    const locale = await getCurrentLocale();

    return (
        <CarouselCard>
            <Link href={`/${locale}/experience/${slug}`} className="block">
                <CardDetails>
                    <H3 truncate>{title}</H3>
                    <DetailsRow>
                        <Metadata>{details}</Metadata>
                        {rating && <Rating>{rating}</Rating>}
                    </DetailsRow>
                </CardDetails>
                {image && (
                    <WrapperImage>
                        <CardImage src={image} alt={title} />
                    </WrapperImage>
                )}
            </Link>
        </CarouselCard>
    );
}

export default ExperienceItem
