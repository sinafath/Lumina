import Image from "next/image";
import { Suspense} from "react";
import { Aside, Footer, Links } from "@/web/ui/Layout";
import HostForm from "@/web/ui/Layout/Footer/HostForm";
import DestinationFiltersForm from "@/web/ui/features/Forms/DestinationFiltersForm";
import { RegionInput, WhereInput } from "@/web/ui/pages/Destinations";
import DestinationsLayoutContainer from "@/web/ui/styles/Destinations";
import { getCurrentDictionary, getCurrentLocale } from "@/shared/i18n/dictionaries";
import { listDestinationRegions } from "@/database/services";
import { Section } from "@/web/ui/pages/Checkout";
import { Skeleton } from "@/ui/components/Base/skeleton";
import { hasChildren } from "@/ui/lib/type";

async function DestinationHero() {
    const {
        dictionary: { destinations: { title, subtitle } },
    } = await getCurrentDictionary();
    return (
        <header
            className="relative flex sm:min-h-59.5 w-full items-center justify-center overflow-hidden border border-t-0 border-gray-400 p-4"
        >
            <Image
                src="/garrhet-sampson-bd6OIhXW0ns-unsplash.jpg"
                fill
                sizes="100vw"
                className="absolute inset-0 h-full w-full object-cover"
                alt=""
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative flex w-fit flex-col items-center justify-center gap-2 text-center">
                <h1 id="destinations-title" className="text-[32px] font-bold text-white">
                    {title}
                </h1>
                <p className="text-lg text-gray-200">
                    {subtitle}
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

function DestinationFiltersSkeleton() {
    return (
        <Aside>
            {[0, 1].map((field) => (
                <div
                    key={field}
                    aria-hidden="true"
                    className="flex w-full flex-col gap-3 border-x border-b border-gray-400 bg-gray-900 p-3 md:border-t lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
                >
                    <Skeleton className="h-8.75 w-full rounded-none border-b border-gray-400" />
                </div>
            ))}
        </Aside>
    );
}

export default function DestinationsPageLayout({
    children,
}: hasChildren) {
    return (
                    <>
        <main className="w-full">
            <DestinationHero />
            <DestinationsLayoutContainer>
                <Suspense fallback={<DestinationFiltersSkeleton />}>
                    <DestinationFilters />
                </Suspense>
                <Section>
                    {children}
                </Section>
            </DestinationsLayoutContainer>
        </main>
             <Footer className="xl:mt-0 mt-4">
                <HostForm className="invisible hidden xl:flex" />
                <Links />
            </Footer>
</>
    );
}
