
import Select from "@/ui/components/Select/Select";
import InputWrapper from "./InputWrapper";

type RegionInputProps = {
    items: { label: string; value: string }[];
};

function RegionInput({ items }: RegionInputProps) {
    return (
            <InputWrapper className={"bg-transparent "}>
                <Select
                    name="region"
                    placeholder="Any region"
                    items={[
                        { label: "Any region", value: "none" },
                        ...items,
                    ]}
                />
            </InputWrapper>
    )
}

export default RegionInput