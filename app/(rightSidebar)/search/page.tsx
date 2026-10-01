
import { CardDetails, CardImage, DetailsRow, Rating } from "@/components/Card";
import { H3 } from "@/components/Titltes";
import { OptionsButton, SearchButton } from "@/pageComponents/search";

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

 function SaerchPage() {
    return (
        <div className=" flex w-full flex-col xl:py-5 items-center xl:items-start gap-5 xl:flex-row">
            <nav className="w-full xl:flex-[1_1_0%] 
             md:flex md:flex-row xl:flex-col md:gap-4 md:mt-5 xl:mt-0">
                <SearchButton />
                <OptionsButton />
            </nav>
            <main className="flex flex-col  w-full gap-4 md:flex-row 
            md:flex-wrap xl:flex-[2_1_0%]">
                {experiences.map(({ title, details, price, image, rating }, key) => (
                    <div className="border w-full border-[#AAA] 
                    md:basis-[calc((100%-1rem)/2)]" key={key}>
                        <CardDetails>
                            <DetailsRow>
                                <H3>{title}</H3>
                                {rating && <Rating>{rating}</Rating>}
                            </DetailsRow>
                            <DetailsRow>
                                <p className=" text-[#AAAAAA]">{details}</p>
                                {price && <p className=" text-[#AAAAAA]">{price}</p>}
                            </DetailsRow>
                        </CardDetails>
                        <CardImage src={image} alt={title} />
                    </div>
                ))}
            </main>

        </div>
    );
}

export default SaerchPage