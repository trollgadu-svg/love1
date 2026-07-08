"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER } from "./constants";
import { RevealPhase } from "./types/RevealState";
import { motionPresets } from "./constants/motionPresets";

interface LuxuryGiftDoorsProps {
  phase: RevealPhase;
  children?: React.ReactNode;
}

export default function LuxuryGiftDoors({ phase, children }: LuxuryGiftDoorsProps) {
  const isAwakening = phase === RevealPhase.BOX_AWAKENING;
  const isOpening = phase === RevealPhase.BOX_OPENING ||
    phase === RevealPhase.LIGHT_BLOOM ||
    phase === RevealPhase.READY_FOR_PHASE_2B;
  const isAfter = phase === RevealPhase.LIGHT_BLOOM ||
    phase === RevealPhase.READY_FOR_PHASE_2B;

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl"
      style={{
        perspective: "1400px",
        background: "linear-gradient(160deg, rgba(42, 38, 32, 0.99), rgba(17, 17, 17, 1) 54%, rgba(9, 9, 9, 1))",
        border: `1px solid ${GOLD_BORDER}`,
        boxShadow: `
          0 24px 70px rgba(0,0,0,0.5),
          inset 0 1px 0 rgba(255, 238, 178, 0.2),
          inset 0 -24px 44px rgba(0,0,0,0.3)
        `,
      }}
    >
      {/* Top edge reflection */}
      <div
        className="absolute inset-x-4 top-3 h-px z-30"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,238,178,0.5), transparent)",
        }}
      />

      {/* Silk paper texture */}
      <div
        className="absolute inset-0 opacity-[0.03] z-0"
        style={{
          backgroundImage: `
            repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(201,168,76,0.1) 4px, rgba(201,168,76,0.1) 5px),
            repeating-linear-gradient(-45deg, transparent, transparent 4px, rgba(201,168,76,0.08) 4px, rgba(201,168,76,0.08) 5px)
          `,
        }}
      />

      {/* Left door - 3D hinge on left edge */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1/2 z-20"
        style={{
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
          transformOrigin: "left center",
          backgroundColor: "rgba(20, 20, 20, 0.98)",
          borderRight: `0.5px solid ${GOLD_BORDER}`,
          borderTopLeftRadius: "16px",
          borderBottomLeftRadius: "16px",
        }}
        animate={
          isOpening
            ? {
                rotateY: -115,
                opacity: isAfter ? 0.2 : 1,
              }
            : isAwakening
            ? {
                rotateY: [0, -2, 0, -1, 0],
              }
            : {
                rotateY: 0,
                opacity: 1,
              }
        }
        transition={isAwakening 
          ? { duration: 2.5, ease: "easeInOut" }
          : { ...motionPresets.reveal, duration: 1.5 }
        }
      >
        {/* Embossed pattern */}
        <div className="absolute inset-0 flex items-center justify-center opacity-8">
          <div
            className="w-14 h-14 rounded-full border-2"
            style={{ borderColor: LUXURY_GOLD }}
          />
        </div>
        {/* Inner glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/30" />
      </motion.div>

      {/* Right door - 3D hinge on right edge */}
      <motion.div
        className="absolute right-0 top-0 bottom-0 w-1/2 z-20"
        style={{
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
          transformOrigin: "right center",
          backgroundColor: "rgba(20, 20, 20, 0.98)",
          borderLeft: `0.5px solid ${GOLD_BORDER}`,
          borderTopRightRadius: "16px",
          borderBottomRightRadius: "16px",
        }}
        animate={
          isOpening
            ? {
                rotateY: 115,
                opacity: isAfter ? 0.2 : 1,
              }
            : isAwakening
            ? {
                rotateY: [0, 2, 0, 1, 0],
              }
            : {
                rotateY: 0,
                opacity: 1,
              }
        }
        transition={isAwakening
          ? { duration: 2.5, ease: "easeInOut" }
          : { ...motionPresets.reveal, duration: 1.5 }
        }
      >
        {/* Embossed pattern */}
        <div className="absolute inset-0 flex items-center justify-center opacity-8">
          <div
            className="w-14 h-14 rounded-full border-2"
            style={{ borderColor: LUXURY_GOLD }}
          />
        </div>
        {/* Inner glow */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/30" />
      </motion.div>

      {/* Interior content - light bloom, memories, etc */}
      <motion.div
        className="absolute inset-0 z-10"
        animate={{
          opacity: isOpening ? 1 : 0,
        }}
        transition={{ duration: 0.6, delay: isOpening ? 0.4 : 0 }}
      >
        {children}
      </motion.div>

      {/* Golden light leak from inside during opening */}
      <motion.div
        className="absolute inset-0 z-5 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${LUXURY_GOLD}22, transparent 60%)`,
        }}
        animate={{
          opacity: isOpening ? [0, 0.6, 0.3] : 0,
        }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
    </div>
  );
}