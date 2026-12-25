import { CardDetails, CardImage, WrapperImage, DetailsRow, Rating } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titles";
import "@/components/Layout/Footer/footer.css";
import { Pagination } from "@/ui/components/Pagination";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, Locale } from "@/shared/i18n/dictionaries";
import Link from "@/web/ui/pages/Search/Link";
import type { Metadata } from "next";
import tagExperienceCache from "@/database/lib/cache/experience";
import { listExperiencesFromSearchParams } from "@/web/lib/adapters/listExperiencesFromSearchParams";
import { getExperienceCardDataByIdLocalized } from "@/database/services/localization/getExperienceCardDataByIdLocalized";

export async function generateMetadata({ params }: PageProps<"/[lang]/search">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { metadata: { pages: { search } } } = await getDictionary(lang);
  return search;
}

type ExperienceProps = {
  id: number;
  locale: Locale
};

async function Experience({ id,locale }: ExperienceProps) {
  "use cache"
  tagExperienceCache(id)
  const experienceCardData =
    await getExperienceCardDataByIdLocalized(id,"USD")
  if (!experienceCardData) return null;
  const { city: { name }, coverImage, price,
    review: { averageRating, count }, title, slug, createdAt } = experienceCardData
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
              <ParagraphGray>
                {price}
              </ParagraphGray>
            <ParagraphGray>
              {name} ·
              {createdAt}
            </ParagraphGray>
          </DetailsRow>
        </CardDetails>
        <WrapperImage>
          {coverImage &&
            <CardImage
              src={coverImage.url}
              alt={coverImage.alt ?? ""}
              sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            />
          }

        </WrapperImage>
      </article>
    </Link>
  )
}

async function SearchPage({
  searchParams,
  params
}: PageProps<"/[lang]/search">) {
  const resolvedSearchParams = await searchParams;
  const { experiences, pagination, language } = await listExperiencesFromSearchParams(
    resolvedSearchParams,
  );
  if (experiences.length === 0) notFound()
  return (
    <>
      <section className="w-full flex md:grid md:grid-cols-2 flex-col gap-4 ">
        {experiences.map(
          ({ id }) => (<Experience key={id}
            id={id}
            locale={language} />)
        )}
      </section >
      <Pagination pagination={pagination} searchParams={resolvedSearchParams} />
    </>
  );
}

export default SearchPage;
