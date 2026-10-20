import {
    AsSeenIn, ExperienceSection,
    FeaturedExperienceSection, Hero,
    ImageHero, SearchPanel,
    Testimonial, TravelerTrustMessage,
    TrustFeature
} from "@/ui/pages/Home";

 function HomePage() {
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

export default HomePage