import "server-only";

import {
  SpanStatusCode,
  trace,
  type Attributes,
} from "@opentelemetry/api";

const tracer = trace.getTracer("lumina");

export function withTrace<TArgs extends unknown[], TResult>(
  name: string,
  fn: (...args: TArgs) => Promise<TResult>,
  attributes?: Attributes,
): (...args: TArgs) => Promise<TResult> {
  return (...args: TArgs) =>
    tracer.startActiveSpan(name, { attributes }, async (span) => {
      try {
        return await fn(...args);
      } catch (error) {
        span.recordException(
          error instanceof Error ? error : new Error(String(error)),
        );
        span.setStatus({
          code: SpanStatusCode.ERROR,
        });
        throw error;
      } finally {
        span.end();
      }
    });
}