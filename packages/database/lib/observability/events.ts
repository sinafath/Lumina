
import "server-only";

import type {
  ObservabilityEventInput,
} from "./types";
import prisma from "@/database/prisma/prisma";
import { trace } from "@opentelemetry/api";

export async function recordEvent(
  event: ObservabilityEventInput
) {
  try {
    await prisma.observabilityEvent.create({
      data: {
        level: event.level,
        message: event.message,
        module: event.module,
        operation: event.operation,
        userId: event.userId,
        route: event.route,
        duration: event.duration,
        traceId:
          event.traceId ??
          trace.getActiveSpan()?.spanContext().traceId ??
          null,
        metadata: event.metadata,
      },
    });
  } catch (error) {
    // Do not recursively log failures from the
    // observability storage itself.
    console.error(
      "Observability storage failed",
      error
    );
  }
}
