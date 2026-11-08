import { CardDetails, CardImage, DetailsRow, Rating } from "@/ui/components/Card";
import { Aside } from "@/ui/components/Layout";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import { Main, Section } from "@/ui/pages/Search";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import "@/ui/components/Layout/Footer/footer.css";
import { SearchButton,OptionsButton } from "@/ui/pages/Destinations";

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
function Header() {
  return (
    <div className="flex p-4 justify-center items-center border border-t-0 border-gray-400 w-full h-full relative">
      <div className="flex flex-col items-start gap-2.5 absolute left-4 bottom-4 rounded-sm w-full h-59.5 overflow-hidden">
        <img
          src="/Jedvillejo4sbyp8kiooeunsplash1.png"
          className="shrink-0 w-full h-59.5 max-w-none"
          alt="jed-villejo-4SByp8kIoOE-unsplash 1"
        />
      </div>
      <div className="cursor-pointer text-nowrap flex flex-col justify-center items-center gap-2 w-fit">
        <p className="text-white text-[32px] font-bold w-fit">
          Destinations
        </p>
        <p className="text-gray-200 text-lg w-fit">
          Extraordinary places. Exceptional experiences
        </p>
      </div>
    </div>
  );
}

async function SearchPage() {
  const {
    dictionary: {
      experience: { searchSummary },
      common: { where, when, guests, search, moreOptions, price, experienceType },
    },
  } = await getCurrentDictionary();
  return (
    <>
    <Header/>
    <Main>
      <Aside>
        <SearchButton  />
        <OptionsButton />
      </Aside>
      <Section className="md:grid md:grid-cols-2">
        {experiences.map(({ title, details, price: expPrice, image, rating }, key) => (
          <article className="border w-full border-gray-400" key={key}>
            <CardDetails>
              <DetailsRow>
                <H3>{title}</H3>
                {rating && <Rating>24 experiences</Rating>}
              </DetailsRow>
              <DetailsRow>
                <ParagraphGray>{details}</ParagraphGray>
              </DetailsRow>
            </CardDetails>
            <CardImage src={image} alt={title} />
          </article>
        ))}
      </Section>
    </Main>
    </>
  );
}

export default SearchPage;
