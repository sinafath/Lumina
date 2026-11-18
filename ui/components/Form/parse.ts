import qs from "qs";
import { DefaultValues, FieldValues } from "react-hook-form";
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
) {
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
        return result.data as DefaultValues<TValues>;
    }

    return {} as DefaultValues<TValues>;
}
export default searchParamsToValues 