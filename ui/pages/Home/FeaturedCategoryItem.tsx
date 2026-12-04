import { CardDetails, CardImage, CarouselCard, DetailsRow, WrapperImage } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes";
import { MoreLink } from "@/ui/components/Links";

export type FeaturedCategory = {
    title: string;
    slug: string;
    image: string;
};

type FeaturedCategoryItemProps = FeaturedCategory;

function FeaturedCategoryItem({ title, slug, image }: FeaturedCategoryItemProps) {
    return (
        <CarouselCard className="p-3 lg:ps-4 lg:p-4">
            <CardDetails className="p-0 pb-2 lg:p-0 lg:pb-3">
                <DetailsRow>
                    <H3>{title}</H3>
                    <MoreLink href={`/search?category=${slug}`} />
                </DetailsRow>
            </CardDetails>
            <WrapperImage className="border-t-0 p-0 lg:p-0" >
                {image && (
                    <CardImage
                        className="lg:h-115.75 h-70.75"
                        src={image} alt={title} />
                )}
            </WrapperImage>
        </CarouselCard>
    );
}

export default FeaturedCategoryItem
