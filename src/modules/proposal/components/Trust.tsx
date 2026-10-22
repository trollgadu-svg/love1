"use client";

import { motion } from "framer-motion";
import { Lock, Zap, Link, Smartphone, Sparkles, Globe } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Lock, label: "Check Access Settings", note: "Confirm which access controls are available for your page." },
  { icon: Zap, label: "Agree Delivery", note: "Confirm the preview and delivery date before planning a reveal." },
  { icon: Link, label: "Share With Care", note: "Anyone receiving an unprotected link may be able to open it." },
  { icon: Smartphone, label: "Mobile First", note: "Designed for the phone they'll open it on." },
  { icon: Sparkles, label: "Premium Design", note: "Designed — not templated — with editorial craft." },
  { icon: Globe, label: "Confirm Hosting Terms", note: "Ask about hosting duration, renewals and removal options." },
];

export default function Trust() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6" aria-label="Trust elements">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">Peace of mind</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            Built with care, delivered with confidence.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_ITEMS.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
              className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c9a84c]/30 bg-[#c9a84c]/10 text-[#e6cc8a]">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#f4efe6]">{item.label}</p>
                <p className="mt-0.5 text-xs text-[#8f8271]">{item.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}