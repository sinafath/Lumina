import { cn } from "@/lib/utils";
import ArrowButton from "@/ui/components/Buttons/ArrowButton";
import { SideBar } from "@/ui/components/Layout";
import SearchPanelContainer from "@/ui/features/SearchForm/SearchPanelContainer";
import {ExperienceContainer} from "@/ui/styles/Experience/Experinece";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";

function CheckoutExperience({
    className = "",
    ...props
}: ComponentProps<typeof ExperienceContainer>) {
    return (
        <ExperienceContainer
            className={cn("xl:flex-row-reverse mb-5 pt-4", className)}
            {...props}
        />
    );
}

function CheckoutSidebar({
    className = "",
    ...props
}: ComponentProps<typeof SideBar>) {
    return <SideBar className={cn("md:mt-0", className)} {...props} />;
}

function CheckoutSidebarPanel({
    className = "",
    ...props
}: ComponentProps<typeof SearchPanelContainer>) {
    return (
        <SearchPanelContainer
            className={cn(
                "xl:flex-col border-t gap-4 bg-transparent xl:gap-5 lg:flex-col",
                className,
            )}
            {...props}
        />
    );
}

function CheckoutTotalWrapper({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return <div className={cn("flex flex-col", className)} {...props} />;
}

function CheckoutTotalLabelContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn("flex w-fit items-center overflow-hidden", className)}
            {...props}
        />
    );
}

function CheckoutTotalLabel({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p
            className={cn(
                "w-fit font-googleSans text-2xl text-[#EBEBEA]",
                className,
            )}
            {...props}
        />
    );
}

function CheckoutTotalValueContainer({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "flex w-fit items-center justify-center overflow-hidden text-nowrap",
                className,
            )}
            {...props}
        />
    );
}

function CheckoutTotalValue({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p
            className={cn("w-fit text-base text-[#D5D5D5]", className)}
            {...props}
        />
    );
}

function CheckoutBookingButton({
    className = "",
    ...props
}: ComponentProps<typeof ArrowButton>) {
    return <ArrowButton className={cn("w-full", className)} {...props} />;
}


function CheckoutImageViewport({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return <div className={cn("w-full", className)} {...props} />;
}


export {
    CheckoutBookingButton,
    CheckoutExperience,
    CheckoutImageViewport,
    CheckoutSidebar,
    CheckoutSidebarPanel,
    CheckoutTotalLabel,
    CheckoutTotalLabelContainer,
    CheckoutTotalValue,
    CheckoutTotalValueContainer,
    CheckoutTotalWrapper,
};
