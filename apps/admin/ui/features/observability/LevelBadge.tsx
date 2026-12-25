import { cn } from "cn";
import { Badge } from "@/ui/components/Base/badge";

const levelStyles: Record<string, string> = {
  debug: "border-gray-500/40 bg-gray-500/10 text-gray-300",
  info: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  warn: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  error: "border-red-500/40 bg-red-500/10 text-red-300",
  fatal: "border-red-700 bg-red-700/30 text-red-200",
};

type LevelBadgeProps = {
  level: string;
  className?: string;
};

function LevelBadge({ level, className }: LevelBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "uppercase",
        levelStyles[level] ?? levelStyles.info,
        className,
      )}
    >
      {level}
    </Badge>
  );
}

export default LevelBadge;
