import { Link } from "@/ui/components/Buttons";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

export default async function DestinationsNotFound() {
    const {
        locale,
        dictionary: {
            common: { noCitiesFound, search },
        },
    } = await getCurrentDictionary();

    return (
        <main className="flex h-84  w-full items-center justify-center">
            <section className="flex h-full w-full flex-col items-center justify-center border border-gray-400 p-8 text-center text-white shadow-xl sm:p-10">
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">
                    404
                </p>
                <h1 className="mb-8 text-2xl font-semibold sm:text-3xl">
                    {noCitiesFound}
                </h1>
                <Link href={`/${locale}/destinations`}>{search}</Link>
            </section>
        </main>
    );
}
