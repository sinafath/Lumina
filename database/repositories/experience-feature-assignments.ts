import prisma from "../prisma/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listExperienceFeatureAssignments(args: Prisma.ExperienceFeatureAssignmentFindManyArgs = {}) {
  return prisma.experienceFeatureAssignment.findMany(args);
}

export async function getExperienceFeatureAssignmentById(id: number) {
  return prisma.experienceFeatureAssignment.findUnique({ where: { id } });
}

export async function createExperienceFeatureAssignment(data: Prisma.ExperienceFeatureAssignmentCreateArgs["data"]) {
  return prisma.experienceFeatureAssignment.create({ data });
}

export async function updateExperienceFeatureAssignment(id: number, data: Prisma.ExperienceFeatureAssignmentUpdateArgs["data"]) {
  return prisma.experienceFeatureAssignment.update({ where: { id }, data });
}

export async function deleteExperienceFeatureAssignment(id: number) {
  return prisma.experienceFeatureAssignment.delete({ where: { id } });
}
