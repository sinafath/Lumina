import { cn } from "@/ui/lib/utils"
import { ParagraphSmall, type ParagraphSmallProps } from "@/ui/components/Paragraphs";
import type { ImgHTMLAttributes } from "react";
import type { HTMLAttributes } from "react";

function Heading({ className = "", ...props }: ParagraphSmallProps) {
    return (
        <ParagraphSmall
            className={cn(`flex py-2 lg:py-3 
                w-full items-center justify-center px-3`, className)}
            {...props}
        />
    );
}

function ContainerAsSeenIn({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cn(`relative flex 
        w-full flex-col items-start border border-gray-400 `, className)} {...props} />;
}


function Logo({ className = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
    return <img
        className={cn(` w-23.5 max-w-none 
            mx-auto py-2.5 lg:py-6`, className)} {...props} />;
}

export { Logo, Heading, ContainerAsSeenIn }