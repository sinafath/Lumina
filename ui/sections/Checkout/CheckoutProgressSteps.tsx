"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import ProgressSteps from "../../components/ProgressSteps/ProgressSteps";
import { stripLocale } from "../../lib/i18n/locales";

const stepByPath: Record<string, number> = {
  "/checkout": 0,
  "/checkout/details": 1,
  "/checkout/payment": 2,
};

type CheckoutProgressStepsProps = {
  steps: string[];
};

function Steps({ steps }: CheckoutProgressStepsProps) {
  const pathname = usePathname();
  const currentStep = stepByPath[stripLocale(pathname)] ?? 0;
  return <ProgressSteps steps={steps} currentStep={currentStep} />;
}

export default function CheckoutProgressSteps({ steps }: CheckoutProgressStepsProps) {
  return (
    <Suspense fallback={<ProgressSteps steps={steps} currentStep={0} />}>
      <Steps steps={steps} />
    </Suspense>
  );
}
