import { CardDetails, CardImage, DetailsRow, Rating, WrapperImage } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titles";
import "@/ui/components/Layout/Footer/footer.css";
import { notFound } from "next/navigation";
import {
    listDestinationsFilter,
} from "@/database/services";
import { Pagination } from "@/ui/components/Pagination";
import searchParamsToValues from "@/database/lib/searchParamsToValues";
import destinationsSchema from "@/database/schema/destinationsSchema";
import { getCurrentDictionary, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import type { Metadata } from "next";

export async function generateMetadata({ params }: PageProps<"/[lang]/destinations">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const { metadata: { pages: { destinations } } } = await getDictionary(lang);
    return destinations;
}

async function DestinationsPage({
    searchParams,
}: PageProps<"/[lang]/destinations">) {
    const query = await searchParams;
    const { where, region, page = 1 } = searchParamsToValues(
        query,
        destinationsSchema,
    );
    const { locale, dictionary: { header: { experiences } } } = await getCurrentDictionary();
    const { destinations, pagination } = await listDestinationsFilter({
        pagination: { page },
        language: locale,
        where,
        region,
    })
    if (destinations.length === 0) notFound();
    return (
        <>
            <div className="grid w-full gap-4 md:grid-cols-2">
                {destinations.map(({ id, name, regions, experienceCount,
                image: { url, alt } }) => (
                    <article className="w-full border border-gray-400" key={id}>
                        <CardDetails>
                            <DetailsRow>
                                <H3>{name}</H3>
                                <Rating>{experienceCount} {experiences}</Rating>
                            </DetailsRow>
                            <DetailsRow>
                                <ParagraphGray>
                                    {regions.map((region: { name: string }) => region.name).join(" · ")}
                                </ParagraphGray>
                            </DetailsRow>
                        </CardDetails>
                        <WrapperImage>
                            <CardImage
                                src={url ?? ""}
                                alt={alt ?? ""}
                                sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                            />
                        </WrapperImage>
                    </article>
                ))}
            </div>
            <Pagination pagination={pagination} searchParams={query} />
        </>
    );
}

export default DestinationsPage;