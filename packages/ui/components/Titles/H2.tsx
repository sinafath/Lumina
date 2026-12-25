import { cn } from "@/ui/lib/utils";

type H2Props = {
    children: string;
    className?: string;
};

function H2({ children, className }: H2Props) {
    return <h2 className={cn("text-2xl  text-white md:text-[1.75rem] ", className)}>{children}</h2>
}

export type {H2Props};
export default H2;
