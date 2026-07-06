"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface TimelineImageProps {
  src: string;
  alt?: string;
}

export default function TimelineImage({ src, alt = "Memory" }: TimelineImageProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <motion.div
        className="relative rounded-lg overflow-hidden cursor-pointer group"
        whileHover={{ scale: 1.02 }}
        onClick={() => setExpanded(true)}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-40 sm:h-48 object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.div>

      {/* Expanded overlay */}
      {expanded && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setExpanded(false)}
        >
          <motion.img
            src={src}
            alt={alt}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          />
        </motion.div>
      )}
    </>
  );
}