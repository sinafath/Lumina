import { CardDetails, CardImage, WrapperImage, DetailsRow, Rating } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titles";
import "@/ui/components/Layout/Footer/footer.css";
import { Pagination } from "@/ui/components/Pagination";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import Link from "@/ui/sections/Search/Link";
import type { Metadata } from "next";
import tagExperienceCache from "@/database/lib/cache/experiene";
import { listExperiencesFromSearchParams } from "@/ui/lib/adapter/listExperiencesFromSearchParams";
import { getExperienceCardDataByIdLocalized } from "@/database/services/experience/getExperienceCardDataByIdLocalized";
import formatRelativeTime from "@/ui/lib/localization/formatRelativeTime";


type NextSearchParams = Record<
  string,
  string | string[] | undefined
>;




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
  "use cache"
  tagExperienceCache(id)
  const experienceCardData =
    await getExperienceCardDataByIdLocalized(id)
  if (!experienceCardData) return null;
  const { city, coverImage, language, price,
     review: { averageRating, count }, title } = experienceCardData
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
            {price && (
              <ParagraphGray>
                {price}
              </ParagraphGray>
            )}
            <ParagraphGray>
              {city ? `${city.name} · ` : ""}
              {await formatRelativeTime(createdAt, language)}
            </ParagraphGray>
          </DetailsRow>
        </CardDetails>
        <WrapperImage>
          <CardImage
            src={coverImage?.url}
            alt={coverImage?.alt ?? ""}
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
