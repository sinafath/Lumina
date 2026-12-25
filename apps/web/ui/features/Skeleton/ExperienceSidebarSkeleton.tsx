import { Skeleton } from "@/ui/components/Base/skeleton";

function ExperienceSidebarSkeleton() {
    return (
        <div
            aria-hidden="true"
            className="flex w-full flex-col gap-4 border border-gray-400 bg-gray-900 p-3 lg:flex-col lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4 xl:gap-5"
        >
            <div className="flex flex-col gap-2">
                <Skeleton className="h-8 w-3/4 rounded-none" />
                <div className="flex items-center justify-between">
                    <Skeleton className="h-5 w-28 rounded-none" />
                    <Skeleton className="h-4 w-20 rounded-none" />
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <Skeleton className="h-11 w-full rounded-none border-b border-gray-400" />
                <Skeleton className="h-11 w-full rounded-none border-b border-gray-400" />
            </div>
            <Skeleton className="h-11 w-32 self-end xl:w-full" />
        </div>
    );
}

export default ExperienceSidebarSkeleton;
