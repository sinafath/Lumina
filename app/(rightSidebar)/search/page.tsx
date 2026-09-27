
import { CardDetails, CardImage,  DetailsRow, Rating } from "@/components/Card";
import { PureSmallArrow } from "@/components/Icons/Arrows";
import { H3 } from "@/components/Titltes";
import SearchButton from "@/pageComponents/search/SearchButton";

;
function OptionsButton() {
    return (
        <button
            className="flex justify-between p-3 items-center border w-full border-[#AAA] bg-[#E8C670] border-t-0 text-[#1A1A1A] text-lg ">
            more options
            <PureSmallArrow className={{ path: "fill-[#1A1A1A]" }} />
        </button>
    )
}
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

export default function SaerchPage() {
    return (
        <>
            <nav className="w-full">
                <SearchButton />
                <OptionsButton />
            </nav>
            <main className="flex flex-col gap-4 w-full">
                {experiences.map(({ title, details, price, image, rating }, key) => (<div className="border border-[#AAA] " key={key}>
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

        </>
    );
}
