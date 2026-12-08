import { CardDetails, CardImage, WrapperImage, DetailsRow, Rating } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import "@/ui/components/Layout/Footer/footer.css";
import { Pagination } from "@/ui/components/Pagination";
import { getExperienceCardDataById, listExperiencesFilter } from "@/database/repositories";
import { notFound } from "next/navigation";
import { searchSchema } from "@/ui/features/Forms/schema/searchSchema";
import "@/ui/components/Layout/Footer/footer.css";
import searchParamsToValues from "@/ui/components/Form/parse";
import formatRelativeTime from "@/ui/lib/localization/formatRelativeTime";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";
import Link from "@/ui/sections/Search/Link";
import formatCurrency from "@/ui/lib/localization/formatCurrency";
import searchValuesToExperienceFilters from "@/ui/lib/search/searchValuesToExperienceFilters";

type ExperienceProps = {
  id: number;
  createdAt: Date;
  slug: string;
};

async function Experience({ id, createdAt, slug }: ExperienceProps) {
  const { translation: { title }, price: { amountCents, currency },
    city, review: { count, averageRating }, image: { url, alt } } =
    await getExperienceCardDataById(id, await getCurrentLocale())
  return (
    <Link href={`/experience/${slug}`}>
      <article className="border w-full border-gray-400">
        <CardDetails>
          <DetailsRow>
            <H3 truncate>{title}</H3>
            {count > 0 && (
              <Rating>★ {averageRating.toFixed(1)} ({count})</Rating>
            )}
          </DetailsRow>
          <DetailsRow>
            {amountCents !== undefined && currency && (
              <ParagraphGray>
                {formatCurrency(amountCents, currency, await getCurrentLocale())}
              </ParagraphGray>
            )}
            <ParagraphGray>
              {city ? `${city.name} · ` : ""}
              {formatRelativeTime(createdAt, await getCurrentLocale())}
            </ParagraphGray>
          </DetailsRow>
        </CardDetails>
        <WrapperImage>
          <CardImage
            src={url}
            alt={alt ?? ""}
          />
        </WrapperImage>
      </article>
    </Link>
  )
}

async function SearchPage({
  searchParams,
}: PageProps<"/[lang]/search">) {
  const { experiences, pagination } = await listExperiencesFilter(
    await searchValuesToExperienceFilters(
      searchParamsToValues(
        await searchParams, searchSchema)
    )
  )
  if (experiences.length === 0) notFound()

  return (
    <>
      <section className="w-full flex md:grid md:grid-cols-2 flex-col gap-4 ">
        {experiences.map(
          props => (<Experience key={props.id} {...props} />)
        )}
      </section >
      <Pagination pagination={pagination} searchParams={await searchParams} />
    </>
  );
}

export default SearchPage;
