import Link from "next/link";
import {
    Carousel,
    CarouselProviderServer,
} from "@/ui/components/Carousel";
import { CarouselContent } from "@/ui/components/Base/carousel";
import { CardDetails, CardImage, Cards, CarouselCard, DetailsRow, Metadata, Rating, WrapperImage } from "@/ui/components/Card";
import { H3 } from "@/ui/components/Titltes";
import MoreLink from "@/ui/components/Links/MoreLink";
import { ParagraphSmall } from "@/ui/components/Paragraphs";
import SectionHeader from "../../features/SectionHeader/SectionHeader";
import Empty from "@/ui/components/Empty";
import Pagination from "@/ui/features/Pagination/Pagination";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { getSimilarExperiencesByCategory } from "@/database/repositories";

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
                        <MoreLink href={experiences[0] ? `/experience/${experiences[0].slug}` : "/search"} />
                    </SectionHeader>
                    <Carousel>
                        <CarouselContent className="lg:grid lg:border-s-gray-400 lg:border-s lg:grid-cols-2 lg:w-full">
                            {experiences.map((exp) => (
                                <CarouselCard className="lg:border-s-0" key={exp.id}>
                                    <Link href={`/${locale}/experience/${exp.slug}`}>
                                        <WrapperImage className="border-t-0">
                                            <CardImage className="lg:h-90" src={exp.image} alt={exp.title} />
                                        </WrapperImage>
                                        <CardDetails className="pt-0 lg:pt-0">
                                            <H3>{exp.title}</H3>
                                            <DetailsRow>
                                                <Metadata>{exp.details}</Metadata>
                                                {exp.review && (
                                                    <Rating className="text-white">
                                                        ★ {exp.review.averageRating.toFixed(1)} ({exp.review.count})
                                                    </Rating>
                                                )}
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
