"use client";

import dynamic from "next/dynamic";
import FormOptionsSkeleton from "./FormOptionsSkeleton";

const FormOptions = dynamic(() => import("./FormOptionsContent"), {
  loading: () => <FormOptionsSkeleton />,
  ssr:false
});

export default FormOptions;
