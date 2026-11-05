import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type MainProps = {
    children: ReactNode;
    className?: string;
};

function Main({ children, className }: MainProps) {
    return (
        <main className={cn("mb-5 flex w-full flex-col items-center gap-5 xl:gap-6", className)}>
            {children}
        </main>
    );
}

export default Main