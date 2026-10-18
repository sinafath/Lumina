import { cn } from "@/ui/lib/utils";

type H3Props = {
    children: string;
    className?: string;
};

function H3({ children, className }: H3Props) {
    return <h3 className={cn("text-lg text-white md:text-xl", className)}>{children}</h3>;
}

export type {H3Props};
export default H3;
