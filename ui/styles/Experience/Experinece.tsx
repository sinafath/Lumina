import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";
import { hasChildren } from "@/ui/lib/type";

type ExperienceContainerProps = hasChildren & {
    className?: string
};

function ExperienceSection({ children,className }: ExperienceContainerProps) {
    return (
        <section className={cn(`flex flex-col-reverse w-full pt-5
         lg:py-5 items-center xl:items-start gap-5 xl:flex-row`,className)}>
            {children}
        </section>
    );
}

function ExperienceArticle({ children }: hasChildren) {
    return (
        <article className="flex flex-col gap-5 w-full xl:flex-[2_1_0%]">
            {children}
        </article>
    );
}

export {ExperienceArticle,ExperienceSection};