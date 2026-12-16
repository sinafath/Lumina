"use client"
import { ComponentProps } from "react";
import { Button } from "../Buttons";
import { useAppFormContext } from "./FormAppContext";

type SubmitProps = ComponentProps<typeof Button> 
function Submit({children, ...props}: SubmitProps) {
  const { isPending } = useAppFormContext();

  return (
    <Button type="submit" loading={isPending} disabled={isPending} {...props}>
      {children}
    </Button>
  );
}

export type{SubmitProps}
export default Submit