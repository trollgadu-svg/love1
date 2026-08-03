"use client";

import { useEffect, useState } from "react";

interface TocItem {
  href: string;
  label: string;
}

export function IndiaToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.href ?? "");

  useEffect(() => {
    const ids = items
      .map((item) => item.href.replace("#", ""))
      .filter((id) => id.length > 0);

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the section closest to the top of the viewport.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveId(`#${id}`);
        }
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto rounded-2xl border border-pink-100 bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400 mb-4">
        On This Page
      </p>
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive = activeId === item.href;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`block rounded-lg px-3 py-2 text-sm transition ${
                  isActive
                    ? "bg-pink-50 font-semibold text-pink-700"
                    : "text-gray-600 hover:bg-pink-50 hover:text-pink-700"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}