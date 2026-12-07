import Image from "next/image";
import { Suspense, type ReactNode } from "react";
import { Aside } from "@/ui/components/Layout";
import DestinationFiltersForm from "@/ui/features/Forms/FormComponents/DestinationFiltersForm";
import { RegionInput, WhereInput } from "@/ui/pages/Destinations";
import DestinationsLayoutContainer from "@/ui/styles/Destinations";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";
import { listDestinationRegions } from "@/database/repositories";
import { Section } from "@/ui/pages/Checkout";

function DestinationHero() {
    return (
        <header
            aria-labelledby="destinations-title"
            className="relative flex sm:min-h-59.5 w-full items-center justify-center overflow-hidden border border-t-0 border-gray-400 p-4"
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

async function DestinationFilters() {
    const locale = await getCurrentLocale();
    const regions = await listDestinationRegions(locale);
    const regionItems = regions.map(({ slug, name }) => ({
        label: name,
        value: slug,
    }));

    return (
        <Aside>
            <DestinationFiltersForm>
                <WhereInput />
                <RegionInput items={regionItems} />
            </DestinationFiltersForm>
        </Aside>
    );
}

function DestinationFiltersFallback() {
    return (
        <Aside>
            <div role="status" className="w-full text-gray-200">
                Loading destination filters...
            </div>
        </Aside>
    );
}

export default function DestinationsPageLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <main className="w-full">
            <DestinationHero />
            <DestinationsLayoutContainer>
                <Suspense fallback={<DestinationFiltersFallback />}>
                    <DestinationFilters />
                </Suspense>
                        <Section>

                {children}
                        </Section>

            </DestinationsLayoutContainer>
        </main>
    );
}
