import { CardDetails, CardImage, CarouselCard, DetailsRow, Metadata, Rating, WrapperImage } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes";

export type Experience = {
    title: string;
    details: string;
    rating?: string;
    image?: string;
};

type ExperienceItemProps = Experience;

function ExperienceItem({ title, details, rating, image }: ExperienceItemProps) {
    return (
        <CarouselCard>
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
        </CarouselCard>
    );
}

export default ExperienceItem
