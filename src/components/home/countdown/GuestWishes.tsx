"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE } from "./constants";
import { useGuestWishes } from "./hooks/useGuestWishes";
import { WISHES_BADGE, WISHES_HEADING } from "./constants/timelineConfig";
import FeaturedWish from "./FeaturedWish";
import GuestWishCard from "./GuestWishCard";
import EmptyWishes from "./EmptyWishes";
import type { GuestWish } from "./types/GuestWish";

interface GuestWishesProps {
  wishes: GuestWish[];
  visible: boolean;
}

export default function GuestWishes({ wishes, visible }: GuestWishesProps) {
  const {
    featured,
    visibleWishes,
    hasMore,
    showMore,
    toggleExpanded,
    isExpanded,
  } = useGuestWishes({ wishes });

  if (!visible) return null;

  if (wishes.length === 0) {
    return (
      <div className="w-full">
        <EmptyWishes />
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Section header */}
      <motion.div
        className="flex flex-col items-center text-center gap-4 mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{
            backgroundColor: "rgba(201, 168, 76, 0.08)",
            border: "1px solid rgba(201, 168, 76, 0.2)",
          }}
        >
          <span className="text-[11px] font-semibold tracking-[0.08em] uppercase" style={{ color: LUXURY_GOLD }}>
            {WISHES_BADGE}
          </span>
        </div>

        <h3
          className="font-serif text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-[1.1]"
          style={{ color: WARM_WHITE }}
        >
          {WISHES_HEADING}
        </h3>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-6">
        {/* Featured wish */}
        {featured && <FeaturedWish wish={featured} />}

        {/* Regular wishes */}
        {visibleWishes.map((wish, index) => (
          <GuestWishCard
            key={wish.id}
            wish={wish}
            index={index}
            isExpanded={isExpanded(wish.id)}
            onToggleExpand={() => toggleExpanded(wish.id)}
          />
        ))}

        {/* Show more button */}
        {hasMore && (
          <motion.div
            className="flex justify-center pt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.button
              className="px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase"
              style={{
                backgroundColor: "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.3)",
                color: LUXURY_GOLD,
              }}
              whileHover={{
                scale: 1.02,
                backgroundColor: "rgba(201,168,76,0.2)",
              }}
              whileTap={{ scale: 0.98 }}
              onClick={showMore}
            >
              Show More Wishes
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}