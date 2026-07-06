"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { defaultSurprise } from "./defaultSurprise";
import { useSurprise } from "./hooks/useSurprise";
import type { SurpriseConfig } from "./types/SurpriseConfig";
import type { ThemeConfig } from "@/components/home/countdown/types/ThemeConfig";

interface SurpriseContextValue {
  config: SurpriseConfig;
  theme: ThemeConfig;
  targetDate: Date | null;
  isActive: boolean;
  isCountdownExpired: boolean;
  showCountdown: boolean;
  showReveal: boolean;
}

const SurpriseContext = createContext<SurpriseContextValue | null>(null);

interface SurpriseProviderProps {
  children: ReactNode;
  config?: SurpriseConfig;
}

export function SurpriseProvider({ children, config }: SurpriseProviderProps) {
  const surprise = useSurprise(config);

  const value = useMemo(
    () => ({
      config: surprise.config,
      theme: surprise.theme,
      targetDate: surprise.targetDate,
      isActive: surprise.isActive,
      isCountdownExpired: surprise.isCountdownExpired,
      showCountdown: surprise.showCountdown,
      showReveal: surprise.showReveal,
    }),
    [surprise]
  );

  return (
    <SurpriseContext.Provider value={value}>
      {children}
    </SurpriseContext.Provider>
  );
}

export function useSurpriseContext(): SurpriseContextValue {
  const ctx = useContext(SurpriseContext);
  if (!ctx) {
    // Fallback to default if no provider
    const fallback = useSurprise(defaultSurprise);
    return {
      config: fallback.config,
      theme: fallback.theme,
      targetDate: fallback.targetDate,
      isActive: fallback.isActive,
      isCountdownExpired: fallback.isCountdownExpired,
      showCountdown: fallback.showCountdown,
      showReveal: fallback.showReveal,
    };
  }
  return ctx;
}