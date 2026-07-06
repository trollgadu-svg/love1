"use client";

import { AnimatePresence } from "framer-motion";
import { defaultSurprise } from "@/data/surprise/defaultSurprise";
import FeaturedExperiences from "./FeaturedExperiences";
import LuxurySurpriseSection from "./LuxurySurpriseSection";

export default function HomeFeaturedSectionSwitcher() {
  const isSurpriseActive = defaultSurprise.active;

  return (
    <AnimatePresence mode="wait">
      {isSurpriseActive ? (
        <LuxurySurpriseSection key="luxury-surprise" />
      ) : (
        <FeaturedExperiences key="featured-experiences" />
      )}
    </AnimatePresence>
  );
}