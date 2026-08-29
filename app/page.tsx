import { Header } from "./layout/Header";
import {
    AsSeenInSection,
    CarouselDots,
    ExperienceCard,
    Footer,
    Hero,
    HostForm,
    SearchPanel,
    Testimonial,
    TrustFeature,
} from "./components/LuminaSections";
import { HeroSection } from "./components/HeroSection";

export default function Iphone161() {
    return (
        <>
            <div className="col w-full">
                <Header />
                <SearchPanel />
                <HeroSection />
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
            <Footer />
        </>
    );
}