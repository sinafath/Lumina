import { cn } from "@/ui/lib/utils";
import {ExperienceContainer} from "@/ui/styles/Experience/Experinece";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";

function CheckoutExperience({
    className = "",
    ...props
}: ComponentProps<typeof ExperienceContainer>) {
    return (
        <ExperienceContainer
            className={cn("xl:flex-row-reverse mb-5 xl:mb-0 pt-4", className)}
            {...props}
        />
    );
}


function CheckoutImageViewport({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return <div className={cn("w-full", className)} {...props} />;
}


export {
    CheckoutExperience,
    CheckoutImageViewport,   
};
