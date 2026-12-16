import "server-only";
import prisma from "../../prisma/prisma";
import {
  REPOSITORY_CACHE_TAGS,
  revalidateRepositoryCache,
} from "../../lib/cache/cache-tags";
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
  const timeline = await prisma.experienceTimeline.create({ data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return timeline;
}

export async function updateExperienceTimeline(id: number, data: Prisma.ExperienceTimelineUpdateArgs["data"]) {
  const timeline = await prisma.experienceTimeline.update({ where: { id }, data });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return timeline;
}

export async function deleteExperienceTimeline(id: number) {
  const timeline = await prisma.experienceTimeline.delete({ where: { id } });
  revalidateRepositoryCache(REPOSITORY_CACHE_TAGS.experiences);
  return timeline;
}
