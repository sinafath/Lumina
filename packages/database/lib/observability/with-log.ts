
import "server-only";

import logger from "../logger";

type LogContext = {
  module: string;
  operation: string;
  layer: "action" | "service" | "repository";
};

type WithLogOptions = {
  logSuccess?: boolean;
  logErrors?: boolean;
  slowThreshold?: number;

  shouldLogError?: (error: unknown) => boolean;
};

export function withLog<
  TArgs extends unknown[],
  TResult
>(
  context: LogContext,
  fn: (...args: TArgs) => Promise<TResult>,
  options: WithLogOptions = {},
): (...args: TArgs) => Promise<TResult> {
  const {
    logSuccess = false,
    logErrors = true,
    slowThreshold = 1000,
    shouldLogError = () => true,
  } = options;

  const log = logger.child(context);

  return async (...args: TArgs): Promise<TResult> => {
    const start = performance.now();

    try {
      const result = await fn(...args);

      const duration = Math.round(
        performance.now() - start
      );

      if (logSuccess) {
        log.info(
          { duration },
          "Operation completed"
        );
      } else if (duration >= slowThreshold) {
        log.warn(
          { duration, slow: true },
          "Slow operation"
        );
      }

      return result;
    } catch (error) {
      const duration = Math.round(
        performance.now() - start
      );

      if (logErrors && shouldLogError(error)) {
        log.error(
          {
            err: error,
            duration,
          },
          "Operation failed"
        );
      }

      throw error;
    }
  };
}
