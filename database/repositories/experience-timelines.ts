import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listExperienceTimelines(args: Prisma.ExperienceTimelineFindManyArgs = {}) {
  return prisma.experienceTimeline.findMany(args);
}

export async function getExperienceTimelineById(id: number) {
  return prisma.experienceTimeline.findUnique({ where: { id } });
}

export async function createExperienceTimeline(data: Prisma.ExperienceTimelineCreateArgs["data"]) {
  return prisma.experienceTimeline.create({ data });
}

export async function updateExperienceTimeline(id: number, data: Prisma.ExperienceTimelineUpdateArgs["data"]) {
  return prisma.experienceTimeline.update({ where: { id }, data });
}

export async function deleteExperienceTimeline(id: number) {
  return prisma.experienceTimeline.delete({ where: { id } });
}
