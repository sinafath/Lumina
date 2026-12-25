import { Cards as SharedCards } from "@/ui/components/Card";
import { Card as SharedCommentCard } from "@/web/ui/features/Comments";
import { hasChildren } from "@/ui/lib/type";

function Card({ children }: hasChildren) {
    return (
        <SharedCommentCard className="lg:mx-0 lg:border-s-0 lg:border-b-0 lg:border-e">
            {children}
        </SharedCommentCard>
    );
}

function Cards({ children }: hasChildren) {
    return (
        <SharedCards className="border  border-gray-400 lg:border-0 lg:border-s lg:border-b">
            {children}
        </SharedCards>
    );
}

export  {Cards,Card};
