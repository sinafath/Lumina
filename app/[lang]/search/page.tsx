import { CardDetails, CardImage, WrapperImage, DetailsRow, Rating } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import "@/ui/components/Layout/Footer/footer.css";
import { Pagination } from "@/ui/components/Pagination";
import { getCityByExperienceId, getExperienceTranslationByExperienceId, getPriceByExperienceId, getReviewByExperienceId, listExperiencesFilter } from "@/database/repositories";
import { getLocalTimeZone } from "@internationalized/date";
import { notFound } from "next/navigation";
import { searchSchema } from "@/ui/features/SearchForm/schema";
import getCurrentLocale from "@/database/lib/action-dictionaries";
import "@/ui/components/Layout/Footer/footer.css";
import searchParamsToValues from "@/ui/components/Form/parse";
import formatRelativeTime from "@/ui/lib/formatRelativeTime"
  ;
async function Experience({ id, createdAt }:
  { id: number, createdAt: Date }) {
  const locale = await getCurrentLocale()
  const [translation, price, city, review] = await Promise.all([
    getExperienceTranslationByExperienceId(id, locale),
    getPriceByExperienceId(id, locale, "USD"),
    getCityByExperienceId(id, locale),
    getReviewByExperienceId(id, locale)])
  return (
    <article className="border w-full border-gray-400">
      <CardDetails>
        <DetailsRow>
          <H3>{translation?.title}</H3>
          {review && <Rating>{review.rating}</Rating>}
        </DetailsRow>
        <DetailsRow>
          {price && <ParagraphGray>
            {new Intl.NumberFormat(locale, {
              style: "currency",
              currency: price.currency,
            }).format(price.amountCents / 100)}
          </ParagraphGray>}
          <ParagraphGray>
            {city ? `${city.name} · ` : ""}
            {formatRelativeTime(createdAt, locale)}
          </ParagraphGray>
        </DetailsRow>
      </CardDetails>
      <WrapperImage>
        {translation && <CardImage
          src="/amein-shareef77-HlIH5xlq_ig-unsplash 1.png"
          alt={translation?.title}
        />}
      </WrapperImage>
    </article>
  )
}

async function SearchPage({
  searchParams,
}: PageProps<"/[lang]/search">) {
  const query = await searchParams
  const {
    dateRange, guests: { adults = 0, children = 0 } = {}, where, page
  } = searchParamsToValues(query, searchSchema)
  const { start, end } = dateRange ?? {}
  const timeZone = getLocalTimeZone()
  const { experiences, pagination } = await listExperiencesFilter({
    pagination: { page },
    spotCount: children + adults, cities: where, language: await getCurrentLocale(),
    startDate: start?.toDate(timeZone),
    endDate: end?.toDate(timeZone),
  })
  if (experiences.length === 0) notFound()
  return (
    <>
      <section className="w-full flex md:grid md:grid-cols-2 flex-col gap-4 ">
        {experiences.map(
          props => (<Experience key={props.id} {...props} />)
        )}
      </section >
      <Pagination pagination={pagination} searchParams={query} />
    </>
  );
}

export default SearchPage;
