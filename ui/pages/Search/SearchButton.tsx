import { PureSmallArrow } from "@/ui/components/Icons";
import { Input } from "@/ui/components/Input";
import ButtonForm from "../../styles/Search/Search";
import { CloseButton, CloseRow, Inputs, SearchPanelContainer, MainButton, ToggleProvider } from "@/ui/features/SearchForm";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";


async function SearchButton() {
      const {
        dictionary: {
          experience: { searchSummary },
          common: { where, when, guests, search, },
        },
      } = await getCurrentDictionary();
    return (
        <ToggleProvider>
            <MainButton>
                {searchSummary}
                <PureSmallArrow className={"fill-primary-200"} />
            </MainButton>
            <SearchPanelContainer className={"xl:flex-col"}>
                <CloseRow>
                    <CloseButton />
                </CloseRow>
                <Inputs>
                    {[where, when, guests].map((label) => (
                        <Input key={label} placeholder={label} />
                    ))}
                </Inputs>
                <ButtonForm>{search}</ButtonForm>
            </SearchPanelContainer>
        </ToggleProvider>
    );
}

export default SearchButton;