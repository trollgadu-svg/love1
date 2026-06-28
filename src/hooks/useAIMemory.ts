"use client";

import { useState, useEffect, useCallback } from "react";
import {
  initMemory,
  getMemory,
  updateMemoryField,
  updateMemoryFields,
  getMemorySummary,
  hasMemoryData,
  clearMemory,
  extractMemoryFromForm,
  collectMemories,
  saveGenerationContext,
} from "@/data/aiEngine/memory-engine";
import type { UserMemory, OccasionCategory } from "@/data/aiEngine/types";

export function useAIMemory() {
  const [memory, setMemory] = useState<UserMemory>(initMemory);
  const [showMemoryPanel, setShowMemoryPanel] = useState(false);

  useEffect(() => {
    setMemory(getMemory());
  }, []);

  const refreshMemory = useCallback(() => {
    setMemory({ ...getMemory() });
  }, []);

  const updateField = useCallback(<K extends keyof UserMemory>(field: K, value: UserMemory[K]) => {
    updateMemoryField(field, value);
    refreshMemory();
  }, [refreshMemory]);

  const updateFields = useCallback((updates: Partial<UserMemory>) => {
    updateMemoryFields(updates);
    refreshMemory();
  }, [refreshMemory]);

  const extractFromForm = useCallback((formData: Record<string, string>) => {
    const updates = extractMemoryFromForm(formData);
    if (Object.keys(updates).length > 0) {
      updateMemoryFields(updates);
    }
  }, [updateFields]);

  const saveContext = useCallback((occasion: OccasionCategory | null) => {
    saveGenerationContext(occasion);
  }, []);

  const handleClear = useCallback(() => {
    clearMemory();
    refreshMemory();
  }, [refreshMemory]);

  const summary = getMemorySummary();
  const hasData = hasMemoryData();
  const memories = collectMemories();

  return {
    memory,
    summary,
    hasData,
    memories,
    showMemoryPanel,
    setShowMemoryPanel,
    updateField,
    updateFields,
    extractFromForm,
    saveContext,
    clearMemory: handleClear,
    refreshMemory,
  };
}