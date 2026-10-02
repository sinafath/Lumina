import { TrustFeature } from "@/pageComponents/Experience";
import {LeftSideBar} from "@/components/Layout";
import { ExperienceContainer, ExperienceMain } from "@/pageComponents/Experience/Layout";

function ExperiencePage() {
    return (
        <ExperienceContainer>
            <LeftSideBar className=" mt-5">44</LeftSideBar>
            <ExperienceMain>
                <TrustFeature/>
            </ExperienceMain>
        </ExperienceContainer>
    );
}

export default ExperiencePage