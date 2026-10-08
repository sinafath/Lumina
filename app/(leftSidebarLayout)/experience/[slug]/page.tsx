import { ExperienceContainer, ExperienceMain,LeftSideBar, TrustFeature, Timeline, DetailSection, Comments, ExperienceSection, Sidebar } from "@/ui/pages/Experience";

function ExperiencePage() {
    return (
        <div className="w-full">
            <ExperienceContainer>
                <LeftSideBar className="  md:mt-0">
                    <Sidebar />
                </LeftSideBar>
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