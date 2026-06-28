// ─── LoveVerse Session Cache ──────────────────────────────────────────
// Caches repeated generation requests during a session.
// Avoids unnecessary regeneration when the same request is made twice.

import type { LoveLetterRequest, LoveLetterResponse } from "../types";

// ─── Cache Entry ──────────────────────────────────────────────────────
interface CacheEntry {
  response: LoveLetterResponse;
  timestamp: number;
  hits: number;
}

// ─── Cache Configuration ──────────────────────────────────────────────
const DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes
const MAX_ENTRIES = 50;

// ─── In-Memory Cache ──────────────────────────────────────────────────
class SessionCache {
  private cache: Map<string, CacheEntry> = new Map();
  private ttl: number;

  constructor(ttl: number = DEFAULT_TTL) {
    this.ttl = ttl;
  }

  // ─── Generate cache key from request ────────────────────────────────
  private buildKey(request: LoveLetterRequest): string {
    const parts = [
      request.recipient,
      request.tone,
      request.occasion,
      request.style,
      request.length,
      request.partnerName,
      request.nickname,
      request.memory?.substring(0, 50),
      request.futureDream?.substring(0, 50),
      request.favoriteThing?.substring(0, 50),
    ];
    return parts.join("::").toLowerCase();
  }

  // ─── Get cached response ────────────────────────────────────────────
  get(request: LoveLetterRequest): LoveLetterResponse | null {
    const key = this.buildKey(request);
    const entry = this.cache.get(key);

    if (!entry) return null;

    // Check TTL
    if (Date.now() - entry.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }

    entry.hits++;
    return entry.response;
  }

  // ─── Set cached response ────────────────────────────────────────────
  set(request: LoveLetterRequest, response: LoveLetterResponse): void {
    // Evict oldest if at capacity
    if (this.cache.size >= MAX_ENTRIES) {
      let oldestKey: string | null = null;
      let oldestTime = Infinity;
      for (const [key, entry] of this.cache.entries()) {
        if (entry.timestamp < oldestTime) {
          oldestTime = entry.timestamp;
          oldestKey = key;
        }
      }
      if (oldestKey) this.cache.delete(oldestKey);
    }

    const key = this.buildKey(request);
    this.cache.set(key, {
      response,
      timestamp: Date.now(),
      hits: 1,
    });
  }

  // ─── Check if request is cached ─────────────────────────────────────
  has(request: LoveLetterRequest): boolean {
    return this.get(request) !== null;
  }

  // ─── Clear cache ────────────────────────────────────────────────────
  clear(): void {
    this.cache.clear();
  }

  // ─── Get cache stats ────────────────────────────────────────────────
  stats(): { size: number; maxSize: number; ttl: number } {
    return {
      size: this.cache.size,
      maxSize: MAX_ENTRIES,
      ttl: this.ttl,
    };
  }
}

// ─── Singleton instance ───────────────────────────────────────────────
export const sessionCache = new SessionCache();

export default SessionCache;