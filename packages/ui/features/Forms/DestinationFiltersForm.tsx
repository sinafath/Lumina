"use client";

import type { ComponentProps } from "react";
import { cn } from "cn";
import FormUrlBase from "@/ui/components/Form/FormUrl";
import destinationsSchema, {
  destinationsOutputSchema,
} from "../../../database/lib/schema/destinationsSchema";

type DestinationFiltersFormProps = Omit<
  ComponentProps<typeof FormUrlBase>,
  "schema" | "outputSchema"
>;

function DestinationFiltersForm({
  className,
  ...props
}: DestinationFiltersFormProps) {
  return (
    <FormUrlBase
      className={cn(` w-full
				 md:grid md:grid-cols-2  xl:flex xl:flex-col
				 md:gap-4 md:mt-5 xl:mt-0`, className)}
      schema={destinationsSchema}
      outputSchema={destinationsOutputSchema}
      syncOnChange
      {...props}
    />
  );
}

export default DestinationFiltersForm;
