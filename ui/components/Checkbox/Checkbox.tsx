import { Checkbox as CheckboxBase } from "@/ui/shadcn/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/ui/shadcn/field";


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