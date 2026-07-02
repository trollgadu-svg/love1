"use client";

import { useState } from "react";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface CategoryFiltersProps {
  categories: Category[];
  selectedCategory?: string;
}

export function CategoryFilters({ categories, selectedCategory }: CategoryFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (categories.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white">Categories</h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden text-slate-400 hover:text-white transition-colors"
          aria-expanded={isOpen}
        >
          <svg
            className={`h-5 w-5 transition-transform ${isOpen ? "transform rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
      <div className={`space-y-2 ${isOpen ? "block" : "hidden xl:block"}`}>
        {categories.map((category) => (
          <a
            key={category.id}
            href={`/relationship-advice/${category.slug}`}
            className={`block px-4 py-2 rounded-lg transition-colors ${
              selectedCategory === category.slug
                ? "bg-rose-500/20 text-rose-400 font-medium"
                : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
            }`}
          >
            {category.name}
          </a>
        ))}
      </div>
    </div>
  );
}