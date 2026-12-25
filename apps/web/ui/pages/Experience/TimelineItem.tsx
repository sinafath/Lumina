import { H3 } from "@/ui/components/Titles";
import { Description } from "@/web/ui/featureseatureseatures/TrustFeatures";
import { TimeLineCard } from "@/web/ui/styles/Experience/Timeline";

type TimelineItemProps = {
  time: string;
  description: string;
  timelineCount: number
};

function TimelineItem({ time, description, timelineCount }: TimelineItemProps) {
  return (
    <TimeLineCard className={timelineCount <= 2 ? `lg:border-e
                  lg:border-s
                lg:basis-1/2`: ""}>
      <H3 className="min-w-fit">{time}</H3>
      <Description>{description}</Description>
    </TimeLineCard>
  );
}

export default TimelineItem
