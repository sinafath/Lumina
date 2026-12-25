"use client";

import {  useMemo, type ReactNode } from "react";
import type { DefaultValues } from "react-hook-form";
import type { z } from "zod";
import { FormAction } from "@/ui/components/Form/FormAction";
import { submitCheckoutDetailsAction } from "@/web/actions/checkout/submit-checkout-details";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";
import { checkoutDetailsSchema } from "@/database/lib/schema/checkoutDetailsSchema";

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
  const { dictionary } = useDictionary()
  const schema = useMemo(
    () => checkoutDetailsSchema(dictionary),
    [dictionary],
  );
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
