import { Main } from "@/ui/components/Layout";
import {
    AsSeenIn, ExperienceItem, ExperienceSection,
    FeaturedCategoryItem, FeaturedCategorySection, Hero,
    VideoHero, HomeSearchForm,
    Testimonial, TravelerTrustMessage,
    TrustFeature
} from "@/ui/pages/Home";
import { getFeaturedCategories, getLatestExperiences } from "@/database/repositories";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";

async function HomePage() {
    const locale = await getCurrentLocale();
    const experiences = await getLatestExperiences(locale);
    const featuredCategories = await getFeaturedCategories(locale);
    return (
        <Main>
            <section className="col w-full">
                <Hero image={<VideoHero />}>
                    <HomeSearchForm />
                </Hero>
                <AsSeenIn />
                <TravelerTrustMessage />
            </section>
            <ExperienceSection>
                {experiences.map((experience, key) => (
                    <ExperienceItem key={key} {...experience} />
                ))}
            </ExperienceSection>
            <FeaturedCategorySection>
                {featuredCategories.map((category) => (
                    <FeaturedCategoryItem key={category.id} {...category} />
                ))}
            </FeaturedCategorySection>
            <div className="w-full flex flex-col lg:flex-row gap-5">
                <Testimonial />
                <TrustFeature />
            </div>
        </Main>
    );
}

export default HomePage