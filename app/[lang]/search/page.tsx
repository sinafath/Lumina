import { CardDetails, CardImage, DetailsRow, Rating } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import "@/ui/components/Layout/Footer/footer.css";
import { Pagination } from "@/ui/components/Pagination";
import { listExperiencesFilter } from "@/database/repositories";
import qs from "qs";
import { searchSchema } from "@/ui/features/SearchForm/schema";
import getCurrentLocale from "@/database/lib/action-dictionaries";

const experiences = [
  {
    title: "Private Sunset Yacht",
    details: "Dubai • 4 hours",
    price: "From €2,850",
    rating: "★ 4.98 (33)",
    image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
  },
  {
    title: "Private Sunset Yacht",
    details: "Dubai • 4 hours",
    price: "From €2,850",
    rating: "★ 4.98 (33)",
    image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
  },
  {
    title: "Private Sunset Yacht",
    details: "Dubai • 4 hours",
    price: "From €2,850",
    rating: "★ 4.98 (33)",
    image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
  },
  {
    title: "Private Sunset Yacht",
    details: "Dubai • 4 hours",
    price: "From €2,850",
    rating: "★ 4.98 (33)",
    image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
  },
];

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
  const locale = await getCurrentLocale()
  const {experiences,pagination} = await listExperiencesFilter({
    spotCount: children + adults, cities: where, language: locale, 
    startDate: start.toDate()
    , endDate: end.toDate()
  })
  return (
    <>
      <section className="w-full flex md:grid md:grid-cols-2 flex-col gap-4 ">
        {experiences.map(({ title, details, price: expPrice, image, rating }, key) => (
          <article className="border w-full border-gray-400" key={key}>
            <CardDetails>
              <DetailsRow>
                <H3>{title}</H3>
                {rating && <Rating>{rating}</Rating>}
              </DetailsRow>
              <DetailsRow>
                <ParagraphGray>{details}</ParagraphGray>
                {expPrice && <ParagraphGray>{expPrice}</ParagraphGray>}
              </DetailsRow>
            </CardDetails>
            <CardImage src={image} alt={title} />
          </article>
        ))}
      </section >
      <Pagination />
    </>
  );
}

export default SearchPage;
