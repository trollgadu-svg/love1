"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const STYLES = ["Memory Journey", "Secret Letter", "Midnight Proposal"];
const COLORS = ["#c9a84c", "#8b3a5a", "#3b4d7a", "#2f6b5f"];

export default function BuildTheMoment() {
  const [style, setStyle] = useState(STYLES[0]);
  const [name, setName] = useState("Ayaan & Meera");
  const [message, setMessage] = useState("Before forever begins, I have one question for you.");
  const [color, setColor] = useState(COLORS[0]);
  const [countdown, setCountdown] = useState(true);

  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6" aria-label="Build the moment">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#c9a84c]">Make it yours</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#f4efe6] sm:text-5xl">
            Build the moment.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#a0927e]">
            A live preview of how ordering your experience would feel. This is a taste — the real editor is deeper, and so are the options.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Controls */}
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.02] p-7">
            <Field label="Experience style">
              <div className="flex flex-wrap gap-2">
                {STYLES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    aria-pressed={style === s}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                      style === s ? "border-[#c9a84c]/60 bg-[#c9a84c]/15 text-[#e6cc8a]" : "border-white/10 text-[#a0927e] hover:border-white/25"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Your names">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-[#f4efe6] outline-none transition-colors focus:border-[#c9a84c]/50"
                aria-label="Names"
              />
            </Field>

            <Field label="Your question or message">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-[#f4efe6] outline-none transition-colors focus:border-[#c9a84c]/50"
                aria-label="Message"
              />
            </Field>

            <Field label="Accent color">
              <div className="flex gap-3">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    aria-label={`Color ${c}`}
                    aria-pressed={color === c}
                    className={`h-9 w-9 rounded-full transition-transform ${color === c ? "scale-110 ring-2 ring-white/70" : "hover:scale-105"}`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </Field>

            <Field label="Countdown">
              <label className="flex cursor-pointer items-center gap-3 text-sm text-[#d5c9b4]">
                <input
                  type="checkbox"
                  checked={countdown}
                  onChange={(e) => setCountdown(e.target.checked)}
                  className="h-4 w-4 accent-[#c9a84c]"
                />
                Reveal a countdown before the moment
              </label>
            </Field>
          </div>

          {/* Live preview */}
          <div
            className="rounded-[1.75rem] border p-8"
            style={{ borderColor: "rgba(255,255,255,0.1)", background: "linear-gradient(150deg,#0c0812,#150f1b)" }}
          >
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#8f8271]">{style}</span>
              <motion.span
                key={color}
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: color }}
              />
            </div>

            <div className="flex min-h-[300px] flex-col items-center justify-center py-10 text-center">
              {countdown && (
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em]" style={{ color }}>
                  <Sparkles className="h-3.5 w-3.5" /> The moment is near
                </p>
              )}
              <p className="mt-4 text-2xl font-bold tracking-tight" style={{ color }}>
                {name}
              </p>
              <h3 className="mt-4 max-w-sm text-3xl font-bold leading-snug text-[#f4efe6]">
                {message || "Will you marry me?"}
              </h3>
              <p className="mt-5 text-[11px] uppercase tracking-[0.28em] text-[#8f8271]">
                Private • Personalized • Shareable
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8f8271]">{label}</p>
      {children}
    </div>
  );
}

