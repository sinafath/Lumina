import { CardDetails, CardImage, DetailsRow, Rating, WrapperImage } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titles";
import "@/ui/components/Layout/Footer/footer.css";
import { notFound } from "next/navigation";
import { Pagination } from "@/ui/components/Pagination";
import { getCurrentDictionary, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import type { Metadata } from "next";
import { listDestinationsFromSearchParams } from "@/ui/lib/adapter/listDestinationsFromSearchParams";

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
    const {locale, dictionary: { header: { experiences } } } = await getCurrentDictionary();
    const { destinations, pagination } = await listDestinationsFromSearchParams(
        query,
        locale,
    );
    if (destinations.length === 0) notFound();
    return (
        <>
            <div className="grid w-full gap-4 md:grid-cols-2">
                {destinations.map(({ id, name, regions, experienceCount,
                coverImage }) => (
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
                                src={coverImage?.url}
                                alt={coverImage?.alt ?? ""}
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