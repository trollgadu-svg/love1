"use client";

import { ReactNode, useEffect, useState } from "react";
import { ReadingProgress } from "@/modules/relationship/components";

interface CategoryLayoutProps {
  children: ReactNode;
  category: {
    name: string;
    tagline?: string;
    description: string;
    color?: string;
  };
}

const colorMap: Record<string, string> = {
  rose: "from-rose-500/10",
  emerald: "from-emerald-500/10",
  sky: "from-sky-500/10",
  purple: "from-purple-500/10",
  gold: "from-amber-500/10",
  amber: "from-amber-500/10",
};

export function CategoryLayout({ children, category }: CategoryLayoutProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const gradientFrom = colorMap[category.color ?? ""] ?? "from-rose-500/10";

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]">
      {/* Ambient gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className={`absolute top-0 left-1/4 w-96 h-96 ${gradientFrom} rounded-full blur-[128px]`} />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px]" />
      </div>

      <ReadingProgress />

      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {mounted ? children : (
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center gap-4">
              <div className="h-8 w-8 rounded-full border-2 border-rose-500/30 border-t-rose-400 animate-spin" />
              <p className="text-sm text-slate-500">Loading {category.name}...</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export function ThreeColumnLayout({ left, center, right }: { left?: ReactNode; center: ReactNode; right?: ReactNode }) {
  if (!left && !right) return <>{center}</>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_320px] xl:grid-cols-[280px_1fr_360px] gap-8 items-start">
      {left && <div className="hidden lg:block">{left}</div>}
      <div className="min-w-0">{center}</div>
      {right && <div className="hidden lg:block">{right}</div>}
    </div>
  );
}