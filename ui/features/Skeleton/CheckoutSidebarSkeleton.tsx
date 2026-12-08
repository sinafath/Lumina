import { Skeleton } from "@/ui/components/Base/skeleton";

function CheckoutSidebarSkeleton() {
  return (
    <aside
      aria-hidden="true"
      className="flex w-full flex-col gap-4 border border-gray-400 bg-gray-900 p-3 md:mt-0 xl:col-span-1 lg:flex-col lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4"
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-7 w-24 rounded-none" />
        <Skeleton className="h-6 w-28 rounded-none" />
      </div>
      <Skeleton className="h-11 w-full" />
    </aside>
  );
}

export default CheckoutSidebarSkeleton;
