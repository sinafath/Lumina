"use client";

import { usePathname } from "next/navigation";
import ProgressSteps from "../../components/ProgressSteps/ProgressSteps";

const stepByPath: Record<string, number> = {
  "/checkout": 0,
  "/checkout/details": 1,
  "/checkout/payment": 2,
};

type CheckoutProgressStepsProps = {
  steps: string[];
};

function CheckoutProgressSteps({ steps }: CheckoutProgressStepsProps) {
  const pathname = usePathname();
  const currentStep = stepByPath[pathname];
  return <ProgressSteps steps={steps} currentStep={currentStep} />;
}

export default CheckoutProgressSteps;