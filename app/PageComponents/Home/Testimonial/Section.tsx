import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

function Section({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return <section className={cn("w-full",className)} {...props} />;
}

export default Section;