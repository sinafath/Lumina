import type { ReactNode } from "react";
import { Cards as SharedCards } from "@/ui/components/Card";
import { Card as SharedCommentCard } from "@/ui/pages/_share/Comment";

type CardProps = {
    children: ReactNode;
};

type CardsProps = {
    children: ReactNode;
};

function Card({ children }: CardProps) {
    return (
        <SharedCommentCard className="lg:mx-0 lg:border-s-0 lg:border-b-0 lg:border-e">
            {children}
        </SharedCommentCard>
    );
}


function Cards({ children }: CardsProps) {
    return (
        <SharedCards className="border  border-[#AAA] lg:border-0 lg:border-s lg:border-b">
            {children}
        </SharedCards>
    );
}

export  {Cards,Card};
