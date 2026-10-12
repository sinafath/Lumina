import { Input,Inputs } from "@/ui/components/Input";
import { SearchPanelContainerHome } from "@/ui/features/SearchForm/SearchPanelContainer";
import ArrowButton from "@/ui/components/Buttons/ArrowButton";

export function SearchPanel() {
    return (
        <SearchPanelContainerHome>
            <Inputs>
                {["Where", "When", "Guests"].map((label) => (
                    <Input key={label} placeholder={label}/>
                ))}
            </Inputs>
            <ArrowButton  className="self-end">search</ArrowButton>
        </SearchPanelContainerHome>
    );
}

export default SearchPanel