import ResultCardSkeleton from "@/web/ui/features/Skeleton/ResultCardSkeleton"
import PaginationSkeleton from "@/web/ui/features/Skeleton/PaginationSkeleton"
import LoadingWrapper from "@/web/ui/features/Skeleton/LoadingWrapper"

const resultPlaceholders = Array.from({ length: 10 })



function Loading() {
  return (
    <>
      <LoadingWrapper
      >
        {resultPlaceholders.map((_, index) => (
          <ResultCardSkeleton key={index} />
        ))}
      </LoadingWrapper>
      <PaginationSkeleton />
    </>
  )
}

export default Loading
