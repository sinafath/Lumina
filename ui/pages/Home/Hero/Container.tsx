import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
    children: ReactNode;
    className?: string;
};

export function Container({ children, className = "" }: ContainerProps) {
    return (
        <div className={cn("flex w-full md:flex-row flex-col justify-center border border-[#AAA] border-t-0 border-b-0", className)}>
            {children}
        </div>
    );
}
