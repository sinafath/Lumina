import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type CardsProps = {
    children: ReactNode;
    className?: string;
};

function Cards({ children, className }: CardsProps) {
    return <div className={cn("border  border-gray-400  lg:border-0", className)}>{children}</div>;
}

export default Cards;
