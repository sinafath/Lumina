import { Suspense } from "react";
import {
  listObservabilityEvents,
  OBSERVABILITY_LEVELS,
} from "@/database/repositories/observability";
import {
  getCurrentDictionary,
} from "@/ui/lib/i18n/dictionaries";
import {
  parseObservabilityQuery,
  type ObservabilitySearchParams,
} from "@/ui/lib/adapter/observabilityQuery";
import { H2 } from "@/ui/components/Titles";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import EventFilters from "@/ui/components/observability/EventFilters";
import EventsTable from "@/ui/components/observability/EventsTable";
import AdminPagination from "@/ui/components/observability/AdminPagination";
import { AdminPageSkeleton } from "@/ui/components/observability/AdminSkeleton";

type RequestsPageProps = {
  searchParams: Promise<ObservabilitySearchParams>;
};

async function RequestsContent({ searchParams }: RequestsPageProps) {
  const rawSearchParams = await searchParams;
  const query = parseObservabilityQuery(rawSearchParams);

  const [
    {
    locale,
      dictionary: { admin },
    },
    result,
  ] = await Promise.all([
    getCurrentDictionary(),
    listObservabilityEvents({
      levels: query.level ? [query.level] : undefined,
      module: query.module,
      search: query.search,
      hasRoute: true,
      page: query.page,
    }),
  ]);

  return (
    <>
      <section className="border border-gray-400 bg-gray-900 p-4">
        <H2>{admin.requests.title}</H2>
        <ParagraphGray>{admin.requests.description}</ParagraphGray>
      </section>

      <EventFilters
        labels={admin.filters}
        levels={OBSERVABILITY_LEVELS}
        current={{
          level: query.level,
          module: query.module,
          search: query.search,
        }}
      />

      <section className="border border-gray-400 bg-gray-900 p-4">
        <EventsTable
          events={result.events}
          locale={locale}
          labels={admin.table}
          durationLabel={admin.ms}
          emptyLabel={admin.empty}
          traceBaseHref={`/${locale}/admin/observability/traces`}
        />
        <div className="mt-4">
          <AdminPagination
            pagination={result}
            searchParams={rawSearchParams}
            labels={admin.pagination}
          />
        </div>
      </section>
    </>
  );
}

function RequestsPage({ searchParams }: RequestsPageProps) {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <RequestsContent searchParams={searchParams} />
    </Suspense>
  );
}

export default RequestsPage;
