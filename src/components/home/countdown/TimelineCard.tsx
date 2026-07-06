"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE, GOLD_BORDER } from "./constants";
import TimelineImage from "./TimelineImage";
import type { TimelineEvent } from "./types/TimelineEvent";
import { motionPresets } from "./constants/motionPresets";

interface TimelineCardProps {
  event: TimelineEvent;
  index: number;
  isLeft: boolean;
  isActive: boolean;
  isCompleted: boolean;
}

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(date: Date): { month: string; day: string; year: number } {
  return {
    month: monthNames[date.getMonth()],
    day: date.getDate().toString().padStart(2, "0"),
    year: date.getFullYear(),
  };
}

export default function TimelineCard({ event, index, isLeft, isActive, isCompleted }: TimelineCardProps) {
  const { month, day, year } = formatDate(event.date);

  return (
    <motion.div
      className={`relative flex items-start gap-6 ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"} flex-row`}
      data-index={index}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
    >
      {/* Desktop spacer */}
      <div className="hidden lg:block w-[calc(50%-2rem)]" />

      {/* Content card */}
      <motion.div
        className="relative w-full lg:w-[calc(50%-2rem)] p-5 sm:p-6 rounded-xl"
        style={{
          backgroundColor: "rgba(255,255,255,0.02)",
          border: `1px solid ${isActive || isCompleted ? GOLD_BORDER : "rgba(201,168,76,0.1)"}`,
        }}
        whileHover={{
        y: -4,
        borderColor: "rgba(201,168,76,0.4)",
        boxShadow: "0 8px 30px rgba(201,168,76,0.1)",
        transition: motionPresets.hover,
      }}
      >
        {/* Date badge */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3"
          style={{
            backgroundColor: "rgba(201,168,76,0.1)",
            border: "1px solid rgba(201,168,76,0.2)",
          }}
        >
          <span className="text-xs font-semibold" style={{ color: LUXURY_GOLD }}>
            {month} {day}, {year}
          </span>
          {event.location && (
            <>
              <span className="text-[10px]" style={{ color: "rgba(201,168,76,0.4)" }}>·</span>
              <span className="text-[10px]" style={{ color: "rgba(245,240,235,0.5)" }}>
                {event.location}
              </span>
            </>
          )}
        </div>

        {/* Title */}
        <h4 className="font-serif text-lg font-bold mb-2" style={{ color: WARM_WHITE }}>
          {event.emoji && <span className="mr-2">{event.emoji}</span>}
          {event.title}
        </h4>

        {/* Description */}
        {event.description && (
          <p className="text-sm font-light leading-relaxed mb-3" style={{ color: "rgba(245,240,235,0.6)" }}>
            {event.description}
          </p>
        )}

        {/* Image */}
        {event.image && <TimelineImage src={event.image} alt={event.title} />}
      </motion.div>

      {/* Timeline circle icon */}
      <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 z-10">
        <motion.div
          className="w-4 h-4 rounded-full border-2"
          style={{
            borderColor: isActive || isCompleted ? LUXURY_GOLD : "rgba(201,168,76,0.3)",
            backgroundColor: isActive ? "rgba(201,168,76,0.2)" : isCompleted ? LUXURY_GOLD : "transparent",
            marginTop: "20px",
          }}
          animate={
            isActive
              ? {
                  scale: [1, 1.3, 1],
                  boxShadow: [
                    `0 0 0 0 rgba(201,168,76,0.4)`,
                    `0 0 0 8px rgba(201,168,76,0)`,
                  ],
                }
              : {}
          }
          transition={{ ...motionPresets.slow, duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}
