import Image from "next/image";
import ArrowButtonBig from "./Buttons/ArrowButtonBig";
import Polygon from "./Icons/Polygon";
import { SearchPanel } from "./LuminaSections";
import ParagraphBig from "./Paragraphs/ParagraphBig";
import H2 from "./Titltes/H2";


export function HeroSection() {
    return (
        <div className="flex w-full md:flex-row flex-col  justify-center border border-[#AAA] border-t-0">
            <div className="w-full">
                <SearchPanel />
                <div className="flex w-full flex-col items-start gap-3 p-3">
                    <H2>
                        Discover<br />
                        Extraordinary <br />
                        Moments
                    </H2>
                    <ParagraphBig>
                        Experiences crafted for <br /> those who seek more
                    </ParagraphBig>
                    <ArrowButtonBig className="flex max-w-full cursor-point er flex-wrap items-center justify-center gap-2 rounded-lg bg-[#E8C670] text-[#1A1A1A] px-2 py-3 text-base text-[#1A1A1A]">
                        Explore Experiences
                    </ArrowButtonBig>
                </div>
            </div>
            <div className="relative   flex w-full flex-col items-center justify-center gap-2.5 border-t border-[#AAA] p-3">
                <div className="h-36 md:h-full  w-full relative"><Image
                    src="/Image2.png"
            
                    fill
                    objectFit="cover"
                    alt="image 3"
                />
                </div>
                <div className="absolute left-6 top-6 h-[25px] w-[25px] flex items-center justify-center">
                    <div className="rounded-[25px] border border-[#EBEBEA] flex items-center justify-center w-full h-full">
                        <Polygon />
                    </div>

                </div>
            </div>
        </div>
    );
}