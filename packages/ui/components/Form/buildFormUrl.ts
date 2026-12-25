import qs from "qs";

function buildFormUrl(
    pathname: string,
    values: unknown,
    resetPaginationKeys: readonly string[] = []
) {
    const queryString = qs.stringify(values, {
        skipNulls: true,
        arrayFormat: "repeat",
        filter: (key, value) => {
            if (resetPaginationKeys.includes(key)) return undefined;
            if (value === "" || (typeof value === "string" && !value.trim())) {
                return undefined;
            }
            return value;
        },
    });

    return {
        queryString,
        url: queryString ? `${pathname}?${queryString}` : pathname,
    };
}

export { buildFormUrl };
export default buildFormUrl;
