import { cn } from "@/ui/lib/utils";
import {ExperienceSection} from "@/ui/styles/Experience/Experinece";
import type { ComponentProps, ComponentProps } from "react";

function CheckoutExperience({
    className = "",
    ...props
}: ComponentProps<typeof ExperienceSection>) {
    return (
        <ExperienceSection
            className={cn("xl:flex-row-reverse mb-5 xl:mb-0 pt-4", className)}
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
