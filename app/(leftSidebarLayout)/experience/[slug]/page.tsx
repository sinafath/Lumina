import { LeftSideBar } from "@/ui/components/Layout";
import { ExperienceContainer, ExperienceMain, ExperienceDescription, TrustFeature, Timeline } from "@/ui/pages/Experience";
import { H1 } from "@/ui/components/Titltes";
import { ParagraphSmall } from "@/ui/components/Paragraphs";
import Image from "next/image";
import Testimonial from "@/ui/pages/Home/Testimonial/Testimonial";
import Comments from "@/ui/pages/Experience/Comments/Comments";
import ExperienceSection from "@/ui/pages/Experience/ExperienceSection/ExperienceSection";
function ExperiencePage() {
    return (
        <ExperienceContainer>
            <LeftSideBar className=" mt-5">44</LeftSideBar>
            <ExperienceMain>
                <div className={`flex w-full flex-col 
       border border-[#AAA]`}>
                    <div className="relative 
                    flex w-full flex-col items-center 
                    justify-center gap-2.5 border-b
                     border-[#AAA] 
                     p-3">
                        <div className="h-84.75 lg:h-118.25 w-full relative">
                            <Image
                                src="/Image2.png"
                                fill
                                objectFit="cover"
                                alt="image 3"
                            />
                        </div>
                    </div>
                    <div className="
                    flex lg:px-4 w-full
                  md:border-[#AAA]  
                    flex-col gap-1 p-3">
                        <H1>Private Sunset Yacht</H1>
                        <ParagraphSmall>Dubai • 4 hours</ParagraphSmall>
                        <ExperienceDescription
                            preview="Discover the magic of the Mediterranean from a new perspective. Your private sunset yacht experience offers a secluded journey along the coast, away from crowded harbors and tourist boats"
                            remainingDescription="Accompanied by an experienced captain and a professional crew, you will enjoy a three-hour cruise featuring premium open-bar service, a bespoke charcuterie and seafood platter, and comfortable lounging areas both on deck and in the salon. This is more than a boat ride — it is a private, tailored moment of tranquility and elegance designed for those who appreciate the finer things in life."
                        />
                    </div>
                </div>
                <TrustFeature />
                <Comments/>
                <Timeline />
                <ExperienceSection/>
            </ExperienceMain>
        </ExperienceContainer>
    );
}

export default ExperiencePage