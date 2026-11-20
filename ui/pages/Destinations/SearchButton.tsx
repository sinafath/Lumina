
import { Input } from "@/ui/components/Input";
import { SimpleFormSearchContainer } from "@/ui/features/SearchForm/Forms";

function SearchButton() {
    return (
            <SimpleFormSearchContainer
                className={"bg-transparent xl:flex-col"}>
                <Input placeholder={"Where would you like to go?"} />
            </SimpleFormSearchContainer>
    );
}
;

export default SearchButton