import type { ReactNode } from "react";

type CardsProps = {
    children: ReactNode;
};

function Cards({ children }: CardsProps) {
    return <div className="border border-[#AAA] lg:border-0">{children}</div>;
}

export default Cards;
