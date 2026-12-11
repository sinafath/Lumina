"use client";

import type { ReactNode } from "react";
import { FormAction } from "@/ui/components/Form/FormAction";
import { submitCheckoutDetailsAction } from "@/actions/checkout/submit-checkout-details";
import { checkoutDetailsSchema } from "../schema/checkoutDetailsSchema";

function CheckoutDetailsForm({
  children,
  requiredField,
  searchUrl,
}: {
  children: ReactNode;
  requiredField: string;
  searchUrl: string;
}) {
  return (
    <FormAction
      schema={checkoutDetailsSchema(requiredField)}
      action={submitCheckoutDetailsAction.bind(null, searchUrl)}
      className="flex flex-col gap-5"
    >
      {children}
    </FormAction>
  );
}

export default CheckoutDetailsForm;
