/**
 * LoveVerse — Relationship Advice Hub
 * Hooks barrel. Single import surface for all client hooks.
 */

export { useReadingProgress } from "./useReadingProgress";
export { useActiveSection } from "./useActiveSection";
export {
  useAnalytics,
  useTimeOnPage,
  useReadingDepth,
  trackEvent,
  useScrollDepth,
  useA11y,
  usePrintStyles,
  type AnalyticsEvent,
} from "./useAnalytics";
