import { z } from "zod";

const optionalFilter = z.preprocess(
  (value) => {
    if (Array.isArray(value)) return value[0];
    return value === "none" ? undefined : value;
  },
  z.string().trim().max(200).optional(),
);

const destinationsSchema = z.object({
  where: optionalFilter,
  region: optionalFilter,
  page: z.coerce.number().int().positive().max(1000).optional(),
});

const destinationsOutputSchema = z.object({
  where: optionalFilter,
  region: optionalFilter,
});

export { destinationsOutputSchema };
export default destinationsSchema;
