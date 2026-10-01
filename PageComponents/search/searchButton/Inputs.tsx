import {Inputs as InputsCore} from "@/components/Input";
import { cn } from "cn";
import type { ComponentProps } from "react";

function Inputs({className,...props}:ComponentProps<typeof InputsCore>) {
    return <InputsCore  className={cn("xl:flex-col",className)} {...props}/>

}

export default Inputs