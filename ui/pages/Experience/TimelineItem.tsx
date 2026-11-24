import { H3 } from "@/ui/components/Titltes/";
import { Description } from "@/ui/features/TrustFeatures";
import { TimeLineCard } from "@/ui/styles/Experience/Timeline";

type TimelineItemProps = {
  time: string;
  description: string;
};

function TimelineItem({ time, description }: TimelineItemProps) {
  return (
    <TimeLineCard>
      <H3 className="min-w-fit">{time}</H3>
      <Description>{description}</Description>
    </TimeLineCard>
  );
}

export default TimelineItem
