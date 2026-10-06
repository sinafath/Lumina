import type { ReactNode } from "react";
import { Cards as SharedCards } from "@/ui/components/Card";

type CardsProps = {
    children: ReactNode;
};

function Cards({ children }: CardsProps) {
    return (
        <SharedCards className="border  border-[#AAA] lg:border-0 lg:border-s lg:border-b">
            {children}
        </SharedCards>
    );
}

export default Cards;
