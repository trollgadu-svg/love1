"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE, GOLD_BORDER, GOLD_GLOW } from "./constants";
import type { GuestWish } from "./types/GuestWish";

interface FeaturedWishProps {
  wish: GuestWish;
}

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(date: Date): string {
  return `${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export default function FeaturedWish({ wish }: FeaturedWishProps) {
  return (
    <motion.div
      className="p-6 sm:p-8 rounded-xl relative overflow-hidden"
      style={{
        backgroundColor: "rgba(201,168,76,0.06)",
        border: `1px solid ${LUXURY_GOLD}`,
        boxShadow: `0 4px 30px ${GOLD_GLOW}`,
      }}
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -3 }}
    >
      {/* Featured badge */}
      <div
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-4"
        style={{
          backgroundColor: "rgba(201,168,76,0.15)",
          border: "1px solid rgba(201,168,76,0.3)",
        }}
      >
        <svg width="10" height="10" viewBox="0 0 24 24" fill={LUXURY_GOLD}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
        <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: LUXURY_GOLD }}>
          Featured
        </span>
      </div>

      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden"
          style={{
            backgroundColor: "rgba(201,168,76,0.2)",
            border: "2px solid rgba(201,168,76,0.4)",
          }}
        >
          {wish.avatar ? (
            <img src={wish.avatar} alt={wish.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-lg font-bold" style={{ color: LUXURY_GOLD }}>
              {wish.name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex-1">
          <h4 className="text-base font-bold mb-1 m-0" style={{ color: WARM_WHITE }}>
            {wish.name}
          </h4>
          <span className="text-[11px]" style={{ color: "rgba(245,240,235,0.5)" }}>
            {wish.relationship}
          </span>

          <p className="mt-3 text-sm font-light leading-relaxed" style={{ color: "rgba(245,240,235,0.7)" }}>
            {wish.message}
          </p>

          <p className="mt-3 text-[10px]" style={{ color: "rgba(245,240,235,0.3)" }}>
            {formatDate(wish.date)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}