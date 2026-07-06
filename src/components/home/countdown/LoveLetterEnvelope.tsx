"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER, GOLD_GLOW, WARM_WHITE } from "./constants";
import { luxuryInteractions, motionPresets } from "./constants/motionPresets";

interface LoveLetterEnvelopeProps {
  subject?: string;
  content: string;
  visible: boolean;
  isOpen: boolean;
  onOpen: () => void;
}

export default function LoveLetterEnvelope({
  subject,
  content,
  visible,
  isOpen,
  onOpen,
}: LoveLetterEnvelopeProps) {
  return (
    <div className="w-full max-w-[480px]">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* Envelope */
          <motion.div
            key="envelope"
            className="relative cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F] rounded-2xl"
            initial={{ opacity: 0, y: 20, rotate: -2 }}
            animate={
              visible
                ? { opacity: 1, y: 0, rotate: 0 }
                : { opacity: 0, y: 20, rotate: -2 }
            }
            transition={motionPresets.luxury}
            onClick={onOpen}
            whileHover={luxuryInteractions.lift}
            whileTap={luxuryInteractions.tap}
            role="button"
            tabIndex={visible ? 0 : -1}
            aria-label="Open love letter"
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); } }}
          >
            <div
              className="relative px-5 py-5 sm:px-6 rounded-2xl overflow-hidden"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.065), rgba(255,255,255,0.025) 52%, rgba(201,168,76,0.045))",
                border: `1px solid ${GOLD_BORDER}`,
                backdropFilter: "blur(10px)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
              }}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12) 0 1px, transparent 1px), radial-gradient(circle at 80% 60%, rgba(201,168,76,0.13) 0 1px, transparent 1px)",
                  backgroundSize: "22px 22px, 28px 28px",
                }}
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Envelope icon */}
                  <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-hidden="true">
                    <rect x="1" y="1" width="22" height="16" rx="2" stroke={LUXURY_GOLD} strokeWidth="1.5" fill="none" />
                    <path d="M1 2L12 10L23 2" stroke={LUXURY_GOLD} strokeWidth="1.5" fill="none" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium" style={{ color: WARM_WHITE }}>
                      {subject || "A Love Letter"}
                    </p>
                    <p className="text-xs" style={{ color: "rgba(245, 240, 235, 0.4)" }}>
                      Click to read
                    </p>
                  </div>
                </div>
                <motion.div
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: `${LUXURY_GOLD}15`,
                    color: LUXURY_GOLD,
                  }}
                  animate={{ x: [0, 3, 0] }}
                  transition={{ ...motionPresets.slow, duration: 2, repeat: Infinity }}
                >
                  Read
                </motion.div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Open letter */
          <motion.div
            key="letter"
            className="rounded-2xl overflow-hidden"
            style={{
              border: `1px solid ${GOLD_BORDER}`,
              boxShadow: `0 4px 20px ${GOLD_GLOW}`,
            }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ ...motionPresets.reveal, duration: 0.8 }}
          >
            <div
              className="px-6 py-8"
              style={{
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.08), rgba(255,255,255,0.035) 48%, rgba(201,168,76,0.045))",
              }}
            >
              {subject && (
                <h3
                  className="font-serif text-lg font-semibold mb-4"
                  style={{ color: LUXURY_GOLD }}
                >
                  {subject}
                </h3>
              )}
              <div
                className="text-sm leading-relaxed whitespace-pre-line"
                style={{ color: "rgba(245, 240, 235, 0.8)" }}
              >
                {content}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
