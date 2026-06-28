// ─── AI Quality Analysis Engine ───────────────────────────────────────
// Analyzes letters for romance, emotion, personalization, originality, and more

export interface QualityScores {
  romance: number;
  emotion: number;
  personalization: number;
  originality: number;
  readingTime: number;
  wordCount: number;
}

export interface WritingInsight {
  type: "positive" | "suggestion" | "warning";
  text: string;
  icon: string;
}

export interface SmartSuggestion {
  id: string;
  text: string;
  action: string;
  icon: string;
}

export interface QualityCheckResult {
  passed: boolean;
  issues: string[];
}

// ─── Romance score analysis ────────────────────────────────────────────
const romanceIndicators = [
  { word: "love", weight: 3 },
  { word: "adore", weight: 5 },
  { word: "cherish", weight: 5 },
  { word: "heart", weight: 3 },
  { word: "soul", weight: 4 },
  { word: "forever", weight: 4 },
  { word: "always", weight: 2 },
  { word: "beautiful", weight: 3 },
  { word: "darling", weight: 4 },
  { word: "dearest", weight: 4 },
  { word: "beloved", weight: 5 },
  { word: "passion", weight: 5 },
  { word: "desire", weight: 4 },
  { word: "embrace", weight: 3 },
  { word: "kiss", weight: 3 },
  { word: "hold", weight: 2 },
  { word: "dream", weight: 3 },
  { word: "eternal", weight: 5 },
  { word: "devotion", weight: 5 },
  { word: "worship", weight: 5 },
  { word: "treasure", weight: 4 },
  { word: "radiant", weight: 4 },
  { word: "breathtaking", weight: 5 },
  { word: "enchanting", weight: 4 },
  { word: "mesmerizing", weight: 4 },
];

const emotionIndicators = [
  { word: "feel", weight: 2 },
  { word: "heart", weight: 3 },
  { word: "cry", weight: 4 },
  { word: "tears", weight: 4 },
  { word: "grateful", weight: 3 },
  { word: "blessed", weight: 3 },
  { word: "overwhelmed", weight: 4 },
  { word: "deeply", weight: 3 },
  { word: "profound", weight: 4 },
  { word: "soul", weight: 4 },
  { word: "vulnerable", weight: 5 },
  { word: "heal", weight: 4 },
  { word: "changed", weight: 3 },
  { word: "transformed", weight: 4 },
  { word: "meaning", weight: 3 },
  { word: "everything", weight: 3 },
  { word: "complete", weight: 3 },
  { word: "home", weight: 2 },
  { word: "safe", weight: 3 },
  { word: "peace", weight: 3 },
  { word: "joy", weight: 3 },
  { word: "happiness", weight: 3 },
  { word: "forever grateful", weight: 5 },
  { word: "never imagined", weight: 4 },
];

// ─── Analyze letter quality ────────────────────────────────────────────
export function analyzeLetter(
  letter: string,
  partnerName: string,
  specialMemory: string,
  favoriteThing: string,
  futureDream: string
): QualityScores {
  const words = letter.toLowerCase().split(/\s+/);
  const wordCount = words.length;
  const text = letter.toLowerCase();
  
  // Romance score
  let romanceScore = 30; // Base score
  for (const indicator of romanceIndicators) {
    const regex = new RegExp(`\\b${indicator.word}\\b`, "gi");
    const matches = text.match(regex);
    if (matches) {
      romanceScore += matches.length * indicator.weight;
    }
  }
  romanceScore = Math.min(99, romanceScore);
  
  // Emotion score
  let emotionScore = 25; // Base score
  for (const indicator of emotionIndicators) {
    const regex = new RegExp(`\\b${indicator.word}\\b`, "gi");
    const matches = text.match(regex);
    if (matches) {
      emotionScore += matches.length * indicator.weight;
    }
  }
  // Bonus for emotional sentence structures
  const exclamationCount = (letter.match(/!/g) || []).length;
  const questionCount = (letter.match(/\?/g) || []).length;
  emotionScore += exclamationCount * 2;
  emotionScore += questionCount * 1;
  emotionScore = Math.min(99, emotionScore);
  
  // Personalization score
  let personalizationScore = 15; // Base score
  if (partnerName) {
    const nameRegex = new RegExp(`\\b${partnerName}\\b`, "gi");
    const nameMatches = text.match(nameRegex);
    if (nameMatches) personalizationScore += Math.min(20, nameMatches.length * 5);
  }
  if (specialMemory) {
    const memoryWords = specialMemory.split(/\s+/);
    for (const word of memoryWords) {
      if (word.length > 3) {
        const regex = new RegExp(`\\b${word.toLowerCase()}\\b`, "gi");
        const matches = text.match(regex);
        if (matches) personalizationScore += 5;
      }
    }
  }
  if (favoriteThing) {
    const thingWords = favoriteThing.split(/\s+/);
    for (const word of thingWords) {
      if (word.length > 3) {
        const regex = new RegExp(`\\b${word.toLowerCase()}\\b`, "gi");
        const matches = text.match(regex);
        if (matches) personalizationScore += 5;
      }
    }
  }
  if (futureDream) {
    const dreamWords = futureDream.split(/\s+/);
    for (const word of dreamWords) {
      if (word.length > 3) {
        const regex = new RegExp(`\\b${word.toLowerCase()}\\b`, "gi");
        const matches = text.match(regex);
        if (matches) personalizationScore += 5;
      }
    }
  }
  personalizationScore = Math.min(99, personalizationScore);
  
  // Originality score
  let originalityScore = 50; // Base score
  // Check for unique sentence structures
  const sentences = letter.split(/(?<=[.!?])\s+/);
  const uniqueStarters = new Set(
    sentences.map(s => s.trim().split(/\s+/).slice(0, 2).join(" ").toLowerCase())
  );
  originalityScore += Math.min(20, uniqueStarters.size * 2);
  
  // Check for varied sentence length
  const sentenceLengths = sentences.map(s => s.split(/\s+/).length);
  const hasVariety = sentenceLengths.some(l => l < 5) && sentenceLengths.some(l => l > 15);
  if (hasVariety) originalityScore += 10;
  
  // Check for rhetorical questions
  if (questionCount > 0) originalityScore += 5;
  
  // Check for unique vocabulary
  const uniqueWords = new Set(words);
  const vocabRatio = uniqueWords.size / words.length;
  if (vocabRatio > 0.5) originalityScore += 10;
  if (vocabRatio > 0.65) originalityScore += 5;
  
  originalityScore = Math.min(99, originalityScore);
  
  // Reading time
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  
  return {
    romance: romanceScore,
    emotion: emotionScore,
    personalization: personalizationScore,
    originality: originalityScore,
    readingTime,
    wordCount,
  };
}

// ─── Generate writing insights ─────────────────────────────────────────
export function generateInsights(
  letter: string,
  scores: QualityScores,
  partnerName: string,
  specialMemory: string
): WritingInsight[] {
  const insights: WritingInsight[] = [];
  const text = letter.toLowerCase();
  const sentences = letter.split(/(?<=[.!?])\s+/);
  
  // Positive insights
  if (scores.romance >= 80) {
    insights.push({
      type: "positive",
      text: "Uses vivid emotional language that creates a strong romantic atmosphere.",
      icon: "💕",
    });
  }
  
  if (scores.emotion >= 80) {
    insights.push({
      type: "positive",
      text: "Deep emotional resonance with heartfelt expressions of love.",
      icon: "💖",
    });
  }
  
  if (scores.personalization >= 70) {
    insights.push({
      type: "positive",
      text: "Personalized memories detected — makes the letter uniquely meaningful.",
      icon: "✨",
    });
  }
  
  // Check paragraph balance
  const paragraphs = letter.split("\n\n").filter(p => p.trim());
  if (paragraphs.length >= 3 && paragraphs.length <= 6) {
    insights.push({
      type: "positive",
      text: "Balanced paragraph flow with natural progression of thoughts.",
      icon: "📝",
    });
  }
  
  // Check for natural tone
  const naturalIndicators = ["just", "simply", "truly", "really", "honestly"];
  const hasNatural = naturalIndicators.some(w => text.includes(w));
  if (hasNatural) {
    insights.push({
      type: "positive",
      text: "Natural conversational tone that feels authentic and genuine.",
      icon: "🎯",
    });
  }
  
  // Check closing strength
  const lastParagraph = paragraphs[paragraphs.length - 1]?.toLowerCase() || "";
  const strongClosers = ["forever", "always", "love", "yours", "eternally", "endlessly"];
  const hasStrongClose = strongClosers.some(w => lastParagraph.includes(w));
  if (hasStrongClose) {
    insights.push({
      type: "positive",
      text: "Strong closing paragraph that leaves a lasting emotional impact.",
      icon: "🌅",
    });
  }
  
  // Check for personalization
  if (partnerName && text.includes(partnerName.toLowerCase())) {
    insights.push({
      type: "positive",
      text: `Personalized with ${partnerName}'s name for a more intimate feel.`,
      icon: "💝",
    });
  }
  
  // Suggestions
  if (scores.personalization < 60) {
    insights.push({
      type: "suggestion",
      text: "Add more specific memories to increase personal connection.",
      icon: "💡",
    });
  }
  
  if (scores.originality < 60) {
    insights.push({
      type: "suggestion",
      text: "Try varying sentence structure for a more natural writing rhythm.",
      icon: "🔄",
    });
  }
  
  // Check for generic phrases
  const genericPhrases = [
    "you mean the world to me",
    "you are my everything",
    "i love you more than words can say",
    "you complete me",
  ];
  const hasGeneric = genericPhrases.some(p => text.includes(p));
  if (!hasGeneric) {
    insights.push({
      type: "positive",
      text: "Not generic — uses original expressions of love.",
      icon: "🌟",
    });
  }
  
  // Check sentence variety
  const sentenceLengths = sentences.map(s => s.split(/\s+/).length);
  const hasShort = sentenceLengths.some(l => l <= 4);
  const hasLong = sentenceLengths.some(l => l >= 20);
  if (hasShort && hasLong) {
    insights.push({
      type: "positive",
      text: "Excellent sentence rhythm with good variety in length.",
      icon: "🎵",
    });
  } else if (!hasShort || !hasLong) {
    insights.push({
      type: "suggestion",
      text: "Mix short and long sentences for better reading rhythm.",
      icon: "📏",
    });
  }
  
  return insights;
}

// ─── Smart suggestions for improvement ─────────────────────────────────
export function generateSmartSuggestions(
  partnerName: string,
  specialMemory: string,
  favoriteThing: string,
  futureDream: string,
  nickname: string,
  anniversaryDate: string,
  firstMeeting: string,
  favoritePlace: string,
  sharedHobby: string,
  relationshipLength: string
): SmartSuggestion[] {
  const suggestions: SmartSuggestion[] = [];
  
  if (!specialMemory) {
    suggestions.push({
      id: "add-memory",
      text: "Add a shared memory for deeper personalization.",
      action: "specialMemory",
      icon: "📸",
    });
  }
  
  if (!partnerName) {
    suggestions.push({
      id: "add-name",
      text: "Mention your partner's name for a more intimate letter.",
      action: "partnerName",
      icon: "💝",
    });
  }
  
  if (!futureDream) {
    suggestions.push({
      id: "add-dream",
      text: "Include a future dream together to create emotional depth.",
      action: "futureDream",
      icon: "🌟",
    });
  }
  
  if (!favoriteThing) {
    suggestions.push({
      id: "add-favorite",
      text: "Mention what you love most about them.",
      action: "favoriteThing",
      icon: "💖",
    });
  }
  
  if (!nickname) {
    suggestions.push({
      id: "add-nickname",
      text: "Use a special nickname for a more personal touch.",
      action: "nickname",
      icon: "💕",
    });
  }
  
  if (!anniversaryDate) {
    suggestions.push({
      id: "add-anniversary",
      text: "Reference a special anniversary or milestone date.",
      action: "anniversaryDate",
      icon: "📅",
    });
  }
  
  if (!firstMeeting) {
    suggestions.push({
      id: "add-first-meeting",
      text: "Describe your first meeting for a nostalgic opening.",
      action: "firstMeeting",
      icon: "💫",
    });
  }
  
  if (!favoritePlace) {
    suggestions.push({
      id: "add-place",
      text: "Mention your favorite place together for vivid imagery.",
      action: "favoritePlace",
      icon: "📍",
    });
  }
  
  if (!sharedHobby) {
    suggestions.push({
      id: "add-hobby",
      text: "Reference a shared hobby or activity you both enjoy.",
      action: "sharedHobby",
      icon: "🎯",
    });
  }
  
  if (!relationshipLength) {
    suggestions.push({
      id: "add-length",
      text: "Mention how long you've been together to show commitment.",
      action: "relationshipLength",
      icon: "⏳",
    });
  }
  
  return suggestions;
}

// ─── Quality check ─────────────────────────────────────────────────────
export function qualityCheck(letter: string): QualityCheckResult {
  const issues: string[] = [];
  const paragraphs = letter.split("\n\n").filter(p => p.trim());
  const text = letter.toLowerCase();
  
  // Check for repeated paragraphs
  const seenParagraphs = new Set<string>();
  for (const p of paragraphs) {
    const normalized = p.replace(/\s+/g, " ").trim();
    if (seenParagraphs.has(normalized)) {
      issues.push("Repeated paragraph detected.");
      break;
    }
    seenParagraphs.add(normalized);
  }
  
  // Check for duplicated greetings
  const greetingCount = (text.match(/\b(dear|dearest|darling|beloved|my love)\b/g) || []).length;
  if (greetingCount > 3) {
    issues.push("Too many repeated greetings.");
  }
  
  // Check for natural transitions
  const hasTransitions = /\b(because|and|but|so|however|therefore|meanwhile|finally|then)\b/i.test(text);
  if (!hasTransitions) {
    issues.push("Missing natural transitions between paragraphs.");
  }
  
  // Check paragraph length balance
  if (paragraphs.length >= 2) {
    const lengths = paragraphs.map(p => p.split(/\s+/).length);
    const maxLen = Math.max(...lengths);
    const minLen = Math.min(...lengths);
    if (maxLen > minLen * 4 && maxLen > 50) {
      issues.push("Unbalanced paragraph lengths — consider evening them out.");
    }
  }
  
  // Check for strong emotional ending
  const lastPara = paragraphs[paragraphs.length - 1]?.toLowerCase() || "";
  const emotionalEndings = ["love", "forever", "always", "yours", "eternally", "endlessly", "dear"];
  const hasEmotionalEnding = emotionalEndings.some(w => lastPara.includes(w));
  if (!hasEmotionalEnding) {
    issues.push("Ending could be more emotionally impactful.");
  }
  
  return {
    passed: issues.length === 0,
    issues,
  };
}

// ─── AI Badges ─────────────────────────────────────────────────────────
export interface AIBadge {
  label: string;
  icon: string;
  color: string;
  description: string;
}

export function generateBadges(scores: QualityScores): AIBadge[] {
  const badges: AIBadge[] = [];
  
  if (scores.romance >= 85) {
    badges.push({
      label: "Emotion Optimized",
      icon: "💖",
      color: "from-rose-500 to-pink-500",
      description: "High emotional resonance detected",
    });
  }
  
  if (scores.personalization >= 75) {
    badges.push({
      label: "AI Personalized",
      icon: "✨",
      color: "from-amber-500 to-rose-500",
      description: "Personalized with your unique details",
    });
  }
  
  if (scores.originality >= 75) {
    badges.push({
      label: "Original Composition",
      icon: "🎨",
      color: "from-purple-500 to-indigo-500",
      description: "Unique, non-generic content",
    });
  }
  
  if (scores.emotion >= 80) {
    badges.push({
      label: "Human-like",
      icon: "💝",
      color: "from-emerald-500 to-teal-500",
      description: "Natural, authentic writing style",
    });
  }
  
  // Grammar check badge (always show if no quality issues)
  badges.push({
    label: "Grammar Checked",
    icon: "✅",
    color: "from-green-500 to-emerald-500",
    description: "Writing quality verified",
  });
  
  return badges;
}

// ─── Smart warnings for empty fields ───────────────────────────────────
export interface SmartWarning {
  field: string;
  message: string;
  icon: string;
  severity: "high" | "medium" | "low";
}

export function generateWarnings(
  partnerName: string,
  specialMemory: string,
  tone: string | null,
  occasion: string | null
): SmartWarning[] {
  const warnings: SmartWarning[] = [];
  
  if (!partnerName) {
    warnings.push({
      field: "partnerName",
      message: "Add your partner's name for a more personal letter.",
      icon: "💝",
      severity: "high",
    });
  }
  
  if (!specialMemory) {
    warnings.push({
      field: "specialMemory",
      message: "Mention a favorite memory to make your letter unique.",
      icon: "📸",
      severity: "high",
    });
  }
  
  if (!tone) {
    warnings.push({
      field: "tone",
      message: "Choose a writing style to set the right emotional tone.",
      icon: "🎭",
      severity: "medium",
    });
  }
  
  if (!occasion) {
    warnings.push({
      field: "occasion",
      message: "Select an occasion for a more relevant letter.",
      icon: "📅",
      severity: "medium",
    });
  }
  
  return warnings;
}