import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";
import { hasChildren } from "@/ui/lib/type";

type ExperienceContainerProps = hasChildren & {
    className?: string
};

function ExperienceContainer({ children,className }: ExperienceContainerProps) {
    return (
        <div className={cn(`flex flex-col-reverse w-full pt-5
         lg:py-5 items-center xl:items-start gap-5 xl:flex-row`,className)}>
            {children}
        </div>
    );
}

function ExperienceMain({ children }: hasChildren) {
    return (
        <main className="flex flex-col gap-5 w-full xl:flex-[2_1_0%]">
            {children}
        </main>
    );
}

export {ExperienceMain,ExperienceContainer};