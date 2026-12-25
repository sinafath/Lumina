import { cn } from "@/ui/lib/utils";
import type { HTMLAttributes } from "react";

function Section({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return <section className={cn("w-full lg:p-4 lg:gap-6 lg:border lg:flex lg:items-center  lg:border-gray-400 lg:basis-1/2",className)} {...props} />;
}

export default Section;