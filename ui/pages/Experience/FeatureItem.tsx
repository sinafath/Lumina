import { CheckIcon, PiIcons } from "@/ui/components/Icons";
import { Description, FeatureCard } from "@/ui/features/TrustFeatures";

type FeatureItemProps = {
  description: string;
  icon?: keyof typeof PiIcons;
};

function FeatureItem({ description, icon }: FeatureItemProps) {
  const IconComponent = icon ? PiIcons[icon] : CheckIcon;
  return (
    <FeatureCard className="gap-4 xl:text-start xl:flex-row min-h-auto xl:gap-3">
      <IconComponent className="h-7.5 w-7.5  stroke-white lg:w-12 lg:h-12 shrink-0 fill-none" />
      <Description>{description}</Description>
    </FeatureCard>
  );
}

export default FeatureItem
