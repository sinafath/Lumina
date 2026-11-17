import { Language } from "@/database/generated/prisma/enums";
import { getCityByExperienceId, getExperienceTranslationByExperienceId, getPriceByExperienceId, getReviewByExperienceId } from "@/database/repositories";

type ExperienceTranslation = NonNullable<
  Awaited<ReturnType<typeof getExperienceTranslationByExperienceId>>
>;

type PricePromise = ReturnType<typeof getPriceByExperienceId>;
type CityPromise = ReturnType<typeof getCityByExperienceId>;
type ReviewPromise = ReturnType<typeof getReviewByExperienceId>;
type TranslationProps = {
  translationPromise: Promise<ExperienceTranslation | null>;
};

type PriceProps = {
  pricePromise: PricePromise;
  language: Language;
};
type RatingProps = {
  ratingPromise: ReviewPromise;
};
type DescriptionProps = {
  cityPromise: CityPromise;
  createdAt: Date;
  language: Language;
};
export type {DescriptionProps,RatingProps,PriceProps,TranslationProps}