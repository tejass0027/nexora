"use client";

import dynamic from "next/dynamic";
import type { SceneVariant } from "./PageScene";

/** Loads the page's WebGL scene in the browser only, after the page is interactive. */
const PageScene = dynamic(() => import("./PageScene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center" aria-hidden="true">
      <div className="size-[50%] animate-pulse-glow rounded-full bg-[radial-gradient(circle_at_40%_35%,rgb(91_155_240/0.3),rgb(3_8_20/0)_70%)]" />
    </div>
  ),
});

export function PageSceneLoader({ variant, className }: { variant: SceneVariant; className?: string }) {
  return <PageScene variant={variant} className={className} />;
}

export type { SceneVariant };
