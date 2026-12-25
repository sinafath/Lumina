import { Suspense } from "react";
import Link from "next/link";
import {
  listTraceEvents,
  listTraces,
} from "@/database/repositories/observability";
import {
  getCurrentDictionary,
  getCurrentLocale,
} from "@/ui/lib/i18n/dictionaries";
import {
  parseObservabilityQuery,
  type ObservabilitySearchParams,
} from "@/ui/lib/adapter/observabilityQuery";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H2, H3 } from "@/ui/components/Titles";
import { LinkButton } from "@/ui/components/Base/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/ui/components/Base/table";
import EventsTable from "@/ui/components/observability/EventsTable";
import { AdminPageSkeleton } from "@/ui/components/observability/AdminSkeleton";

type TracesPageProps = {
  searchParams: Promise<ObservabilitySearchParams>;
};

async function TracesContent({ searchParams }: TracesPageProps) {


  const rawSearchParams = await searchParams;
  const query = parseObservabilityQuery(rawSearchParams);
  const selectedTraceId = query.traceId;

  const [
    {
    locale,
      dictionary: { admin },
    },
    traces,
    traceEvents,
  ] = await Promise.all([
    getCurrentDictionary(),
    listTraces(),
    selectedTraceId ? listTraceEvents(selectedTraceId) : Promise.resolve([]),
  ]);

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "short",
    timeStyle: "medium",
  });
  const traceBaseHref = `/${locale}/admin/observability/traces`;

  return (
    <>
      <section className="border border-gray-400 bg-gray-900 p-4">
        <H2>{admin.traces.title}</H2>
        <ParagraphGray>{admin.traces.description}</ParagraphGray>
      </section>

      {selectedTraceId && (
        <section className="border border-gray-400 bg-gray-900 p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <H3>
              {admin.traces.details}: {selectedTraceId}
            </H3>
            <LinkButton href={traceBaseHref} variant="ghost" size="sm">
              {admin.traces.back}
            </LinkButton>
          </div>
          <EventsTable
            events={traceEvents}
            locale={locale}
            labels={admin.table}
            durationLabel={admin.ms}
            emptyLabel={admin.empty}
            traceBaseHref={traceBaseHref}
            showMetadata
          />
        </section>
      )}

      <section className="border border-gray-400 bg-gray-900 p-4">
        {traces.length === 0 ? (
          <ParagraphGray>{admin.empty}</ParagraphGray>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{admin.traces.traceId}</TableHead>
                <TableHead>{admin.traces.events}</TableHead>
                <TableHead>{admin.traces.firstSeen}</TableHead>
                <TableHead>{admin.traces.lastSeen}</TableHead>
                <TableHead>{admin.traces.duration}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {traces.map((trace) => (
                <TableRow key={trace.traceId}>
                  <TableCell>
                    <Link
                      className="text-primary-200 underline"
                      href={`${traceBaseHref}?traceId=${encodeURIComponent(trace.traceId)}`}
                    >
                      {trace.traceId}
                    </Link>
                  </TableCell>
                  <TableCell>{trace.events}</TableCell>
                  <TableCell>
                    {trace.firstSeen
                      ? dateFormatter.format(trace.firstSeen)
                      : "-"}
                  </TableCell>
                  <TableCell>
                    {trace.lastSeen ? dateFormatter.format(trace.lastSeen) : "-"}
                  </TableCell>
                  <TableCell>
                    {trace.totalDuration
                      ? `${trace.totalDuration} ${admin.ms}`
                      : "-"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
    </>
  );
}

function TracesPage({ searchParams }: TracesPageProps) {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <TracesContent searchParams={searchParams} />
    </Suspense>
  );
}

export default TracesPage;
