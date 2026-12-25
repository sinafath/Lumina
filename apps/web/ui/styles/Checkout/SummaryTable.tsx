import { cn } from "@/ui/lib/utils";
import type { ComponentProps } from "react";

function Table({
    className = "",
    ...props
}: ComponentProps<"table">) {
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
}: ComponentProps<"tbody">) {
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
}: ComponentProps<"tr">) {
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
}: ComponentProps<"td">) {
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
}: ComponentProps<"td">) {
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
}: ComponentProps<"p">) {
    return (
        <p className={cn("w-fit text-gray-200", className)} {...props}>
            {props.children}
        </p>
    );
}

function Value({
    className = "",
    ...props
}: ComponentProps<"p">) {
    return (
        <p className={cn("text-gray-300", className)} {...props}>
            {props.children}
        </p>
    );
}

export { Body, Cell, Label, LabelCell, Row, Table, Value };
