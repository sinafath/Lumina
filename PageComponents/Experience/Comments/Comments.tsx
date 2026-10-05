import { ParagraphSmall } from "@/components/Paragraphs";
import {
    Card,
    CarouselContent,
    Date,
    Identity,
    Quote,
} from "../../_share/Comment/index";
import {
    Carousel,
    CarouselPagination,
    CarouselPaginationBordered,
    CarouselProvider,
} from "@/components/Carousel";
import { Cards, DetailsRow } from "@/components/Card";
import H3 from "@/components/Titltes/H3";
import MoreLink from "@/components/Links/MoreLink";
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
                <Cards className="lg:border-0 lg:border-s lg:border-b">
                    <DetailsRow className="p-4 pb-3 border-0 border-b lg:border lg:border-b-0 lg:border-s-0">
                        <H3 >Comments</H3>
                        <MoreLink href="/experience/private-sunset-yacht" />
                    </DetailsRow>
                    <Carousel>
                        <CarouselContent className="
                        gap-0
                        lg:grid-rows-none
                        lg:grid-cols-2
                            ">
                            {testimonials.map(({ name, role, quote, date }) => (
                                <Card key={name} className="lg:mx-0 lg:border-s-0 lg:border-b-0 lg:border-e">
                                    <Identity>
                                        <ParagraphSmall>{name}</ParagraphSmall>
                                    </Identity>
                                    <div className="flex flex-col gap-1">
                                        <Quote>{quote}</Quote>
                                        <Date>{date}</Date>
                                    </div>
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