import { CarouselProviderServer } from "@/ui/components/Carousel";
import {
    CardsFrame,
    CarouselFrame,
    CarouselItems,
    Description,
    FeatureCard,
    FeatureSection,
} from "@/ui/features/TrustFeatures";
import Pagination from "../../features/Pagination/Pagination";
import { CheckIcon } from "@/ui/components/Icons";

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

async function TrustFeature() {
    return (
        <FeatureSection>
            <CarouselProviderServer>
                <CardsFrame 
                className="border-solid">
                    <CarouselFrame >
                        <CarouselItems >
                            {testimonials.map(({ name }) => (
                                <FeatureCard 
                                className="gap-4 xl:text-start xl:flex-row min-h-auto xl:gap-3" key={name}>
                                    <CheckIcon
                                    className=" lg:w-12 lg:h-12 shrink-0 fill-none" />
                                    <Description >white-glove concierge service
                                        and seamless .</Description>
                                </FeatureCard>
                            ))}
                        </CarouselItems>
                    </CarouselFrame>
                </CardsFrame>
                <Pagination />
            </CarouselProviderServer>
        </FeatureSection>
    );
}



export default TrustFeature;