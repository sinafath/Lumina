"use client";

import dynamic from "next/dynamic";

const SwitchLink = dynamic(() => import("./SwitchLinkClient"), {
  ssr: false,
});

export default SwitchLink;
