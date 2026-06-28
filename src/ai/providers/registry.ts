// ─── Provider Registry ────────────────────────────────────────────────
// Central registry for all AI providers.
// UI components never touch providers directly — they go through AIEngine.

import type { GenerationProvider } from "../types";
import { LocalGenerationProvider } from "./local";
import { OpenAIProvider } from "./openai";
import { GeminiProvider } from "./gemini";
import { ClaudeProvider } from "./claude";
import { GroqProvider } from "./groq";

export type ProviderName = "local" | "openai" | "gemini" | "claude" | "groq";

class ProviderRegistry {
  private providers: Map<ProviderName, GenerationProvider> = new Map();
  private defaultProvider: ProviderName = "local";

  constructor() {
    this.register("local", new LocalGenerationProvider());
    this.register("openai", new OpenAIProvider());
    this.register("gemini", new GeminiProvider());
    this.register("claude", new ClaudeProvider());
    this.register("groq", new GroqProvider());
  }

  register(name: ProviderName, provider: GenerationProvider): void {
    this.providers.set(name, provider);
  }

  get(name: ProviderName): GenerationProvider {
    const provider = this.providers.get(name);
    if (!provider) {
      throw new Error(`Provider "${name}" not found. Falling back to local.`);
    }
    return provider;
  }

  getDefault(): GenerationProvider {
    return this.get(this.defaultProvider);
  }

  setDefault(name: ProviderName): void {
    if (!this.providers.has(name)) {
      throw new Error(`Cannot set default to "${name}" — provider not registered.`);
    }
    this.defaultProvider = name;
  }

  isAvailable(name: ProviderName): boolean {
    return this.providers.has(name);
  }

  listProviders(): { name: ProviderName; displayName: string; isDefault: boolean }[] {
    const result: { name: ProviderName; displayName: string; isDefault: boolean }[] = [];
    for (const [name, provider] of this.providers) {
      result.push({
        name: name as ProviderName,
        displayName: provider.name,
        isDefault: name === this.defaultProvider,
      });
    }
    return result;
  }

  clear(): void {
    this.providers.clear();
  }
}

// ─── Singleton instance ───────────────────────────────────────────────
export const providerRegistry = new ProviderRegistry();