import type { ReactNode } from "react";

type ExperienceMainProps = {
    children: ReactNode;
};

function ExperienceMain({ children }: ExperienceMainProps) {
    return (
        <main className="flex flex-col gap-5 w-full xl:flex-[2_1_0%]">
            {children}
        </main>
    );
}

export default ExperienceMain;