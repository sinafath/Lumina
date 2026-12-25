import { cn } from "cn"
import { PiSpinnerGap } from "../Icons"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <PiSpinnerGap
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-5 animate-spin", className)}
      {...props}
    />
  )
}
export { Spinner }