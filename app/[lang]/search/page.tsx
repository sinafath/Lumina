import { CardDetails, CardImage, WrapperImage, DetailsRow, Rating as RatingComponent } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import "@/ui/components/Layout/Footer/footer.css";
import { Pagination } from "@/ui/components/Pagination";
import { getCityByExperienceId, getExperienceTranslationByExperienceId, getPriceByExperienceId, getReviewByExperienceId, listExperiencesFilter } from "@/database/repositories";
import { getLocalTimeZone } from "@internationalized/date";
import { notFound } from "next/navigation";
import { searchSchema } from "@/ui/features/SearchForm/schema";
import getCurrentLocale from "@/database/lib/action-dictionaries";
import ResultCardSkeleton, { ImageSkeleton, PriceSkeleton, TitleSkeleton, DescriptionSkeleton, RatingSkeleton } from "@/ui/pages/Experience/Skeleton";
import type {
  DescriptionProps,
  PriceProps,
  RatingProps,
  TranslationProps,
} from "./types";
import "@/ui/components/Layout/Footer/footer.css";
import { Suspense } from "react";

async function Price({ pricePromise, language }: PriceProps) {
  const price = await pricePromise;
  if (!price) return null;
  return (
    <ParagraphGray>
      {new Intl.NumberFormat(language, {
        style: "currency",
        currency: price.currency,
      }).format(price.amountCents / 100)}
    </ParagraphGray>
  );
}
async function Rating({ ratingPromise }: RatingProps) {
  const review = await ratingPromise;
  if (!review) return null;
  return <RatingComponent>{review.rating}</RatingComponent>;
}
async function Title({ translationPromise }: TranslationProps) {
  const translation = await translationPromise;
  return translation ? <H3>{translation.title}</H3> : null;
}
async function Image({ translationPromise }: TranslationProps) {
  const translation = await translationPromise;
  return translation ? (
    <CardImage
      src="/amein-shareef77-HlIH5xlq_ig-unsplash 1.png"
      alt={translation.title}
    />
  ) : null;
}
async function Description({
  cityPromise,
  createdAt,
  language,
}: DescriptionProps) {
  const city = await cityPromise;
  const date = createdAt.toLocaleDateString(language);
  return (
    <ParagraphGray>
      {city ? `${city.name} · ` : ""}
      {date}
    </ParagraphGray>
  );
}

async function SearchPage({
  searchParams,
}: PageProps<"/[lang]/search">) {
  const query = await searchParams;
  const { data: {
    dateRange, guests: { adults = 0, children = 0 } = {}, where,page
  } = {} } = searchSchema.safeParse(query );
  const spotCount = adults + children;
  const { start, end } = dateRange ?? {}
  const timeZone = getLocalTimeZone()
  const locale = await getCurrentLocale()
  console.log({
    pagination: { page },
    ...(spotCount > 0 ? { spotCount } : {}),
    cities: where, language: locale,
    startDate: start?.toDate(timeZone),
    endDate: end?.toDate(timeZone),
  })
  const { experiences ,pagination} = await listExperiencesFilter({
    pagination: { page },
    ...(spotCount > 0 ? { spotCount } : {}),
    cities: where, language: locale,
    startDate: start?.toDate(timeZone),
    endDate: end?.toDate(timeZone),
  })
  if (experiences.length === 0) notFound()

  return (
    <>
      <section className="w-full flex md:grid md:grid-cols-2 flex-col gap-4 ">
        {experiences.map(
          ({ id, createdAt }) => {
            const translationPromise = getExperienceTranslationByExperienceId(id, locale)
            const pricePromise = getPriceByExperienceId(id, locale, "USD");
            const cityPromise = getCityByExperienceId(id, locale)
            const reviewPromise = getReviewByExperienceId(id, locale)
            return (
              <Suspense key={id} fallback={<ResultCardSkeleton />}>
                <article className="border w-full border-gray-400">
                  <CardDetails>
                    <DetailsRow>
                      <Suspense fallback={<TitleSkeleton />}>
                        <Title translationPromise={translationPromise} />
                      </Suspense>
                      <Suspense fallback={<RatingSkeleton />}>
                        <Rating ratingPromise={reviewPromise} />
                      </Suspense>
                    </DetailsRow>
                    <DetailsRow>
                      <Suspense fallback={<PriceSkeleton />}>
                        <Price pricePromise={pricePromise} language={locale} />
                      </Suspense>
                      <Suspense fallback={<DescriptionSkeleton />}>
                        <Description
                          createdAt={createdAt}
                          cityPromise={cityPromise}
                          language={locale}
                        />
                      </Suspense>
                    </DetailsRow>
                  </CardDetails>
                  <WrapperImage>
                    <Suspense fallback={<ImageSkeleton />}>
                      <Image translationPromise={translationPromise} />
                    </Suspense>
                  </WrapperImage>
                </article>
              </Suspense>
            )
          }
        )}
      </section >
      <Pagination pagination={pagination} searchParams={query} />
    </>
  );
}

export default SearchPage;
