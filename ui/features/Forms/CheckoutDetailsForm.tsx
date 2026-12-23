"use client";

import { use, type ReactNode } from "react";
import type { DefaultValues } from "react-hook-form";
import type { z } from "zod";
import { FormAction } from "@/ui/components/Form/FormAction";
import { submitCheckoutDetailsAction } from "@/actions/checkout/submit-checkout-details";
import { checkoutDetailsSchema } from "../../../database/schema/checkoutDetailsSchema";
import { useLocale } from "@/ui/lib/hooks/useLocale";

type CheckoutDetailsValues = z.infer<ReturnType<typeof checkoutDetailsSchema>>;

function CheckoutDetailsForm({
  children,
  searchUrl,
  initialValues,
}: {
  children: ReactNode;
  searchUrl: string;
  initialValues?: DefaultValues<CheckoutDetailsValues>;
}) {
  const locale =useLocale()
  const schema = use(checkoutDetailsSchema(locale))
  return (
    <FormAction
      schema={schema}
      initialValues={initialValues}
      action={submitCheckoutDetailsAction.bind(null, searchUrl)}
      className="flex flex-col gap-5"
    >
      {children}
    </FormAction>
  );
}

export default CheckoutDetailsForm;
