import Link from "next/link";
import {
    Carousel,
    CarouselProviderServer,
} from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/components/Base/carousel";
import { CardDetails, CardImage, Cards, CarouselCard, DetailsRow, Metadata, Rating, WrapperImage } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titles";
import MoreLink from "@/ui/components/Links/MoreLink";
import { ParagraphSmall } from "@/ui/components/Paragraphs";
import SectionHeader from "@/web/ui/styles/shares/SectionHeader/SectionHeader";
import Empty from "@/ui/components/Empty";
import Pagination from "@/web/ui/features/Pagination/Pagination";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import { getSimilarExperiencesByCategory } from "@/database/services";

async function ExperienceMoreSection({ slug }: { slug: string }) {
    const {
        dictionary: {
            experience: {
                seeMore,
            },
        },
        locale,
    } = await getCurrentDictionary();

    const experiences = await getSimilarExperiencesByCategory(slug, locale);
    if (!experiences.length) return null;

    return (
        <section className="w-full mt-5 lg:mt-0 gap-5 lg:mb-5 xl:grid xl:grid-cols-3">
            <Empty />
            <CarouselProviderServer>
                <Cards className="xl:col-span-2">
                    <SectionHeader className="lg:border-s">
                        <ParagraphSmall>{seeMore}</ParagraphSmall>
                        <MoreLink href={`/search?category=${encodeURIComponent(slug)}`} />
                    </SectionHeader>
                    <Carousel>
                        <CarouselContent className="lg:grid lg:border-s-gray-400 lg:border-s lg:grid-cols-2 lg:w-full">
                            {experiences.map(({cityName,coverImage,id,review:{averageRating,count},slug,title}) => (
                                <CarouselCard className="lg:border-s-0" key={id}>
                                    <Link href={`/experience/${slug}`}>
                                        <WrapperImage className="border-t-0">
                                            <CardImage
                                                className="lg:h-90"
                                                src={coverImage?.url}
                                                alt={title}
                                                sizes="(min-width: 1280px) 33vw, (min-width: 1024px) 50vw, 100vw"
                                            />
                                        </WrapperImage>
                                        <CardDetails className="pt-0 lg:pt-0">
                                            <H3>{title}</H3>
                                            <DetailsRow>
                                                <Metadata>{cityName}</Metadata>
            
                                                    <Rating className="text-white">
                                                        ★ {averageRating} ({count})
                                                    </Rating>
                                             
                                            </DetailsRow>
                                        </CardDetails>
                                    </Link>
                                </CarouselCard>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </Cards>
                <Pagination />
            </CarouselProviderServer>
        </section>
    );
}

export default ExperienceMoreSection;
