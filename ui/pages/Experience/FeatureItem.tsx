import { CheckIcon } from "@/ui/components/Icons";
import { Description, FeatureCard } from "@/ui/features/TrustFeatures";

type FeatureItemProps = {
  description: string;
};

function FeatureItem({ description }: FeatureItemProps) {
  return (
    <FeatureCard className="gap-4 xl:text-start xl:flex-row min-h-auto xl:gap-3">
      <CheckIcon className="lg:w-12 lg:h-12 shrink-0 fill-none" />
      <Description>{description}</Description>
    </FeatureCard>
  );
}

export default FeatureItem
