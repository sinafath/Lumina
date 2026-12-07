import { CardDetails, CardImage, DetailsRow, WrapperImage } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import "@/ui/components/Layout/Footer/footer.css";
import { notFound } from "next/navigation";
import {
    listDestinationsFilter,
} from "@/database/repositories";
import { Pagination } from "@/ui/components/Pagination";
import searchParamsToValues from "@/ui/components/Form/parse";
import destinationsSchema from "@/ui/features/Forms/schema/destinationsSchema";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";

async function DestinationsPage({
    searchParams,
}: PageProps<"/[lang]/destinations">) {
    const query = await searchParams;
    const { where, region, page = 1 } = searchParamsToValues(
        query,
        destinationsSchema,
    );
    const { destinations, pagination } = await listDestinationsFilter({
        pagination: { page },
        language: await getCurrentLocale(),
        where,
        region,
    })
    if (destinations.length === 0) notFound();

    return (
        <>
            <div className="grid w-full gap-4 md:grid-cols-2">
                {destinations.map(({ id, name, regions, image }) => (
                    <article className="w-full border border-gray-400" key={id}>
                        <CardDetails>
                            <DetailsRow>
                                <H3>{name}</H3>
                            </DetailsRow>
                            <DetailsRow>
                                <ParagraphGray>
                                    {regions.map(({ name }) => name).join(" · ")}
                                </ParagraphGray>
                            </DetailsRow>
                        </CardDetails>
                        <WrapperImage>
                        <CardImage
                            src={image?.url ?? "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png"}
                            alt={image?.alt ?? name}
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
