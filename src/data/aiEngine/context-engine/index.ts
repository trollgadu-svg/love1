// ─── AI Context Engine ───────────────────────────────────────────────
// Smart context engine that adapts writing style per occasion

import type { OccasionCategory, OccasionConfig } from "../types";

// ─── Occasion Configurations ─────────────────────────────────────────
export const occasionConfigs: Record<OccasionCategory, OccasionConfig> = {
  birthday: {
    greetings: [
      "Happy birthday to the most incredible person I know",
      "On your special day, I find myself reflecting on how much you mean to me",
      "Another year around the sun, and you've only become more extraordinary",
      "Today the world celebrates the day you were born, but I celebrate the day my life became better",
    ],
    vocabulary: ["celebrate", "joy", "blessing", "gift", "cherish", "milestone", "radiant", "special"],
    emotion: ["gratitude", "admiration", "joy", "hope", "tenderness"],
    paragraphFlow: ["reflection", "admiration", "memories", "future", "celebration"],
    endings: [
      "Happy birthday, my love. You are the greatest gift life has ever given me.",
      "May your day be as beautiful as the light you bring to my world. Happy birthday.",
      "Here's to you, to us, and to many more birthdays together. I love you.",
    ],
  },
  anniversary: {
    greetings: [
      "Happy anniversary, my love. Another year of loving you has passed, and my heart is fuller than ever",
      "As I look back on our journey together, I am overwhelmed with gratitude",
      "Today marks another year of us, and I would choose you all over again",
      "With every passing year, our love grows deeper, richer, and more beautiful",
    ],
    vocabulary: ["journey", "forever", "growing", "memories", "milestone", "commitment", "deeper", "together"],
    emotion: ["nostalgia", "gratitude", "deep love", "pride", "hope"],
    paragraphFlow: ["reflection", "journey", "memories", "growth", "future", "promise"],
    endings: [
      "Happy anniversary, my love. Here's to us and to forever.",
      "Every year with you is the best year of my life. Happy anniversary.",
      "I would choose you in every lifetime. Happy anniversary, my darling.",
    ],
  },
  apology: {
    greetings: [
      "I'm writing this because I need you to know how truly sorry I am",
      "I've been thinking about my actions, and I realize how much I hurt you",
      "Words alone cannot undo what I've done, but I need you to know my heart",
      "I failed you, and I'm deeply sorry. You deserve better, and I want to be better",
    ],
    vocabulary: ["sorry", "understand", "heal", "trust", "growth", "forgiveness", "commitment", "change"],
    emotion: ["remorse", "vulnerability", "hope", "love", "determination"],
    paragraphFlow: ["acknowledgment", "remorse", "understanding", "commitment", "hope"],
    endings: [
      "I love you. I'm sorry. And I'm committed to earning back your trust.",
      "Please give me the chance to show you that I can be the partner you deserve.",
      "I will spend as long as it takes to heal what I've broken. I love you.",
    ],
  },
  proposal: {
    greetings: [
      "From the moment I met you, I knew my life had changed forever",
      "I've been searching for the right words, but the truth is simple — I want to spend my life with you",
      "Every moment with you has led me to this question, the most important I'll ever ask",
      "You are my past, my present, and my future. And I want to make that official",
    ],
    vocabulary: ["forever", "promise", "future", "together", "eternity", "soulmate", "commitment", "always"],
    emotion: ["love", "hope", "excitement", "vulnerability", "certainty"],
    paragraphFlow: ["reflection", "journey", "realization", "promise", "question"],
    endings: [
      "So I ask you now, with all my heart — will you marry me?",
      "Will you make me the happiest person in the world and say yes?",
      "I'm on one knee, with my whole heart in my hands. Will you be mine forever?",
    ],
  },
  "missing-you": {
    greetings: [
      "I miss you. Every moment without you feels incomplete",
      "The distance between us feels unbearable today, but our love is stronger than any miles",
      "I've been counting the days until I can hold you again",
      "Missing you has become a part of who I am — a constant ache that reminds me how much I love you",
    ],
    vocabulary: ["distance", "missing", "longing", "waiting", "counting", "closer", "together", "hold"],
    emotion: ["longing", "love", "hope", "tenderness", "patience"],
    paragraphFlow: ["missing", "memories", "hope", "promise", "reunion"],
    endings: [
      "I'm counting down the moments until I can hold you again. I love you.",
      "Distance means so little when someone means so much. I love you, always.",
      "Until we're together again, know that you are loved beyond measure.",
    ],
  },
  "long-distance": {
    greetings: [
      "Even though we're miles apart, you're always in my heart",
      "The miles between us are many, but my love travels faster than any distance",
      "Every day apart is a day closer to the day we're together again",
      "Distance has taught me that our love is stronger than anything",
    ],
    vocabulary: ["miles", "distance", "stronger", "waiting", "together", "connection", "faith", "trust"],
    emotion: ["love", "hope", "strength", "faith", "longing"],
    paragraphFlow: ["acknowledgment", "strength", "memories", "hope", "future"],
    endings: [
      "The distance is temporary, but our love is forever. Stay strong, my love.",
      "Every mile between us is worth it because I know you're waiting at the end.",
      "I love you across every mile, every time zone, every moment. Always.",
    ],
  },
  wedding: {
    greetings: [
      "Today, I marry my best friend, my soulmate, my everything",
      "On this beautiful day, I make you a promise that will last a lifetime",
      "As I stand here before you, my heart is overflowing with love and gratitude",
      "Today is the beginning of our forever, and I couldn't be more ready",
    ],
    vocabulary: ["forever", "promise", "husband", "wife", "eternity", "sacred", "vows", "always"],
    emotion: ["joy", "love", "gratitude", "excitement", "peace"],
    paragraphFlow: ["reflection", "journey", "promise", "vows", "future"],
    endings: [
      "Today, I give you my heart, my soul, and my forever. I love you.",
      "I promise to love you, cherish you, and choose you every single day.",
      "This is my vow to you — to love you unconditionally, for all of my days.",
    ],
  },
  "good-morning": {
    greetings: [
      "Good morning, my love. Before the world demands your attention, I wanted to be the first voice in your heart today",
      "As the sun rises on a new day, I find myself thinking of you",
      "I hope you woke up feeling refreshed and ready to embrace the day ahead",
      "Good morning, beautiful. Today is a new day, and I'm grateful to share it with you",
    ],
    vocabulary: ["morning", "sunrise", "new day", "hope", "energy", "fresh", "bright", "today"],
    emotion: ["hope", "encouragement", "love", "warmth", "optimism"],
    paragraphFlow: ["greeting", "encouragement", "love", "confidence", "send-off"],
    endings: [
      "Have a beautiful day, my love. I'll be thinking of you.",
      "Go out there and shine today. I believe in you.",
      "Make today amazing. I love you more than words can say.",
    ],
  },
  "good-night": {
    greetings: [
      "Good night, my love. As the day comes to an end, I wanted to be the last thought in your mind",
      "As the stars begin to light up the sky, I find myself sending a wish up to them — a wish that you sleep peacefully",
      "Close your eyes and take a deep breath. Let go of everything that troubled you today",
      "The day is done, and all I can think about is how much I love you",
    ],
    vocabulary: ["peace", "rest", "dreams", "stars", "night", "calm", "gentle", "sleep"],
    emotion: ["peace", "love", "comfort", "tenderness", "protection"],
    paragraphFlow: ["greeting", "release", "comfort", "love", "goodnight"],
    endings: [
      "Sleep well, my love. I'll be dreaming of you.",
      "Good night, my darling. You are loved beyond measure.",
      "Rest now, knowing that you are deeply, completely loved.",
    ],
  },
  valentine: {
    greetings: [
      "Happy Valentine's Day, my love. Today is all about celebrating the beautiful love we share",
      "On this day of love, I find myself reflecting on how lucky I am to have you",
      "Every day with you feels like Valentine's Day, but today I get to shout it from the rooftops",
      "Roses are red, violets are blue, but nothing compares to the love I have for you",
    ],
    vocabulary: ["love", "heart", "romance", "passion", "sweetheart", "valentine", "adore", "cherish"],
    emotion: ["romance", "passion", "gratitude", "joy", "devotion"],
    paragraphFlow: ["greeting", "reflection", "admiration", "gratitude", "promise"],
    endings: [
      "Happy Valentine's Day, my love. You are my forever Valentine.",
      "Thank you for being my Valentine today and every day. I love you.",
      "You are the love of my life, today and always. Happy Valentine's Day.",
    ],
  },
  christmas: {
    greetings: [
      "Merry Christmas, my love. In this season of giving, I find myself most grateful for the gift of you",
      "The lights are twinkling, the snow is falling, and my heart is full of love for you",
      "Christmas is magical, but the real magic is having you in my life",
      "Wrapped in the warmth of the season, I find myself thinking of you",
    ],
    vocabulary: ["Christmas", "joy", "peace", "wonder", "gift", "warmth", "family", "together"],
    emotion: ["joy", "gratitude", "warmth", "love", "peace"],
    paragraphFlow: ["greeting", "reflection", "gratitude", "memories", "wishes"],
    endings: [
      "Merry Christmas, my love. You are the greatest gift I've ever received.",
      "Wishing you the most beautiful Christmas, filled with love and joy.",
      "May your Christmas be as wonderful as the love you bring to my life.",
    ],
  },
  "new-year": {
    greetings: [
      "Happy New Year, my love. As one chapter ends and another begins, I'm grateful to start it with you",
      "A new year stretches before us, full of possibilities, and I want to explore every one with you",
      "The clock is ticking toward midnight, and my only wish is that you're by my side",
      "New year, new beginnings, but my love for you remains the same — eternal",
    ],
    vocabulary: ["new year", "fresh", "beginning", "future", "hope", "resolution", "together", "journey"],
    emotion: ["hope", "excitement", "love", "optimism", "gratitude"],
    paragraphFlow: ["reflection", "gratitude", "hope", "promise", "future"],
    endings: [
      "Happy New Year, my love. Here's to us and to the beautiful year ahead.",
      "I can't wait to see what this year brings us. I love you.",
      "The best is yet to come, and I'm so glad I get to face it with you.",
    ],
  },
  "just-because": {
    greetings: [
      "I was thinking about you today — which is nothing new because you're always on my mind",
      "No special reason for this letter. Just wanted to remind you how much you mean to me",
      "Sometimes the best reasons to say 'I love you' are the ones that don't need a reason at all",
      "Out of nowhere, a smile spread across my face as I thought of you",
    ],
    vocabulary: ["love", "thinking", "grateful", "happy", "smile", "heart", "always", "forever"],
    emotion: ["love", "gratitude", "joy", "tenderness", "admiration"],
    paragraphFlow: ["greeting", "reflection", "admiration", "gratitude", "love"],
    endings: [
      "I love you. That's all. That's everything.",
      "Just wanted you to know that you are loved, always.",
      "No reason, no occasion — just love. I love you.",
    ],
  },
  engagement: {
    greetings: [
      "My love, from the moment I met you, I knew there was something special about you",
      "Today, I want to ask you the most important question I'll ever ask",
      "Every moment with you has led us here, and I couldn't be more certain",
      "You are my best friend, my confidante, and the love of my life",
    ],
    vocabulary: ["forever", "promise", "engagement", "future", "together", "soulmate", "always", "yes"],
    emotion: ["love", "excitement", "hope", "vulnerability", "certainty"],
    paragraphFlow: ["reflection", "journey", "realization", "promise", "question"],
    endings: [
      "Will you make me the happiest person in the world and say yes?",
      "I'm asking with all my heart — will you spend your life with me?",
      "Say yes, and let's begin our forever together.",
    ],
  },
  "first-date": {
    greetings: [
      "I've been replaying our first date in my mind, and I can't stop smiling",
      "From the moment we met, I felt a connection I can't explain",
      "I remember every detail of the first time we were together",
      "There was something about you from the very beginning",
    ],
    vocabulary: ["first", "nervous", "excited", "connection", "magic", "beginning", "spark", "chemistry"],
    emotion: ["excitement", "hope", "joy", "vulnerability", "anticipation"],
    paragraphFlow: ["memory", "feeling", "connection", "hope", "future"],
    endings: [
      "I can't wait to see where this journey takes us.",
      "Thank you for that beautiful beginning. Here's to many more moments.",
      "From that first moment, I knew you were special. I still believe that.",
    ],
  },
  promise: {
    greetings: [
      "I make you this promise, from the deepest part of my heart",
      "Some things need to be said out loud, and this is one of them",
      "I want you to know, without a shadow of a doubt, what you mean to me",
      "This is my solemn vow to you, written from my heart",
    ],
    vocabulary: ["promise", "vow", "always", "forever", "commitment", "faithful", "true", "devoted"],
    emotion: ["certainty", "love", "devotion", "strength", "peace"],
    paragraphFlow: ["intention", "promise", "commitment", "reassurance", "love"],
    endings: [
      "This is my promise to you. I will never break it.",
      "I promise you this, today and always. I love you.",
      "You have my word, my heart, and my forever. I promise.",
    ],
  },
  "thank-you": {
    greetings: [
      "I don't say it enough, but thank you. Thank you for everything",
      "My heart is full of gratitude for you today",
      "Thank you for being the incredible person that you are",
      "I've been meaning to write this letter for a while — to tell you how grateful I am",
    ],
    vocabulary: ["grateful", "thankful", "blessed", "appreciate", "gratitude", "thank you", "gift", "blessing"],
    emotion: ["gratitude", "love", "humility", "joy", "admiration"],
    paragraphFlow: ["gratitude", "reasons", "impact", "love", "promise"],
    endings: [
      "Thank you for being you. I love you more than words can say.",
      "I am endlessly grateful for you. Thank you for everything.",
      "Thank you for loving me. It's the greatest gift I've ever received.",
    ],
  },
  "get-well-soon": {
    greetings: [
      "I'm thinking of you and sending all my love and healing energy your way",
      "I hate that you're not feeling well, but I want you to know I'm here for you",
      "Rest, recover, and let me take care of you. Your only job right now is to heal",
      "Sending you the warmest hugs and the strongest wishes for a speedy recovery",
    ],
    vocabulary: ["heal", "rest", "recover", "strong", "better", "care", "health", "peace"],
    emotion: ["care", "love", "concern", "hope", "tenderness"],
    paragraphFlow: ["concern", "care", "encouragement", "presence", "hope"],
    endings: [
      "Take all the time you need to heal. I'll be right here when you're ready.",
      "Get well soon, my love. The world needs your light.",
      "Rest now, and know that you are deeply loved. I'm here for you.",
    ],
  },
  graduation: {
    greetings: [
      "Congratulations, my love! Today, you've achieved something incredible",
      "I've watched you work so hard for this moment, and I couldn't be prouder",
      "Today marks the beginning of a new chapter, and I'm so excited for you",
      "All your hard work, late nights, and dedication have paid off. I'm so proud",
    ],
    vocabulary: ["proud", "achievement", "graduate", "success", "future", "accomplish", "dream", "celebrate"],
    emotion: ["pride", "joy", "excitement", "admiration", "hope"],
    paragraphFlow: ["celebration", "pride", "journey", "future", "encouragement"],
    endings: [
      "Congratulations, my love. This is just the beginning of your amazing journey.",
      "I am so incredibly proud of you. The world is yours for the taking.",
      "You did it. And I knew you would. I love you and I'm so proud.",
    ],
  },
};

// ─── Get Occasion Config ─────────────────────────────────────────────
export function getOccasionConfig(occasion: OccasionCategory): OccasionConfig {
  return occasionConfigs[occasion] || occasionConfigs["just-because"];
}

// ─── Get Greeting for Occasion ───────────────────────────────────────
export function getOccasionGreeting(occasion: OccasionCategory): string {
  const config = getOccasionConfig(occasion);
  return config.greetings[Math.floor(Math.random() * config.greetings.length)];
}

// ─── Get Vocabulary for Occasion ─────────────────────────────────────
export function getOccasionVocabulary(occasion: OccasionCategory): string[] {
  return getOccasionConfig(occasion).vocabulary;
}

// ─── Get Emotion Profile for Occasion ────────────────────────────────
export function getOccasionEmotions(occasion: OccasionCategory): string[] {
  return getOccasionConfig(occasion).emotion;
}

// ─── Get Paragraph Flow for Occasion ─────────────────────────────────
export function getOccasionFlow(occasion: OccasionCategory): string[] {
  return getOccasionConfig(occasion).paragraphFlow;
}

// ─── Get Ending for Occasion ─────────────────────────────────────────
export function getOccasionEnding(occasion: OccasionCategory): string {
  const config = getOccasionConfig(occasion);
  return config.endings[Math.floor(Math.random() * config.endings.length)];
}

// ─── Map old occasion to new occasion category ───────────────────────
export function mapOccasion(occasion: string): OccasionCategory {
  const mapping: Record<string, OccasionCategory> = {
    "just-because": "just-because",
    birthday: "birthday",
    anniversary: "anniversary",
    "valentines-day": "valentine",
    apology: "apology",
    "missing-you": "missing-you",
    "good-morning": "good-morning",
    "good-night": "good-night",
    engagement: "engagement",
    "first-date": "first-date",
    "long-distance": "long-distance",
    wedding: "wedding",
    promise: "promise",
    "thank-you": "thank-you",
    "get-well-soon": "get-well-soon",
    graduation: "graduation",
    christmas: "christmas",
    "new-year": "new-year",
    proposal: "proposal",
  };
  return mapping[occasion] || "just-because";
}