import "server-only";

import { z } from "zod";
import { Currency, Language } from "@/database/generated/prisma/client";
import {
  getExperiencePageDataBySlug as getExperiencePageDataBySlugRepository,
  getLatestExperiences as getLatestExperiencesRepository,
  listExperienceSlugs as listExperienceSlugsRepository,
  getSimilarExperiencesByCategory as getSimilarExperiencesByCategoryRepository,
  listExperiencesFilter as listExperiencesFilterRepository,
} from "@/database/repositories";
import { enforceIpRateLimit,RATE_LIMIT_POLICIES } from "@/database/lib/rate-limit";
import {
  experiencePageTransformation,
  experienceSlugsTransformation,
  latestExperiencesTransformation,
  similarExperiencesTransformation,
} from "@/database/lib/data-transformation/experience";
import experienceTransformation from "@/ui/lib/data-transformation/experience";
import { getExperienceCardData } from "@/database/repositories/experience/experience-by-slug";
import { listExperiencesFilterSchema } from "@/database/schema/experienceFilter";


export async function getExperienceCardDataById(
  experienceId: number,
  currency: Currency = Currency.USD,
  locale: Language
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.ExperienceCardById);
  return await experienceTransformation(await getExperienceCardData(
    { id: experienceId }, locale, currency,
  ));
}


export type ListExperiencesFilterArgs = z.input<
  typeof listExperiencesFilterSchema
>;



export async function listExperiencesFilter(
  args: ListExperiencesFilterArgs,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.listExperiencesFilter);
  const validated = listExperiencesFilterSchema.parse(args);
  return listExperiencesFilterRepository(validated);
}

export async function getExperiencePageDataBySlug(
  slug: string,
  language: Language,
) {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.experiencePageBySlug);
  const experience = await getExperiencePageDataBySlugRepository(slug, language);
  return experiencePageTransformation(experience);
}

export async function getLatestExperiences(language: Language, take: number = 4) {
  if (!Number.isInteger(take) || take < 1 || take > 100) {
    throw new Error("Invalid take value");
  }
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.latestExperiences);
  const experiences = await getLatestExperiencesRepository(language, take);
  return latestExperiencesTransformation(experiences);
}

export async function listExperienceSlugs() {
  await enforceIpRateLimit(RATE_LIMIT_POLICIES.experienceSlugs);
  const experiences = await listExperienceSlugsRepository();
  return experienceSlugsTransformation(experiences);
}

export async function getSimilarExperiencesByCategory(
  slug: string,
  language: Language,
  take: number = 2,
) {

  await enforceIpRateLimit(RATE_LIMIT_POLICIES.similarExperiencesByCategory);
  const experiences = await getSimilarExperiencesByCategoryRepository(
    slug,
    language,
    take,
  );
  return similarExperiencesTransformation(experiences);
}

export default listExperiencesFilter;