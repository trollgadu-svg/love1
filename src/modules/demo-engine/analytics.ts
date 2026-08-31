"use client";

interface GtagWindow extends Window {
  gtag?: (
    command: "event",
    name: string,
    params?: Record<string, string | number | boolean | undefined>,
  ) => void;
}

export function trackDemoEvent(
  name: string,
  params: Record<string, string | number | boolean | undefined> = {},
) {
  if (typeof window === "undefined") return;
  const gtagWindow = window as GtagWindow;
  gtagWindow.gtag?.("event", name, {
    event_category: "demo_experience",
    ...params,
  });
}

