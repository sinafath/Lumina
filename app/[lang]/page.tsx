import { Main } from "@/ui/components/Layout";
import {
    AsSeenIn, ExperienceItem, ExperienceSection,
    FeaturedExperienceSection, Hero,
    ImageHero, FormSearchPage,
    Testimonial, TravelerTrustMessage,
    TrustFeature
} from "@/ui/pages/Home";
import { getLatestExperiences } from "@/database/repositories";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";

async function HomePage() {
    const experiences = await getLatestExperiences(await getCurrentLocale());
    return (
        <Main>
            <section className="col w-full">
                <Hero image={<ImageHero />}>
                    <FormSearchPage/>
                </Hero>
                <AsSeenIn />
                <TravelerTrustMessage />
            </section>
            <ExperienceSection>
                {experiences.map((experience, key) => (
                    <ExperienceItem key={key} {...experience} />
                ))}
            </ExperienceSection>
            <FeaturedExperienceSection />
            <div className="w-full flex flex-col lg:flex-row gap-5">
                <Testimonial />
                <TrustFeature />
            </div>
        </Main>
    );
}

export default HomePage