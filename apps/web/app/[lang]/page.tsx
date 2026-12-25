import { Footer, Links } from "@/web/ui/Layout";
import HostForm from "@/web/ui/Layout/Footer/HostForm";
import {
    AsSeenIn, ExperienceItem, ExperienceSection,
    FeaturedCategoryItem, FeaturedCategorySection, Hero,
    VideoHero, FormSearch,
    Testimonial, TravelerTrustMessage,
    TrustFeature
} from "@/web/ui/pages/Home";
import { getFeaturedCategories, getLatestExperiences } from "@/database/services";
import { getCurrentLocale, getDictionary, hasLocale } from "@/shared/i18n/dictionaries";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Main from "@/web/ui/pages/Home/Main";


export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const { metadata: { pages: { home } } } = await getDictionary(lang);
    return home;
}

async function HomePage() {
    const locale = await getCurrentLocale();
    const experiences = await getLatestExperiences(locale);
    const featuredCategories = await getFeaturedCategories(locale);
    return (
        <>
            <Main>
                <section className="col w-full">
                    <Hero image={<VideoHero />}>
                        <FormSearch />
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
            <Footer>
                <HostForm />
                <Links />
            </Footer>
        </>
    );
}

export default HomePage