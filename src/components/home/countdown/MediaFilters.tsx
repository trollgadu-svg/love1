"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE } from "./constants";

interface MediaFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = [
  { id: "all", label: "All" },
  { id: "videos", label: "Videos" },
  { id: "voice", label: "Voice Notes" },
  { id: "favorites", label: "Favorites" },
];

export default function MediaFilters({ activeFilter, onFilterChange }: MediaFiltersProps) {
  return (
    <div
      className="inline-flex items-center gap-1 p-1 rounded-full"
      style={{
        backgroundColor: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(201, 168, 76, 0.2)",
      }}
    >
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className="relative px-4 py-2 rounded-full text-xs font-medium transition-colors"
          style={{
            color: activeFilter === filter.id ? WARM_WHITE : "rgba(245,240,235,0.5)",
          }}
        >
          {activeFilter === filter.id && (
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                backgroundColor: "rgba(201, 168, 76, 0.25)",
                border: "1px solid rgba(201, 168, 76, 0.4)",
              }}
              layoutId="activeFilter"
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
          )}
          <span className="relative z-10">{filter.label}</span>
        </button>
      ))}
    </div>
  );
}