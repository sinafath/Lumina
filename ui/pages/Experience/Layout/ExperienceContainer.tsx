import type { ReactNode } from "react";

type ExperienceContainerProps = {
    children: ReactNode;
};

function ExperienceContainer({ children }: ExperienceContainerProps) {
    return (
        <div className=" flex flex-col-reverse w-full pt-5 lg:py-5 items-center xl:items-start gap-5 xl:flex-row">
            {children}
        </div>
    );
}

export default ExperienceContainer;