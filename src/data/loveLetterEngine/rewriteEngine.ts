// ─── AI Rewrite Engine ────────────────────────────────────────────────
// Transforms existing letters while preserving context (recipient, occasion, memories, names)

export type RewriteMode =
  | "more-romantic"
  | "more-emotional"
  | "more-poetic"
  | "more-playful"
  | "more-elegant"
  | "simpler-language"
  | "shorter"
  | "longer"
  | "regenerate";

export type ToneMode =
  | "romantic" | "passionate" | "deep" | "comforting"
  | "luxury" | "elegant" | "poetic" | "minimal"
  | "playful" | "cute" | "supportive";

export type LengthMode = "short" | "medium" | "long" | "very-long";

export type ParagraphAction = "rewrite" | "expand" | "shorten" | "more-emotional" | "more-romantic";
export type SentenceAction = "rewrite" | "improve" | "simplify" | "more-romantic" | "make-funny";

interface LetterContext {
  recipient: string;
  occasion: string;
  partnerName: string;
  yourName: string;
  specialMemory: string;
  favoriteThing: string;
  futureDream: string;
  tone: string;
  writingStyle: string;
}

interface ParsedLetter {
  opening: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  yourName: string;
}

// ─── Romantic vocabulary by intensity ──────────────────────────────────
const romanticWords: Record<string, string[]> = {
  love: ["adore", "cherish", "treasure", "worship", "idolize", "revere"],
  beautiful: ["radiant", "breathtaking", "exquisite", "stunning", "ravishing", "enchanting"],
  heart: ["soul", "spirit", "being", "core", "essence"],
  happy: ["euphoric", "blissful", "elated", "jubilant", "transported"],
  special: ["extraordinary", "exceptional", "incomparable", "unparalleled", "singular"],
  forever: ["eternally", "endlessly", "infinitely", "perpetually", "everlastingly"],
  miss: ["yearn for", "ache for", "long for", "pine for", "crave"],
  want: ["desire", "crave", "yearn for", "dream of"],
  feel: ["experience", "sense", "embrace", "surrender to"],
  think: ["dream of", "imagine", "envision", "contemplate"],
};

const poeticWords: Record<string, string[]> = {
  love: ["the poetry of my soul", "the rhythm of my heart", "the melody of my days", "the light that guides me"],
  beautiful: ["a masterpiece of grace", "a symphony of light", "a garden of wonder", "a constellation of beauty"],
  heart: ["the chambers of my soul", "the depths of my being", "the sanctuary of my spirit"],
  eyes: ["windows to eternity", "oceans of wonder", "constellations of light", "mirrors of the divine"],
  smile: ["a sunrise that never fades", "a melody that lingers", "a gift that keeps giving"],
};

const playfulWords: Record<string, string[]> = {
  love: ["totally smitten with", "completely gone for", "absolutely bonkers about", "head-over-heels for"],
  beautiful: ["gorgeous", "drop-dead stunning", "heart-stoppingly cute", "the whole package"],
  heart: ["heart", "silly heart", "goofy heart", "heart of gold"],
  forever: ["for-ev-er", "till the cows come home", "through every adventure", "for all our tomorrows"],
};

const elegantWords: Record<string, string[]> = {
  love: ["hold in the highest esteem", "regard with profound affection", "treasure beyond measure", "honor with my devotion"],
  beautiful: ["exquisite", "refined", "sophisticated", "distinguished", "graceful"],
  heart: ["heart", "soul", "spirit", "being"],
  forever: ["eternally", "perpetually", "unceasingly", "without end"],
};

const simpleWords: Record<string, string[]> = {
  adore: ["love", "like so much", "care about"],
  cherish: ["love", "care for", "hold dear"],
  exquisite: ["beautiful", "lovely", "wonderful"],
  eternal: ["forever", "always", "never-ending"],
  profound: ["deep", "real", "true"],
  euphoric: ["so happy", "overjoyed", "thrilled"],
};

// ─── Sentence templates for rewriting ──────────────────────────────────
const romanticTemplates = [
  "Every moment with you feels like a beautiful dream I never want to wake from.",
  "You are the most extraordinary person I have ever known, and my love for you grows deeper with each passing day.",
  "When I look into your eyes, I see my entire future unfolding before me.",
  "Your love has transformed my world into something more beautiful than I ever imagined possible.",
  "I never knew what it meant to truly love until you came into my life and showed me.",
  "You are the poetry my heart has been waiting to read, the song my soul has been longing to sing.",
  "In your embrace, I have found my home. In your heart, I have found my peace.",
  "Every beat of my heart whispers your name, every breath I take is filled with thoughts of you.",
  "You are not just a part of my life — you are the best part of everything I am.",
  "My love for you is not a fleeting feeling; it is the very foundation of who I have become.",
];

const emotionalTemplates = [
  "There are no words that can fully capture what you mean to me, but I will spend my life trying to show you.",
  "You have touched parts of my heart I didn't know existed, and for that, I will be forever grateful.",
  "Sometimes I lie awake at night, overwhelmed by the depth of what I feel for you.",
  "You came into my life and changed everything. You made me believe in love again.",
  "The way you love me has healed parts of me I thought were broken forever.",
  "I carry you with me everywhere I go — in every thought, every hope, every dream.",
  "You are the most beautiful thing that has ever happened to me, and I will never take you for granted.",
  "My heart overflows with gratitude for the love we share, for the life we are building together.",
  "You have shown me what it means to be truly seen, truly known, and truly loved.",
  "I didn't know my heart could hold this much love until you came and filled every corner of it.",
];

const poeticTemplates = [
  "You are the golden thread woven through the tapestry of my days, the quiet melody beneath the noise of the world.",
  "My love for you is not bound by time or space — it exists in the spaces between heartbeats, in the silence between words.",
  "You are the moon that pulls the tides of my soul, the sun that wakes the flowers in my heart.",
  "In the garden of my life, you are the rarest bloom — the one I will nurture until my very last breath.",
  "Your love is the poetry I never knew how to write, the song I never knew how to sing.",
  "We are two souls who found each other across the vastness of time and space, and now we are forever intertwined.",
  "You are the quiet before dawn, the first light that breaks through the darkness, the promise of a new beginning.",
  "My heart speaks a language only you can understand — a language of sighs and glances and unspoken promises.",
  "You are the answer to every question my heart has ever asked, the completion of every unfinished thought.",
  "Let us be like the stars — distant yet constant, separate yet part of the same infinite sky.",
];

const playfulTemplates = [
  "I'm pretty sure you're made of sunshine and happiness, because you light up every room you walk into.",
  "If I had a dollar for every time I thought about you, I'd be rich enough to buy you a private island.",
  "You're my favorite notification, my best decision, and the reason my phone battery dies from all our photos.",
  "I love you more than pizza — and you know that's serious.",
  "You're the peanut butter to my jelly, the Wi-Fi to my phone, the coffee to my morning.",
  "I think you might be magic, because you somehow make even Mondays feel special.",
  "If loving you is wrong, I don't want to be right — but let's be honest, loving you feels incredibly right.",
  "You're the only person I'd share my dessert with. That's true love right there.",
  "I love you more than words can say, but if I had to pick a number, it would be infinity plus one.",
  "You're my favorite person to do nothing with — and that's actually everything.",
];

const elegantTemplates = [
  "It is with the deepest admiration that I reflect upon the grace and beauty you bring to my life.",
  "Your presence in my life is a gift I cherish with the utmost gratitude and reverence.",
  "I am continually inspired by the elegance of your spirit and the kindness of your heart.",
  "To know you is to understand the true meaning of grace, beauty, and refined love.",
  "Our connection is a rare and precious treasure — one I honor with every fiber of my being.",
  "You conduct yourself with a grace that leaves me in quiet awe, time and time again.",
  "The love we share is a masterpiece — carefully crafted, deeply felt, and eternally cherished.",
  "I find myself endlessly captivated by the depth of your character and the warmth of your soul.",
  "You are a person of extraordinary quality, and I am honored to walk through life beside you.",
  "Our love is not merely a feeling — it is a commitment, a privilege, and a profound blessing.",
];

const simpleTemplates = [
  "I just want you to know how much I care about you. You mean so much to me.",
  "You make my life better just by being in it. I'm so grateful for you.",
  "I love the way you make me feel — safe, happy, and completely myself.",
  "Every day with you feels like a gift. Thank you for being you.",
  "You are the best thing that has ever happened to me. I mean that from my heart.",
  "I don't need grand gestures or perfect words. I just need you.",
  "Being with you feels like coming home. You are my safe place.",
  "You make everything better — the good times and the hard times too.",
  "I love you. It's that simple. You are my everything.",
  "Thank you for loving me the way you do. It means more than you will ever know.",
];

// ─── Tone-specific vocabulary maps ─────────────────────────────────────
const toneVocabulary: Record<string, Record<string, string[]>> = {
  romantic: romanticWords,
  passionate: {
    love: ["burn for", "crave", "desire with every fiber", "ache for"],
    beautiful: ["devastatingly beautiful", "irresistible", "mesmerizing", "intoxicating"],
    heart: ["soul", "very core", "burning heart"],
    forever: ["for all eternity", "until the stars burn out", "through every lifetime"],
  },
  deep: {
    love: ["am bound to", "am connected to", "am intertwined with", "am one with"],
    beautiful: ["profoundly beautiful", "deeply meaningful", "transcendent"],
    heart: ["soul", "deepest self", "innermost being"],
    forever: ["beyond time", "across dimensions", "through every incarnation"],
  },
  comforting: {
    love: ["am here for", "will always hold", "will never let go of", "am safe with"],
    beautiful: ["warm", "gentle", "soothing", "peaceful"],
    heart: ["heart", "safe place", "refuge"],
    forever: ["always", "through every storm", "in every season"],
  },
  luxury: {
    love: ["treasure beyond measure", "hold in highest regard", "cherish with devotion"],
    beautiful: ["exquisite", "sumptuous", "magnificent", "resplendent"],
    heart: ["heart of gold", "noble spirit", "regal soul"],
    forever: ["eternally", "perpetually", "without end", "unceasingly"],
  },
  elegant: elegantWords,
  poetic: poeticWords,
  minimal: {
    love: ["love", "care for", "am here for"],
    beautiful: ["beautiful", "lovely", "wonderful"],
    heart: ["heart"],
    forever: ["always", "forever"],
  },
  playful: playfulWords,
  cute: {
    love: ["adore", "am smitten with", "have a crush on", "am crazy about"],
    beautiful: ["adorable", "cute", "sweet", "lovely"],
    heart: ["little heart", "silly heart", "happy heart"],
    forever: ["forever and ever", "for always", "till the end of time"],
  },
  supportive: {
    love: ["believe in", "am proud of", "stand beside", "cheer for"],
    beautiful: ["amazing", "incredible", "wonderful", "remarkable"],
    heart: ["heart", "spirit", "strength"],
    forever: ["always", "through it all", "every step of the way"],
  },
};

// ─── Paragraph-level rewrite templates by tone ─────────────────────────
const paragraphRewrites: Record<string, string[]> = {
  romantic: romanticTemplates,
  emotional: emotionalTemplates,
  poetic: poeticTemplates,
  playful: playfulTemplates,
  elegant: elegantTemplates,
  simple: simpleTemplates,
};

// ─── Parser ────────────────────────────────────────────────────────────
export function parseLetter(letter: string): ParsedLetter {
  const lines = letter.split("\n");
  const opening = lines[0] || "";
  
  // Find closing (starts with common closing phrases)
  const closingPatterns = [
    /^with all my love/i, /^forever yours/i, /^always & forever/i,
    /^always and forever/i, /^with endless love/i, /^yours completely/i,
    /^with my whole heart/i, /^eternally yours/i, /^yours always/i,
    /^all my love/i, /^love always/i, /^with love/i,
  ];
  
  let closingIndex = -1;
  let closing = "";
  let signature = "";
  let yourName = "";
  
  for (let i = 1; i < lines.length; i++) {
    const trimmed = lines[i].trim().toLowerCase();
    for (const pattern of closingPatterns) {
      if (pattern.test(trimmed)) {
        closingIndex = i;
        closing = lines[i];
        // Next non-empty line after closing is signature/name
        for (let j = i + 1; j < lines.length; j++) {
          if (lines[j].trim()) {
            if (!signature) {
              signature = lines[j];
            } else {
              yourName = lines[j];
            }
          }
        }
        break;
      }
    }
    if (closingIndex !== -1) break;
  }
  
  // If no closing found, use last non-empty line as name
  if (closingIndex === -1) {
    for (let i = lines.length - 1; i >= 0; i--) {
      if (lines[i].trim()) {
        yourName = lines[i];
        closingIndex = i;
        break;
      }
    }
  }
  
  // Extract paragraphs (between opening and closing)
  const paragraphLines: string[] = [];
  for (let i = 1; i < (closingIndex !== -1 ? closingIndex : lines.length); i++) {
    const line = lines[i].trim();
    if (line) {
      paragraphLines.push(line);
    }
  }
  
  return {
    opening,
    paragraphs: paragraphLines,
    closing,
    signature,
    yourName,
  };
}

// ─── Rebuild letter from parts ─────────────────────────────────────────
export function rebuildLetter(parsed: ParsedLetter): string {
  const parts: string[] = [parsed.opening, ""];
  parts.push(...parsed.paragraphs);
  parts.push("");
  if (parsed.closing) parts.push(parsed.closing);
  if (parsed.signature) parts.push(parsed.signature);
  if (parsed.yourName) parts.push(parsed.yourName);
  return parts.join("\n");
}

// ─── Apply vocabulary transformation ───────────────────────────────────
function applyVocabularyTransform(text: string, vocab: Record<string, string[]>): string {
  let result = text;
  for (const [key, replacements] of Object.entries(vocab)) {
    const pattern = new RegExp(`\\b${key}\\b`, "gi");
    if (pattern.test(result) && Math.random() > 0.4) {
      const replacement = replacements[Math.floor(Math.random() * replacements.length)];
      result = result.replace(pattern, (match) => {
        // Preserve case
        if (match[0] === match[0].toUpperCase()) {
          return replacement.charAt(0).toUpperCase() + replacement.slice(1);
        }
        return replacement;
      });
    }
  }
  return result;
}

// ─── Rewrite a paragraph with a specific tone ──────────────────────────
function rewriteParagraphWithTone(paragraph: string, tone: string, context: LetterContext): string {
  const templates = paragraphRewrites[tone] || paragraphRewrites.romantic;
  const template = templates[Math.floor(Math.random() * templates.length)];
  
  // Personalize the template with context
  let result = template;
  
  if (context.partnerName && Math.random() > 0.5) {
    const nameInsertions = [
      `${context.partnerName}, `,
      ` my ${context.partnerName}`,
      `, ${context.partnerName},`,
    ];
    const insertion = nameInsertions[Math.floor(Math.random() * nameInsertions.length)];
    const insertPoint = Math.floor(result.length * (0.2 + Math.random() * 0.3));
    result = result.slice(0, insertPoint) + insertion + result.slice(insertPoint);
  }
  
  if (context.specialMemory && Math.random() > 0.5) {
    const memoryPhrases = [
      `I think about ${context.specialMemory} and my heart fills with joy. `,
      `When I remember ${context.specialMemory}, I smile. `,
      `${context.specialMemory} — that memory is forever etched in my heart. `,
    ];
    result = memoryPhrases[Math.floor(Math.random() * memoryPhrases.length)] + result.charAt(0).toLowerCase() + result.slice(1);
  }
  
  // Apply vocabulary transformation
  const vocab = toneVocabulary[tone] || toneVocabulary.romantic;
  result = applyVocabularyTransform(result, vocab);
  
  return result;
}

// ─── Main rewrite function ─────────────────────────────────────────────
export function rewriteLetter(
  letter: string,
  mode: RewriteMode,
  context: LetterContext
): string {
  const parsed = parseLetter(letter);
  
  switch (mode) {
    case "more-romantic":
      return rewriteWithTone(parsed, "romantic", context);
    case "more-emotional":
      return rewriteWithTone(parsed, "emotional", context);
    case "more-poetic":
      return rewriteWithTone(parsed, "poetic", context);
    case "more-playful":
      return rewriteWithTone(parsed, "playful", context);
    case "more-elegant":
      return rewriteWithTone(parsed, "elegant", context);
    case "simpler-language":
      return simplifyLetter(parsed, context);
    case "shorter":
      return shortenLetter(parsed, context);
    case "longer":
      return lengthenLetter(parsed, context);
    case "regenerate":
      return regenerateLetter(parsed, context);
    default:
      return letter;
  }
}

function rewriteWithTone(parsed: ParsedLetter, tone: string, context: LetterContext): string {
  const newParagraphs = parsed.paragraphs.map(p => {
    // 70% chance to rewrite, 30% to keep original with vocabulary changes
    if (Math.random() > 0.3) {
      return rewriteParagraphWithTone(p, tone, context);
    }
    const vocab = toneVocabulary[tone] || toneVocabulary.romantic;
    return applyVocabularyTransform(p, vocab);
  });
  
  return rebuildLetter({ ...parsed, paragraphs: newParagraphs });
}

function simplifyLetter(parsed: ParsedLetter, context: LetterContext): string {
  const newParagraphs = parsed.paragraphs.map(p => {
    // Replace complex words with simpler ones
    let result = p;
    for (const [complex, simple] of Object.entries(simpleWords)) {
      const pattern = new RegExp(`\\b${complex}\\b`, "gi");
      if (pattern.test(result) && Math.random() > 0.3) {
        const replacement = simple[Math.floor(Math.random() * simple.length)];
        result = result.replace(pattern, replacement);
      }
    }
    // Shorten long sentences
    const sentences = result.split(/(?<=[.!?])\s+/);
    const shortened = sentences.map(s => {
      const words = s.split(/\s+/);
      if (words.length > 20 && Math.random() > 0.5) {
        return words.slice(0, 15).join(" ") + ".";
      }
      return s;
    });
    return shortened.join(" ");
  });
  
  return rebuildLetter({ ...parsed, paragraphs: newParagraphs });
}

function shortenLetter(parsed: ParsedLetter, context: LetterContext): string {
  // Keep only 1-2 paragraphs, make them concise
  const maxParagraphs = Math.min(2, parsed.paragraphs.length);
  const newParagraphs = parsed.paragraphs.slice(0, maxParagraphs).map(p => {
    const sentences = p.split(/(?<=[.!?])\s+/);
    // Keep only first 2-3 sentences
    const keepCount = Math.min(3, sentences.length);
    return sentences.slice(0, keepCount).join(" ");
  });
  
  return rebuildLetter({ ...parsed, paragraphs: newParagraphs });
}

function lengthenLetter(parsed: ParsedLetter, context: LetterContext): string {
  const newParagraphs = [...parsed.paragraphs];
  
  // Add 1-3 new paragraphs
  const addCount = 1 + Math.floor(Math.random() * 3);
  const tones = ["romantic", "emotional", "poetic", "elegant"];
  
  for (let i = 0; i < addCount; i++) {
    const tone = tones[Math.floor(Math.random() * tones.length)];
    const templates = paragraphRewrites[tone] || paragraphRewrites.romantic;
    const template = templates[Math.floor(Math.random() * templates.length)];
    
    let newPara = template;
    if (context.partnerName && Math.random() > 0.5) {
      newPara = `${context.partnerName}, ${newPara.charAt(0).toLowerCase() + newPara.slice(1)}`;
    }
    if (context.specialMemory && Math.random() > 0.5) {
      newPara = `I'll never forget ${context.specialMemory}. ${newPara.charAt(0).toLowerCase() + newPara.slice(1)}`;
    }
    
    // Insert at random position
    const insertAt = Math.floor(Math.random() * (newParagraphs.length + 1));
    newParagraphs.splice(insertAt, 0, newPara);
  }
  
  // Expand existing paragraphs
  const expanded = newParagraphs.map(p => {
    if (Math.random() > 0.5) {
      const sentences = p.split(/(?<=[.!?])\s+/);
      if (sentences.length < 4) {
        const tone = tones[Math.floor(Math.random() * tones.length)];
        const templates = paragraphRewrites[tone] || paragraphRewrites.romantic;
        const extra = templates[Math.floor(Math.random() * templates.length)];
        return p + " " + extra.charAt(0).toLowerCase() + extra.slice(1);
      }
    }
    return p;
  });
  
  return rebuildLetter({ ...parsed, paragraphs: expanded });
}

function regenerateLetter(parsed: ParsedLetter, context: LetterContext): string {
  // Completely new letter structure
  const tones = ["romantic", "emotional", "poetic", "elegant", "playful"];
  const tone = tones[Math.floor(Math.random() * tones.length)];
  
  // New opening
  const newOpenings = [
    `My Dearest ${context.partnerName || "Love"},`,
    `To the One Who Holds My Heart,`,
    `My Beloved ${context.partnerName || "Love"},`,
    `My Darling ${context.partnerName || "Love"},`,
    `To My ${context.partnerName || "Dearest"},`,
    `My Everything,`,
    `To the Most Beautiful Soul I Know,`,
  ];
  const newOpening = newOpenings[Math.floor(Math.random() * newOpenings.length)];
  
  // Generate 3-5 new paragraphs
  const paraCount = 3 + Math.floor(Math.random() * 3);
  const newParagraphs: string[] = [];
  
  for (let i = 0; i < paraCount; i++) {
    const paraTone = tones[Math.floor(Math.random() * tones.length)];
    const templates = paragraphRewrites[paraTone] || paragraphRewrites.romantic;
    let template = templates[Math.floor(Math.random() * templates.length)];
    
    // Personalize
    if (context.partnerName && Math.random() > 0.4) {
      template = template.replace(/you/gi, (match) => 
        Math.random() > 0.7 ? `${context.partnerName}` : match
      );
    }
    if (context.specialMemory && i === 1 && Math.random() > 0.3) {
      template = `I'll never forget ${context.specialMemory}. ${template.charAt(0).toLowerCase() + template.slice(1)}`;
    }
    if (context.futureDream && i === paraCount - 1 && Math.random() > 0.3) {
      template = `${template} I dream of ${context.futureDream} with you.`;
    }
    if (context.favoriteThing && Math.random() > 0.6) {
      template = `One of my favorite things about you is ${context.favoriteThing}. ${template.charAt(0).toLowerCase() + template.slice(1)}`;
    }
    
    newParagraphs.push(template);
  }
  
  // New closing
  const newClosings = [
    "With all my love,",
    "Forever yours,",
    "Always & forever,",
    "With endless love,",
    "Yours completely,",
    "With my whole heart,",
    "Eternally yours,",
    "All my love, always,",
  ];
  const newClosing = newClosings[Math.floor(Math.random() * newClosings.length)];
  
  return rebuildLetter({
    opening: newOpening,
    paragraphs: newParagraphs,
    closing: newClosing,
    signature: "",
    yourName: context.yourName || (context.partnerName ? `Your ${context.partnerName}` : "Your Love"),
  });
}

// ─── Tone change (preserves structure, changes wording) ────────────────
export function changeTone(letter: string, tone: ToneMode, context: LetterContext): string {
  const parsed = parseLetter(letter);
  const vocab = toneVocabulary[tone] || toneVocabulary.romantic;
  
  const newParagraphs = parsed.paragraphs.map(p => {
    let result = p;
    // Apply vocabulary transformation
    result = applyVocabularyTransform(result, vocab);
    
    // Add tone-specific sentence
    if (Math.random() > 0.6) {
      const templates = paragraphRewrites[tone] || paragraphRewrites.romantic;
      const extra = templates[Math.floor(Math.random() * templates.length)];
      result = result + " " + extra.charAt(0).toLowerCase() + extra.slice(1);
    }
    
    return result;
  });
  
  return rebuildLetter({ ...parsed, paragraphs: newParagraphs });
}

// ─── Length change ─────────────────────────────────────────────────────
export function changeLength(letter: string, length: LengthMode, context: LetterContext): string {
  const parsed = parseLetter(letter);
  
  switch (length) {
    case "short":
      return shortenLetter(parsed, context);
    case "medium": {
      // Aim for 2-3 paragraphs
      if (parsed.paragraphs.length > 3) {
        return rebuildLetter({ ...parsed, paragraphs: parsed.paragraphs.slice(0, 3) });
      }
      if (parsed.paragraphs.length < 2) {
        return lengthenLetter(parsed, context);
      }
      return letter;
    }
    case "long": {
      if (parsed.paragraphs.length < 3) {
        return lengthenLetter(parsed, context);
      }
      if (parsed.paragraphs.length > 5) {
        return rebuildLetter({ ...parsed, paragraphs: parsed.paragraphs.slice(0, 5) });
      }
      return letter;
    }
    case "very-long": {
      if (parsed.paragraphs.length < 5) {
        return lengthenLetter(parsed, context);
      }
      return letter;
    }
    default:
      return letter;
  }
}

// ─── Paragraph rewrite ─────────────────────────────────────────────────
export function rewriteParagraph(
  letter: string,
  paragraphIndex: number,
  action: ParagraphAction,
  context: LetterContext
): string {
  const parsed = parseLetter(letter);
  
  if (paragraphIndex < 0 || paragraphIndex >= parsed.paragraphs.length) {
    return letter;
  }
  
  const original = parsed.paragraphs[paragraphIndex];
  let rewritten = original;
  
  switch (action) {
    case "rewrite": {
      const tones = ["romantic", "emotional", "poetic", "elegant"];
      const tone = tones[Math.floor(Math.random() * tones.length)];
      rewritten = rewriteParagraphWithTone(original, tone, context);
      break;
    }
    case "expand": {
      const tones = ["romantic", "emotional", "poetic"];
      const tone = tones[Math.floor(Math.random() * tones.length)];
      const templates = paragraphRewrites[tone] || paragraphRewrites.romantic;
      const extra = templates[Math.floor(Math.random() * templates.length)];
      rewritten = original + " " + extra.charAt(0).toLowerCase() + extra.slice(1);
      break;
    }
    case "shorten": {
      const sentences = original.split(/(?<=[.!?])\s+/);
      const keepCount = Math.max(1, Math.ceil(sentences.length / 2));
      rewritten = sentences.slice(0, keepCount).join(" ");
      break;
    }
    case "more-emotional":
      rewritten = rewriteParagraphWithTone(original, "emotional", context);
      break;
    case "more-romantic":
      rewritten = rewriteParagraphWithTone(original, "romantic", context);
      break;
  }
  
  const newParagraphs = [...parsed.paragraphs];
  newParagraphs[paragraphIndex] = rewritten;
  
  return rebuildLetter({ ...parsed, paragraphs: newParagraphs });
}

// ─── Sentence rewrite ──────────────────────────────────────────────────
export function rewriteSentence(
  letter: string,
  paragraphIndex: number,
  sentenceIndex: number,
  action: SentenceAction,
  context: LetterContext
): string {
  const parsed = parseLetter(letter);
  
  if (paragraphIndex < 0 || paragraphIndex >= parsed.paragraphs.length) {
    return letter;
  }
  
  const paragraph = parsed.paragraphs[paragraphIndex];
  const sentences = paragraph.split(/(?<=[.!?])\s+/);
  
  if (sentenceIndex < 0 || sentenceIndex >= sentences.length) {
    return letter;
  }
  
  const original = sentences[sentenceIndex];
  let rewritten = original;
  
  switch (action) {
    case "rewrite": {
      const tones = ["romantic", "emotional", "poetic", "elegant", "playful"];
      const tone = tones[Math.floor(Math.random() * tones.length)];
      const templates = paragraphRewrites[tone] || paragraphRewrites.romantic;
      rewritten = templates[Math.floor(Math.random() * templates.length)];
      break;
    }
    case "improve": {
      const vocab = toneVocabulary.romantic;
      rewritten = applyVocabularyTransform(original, vocab);
      break;
    }
    case "simplify": {
      let result = original;
      for (const [complex, simple] of Object.entries(simpleWords)) {
        const pattern = new RegExp(`\\b${complex}\\b`, "gi");
        if (pattern.test(result)) {
          const replacement = simple[Math.floor(Math.random() * simple.length)];
          result = result.replace(pattern, replacement);
        }
      }
      rewritten = result;
      break;
    }
    case "more-romantic":
      rewritten = rewriteParagraphWithTone(original, "romantic", context);
      break;
    case "make-funny": {
      const templates = paragraphRewrites.playful;
      rewritten = templates[Math.floor(Math.random() * templates.length)];
      break;
    }
  }
  
  sentences[sentenceIndex] = rewritten;
  const newParagraph = sentences.join(" ");
  const newParagraphs = [...parsed.paragraphs];
  newParagraphs[paragraphIndex] = newParagraph;
  
  return rebuildLetter({ ...parsed, paragraphs: newParagraphs });
}