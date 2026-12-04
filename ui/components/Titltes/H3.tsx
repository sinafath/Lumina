import { hasChildren } from "@/ui/lib/type";
import { cn } from "@/ui/lib/utils";

type H3Props = hasChildren & {
    className?: string;
    truncate?: boolean;
};

function H3({ children, className, truncate }: H3Props) {
    return <h3 className={cn("text-lg text-white md:text-xl", truncate && "truncate", className)}>{children}</h3>;
}

export type { H3Props };
export default H3;
