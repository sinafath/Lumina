import { Skeleton } from "@/ui/shadcn/skeleton"

const resultPlaceholders = Array.from({ length: 4 })

function ResultCardSkeleton() {
  return (
    <article className="w-full border border-gray-400">
      <div className="flex flex-col items-start justify-between gap-1 p-3 lg:gap-2 lg:p-4">
        <div className="flex w-full flex-row items-start justify-between">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-5 w-20" />
        </div>
        <div className="flex w-full flex-row items-start justify-between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>
      <div className="border-t border-gray-400 p-3 lg:p-4">
        <Skeleton className="h-60.75 w-full rounded-none" />
      </div>
    </article>
  )
}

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
