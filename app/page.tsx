import { HeroSection, ImageHero, SearchPanel, AsSeenInSection, ExperienceSection, TravelerTrustMessage } from "./PageComponents/Home";
import {
    CarouselDots,
    ExperienceCard,
    HostForm,
    Testimonial,
    TrustFeature,
} from "./PageComponents/Home/LuminaSections";

export default function HomePage() {
    return (
        <main className="flex w-full flex-col items-center gap-5 mb-5  xl:gap-6 ">
            <div className="col w-full">
                <HeroSection image={<ImageHero />}>
                    <SearchPanel />
                </HeroSection>
                <AsSeenInSection />
                <TravelerTrustMessage />
            </div>
            <ExperienceSection />
            <ExperienceSection />
            <section className="w-full">
                  <ExperienceCard
                        title="Exclusive Events"
                        details="The world's most sought-after moments."
                        action="more"
                        image="/Jedvillejo4sbyp8kiooeunsplash1.png"
                    />
                    <CarouselDots />
            </section>
            <Testimonial />
            <TrustFeature />
            <HostForm />
        </main>
    );
}