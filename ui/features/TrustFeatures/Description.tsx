import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";
import { getCurrentDictionary, translateText } from "@/ui/i18n/dictionaries";

type DescriptionProps = {
    children: ReactNode;
    className?: string;
};

async function Description({ children, className = "" }: DescriptionProps) {
    if (typeof children !== "string") {
        return <p className={cn("text-gray-200", className)}>{children}</p>;
    }

    const { locale } = await getCurrentDictionary();
    return <p className={cn("text-gray-200", className)}>{await translateText(locale, children)}</p>;
}

export default Description;