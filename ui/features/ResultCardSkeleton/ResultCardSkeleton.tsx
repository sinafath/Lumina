import { Skeleton } from "@/ui/components/Base/skeleton";

const TitleSkeleton = () => <Skeleton className="h-6 w-40" />
const PriceSkeleton = () => <Skeleton className="h-4 w-32" />
const ImageSkeleton = () => <Skeleton className="h-60.75 w-full rounded-none" />
const RatingSkeleton = () => <Skeleton className="h-5 w-20" />

const DescriptionSkeleton = () => <Skeleton className="h-4 w-28" />
function ResultCardSkeleton() {
  return (
    <article className="w-full border border-gray-400">
      <div className="flex flex-col items-start justify-between gap-1 p-3 lg:gap-2 lg:p-4">
        <div className="flex w-full flex-row items-start justify-between">
          <TitleSkeleton />
          <RatingSkeleton />
        </div>
        <div className="flex w-full flex-row items-start justify-between">
          <PriceSkeleton />
          <DescriptionSkeleton />
        </div>
      </div>
      <div className="border-t border-gray-400 p-3 lg:p-4">
        <ImageSkeleton />
      </div>
    </article>
  )
}
export { TitleSkeleton, PriceSkeleton, DescriptionSkeleton, ImageSkeleton, RatingSkeleton }
export default ResultCardSkeleton