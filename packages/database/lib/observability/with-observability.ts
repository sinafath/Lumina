import {
  SpanStatusCode,
  trace,
  type Attributes,
} from "@opentelemetry/api";

import logger from "../logger";
import { recordEvent } from "./events";

type LogContext = {
  module: string;
  operation: string;
  layer: "action" | "service" | "repository";
};

type WithObservabilityOptions = {
  logSuccess?: boolean;
  logErrors?: boolean;
  slowThreshold?: number;

  shouldLogError?: (error: unknown) => boolean;

  attributes?: Attributes;
};

const tracer = trace.getTracer("lumina");

export function withObservability<
  TArgs extends unknown[],
  TResult
>(
  context: LogContext,
  fn: (...args: TArgs) => Promise<TResult>,
  options: WithObservabilityOptions = {},
): (...args: TArgs) => Promise<TResult> {
  const {
    logSuccess = false,
    logErrors = true,
    slowThreshold = 1000,
    shouldLogError = () => true,
    attributes = {},
  } = options;

  const log = logger.child(context);

  return (...args: TArgs): Promise<TResult> => {
    return tracer.startActiveSpan(
      `${context.layer}.${context.module}.${context.operation}`,
      {
        attributes: {
          "code.module": context.module,
          "code.operation": context.operation,
          "code.layer": context.layer,
          ...attributes,
        },
      },
      async (span) => {
        const start = performance.now();

        try {
          const result = await fn(...args);

          const duration = Math.round(
            performance.now() - start,
          );

          span.setAttribute("operation.duration_ms", duration);

          if (logSuccess) {
            log.info(
              { duration },
              "Operation completed",
            );
          } else if (duration >= slowThreshold) {
            log.warn(
              { duration, slow: true },
              "Slow operation",
            );
          }

          await recordEvent({
            level: "info",
            message: "Operation completed",
            module: context.module,
            operation: context.operation,
            duration,
          });

          return result;
        } catch (error) {
          const duration = Math.round(
            performance.now() - start,
          );

          span.setAttribute("operation.duration_ms", duration);

          span.recordException(
            error instanceof Error
              ? error
              : new Error(String(error)),
          );

          span.setStatus({
            code: SpanStatusCode.ERROR,
          });

          if (logErrors && shouldLogError(error)) {
            log.error(
              {
                err: error,
                duration,
              },
              "Operation failed",
            );
          }

          await recordEvent({
            level: "error",
            message:
              error instanceof Error
                ? error.message
                : String(error),
            module: context.module,
            operation: context.operation,
            duration,
          });

          throw error;
        } finally {
          span.end();
        }
      },
    );
  };
}
