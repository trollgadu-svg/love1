// ─── Version History Manager ─────────────────────────────────────────
// Tracks all versions of a letter, allowing users to restore previous versions

export interface LetterVersion {
  id: number;
  letter: string;
  timestamp: number;
  label: string;
  scores?: {
    romance: number;
    emotion: number;
    personalization: number;
    originality: number;
  };
}

const VERSIONS_KEY = "loveverse_letter_versions";
const MAX_VERSIONS = 20;

export function saveVersion(
  letter: string,
  label: string,
  scores?: LetterVersion["scores"]
): LetterVersion[] {
  const versions = getVersions();
  const newVersion: LetterVersion = {
    id: Date.now(),
    letter,
    timestamp: Date.now(),
    label,
    scores,
  };
  
  versions.unshift(newVersion);
  
  // Keep only max versions
  if (versions.length > MAX_VERSIONS) {
    versions.pop();
  }
  
  try {
    localStorage.setItem(VERSIONS_KEY, JSON.stringify(versions));
  } catch {
    // Storage full or unavailable
  }
  
  return versions;
}

export function getVersions(): LetterVersion[] {
  try {
    const stored = localStorage.getItem(VERSIONS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // Parse error
  }
  return [];
}

export function restoreVersion(versionId: number): LetterVersion | null {
  const versions = getVersions();
  const version = versions.find(v => v.id === versionId);
  return version || null;
}

export function deleteVersion(versionId: number): LetterVersion[] {
  const versions = getVersions().filter(v => v.id !== versionId);
  try {
    localStorage.setItem(VERSIONS_KEY, JSON.stringify(versions));
  } catch {
    // Storage full or unavailable
  }
  return versions;
}

export function clearVersions(): void {
  try {
    localStorage.removeItem(VERSIONS_KEY);
  } catch {
    // Unavailable
  }
}

// ─── Favorites/Collections ─────────────────────────────────────────────

export interface SavedLetter {
  id: string;
  letter: string;
  title: string;
  timestamp: number;
  recipient: string;
  occasion: string;
  tone: string;
  favorite: boolean;
  collection?: string;
  scores?: LetterVersion["scores"];
}

const SAVED_LETTERS_KEY = "loveverse_saved_letters";

export function saveLetter(
  letter: string,
  title: string,
  recipient: string,
  occasion: string,
  tone: string,
  scores?: SavedLetter["scores"]
): SavedLetter[] {
  const saved = getSavedLetters();
  const newSaved: SavedLetter = {
    id: `letter_${Date.now()}`,
    letter,
    title,
    timestamp: Date.now(),
    recipient,
    occasion,
    tone,
    favorite: false,
    scores,
  };
  
  saved.unshift(newSaved);
  
  try {
    localStorage.setItem(SAVED_LETTERS_KEY, JSON.stringify(saved));
  } catch {
    // Storage full or unavailable
  }
  
  return saved;
}

export function getSavedLetters(): SavedLetter[] {
  try {
    const stored = localStorage.getItem(SAVED_LETTERS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // Parse error
  }
  return [];
}

export function toggleFavorite(letterId: string): SavedLetter[] {
  const saved = getSavedLetters();
  const found = saved.find(s => s.id === letterId);
  if (found) {
    found.favorite = !found.favorite;
    try {
      localStorage.setItem(SAVED_LETTERS_KEY, JSON.stringify(saved));
    } catch {
      // Storage full
    }
  }
  return saved;
}

export function deleteSavedLetter(letterId: string): SavedLetter[] {
  const saved = getSavedLetters().filter(s => s.id !== letterId);
  try {
    localStorage.setItem(SAVED_LETTERS_KEY, JSON.stringify(saved));
  } catch {
    // Storage full
  }
  return saved;
}

export function renameSavedLetter(letterId: string, newTitle: string): SavedLetter[] {
  const saved = getSavedLetters();
  const found = saved.find(s => s.id === letterId);
  if (found) {
    found.title = newTitle;
    try {
      localStorage.setItem(SAVED_LETTERS_KEY, JSON.stringify(saved));
    } catch {
      // Storage full
    }
  }
  return saved;
}

export function getFavorites(): SavedLetter[] {
  return getSavedLetters().filter(s => s.favorite);
}

export function getRecentlyGenerated(): SavedLetter[] {
  return getSavedLetters().slice(0, 10);
}

// ─── History (recent generations) ──────────────────────────────────────
const HISTORY_KEY = "loveverse_letter_history";

export function addToHistory(
  letter: string,
  recipient: string,
  occasion: string
): void {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    let history: Array<{ letter: string; recipient: string; occasion: string; timestamp: number }> = [];
    if (stored) {
      history = JSON.parse(stored);
    }
    
    history.unshift({ letter, recipient, occasion, timestamp: Date.now() });
    
    // Keep last 10
    if (history.length > 10) {
      history = history.slice(0, 10);
    }
    
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Storage full or unavailable
  }
}

export function getHistory(): Array<{ letter: string; recipient: string; occasion: string; timestamp: number }> {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // Parse error
  }
  return [];
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Unavailable
  }
}