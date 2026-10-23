import { ParagraphSmall } from "@/ui/components/Paragraphs";
import {
    CarouselContent,
    Date,
    Identity,
    Quote,
} from "../../features/Comments/index";
import {
    Carousel,
    CarouselProviderServer,
} from "@/ui/components/Carousel";
import H3 from "@/ui/components/Titltes/H3";
import MoreLink from "@/ui/components/Links/MoreLink";
import { Cards, Card } from "@/ui/styles/Experience/Comments"
import SectionHeader from "@/ui/features/SectionHeader/SectionHeader";
import Pagination from "@/ui/features/Pagination/Pagination";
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
];


async function Comments() {
            const { dictionary } = await getCurrentDictionary();
    
    return (
        <section>
            <CarouselProviderServer>
                <Cards>
                    <SectionHeader>
                        <H3 >{dictionary["experience.comments"]}</H3>
                        <MoreLink href="/experience/private-sunset-yacht" />
                    </SectionHeader>
                    <Carousel>
                        <CarouselContent className="
                        gap-0
                        lg:grid-rows-none
                        lg:grid-cols-2
                            ">
                            {testimonials.map(({ name, quote, date }) => (
                                <Card key={name} >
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
                <Pagination/>
            </CarouselProviderServer>
        </section>
    );
}

export default Comments