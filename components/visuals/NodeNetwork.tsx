"use client";

import dynamic from "next/dynamic";

// Decorative only: primary headings, copy and links remain server-rendered.
const NetworkArt = dynamic(() => import("./NodeNetworkArt").then(module => module.NodeNetwork), { ssr: false });

export function NodeNetwork(props: { className?: string; tone?: "dark" | "light" }) {
  return <NetworkArt {...props} />;
}
