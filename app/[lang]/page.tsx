import { Main } from "@/ui/components/Layout";
import {
    AsSeenIn, ExperienceSection,
    FeaturedExperienceSection, Hero,
    ImageHero, FormSearchPage,
    Testimonial, TravelerTrustMessage,
    TrustFeature
} from "@/ui/pages/Home";

function HomePage() {
    return (
        <Main>
            <section className="col w-full">
                <Hero image={<ImageHero />}>
                    <FormSearchPage/>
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
        </Main>
    );
}

export default HomePage