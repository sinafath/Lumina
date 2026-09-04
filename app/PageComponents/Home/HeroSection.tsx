import Image from "next/image";
import ArrowButtonBig from "../../components/Buttons/ArrowButtonBig";
import Polygon from "../../components/Icons/Polygon";
import { SearchPanel } from "../../components/LuminaSections";
import ParagraphBig from "../../components/Paragraphs/ParagraphBig";
import H2 from "../../components/Titltes/H2";
import type { ReactNode } from "react";

type ChildrenProps = {
    children: ReactNode;
};

function HeroContainer({ children }: ChildrenProps) {
    return (
        <div className="flex w-full md:flex-row flex-col  justify-center border border-[#AAA] border-t-0 border-b-0 ">
            {children}
        </div>
    );
}

function HeroContentColumn({ children }: ChildrenProps) {
    return <div className="w-full">{children}</div>;
}

function HeroTextContent({ children }: ChildrenProps) {
    return (
        <div className="flex w-full md:border-e md:border-[#AAA]  flex-col items-start gap-3 p-3">
            {children}
        </div>
    );
}

function HeroImageColumn({ children }: ChildrenProps) {
    return (
        <div className="relative   flex w-full flex-col items-center justify-center gap-2.5 border-t border-[#AAA] p-3">
            {children}
        </div>
    );
}

function HeroImageFrame({ children }: ChildrenProps) {
    return <div className="h-36 md:h-full  w-full relative">{children}</div>;
}

function HeroImageControl({ children }: ChildrenProps) {
    return (
        <div className="absolute left-6 top-6 h-[25px] w-[25px] flex items-center justify-center">
            {children}
        </div>
    );
}

function HeroPlayButton({ children }: ChildrenProps) {
    return (
        <div className="rounded-[25px] border border-[#EBEBEA]  flex items-center justify-center w-full h-full">
            {children}
        </div>
    );
}

export function HeroSection() {
    return (
        <HeroContainer>
            <HeroContentColumn>
                <SearchPanel />
                <HeroTextContent>
                    <H2>
                        Discover<br />
                        Extraordinary <br />
                        Moments
                    </H2>
                    <ParagraphBig>
                        Experiences crafted for <br /> those who seek more
                    </ParagraphBig>
                    <ArrowButtonBig >
                        Explore Experiences
                    </ArrowButtonBig>
                </HeroTextContent>
            </HeroContentColumn>
            <HeroImageColumn>
                <HeroImageFrame>
                    <Image
                    src="/Image2.png"
                    fill
                    objectFit="cover"
                    alt="image 3"
                    />
                </HeroImageFrame>
                <HeroImageControl>
                    <HeroPlayButton>
                        <Polygon className="mt-0.5 ms-0.5" />
                    </HeroPlayButton>
                </HeroImageControl>
            </HeroImageColumn>
        </HeroContainer>
    );
}