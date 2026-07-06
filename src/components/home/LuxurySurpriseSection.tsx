"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { defaultSurprise } from "@/data/surprise/defaultSurprise";
import { SurpriseProvider, useSurpriseContext } from "@/data/surprise/SurpriseProvider";
import SurpriseSection from "@/components/home/countdown/SurpriseSection";
import MarketingMode from "./MarketingMode";
import { luxuryVariants } from "@/components/home/countdown/constants/motionPresets";

type SectionMode = "marketing" | "countdown" | "reveal";

function ModeRouter() {
  const { isActive, showCountdown, showReveal } = useSurpriseContext();

  const mode: SectionMode = useMemo(() => {
    if (!isActive) return "marketing";
    if (showCountdown) return "countdown";
    if (showReveal) return "reveal";
    return "marketing";
  }, [isActive, showCountdown, showReveal]);

  return (
    <AnimatePresence mode="wait">
      {mode === "marketing" && (
        <motion.div
          key="marketing"
          variants={luxuryVariants.reveal}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <MarketingMode />
        </motion.div>
      )}

      {(mode === "countdown" || mode === "reveal") && (
        <motion.div
          key="surprise"
          variants={luxuryVariants.reveal}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <SurpriseSection />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function LuxurySurpriseSection() {
  return (
    <SurpriseProvider config={defaultSurprise}>
      <ModeRouter />
    </SurpriseProvider>
  );
}
