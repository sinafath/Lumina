"use client";

import { Button } from "@/ui/components/Buttons";
import { FormAction } from "@/ui/components/Form/FormAction";
import Input from "@/ui/components/Input/Input";
import { Textarea } from "@/ui/components/Input";
import { submitCheckoutDetailsAction } from "@/actions/checkout/submit-checkout-details";
import { checkoutDetailsSchema } from "../schema/checkoutDetailsSchema";

function CheckoutDetailsForm({
  firstName,
  lastName,
  phoneNumber,
  specialRequests,
  submit,
  requiredField,
}: {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  specialRequests: string;
  submit: string;
  requiredField: string;
}) {
  const schema = checkoutDetailsSchema(requiredField);

  return (
    <FormAction
      schema={schema}
      action={submitCheckoutDetailsAction}
      className="flex flex-col gap-5"
    >
      <Input name="firstName" placeholder={firstName} aria-label={firstName} required />
      <Input name="lastName" placeholder={lastName} aria-label={lastName} required />
      <Input
        name="phoneNumber"
        type="tel"
        placeholder={phoneNumber}
        aria-label={phoneNumber}
        required
      />
      <Textarea
        name="specialRequests"
        placeholder={specialRequests}
        aria-label={specialRequests}
        required
      />
      <Button type="submit" hasArrowIcon>
        {submit}
      </Button>
    </FormAction>
  );
}

export default CheckoutDetailsForm;
