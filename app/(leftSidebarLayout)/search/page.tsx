
import { CardDetails, CardImage, DetailsRow, Rating } from "@/ui/components/Card";
import {LeftSideBar} from "@/ui/components/Layout";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import {
    OptionsButton,
    SearchButton,
} from "@/ui/pages/Search";
import { LeftSideBarContainer, LeftSideBarMain } from "@/ui/pages/Search/Layout";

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
    }, {
        title: "Private Sunset Yacht",
        details: "Dubai • 4 hours",
        price: "From €2,850",
        rating: "★ 4.98 (33)",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    },
];

 function SearchPage() {
    return (
        <LeftSideBarContainer>
            <LeftSideBar>
                <SearchButton />
                <OptionsButton />
            </LeftSideBar>
            <LeftSideBarMain className="md:grid md:grid-cols-2" >
                {experiences.map(({ title, details, price, image,
                 rating }, key) => (
                    <article className="border w-full border-[#AAA]" key={key}>
                        <CardDetails>
                            <DetailsRow>
                                <H3>{title}</H3>
                                {rating && <Rating>{rating}</Rating>}
                            </DetailsRow>
                            <DetailsRow>
                                <ParagraphGray>{details}</ParagraphGray>
                                {price && <ParagraphGray>{price}</ParagraphGray>}
                            </DetailsRow>
                        </CardDetails>
                        <CardImage src={image} alt={title} />
                    </article>
                ))}
            </LeftSideBarMain>
        </LeftSideBarContainer>
    );
}

export default SearchPage