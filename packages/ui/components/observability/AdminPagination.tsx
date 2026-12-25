import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/ui/components/Base/pagination";
import type { Dictionary } from "@/ui/lib/i18n/dictionaries";
import type { ObservabilitySearchParams } from "@/ui/lib/adapter/observabilityQuery";

type AdminPaginationProps = {
  pagination: {
    page: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
  searchParams: ObservabilitySearchParams;
  labels: Dictionary["admin"]["pagination"];
};

function getPageHref(
  page: number,
  searchParams: ObservabilitySearchParams,
): string {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "page" || value === undefined) {
      continue;
    }

    for (const entry of Array.isArray(value) ? value : [value]) {
      params.append(key, entry);
    }
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `?${query}` : "?";
}

function AdminPagination({
  pagination,
  searchParams,
  labels,
}: AdminPaginationProps) {
  const { page, totalPages, hasNextPage, hasPreviousPage } = pagination;

  if (totalPages <= 1) {
    return null;
  }

  const summary = labels.summary
    .replace("{page}", String(page))
    .replace("{totalPages}", String(totalPages));

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-gray-400">{summary}</p>
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={getPageHref(Math.max(1, page - 1), searchParams)}
              aria-disabled={!hasPreviousPage}
              text={labels.previous}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              href={getPageHref(Math.min(totalPages, page + 1), searchParams)}
              aria-disabled={!hasNextPage}
              text={labels.next}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}

export default AdminPagination;
