import {
  Pagination as PaginationBase,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/ui/shadcn/pagination"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"

function toPersianNumerals(num: number): string {
  const persianNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"]
  return num
    .toString()
    .split("")
    .map((digit) => persianNumerals[parseInt(digit, 10)])
    .join("")
}

export async function Pagination() {
  const {
    locale,
    dictionary: { pagination },
  } = await getCurrentDictionary()

  const formatNumber = (num: number): string => {
    if (locale === "fa") {
      return toPersianNumerals(num)
    }
    return num.toString()
  }

  return (
    <PaginationBase>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" text={pagination.previous} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">{formatNumber(1)}</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            {formatNumber(2)}
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">{formatNumber(3)}</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" text={pagination.next} />
        </PaginationItem>
      </PaginationContent>
    </PaginationBase>
  )
}
