import { Input, Inputs, SearchPanelContainer,ArrowButtonSmall } from "./";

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