import type { Prisma } from "@/database/generated/prisma/client";

export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";

export type ObservabilityEventInput = {
  level: LogLevel;
  message: string;
  module?: string;
  operation?: string;
  userId?: string;
  route?: string;
  duration?: number;
  traceId?: string;
  metadata?: Prisma.InputJsonValue;
};