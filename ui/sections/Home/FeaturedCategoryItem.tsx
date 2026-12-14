import Link from "next/link";
import { CardDetails, CardImage, CarouselCard, DetailsRow, WrapperImage } from "@/ui/components/Card";
import MoreLink from "@/ui/components/Links/MoreLink";
import { H3 } from "@/ui/components/Titles";

export type FeaturedCategory = {
    title: string;
    slug: string;
    image: string;
};

type FeaturedCategoryItemProps = FeaturedCategory;

async function FeaturedCategoryItem({ title, slug, image }: FeaturedCategoryItemProps) {
    return (
        <CarouselCard className="ps-0">
            <Link
                href={`/search?category=${encodeURIComponent(slug).toLowerCase()}`}
                className="block p-3 lg:ps-4 lg:p-4"
            >
                <CardDetails className="p-0 pb-2 lg:p-0 lg:pb-3">
                    <DetailsRow>
                        <H3>{title}</H3>
                        <MoreLink link={false} />
                    </DetailsRow>
                </CardDetails>
                <WrapperImage className="border-t-0 p-0 lg:p-0" >
                        <CardImage
                            className="lg:h-115.75 h-70.75"
                            src={image}
                            alt={title}
                            sizes="(min-width: 1024px) 50vw, 100vw"
                        />
                </WrapperImage>
            </Link>
        </CarouselCard>
    );
}

export default FeaturedCategoryItem
