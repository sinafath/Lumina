"use client";

import type { ReactNode } from "react";
import { FormAction } from "@/ui/components/Form/FormAction";
import { submitCheckoutDetailsAction } from "@/actions/checkout/submit-checkout-details";
import { checkoutDetailsSchema } from "../schema/checkoutDetailsSchema";

function CheckoutDetailsForm({
  children,
  requiredField,
}: {
  children: ReactNode;
  requiredField: string;
}) {
  return (
    <FormAction
      schema={checkoutDetailsSchema(requiredField)}
      action={submitCheckoutDetailsAction}
      className="flex flex-col gap-5"
    >
      {children}
    </FormAction>
  );
}

export default CheckoutDetailsForm;
