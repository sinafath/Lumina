import { cn } from "@/lib/utils";
import ArrowButton from "@/ui/components/Buttons/ArrowButton";
import { DetailsRow } from "@/ui/components/Card";
import { LeftSideBar } from "@/ui/components/Layout";
import H2 from "@/ui/components/Titltes/H2";
import DetailArticle from "@/ui/features/DetailSection/DetailArticle";
import DetailSectionContainer from "@/ui/features/DetailSection/DetailSectionContainer";
import GalleryContainer from "@/ui/features/DetailSection/GalleryContainer";
import CarouselFrame from "@/ui/features/DetailSection/CarouselFrame";
import ImageFrame from "@/ui/features/DetailSection/ImageFrame";
import SearchPanelContainer from "@/ui/features/SearchForm/SearchPanelContainer";
import ExperienceContainer from "@/ui/pages/Experience/ExperienceContainer";
import { LeftSideBarMain } from "@/ui/pages/Search";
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
}: ComponentProps<typeof LeftSideBar>) {
    return <LeftSideBar className={cn("md:mt-0", className)} {...props} />;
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

function CheckoutTotalRow({
    className = "",
    ...props
}: ComponentProps<typeof DetailsRow>) {
    return <DetailsRow className={cn("", className)} {...props} />;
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

function CheckoutMain({
    className = "",
    ...props
}: ComponentProps<typeof LeftSideBarMain>) {
    return <LeftSideBarMain className={cn("", className)} {...props} />;
}

function CheckoutGallery({
    className = "",
    ...props
}: ComponentProps<typeof GalleryContainer>) {
    return (
        <GalleryContainer
            className={cn("", className)}
            {...props}
            borderBottom={false}
        />
    );
}

function CheckoutCarouselFrame({
    className = "",
    ...props
}: ComponentProps<typeof CarouselFrame>) {
    return <CarouselFrame className={cn("", className)} {...props} />;
}

function CheckoutImageViewport({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"div">) {
    return <div className={cn("w-full", className)} {...props} />;
}

function CheckoutImageFrame({
    className = "",
    ...props
}: ComponentProps<typeof ImageFrame>) {
    return <ImageFrame className={cn("", className)} {...props} />;
}

function CheckoutArticle({
    className = "",
    ...props
}: ComponentProps<typeof DetailArticle>) {
    return (
        <DetailArticle
            className={cn("", className)}
            {...props}
            gap={3}
        />
    );
}

function CheckoutHeading({
    className = "",
    ...props
}: ComponentProps<typeof H2>) {
    return <H2 className={cn("", className)} {...props} />;
}

function CheckoutSection({
    className = "",
    ...props
}: ComponentProps<typeof DetailSectionContainer>) {
    return (
        <DetailSectionContainer
            className={cn("", className)}
            {...props}
        />
    );
}

export {
    CheckoutArticle,
    CheckoutBookingButton,
    CheckoutCarouselFrame,
    CheckoutExperience,
    CheckoutGallery,
    CheckoutHeading,
    CheckoutImageFrame,
    CheckoutImageViewport,
    CheckoutMain,
    CheckoutSection,
    CheckoutSidebar,
    CheckoutSidebarPanel,
    CheckoutTotalLabel,
    CheckoutTotalLabelContainer,
    CheckoutTotalRow,
    CheckoutTotalValue,
    CheckoutTotalValueContainer,
};
