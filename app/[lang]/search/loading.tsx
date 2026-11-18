import ResultCardSkeleton from "@/ui/features/ResultCardSkeleton/ResultCardSkeleton"
import { Skeleton } from "@/ui/components/Base/skeleton"

const resultPlaceholders = Array.from({ length: 10 })



function PaginationSkeleton() {
  return (
    <nav
      aria-hidden="true"
      className="mx-auto flex w-full justify-center"
    >
      <ul className="flex items-center gap-0.5">
        <li><Skeleton className="h-8 w-8 sm:w-24" /></li>
        <li><Skeleton className="size-8" /></li>
        <li><Skeleton className="size-8" /></li>
        <li><Skeleton className="size-8" /></li>
        <li><Skeleton className="size-8" /></li>
        <li><Skeleton className="h-8 w-8 sm:w-24" /></li>
      </ul>
    </nav>
  )
}

function Loading() {
  return (
    <>
      <section
        aria-hidden="true"
        className="w-full flex md:grid md:grid-cols-2 flex-col gap-4"
      >
        {resultPlaceholders.map((_, index) => (
          <ResultCardSkeleton key={index} />
        ))}
      </section>
      <PaginationSkeleton />
    </>
  )
}

export default Loading
