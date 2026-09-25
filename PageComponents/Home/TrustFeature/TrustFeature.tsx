
import {
    Carousel,
    CarouselPagination,
    CarouselPaginationBordered,
    CarouselProvider,
} from "@/components/Carousel";
import { CarouselContent } from "@/components/ui/carousel";
import { Cards, CarouselCard } from "@/components/Card";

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


function TrustFeature() {
    return (
        <section className="w-full lg:basis-1/2">
            <CarouselProvider>
                <Cards className=" w-full min-h-35.25  lg:h-[stretch]
                                      border-dashed ps-3 lg:ps-0">
                    <Carousel className="lg:h-[stretch]">
                        <CarouselContent wrapperClassName=" lg:h-[stretch]" className="lg:gap-3 lg:h-[stretch] lg:flex-wrap">
                            {testimonials.map(({ name}) => (
                                <CarouselCard key={name} className="p-3 lg:ps-3 flex w-full min-h-35.25 
                                    flex-col items-center justify-center gap-2 text-center lg:basis-[calc((100%-.75rem)/2)]">
                                    <svg className="h-7.5 w-7.5 lg:w-10 lg:h-10"  viewBox="0 0 31 31"  >
                                        <path className="fill-[#666666] stroke-white" strokeMiterlimit={10} d="M1.15103 20.042L10.3506 29.5696C11.3768 30.6316 13.1831 30.9675 14.0893 29.5936L30.0581 5.30067C30.5081 4.6167 30.7542 3.61475 30.1001 3.01477C29.1699 2.16281 28.1437 1.47884 27.0875 0.758875C26.5715 0.41089 25.5573 0.362888 25.1732 0.932863L21.2905 6.69861L11.6649 21.41L5.36976 14.9842C4.82967 14.4323 3.97752 14.5823 3.43143 15.0143L1.001 17.5161C0.676946 17.8521 0.472911 18.3381 0.502916 18.8061C0.52692 19.2081 0.772963 19.64 1.15703 20.036L1.15103 20.042Z"   />
                                    </svg>
                                    <h2 className="text-lg text-white lg:text-xl">Flawless</h2>
                                    <p className="  text-[#EBEBEA]">white-glove concierge service and seamless booking experience.</p>
                                </CarouselCard>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </Cards>
                <CarouselPaginationBordered className="  border-dashed  ">
                    <CarouselPagination />
                </CarouselPaginationBordered>
            </CarouselProvider>
        </section>
    );
}



export default TrustFeature;