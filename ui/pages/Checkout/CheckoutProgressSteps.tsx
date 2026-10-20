import { headers } from "next/headers";
import ProgressSteps from "../../components/ProgressSteps/ProgressSteps";

const stepByPath: Record<string, number> = {
  "/checkout": 0,
  "/checkout/details": 1,
  "/checkout/payment": 2,
};

type CheckoutProgressStepsProps = {
  steps: string[];
};

async function CheckoutProgressSteps({ steps }: CheckoutProgressStepsProps) {
  const requestHeaders = await headers();
  const pathname = requestHeaders.get("x-pathname")?.split("?")[0] ?? "/";
  const currentStep = stepByPath[pathname] ?? 0;
  return <ProgressSteps steps={steps} currentStep={currentStep} />;
}

export default CheckoutProgressSteps;