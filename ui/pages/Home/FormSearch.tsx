"use client";

import dynamic from "next/dynamic";
import FormSearchSkeleton from "./FormSearchSkeleton";

const FormSearch = dynamic(() => import("./FormSearchContent"), {
  loading: () => <FormSearchSkeleton />,ssr:false
});

export { FormSearch };
export default FormSearch;
