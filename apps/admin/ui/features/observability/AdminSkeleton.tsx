import { Skeleton } from "@/ui/components/Base/skeleton";

function AdminPageSkeleton() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Skeleton className="h-20 w-full rounded-none" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <Skeleton key={item} className="h-24 w-full rounded-none" />
        ))}
      </div>
      <Skeleton className="h-64 w-full rounded-none" />
    </div>
  );
}

function AdminShellSkeleton() {
  return (
    <div className="mx-auto my-4 flex w-full max-w-7xl flex-col gap-4">
      <Skeleton className="h-24 w-full rounded-none" />
      <div className="flex flex-col gap-4 lg:flex-row">
        <Skeleton className="h-56 w-full rounded-none lg:w-56 lg:shrink-0" />
        <Skeleton className="h-64 flex-1 rounded-none" />
      </div>
    </div>
  );
}

export { AdminPageSkeleton, AdminShellSkeleton };
