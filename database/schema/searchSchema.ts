
import z from "zod";
import {
  CalendarDate, parseDate
} from "@internationalized/date";
import { toGregorian, toPersian } from "@/ui/lib/localization/toCalendar";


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

const whereSchema = z.array(z.string().max(200)).max(10).optional();
const withoutFilter = (value: unknown) =>
  value === "none" || (typeof value === "string" && !value.trim())
    ? undefined
    : value;

const guestsSchema = z
  .object({
    adults: z.coerce.number().int().min(0).max(9).default(0),
    children: z.coerce.number().int().min(0).max(9).default(0),
  }).default({ adults: 0, children: 0 });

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
      experience: data.experience,
      category: data.category,
      price: data.price,
      page: data.page,
      dateRange:
        typeof data.from === "string" && typeof data.to === "string"
          ? { start: data.from, end: data.to }
          : data.dateRange ?? undefined,
    };
  },
  z.looseObject({
    where: whereSchema,
    guests: guestsSchema,
    experience: z.string().max(200).optional(),
    category: z.preprocess(withoutFilter, z.string().trim().min(1).max(200).optional()),
    price: z.preprocess(
      withoutFilter,
      z.enum(["0-50", "50-100", "100-150", "more-than-150"]).optional(),
    ),
    dateRange: z
      .object({
        start: dateFromUrlOrForm.optional(),
        end: dateFromUrlOrForm.optional(),
      })
      .refine(
        ({ start, end }) =>
          start === undefined || end === undefined || start.compare(end) <= 0,
        {
          path: ["end"],
          message: "End date must be on or after start date",
        },
      )
      .default({}),
            page: z.coerce.number().int().min(1).max(1000).optional()

  })
);
const experienceSchema = (messages: {
  dateRangeRequired: string;
  guestsRequired: string;
}) =>
  searchSchema.superRefine(({ dateRange, guests }, ctx) => {
    if (!dateRange.start || !dateRange.end) {
      ctx.addIssue({
        code: "custom",
        path: ["dateRange"],
        message: messages.dateRangeRequired,
      });
    }

    if (guests.adults + guests.children < 1) {
      ctx.addIssue({
        code: "custom",
        path: ["guests"],
        message: messages.guestsRequired,
      });
    }
  });
const searchOutputSchema = z
  .looseObject({
    where: whereSchema,
    guests: guestsSchema,
    experience: z.string().max(200).optional(),
    category: z.preprocess(withoutFilter, z.string().trim().min(1).max(200).optional()),
    price: z.preprocess(
      withoutFilter,
      z.enum(["0-50", "50-100", "100-150", "more-than-150"]).optional(),
    ),
    dateRange: z
      .object({
        start: z.instanceof(CalendarDate).transform((date) =>
          toPersian(date).toString()
        ),
        end: z.instanceof(CalendarDate).transform((date) =>
          toGregorian(date).toString()
        ),
      })
      .partial()
      .nullish(),
  })
  .transform((data) => {
    const result: Record<string, unknown> = {};

    if (data.where?.length) {
      result.where = data.where;
    }

    if (data.experience !== undefined) result.experience = data.experience;
    if (data.category !== undefined) result.category = data.category;
    if (data.price !== undefined) result.price = data.price;
    if (data.guests?.adults) result.a = data.guests.adults;
    if (data.guests?.children) result.c = data.guests.children;

    if (data.dateRange?.start) result.from = data.dateRange.start;
    if (data.dateRange?.end) result.to = data.dateRange.end;

    return result;
  });

export { experienceSchema, searchOutputSchema, searchSchema }