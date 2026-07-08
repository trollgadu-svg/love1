"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { TableOfContents } from "@/modules/relationship/types";

interface EnhancedTOCProps {
  items: TableOfContents[];
  compact?: boolean;
}

export function EnhancedTOC({ items, compact = false }: EnhancedTOCProps) {
  const [activeId, setActiveId] = useState("");
  const [progress, setProgress] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const flatItems = useMemo(() => flattenToc(items), [items]);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    setProgress(Math.min(Math.max(pct, 0), 100));

    let current = flatItems[0]?.id || "";
    for (let i = flatItems.length - 1; i >= 0; i--) {
      const el = document.getElementById(flatItems[i].id);
      if (el && el.getBoundingClientRect().top <= 128) {
        current = flatItems[i].id;
        break;
      }
    }
    setActiveId(current);
  }, [flatItems]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const count = flatItems.filter((item) => {
      const el = document.getElementById(item.id);
      return el ? el.getBoundingClientRect().top < 128 : false;
    }).length;
    setCompletedCount(count);
  }, [flatItems, activeId]);

  if (!flatItems.length) return null;

  const overallPercent = flatItems.length > 0 ? Math.round((completedCount / flatItems.length) * 100) : 0;

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-200">Contents</h3>
        <span className="text-[10px] font-medium text-slate-500">
          {completedCount}/{flatItems.length}
        </span>
      </div>

      <div className="h-px bg-white/10">
        <motion.div
          className="h-px bg-gradient-to-r from-rose-200 via-amber-100 to-purple-200"
          animate={{ width: `${overallPercent}%` }}
          style={{ width: `${overallPercent}%` }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </div>

      <nav className={compact ? "space-y-px" : "space-y-0.5"} aria-label="Table of contents">
        {flatItems.map((item) => (
          <TOCItem
            key={item.id}
            item={item}
            activeId={activeId}
            progress={progress}
            compact={compact}
          />
        ))}
      </nav>

      <div className="border-t border-white/8 pt-3 text-[10px] font-medium text-slate-500">
        {overallPercent}% complete
      </div>
    </div>
  );
}

function TOCItem({
  item,
  activeId,
  progress,
  compact,
}: {
  item: TableOfContents;
  activeId: string;
  progress: number;
  compact?: boolean;
}) {
  const isActive = activeId === item.id;
  const isCompleted = (() => {
    if (typeof document === "undefined") return false;
    const el = document.getElementById(item.id);
    return el ? el.getBoundingClientRect().top < 128 : false;
  })();
  const indent = Math.max((item.level ?? 2) - 2, 0) * 0.7;

  return (
    <motion.a
      href={`#${item.id}`}
      className={`group flex items-start gap-2 rounded-md px-2 text-xs leading-5 transition-colors ${
        compact ? "py-1" : "py-1.5"
      } ${
        isActive
          ? "bg-white/[0.055] text-white"
          : isCompleted
            ? "text-slate-400"
            : "text-slate-500 hover:bg-white/[0.035] hover:text-slate-200"
      }`}
      style={{ paddingLeft: `${0.5 + indent}rem` }}
      whileHover={{ x: progress > 0 ? 1 : 0 }}
      transition={{ duration: 0.15 }}
      aria-current={isActive ? "true" : undefined}
    >
      <span
        className={`mt-2 h-1 w-1 shrink-0 rounded-full transition-colors ${
          isActive ? "bg-rose-200" : isCompleted ? "bg-slate-500" : "bg-slate-700 group-hover:bg-slate-500"
        }`}
      />
      <span className="line-clamp-2 flex-1">{item.title}</span>
    </motion.a>
  );
}

function flattenToc(items: TableOfContents[]): TableOfContents[] {
  return items.flatMap((item) => [item, ...(item.children ? flattenToc(item.children) : [])]);
}
