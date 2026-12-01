"use client";

import dynamic from "next/dynamic";

/** Loads the WebGL globe only in the browser, after the page is interactive. */
const NetworkGlobe = dynamic(() => import("./NetworkGlobe"), {
  ssr: false,
  loading: () => <GlobeFallback />,
});

function GlobeFallback() {
  return (
    <div className="grid h-full w-full place-items-center" aria-hidden="true">
      <div className="size-[60%] animate-pulse-glow rounded-full bg-[radial-gradient(circle_at_40%_35%,rgb(91_155_240/0.35),rgb(3_8_20/0)_70%)]" />
    </div>
  );
}

export function HeroGlobe({ className }: { className?: string }) {
  return <NetworkGlobe className={className} />;
}
