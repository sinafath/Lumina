import {
    ExperienceContainer, ExperienceMain, SidebarWrapper, TrustFeature,
    Timeline, DetailSection,
    Comments, ExperienceSection, Sidebar
} from "@/ui/pages/Experience";
import { getCurrentDictionary } from "@/ui/i18n/dictionaries";

async function ExperiencePage() {
    const { dictionary } = await getCurrentDictionary();
    return (
        <div className="w-full">
            <ExperienceContainer>
                <SidebarWrapper className="md:mt-0">
                    <Sidebar labels={{
                        title: dictionary["experience.title"],
                        price: dictionary["experience.fromPrice"],
                        when: dictionary["common.when"],
                        guests: dictionary["common.guests"],
                        book: dictionary["experience.book"],
                    }} />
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