
import Input from "@/ui/components/Input";
import InputWrapper from "./InputWrapper";

function WhereInput() {
    return (
            <InputWrapper
                className={"bg-transparent xl:flex-col"}>
                <Input
                    name="where"
                    placeholder="Where would you like to go?"
                />
            </InputWrapper>
    );
}
;

export default WhereInput