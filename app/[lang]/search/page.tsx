import { CardDetails, CardImage, WrapperImage, DetailsRow, Rating } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import "@/ui/components/Layout/Footer/footer.css";
import { Pagination } from "@/ui/components/Pagination";
import { getExperienceCardDataById, listExperiencesFilter } from "@/database/repositories";
import { getLocalTimeZone } from "@internationalized/date";
import { notFound } from "next/navigation";
import { searchSchema } from "@/ui/features/Forms/schema/searchSchema";
import "@/ui/components/Layout/Footer/footer.css";
import searchParamsToValues from "@/ui/components/Form/parse";
import formatRelativeTime from "@/ui/lib/localization/formatRelativeTime";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";
import Link from "@/ui/sections/Search/Link";
import formatCurrency from "@/ui/lib/localization/formatCurrency";

async function Experience({ id, createdAt, slug }:
  { id: number; createdAt: Date; slug?: string }) {
  const locale = await getCurrentLocale()
  const { translation, price: { amountCents, currency } = {}, 
  city, review, image } =
    await getExperienceCardDataById(
      id, locale) ?? {}
  return (
    <Link href={`/${locale}/experience/${slug}`}>
      <article className="border w-full border-gray-400">
        <CardDetails>
          <DetailsRow>
            <H3 truncate>{translation?.title}</H3>
            {review && <Rating>★ {review.averageRating.toFixed(1)} ({review.count})</Rating>}
          </DetailsRow>
          <DetailsRow>
            {amountCents !== undefined && currency && (
              <ParagraphGray>
                {formatCurrency(amountCents, currency, locale)}
              </ParagraphGray>
            )}
            <ParagraphGray>
              {city ? `${city.name} · ` : ""}
              {formatRelativeTime(createdAt, locale)}
            </ParagraphGray>
          </DetailsRow>
        </CardDetails>
        <WrapperImage>
          {translation && image && <CardImage
            src={image.url}
            alt={image.alt ?? translation.title}
          />}
        </WrapperImage>
      </article>
    </Link>
  )
}

async function SearchPage({
  searchParams,
}: PageProps<"/[lang]/search">) {
  const query = await searchParams
  const {
    dateRange: { start, end },
    guests: { adults, children },
    where, category, price, page
  } = searchParamsToValues(query, searchSchema)
  const timeZone = getLocalTimeZone()
  const { experiences, pagination } = await listExperiencesFilter({
    pagination: { page },
    spotCount: children + adults,
    cities: where,
    category,
    price,
    language: await getCurrentLocale(),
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
