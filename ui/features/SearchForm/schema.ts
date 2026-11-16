
import z from "zod";
import {
    CalendarDate,
    toCalendar,
    GregorianCalendar, parseDate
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

const whereFromUrl = (value: unknown): string[] | undefined => {
  if (value == null) return undefined;
  if (Array.isArray(value)) {
    return value.filter(Boolean).map(String);
  }
  if (typeof value === "string") {
    return value ? [value] : undefined;
  }
  return undefined;
};

const whereSchema = z.array(z.string()).optional();

const guestsSchema = z
    .object({
        adults: z.coerce.number().int().min(0).max(9).default(0),
        children: z.coerce.number().int().min(0).max(9).default(0),
    }).optional();

 const searchSchema = z.preprocess(
  (raw) => {
    const data =
      raw !== null && typeof raw === "object"
        ? (raw as Record<string, unknown>)
        : {};
    const guests =
      data.guests !== null && typeof data.guests === "object"
        ? (data.guests as Record<string, unknown>)
        : {};
    return {
      where: whereFromUrl(data.where),
      guests: {
        adults: data.a ?? guests.adults ?? 0,
        children: data.c ?? guests.children ?? 0,
      },
      dateRange:
        typeof data.from === "string" && typeof data.to === "string"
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
 const searchOutputSchema = z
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
            result.where = data.where;
        }

        if (data.guests?.adults) result.a = data.guests.adults;
        if (data.guests?.children) result.c = data.guests.children;

        if (data.dateRange) {
            result.from = data.dateRange.start;
            result.to = data.dateRange.end;
        }

        return result;
    });

    export {searchOutputSchema,searchSchema}