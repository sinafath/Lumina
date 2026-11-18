import { Carousel, CarouselProviderServer, Next, Previous } from "@/ui/components/Carousel";
import { H3 } from "@/ui/components/Titltes/";
import { CarouselContent } from "@/ui/components/Base/carousel";
import {
    CardsFrame,
    Description,
    FeatureSection,
} from "@/ui/features/TrustFeatures";
import {  TimeLineCard } from "@/ui/styles/Experience/Timeline";
import Pagination from "../../features/Pagination/Pagination";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

const testimonials = [
    {
        name: "Sophia Laurent",
        role: "CEO & Founder, Lumière Paris",
        quote: "Lumina didn't just organize a trip — they created a memory I'll cherish forever. The private chef's dinner in the vineyards of Tuscany was flawless from start to finish.",
        date: "Tuscany, Italy — June 2025",
    },
    {
        name: "Marcus Bennett",
        role: "Creative Director, Northline Studio",
        quote: "Every detail felt effortless, from our arrival in Kyoto to the quiet tea ceremony in the hills. Lumina gave us space to be present and made the whole journey feel deeply personal.",
        date: "Kyoto, Japan — April 2025",
    },
    {
        name: "Amara Okafor",
        role: "Founder, Atelier Amara",
        quote: "The team understood exactly what we wanted before we even had the words for it. Our safari through Kenya was thoughtful, beautiful, and far beyond anything we imagined.",
        date: "Maasai Mara, Kenya — September 2024",
    },
    {
        name: "Julian Moretti",
        role: "Architect, Moretti & Co.",
        quote: "Lumina transformed a long weekend into something unforgettable. The coastline, the food, and the small surprises along the way were all perfectly chosen.",
        date: "Amalfi Coast, Italy — August 2025",
    },
];

async function Timeline() {
    const {
        dictionary: {
            experience: { transferDescription },
        },
    } = await getCurrentDictionary();

    return (
        <FeatureSection>
            <CarouselProviderServer>     
            <Previous className="rounded-none  h-[stetch]"/>
                <CardsFrame className="border-solid">
                    <Carousel breakpoints={false} align={"start"}>
                        <CarouselContent className="lg:-ms-1">
                            {testimonials.map(({ name }) => (
                                <TimeLineCard key={name}>
                                    <H3>18:30</H3>
                                    <Description>{transferDescription}</Description>
                                </TimeLineCard>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </CardsFrame>
                <Pagination />
                
            <Next className="rounded-none h-[stetch] "/>
            </CarouselProviderServer>
        </FeatureSection>
    );
}

export default Timeline;
