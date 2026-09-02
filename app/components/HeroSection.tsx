import Polygon from "./Icons/Polygon";


export function HeroSection() {
    return (
        <div className="flex w-full flex-col items-start justify-center border border-[#AAA] border-t-0">
            <div className="flex w-full flex-col items-start gap-3 p-3">
                <p className="max-w-full text-3xl leading-tight text-white sm:text-4xl">
                    Discover<br/>
                     Extraordinary <br/>
                      Moments
                </p>
                <p className="max-w-full text-lg leading-tight text-[#EBEBEA] sm:text-xl">
                    Experiences crafted for <br/> those who seek more
                </p>
                <button className="flex max-w-full cursor-pointer flex-wrap items-center justify-center gap-2 rounded-lg bg-[#E8C670] text-[#1A1A1A] px-2 py-3 text-base text-[#1A1A1A]">
                        Explore Experiences
                    <svg
                        width="45"
                        height="15"
                        viewBox="0 0 45 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-11 relative "
                    >
                        <path
                            d="M44.7071 8.07106C45.0976 7.68054 45.0976 7.04737 44.7071 6.65685L38.3431 0.292885C37.9526 -0.0976396 37.3195 -0.0976396 36.9289 0.292885C36.5384 0.683409 36.5384 1.31657 36.9289 1.7071L42.5858 7.36395L36.9289 13.0208C36.5384 13.4113 36.5384 14.0445 36.9289 14.435C37.3195 14.8255 37.9526 14.8255 38.3431 14.435L44.7071 8.07106ZM0 7.36395L0 8.36395H44V7.36395V6.36395H0L0 7.36395Z"
                            fill="#1A1A1A"
                        />
                    </svg>
                </button>
            </div>
            <div className="relative flex w-full flex-col items-center justify-center gap-2.5 border-t border-[#AAA] p-3">
                <img
                    src="./Image3.png"
                    className="h-36 w-full object-cover sm:h-44"
                    alt="image 3"
                />
                <div className="absolute left-6 top-6 h-[25px] w-[25px] flex items-center justify-center">
                         <div className="rounded-[25px] border border-[#EBEBEA] flex items-center justify-center w-full h-full">
                            <Polygon/>
                         </div>
 
                </div>
            </div>
        </div>
    );
}