// ─── LoveVerse AIEngine ──────────────────────────────────────────────
// Enterprise-grade AI generation orchestrator.
// The single entry point for all AI operations.
// UI components call AIEngine.generate() and never know which provider is used.

import type {
  LoveLetterRequest,
  LoveLetterResponse,
  GenerationProvider,
} from "./types";
import { AI_ENGINE_VERSION } from "./types";
import { providerRegistry, type ProviderName } from "./providers";
import { validateRequest } from "./validators";
import { generate } from "./generator";
import { sessionCache } from "./cache";

// ─── AIEngine Configuration ───────────────────────────────────────────
export interface AIEngineConfig {
  defaultProvider: ProviderName;
  enableCache: boolean;
}

const DEFAULT_CONFIG: AIEngineConfig = {
  defaultProvider: "local",
  enableCache: true,
};

// ─── AIEngine Class ───────────────────────────────────────────────────
class AIEngine {
  private config: AIEngineConfig;
  private provider: GenerationProvider;

  constructor(config: Partial<AIEngineConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.provider = providerRegistry.get(this.config.defaultProvider);
  }

  // ─── Generate a love letter ─────────────────────────────────────────
  async generate(request: LoveLetterRequest): Promise<LoveLetterResponse> {
    // 1. Validate request
    const validation = validateRequest(request);
    if (!validation.valid) {
      throw new AIEngineError(
        "VALIDATION_FAILED",
        validation.errors.map((e) => e.message).join("; ")
      );
    }

    // 2. Check cache
    if (this.config.enableCache) {
      const cached = sessionCache.get(request);
      if (cached) {
        return {
          ...cached,
          metadata: {
            ...cached.metadata,
            provider: `${cached.metadata.provider} (cached)`,
          },
        };
      }
    }

    // 3. Generate
    const response = await generate(this.provider, request);

    // 4. Cache result
    if (this.config.enableCache) {
      sessionCache.set(request, response);
    }

    return response;
  }

  // ─── Switch provider at runtime ─────────────────────────────────────
  useProvider(name: ProviderName): void {
    this.provider = providerRegistry.get(name);
    this.config.defaultProvider = name;
  }

  // ─── Get current provider info ──────────────────────────────────────
  getProviderInfo(): { name: string; version: string } {
    return {
      name: this.provider.name,
      version: this.provider.version,
    };
  }

  // ─── Get all available providers ────────────────────────────────────
  listProviders(): { name: ProviderName; displayName: string; isDefault: boolean }[] {
    return providerRegistry.listProviders();
  }

  // ─── Clear session cache ────────────────────────────────────────────
  clearCache(): void {
    sessionCache.clear();
  }

  // ─── Update engine config ───────────────────────────────────────────
  configure(config: Partial<AIEngineConfig>): void {
    this.config = { ...this.config, ...config };
    if (config.defaultProvider) {
      this.provider = providerRegistry.get(config.defaultProvider);
    }
  }

  // ─── Get engine version ─────────────────────────────────────────────
  getVersion(): string {
    return AI_ENGINE_VERSION;
  }
}

// ─── Custom Error ─────────────────────────────────────────────────────
export class AIEngineError extends Error {
  constructor(
    public code: string,
    message: string
  ) {
    super(`[AIEngine:${code}] ${message}`);
    this.name = "AIEngineError";
  }
}

// ─── Singleton instance ───────────────────────────────────────────────
export const aiEngine = new AIEngine();

// ─── Convenience export: generate directly ────────────────────────────
export async function generateLoveLetter(
  request: LoveLetterRequest
): Promise<LoveLetterResponse> {
  return aiEngine.generate(request);
}