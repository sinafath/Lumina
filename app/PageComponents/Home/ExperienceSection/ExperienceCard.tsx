import type { ReactNode } from "react";

type ExperienceCardProps = {
    children: ReactNode;
};

function ExperienceCard({ children }: ExperienceCardProps) {
    return <div className="lg:border lg:border-[#AAA]">{children}</div>;
}

export default ExperienceCard;
