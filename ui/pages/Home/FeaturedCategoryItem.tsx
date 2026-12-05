import Link from "next/link";
import { CardDetails, CardImage, CarouselCard, DetailsRow, WrapperImage } from "@/ui/components/Card";
import MoreLink from "@/ui/components/Links/MoreLink";
import { H3 } from "@/ui/components/Titltes";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

export type FeaturedCategory = {
    title: string;
    slug: string;
    image: string;
};

type FeaturedCategoryItemProps = FeaturedCategory;

async function FeaturedCategoryItem({ title, slug, image }: FeaturedCategoryItemProps) {
    const { locale} = await getCurrentDictionary();

    return (
        <CarouselCard>
            <Link
                href={`/${locale}/search?category=${encodeURIComponent(slug)}`}
                className="block p-3 lg:ps-4 lg:p-4"
            >
                <CardDetails className="p-0 pb-2 lg:p-0 lg:pb-3">
                    <DetailsRow>
                        <H3>{title}</H3>
                        <MoreLink link={false} />
                    </DetailsRow>
                </CardDetails>
                <WrapperImage className="border-t-0 p-0 lg:p-0" >
                    {image && (
                        <CardImage
                            className="lg:h-115.75 h-70.75"
                            src={image} alt={title} />
                    )}
                </WrapperImage>
            </Link>
        </CarouselCard>
    );
}

export default FeaturedCategoryItem
