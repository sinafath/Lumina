import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/ui/components/Base/table";
import type { ObservabilityEventRecord } from "@/database/repositories/observability";
import type { Dictionary, Locale } from "@/ui/lib/i18n/dictionaries";
import LevelBadge from "./LevelBadge";

type EventsTableProps = {
  events: ObservabilityEventRecord[];
  locale: Locale;
  labels: Dictionary["admin"]["table"];
  durationLabel: string;
  emptyLabel: string;
  traceBaseHref: string;
  showMetadata?: boolean;
};

function formatDate(value: Date, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "short",
    timeStyle: "medium",
  }).format(value);
}

function formatMetadata(metadata: ObservabilityEventRecord["metadata"]) {
  if (metadata === null || metadata === undefined) {
    return "-";
  }

  try {
    return JSON.stringify(metadata);
  } catch {
    return "-";
  }
}

function EventsTable({
  events,
  locale,
  labels,
  durationLabel,
  emptyLabel,
  traceBaseHref,
  showMetadata = false,
}: EventsTableProps) {
  if (events.length === 0) {
    return <p className="text-gray-400">{emptyLabel}</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{labels.time}</TableHead>
          <TableHead>{labels.level}</TableHead>
          <TableHead>{labels.message}</TableHead>
          <TableHead>{labels.module}</TableHead>
          <TableHead>{labels.operation}</TableHead>
          <TableHead>{labels.route}</TableHead>
          <TableHead>{labels.user}</TableHead>
          <TableHead>{labels.trace}</TableHead>
          <TableHead>{labels.duration}</TableHead>
          {showMetadata && <TableHead>{labels.metadata}</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {events.map((event) => (
          <TableRow key={event.id}>
            <TableCell>{formatDate(event.createdAt, locale)}</TableCell>
            <TableCell>
              <LevelBadge level={event.level} />
            </TableCell>
            <TableCell className="max-w-[24rem] whitespace-normal break-words">
              {event.message}
            </TableCell>
            <TableCell>{event.module ?? "-"}</TableCell>
            <TableCell>{event.operation ?? "-"}</TableCell>
            <TableCell className="max-w-[16rem] whitespace-normal break-all">
              {event.route ?? "-"}
            </TableCell>
            <TableCell>{event.userId ?? "-"}</TableCell>
            <TableCell>
              {event.traceId ? (
                <Link
                  className="text-primary-200 underline"
                  href={`${traceBaseHref}?traceId=${encodeURIComponent(event.traceId)}`}
                >
                  {event.traceId}
                </Link>
              ) : (
                "-"
              )}
            </TableCell>
            <TableCell>
              {event.duration !== null
                ? `${event.duration} ${durationLabel}`
                : "-"}
            </TableCell>
            {showMetadata && (
              <TableCell className="max-w-[20rem] whitespace-normal break-all font-mono text-xs">
                {formatMetadata(event.metadata)}
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default EventsTable;
