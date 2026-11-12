

import { Input } from "@/ui/components/Input";
import { SimpleSearchPanelContainer } from "@/ui/features/SearchForm/SearchPanelContainer";

function OptionsButton() {

    return (
            <SimpleSearchPanelContainer className={"bg-transparent "}>
                <Input placeholder={"region"} />
            </SimpleSearchPanelContainer>

    )
}

export default OptionsButton