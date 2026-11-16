"use client";

import { ComponentProps, HTMLAttributes } from "react";
import { cn } from "cn";
import { useOptionalToggle } from "./ToggleContext";
import { FormUrl as FormUrlBase } from "@/ui/components/Form/FormUrl";
import z from "zod";
import { 
  CalendarDate, 
  toCalendar, 
  GregorianCalendar ,parseDate
} from "@internationalized/date";

const gregorian = new GregorianCalendar();


const dateFromUrlOrForm = z.union([
    z.instanceof(CalendarDate),
    z.string().transform((value, ctx) => {
        try {
            return parseDate(value);
        } catch {
            ctx.addIssue({
                code: "custom",
                message: "Invalid date",
            });
            return z.NEVER;
        }
    }),
]);

const whereSchema = z.array(z.object({ name: z.string() })).optional();
const guestsSchema = z
    .object({
        adults: z.coerce.number().int().min(0).max(9).default(0),
        children: z.coerce.number().int().min(0).max(9).default(0),
    })
    .default({ adults: 0, children: 0 });

export const outputSchema = z.looseObject({
  where: whereSchema,
  guests: guestsSchema,
  dateRange: z
    .object({
      start: z.instanceof(CalendarDate).transform((date) => 
        toCalendar(date, gregorian).toString()
      ),
      end: z.instanceof(CalendarDate).transform((date) => 
        toCalendar(date, gregorian).toString()
      ),
    })
    .nullish()
    .transform((range) => range ?? undefined),
});

export const schema = z.looseObject({
    where: whereSchema,
    guests: guestsSchema,
    dateRange: z
        .object({
            start: dateFromUrlOrForm,
            end: dateFromUrlOrForm,
        })
        .refine(({ start, end }) => start.compare(end) <= 0, {
            path: ["end"],
            message: "End date must be on or after start date",
        })
        .nullish(),
});



const homePageFormStyle = cn(
    "flex w-full flex-col gap-3 border-b border-gray-400 bg-gray-900 p-3",
    "md:border-e",
    "lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
);
const simpleSearchPanelStyle = "border border-t-0 md:border-t gap-0 md:flex"
type FormUrlBaseProps = Omit<
    React.ComponentProps<typeof FormUrlBase>,
    "schema"
>
function FormUrl({ className = "", ...props }: FormUrlBaseProps) {
    return (
        <FormUrlBase
            outputSchema={outputSchema}
            schema={schema}
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
type SearchPanelContainerProps = ComponentProps<typeof SearchPanelContainerHome>
function SearchPanelContainerHome({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return (
        <section
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
function SimpleSearchPanelContainer({ className, ...props }: SearchPanelContainerProps) {
    return <SearchPanelContainerHome
        className={cn(simpleSearchPanelStyle, "flex"
            , className)}
        {...props} />
}
function SearchPanelContainer({ className, ...props }: SearchPanelContainerProps) {
    const context = useOptionalToggle();
    return <SearchPanelContainerHome
        className={cn(simpleSearchPanelStyle,
            context?.isOpen ? "flex" : "hidden"
            , className)}
        {...props} />
}


export { SearchPanelContainerHome, SimpleSearchPanelContainer, homePageFormStyle, FormUrl }
export default SearchPanelContainer