// ─── LoveVerse AI Utilities ───────────────────────────────────────────
// Shared utility functions for the AI engine.

// ─── Random Helpers ───────────────────────────────────────────────────
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function pickRandomExclude<T>(arr: T[], exclude: T[]): T {
  const filtered = arr.filter((item) => !exclude.includes(item));
  if (filtered.length === 0) return pickRandom(arr);
  return pickRandom(filtered);
}

export function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ─── Text Helpers ─────────────────────────────────────────────────────
export function ensurePeriod(text: string): string {
  const trimmed = text.trim();
  if (!/[.!?]/.test(trimmed.slice(-1))) {
    return trimmed + ".";
  }
  return trimmed;
}

export function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export function readingTime(text: string): number {
  return Math.max(1, Math.ceil(wordCount(text) / 200));
}

export function generateTitle(
  partnerName: string,
  recipient: string
): string {
  return `A Love Letter for ${partnerName || recipient || "You"}`;
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export function memoize<T>(fn: () => T): () => T {
  let cached: T | undefined;
  let called = false;
  return () => {
    if (!called) {
      cached = fn();
      called = true;
    }
    return cached as T;
  };
}