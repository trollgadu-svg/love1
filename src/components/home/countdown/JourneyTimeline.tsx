"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE } from "./constants";
import { useLuxuryMotion } from "./hooks/useLuxuryMotion";
import { useTimeline } from "./hooks/useTimeline";
import TimelineHeader from "./TimelineHeader";
import TimelineLine from "./TimelineLine";
import TimelineCard from "./TimelineCard";
import EmptyTimeline from "./EmptyTimeline";
import type { TimelineEvent } from "./types/TimelineEvent";

interface JourneyTimelineProps {
  events: TimelineEvent[];
  visible: boolean;
}

export default function JourneyTimeline({ events, visible }: JourneyTimelineProps) {
  const { visibleEvents, hasMore, activeIndex, containerRef, showMore, showAll } = useTimeline({
    events,
    initialVisibleCount: 4,
  });

  if (!visible) return null;

  if (events.length === 0) {
    return (
      <div className="w-full">
        <TimelineHeader />
        <EmptyTimeline />
      </div>
    );
  }

  return (
    <div className="w-full">
      <TimelineHeader />

      <div ref={containerRef} className="relative max-w-4xl mx-auto">
        {/* Desktop timeline line */}
        <TimelineLine totalNodes={visibleEvents.length} activeIndex={activeIndex} />

        {/* Mobile timeline line */}
        <div className="lg:hidden absolute left-4 top-0 bottom-0 w-px" style={{ backgroundColor: "rgba(201,168,76,0.15)" }} />

        <div className="flex flex-col gap-12 lg:gap-16 relative">
          {visibleEvents.map((event, index) => (
            <TimelineCard
              key={event.id}
              event={event}
              index={index}
              isLeft={index % 2 === 0}
              isActive={activeIndex === index}
              isCompleted={index < activeIndex}
            />
          ))}
        </div>

        {/* Show more button */}
        {hasMore && (
          <motion.div
            className="flex justify-center mt-12"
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
              Show More Moments
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}