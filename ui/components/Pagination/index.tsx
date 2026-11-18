import {
  Pagination as PaginationBase,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/ui/components/Base/pagination"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"
import type { listExperiencesFilter } from "@/database/repositories"

type PaginationProps = {
  pagination: Awaited<ReturnType<typeof listExperiencesFilter>>["pagination"]
  searchParams: Record<string, string | string[] | undefined>
}

type PageItem = number | "ellipsis"

function toPersianNumerals(num: number): string {
  const persianNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"]
  return num
    .toString()
    .split("")
    .map((digit) => persianNumerals[parseInt(digit, 10)])
    .join("")
}

function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }
  if (page <= 3) {
    return [1, 2, 3, 4, "ellipsis", totalPages]
  }
  if (totalPages - page <= 2) {
    return [1, "ellipsis", totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
  }
  return [1, "ellipsis", page - 1, page, page + 1, "ellipsis", totalPages]
}

function getPageHref(
  page: number,
  searchParams: PaginationProps["searchParams"],
): string {
  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(searchParams)) {
    if (value === undefined) continue
    for (const entry of Array.isArray(value) ? value : [value]) {
      params.append(key, entry)
    }
  }

  params.set("page", page.toString())
  return `?${params.toString()}`
}

export async function Pagination({ pagination, searchParams }: PaginationProps) {
  const { page, totalPages, hasNextPage, hasPreviousPage } = pagination
  if (totalPages <= 1) return null
  const {
    locale,
    dictionary: { pagination:paginationText },
  } = await getCurrentDictionary()

  const formatNumber = (num: number): string => {
    if (locale === "fa") {
      return toPersianNumerals(num)
    }
    return num.toString()
  }

  const pageItems = getPageItems(page, totalPages)

  return (
    <PaginationBase>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={getPageHref(Math.max(1, page - 1), searchParams)}
            aria-disabled={!hasPreviousPage}
            text={paginationText.previous}
          />
        </PaginationItem>
        {pageItems.map((item, index) => (
          <PaginationItem key={`${item}-${index}`}>
            {item === "ellipsis" ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                href={getPageHref(item, searchParams)}
                isActive={item === page}
              >
                {formatNumber(item)}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            href={getPageHref(Math.min(totalPages, page + 1), searchParams)}
            aria-disabled={!hasNextPage}
            text={paginationText.next}
          />
        </PaginationItem>
      </PaginationContent>
    </PaginationBase>
  )
}
