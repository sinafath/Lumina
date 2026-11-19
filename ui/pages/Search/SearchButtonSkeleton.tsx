import { Skeleton } from "@/ui/components/Base/skeleton";

function SearchButtonSkeleton() {
  return (
    <div aria-hidden="true" className="w-full">
      <div className="flex w-full items-center justify-between border border-t-0 border-gray-400 bg-gray-900 p-3 md:hidden">
        <Skeleton className="h-6 w-40 bg-gray-700" />
        <Skeleton className="h-4 w-4 rounded-full bg-gray-700" />
      </div>
      <div className="hidden w-full flex-col gap-3 border border-t-0 border-gray-400 bg-gray-900 p-3 md:flex md:border-t lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4 xl:flex-col">
        <div className="flex w-full flex-col gap-2 lg:flex-row lg:items-center lg:justify-between xl:flex-col">
          <Skeleton className="h-8.75 w-full rounded-none border-b border-gray-400" />
          <Skeleton className="h-8.75 w-full rounded-none border-b border-gray-400" />
          <Skeleton className="h-8.75 w-full rounded-none border-b border-gray-400" />
        </div>
        <Skeleton className="mt-3 h-10 w-32 self-end xl:self-start" />
      </div>
    </div>
  );
}

export default SearchButtonSkeleton;
