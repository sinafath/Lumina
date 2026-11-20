"use client";

import dynamic from "next/dynamic";
import FormSearchSkeleton from "./FormSearchSkeleton";

const FormSearchPage= dynamic(() => import("./FormSearchContent"), {
  loading: () => <FormSearchSkeleton />,ssr:false
});

export { FormSearchPage};
export default FormSearchPage;
