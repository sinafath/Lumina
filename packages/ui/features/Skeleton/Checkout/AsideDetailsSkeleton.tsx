import { Skeleton } from "@/ui/components/Base/skeleton";

function AsideDetailsSkeleton() {
  return (
    <aside className="w-full md:mt-5 md:grid md:grid-cols-2 md:gap-4 xl:col-span-1 xl:mt-0 xl:flex xl:flex-col">
      <div
        aria-hidden="true"
        className="flex w-full flex-col gap-4 border border-t-0 border-gray-400 bg-transparent p-3 md:border-e md:border-t lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
      >
        <div className="flex flex-col gap-4">
          <Skeleton className="h-9 w-full rounded-none border-b border-gray-400" />
          <Skeleton className="h-9 w-full rounded-none border-b border-gray-400" />
        </div>
        <div className="flex items-center justify-between">
          <Skeleton className="h-7 w-24 rounded-none" />
          <Skeleton className="h-6 w-28 rounded-none" />
        </div>
        <Skeleton className="h-11 w-full" />
      </div>
    </aside>
  );
}

export default AsideDetailsSkeleton;
