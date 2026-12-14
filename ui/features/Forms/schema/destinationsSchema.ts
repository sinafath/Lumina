import { z } from "zod";

const optionalFilter = z.preprocess(
  (value) => {
    if (Array.isArray(value)) return value[0];
    return value === "none" ? undefined : value;
  },
  z.string().trim().min(1,{error:""}).optional(),
);

const destinationsSchema = z.object({
  where: optionalFilter,
  region: optionalFilter,
  page: z.coerce.number().int().positive().optional(),
});

const destinationsOutputSchema = z.object({
  where: optionalFilter,
  region: optionalFilter,
});

export { destinationsOutputSchema };
export default destinationsSchema;
