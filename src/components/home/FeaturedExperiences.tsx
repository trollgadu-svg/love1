"use client";

import { motion } from "framer-motion";
import FeaturedCelebrationsSection from "@/components/featuredCelebrations/FeaturedCelebrationsSection";
import HomeSurprises from "@/components/landing/HomeSurprises";
import SurpriseMomentsSection from "@/components/landing/SurpriseMomentsSection";

export default function FeaturedExperiences() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.98, filter: "blur(4px)" }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <FeaturedCelebrationsSection />
      <HomeSurprises />
      <SurpriseMomentsSection />
    </motion.div>
  );
}