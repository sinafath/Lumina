import { SearchPanelContainer } from ".";
import { Input,Inputs } from "@/ui/components/Input";
import ArrowButtonSmall from "@/ui/components/Buttons/ArrowButtonSmall";

export function SearchPanel() {
    return (
        <SearchPanelContainer>
            <Inputs>
                {["Where", "When", "Guests"].map((label) => (
                    <Input key={label} placeholder={label}/>
                ))}
            </Inputs>
            <ArrowButtonSmall className="self-end">search</ArrowButtonSmall>
        </SearchPanelContainer>
    );
}

export default SearchPanel