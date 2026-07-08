"use client";

import dynamic from "next/dynamic";
import { Suspense, useState, useEffect } from "react";
import { RevealPhase } from "./types/RevealState";

const ThreeGiftScene = dynamic(() => import("./ThreeGiftScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-12 h-12 rounded-full animate-spin"
          style={{
            border: "2px solid rgba(201,168,76,0.15)",
            borderTopColor: "#C9A84C",
          }}
        />
        <span className="text-xs uppercase tracking-[0.2em] font-light" style={{ color: "rgba(201,168,76,0.6)" }}>
          Preparing your gift...
        </span>
      </div>
    </div>
  ),
});

interface LazyThreeGiftProps {
  phase: RevealPhase;
  onReady?: () => void;
}

export default function LazyThreeGift({ phase, onReady }: LazyThreeGiftProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-12 h-12 rounded-full animate-spin"
            style={{
              border: "2px solid rgba(201,168,76,0.15)",
              borderTopColor: "#C9A84C",
            }}
          />
          <span className="text-xs uppercase tracking-[0.2em] font-light" style={{ color: "rgba(201,168,76,0.6)" }}>
            Preparing your gift...
          </span>
        </div>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] flex items-center justify-center">
          <div
            className="w-12 h-12 rounded-full animate-spin"
            style={{
              border: "2px solid rgba(201,168,76,0.15)",
              borderTopColor: "#C9A84C",
            }}
          />
        </div>
      }
    >
      <ThreeGiftScene phase={phase} onReady={onReady} />
    </Suspense>
  );
}