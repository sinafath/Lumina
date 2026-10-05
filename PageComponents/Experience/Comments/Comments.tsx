import { ParagraphSmall } from "@/components/Paragraphs";
import {
    Card,
    CarouselContent,
    Content,
    Date,
    Identity,
    Quote,
    Role,
    Section,
} from "../../_share/Comment/index";
import {
    Carousel,
    CarouselPagination,
    CarouselPaginationBordered,
    CarouselProvider,
} from "@/components/Carousel";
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
];


function Comments() {
    return (
        <section>
            <CarouselProvider>
                <Cards>
                    <Carousel>
                        <CarouselContent className="
                        gap-0
                        lg:grid-rows-none
                                lg:grid-cols-2
                            ">
                            {testimonials.map(({ name, role, quote, date }) => (
                                <Card key={name} className="lg:mx-0">
                                    <Content>
                                        <Identity>
                                            <ParagraphSmall>{name}</ParagraphSmall>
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
                </Cards>
                <CarouselPaginationBordered>
                    <CarouselPagination />
                </CarouselPaginationBordered>
            </CarouselProvider>
        </section>
    );
}

export default Comments