"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingReactions() {
  const [visible, setVisible] = useState(false);
  const [reactions, setReactions] = useState({ helpful: 0, insightful: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setVisible(scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setReactions(prev => ({ ...prev, helpful: prev.helpful + 1 }))}
            className="group flex items-center gap-2 px-3 py-2 rounded-full border border-slate-800/60 bg-slate-900/60 backdrop-blur-sm text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition-all text-xs shadow-lg"
            title="Helpful"
          >
            <span className="text-sm">❤️</span>
            <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              {reactions.helpful > 0 ? reactions.helpful : 'Helpful'}
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setReactions(prev => ({ ...prev, insightful: prev.insightful + 1 }))}
            className="group flex items-center gap-2 px-3 py-2 rounded-full border border-slate-800/60 bg-slate-900/60 backdrop-blur-sm text-slate-400 hover:text-amber-400 hover:border-amber-500/30 transition-all text-xs shadow-lg"
            title="Insightful"
          >
            <span className="text-sm">💡</span>
            <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              {reactions.insightful > 0 ? reactions.insightful : 'Insight'}
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
            }}
            className="group flex items-center gap-2 px-3 py-2 rounded-full border border-slate-800/60 bg-slate-900/60 backdrop-blur-sm text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all text-xs shadow-lg"
            title="Copy Link"
          >
            <span className="text-sm">🔗</span>
            <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">Copy</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}