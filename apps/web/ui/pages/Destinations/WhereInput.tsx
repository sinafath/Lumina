
import Input from "@/ui/components/Input";
import InputWrapper from "./InputWrapper";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";

async function WhereInput() {
    const {
        dictionary: { destinations: { wherePlaceholder } },
    } = await getCurrentDictionary();
    return (
            <InputWrapper
                className={"bg-transparent xl:flex-col"}>
                <Input
                    name="where"
                    placeholder={wherePlaceholder}
                />
            </InputWrapper>
    );
}
;

export default WhereInput