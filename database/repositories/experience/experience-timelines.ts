import prisma from "../../prisma/prisma";
import type { Language, Prisma } from "@/database/generated/prisma/client";

type ListExperienceTimelinesArgs = Omit<Prisma.ExperienceTimelineFindManyArgs, "where"> & {
  language?: Language;
  where?: Prisma.ExperienceTimelineWhereInput;
};

export async function listExperienceTimelines({ language, where, ...args }: ListExperienceTimelinesArgs = {}) {
  return prisma.experienceTimeline.findMany({
    ...args,
    where: language
      ? { AND: [where ?? {}, { translations: { some: { language } } }] }
      : where,
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
}

export async function getExperienceTimelineById(id: number, language?: Language) {
  return prisma.experienceTimeline.findUnique({
    where: {
      id,
      ...(language ? { translations: { some: { language } } } : {}),
    },
    include: {
      translations: language ? { where: { language } } : true,
    },
  });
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
