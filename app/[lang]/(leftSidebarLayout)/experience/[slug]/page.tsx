import {
    ExperienceContainer, ExperienceMain, SidebarWrapper, TrustFeature,
    Timeline, DetailSection,
    Comments, ExperienceSection, Sidebar
} from "@/ui/pages/Experience";

async function ExperiencePage() {
    return (
        <div className="w-full">
            <ExperienceContainer>
                <SidebarWrapper className="md:mt-0">
                    <Sidebar/>
                </SidebarWrapper>
                <ExperienceMain>
                    <DetailSection />
                    <TrustFeature />
                    <Comments />
                    <Timeline />
                </ExperienceMain>
            </ExperienceContainer>
            <ExperienceSection />
        </div>
    );
}

export default ExperiencePage