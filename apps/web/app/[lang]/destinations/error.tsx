"use client";

import { useEffect } from "react";
import { Button } from "@/ui/components/Buttons";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";
import {
    ErrorEyebrow,
    ErrorPage,
    ErrorPanel,
    ErrorTitle,
} from "@/web/ui/styles/shares/Errors/Errors";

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
        <ErrorPage>
            <ErrorPanel>
                <ErrorEyebrow>
                    Lumina
                </ErrorEyebrow>
                <ErrorTitle className="mb-8 text-primary-200">
                    {citySearchFailure}
                </ErrorTitle>
                <Button hasArrowIcon size="small" onClick={retry}>
                    {tryAgain}
                </Button>
            </ErrorPanel>
        </ErrorPage>
    );
}
