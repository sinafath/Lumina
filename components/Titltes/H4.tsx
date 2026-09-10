import { cn } from "@/lib/utils";

type H3Props = {
    children: string;
    className?: string;
};

function H4({ children, className }: H3Props) {
    return <h4 className={cn("text-lg text-white md:text-xl", className)}>{children}</h4>;
}

export type {H3Props};
export default H4;
