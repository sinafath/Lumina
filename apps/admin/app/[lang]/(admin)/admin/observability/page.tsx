import { Suspense } from "react";
import { requireAdminSession } from "@/database/lib/sessions/admin-session";
import { getObservabilityOverview } from "@/database/repositories/observability";
import {
    getCurrentDictionary,
    getCurrentLocale,
} from "@/ui/lib/i18n/dictionaries";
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
import EventsTable from "@/ui/components/observability/EventsTable";
import LevelBadge from "@/ui/components/observability/LevelBadge";
import { AdminPageSkeleton } from "@/ui/components/observability/AdminSkeleton";

async function OverviewContent() {
    await requireAdminSession();

    const [
        {
            locale,
            dictionary: { admin },
        },
        overview,
    ] = await Promise.all([
        getCurrentDictionary(),
        getObservabilityOverview(),
    ]);

    const stats = [
        { label: admin.overview.totalEvents, value: overview.totalEvents },
        { label: admin.overview.errorEvents, value: overview.errorEvents },
        { label: admin.overview.requestEvents, value: overview.requestEvents },
        { label: admin.overview.pageViews, value: overview.pageViewEvents },
        { label: admin.overview.traces, value: overview.traceCount },
    ];

    const traceBaseHref = `/${locale}/admin/observability/traces`;

    return (
        <>
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {stats.map((stat) => (
                    <Cards key={stat.label} className="border border-gray-400">
                        <CardDetails>
                            <ParagraphGray className="text-sm">{stat.label}</ParagraphGray>
                            <H2>{String(stat.value)}</H2>
                        </CardDetails>
                    </Cards>
                ))}
            </section>

            <section className="grid gap-4 lg:grid-cols-2">
                <div className="border border-gray-400 bg-gray-900 p-4">
                    <H3 className="mb-3">{admin.overview.eventsByLevel}</H3>
                    {overview.levelGroups.length === 0 ? (
                        <ParagraphGray>{admin.empty}</ParagraphGray>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{admin.table.level}</TableHead>
                                    <TableHead>{admin.table.count}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {overview.levelGroups.map((group) => (
                                    <TableRow key={group.level}>
                                        <TableCell>
                                            <LevelBadge level={group.level} />
                                        </TableCell>
                                        <TableCell>{group.count}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>

                <div className="border border-gray-400 bg-gray-900 p-4">
                    <H3 className="mb-3">{admin.overview.topRoutes}</H3>
                    {overview.topRoutes.length === 0 ? (
                        <ParagraphGray>{admin.empty}</ParagraphGray>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{admin.table.route}</TableHead>
                                    <TableHead>{admin.table.count}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {overview.topRoutes.map((item) => (
                                    <TableRow key={item.route}>
                                        <TableCell className="max-w-[20rem] whitespace-normal break-all">
                                            {item.route}
                                        </TableCell>
                                        <TableCell>{item.count}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </div>
            </section>

            <section className="border border-gray-400 bg-gray-900 p-4">
                <H3 className="mb-3">{admin.overview.recentEvents}</H3>
                <EventsTable
                    events={overview.recentEvents}
                    locale={locale}
                    labels={admin.table}
                    durationLabel={admin.ms}
                    emptyLabel={admin.empty}
                    traceBaseHref={traceBaseHref}
                />
            </section>
        </>
    );
}

function ObservabilityOverviewPage() {
    return (
        <Suspense fallback={<AdminPageSkeleton />}>
            <OverviewContent />
        </Suspense>
    );
}

export default ObservabilityOverviewPage;
