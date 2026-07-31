"use client";

import { DynIcon } from "./Icon";
import { CATEGORIES, getCategoryItemCount } from "@/data/couple-bucket-list/constants";

/* ================================================================
   CATEGORY CARD (interactive – scrolls to generator on click)
   ================================================================ */
function CategoryCard({
  icon,
  label,
  description,
  count,
}: {
  icon: string;
  label: string;
  description: string;
  count: number;
}) {
  return (
    <div
      className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 hover:bg-white/[0.06] hover:border-fuchsia-500/20 transition-all duration-300 cursor-pointer"
      tabIndex={0}
      role="button"
      aria-label={`Browse ${label}`}
      onClick={() =>
        document
          .getElementById("bucket-list-generator")
          ?.scrollIntoView({ behavior: "smooth" })
      }
      onKeyDown={(e) => {
        if (e.key === "Enter")
          document
            .getElementById("bucket-list-generator")
            ?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      <div className="text-fuchsia-300 mb-3 group-hover:scale-110 transition-transform duration-300">
        <DynIcon name={icon} />
      </div>
      <h3 className="text-lg font-bold text-white mb-1 font-serif">{label}</h3>
      <p className="text-sm text-white/40 mb-3">{description}</p>
      <div className="flex items-center gap-1 text-fuchsia-400 text-xs font-medium">
        <span>{count} ideas</span>
        <svg
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
}

/* ================================================================
   HERO BUTTONS
   ================================================================ */
export function HeroButtons() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button
        onClick={() =>
          document
            .getElementById("bucket-list-generator")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-base transition-all hover:shadow-[0_0_30px_rgba(217,70,239,0.3)]"
      >
        <DynIcon name="Sparkles" className="w-5 h-5" />
        Create Your List
      </button>
      <button
        onClick={() =>
          document
            .getElementById("browse-categories")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] text-white font-medium text-base transition-all"
      >
        Browse All Ideas
      </button>
    </div>
  );
}

/* ================================================================
   CATEGORY GRID
   ================================================================ */
export function CategoryGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {CATEGORIES.map((cat) => (
        <CategoryCard
          key={cat.key}
          icon={cat.icon}
          label={cat.label}
          description={cat.description}
          count={getCategoryItemCount(cat.key)}
        />
      ))}
    </div>
  );
}

/* ================================================================
   FINAL CTA BUTTON
   ================================================================ */
export function FinalCTAButton() {
  return (
    <button
      onClick={() =>
        document
          .getElementById("bucket-list-generator")
          ?.scrollIntoView({ behavior: "smooth" })
      }
      className="inline-flex items-center gap-2 px-10 py-5 rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-lg transition-all hover:shadow-[0_0_40px_rgba(217,70,239,0.3)]"
    >
      <DynIcon name="Sparkles" className="w-5 h-5" />
      Create Your Free Bucket List
    </button>
  );
}