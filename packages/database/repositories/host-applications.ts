import "server-only";
import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listHostApplications(
  args: Prisma.HostApplicationFindManyArgs = {},
) {
  return prisma.hostApplication.findMany(args);
}

export async function getHostApplicationById(id: number) {
  return prisma.hostApplication.findUnique({ where: { id } });
}

export async function createHostApplication(
  data: Prisma.HostApplicationCreateArgs["data"],
) {
  return prisma.hostApplication.create({ data });
}

export async function updateHostApplication(
  id: number,
  data: Prisma.HostApplicationUpdateArgs["data"],
) {
  return prisma.hostApplication.update({ where: { id }, data });
}

export async function deleteHostApplication(id: number) {
  return prisma.hostApplication.delete({ where: { id } });
}
