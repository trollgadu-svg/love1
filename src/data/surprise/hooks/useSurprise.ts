import { useMemo } from "react";
import { defaultSurprise } from "../defaultSurprise";
import type { SurpriseConfig } from "../types/SurpriseConfig";
import type { SurpriseType } from "@/components/home/countdown/types/ThemeConfig";
import { getTheme } from "@/components/home/countdown/constants/themePresets";

const DATE_HAS_TIMEZONE = /(z|[+-]\d{2}:?\d{2})$/i;

function getTimezoneOffset(timezone: string): string | null {
  const normalized = timezone.trim().toLowerCase();

  if (normalized === "utc" || normalized === "etc/utc") return "Z";
  if (normalized === "asia/kolkata" || normalized === "asia/calcutta") return "+05:30";

  return null;
}

function parseCountdownDate(date: string, timezone: string): Date {
  if (DATE_HAS_TIMEZONE.test(date)) return new Date(date);

  const offset = getTimezoneOffset(timezone);
  if (offset) return new Date(`${date}${offset}`);

  return new Date(date);
}

export function useSurprise(config?: SurpriseConfig) {
  const surprise = config ?? defaultSurprise;
  const theme = useMemo(() => getTheme(surprise.type as SurpriseType), [surprise.type]);

  const targetDate = surprise.countdown.enabled
    ? parseCountdownDate(surprise.countdown.date, surprise.countdown.timezone)
    : null;

  const isCountdownExpired = targetDate
    ? new Date() >= targetDate
    : false;

  const isActive = surprise.active && !!targetDate;

  const showCountdown = isActive && !isCountdownExpired;
  const showReveal = isActive && isCountdownExpired;

  return {
    config: surprise,
    theme,
    targetDate,
    isActive,
    isCountdownExpired,
    showCountdown,
    showReveal,
  };
}
