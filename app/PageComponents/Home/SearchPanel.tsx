import ArrowButtonSmall from "@/app/components/Buttons/ArrowButtonSmall";
import { SearchOption, SearchOptions, SearchPanelContainer } from "./SearchPanel/index";

export function SearchPanel() {
    return (
        <SearchPanelContainer>
            <SearchOptions>
                {["Where", "When", "Guests"].map((label) => (
                    <SearchOption key={label} type="button">
                        {label}
                    </SearchOption>
                ))}
            </SearchOptions>
            <ArrowButtonSmall className="self-end">search</ArrowButtonSmall>
        </SearchPanelContainer>
    );
}

export default SearchPanel