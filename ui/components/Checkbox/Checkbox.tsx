import { Checkbox as CheckboxBase } from "@/ui/components/Base/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/ui/components/Base/field";


type CheckboxProps = { label?: string };
function Checkbox({ label }: CheckboxProps) {
    return (
        <FieldGroup className="me-auto w-full">
            <Field className="gap-2" orientation="horizontal">
                <CheckboxBase id="terms-checkbox-basic" name="terms-checkbox-basic" />
                <FieldLabel className="text-sm" htmlFor="terms-checkbox-basic">
                    {label}
                </FieldLabel>
            </Field>
        </FieldGroup>
    )
}

export default Checkbox