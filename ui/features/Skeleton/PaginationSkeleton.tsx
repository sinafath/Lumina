import { Skeleton } from "@/ui/components/Base/skeleton"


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

export default PaginationSkeleton