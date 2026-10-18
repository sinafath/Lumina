import prisma from "../lib/prisma";
import type { Prisma } from "@/database/generated/prisma/client";

export async function listExperiences({
  take,
  skip,
  where,
  orderBy,
}: Pick<Prisma.ExperienceFindManyArgs, "take" | "skip" | "where" | "orderBy"> = {}) {
  return prisma.experience.findMany({
    take,
    skip,
    where,
    orderBy,
    include: {
      translations: true,
      features: { include: { translations: true }, orderBy: { position: "asc" } },
      timeline: { include: { translations: true }, orderBy: { position: "asc" } },
      images: true,
      price: true,
      location: true,
      owner: true,
    },
  });
}

export async function getExperienceById(id: number) {
  return prisma.experience.findUnique({
    where: { id },
    include: {
      translations: true,
      features: { include: { translations: true }, orderBy: { position: "asc" } },
      timeline: { include: { translations: true }, orderBy: { position: "asc" } },
      images: true,
      price: true,
      location: true,
      owner: true,
      reviews: true,
    },
  });
}

export async function createExperience(data: Prisma.ExperienceCreateArgs["data"]) {
  return prisma.experience.create({
    data,
    include: {
      translations: true,
      features: { include: { translations: true }, orderBy: { position: "asc" } },
      timeline: { include: { translations: true }, orderBy: { position: "asc" } },
    },
  });
}

export async function updateExperience(id: number, data: Prisma.ExperienceUpdateArgs["data"]) {
  return prisma.experience.update({
    where: { id },
    data,
    include: {
      translations: true,
      features: { include: { translations: true }, orderBy: { position: "asc" } },
      timeline: { include: { translations: true }, orderBy: { position: "asc" } },
    },
  });
}

export async function deleteExperience(id: number) {
  return prisma.experience.delete({ where: { id } });
}
