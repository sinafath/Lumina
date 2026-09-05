import {
    AsSeenInSection,
    CarouselDots,
    ExperienceCard,
    HostForm,
    Testimonial,
    TrustFeature,
} from "./PageComponents/Home/LuminaSections";
import SearchPanel from "./PageComponents/Home/SearchPanel";
import HeroSection from "./PageComponents/Home/HeroSection/HeroSection";
import ImageHero from "./PageComponents/Home/ImageHero/ImageHero";

export default function HomePage() {
    return (
        <main className="flex w-full flex-col items-center gap-5 mb-5  xl:gap-6 ">
            <div className="col w-full">
                <HeroSection image= {<ImageHero/>}>
                    <SearchPanel />
                </HeroSection>
                <AsSeenInSection />
            </div>
            <section className="w-full">
                <div className="w-full">
                    <ExperienceCard
                        title="Private Sunset Yacht"
                        details="Dubai • 4 hours"
                        rating="★ 4.98 (33)"
                        image="/Ameinshareef77hlih5xlq_igunsplash1.png"
                    />
                    <CarouselDots />
                </div>
                <div className="mt-5 w-full">
                    <ExperienceCard
                        title="Exclusive Events"
                        details="The world's most sought-after moments."
                        action="more"
                        image="/Jedvillejo4sbyp8kiooeunsplash1.png"
                    />
                    <CarouselDots />
                </div>
            </section>
            <Testimonial />
            <TrustFeature />
            <HostForm />
        </main>
    );
}