import { Suspense } from "react";
import {
  getPageViewStats,
  listPageViews,
} from "@/database/repositories/observability";
import {
  getCurrentDictionary,
  getCurrentLocale,
} from "@/shared/i18n/dictionaries";
import { CardDetails, Cards } from "@/ui/components/Card";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import { H2, H3 } from "@/ui/components/Titles";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/ui/components/Base/table";
import EventsTable from "@/admin/ui/features/observability/EventsTable";
import { AdminPageSkeleton } from "@/admin/ui/features/observability/AdminSkeleton";

async function PagesContent() {

  const [
    {    locale,

      dictionary: { admin },
    },
    stats,
    recentViews,
  ] = await Promise.all([
    getCurrentDictionary(),
    getPageViewStats(),
    listPageViews(20),
  ]);

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "short",
    timeStyle: "medium",
  });

  return (
    <>
      <section className="border border-gray-400 bg-gray-900 p-4">
        <H2>{admin.pages.title}</H2>
        <ParagraphGray>{admin.pages.description}</ParagraphGray>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Cards className="border border-gray-400">
          <CardDetails>
            <ParagraphGray className="text-sm">
              {admin.pages.totalViews}
            </ParagraphGray>
            <H2>{String(stats.totalViews)}</H2>
          </CardDetails>
        </Cards>
        <Cards className="border border-gray-400">
          <CardDetails>
            <ParagraphGray className="text-sm">
              {admin.pages.totalRoutes}
            </ParagraphGray>
            <H2>{String(stats.totalRoutes)}</H2>
          </CardDetails>
        </Cards>
      </section>

      <section className="border border-gray-400 bg-gray-900 p-4">
        <H3 className="mb-3">{admin.pages.title}</H3>
        {stats.routes.length === 0 ? (
          <ParagraphGray>{admin.empty}</ParagraphGray>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{admin.pages.route}</TableHead>
                <TableHead>{admin.pages.views}</TableHead>
                <TableHead>{admin.pages.lastSeen}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.routes.map((item) => (
                <TableRow key={item.route}>
                  <TableCell className="max-w-[24rem] whitespace-normal break-all">
                    {item.route}
                  </TableCell>
                  <TableCell>{item.views}</TableCell>
                  <TableCell>
                    {item.lastSeen ? dateFormatter.format(item.lastSeen) : "-"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>

      <section className="border border-gray-400 bg-gray-900 p-4">
        <H3 className="mb-3">{admin.pages.recentViews}</H3>
        <EventsTable
          events={recentViews}
          locale={locale}
          labels={admin.table}
          durationLabel={admin.ms}
          emptyLabel={admin.empty}
          traceBaseHref={`/${locale}/observability/traces`}
        />
      </section>
    </>
  );
}

function PagesPage() {
  return (
    <Suspense fallback={<AdminPageSkeleton />}>
      <PagesContent />
    </Suspense>
  );
}

export default PagesPage;
