"use client";

import { useMemo, useState, useEffect } from "react";

interface TocItem {
  id: string;
  title: string;
  level?: number;
  children?: TocItem[];
}

interface FloatingTOCProps {
  items: TocItem[];
}

export function FloatingTOC({ items }: FloatingTOCProps) {
  const [activeId, setActiveId] = useState<string>("");
  const flatItems = useMemo(() => flattenToc(items), [items]);

  useEffect(() => {
    const handleScroll = () => {
      const headings = flatItems.map((item) => ({
        id: item.id,
        element: document.getElementById(item.id),
      }));

      for (const heading of headings) {
        if (heading.element) {
          const rect = heading.element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveId(heading.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [flatItems]);

  if (items.length === 0) return null;

  return (
    <div className="hidden xl:block">
      <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
        <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">On this page</h3>
        <nav className="space-y-1">
          {flatItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`block py-1 text-sm transition-colors ${
                activeId === item.id
                  ? "text-rose-400 font-medium border-l-2 border-rose-500"
                  : "text-slate-400 hover:text-slate-200 border-l-2 border-transparent"
              }`}
              style={{ paddingLeft: `${Math.max((item.level ?? 2) - 1, 1) * 0.75}rem` }}
            >
              {item.title}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

function flattenToc(items: TocItem[]): TocItem[] {
  return items.flatMap((item) => [item, ...flattenToc(item.children ?? [])]);
}
