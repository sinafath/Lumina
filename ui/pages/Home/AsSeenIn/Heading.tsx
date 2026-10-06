import { ParagraphSmall, type ParagraphSmallProps } from "@/ui/components/Paragraphs";

export function Heading({ className = "", ...props }: ParagraphSmallProps) {
    return (
        <ParagraphSmall
            className={`flex py-2 lg:py-3    w-full items-center justify-center px-3 ${className}`}
            {...props}
        />
    );
}

export default Heading