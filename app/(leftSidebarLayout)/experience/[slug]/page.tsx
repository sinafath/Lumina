import { LeftSideBar } from "@/components/Layout";
import { ExperienceContainer, ExperienceMain, ExperienceDescription, TrustFeature } from "@/pageComponents/Experience";
import { H1 } from "@/components/Titltes";
import { ParagraphSmall } from "@/components/Paragraphs";
import { ImageColumn, ImageFrame } from "@/pageComponents/Home/ImageHero";
import Image from "next/image";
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
                    <div className="flex   lg:px-4  w-full  md:border-[#AAA]  flex-col  gap-1 p-3">
                        <H1>Private Sunset Yacht</H1>
                        <ParagraphSmall>Dubai • 4 hours</ParagraphSmall>
                        <ExperienceDescription />
                    </div>
                </div>
                <TrustFeature />
            </ExperienceMain>
        </ExperienceContainer>
    );
}

export default ExperiencePage