

import { PureSmallArrow } from "@/ui/components/Icons";
import { Input } from "@/ui/components/Input";
import { CloseButton, CloseRow, Inputs, MainButton, SearchPanelContainer, ToggleProvider } from "@/ui/features/SearchForm";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";


async function OptionsButton() {

  const {
    dictionary: {
      experience: { searchSummary },
      common: { where, when, guests, search, moreOptions, price, experienceType },
    },
  } = await getCurrentDictionary();
    return (
        <ToggleProvider>
            <MainButton
                className={`border-gray-400 bg-primary-200
                  text-black `}>
                {moreOptions}
                <PureSmallArrow className={"fill-black"} />
            </MainButton>
            <SearchPanelContainer className={"py-3 bg-primary-200"}>
                <CloseRow className="justify-between mb-3 flex-row"  >
                    <h3 className="text-lg text-black md:text-xl">{moreOptions}</h3>
                    <CloseButton IconClassName="stroke-black" />
                </CloseRow>
                <Inputs>
                    {[price, experienceType].map((label) => (
                        <Input
                            theme="dark"
                            key={label} placeholder={label} />
                    ))}
                </Inputs>
            </SearchPanelContainer>
        </ToggleProvider>
    )
}

export default OptionsButton