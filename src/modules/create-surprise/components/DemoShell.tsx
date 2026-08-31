"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import type { DemoStepDef } from "../hooks/useSurpriseExperience";

interface DemoShellProps {
  scene: React.ReactNode;
  sceneKey: string;
  index: number;
  total: number;
  progress: number;
  playing: boolean;
  finished: boolean;
  onTogglePlaying: () => void;
  onNext: () => void;
  onBack: () => void;
  onReplay: () => void;
  onStepSelect: (index: number) => void;
  accent?: string;
  label: string;
  steps: DemoStepDef[];
}

/** Renders the scene with a fade/scale transition inside the lab frame. */
export function DemoViewport({
  scene,
  sceneKey,
}: {
  scene: React.ReactNode;
  sceneKey: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="relative min-h-[380px] w-full overflow-hidden sm:min-h-[460px] lg:min-h-[500px]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={sceneKey}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.01, y: -8 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
          aria-live="polite"
        >
          {scene}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

interface ControlButtonProps {
  onClick: () => void;
  label: string;
  disabled?: boolean;
  children: React.ReactNode;
}

function ControlButton({ onClick, label, disabled, children }: ControlButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-[#c9a84c]/40 hover:text-white disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}

/** Shared control bar + progress for every interactive demo. */
export function DemoControls(props: DemoShellProps) {
  const reduce = useReducedMotion();
  const accent = props.accent ?? "#c9a84c";
  const { onNext, onBack, onTogglePlaying } = props;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onBack();
      } else if (e.key === " " || e.key === "k") {
        e.preventDefault();
        onTogglePlaying();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNext, onBack, onTogglePlaying]);

  return (
    <div
      className="border-t border-white/10 px-4 py-3"
      aria-label={`${props.label} playback controls`}
    >
      <div className="mx-auto flex max-w-md items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={props.onTogglePlaying}
          aria-label={props.playing && !props.finished ? "Pause demo" : "Play demo"}
          title={props.playing && !props.finished ? "Pause" : "Play"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#17120a] shadow-[0_6px_20px_rgba(201,168,76,0.25)] transition-transform hover:scale-105"
          style={{ background: accent }}
        >
          {props.playing && !props.finished ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5" />
          )}
        </button>

        <ControlButton
          onClick={props.onBack}
          label="Previous step"
          disabled={props.index === 0}
        >
          <ChevronLeft className="h-4 w-4" />
        </ControlButton>

        <div className="flex flex-1 flex-col gap-1.5">
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(props.progress)}
            aria-label="Demo progress"
            className="h-1 w-full overflow-hidden rounded-full bg-white/10"
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: accent }}
              animate={{ width: `${props.progress}%` }}
              transition={{ duration: reduce ? 0 : 0.4, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-center gap-1" aria-label="Steps">
            {props.steps.map((step, i) => {
              const active = i === props.index;
              const passed = i < props.index;
              return (
                <button
                  key={step.id}
                  type="button"
                  aria-label={`Go to step ${i + 1}`}
                  onClick={() => props.onStepSelect(i)}
                  className="h-1.5 w-4 rounded-full transition-colors"
                  style={{
                    background: active
                      ? accent
                      : passed
                        ? "rgba(255,255,255,0.4)"
                        : "rgba(255,255,255,0.15)",
                  }}
                />
              );
            })}
          </div>
        </div>

        <ControlButton onClick={props.onNext} label="Next step" disabled={props.finished}>
          <ChevronRight className="h-4 w-4" />
        </ControlButton>

        <ControlButton onClick={props.onReplay} label="Replay demo">
          <RotateCcw className="h-4 w-4" />
        </ControlButton>
      </div>
      <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-white/30">
        {props.index + 1} / {props.total} · use ← → keys
      </p>
    </div>
  );
}