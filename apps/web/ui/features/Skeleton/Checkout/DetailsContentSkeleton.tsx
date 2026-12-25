import { Skeleton } from "@/ui/components/Base/skeleton";

function DetailsContentSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="flex w-full flex-col gap-4 xl:col-span-2"
    >
      <section className="flex w-full flex-col border border-gray-400">
        <div className="p-3">
          <Skeleton className="h-84.75 w-full rounded-none lg:h-118.25" />
        </div>
        <div className="flex w-full flex-col gap-5 p-3 lg:px-4">
          <Skeleton className="h-8 w-48 rounded-none" />
          <div className="flex flex-col gap-5">
            <Skeleton className="h-10 w-full rounded-none border-b border-gray-400" />
            <Skeleton className="h-10 w-full rounded-none border-b border-gray-400" />
            <Skeleton className="h-10 w-full rounded-none border-b border-gray-400" />
            <Skeleton className="h-11 w-32 self-end" />
          </div>
        </div>
      </section>
    </section>
  );
}

export default DetailsContentSkeleton;
