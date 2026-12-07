import Image from "next/image";
import { CardDetails, CardImage, DetailsRow } from "@/ui/components/Card";
import { Aside } from "@/ui/components/Layout";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import "@/ui/components/Layout/Footer/footer.css";
import { WhereInput, RegionInput } from "@/ui/pages/Destinations";
import DestinationFiltersForm from "@/ui/features/Forms/FormComponents/DestinationFiltersForm";
import DestinationsLayout from "@/ui/styles/Destinations";
import { Section } from "@/ui/pages/Checkout";
import {
    
    listDestinationRegions,
    listDestinationsFilter,
} from "@/database/repositories";
import { Pagination } from "@/ui/components/Pagination";
import searchParamsToValues from "@/ui/components/Form/parse";
import destinationsSchema from "@/ui/features/Forms/schema/destinationsSchema";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";
function DestinationHero() {
    return (
        <header
            aria-labelledby="destinations-title"
            className="relative flex sm:min-h-59.5 w-full items-center justify-center overflow-hidden border border-t-0 border-b-0 md:border-b border-gray-400 p-4"
        >
            <Image
                src="/Jedvillejo4sbyp8kiooeunsplash1.png"
                fill
                sizes="100vw"
                className="absolute inset-0 h-full w-full object-cover"
                alt=""
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative flex w-fit flex-col items-center justify-center gap-2 text-center">
                <h1 id="destinations-title" className="text-[32px] font-bold text-white">
                    Destinations
                </h1>
                <p className="text-lg text-gray-200">
                    Extraordinary places. Exceptional experiences
                </p>
            </div>
        </header>
    );
}

async function DestinationsPage({
    searchParams,
}: PageProps<"/[lang]/destinations">) {
    const query = await searchParams;
    const { where, region, page = 1 } = searchParamsToValues(
        query,
        destinationsSchema,
    );
    const locale = await getCurrentLocale();
    const [regions, { destinations, pagination }] = await Promise.all([
        listDestinationRegions(locale),
        listDestinationsFilter({
            pagination: { page },
            language: locale,
            where,
            region,
        }),
    ]);
    const regionItems = regions.map(({ slug, name }) => ({
        label: name,
        value: slug,
    }));

    return (
        <main className="w-full">
            <DestinationHero />
            <DestinationsLayout>
                <Aside>
                    <DestinationFiltersForm>
                        <WhereInput />
                        <RegionInput items={regionItems} />
                    </DestinationFiltersForm>
                </Aside>
                <Section>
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
                                <CardImage
                                    src={image?.url ?? "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png"}
                                    alt={image?.alt ?? name}
                                />
                            </article>
                        ))}
                    </div>
                    <Pagination pagination={pagination} searchParams={query} />
                </Section>
            </DestinationsLayout>
        </main>
    );
}

export default DestinationsPage;
