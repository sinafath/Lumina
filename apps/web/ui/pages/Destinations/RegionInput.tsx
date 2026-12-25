
import Select from "@/ui/components/Select/Select";
import InputWrapper from "./InputWrapper";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";

type RegionInputProps = {
    items: { label: string; value: string }[];
};

async function RegionInput({ items }: RegionInputProps) {
    const {
        dictionary: { destinations: { anyRegion } },
    } = await getCurrentDictionary();
    return (
            <InputWrapper className={"bg-transparent "}>
                <Select
                    name="region"
                    placeholder={anyRegion}
                    items={[
                        { label: anyRegion, value: "none" },
                        ...items,
                    ]}
                />
            </InputWrapper>
    )
}

export default RegionInput