import Image from "next/image";
import { H1 } from "@/ui/components/Titltes";
import { ParagraphSmall } from "@/ui/components/Paragraphs";
import ExperienceDescription from "./ExperienceDescription";
import { CarouselPagination, CarouselPaginationContainer, CarouselProvider,
     Carousel, Previous, Next } from "@/ui/components/Carousel";
import { CarouselContent, CarouselItem } from "@/ui/shadcn/carousel";

function DetailSection() {
    return (
        <section className="flex w-full flex-col border border-[#AAA]">
            <div className="relative flex w-full flex-col items-center justify-center gap-2.5 border-b border-[#AAA] p-3">
                <CarouselProvider>
                    <div className="relative w-full">
                        <Previous className="absolute inset-s-3 hover:border  top-1/2 z-10 hidden -translate-y-1/2 border-0 lg:flex" />
                        <div className="w-full">
                            <Carousel
                                opts={{ loop: true, align: "start" }}>
                                <CarouselContent className="lg:w-full">
                                    {[1, 2, 3].map((_, key) => (
                                        <CarouselItem as="article" key={key}>
                                            <div className="relative h-84.75 w-full lg:h-118.25">
                                                <Image
                                                    src="/Image2.png"
                                                    fill
                                                    objectFit="cover"
                                                    alt="image 3"
                                                />
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                            </Carousel>
                        </div>
                        <Next className="absolute inset-e-3 hover:border top-1/2 z-10 hidden -translate-y-1/2 border-0 lg:flex" />
                    </div>

                    <CarouselPaginationContainer className="h-fit">
                        <CarouselPagination className="p-0" />
                    </CarouselPaginationContainer>
                </CarouselProvider>
            </div>
            <article className="flex w-full flex-col gap-1 p-3 md:border-[#AAA] lg:px-4">
                <H1>Private Sunset Yacht</H1>
                <ParagraphSmall>Dubai • 4 hours</ParagraphSmall>
                <ExperienceDescription
                    preview="Discover the magic of the Mediterranean from a new perspective. Your private sunset yacht experience offers a secluded journey along the coast, away from crowded harbors and tourist boats"
                    remainingDescription="Accompanied by an experienced captain and a professional crew, you will enjoy a three-hour cruise featuring premium open-bar service, a bespoke charcuterie and seafood platter, and comfortable lounging areas both on deck and in the salon. This is more than a boat ride — it is a private, tailored moment of tranquility and elegance designed for those who appreciate the finer things in life."
                />
            </article>
        </section>
    );
}

export default DetailSection;
