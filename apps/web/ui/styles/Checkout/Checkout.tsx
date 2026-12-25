import { cn } from "@/ui/lib/utils";
import {ExperienceSection} from "@/web/ui/styles/Experience/Experinece";
import type { ComponentProps } from "react";

function CheckoutExperience({
    className = "",
    ...props
}: ComponentProps<typeof ExperienceSection>) {
    return (
        <ExperienceSection
            className={cn("flex-col xl:grid xl:grid-cols-3 xl:mb-0 pt-4", className)}
            {...props}
        />
    );
}


function CheckoutImageViewport({
    className = "",
    ...props
}: ComponentProps<"div">) {
    return <div className={cn("w-full", className)} {...props} />;
}


export {
    CheckoutExperience,
    CheckoutImageViewport,   
};
