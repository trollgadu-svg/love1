// ─── LoveVerse Personalization Engine ────────────────────────────────
// Injects partner name, nickname, memories, and future dreams naturally.
// Separated from generation logic so it can be used by any provider.

import type { LoveLetterRequest } from "../types";

// ─── Personalization Context ──────────────────────────────────────────
export interface PersonalizationContext {
  partnerName: string;
  nickname: string;
  memory: string;
  futureDream: string;
  favoriteThing: string;
  yourName: string;
}

// ─── Inject partner name into text ────────────────────────────────────
export function injectPartnerName(text: string, partnerName: string): string {
  if (!partnerName || text.toLowerCase().includes(partnerName.toLowerCase())) {
    return text;
  }

  const patterns = [
    { target: /my love/gi, replacement: partnerName.toLowerCase() },
    { target: /my darling/gi, replacement: partnerName.toLowerCase() },
    { target: /my dearest/gi, replacement: partnerName.toLowerCase() },
    { target: /sweetheart/gi, replacement: partnerName.toLowerCase() },
  ];

  let result = text;
  for (const pattern of patterns) {
    if (pattern.target.test(result) && Math.random() > 0.5) {
      result = result.replace(pattern.target, pattern.replacement);
      break;
    }
  }

  return result;
}

// ─── Inject nickname into text ────────────────────────────────────────
export function injectNickname(text: string, nickname: string): string {
  if (!nickname) return text;
  if (text.toLowerCase().includes(nickname.toLowerCase())) return text;

  const insertPoints = [
    /I love you/gi,
    /you are so/gi,
    /I miss you/gi,
    /I'm so grateful/gi,
  ];

  let result = text;
  for (const point of insertPoints) {
    if (point.test(result) && Math.random() > 0.6) {
      result = result.replace(point, (match) => `${nickname}, ${match.toLowerCase()}`);
      break;
    }
  }

  return result;
}

// ─── Weave memory into content ────────────────────────────────────────
export function weaveMemory(text: string, memory: string): string {
  if (!memory) return text;

  const templates = [
    `I'll never forget ${memory}. ${text.charAt(0).toLowerCase() + text.slice(1)}`,
    `${memory} — it's a moment I carry with me always. ${text}`,
    `When I think back to ${memory}, ${text.charAt(0).toLowerCase() + text.slice(1)}`,
    `${memory}. That memory reminds me that ${text.charAt(0).toLowerCase() + text.slice(1)}`,
    `I close my eyes and remember ${memory}. And in that memory, ${text.charAt(0).toLowerCase() + text.slice(1)}`,
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

// ─── Weave future dream into content ──────────────────────────────────
export function weaveFutureDream(text: string, dream: string): string {
  if (!dream) return text;

  const templates = [
    `I dream of ${dream} with you. ${text}`,
    `${text} And when I imagine ${dream}, my heart fills with so much hope.`,
    `I see us ${dream} — it's one of the futures I want most. ${text}`,
    `${text} The thought of ${dream} with you makes everything feel possible.`,
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

// ─── Inject favorite thing ────────────────────────────────────────────
export function injectFavoriteThing(text: string, thing: string): string {
  if (!thing) return text;

  const templates = [
    `One of my favorite things about you is ${thing}. ${text}`,
    `${text} And I absolutely love ${thing} about you — it's just one of the countless reasons I adore you.`,
    `${thing} — it's just one of the things that makes you so incredibly special to me. ${text}`,
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

// ─── Full personalization pipeline ────────────────────────────────────
export function personalize(
  content: string,
  context: PersonalizationContext
): string {
  let result = content;

  // Apply personalizations in order
  if (context.memory && Math.random() > 0.3) {
    const paragraphs = result.split(/\n\s*\n/);
    if (paragraphs.length > 1) {
      const insertIdx = Math.min(1, paragraphs.length - 1);
      paragraphs[insertIdx] = weaveMemory(paragraphs[insertIdx], context.memory);
      result = paragraphs.join("\n\n");
    }
  }

  if (context.futureDream && Math.random() > 0.4) {
    const paragraphs = result.split(/\n\s*\n/);
    if (paragraphs.length > 2) {
      const insertIdx = paragraphs.length - 2;
      paragraphs[insertIdx] = weaveFutureDream(
        paragraphs[insertIdx],
        context.futureDream
      );
      result = paragraphs.join("\n\n");
    }
  }

  if (context.favoriteThing && Math.random() > 0.5) {
    result = injectFavoriteThing(result, context.favoriteThing);
  }

  if (context.partnerName) {
    result = injectPartnerName(result, context.partnerName);
  }

  if (context.nickname && Math.random() > 0.6) {
    result = injectNickname(result, context.nickname);
  }

  return result;
}

// ─── Build personalization context from request ────────────────────────
export function buildContext(request: LoveLetterRequest): PersonalizationContext {
  return {
    partnerName: request.partnerName,
    nickname: request.nickname,
    memory: request.memory,
    futureDream: request.futureDream,
    favoriteThing: request.favoriteThing,
    yourName: request.yourName,
  };
}