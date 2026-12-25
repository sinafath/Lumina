import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type SideBarContainerProps = {
    children?: ReactNode;
    className?: string;
};

function DestinationsLayout({
    children,
    className,
}: SideBarContainerProps) {
    return (
        <section
            className={cn(
                "flex w-full flex-col xl:grid xl:grid-cols-3 items-center gap-5 xl:flex-row xl:items-start xl:py-5",
                className,
            )}
        >
            {children}
        </section>
    );
}

export default DestinationsLayout