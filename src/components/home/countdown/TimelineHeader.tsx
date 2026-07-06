"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE } from "./constants";
import { TIMELINE_BADGE, TIMELINE_HEADING, TIMELINE_DESCRIPTION } from "./constants/timelineConfig";

export default function TimelineHeader() {
  return (
    <motion.div
      className="flex flex-col items-center text-center gap-4 mb-16"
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
          {TIMELINE_BADGE}
        </span>
      </div>

      <h3
        className="font-serif text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-[1.1]"
        style={{ color: WARM_WHITE }}
      >
        {TIMELINE_HEADING}
      </h3>

      <p className="text-sm font-light max-w-[500px]" style={{ color: "rgba(245,240,235,0.5)" }}>
        {TIMELINE_DESCRIPTION}
      </p>
    </motion.div>
  );
}