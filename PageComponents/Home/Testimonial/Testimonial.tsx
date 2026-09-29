import ParagraphSmall from "@/components/Paragraphs/ParagraphSmall";
import {
    Card,
    Content,
    Date,
    Identity,
    Quote,
    Role,
    Section,
} from "./index";
import {
    Carousel,
    CarouselPagination,
    CarouselPaginationBordered,
    CarouselProvider,
    Next,
    Previous,
} from "@/components/Carousel";
import {
    CarouselContent,
} from "@/components/ui/carousel";
import { Cards } from "@/components/Card";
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


function Testimonial() {
    return (
        <Section>
            <CarouselProvider>
                
                <Previous/>
                <Cards className=" lg:w-[calc(100%-7.8125rem)]">
                    <Carousel
                     opts={{ loop: true, align: "start",
                      breakpoints: { "(min-width: 1024px)": 
                      { slidesToScroll: 2, loop: false }, } }}>
                        <CarouselContent className="
                                ms-0
                                grid
                                grid-flow-col
                                grid-rows-1
                                gap-3
                                auto-cols-[100%]
                                lg:grid-rows-2
                            ">
                            {testimonials.map(({ name, role, quote, date }) => (
                                <Card key={name}>
                                    <Content>
                                        <Identity>
                                            <ParagraphSmall>{name}</ParagraphSmall>
                                            <Role>{role}</Role>
                                        </Identity>
                                        <div className="flex flex-col gap-1">
                                            <Quote>{quote}</Quote>
                                            <Date>{date}</Date>
                                        </div>
                                    </Content>
                                </Card>
                            ))}
                        </CarouselContent>
                    </Carousel>
                    <div>
                    </div>

                </Cards>
                <CarouselPaginationBordered>
                    <CarouselPagination />
                </CarouselPaginationBordered>
                
                <Next/>
            </CarouselProvider>
        </Section>
    );
}

export default Testimonial