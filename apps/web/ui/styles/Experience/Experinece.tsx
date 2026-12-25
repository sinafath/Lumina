import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";
import { hasChildren } from "@/ui/lib/type";

type ExperienceContainerProps = hasChildren & {
    className?: string
};

function ExperienceSection({ children,className }: ExperienceContainerProps) {
    return (
        <section className={cn(`flex flex-col-reverse w-full pt-5
         lg:py-5 items-center xl:items-start  xl:grid  xl:grid-cols-3  gap-5 xl:flex-row`,className)}>
            {children}
        </section>
    );
}

function ExperienceArticle({ children }: hasChildren) {
    return (
        <article className="flex flex-col xl:col-span-2   gap-5 w-full">
            {children}
        </article>
    );
}

export {ExperienceArticle,ExperienceSection};