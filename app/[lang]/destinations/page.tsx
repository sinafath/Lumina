import Image from "next/image";
import { CardDetails, CardImage, DetailsRow, Rating } from "@/ui/components/Card";
import { Aside } from "@/ui/components/Layout";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H3 } from "@/ui/components/Titltes";
import "@/ui/components/Layout/Footer/footer.css";
import { WhereInput, RegionInput } from "@/ui/pages/Destinations";
import DestinationsLayout from "@/ui/styles/Destinations";
import { Section } from "@/ui/pages/Checkout";

const destinations = [
    {
        title: "Private Sunset Yacht",
        details: "Vineyards, private villas & chef’s tables",
        price: "From €2,850",
        rating: "24 experiences",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    },
    {
        title: "Private Sunset Yacht",
        details: "Vineyards, private villas & chef’s tables",
        price: "From €2,850",
        rating: "24 experiences",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    },
    {
        title: "Private Sunset Yacht",
        details: "Vineyards, private villas & chef’s tables",
        price: "From €2,850",
        rating: "24 experiences",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    },
    {
        title: "Private Sunset Yacht",
        details: "Vineyards, private villas & chef’s tables",
        price: "From €2,850",
        rating: "24 experiences",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    },
];
function DestinationHero() {
    return (
        <header
            aria-labelledby="destinations-title"
            className="relative flex sm:min-h-59.5 w-full items-center justify-center overflow-hidden border border-t-0 border-gray-400 p-4"
        >
            <Image
                src="/Jedvillejo4sbyp8kiooeunsplash1.png"
                fill
                sizes="100vw"
                className="absolute inset-0 h-full w-full object-cover"
                alt=""
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative flex w-fit flex-col items-center justify-center gap-2 text-center">
                <h1 id="destinations-title" className="text-[32px] font-bold text-white">
                    Destinations
                </h1>
                <p className="text-lg text-gray-200">
                    Extraordinary places. Exceptional experiences
                </p>
            </div>
        </header>
    );
}

async function DestinationsPage() {
    return (
        <main className="w-full">
            <DestinationHero />
            <DestinationsLayout>
                <Aside>
                    <WhereInput />
                    <RegionInput />
                </Aside>
                <Section className="md:grid md:grid-cols-2">
                    {destinations.map(({ title, details, image, rating }, key) => (
                        <article className="border w-full border-gray-400" key={key}>
                            <CardDetails>
                                <DetailsRow>
                                    <H3>{title}</H3>
                                    {rating && <Rating>{rating}</Rating>}
                                </DetailsRow>
                                <DetailsRow>
                                    <ParagraphGray>{details}</ParagraphGray>
                                </DetailsRow>
                            </CardDetails>
                            <CardImage src={image} alt={title} />
                        </article>
                    ))}
                </Section>
            </DestinationsLayout>
        </main>
    );
}

export default DestinationsPage;
