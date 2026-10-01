import { TrustFeature } from "@/pageComponents/Experience";
import { Container } from "@/pageComponents/Home/Hero";

export default function HomePage() {
    return (
        <div className=" flex flex-col-reverse  w-full xl:py-5 items-center xl:items-start gap-5 xl:flex-row">
            <nav className="w-full xl:flex-[1_1_0%] 
             md:flex md:flex-row xl:flex-col md:gap-4 md:mt-5 xl:mt-0">
           44
            </nav>
            <main className="flex flex-col w-full mt-5 xl:flex-[2_1_0%]">
                <TrustFeature />
            </main>
        </div>
    );
}