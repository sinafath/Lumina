import { HeroSection, ImageHero, SearchPanel, AsSeenInSection, ExperienceSection, TravelerTrustMessage } from "./PageComponents/Home";
import FeaturedExperienceSection from "./PageComponents/Home/FeaturedExperienceSection/FeaturedExperienceSection";
import {
    HostForm,
    Testimonial,
    TrustFeature,
} from "./PageComponents/Home/LuminaSections";

export default function HomePage() {
    return (
        <main className="flex w-full flex-col items-center gap-5 mb-5  xl:gap-6 ">
            <section className="col w-full">
                <HeroSection image={<ImageHero />}>
                    <SearchPanel />
                </HeroSection>
                <AsSeenInSection />
                <TravelerTrustMessage />
            </section>
            <ExperienceSection />
            <FeaturedExperienceSection />
            <Testimonial />
            <TrustFeature />
            <HostForm />
        </main>
    );
}