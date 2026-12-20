import { CardDetails, CardImage, WrapperImage, DetailsRow, Rating } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titles";
import "@/ui/components/Layout/Footer/footer.css";
import { Pagination } from "@/ui/components/Pagination";
import {
  getExperienceCardDataById,
  listExperiencesFilter,
} from "@/database/services";
import { notFound } from "next/navigation";
import formatRelativeTime from "@/ui/lib/localization/formatRelativeTime";
import { getCurrentLocale, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import Link from "@/ui/sections/Search/Link";
import type { Metadata } from "next";
import { searchValuesToExperienceFilters } from "@/ui/lib/data-transformation/experiences";
import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { searchSchema } from "@/database/schema/searchSchema";


type NextSearchParams = Record<
  string,
  string | string[] | undefined
>;


export async function listExperiencesFromSearchParams(
  searchParams: URLSearchParams | NextSearchParams,
) {
  return listExperiencesFilter(await searchValuesToExperienceFilters(searchParamsToValues(searchParams,
     searchSchema)));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/search">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { metadata: { pages: { search } } } = await getDictionary(lang);
  return search;
}

type ExperienceProps = {
  id: number;
  createdAt: Date;
  slug: string;
};

async function Experience({ id, createdAt, slug }: ExperienceProps) {
  const locale = await getCurrentLocale()
  const { translation: { title }, formattedPrice,
    city, review: { count, averageRating }, image: { url, alt } } =
    await getExperienceCardDataById(id, locale)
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
            {formattedPrice && (
              <ParagraphGray>
                {formattedPrice}
              </ParagraphGray>
            )}
            <ParagraphGray>
              {city ? `${city.name} · ` : ""}
              {formatRelativeTime(createdAt, locale)}
            </ParagraphGray>
          </DetailsRow>
        </CardDetails>
        <WrapperImage>
          <CardImage
            src={url}
            alt={alt ?? ""}
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
        </WrapperImage>
      </article>
    </Link>
  )
}

async function SearchPage({
  searchParams,
}: PageProps<"/[lang]/search">) {
  const resolvedSearchParams = await searchParams;
  const { experiences, pagination } = await listExperiencesFromSearchParams(
    resolvedSearchParams,
  );
  if (experiences.length === 0) notFound()

  return (
    <>
      <section className="w-full flex md:grid md:grid-cols-2 flex-col gap-4 ">
        {experiences.map(
          props => (<Experience key={props.id} {...props} />)
        )}
      </section >
      <Pagination pagination={pagination} searchParams={resolvedSearchParams} />
    </>
  );
}

export default SearchPage;
