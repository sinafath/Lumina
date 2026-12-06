
import { Aside } from "@/ui/components/Layout";
import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";
import  { Button } from "@/ui/components/Buttons";
import SearchFiltersForm from "@/ui/features/Forms/FormComponents/SearchFiltersForm";

function CheckoutSidebar({
    className = "",
    ...props
}: ComponentProps<typeof Aside>) {
    return <Aside className={cn("md:mt-0  xl:col-span-1", className)} {...props} />;
}

function CheckoutSidebarPanel({
    className = "",
    ...props
}: ComponentProps<typeof SearchFiltersForm>) {
    return (
        <SearchFiltersForm
            className={cn(
                "xl:flex-col border-t gap-4  xl:col-span-2 bg-transparent xl:gap-5 lg:flex-col",
                className,
            )}
            {...props}
        />
    );
}
function CheckoutBookingButton({
    className = "",
    ...props
}: ComponentProps<typeof Button>) {
    return <Button hasArrowIcon fullWidth {...props} />;
}


function CheckoutTotalWrapper({
    className = "",
    ...props
}: ComponentProps<"div">) {
    return <div className={cn("flex flex-col", className)} {...props} />;
}



function CheckoutTotalLabelContainer({
    className = "",
    ...props
}: ComponentProps<"div">) {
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
}: ComponentProps<"p">) {
    return (
        <p
            className={cn(
                "w-fit  text-2xl text-gray-200",
                className,
            )}
            {...props}
        >{props.children}</p>
    );
}

function CheckoutTotalValueContainer({
    className = "",
    ...props
}: ComponentProps<"div">) {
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
}: ComponentProps<"p">) {
    return (
        <p
            className={cn("w-fit text-gray-300", className)}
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