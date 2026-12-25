import { Suspense } from "react";
import { connection } from "next/server";
import { requireAdminSession } from "@/database/lib/sessions/admin-session";
import {
  ERROR_LEVELS,
  listObservabilityEvents,
} from "@/database/repositories/observability";
import {
  getCurrentDictionary,
  getCurrentLocale,
} from "@/shared/i18n/dictionaries";
import {
  parseObservabilityQuery,
  type ObservabilitySearchParams,
} from "@/admin/lib/adapters/observabilityQuery";
import { H2 } from "@/ui/components/Titles";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import EventFilters from "@/admin/ui/features/observability/EventFilters";
import EventsTable from "@/admin/ui/features/observability/EventsTable";
import { AdminPageSkeleton } from "@/admin/ui/features/observability/AdminSkeleton";
import AdminPagination from "@/admin/ui/features/observability/AdminPagination";

type ErrorsPageProps = {
  searchParams: Promise<ObservabilitySearchParams>;
};

async function ErrorsContent({ searchParams }: ErrorsPageProps) {
  await connection();
  await requireAdminSession();

  const rawSearchParams = await searchParams;
  const query = parseObservabilityQuery(rawSearchParams);

  const [
    {
      dictionary: { admin },
    },
    locale,
    result,
  ] = await Promise.all([
    getCurrentDictionary(),
    getCurrentLocale(),
    listObservabilityEvents({
      levels: ERROR_LEVELS,
      module: query.module,
      search: query.search,
      page: query.page,
    }),
  ]);

  return (
    <>
      <section className="border border-gray-400 bg-gray-900 p-4">
        <H2>{admin.errors.title}</H2>
        <ParagraphGray>{admin.errors.description}</ParagraphGray>
      </section>

      <EventFilters
        labels={admin.filters}
        levels={ERROR_LEVELS}
        current={{
          module: query.module,
          search: query.search,
        }}
        showLevel={false}
      />

      <section className="border border-gray-400 bg-gray-900 p-4">
        <EventsTable
          events={result.events}
          locale={locale}
          labels={admin.table}
          durationLabel={admin.ms}
          emptyLabel={admin.empty}
          traceBaseHref={`/${locale}/observability/traces`}
          showMetadata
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

function ErrorsPage({ searchParams }: ErrorsPageProps) {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <ErrorsContent searchParams={searchParams} />
    </Suspense>
  );
}

export default ErrorsPage;
