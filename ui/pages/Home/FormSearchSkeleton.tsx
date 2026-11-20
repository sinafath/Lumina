import { Skeleton } from "@/ui/components/Base/skeleton";

function FormSearchSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full flex-col gap-3 border-b border-gray-400 bg-gray-900 p-3 md:border-e lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
    >
      <div className="flex w-full flex-col gap-3 lg:grid lg:grid-cols-3">
        <Skeleton className="h-8.75 w-full rounded-none border-b border-gray-400" />
        <Skeleton className="h-8.75 w-full rounded-none border-b border-gray-400" />
        <Skeleton className="h-8.75 w-full rounded-none border-b border-gray-400" />
      </div>
      <Skeleton className="mt-3 h-10 w-32 self-end lg:mt-0" />
    </div>
  );
}

export default FormSearchSkeleton;
