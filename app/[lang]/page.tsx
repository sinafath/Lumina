import { Main } from "@/ui/components/Layout";
import {
    AsSeenIn, ExperienceSection,
    FeaturedExperienceSection, Hero,
    ImageHero, FormSearch,
    Testimonial, TravelerTrustMessage,
    TrustFeature
} from "@/ui/pages/Home";
import { Suspense } from "react";

function HomePage() {
    return (
        <Main>
            <Suspense>
                <section className="col w-full">
                    <Hero image={<ImageHero />}>
                        <FormSearch />
                    </Hero>
                    <AsSeenIn />
                    <TravelerTrustMessage />
                </section>
            </Suspense>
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