import { ROMANTIC, DATE, TRAVEL, ADVENTURE, MEMORY, PHOTO, CHALLENGE, SEASONAL } from "./index";
import type { BucketItem, Category, Difficulty, Duration, BudgetTier, GeneratorInput, GeneratorResult, CategoryMeta, Question, QuestionOption } from "./types";

export const BUCKET_LIST: BucketItem[] = [
  ...ROMANTIC, ...DATE, ...TRAVEL, ...ADVENTURE, ...MEMORY, ...PHOTO, ...CHALLENGE, ...SEASONAL,
];

export const CATEGORIES: CategoryMeta[] = [
  { key: "romantic", label: "Romantic Goals", description: "Dreamy experiences designed for deep connection and intimacy.", icon: "Heart" },
  { key: "date", label: "Date Night Ideas", description: "Creative and fun date nights for every mood and budget.", icon: "Sparkles" },
  { key: "travel", label: "Travel Goals", description: "Incredible destinations and journeys to explore together.", icon: "Globe" },
  { key: "adventure", label: "Adventure Goals", description: "Thrilling activities that push your boundaries as a team.", icon: "Mountain" },
  { key: "memory", label: "Memory Making", description: "Ways to document and preserve your beautiful love story.", icon: "Camera" },
  { key: "photo", label: "Photo Checklist", description: "Must-capture moments for your couple's photo collection.", icon: "Camera" },
  { key: "challenge", label: "Relationship Challenges", description: "Fun challenges that strengthen your bond and build habits.", icon: "Target" },
  { key: "seasonal", label: "Seasonal Goals", description: "Perfect activities for every season and holiday.", icon: "Calendar" },
];

export function getCategoryItemCount(category: Category): number {
  return BUCKET_LIST.filter((item) => item.category === category).length;
}

export const DIFFICULTIES: { key: Difficulty; label: string; color: string }[] = [
  { key: "easy", label: "Easy", color: "from-emerald-500 to-green-600" },
  { key: "medium", label: "Medium", color: "from-amber-500 to-orange-600" },
  { key: "hard", label: "Challenge", color: "from-rose-500 to-red-600" },
];

export const DURATIONS: { key: Duration; label: string }[] = [
  { key: "weekend", label: "Weekend" },
  { key: "month", label: "1 Month" },
  { key: "six-months", label: "6 Months" },
  { key: "year", label: "1 Year" },
  { key: "lifetime", label: "Lifetime" },
];

export const BUDGETS: { key: BudgetTier; label: string }[] = [
  { key: "free", label: "Free" },
  { key: "low", label: "Budget" },
  { key: "medium", label: "Moderate" },
  { key: "high", label: "Splurge" },
];

export const QUESTIONS: Question[] = [
  {
    id: "stage",
    question: "What stage is your relationship in?",
    options: [
      { value: "new", label: "New Love", icon: "Sparkles", description: "Just started dating or less than a year" },
      { value: "dating", label: "Dating", icon: "Heart", description: "In a committed relationship, 1-3 years" },
      { value: "serious", label: "Serious", icon: "Gem", description: "Long-term partnership, 3+ years" },
      { value: "engaged", label: "Engaged", icon: "Crown", description: "Planning your future together" },
      { value: "married", label: "Married", icon: "Infinity", description: "Building a life together" },
    ],
  },
  {
    id: "budget",
    question: "What's your ideal budget for activities?",
    options: [
      { value: "free", label: "Free", icon: "Heart", description: "No-cost activities and adventures" },
      { value: "low", label: "Budget-Friendly", icon: "Gem", description: "Under $50 per activity" },
      { value: "medium", label: "Moderate", icon: "Star", description: "$50-$200 per activity" },
      { value: "high", label: "Splurge", icon: "Crown", description: "No budget limits, go all out" },
    ],
  },
  {
    id: "interests",
    question: "What interests you most?",
    multiple: true,
    options: [
      { value: "food", label: "Food & Cooking", icon: "Utensils", description: "Culinary experiences" },
      { value: "nature", label: "Nature & Outdoors", icon: "TreePine", description: "Outdoor adventures" },
      { value: "travel", label: "Travel & Exploration", icon: "Globe", description: "Exploring new places" },
      { value: "arts", label: "Arts & Culture", icon: "Palette", description: "Creative and cultural" },
      { value: "adventure", label: "Adventure & Thrills", icon: "Mountain", description: "Exciting activities" },
      { value: "relaxation", label: "Relaxation & Wellness", icon: "Gem", description: "Peaceful moments" },
      { value: "music", label: "Music & Entertainment", icon: "Music", description: "Live shows and music" },
      { value: "learning", label: "Learning & Growth", icon: "BookOpen", description: "Skills and knowledge" },
    ],
  },
  {
    id: "loveLanguage",
    question: "What's your primary love language?",
    options: [
      { value: "quality-time", label: "Quality Time", icon: "Heart", description: "Undivided attention and presence" },
      { value: "acts-of-service", label: "Acts of Service", icon: "Heart", description: "Actions speak louder than words" },
      { value: "physical-touch", label: "Physical Touch", icon: "Heart", description: "Connection through touch" },
      { value: "words-affirmation", label: "Words of Affirmation", icon: "Heart", description: "Verbal expressions of love" },
      { value: "receiving-gifts", label: "Receiving Gifts", icon: "Gift", description: "Thoughtful presents and surprises" },
    ],
  },
  {
    id: "timeAvailable",
    question: "How much time can you dedicate?",
    options: [
      { value: "weekend", label: "Weekends", icon: "Calendar", description: "Mostly free on weekends" },
      { value: "evenings", label: "Evenings", icon: "Moon", description: "Weekday evenings work best" },
      { value: "flexible", label: "Flexible", icon: "Sun", description: "We can make time anytime" },
      { value: "vacations", label: "Vacations Only", icon: "Plane", description: "Limited to holidays and PTO" },
    ],
  },
  {
    id: "setting",
    question: "Do you prefer indoor or outdoor activities?",
    options: [
      { value: "indoor", label: "Indoors", icon: "Home", description: "Cozy indoor experiences" },
      { value: "outdoor", label: "Outdoors", icon: "TreePine", description: "Fresh air and nature" },
      { value: "both", label: "Both", icon: "Sparkles", description: "A mix of everything" },
    ],
  },
  {
    id: "adventureLevel",
    question: "What's your comfort level with adventure?",
    options: [
      { value: "mild", label: "Mild", icon: "Smile", description: "Gentle and relaxing activities" },
      { value: "moderate", label: "Moderate", icon: "Target", description: "Some excitement is good" },
      { value: "extreme", label: "Extreme", icon: "Rocket", description: "The more thrilling the better" },
    ],
  },
  {
    id: "season",
    question: "What season do you prefer?",
    options: [
      { value: "spring", label: "Spring", icon: "Flower", description: "Blooming and fresh" },
      { value: "summer", label: "Summer", icon: "Sun", description: "Warm and bright" },
      { value: "autumn", label: "Autumn", icon: "Leaf", description: "Cozy and colorful" },
      { value: "winter", label: "Winter", icon: "Snowflake", description: "Cold and magical" },
      { value: "all", label: "All Seasons", icon: "Calendar", description: "Year-round fun" },
    ],
  },
];

export function generateBucketList(input: GeneratorInput): GeneratorResult {
  const score = 75 + Math.round(Math.random() * 20);
  let filtered = [...BUCKET_LIST];

  if (input.budget !== "high") {
    const budgetMap: Record<string, BudgetTier[]> = {
      free: ["free"],
      low: ["free", "low"],
      medium: ["free", "low", "medium"],
      high: ["free", "low", "medium", "high"],
    };
    const allowed = budgetMap[input.budget] || ["free", "low", "medium"];
    filtered = filtered.filter((item) => allowed.includes(item.budget));
  }

  if (input.season !== "all") {
    const seasonMap: Record<string, string[]> = {
      spring: ["spring"],
      summer: ["summer"],
      autumn: ["autumn", "fall"],
      winter: ["winter"],
    };
    const seasonTags = seasonMap[input.season] || [];
    const seasonalItems = filtered.filter((item) => item.tags.some((t) => seasonTags.includes(t)));
    const nonSeasonal = filtered.filter((item) => !item.tags.some((t) => seasonTags.includes(t)));
    filtered = [...seasonalItems, ...nonSeasonal];
  }

  if (input.setting === "indoor") {
    const indoorTags = ["indoor", "home", "cooking", "movie", "games", "art", "spa"];
    filtered = filtered.filter((item) => item.tags.some((t) => indoorTags.includes(t)));
  } else if (input.setting === "outdoor") {
    const outdoorTags = ["outdoor", "nature", "hike", "beach", "mountain", "garden"];
    filtered = filtered.filter((item) => item.tags.some((t) => outdoorTags.includes(t)));
  }

  if (input.adventureLevel === "mild") {
    filtered = filtered.filter((item) => item.difficulty !== "hard");
  } else if (input.adventureLevel === "extreme") {
    filtered = filtered.filter((item) => item.difficulty !== "easy");
  }

  if (input.interests.length > 0) {
    const interestItems = filtered.filter((item) => item.tags.some((t) => input.interests.includes(t)));
    const otherItems = filtered.filter((item) => !item.tags.some((t) => input.interests.includes(t)));
    filtered = [...interestItems, ...otherItems];
  }

  const llMap: Record<string, string[]> = {
    "quality-time": ["date", "romantic", "adventure"],
    "acts-of-service": ["challenge", "memory"],
    "physical-touch": ["romantic", "date"],
    "words-affirmation": ["romantic", "challenge", "memory"],
    "receiving-gifts": ["romantic", "seasonal"],
  };
  const llBoost = llMap[input.loveLanguage] || [];
  const boosted = filtered.filter((item) => llBoost.includes(item.category));
  const remaining = filtered.filter((item) => !llBoost.includes(item.category));
  filtered = [...boosted, ...remaining];

  const selectedItems: BucketItem[] = [];
  const categories: Category[] = ["romantic", "date", "travel", "adventure", "memory", "photo", "challenge", "seasonal"];
  for (const cat of categories) {
    const catItems = filtered.filter((item) => item.category === cat);
    selectedItems.push(...catItems.slice(0, 8));
  }

  const bestRomantic = filtered.find((i) => i.category === "romantic") || null;
  const bestDate = filtered.find((i) => i.category === "date") || null;
  const bestTravel = filtered.find((i) => i.category === "travel") || null;
  const bestAdventure = filtered.find((i) => i.category === "adventure") || null;
  const bestMemory = filtered.find((i) => i.category === "memory") || null;
  const bestPhoto = filtered.find((i) => i.category === "photo") || null;
  const bestChallenge = filtered.find((i) => i.category === "challenge") || null;
  const bestSeasonal = filtered.find((i) => i.category === "seasonal") || null;

  return { items: selectedItems, score, bestRomantic, bestDate, bestTravel, bestAdventure, bestMemory, bestPhoto, bestChallenge, bestSeasonal };
}