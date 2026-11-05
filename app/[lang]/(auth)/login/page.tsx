
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import Image from "next/image";



async function LoginPage() {
    const { dictionary } = await getCurrentDictionary();

    return (<div className="flex flex-col sm:flex-row sm:p-4 justify-center sm:overflow-hidden items-center h-full border border-[#AAA] border-t-0 w-full relative">
        <div className="p-3 mb-3 sm:p-4 sm:mb-0 h-full w-full sm:absolute overflow-hidden">
            <div className="sm:h-full w-full relative h-49.5 overflow-hidden">
                <Image
                    fill
                    objectFit="cover"
                    src="/bart-ros-4rrexf-JVWY-unsplash.jpg"
                    className="shrink-0 w-full h-full"
                    alt="jed-villejo-4SByp8kIoOE-unsplash 1"
                />
            </div>
        </div>
        <div className="flex w-full sm:w-95 p-3 sm:p-4 flex-col z-10 items-start gap-5 shrink-0 border-t sm:border border-[#AAA] bg-[#000]">
            <div className="flex flex-col items-start gap-1 sm:gap-2 w-fit">
                <p className="text-[#FFF] font-googleSans text-[28px] w-fit">
                    Sign in to Lumina
                </p>
                <p className="text-[#D5D5D5] font-googleSans text-base">
                    Access your bookings, wishlist, and curated recommendations
                </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:gap-4 w-full">
                <div className="flex flex-col items-start gap-2 sm:gap-3 w-full">
                    <div className="flex pb-2 flex-col items-start gap-5 w-full">
                        <div className="flex flex-col items-start w-full">
                            <div className="flex pb-2 items-end border-b border-b-[#AAA] w-full">
                                <p className="text-[#EBEBEA] font-googleSans text-base w-fit">
                                    Email{" "}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col items-start w-full">
                            <div className="flex pb-2 items-end border-b border-b-[#AAA] w-full">
                                <p className="text-[#EBEBEA] font-googleSans text-base w-fit">
                                    Password
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between items-start w-full">
                        <button className="cursor-pointer text-nowrap flex justify-center items-center gap-2 w-fit">
                            <div className="border border-[#EBEBEA] w-5 h-5"></div>
                            <p className="text-[#EBEBEA] font-googleSans text-base w-fit">
                                Remember me
                            </p>
                        </button>
                        <p className="text-[#F3C95E] font-googleSans text-base w-fit">
                            Forgot password?
                        </p>
                    </div>
                    <button className="cursor-pointer text-nowrap flex py-2 px-2 sm:px-3 justify-center items-center gap-2 rounded bg-[#F3C95E] w-full">
                        <p className="text-[#1B1B1B] font-googleSans text-lg w-fit">
                            Sign In
                        </p>
                        <svg
                            width="45"
                            height="15"
                            viewBox="0 0 45 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-11 relative "
                        >
                            <path
                                d="M0 7.36377L0 8.36377H44V7.36377V6.36377H0L0 7.36377ZM44.7071 8.07088C45.0976 7.68035 45.0976 7.04719 44.7071 6.65666L38.3431 0.292702C37.9526 -0.0978227 37.3195 -0.0978227 36.9289 0.292702C36.5384 0.683226 36.5384 1.31639 36.9289 1.70692L42.5858 7.36377L36.9289 13.0206C36.5384 13.4111 36.5384 14.0443 36.9289 14.4348C37.3195 14.8254 37.9526 14.8254 38.3431 14.4348L44.7071 8.07088Z"
                                fill="#1B1B1B"
                            />
                        </svg>
                    </button>
                </div>
                <div className="flex items-center gap-2 w-full">
                    <div className="flex flex-col items-start gap-6 w-full">
                        <button className="cursor-pointer text-nowrap flex p-3 justify-center items-center border border-[#666] w-full">
                            <p className="text-[#EBEBEA] font-googleSans text-base w-fit">
                                {" "}
                                Google
                            </p>
                        </button>
                    </div>
                    <button className="cursor-pointer text-nowrap flex p-3 justify-center items-center border border-[#666] w-full">
                        <p className="text-[#EBEBEA] font-googleSans text-base w-fit">
                            {" "}
                            phone number
                        </p>
                    </button>
                </div>
                <p className="font-googleSans text-base w-fit">
                    Don’t have an account? <span className="text-[#F3C95E] font-googleSans text-base w-fit">Create one</span>
                </p>
            </div>
        </div>
    </div>
    );
}

export default LoginPage