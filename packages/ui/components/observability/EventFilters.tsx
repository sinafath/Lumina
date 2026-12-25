import { Button } from "@/ui/components/Base/button";
import { Input } from "@/ui/components/Base/input";
import { LinkButton } from "@/ui/components/Base/link";
import { OBSERVABILITY_LEVELS } from "@/database/repositories/observability";
import type { Dictionary } from "@/ui/lib/i18n/dictionaries";

type EventFiltersProps = {
  labels: Dictionary["admin"]["filters"];
  levels?: readonly string[];
  current: {
    level?: string;
    module?: string;
    search?: string;
  };
  showLevel?: boolean;
};

function EventFilters({
  labels,
  levels = OBSERVABILITY_LEVELS,
  current,
  showLevel = true,
}: EventFiltersProps) {
  return (
    <form
      method="get"
      className="flex flex-wrap items-end gap-3 border border-gray-400 bg-gray-900 p-3"
    >
      {showLevel && (
        <label className="flex flex-col gap-1 text-xs text-gray-400">
          {labels.level}
          <select
            name="level"
            defaultValue={current.level ?? ""}
            className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm text-white outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">{labels.allLevels}</option>
            {levels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="flex flex-col gap-1 text-xs text-gray-400">
        {labels.module}
        <Input
          name="module"
          defaultValue={current.module ?? ""}
          className="w-40"
        />
      </label>
      <label className="flex flex-col gap-1 text-xs text-gray-400">
        {labels.search}
        <Input
          name="search"
          defaultValue={current.search ?? ""}
          placeholder={labels.searchPlaceholder}
          className="w-64"
        />
      </label>
      <Button type="submit">{labels.apply}</Button>
      <LinkButton href="?" variant="ghost">
        {labels.clear}
      </LinkButton>
    </form>
  );
}

export default EventFilters;
