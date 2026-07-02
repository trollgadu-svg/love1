"use client";

import { useCallback, useEffect, useRef } from "react";

export interface AnalyticsEvent {
  name: string;
  category?: string;
  label?: string;
  value?: number;
  properties?: Record<string, unknown>;
}

export function useAnalytics() {
  const queue = useRef<AnalyticsEvent[]>([]);

  const track = useCallback((event: AnalyticsEvent) => {
    queue.current.push(event);

    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", event.name, {
        event_category: event.category,
        event_label: event.label,
        value: event.value,
        ...event.properties,
      });
    }

    if (process.env.NODE_ENV === "development") {
      console.log("[Analytics]", event);
    }
  }, []);

  const pageView = useCallback((path: string, title: string) => {
    track({
      name: "page_view",
      properties: { path, title },
    });
  }, [track]);

  const articleView = useCallback((articleId: string, title: string) => {
    track({
      name: "article_view",
      category: "engagement",
      label: articleId,
      properties: { title },
    });
  }, [track]);

  const scrollDepth = useCallback((percentage: number) => {
    track({
      name: "scroll_depth",
      category: "engagement",
      value: percentage,
      properties: { percentage },
    });
  }, [track]);

  const ctaClick = useCallback((ctaName: string, location: string) => {
    track({
      name: "cta_click",
      category: "conversion",
      label: ctaName,
      properties: { location },
    });
  }, [track]);

  const share = useCallback((method: string, contentId: string) => {
    track({
      name: "share",
      category: "engagement",
      label: method,
      properties: { contentId },
    });
  }, [track]);

  return { track, pageView, articleView, scrollDepth, ctaClick, share };
}

export function useTimeOnPage() {
  const startTime = useRef<number>(Date.now());

  useEffect(() => {
    startTime.current = Date.now();

    const handleLeave = () => {
      const duration = (Date.now() - startTime.current) / 1000;
      console.log("[Analytics] Time on page:", Math.round(duration), "seconds");
    };

    document.addEventListener("visibilitychange", handleLeave);
    return () => document.removeEventListener("visibilitychange", handleLeave);
  }, []);

  return Math.floor((Date.now() - startTime.current) / 1000);
}

export function useReadingDepth(onDepthChange?: (depth: number) => void) {
  useEffect(() => {
    const handler = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const depth = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
      onDepthChange?.(depth);
    };

    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [onDepthChange]);

  const trackDepth = useCallback((depth: number) => {
    console.log("[Analytics] Reading depth:", depth + "%");
  }, []);

  return { trackDepth };
}

export function trackEvent(event: AnalyticsEvent) {
  console.log("[Analytics Track]", event);
}

export function useScrollDepth(thresholds = [25, 50, 75, 100]) {
  const triggered = useRef<Set<number>>(new Set());
  const onScroll = useCallback((callback: (depth: number) => void) => {
    const handler = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percentage = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;

      for (const t of thresholds) {
        if (percentage >= t && !triggered.current.has(t)) {
          triggered.current.add(t);
          callback(t);
        }
      }
    };

    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [thresholds, triggered]);

  return { onScroll };
}

export function useA11y() {
  const trapFocus = useCallback((element: HTMLElement | null) => {
    if (!element) return;

    const focusable = element.querySelectorAll(
      'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0] as HTMLElement;
    const last = focusable[focusable.length - 1] as HTMLElement;

    const handler = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    element.addEventListener("keydown", handler);
    first?.focus();

    return () => element.removeEventListener("keydown", handler);
  }, []);

  return { trapFocus };
}

export function usePrintStyles() {
  useEffect(() => {
    const style = document.createElement("style");
    style.id = "print-styles";
    style.textContent = `
      @media print {
        nav, footer, .no-print { display: none !important; }
        * { background: white !important; color: black !important; }
        a { text-decoration: underline; }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);
}