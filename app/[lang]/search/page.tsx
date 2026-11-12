import { CardDetails, CardImage, DetailsRow, Rating } from "@/ui/components/Card";
import { Aside } from "@/ui/components/Layout";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import { OptionsButton, SearchButton, Main, Section } from "@/ui/pages/Search";
import "@/ui/components/Layout/Footer/footer.css";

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

async function SearchPage() {
  return (
    <Main>
      <Aside>
        <SearchButton />
        <OptionsButton />
      </Aside>
      <Section className="md:grid md:grid-cols-2">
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
      </Section>
    </Main>
  );
}

export default SearchPage;
