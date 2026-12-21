import z from "zod";


export function getFieldErrors<T>(
  error: z.ZodError<T>,
): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field !== "string") continue;

    (fieldErrors[field] ??= []).push(issue.message);
  }
  return fieldErrors;
}

function schemaError<TOutput extends z.ZodType>(
    error: z.ZodError<z.output<TOutput>>,
    defaultError: string,
) {
  const errors = z.treeifyError(error);
   return {
      success: false,
      error: error.issues[0]?.message ?? defaultError,
      fieldErrors: getFieldErrors(error),
    }
}
export default schemaError