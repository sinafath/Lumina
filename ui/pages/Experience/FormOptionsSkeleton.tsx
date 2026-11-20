import { Skeleton } from "@/ui/components/Base/skeleton";

function FormOptionsSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full flex-col gap-2 lg:gap-3 border-b border-gray-400 bg-gray-900 p-3 md:border-e lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
    >
      <div className="flex w-full flex-col pt-1 md:pt-0 gap-2 ">
        <Skeleton className="h-9 xl:h-10 w-full rounded-none border-b border-gray-400" />
        <Skeleton className="h-9  xl:h-10 w-full rounded-none border-b border-gray-400" />
      </div>
    </div>
  );
}

export default FormOptionsSkeleton;
