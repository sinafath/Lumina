import { Skeleton } from "@/ui/components/Base/skeleton";

function FormOptionsSkeleton() {
  return (
    <div
      aria-hidden="true"
      className=" w-full flex-col gap-2 lg:gap-3 border-b border-gray-400 bg-primary-200 p-3 md:border-e lg:flex-row lg:pt-4 lg:pe-5 lg:pb-4 lg:ps-4 hidden md:flex"
    >
      <div className="flex w-full flex-col  md:pt-0 gap-[0.645rem] ">
        <Skeleton className="h-8.5  w-full bg-primary-400 rounded-none border-b border-gray-800" />
        <Skeleton className="h-8.5   w-full  bg-primary-400  rounded-none border-b border-gray-800" />
      </div>
    </div>
  );
}

export default FormOptionsSkeleton;
