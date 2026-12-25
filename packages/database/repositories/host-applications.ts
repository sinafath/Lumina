import "server-only";
import { withObservability } from "../lib/observability/with-observability";
import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

async function listHostApplicationsImpl (
  args: Prisma.HostApplicationFindManyArgs = {},
) {
  return prisma.hostApplication.findMany(args);
}

async function getHostApplicationByIdImpl (id: number) {
  return prisma.hostApplication.findUnique({ where: { id } });
}

async function createHostApplicationImpl (
  data: Prisma.HostApplicationCreateArgs["data"],
) {
  return prisma.hostApplication.create({ data });
}

async function updateHostApplicationImpl (
  id: number,
  data: Prisma.HostApplicationUpdateArgs["data"],
) {
  return prisma.hostApplication.update({ where: { id }, data });
}

async function deleteHostApplicationImpl (id: number) {
  return prisma.hostApplication.delete({ where: { id } });
}

export const listHostApplications = withObservability(
  { module: "host-applications", operation: "listHostApplications", layer: "repository" },
  listHostApplicationsImpl,
);

export const getHostApplicationById = withObservability(
  { module: "host-applications", operation: "getHostApplicationById", layer: "repository" },
  getHostApplicationByIdImpl,
);

export const createHostApplication = withObservability(
  { module: "host-applications", operation: "createHostApplication", layer: "repository" },
  createHostApplicationImpl,
);

export const updateHostApplication = withObservability(
  { module: "host-applications", operation: "updateHostApplication", layer: "repository" },
  updateHostApplicationImpl,
);

export const deleteHostApplication = withObservability(
  { module: "host-applications", operation: "deleteHostApplication", layer: "repository" },
  deleteHostApplicationImpl,
);

