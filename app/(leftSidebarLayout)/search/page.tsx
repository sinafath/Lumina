
import { CardDetails, CardImage, DetailsRow, Rating } from "@/components/Card";
import {LeftSideBar} from "@/components/Layout";
import { ParagraphGray } from "@/components/Paragraphs";
import { H3 } from "@/components/Titltes";
import {
    OptionsButton,
    SearchButton,
} from "@/pageComponents/Search";
import { LeftSideBarContainer, LeftSideBarMain } from "@/pageComponents/Search/Layout";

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
            <LeftSideBarMain>
                {experiences.map(({ title, details, price, image,
                 rating }, key) => (
                    <div className="border w-full border-[#AAA] 
                    md:basis-[calc((100%-1rem)/2)]" key={key}>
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
                    </div>
                ))}
            </LeftSideBarMain>
        </LeftSideBarContainer>
    );
}

export default SearchPage