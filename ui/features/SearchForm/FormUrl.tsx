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
    }).optional();
export const outputSchema = z
  .looseObject({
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
      .nullish(),
  })
  .transform((data) => {
    const result: Record<string, unknown> = {};
    if (data.where?.length) {
      result.where = data.where.map((item: any) =>
        typeof item === "string" ? item : item.name
      );
    }
    if (data.guests) {
      if (data.guests.adults > 0) result.a = data.guests.adults;
      if (data.guests.children > 0) result.c = data.guests.children;
    }
    if (data.dateRange) {
      result.from = data.dateRange.start;
      result.to = data.dateRange.end;
    }
    return result;
  });

export const schema = z.preprocess(
  (raw) => {
    const data = raw as Record<string, any>;
    return {
      where: data.where,
      guests: {
        adults: data.a ?? data.guests?.adults ?? 0,
        children: data.c ?? data.guests?.children ?? 0,
      },
      dateRange:
        data.from && data.to
          ? { start: data.from, end: data.to }
          : data.dateRange ?? undefined,
    };
  },
  z.looseObject({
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
  })
);


const homePageFormStyle = cn(
    "flex w-full flex-col gap-3 border-b border-gray-400 bg-gray-900 p-3",
    "md:border-e",
    "lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
);
const simpleFormSearchStyle = "border border-t-0 md:border-t gap-0 md:flex"
type FormUrlBaseProps = Omit<
    React.ComponentProps<typeof FormUrlBase>,
    "schema"
>
function FormUrl({ className = "", ...props }: FormUrlBaseProps) {
    return (
        <FormUrlBase
        defaultPathname="search"
            outputSchema={outputSchema}
            schema={schema}
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
type FormSearchContainerProps = ComponentProps<typeof FormSearchContainerHome>
function FormSearchContainerHome({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
    return (
        <section
            className={cn(homePageFormStyle, className)}
            {...props}
        />
    );
}
function SimpleFormSearchContainer({ className, ...props }: FormSearchContainerProps) {
    return <FormSearchContainerHome
        className={cn(simpleFormSearchStyle, "flex"
            , className)}
        {...props} />
}
function FormSearchContainer({ className, ...props }: FormSearchContainerProps) {
    const context = useOptionalToggle();
    return <FormSearchContainerHome
        className={cn(simpleFormSearchStyle,
            context?.isOpen ? "flex" : "hidden"
            , className)}
        {...props} />
}


export { FormSearchContainerHome, SimpleFormSearchContainer, homePageFormStyle, FormUrl }
export default FormSearchContainer