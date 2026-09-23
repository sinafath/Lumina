import { Hero, ImageHero, SearchPanel, AsSeenIn, ExperienceSection, TravelerTrustMessage, Testimonial, FeaturedExperienceSection, TrustFeature } from "../PageComponents/Home";

export default function HomePage() {
    return (
        <>
            <section className="col w-full">
                <Hero image={<ImageHero />}>
                    <SearchPanel />
                </Hero>
                <AsSeenIn />
                <TravelerTrustMessage />
            </section>
            <ExperienceSection />
            <FeaturedExperienceSection />
            <div className="w-full flex flex-col lg:flex-row gap-5">
                <Testimonial />
                <TrustFeature />
            </div>
        </>
    );
}