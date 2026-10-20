
import { SideBar } from "@/ui/components/Layout";
import SearchPanelContainer from "@/ui/features/SearchForm/SearchPanelContainer";
import { cn } from "@/ui/lib/utils";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";
import ArrowButton from "@/ui/components/Buttons";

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
function CheckoutBookingButton({
    className = "",
    ...props
}: ComponentProps<typeof ArrowButton>) {
    return <ArrowButton className={cn("w-full", className)} {...props} />;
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
                "w-fit font-googleSans text-2xl text-gray-200",
                className,
            )}
            {...props}
        >{props.children}</p>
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
            className={cn("w-fit text-base text-gray-300", className)}
            {...props}
        >{props.children}</p>
    );
}
export {
     CheckoutSidebar,
    CheckoutSidebarPanel,
    CheckoutTotalLabel,
    CheckoutTotalLabelContainer,
    CheckoutTotalValue,
    CheckoutTotalValueContainer,
    CheckoutTotalWrapper,
    CheckoutBookingButton
}