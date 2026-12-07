import qs from "qs";
import { FieldValues } from "react-hook-form";
import z from "zod";

type NextSearchParams = Record<
  string,
  string | string[] | undefined
>

function searchParamsToValues<
    TSchema extends z.ZodType<any, any, any>,
     TValues extends FieldValues = z.output<TSchema> & FieldValues
>(
    searchParams: URLSearchParams | NextSearchParams,
    schema: TSchema
): TValues {
    const parsed = qs.parse( searchParams instanceof URLSearchParams
      ? searchParams.toString()
      : new URLSearchParams(
          Object.entries(searchParams).flatMap(([key, value]) =>
            value === undefined
              ? []
              : Array.isArray(value)
                ? value.map((item) => [key, item] as [string, string])
                : [[key, value] as [string, string]],
          ),
        ).toString(), { ignoreQueryPrefix: true });
    const result = schema.safeParse(parsed);
    if (result.success) {
        return result.data as TValues;
    }

    const defaults = schema.safeParse({});
    if (defaults.success) {
        return defaults.data as TValues;
    }

    return {} as TValues;
}
export default searchParamsToValues 