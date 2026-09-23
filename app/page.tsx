import { HeroSection, ImageHero, SearchPanel, AsSeenInSection, ExperienceSection, TravelerTrustMessage, Testimonial, FeaturedExperienceSection, TrustFeature } from "./PageComponents/Home";
import {
    HostForm,
} from "./PageComponents/Home/HostSection/HostSection";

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
            <div className="w-full flex flex-col lg:flex-row gap-5">
                <Testimonial />
                <TrustFeature />
            </div>
            <HostForm />
        </main>
    );
}