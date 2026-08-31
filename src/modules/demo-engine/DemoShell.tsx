"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { DemoController, DemoStepDef } from "./types";

interface DemoShellProps {
  title: string;
  category: "birthday" | "proposal";
  accent: string;
  steps: DemoStepDef[];
  controller: DemoController;
  children: React.ReactNode;
  onClose: () => void;
  onTryAnother: () => void;
}

export function DemoShell({
  title,
  category,
  accent,
  steps,
  controller,
  children,
  onClose,
  onTryAnother,
}: DemoShellProps) {
  const reduce = useReducedMotion();
  const shellRef = useRef<HTMLDivElement>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    shellRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        controller.next();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        controller.back();
      }
      if (event.key === " " || event.key.toLowerCase() === "k") {
        event.preventDefault();
        controller.togglePlaying();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [controller, onClose]);

  const primaryHref = category === "birthday" ? "#packages" : "#pricing";

  return (
    <div
      ref={shellRef}
      tabIndex={-1}
      className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#08060b] shadow-[0_30px_120px_rgba(0,0,0,0.35)]"
      role="region"
      aria-label={`${title} interactive demo`}
    >
      <div className="flex flex-col gap-3 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
            LoveVerse private link
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#f8f1e7] sm:text-2xl">
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <IconButton
            onClick={() => setSoundEnabled((enabled) => !enabled)}
            label={soundEnabled ? "Mute sound cues" : "Enable sound cues"}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </IconButton>
          <IconButton
            onClick={controller.replay}
            label="Restart demo"
          >
            <RotateCcw className="h-4 w-4" />
          </IconButton>
          <IconButton onClick={onClose} label="Close demo">
            <X className="h-4 w-4" />
          </IconButton>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label="Demo progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(controller.progress)}
        className="h-1 w-full bg-white/10"
      >
        <motion.div
          className="h-full"
          style={{ background: accent }}
          animate={{ width: `${controller.progress}%` }}
          transition={{ duration: reduce ? 0 : 0.35, ease: "easeOut" }}
        />
      </div>

      <div className="relative min-h-[560px] overflow-hidden sm:min-h-[620px] lg:min-h-[650px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={controller.step.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, scale: 1.01 }}
            transition={{ duration: reduce ? 0.1 : 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
            aria-live="polite"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="border-t border-white/10 bg-black/20 px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-2 sm:justify-start">
            <ControlButton
              onClick={controller.back}
              label="Previous step"
              disabled={controller.index === 0}
            >
              <ArrowLeft className="h-4 w-4" />
            </ControlButton>
            <button
              type="button"
              onClick={controller.togglePlaying}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#17120a] transition-transform hover:scale-[1.02]"
              style={{ background: accent }}
            >
              {controller.playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {controller.playing ? "Pause" : "Play"}
            </button>
            <ControlButton
              onClick={controller.next}
              label="Next step"
              disabled={controller.index >= controller.total - 1 && controller.finished}
            >
              <ArrowRight className="h-4 w-4" />
            </ControlButton>
          </div>

          <div className="flex flex-1 items-center gap-1 overflow-x-auto scrollbar-hide lg:max-w-xl">
            {steps.map((step, index) => {
              const active = index === controller.index;
              const passed = index < controller.index;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => controller.goTo(index)}
                  aria-label={`Go to ${step.label}`}
                  title={step.label}
                  className="h-2 min-w-8 rounded-full transition-colors"
                  style={{
                    background: active
                      ? accent
                      : passed
                        ? "rgba(255,255,255,0.42)"
                        : "rgba(255,255,255,0.14)",
                  }}
                />
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={primaryHref}
              className="inline-flex min-h-11 items-center rounded-full border border-white/12 px-4 py-2 text-xs font-semibold text-[#f4efe6] transition-colors hover:border-white/30"
            >
              Create Your Own
            </Link>
            <button
              type="button"
              onClick={onTryAnother}
              className="inline-flex min-h-11 items-center rounded-full border border-white/12 px-4 py-2 text-xs font-semibold text-[#f4efe6] transition-colors hover:border-white/30"
            >
              Try Another Experience
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] text-white/40">
          <span>
            {String(controller.index + 1).padStart(2, "0")} /{" "}
            {String(controller.total).padStart(2, "0")}
          </span>
          <span aria-hidden="true">|</span>
          <span>{reduce ? "Reduced motion" : "Motion enabled"}</span>
          <span aria-hidden="true">|</span>
          <Link href="/birthday-surprise" className="hover:text-white">
            Explore Birthday Surprise
          </Link>
          <Link href="/proposal-surprise" className="hover:text-white">
            Explore Proposal Surprise
          </Link>
          <Link href="/anniversary-surprise" className="hover:text-white">
            Explore Anniversary Surprise
          </Link>
        </div>
      </div>
    </div>
  );
}

function IconButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/75 transition-colors hover:border-white/30 hover:text-white"
    >
      {children}
    </button>
  );
}

function ControlButton({
  onClick,
  label,
  disabled,
  children,
}: {
  onClick: () => void;
  label: string;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/75 transition-colors hover:border-white/30 hover:text-white disabled:pointer-events-none disabled:opacity-35"
    >
      {children}
    </button>
  );
}

