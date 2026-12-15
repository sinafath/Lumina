"use client";

import type { ReactNode } from "react";
import type { DefaultValues } from "react-hook-form";
import type { z } from "zod";
import { FormAction } from "@/ui/components/Form/FormAction";
import { submitCheckoutDetailsAction } from "@/actions/checkout/submit-checkout-details";
import { checkoutDetailsSchema } from "../../../database/schema/checkoutDetailsSchema";

type CheckoutDetailsValues = z.infer<ReturnType<typeof checkoutDetailsSchema>>;

function CheckoutDetailsForm({
  children,
  requiredField,
  searchUrl,
  initialValues,
}: {
  children: ReactNode;
  requiredField: string;
  searchUrl: string;
  initialValues?: DefaultValues<CheckoutDetailsValues>;
}) {
  return (
    <FormAction
      schema={checkoutDetailsSchema(requiredField)}
      initialValues={initialValues}
      action={submitCheckoutDetailsAction.bind(null, searchUrl)}
      className="flex flex-col gap-5"
    >
      {children}
    </FormAction>
  );
}

export default CheckoutDetailsForm;
