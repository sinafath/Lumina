import { Input,Inputs } from "@/ui/components/Input";
import { SearchPanelContainerHome } from "@/ui/features/SearchForm/SearchPanelContainer";
import ArrowButton from "@/ui/components/Buttons";
import { getCurrentDictionary } from "@/ui/i18n/dictionaries";

export async function SearchPanel() {
    const { dictionary } = await getCurrentDictionary();
    const labels = [
        dictionary["common.where"],
        dictionary["common.when"],
        dictionary["common.guests"],
    ];

    return (
        <SearchPanelContainerHome>
            <Inputs>
                {labels.map((label) => (
                    <Input key={label} placeholder={label}/>
                ))}
            </Inputs>
            <ArrowButton className="self-end">{dictionary["common.search"]}</ArrowButton>
        </SearchPanelContainerHome>
    );
}

export default SearchPanel