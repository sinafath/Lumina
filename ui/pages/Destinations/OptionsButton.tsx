

import { Input } from "@/ui/components/Input";
import { SimpleFormSearchContainer } from "@/ui/features/SearchForm/Forms";

function OptionsButton() {

    return (
            <SimpleFormSearchContainer className={"bg-transparent "}>
                <Input placeholder={"region"} />
            </SimpleFormSearchContainer>

    )
}

export default OptionsButton