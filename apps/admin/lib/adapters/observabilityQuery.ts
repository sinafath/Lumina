export type ObservabilitySearchParams = Record<
  string,
  string | string[] | undefined
>;

function firstValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

function positivePage(value: string | undefined) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }
  return Math.floor(parsed);
}

function parseObservabilityQuery(searchParams: ObservabilitySearchParams) {
  return {
    level: firstValue(searchParams.level)?.trim() || undefined,
    module: firstValue(searchParams.module)?.trim() || undefined,
    search: firstValue(searchParams.search)?.trim() || undefined,
    traceId: firstValue(searchParams.traceId)?.trim() || undefined,
    page: positivePage(firstValue(searchParams.page)),
  };
}

export default parseObservabilityQuery;
export { parseObservabilityQuery };
