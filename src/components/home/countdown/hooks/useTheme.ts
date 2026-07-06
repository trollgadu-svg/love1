"use client";

import { useMemo } from "react";
import type { SurpriseType, ThemeConfig } from "../types/ThemeConfig";
import { getTheme } from "../constants/themePresets";

interface UseThemeOptions {
  type?: SurpriseType;
  overrides?: Partial<ThemeConfig>;
}

export function useTheme({ type = "proposal", overrides }: UseThemeOptions = {}) {
  const theme = useMemo(() => {
    const base = getTheme(type);
    if (!overrides) return base;
    return {
      ...base,
      ...overrides,
      colors: { ...base.colors, ...overrides.colors },
      typography: { ...base.typography, ...overrides.typography },
      animations: { ...base.animations, ...overrides.animations },
      particles: { ...base.particles, ...overrides.particles },
    };
  }, [type, overrides]);

  return theme;
}