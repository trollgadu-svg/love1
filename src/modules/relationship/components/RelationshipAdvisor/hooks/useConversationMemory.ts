'use client';

/**
 * useConversationMemory — Session-long AI memory
 *
 * Stores every user query + AI response pair so the AI can reference
 * earlier messages naturally. Never repeats advice. Maintains context
 * across multiple exchanges within a single session.
 */

import { useState, useCallback, useRef } from 'react';

export interface MemoryEntry {
  id: string;
  type: 'user' | 'ai';
  timestamp: number;
  content: string;
  /** Key themes detected for this exchange */
  themes?: string[];
  /** Emotional tone detected */
  emotionalTone?: string;
  /** Advice given in this exchange (to avoid repetition) */
  adviceGiven?: string[];
  /** User's follow-up correction, if any */
  correction?: string;
}

export interface ConversationMemory {
  entries: MemoryEntry[];
  conversationCount: number;
  currentFocus: string;
}

export function useConversationMemory() {
  const [entries, setEntries] = useState<MemoryEntry[]>([]);
  const idCounter = useRef(0);

  const addEntry = useCallback((entry: Omit<MemoryEntry, 'id' | 'timestamp'>) => {
    const newEntry: MemoryEntry = {
      ...entry,
      id: `mem-${++idCounter.current}`,
      timestamp: Date.now(),
    };
    setEntries((prev) => [...prev, newEntry]);
    return newEntry;
  }, []);

  const addUserQuery = useCallback(
    (query: string, themes?: string[], emotionalTone?: string) => {
      return addEntry({
        type: 'user',
        content: query,
        themes,
        emotionalTone,
      });
    },
    [addEntry]
  );

  const addAIResponse = useCallback(
    (content: string, adviceGiven?: string[], themes?: string[]) => {
      return addEntry({
        type: 'ai',
        content,
        adviceGiven,
        themes,
      });
    },
    [addEntry]
  );

  const addCorrection = useCallback(
    (userEntryId: string, correction: string) => {
      setEntries((prev) =>
        prev.map((e) =>
          e.id === userEntryId ? { ...e, correction } : e
        )
      );
    },
    []
  );

  /** Get all advice ever given to avoid repetition */
  const getAllAdviceGiven = useCallback((): string[] => {
    return entries
      .filter((e) => e.type === 'ai' && e.adviceGiven)
      .flatMap((e) => e.adviceGiven || []);
  }, [entries]);

  /** Get the last N exchanges for context */
  const getRecentContext = useCallback(
    (count = 3): MemoryEntry[] => {
      return entries.slice(-count * 2);
    },
    [entries]
  );

  /** Generate a memory reference string for the AI's next response */
  const getMemoryReference = useCallback((): string | null => {
    const userEntries = entries.filter((e) => e.type === 'user');
    if (userEntries.length === 0) return null;

    if (userEntries.length === 1) return null; // First query, no context yet

    const lastUser = userEntries[userEntries.length - 1];
    const prevUser = userEntries[userEntries.length - 2];

    // Detect if there's a thematic connection
    const sharedThemes = lastUser.themes?.filter(
      (t) => prevUser.themes?.includes(t)
    );

    if (sharedThemes && sharedThemes.length > 0) {
      return `Earlier you mentioned ${sharedThemes.slice(0, 2).join(' and ')}. Now you're also describing ${lastUser.content.slice(0, 60)}... Those two emotions are often connected.`;
    }

    return `You mentioned earlier: "${prevUser.content.slice(0, 80)}..." — I'm keeping that in mind as we explore this further.`;
  }, [entries]);

  /** Get all unique themes across the session */
  const getAllThemes = useCallback((): string[] => {
    const themeSet = new Set<string>();
    entries.forEach((e) => e.themes?.forEach((t) => themeSet.add(t)));
    return Array.from(themeSet);
  }, [entries]);

  /** Get all unique emotional tones */
  const getAllTones = useCallback((): string[] => {
    const toneSet = new Set<string>();
    entries.forEach((e) => {
      if (e.emotionalTone) toneSet.add(e.emotionalTone);
    });
    return Array.from(toneSet);
  }, [entries]);

  const clearMemory = useCallback(() => {
    setEntries([]);
    idCounter.current = 0;
  }, []);

  const conversationCount = useRef(0);

  const startNewConversation = useCallback(() => {
    conversationCount.current += 1;
  }, []);

  const memory: ConversationMemory = {
    entries,
    conversationCount: conversationCount.current,
    currentFocus:
      entries.filter((e) => e.type === 'user').pop()?.content.slice(0, 60) ??
      '',
  };

  return {
    memory,
    addUserQuery,
    addAIResponse,
    addCorrection,
    getAllAdviceGiven,
    getRecentContext,
    getMemoryReference,
    getAllThemes,
    getAllTones,
    clearMemory,
    startNewConversation,
  };
}