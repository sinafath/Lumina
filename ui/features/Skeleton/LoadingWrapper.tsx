import { hasChildren } from "@/ui/lib/type";

function LoadingWrapper({children}:hasChildren){
    return(
              <section
        aria-hidden="true"
        className="w-full flex md:grid md:grid-cols-2 flex-col gap-4"
      >{children}</section>
    )
}
export default LoadingWrapper