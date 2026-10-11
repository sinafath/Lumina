import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ExperienceContainerProps = {
    children: ReactNode;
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

export default ExperienceContainer;