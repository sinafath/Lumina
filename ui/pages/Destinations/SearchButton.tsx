
import { Input } from "@/ui/components/Input";
import { SimpleSearchPanelContainer } from "@/ui/features/SearchForm/SearchPanelContainer";

function SearchButton() {
    return (
            <SimpleSearchPanelContainer
                className={"bg-transparent xl:flex-col"}>
                <Input placeholder={"Where would you like to go?"} />
            </SimpleSearchPanelContainer>
    );
}
;

export default SearchButton