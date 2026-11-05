import {
    ExperienceSection, ExperienceArticle, Aside , TrustFeature,
    Timeline, DetailSection,
    Comments, ExperienceMoreSection, Sidebar
} from "@/ui/pages/Experience";
import "@/ui/components/Layout/Footer/footer.css";

async function ExperiencePage() {
    return (
        <main className="w-full">
            <ExperienceSection>
                <Aside className="md:mt-0">
                    <Sidebar/>
                </Aside>
                <ExperienceArticle>
                    <DetailSection />
                    <TrustFeature />
                    <Comments />
                    <Timeline />
                </ExperienceArticle>
            </ExperienceSection>
            <ExperienceMoreSection />
        </main>
    );
}

export default ExperiencePage