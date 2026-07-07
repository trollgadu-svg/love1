"use client";

import NextImage from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE, GOLD_BORDER } from "./constants";
import type { GuestWish } from "./types/GuestWish";
import { motionPresets } from "./constants/motionPresets";

interface GuestWishCardProps {
  wish: GuestWish;
  isExpanded: boolean;
  onToggleExpand: () => void;
  index: number;
}

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(date: Date): string {
  return `${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export default function GuestWishCard({ wish, isExpanded, onToggleExpand, index }: GuestWishCardProps) {
  const isLong = wish.message.length > 150;

  return (
    <motion.div
      className="p-5 sm:p-6 rounded-xl"
      style={{
        backgroundColor: "rgba(255,255,255,0.02)",
        border: `1px solid ${GOLD_BORDER}`,
      }}
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{
        y: -3,
        borderColor: "rgba(201,168,76,0.4)",
        boxShadow: "0 8px 30px rgba(201,168,76,0.08)",
        transition: motionPresets.hover,
      }}
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden"
          style={{
            backgroundColor: "rgba(201,168,76,0.15)",
            border: "1px solid rgba(201,168,76,0.3)",
          }}
        >
          {wish.avatar ? (
            <NextImage
              src={wish.avatar}
              alt={wish.name}
              width={48}
              height={48}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-sm font-semibold" style={{ color: LUXURY_GOLD }}>
              {wish.name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold m-0" style={{ color: WARM_WHITE }}>
              {wish.name}
            </h4>
            <span className="text-[10px]" style={{ color: "rgba(245,240,235,0.4)" }}>
              ·
            </span>
            <span className="text-[10px]" style={{ color: "rgba(245,240,235,0.4)" }}>
              {wish.relationship}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={isExpanded ? "expanded" : "collapsed"}
              className="text-sm font-light leading-relaxed"
              style={{ color: "rgba(245,240,235,0.6)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {isLong && !isExpanded ? wish.message.slice(0, 150) + "..." : wish.message}
            </motion.p>
          </AnimatePresence>

          {isLong && (
            <button
              onClick={onToggleExpand}
              className="mt-2 text-xs font-medium transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 rounded"
              style={{ color: LUXURY_GOLD }}
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          )}

          <p className="mt-2 text-[10px]" style={{ color: "rgba(245,240,235,0.3)" }}>
            {formatDate(wish.date)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
