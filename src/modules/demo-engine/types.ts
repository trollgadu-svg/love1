/**
 * Shared types for the LoveVerse interactive demo engine.
 *
 * This file was referenced by every module in `src/modules/demo-engine` but
 * was missing from the repository (pre-existing build breakage). The shapes
 * below are reconstructed from the exact consumption sites:
 *
 * - DemoShell.tsx / useDemoExperience.ts -> DemoStepDef, DemoController
 * - PersonalizationPanel.tsx / birthdayDemoData.ts -> PersonalizationState
 * - DemoExperienceSelector.tsx -> DemoCategory, DemoExperienceMeta
 * - birthday-surprise/demos/* -> DemoExperienceProps
 */

import type { ComponentType } from "react";

/** A single step of an interactive demo. */
export interface DemoStepDef {
  id: string;
  label?: string;
  durationMs: number;
}

/** Controller returned by useDemoExperience and consumed by DemoShell. */
export interface DemoController {
  index: number;
  total: number;
  progress: number;
  playing: boolean;
  finished: boolean;
  step: DemoStepDef;
  next: () => void;
  back: () => void;
  replay: () => void;
  pause: () => void;
  play: () => void;
  togglePlaying: () => void;
  goTo: (index: number) => void;
}

/** Personalization state collected by the demo engine. */
export interface PersonalizationState {
  name: string;
  from: string;
  relationship: string;
}

/** Demo experience categories (used to anchor demo cards). */
export type DemoCategory = "birthday" | "proposal";

/** The dynamic loader type used by DemoExperienceSelector. */
export type DemoLoaderType = ComponentType<DemoExperienceProps>;

/** Metadata for a selectable demo experience card. */
export interface DemoExperienceMeta {
  id: string;
  name: string;
  description: string;
  tone: string;
  duration: string;
  surface: string;
  accent: string;
  thumbnail: React.ReactNode;
  loader?: DemoLoaderType | null;
}

/**
 * Props passed to every rendered demo experience (e.g. BirthdayGiftBoxDemo).
 */
export interface DemoExperienceProps {
  personalization: PersonalizationState;
  onClose: () => void;
  onTryAnother: () => void;
  onCompleted?: () => void;
}