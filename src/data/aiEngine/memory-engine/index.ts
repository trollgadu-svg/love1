// ─── AI Memory Engine ────────────────────────────────────────────────
// Persistent session memory system that remembers user details

import type { UserMemory, MemorySnapshot, OccasionCategory } from "../types";
import { DEFAULT_MEMORY } from "../types";

// ─── Local Storage Keys ──────────────────────────────────────────────
const MEMORY_KEY = "loveverse_ai_memory";
const SESSION_KEY = "loveverse_ai_session";

// ─── Memory Store ────────────────────────────────────────────────────
let sessionMemory: UserMemory = { ...DEFAULT_MEMORY };
let sessionSnapshot: MemorySnapshot | null = null;

// ─── Load from storage ──────────────────────────────────────────────
function loadFromStorage(): UserMemory {
  if (typeof window === "undefined") return { ...DEFAULT_MEMORY };
  try {
    const stored = localStorage.getItem(MEMORY_KEY);
    if (stored) {
      const parsed: Partial<UserMemory> = JSON.parse(stored);
      return { ...DEFAULT_MEMORY, ...parsed };
    }
  } catch {
    // ignore parse errors
  }
  return { ...DEFAULT_MEMORY };
}

function saveToStorage(memory: UserMemory): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(MEMORY_KEY, JSON.stringify(memory));
  } catch {}
}

// ─── Save session snapshot ──────────────────────────────────────────
function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

function saveSessionSnapshot(memory: UserMemory, occasion: OccasionCategory | null): void {
  const count = (sessionSnapshot?.generatedCount || 0) + 1;
  const snapshot: MemorySnapshot = {
    id: generateId(),
    timestamp: Date.now(),
    memory: { ...memory },
    lastOccasion: occasion,
    generatedCount: count,
  };
  sessionSnapshot = snapshot;
  if (typeof window !== "undefined") {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionSnapshot));
    } catch {}
  }
}

// ─── Initialize Memory ──────────────────────────────────────────────
export function initMemory(): UserMemory {
  sessionMemory = loadFromStorage();
  return { ...sessionMemory };
}

// ─── Get Memory ─────────────────────────────────────────────────────
export function getMemory(): UserMemory {
  return { ...sessionMemory };
}

// ─── Update Memory Field ────────────────────────────────────────────
export function updateMemoryField<K extends keyof UserMemory>(
  field: K,
  value: UserMemory[K]
): UserMemory {
  sessionMemory = { ...sessionMemory, [field]: value };
  saveToStorage(sessionMemory);
  return { ...sessionMemory };
}

// ─── Update Multiple Fields ─────────────────────────────────────────
export function updateMemoryFields(updates: Partial<UserMemory>): UserMemory {
  sessionMemory = { ...sessionMemory, ...updates };
  saveToStorage(sessionMemory);
  return { ...sessionMemory };
}

// ─── Save Generation Context ────────────────────────────────────────
export function saveGenerationContext(occasion: OccasionCategory | null): void {
  saveSessionSnapshot(sessionMemory, occasion);
}

// ─── Get Session Snapshot ───────────────────────────────────────────
export function getSessionSnapshot(): MemorySnapshot | null {
  if (sessionSnapshot) return { ...sessionSnapshot };
  if (typeof window !== "undefined") {
    try {
      const stored = sessionStorage.getItem(SESSION_KEY);
      if (stored) {
        const parsed: MemorySnapshot = JSON.parse(stored);
        sessionSnapshot = parsed;
        return { ...sessionSnapshot };
      }
    } catch {
      // ignore
    }
  }
  return null;
}

// ─── Get Memory Summary ─────────────────────────────────────────────
export function getMemorySummary(): { label: string; value: string; key: keyof UserMemory }[] {
  const memory = getMemory();
  const summary: { label: string; value: string; key: keyof UserMemory }[] = [];

  if (memory.partnerName) summary.push({ label: "Partner", value: memory.partnerName, key: "partnerName" });
  if (memory.nickname) summary.push({ label: "Nickname", value: memory.nickname, key: "nickname" });
  if (memory.relationshipLength) summary.push({ label: "Together For", value: memory.relationshipLength, key: "relationshipLength" });
  if (memory.anniversaryDate) summary.push({ label: "Anniversary", value: memory.anniversaryDate, key: "anniversaryDate" });
  if (memory.favoritePlace) summary.push({ label: "Favorite Place", value: memory.favoritePlace, key: "favoritePlace" });
  if (memory.importantMemory) summary.push({ label: "Special Memory", value: memory.importantMemory, key: "importantMemory" });
  if (memory.futureDream) summary.push({ label: "Future Dream", value: memory.futureDream, key: "futureDream" });
  if (memory.favoriteThing) summary.push({ label: "Favorite Thing", value: memory.favoriteThing, key: "favoriteThing" });
  if (memory.sharedHobby) summary.push({ label: "Shared Hobby", value: memory.sharedHobby, key: "sharedHobby" });
  if (memory.firstMeeting) summary.push({ label: "First Meeting", value: memory.firstMeeting, key: "firstMeeting" });

  return summary;
}

// ─── Check if Memory Has Data ───────────────────────────────────────
export function hasMemoryData(): boolean {
  const memory = getMemory();
  return Object.values(memory).some((v) => typeof v === "string" && v.length > 0);
}

// ─── Clear Memory ───────────────────────────────────────────────────
export function clearMemory(): void {
  sessionMemory = { ...DEFAULT_MEMORY };
  sessionSnapshot = null;
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(MEMORY_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch {}
  }
}

// ─── Extract Memory from Form Data ──────────────────────────────────
export function extractMemoryFromForm(formData: {
  partnerName?: string;
  yourName?: string;
  specialMemory?: string;
  favoriteThing?: string;
  futureDream?: string;
  nickname?: string;
  firstMeeting?: string;
  favoritePlace?: string;
  sharedHobby?: string;
  relationshipLength?: string;
  anniversaryDate?: string;
  tone?: string;
}): Partial<UserMemory> {
  const updates: Partial<UserMemory> = {};

  if (formData.partnerName) updates.partnerName = formData.partnerName;
  if (formData.yourName) updates.yourName = formData.yourName;
  if (formData.specialMemory) updates.importantMemory = formData.specialMemory;
  if (formData.favoriteThing) updates.favoriteThing = formData.favoriteThing;
  if (formData.futureDream) updates.futureDream = formData.futureDream;
  if (formData.nickname) updates.nickname = formData.nickname;
  if (formData.firstMeeting) updates.firstMeeting = formData.firstMeeting;
  if (formData.favoritePlace) updates.favoritePlace = formData.favoritePlace;
  if (formData.sharedHobby) updates.sharedHobby = formData.sharedHobby;
  if (formData.relationshipLength) updates.relationshipLength = formData.relationshipLength;
  if (formData.anniversaryDate) updates.anniversaryDate = formData.anniversaryDate;

  return updates;
}

// ─── Auto-fill list of memories for generation ──────────────────────
export function collectMemories(): string[] {
  const memory = getMemory();
  const memories: string[] = [];

  if (memory.importantMemory) memories.push(memory.importantMemory);
  if (memory.favoritePlace) memories.push(`our favorite place, ${memory.favoritePlace}`);
  if (memory.firstMeeting) memories.push(memory.firstMeeting);
  if (memory.sharedHobby) memories.push(`our shared love for ${memory.sharedHobby}`);
  if (memory.futureDream) memories.push(memory.futureDream);

  return memories;
}