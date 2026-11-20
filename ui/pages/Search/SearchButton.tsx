"use client";

import dynamic from "next/dynamic";
import SearchButtonSkeleton from "./SearchButtonSkeleton";

const SearchButton = dynamic(() => import("./SearchButtonContent"), {
    loading: () => <SearchButtonSkeleton />
    , ssr: false
});

export default SearchButton;
