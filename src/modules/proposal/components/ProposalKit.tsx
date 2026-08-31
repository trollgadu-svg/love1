"use client";

import { motion } from "framer-motion";
import { Link, Image as LucideImage, FileText, Music, Video, Clock, Palette, Smartphone } from "lucide-react";
import { kitItems } from "../constants";
import type { KitItem } from "../types";

const ICON_MAP: Record<KitItem["icon"], React.ReactNode> = {
  link: <Link className="h-4 w-4" />,
  photo: <LucideImage className="h-4 w-4" />,
  letter: <FileText className="h-4 w-4" />,
  music: <Music className="h-4 w-4" />,
  video: <Video className="h-4 w-4" />,
  clock: <Clock className="h-4 w-4" />,
  theme: <Palette className="h-4 w-4" />,
  mobile: <Smartphone className="h-4 w-4" />,
};

export default function ProposalKit() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="The proposal package">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">The package</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            The Proposal Kit.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#a0927e]">
            Every proposal comes with the modules to build the moment exactly the way you imagined it.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-14 grid max-w-3xl gap-0 rounded-[2rem] border border-white/10 bg-white/[0.02]"
          style={{ gridTemplateColumns: "1fr 1fr" }}
        >
          {kitItems.map((item, i) => (
            <div
              key={item.label}
              className={`flex items-start gap-4 p-6 ${i < kitItems.length - 2 ? "border-b border-white/8" : ""} ${i === 0 || i === 2 ? "" : "sm:border-l sm:border-white/8"}`}
              style={{
                borderRight: i % 2 === 0 && i < kitItems.length - 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c9a84c]/30 bg-[#c9a84c]/10 text-[#e6cc8a]">
                {ICON_MAP[item.icon]}
              </span>
              <div>
                <p className="text-sm font-semibold text-[#f4efe6]">{item.label}</p>
                <p className="mt-1 text-xs text-[#8f8271]">{item.note}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <p className="mt-8 text-center text-sm text-[#8f8271]">
          Everything included from Essentials and grows with your plan.
        </p>
      </div>
    </section>
  );
}