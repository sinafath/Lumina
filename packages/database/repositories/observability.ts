import "server-only";
import { withObservability } from "../lib/observability/with-observability";

import prisma from "@/database/prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

export const OBSERVABILITY_LEVELS = [
  "debug",
  "info",
  "warn",
  "error",
  "fatal",
] as const;

export const ERROR_LEVELS = ["error", "fatal"];

export type ObservabilityEventRecord = {
  id: string;
  level: string;
  message: string;
  module: string | null;
  operation: string | null;
  userId: string | null;
  route: string | null;
  duration: number | null;
  traceId: string | null;
  metadata: Prisma.JsonValue | null;
  createdAt: Date;
};

export type ObservabilityEventFilters = {
  levels?: readonly string[];
  module?: string;
  search?: string;
  hasRoute?: boolean;
  traceId?: string;
  page?: number;
  pageSize?: number;
};

function normalizePagination(page?: number, pageSize = DEFAULT_PAGE_SIZE) {
  const safePage =
    page !== undefined && Number.isFinite(page) && page > 0
      ? Math.floor(page)
      : 1;
  const safePageSize = Math.min(
    Math.max(Math.floor(pageSize), 1),
    MAX_PAGE_SIZE,
  );

  return {
    page: safePage,
    pageSize: safePageSize,
    skip: (safePage - 1) * safePageSize,
  };
}

function buildEventWhere(
  filters: ObservabilityEventFilters,
): Prisma.ObservabilityEventWhereInput {
  const where: Prisma.ObservabilityEventWhereInput = {};

  if (filters.levels?.length) {
    where.level = { in: [...filters.levels] };
  }

  if (filters.module?.trim()) {
    where.module = {
      contains: filters.module.trim(),
      mode: "insensitive",
    };
  }

  if (filters.hasRoute) {
    where.route = { not: null };
  }

  if (filters.traceId) {
    where.traceId = filters.traceId;
  }

  if (filters.search?.trim()) {
    const search = filters.search.trim();
    where.OR = [
      { message: { contains: search, mode: "insensitive" } },
      { route: { contains: search, mode: "insensitive" } },
      { module: { contains: search, mode: "insensitive" } },
      { operation: { contains: search, mode: "insensitive" } },
      { traceId: { contains: search, mode: "insensitive" } },
    ];
  }

  return where;
}

async function listObservabilityEventsImpl (
  filters: ObservabilityEventFilters = {},
) {
  const { page, pageSize, skip } = normalizePagination(
    filters.page,
    filters.pageSize,
  );
  const where = buildEventWhere(filters);

  const [events, total] = await Promise.all([
    prisma.observabilityEvent.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: pageSize,
    }),
    prisma.observabilityEvent.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return {
    events: events as ObservabilityEventRecord[],
    total,
    page,
    pageSize,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}

async function getObservabilityOverviewImpl () {
  const [
    totalEvents,
    errorEvents,
    requestEvents,
    pageViewEvents,
    traceGroups,
    levelGroups,
    recentEvents,
    routeGroups,
  ] = await Promise.all([
    prisma.observabilityEvent.count(),
    prisma.observabilityEvent.count({
      where: { level: { in: ERROR_LEVELS } },
    }),
    prisma.observabilityEvent.count({
      where: { route: { not: null } },
    }),
    prisma.observabilityEvent.count({
      where: { operation: "page_view" },
    }),
    prisma.observabilityEvent.findMany({
      where: { traceId: { not: null } },
      distinct: ["traceId"],
      select: { traceId: true },
    }),
    prisma.observabilityEvent.groupBy({
      by: ["level"],
      _count: { _all: true },
    }),
    prisma.observabilityEvent.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.observabilityEvent.groupBy({
      by: ["route"],
      where: { route: { not: null } },
      _count: { _all: true },
    }),
  ]);

  return {
    totalEvents,
    errorEvents,
    requestEvents,
    pageViewEvents,
    traceCount: traceGroups.length,
    levelGroups: levelGroups
      .map((group) => ({
        level: group.level,
        count: group._count._all,
      }))
      .sort((a, b) => b.count - a.count),
    topRoutes: routeGroups
      .map((group) => ({
        route: group.route ?? "",
        count: group._count._all,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5),
    recentEvents: recentEvents as ObservabilityEventRecord[],
  };
}

async function getPageViewStatsImpl () {
  const groups = await prisma.observabilityEvent.groupBy({
    by: ["route"],
    where: {
      operation: "page_view",
      route: { not: null },
    },
    _count: { _all: true },
    _max: { createdAt: true },
  });

  const routes = groups
    .map((group) => ({
      route: group.route ?? "",
      views: group._count._all,
      lastSeen: group._max.createdAt,
    }))
    .sort((a, b) => b.views - a.views);

  return {
    routes,
    totalViews: routes.reduce((sum, item) => sum + item.views, 0),
    totalRoutes: routes.length,
  };
}

async function listPageViewsImpl (limit = 20) {
  const events = await prisma.observabilityEvent.findMany({
    where: { operation: "page_view" },
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  return events as ObservabilityEventRecord[];
}

async function listTracesImpl (limit = 50) {
  const groups = await prisma.observabilityEvent.groupBy({
    by: ["traceId"],
    where: { traceId: { not: null } },
    _count: { _all: true },
    _min: { createdAt: true },
    _max: { createdAt: true },
    _sum: { duration: true },
  });

  return groups
    .map((group) => ({
      traceId: group.traceId ?? "",
      events: group._count._all,
      firstSeen: group._min.createdAt,
      lastSeen: group._max.createdAt,
      totalDuration: group._sum.duration ?? 0,
    }))
    .sort(
      (a, b) =>
        (b.lastSeen?.getTime() ?? 0) - (a.lastSeen?.getTime() ?? 0),
    )
    .slice(0, limit);
}

async function listTraceEventsImpl (traceId: string) {
  const events = await prisma.observabilityEvent.findMany({
    where: { traceId },
    orderBy: { createdAt: "asc" },
  });

  return events as ObservabilityEventRecord[];
}

export const listObservabilityEvents = withObservability(
  { module: "observability", operation: "listObservabilityEvents", layer: "repository" },
  listObservabilityEventsImpl,
);

export const getObservabilityOverview = withObservability(
  { module: "observability", operation: "getObservabilityOverview", layer: "repository" },
  getObservabilityOverviewImpl,
);

export const getPageViewStats = withObservability(
  { module: "observability", operation: "getPageViewStats", layer: "repository" },
  getPageViewStatsImpl,
);

export const listPageViews = withObservability(
  { module: "observability", operation: "listPageViews", layer: "repository" },
  listPageViewsImpl,
);

export const listTraces = withObservability(
  { module: "observability", operation: "listTraces", layer: "repository" },
  listTracesImpl,
);

export const listTraceEvents = withObservability(
  { module: "observability", operation: "listTraceEvents", layer: "repository" },
  listTraceEventsImpl,
);

