import CarouselDots from "@/app/components/CarouselDots/CarouselDots";

 function AsSeenInSection() {
    return (
        <>
            <div className="relative flex w-full flex-col items-start border border-[#AAA]">
                <div className="flex h-[43px] w-full cursor-pointer items-center justify-center overflow-hidden px-3 text-center text-lg text-white">
                    As seen in
                </div>
                <div className="flex h-[43px] w-full items-start">
                    <div className="flex h-full w-full items-center justify-center rounded-sm bg-[#1A1A1A] px-4">
                        <img
                            src="/Image 6.png"
                            className="w-[94px] h-6 max-w-none"
                            alt="image 6"
                        />
                    </div>
                </div>
                <div className="flex w-full items-center justify-center">
                  <CarouselDots />
                </div>
            </div>
            <div className="flex min-h-[43px] w-full items-center justify-center overflow-hidden border-x border-b border-[#AAA] px-3 py-2 text-center text-base">
                Trusted by <span className="mx-1 text-[#F4B942]">12,000+</span> discerning travelers
            </div>
        </>
    );
}
export default AsSeenInSection