import { CardDetails, CardImage, WrapperImage, DetailsRow, Rating as RatingComponent } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import "@/ui/components/Layout/Footer/footer.css";
import { Pagination } from "@/ui/components/Pagination";
import { getCityByExperienceId, getExperienceTranslationByExperienceId, getPriceByExperienceId, getReviewByExperienceId, listExperiencesFilter } from "@/database/repositories";
import { getLocalTimeZone } from "@internationalized/date";
import qs from "qs";
import { searchSchema } from "@/ui/features/SearchForm/schema";
import getCurrentLocale from "@/database/lib/action-dictionaries";
import { Suspense } from "react";
import ResultCardSkeleton, { ImageSkeleton, PriceSkeleton, TitleSkeleton, DescriptionSkeleton, RatingSkeleton } from "@/ui/pages/Experience/Skeleton";

type ExperienceTranslation = NonNullable<
  Awaited<ReturnType<typeof getExperienceTranslationByExperienceId>>
>;

type TranslationProps = {
  translationPromise: Promise<ExperienceTranslation | null>;
};
type DescriptionProps = {
  translationPromise: Promise<ExperienceTranslation | null>;
};

async function Price() {
  return <> {price && (
    <ParagraphGray>
      {new Intl.NumberFormat(language, {
        style: "currency",
        currency: price.currency,
      }).format(price.amountCents / 100)}
    </ParagraphGray>
  )}
  </>
}
async function Rating({ ratingPromise }) {
  return <> {rating && (
    <RatingComponent>
      rating
    </RatingComponent>
  )}
  </>
}
async function Title({ translationPromise }: TranslationProps) {
  const translation = await translationPromise
  return (
    translation && <H3>{translation.title}</H3>
  )
}
async function Image({ translationPromise }: TranslationProps) {
  const translation = await translationPromise
  return (
    translation && <CardImage
      src="/amein-shareef77-HlIH5xlq_ig-unsplash 1.png"
      alt={translation.title}
    />
  )
}
function Description({ CityPromise, createdAt }: DescriptionProps) {
  const city = await CityPromise
  return <ParagraphGray > {city} . {createdAt}</ParagraphGray >

}

async function SearchPage({
  params,
  searchParams,
}: PageProps<"/[lang]/search">) {
  const query = await searchParams
  const parsed = qs.parse(query.toString(), { ignoreQueryPrefix: true });
  const { data: {
    dateRange, guests: { adults = 0, children = 0 } = {}, where
  } = {} } = searchSchema.safeParse(parsed);
  const { start, end } = dateRange ?? {}
  const timeZone = getLocalTimeZone()
  const locale = await getCurrentLocale()
  const { experiences, pagination } = await listExperiencesFilter({
    spotCount: children + adults, cities: where, language: locale,
    startDate: start?.toDate(timeZone),
    endDate: end?.toDate(timeZone),
  })
  return (
    <>
      <section className="w-full flex md:grid md:grid-cols-2 flex-col gap-4 ">
        {experiences.map(
          ({ id, createdAt }) => {
            const translationPromise = getExperienceTranslationByExperienceId(id, locale)
            const pricePromise = getPriceByExperienceId(id, locale, "USD");
            const CityPromise = getCityByExperienceId(id, locale)
            const reviewPromise = getReviewByExperienceId(id, locale)
            return (
              <Suspense key={id} fallback={<ResultCardSkeleton />}>
                <article className="border w-full border-gray-400">
                  <CardDetails>
                    <DetailsRow>
                      <Suspense key={id} fallback={<TitleSkeleton />}>
                        <Title translationPromise={translationPromise} />
                      </Suspense>
                      <Suspense key={id} fallback={<RatingSkeleton />}>
                        <Rating reviewPromise={reviewPromise} />
                      </Suspense>
                    </DetailsRow>
                    <DetailsRow>
                      <Suspense key={id} fallback={<PriceSkeleton />}>
                        <Price pricePromise={pricePromise} />
                      </Suspense>
                      <Suspense key={id} fallback={<DescriptionSkeleton />}>
                        <Description createdAt={createdAt} CityPromise={CityPromise} />
                      </Suspense>
                    </DetailsRow>
                  </CardDetails>
                  <WrapperImage>
                    <Suspense key={id} fallback={<ImageSkeleton />}>
                      <Image translationPromise={translationPromise} />
                    </Suspense>
                  </WrapperImage>

                </article>
              </Suspense>

            )
          }
        )}
      </section >
      <Pagination />
    </>
  );
}

export default SearchPage;
