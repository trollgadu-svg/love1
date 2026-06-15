"use client";

import { useEffect, useState } from "react";

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || window.pageYOffset;
      const scrollHeight = doc.scrollHeight - window.innerHeight;
      const next = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
      setProgress(next);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-40 pointer-events-none">
      <div className="mx-auto hidden h-1 w-full max-w-[1380px] overflow-hidden rounded-full bg-white/30 shadow-[0_0_15px_rgba(0,0,0,0.08)] sm:block">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#8c2548] via-[#d95d7d] to-[#f59aa8] transition-all duration-150"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
