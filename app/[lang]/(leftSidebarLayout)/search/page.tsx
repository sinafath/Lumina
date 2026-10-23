
import { CardDetails, CardImage, DetailsRow, Rating } from "@/ui/components/Card";
import {SideBar} from "@/ui/components/Layout";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import {
    OptionsButton,
    SearchButton,LeftSideBarContainer, LeftSideBarMain
} from "@/ui/pages/Search";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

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

 async function SearchPage() {
    const { dictionary } = await getCurrentDictionary();
    const searchLabels = {
        summary: dictionary["experience.searchSummary"],
        where: dictionary["common.where"],
        when: dictionary["common.when"],
        guests: dictionary["common.guests"],
        search: dictionary["common.search"],
    };
    const optionsLabels = {
        moreOptions: dictionary["common.moreOptions"],
        price: dictionary["common.price"],
        experienceType: dictionary["common.experienceType"],
    };

    return (
        <LeftSideBarContainer>
            <SideBar>
                <SearchButton labels={searchLabels} />
                <OptionsButton labels={optionsLabels} />
            </SideBar>
            <LeftSideBarMain className="md:grid md:grid-cols-2" >
                {experiences.map(({ title, details, price, image,
                 rating }, key) => (
                    <article className="border w-full border-gray-400" key={key}>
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