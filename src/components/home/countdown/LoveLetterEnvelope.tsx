"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER, GOLD_GLOW, WARM_WHITE, MICRO_MOTIONS, LUXURY_EASING } from "./constants";

interface LoveLetterEnvelopeProps {
  subject?: string;
  content: string;
  visible: boolean;
  isOpen: boolean;
  onOpen: () => void;
  signature?: string;
  author?: string;
}

export default function LoveLetterEnvelope({
  subject,
  content,
  visible,
  isOpen,
  onOpen,
  signature,
  author,
}: LoveLetterEnvelopeProps) {
  const paragraphs = content.split("\n\n").filter(Boolean);

  return (
    <div className="w-full max-w-[500px] mx-auto">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* === LUXURY ENVELOPE WITH WAX SEAL === */
          <motion.div
            key="envelope"
            className="relative cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0F0F] rounded-2xl"
            initial={{ opacity: 0, y: 24, rotate: -3, filter: "blur(8px)" }}
            animate={
              visible
                ? { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 24, rotate: -3, filter: "blur(8px)" }
            }
            transition={{ duration: 0.8, ease: LUXURY_EASING }}
            onClick={onOpen}
            whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.4, ease: LUXURY_EASING } }}
            whileTap={{ scale: 0.98 }}
            role="button"
            tabIndex={visible ? 0 : -1}
            aria-label="Open love letter"
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); } }}
          >
            {/* Envelope body */}
            <div
              className="relative px-6 py-6 sm:px-8 rounded-2xl overflow-hidden"
              style={{
                background: "linear-gradient(160deg, rgba(255,255,255,0.07), rgba(255,255,255,0.025) 55%, rgba(201,168,76,0.04))",
                border: `1px solid ${GOLD_BORDER}`,
                backdropFilter: "blur(12px)",
                boxShadow: `0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.12)`,
              }}
            >
              {/* Subtle paper grain overlay */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 40%, rgba(201,168,76,0.15) 0 1px, transparent 1px), radial-gradient(circle at 70% 60%, rgba(255,255,255,0.08) 0 1px, transparent 1px)",
                  backgroundSize: "24px 24px, 32px 32px",
                }}
              />

              {/* Ambient inner glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[rgba(201,168,76,0.04)] pointer-events-none" />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* Envelope icon with subtle animation */}
                  <motion.div
                    className="relative flex-shrink-0"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true">
                      <rect x="1" y="1" width="26" height="20" rx="3" stroke={LUXURY_GOLD} strokeWidth="1.2" fill="none" opacity="0.6" />
                      <path d="M1 2.5L14 12L27 2.5" stroke={LUXURY_GOLD} strokeWidth="1.2" fill="none" opacity="0.8" />
                    </svg>
                  </motion.div>

                  <div>
                    <p className="text-sm font-medium tracking-wide" style={{ color: WARM_WHITE }}>
                      {subject || "A Love Letter"}
                    </p>
                    <p className="text-xs mt-1" style={{ color: "rgba(245, 240, 235, 0.4)" }}>
                      Gently tap to open
                    </p>
                  </div>
                </div>

                {/* Read indicator */}
                <motion.div
                  className="text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5"
                  style={{
                    backgroundColor: `${LUXURY_GOLD}12`,
                    color: LUXURY_GOLD,
                    border: `1px solid ${LUXURY_GOLD}20`,
                  }}
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                  Read
                </motion.div>
              </div>

              {/* Wax seal - bottom right */}
              <motion.div
                className="absolute -bottom-3 -right-3 w-14 h-14 rounded-full wax-seal flex items-center justify-center"
                style={{
                  boxShadow: `0 2px 12px rgba(93, 35, 51, 0.3), inset 0 1px 0 rgba(255,255,255,0.15)`,
                }}
                animate={{
                  scale: [1, 1.03, 1],
                  opacity: [0.85, 1, 0.85],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="opacity-60">
                  <path d="M12 2L14.9 9.5L22 10L16.5 15L18 22L12 18L6 22L7.5 15L2 10L9.1 9.5L12 2Z" fill="white" />
                </svg>
              </motion.div>

              {/* Light shimmer on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent" />
              </div>
            </div>
          </motion.div>
        ) : (
          /* === OPEN LETTER === */
          <motion.div
            key="letter"
            className="rounded-2xl overflow-hidden paper-texture"
            style={{
              border: `1px solid ${GOLD_BORDER}`,
              boxShadow: `0 8px 40px ${GOLD_GLOW}, 0 1px 0 rgba(255,255,255,0.06) inset`,
            }}
            initial={{ opacity: 0, height: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: LUXURY_EASING }}
          >
            <div
              className="px-6 py-8 sm:px-8 sm:py-10"
              style={{
                background: "linear-gradient(165deg, rgba(255,255,255,0.09), rgba(255,255,255,0.03) 50%, rgba(201,168,76,0.04))",
              }}
            >
              {/* Subject line */}
              {subject && (
                <motion.h3
                  className="font-serif text-xl font-semibold mb-6 tracking-wide"
                  style={{ color: LUXURY_GOLD }}
                  initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, delay: 0.2, ease: LUXURY_EASING }}
                >
                  {subject}
                </motion.h3>
              )}

              {/* Letter content - line by line reveal */}
              <div className="space-y-4">
                {paragraphs.map((paragraph, pIndex) => (
                  <motion.p
                    key={pIndex}
                    className="text-sm leading-[1.9] luxury-serif"
                    style={{ color: "rgba(245, 240, 235, 0.82)" }}
                    initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.8,
                      delay: 0.4 + pIndex * 0.3,
                      ease: LUXURY_EASING,
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Signature */}
              {signature && (
                <motion.div
                  className="mt-8 pt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 + paragraphs.length * 0.3 }}
                >
                  <motion.p
                    className="font-serif text-base italic"
                    style={{ color: WARM_WHITE }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.9 + paragraphs.length * 0.3, ease: LUXURY_EASING }}
                  >
                    {signature}
                  </motion.p>
                  {author && (
                    <motion.p
                      className="mt-2 text-xs uppercase tracking-[0.2em]"
                      style={{ color: `${LUXURY_GOLD}CC` }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 1.1 + paragraphs.length * 0.3 }}
                    >
                      — {author}
                    </motion.p>
                  )}
                </motion.div>
              )}

              {/* Decorative bottom border */}
              <motion.div
                className="mt-6 h-px w-full"
                style={{
                  background: `linear-gradient(90deg, transparent, ${LUXURY_GOLD}40, transparent)`,
                }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 + paragraphs.length * 0.3, ease: LUXURY_EASING }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}