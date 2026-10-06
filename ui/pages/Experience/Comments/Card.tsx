import type { ReactNode } from "react";
import { Card as SharedCommentCard } from "@/pageComponents/_share/Comment";

type CardProps = {
    children: ReactNode;
};

function Card({ children }: CardProps) {
    return (
        <SharedCommentCard className="lg:mx-0 lg:border-s-0 lg:border-b-0 lg:border-e">
            {children}
        </SharedCommentCard>
    );
}

export default Card;
