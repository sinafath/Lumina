"use client";

import { useEffect } from "react";
import { Button } from "@/ui/components/Buttons";
import { useDictionary } from "@/ui/lib/i18n/use-dictionary";

type DestinationsErrorProps = {
    error: Error & { digest?: string };
    retry: () => void;
};

export default function DestinationsError({
    error,
    retry,
}: DestinationsErrorProps) {
    const {
        dictionary: {
            common: { citySearchFailure, tryAgain },
        },
    } = useDictionary();

    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="flex  h-84 items-center justify-center w-full">
            <section className="flex h-full w-full flex-col items-center justify-center border border-gray-400 p-8 text-center text-white shadow-xl sm:p-10">
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/60">
                    Lumina
                </p>
                <h1 className="mb-8 text-2xl font-semibold text-primary-200 sm:text-3xl">
                    {citySearchFailure}
                </h1>
                <Button hasArrowIcon size="small" onClick={retry}>
                    {tryAgain}
                </Button>
            </section>
        </main>
    );
}
