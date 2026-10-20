import { cn } from "@/ui/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

function Table({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"table">) {
    return (
        <table
            className={cn("flex flex-col items-start gap-2", className)}
            {...props}
        />
    );
}

function Body({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"tbody">) {
    return (
        <tbody
            className={cn("flex w-full flex-col items-start gap-2", className)}
            {...props}
        />
    );
}

function Row({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"tr">) {
    return (
        <tr
            className={cn("flex w-full items-start pb-2", className)}
            {...props}
        />
    );
}

function Cell({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"td">) {
    return (
        <td
            className={cn("flex w-full overflow-hidden", className)}
            {...props}
        />
    );
}

function LabelCell({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"td">) {
    return (
        <Cell
            className={cn("lg:w-[200px] lg:shrink-0", className)}
            {...props}
        />
    );
}

function Label({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p className={cn("w-fit text-gray-200", className)} {...props}>
            {props.children}
        </p>
    );
}

function Value({
    className = "",
    ...props
}: ComponentPropsWithoutRef<"p">) {
    return (
        <p className={cn("text-gray-300", className)} {...props}>
            {props.children}
        </p>
    );
}

export { Body, Cell, Label, LabelCell, Row, Table, Value };
