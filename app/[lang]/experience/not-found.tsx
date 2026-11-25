import Link from "next/link";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

export default async function ExperienceNotFound() {
    const {
        locale,
        dictionary: {
            home: { explore },
            experience: { notFoundTitle, notFoundDescription },
        },
    } = await getCurrentDictionary();

    return (
        <main className="flex h-84 w-full items-center justify-center">
            <section className="flex h-full w-full flex-col items-center justify-center border border-gray-400 p-8 text-center text-white shadow-xl sm:p-10">
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">
                    404
                </p>
                <h1 className="mb-3 text-2xl font-semibold sm:text-3xl">
                    {notFoundTitle}
                </h1>
                <p className="mb-8 text-sm leading-6 text-white/70 sm:text-base">
                    {notFoundDescription}
                </p>
                <Link
                    href={`/${locale}/search`}
                    className="border border-gray-400 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
                >
                    {explore}
                </Link>
            </section>
        </main>
    );
}
