"use client";

// CODE-SPLIT: Consider code-splitting this large component
import dynamic from 'next/dynamic';
import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Share2,
  RefreshCw,
  Sun,
  Moon,
  Star,
  Gift,
  GraduationCap,
  Crown,
  Music,
  Palette,
  Smile,
  Users,
  Globe,
  Flower2,
  Gem,
  Coffee,
  PartyPopper,
  GemIcon,
  BookOpen,
  Feather,
  ScrollText,
  Zap,
  PenLine,
  Eye,
  BookMarked,
  HeartHandshake,
  Lightbulb,
  PenTool,
  AlertTriangle,
  Diamond,
  MessageCircle,
  Calendar,
  Users2,
  Quote,
  Mail,
  Loader2,
  Wand2,
  CheckCircle2,
  Circle,
  Check,
} from "lucide-react";
import {
  composeLetter,
  resetUsage,
  rewriteLetter,
  changeTone,
  changeLength,
  analyzeLetter,
  generateInsights,
  generateSmartSuggestions,
  qualityCheck,
  generateBadges,
  generateWarnings,
  saveVersion,
  getVersions,
  restoreVersion,
  saveToCollection,
  getSavedLetters,
  toggleFavorite,
  getFavorites,
  copyLetter,
  downloadAsTxt,
  downloadAsPdf,
  printLetter,
  shareLetter as shareLetterUtil,
  addToHistory,
  getRecentlyGenerated,
  parseLetter,
} from "@/data/loveLetterEngine";
import type {
  QualityScores,
  WritingInsight,
  SmartSuggestion,
  AIBadge,
  SmartWarning,
  LetterVersion,
  SavedLetter,
  RewriteMode,
  ToneMode,
  LengthMode,
  CopyMode,
} from "@/data/loveLetterEngine";

// ─── Types ───────────────────────────────────────────────────────────────────
type Recipient = "girlfriend" | "boyfriend" | "wife" | "husband" | "crush" | "soulmate" | "long-distance" | "fiance" | "ex-girlfriend" | "ex-boyfriend" | "future-wife" | "future-husband" | "best-friend" | "secret-crush";
type Occasion = "just-because" | "birthday" | "anniversary" | "valentines-day" | "apology" | "missing-you" | "good-morning" | "good-night" | "engagement" | "first-date" | "long-distance" | "wedding" | "promise" | "thank-you" | "get-well-soon" | "military" | "christmas" | "new-year" | "graduation";
type Tone = "romantic" | "sweet" | "deep" | "playful" | "heartfelt" | "elegant" | "poetic";
type Length = "short" | "medium" | "long" | "very-long";
type WritingStyle = "classic-romance" | "royal-romance" | "poetic" | "vintage" | "luxury" | "modern" | "soulmate";
type Signature = "love" | "forever-yours" | "always-forever" | "endless-love" | "yours-completely" | "whole-heart";

interface FormData {
  recipient: Recipient | null;
  occasion: Occasion | null;
  tone: Tone | null;
  length: Length;
  writingStyle: WritingStyle;
  signature: Signature;
  partnerName: string;
  yourName: string;
  specialMemory: string;
  favoriteThing: string;
  futureDream: string;
}

interface MoodScore {
  romance: number;
  emotion: number;
  personalization: number;
  impact: string;
}

interface ShareInfo {
  words: number;
  emotionScore: number;
  readingTime: number;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const recipientData: { value: Recipient; label: string; icon: React.ReactNode; badge?: string; badgeColor?: string }[] = [
  { value: "girlfriend", label: "Girlfriend", icon: <Heart className="w-6 h-6 text-pink-500" />, badge: "Most Popular", badgeColor: "bg-rose-100 text-rose-600" },
  { value: "boyfriend", label: "Boyfriend", icon: <Heart className="w-6 h-6 text-blue-500" />, badge: "Top Choice", badgeColor: "bg-blue-100 text-blue-600" },
  { value: "wife", label: "Wife", icon: <Gem className="w-6 h-6 text-rose-500" />, badge: "Deep Romance", badgeColor: "bg-rose-100 text-rose-600" },
  { value: "husband", label: "Husband", icon: <Crown className="w-6 h-6 text-slate-600" />, badge: "Solid Love", badgeColor: "bg-slate-100 text-slate-600" },
  { value: "crush", label: "Crush", icon: <Sparkles className="w-6 h-6 text-pink-400" />, badge: "Sweet", badgeColor: "bg-pink-100 text-pink-600" },
  { value: "soulmate", label: "Soulmate", icon: <Star className="w-6 h-6 text-purple-500" />, badge: "Destined Love", badgeColor: "bg-purple-100 text-purple-600" },
  { value: "long-distance", label: "Long Distance", icon: <Globe className="w-6 h-6 text-blue-500" />, badge: "Strong Bond", badgeColor: "bg-blue-100 text-blue-600" },
  { value: "fiance", label: "Fiancé", icon: <GemIcon className="w-6 h-6 text-amber-500" />, badge: "Special", badgeColor: "bg-amber-100 text-amber-600" },
  { value: "ex-girlfriend", label: "Ex Girlfriend", icon: <Heart className="w-6 h-6 text-gray-400" /> },
  { value: "ex-boyfriend", label: "Ex Boyfriend", icon: <Heart className="w-6 h-6 text-gray-400" /> },
  { value: "future-wife", label: "Future Wife", icon: <Gem className="w-6 h-6 text-purple-400" />, badge: "Dreaming", badgeColor: "bg-purple-100 text-purple-600" },
  { value: "future-husband", label: "Future Husband", icon: <Crown className="w-6 h-6 text-indigo-400" />, badge: "Dreaming", badgeColor: "bg-indigo-100 text-indigo-600" },
  { value: "best-friend", label: "Best Friend", icon: <Users className="w-6 h-6 text-teal-500" />, badge: "Treasured", badgeColor: "bg-teal-100 text-teal-600" },
  { value: "secret-crush", label: "Secret Crush", icon: <Sparkles className="w-6 h-6 text-rose-400" />, badge: "Secret", badgeColor: "bg-rose-100 text-rose-600" },
];

const occasionData: { value: Occasion; label: string; icon: React.ReactNode }[] = [
  { value: "just-because", label: "Just Because", icon: <Sparkles className="w-5 h-5 text-rose-400" /> },
  { value: "birthday", label: "Birthday", icon: <Gift className="w-5 h-5 text-pink-500" /> },
  { value: "anniversary", label: "Anniversary", icon: <Gem className="w-5 h-5 text-rose-500" /> },
  { value: "valentines-day", label: "Valentine's Day", icon: <Heart className="w-5 h-5 text-red-500" /> },
  { value: "apology", label: "Apology", icon: <Heart className="w-5 h-5 text-amber-500" /> },
  { value: "missing-you", label: "Missing You", icon: <Heart className="w-5 h-5 text-indigo-400" /> },
  { value: "good-morning", label: "Good Morning", icon: <Sun className="w-5 h-5 text-orange-400" /> },
  { value: "good-night", label: "Good Night", icon: <Moon className="w-5 h-5 text-indigo-500" /> },
  { value: "engagement", label: "Engagement", icon: <GemIcon className="w-5 h-5 text-cyan-500" /> },
  { value: "first-date", label: "First Date", icon: <Sparkles className="w-5 h-5 text-pink-400" /> },
  { value: "long-distance", label: "Long Distance", icon: <Globe className="w-5 h-5 text-blue-500" /> },
  { value: "wedding", label: "Wedding", icon: <Heart className="w-5 h-5 text-rose-600" /> },
  { value: "promise", label: "Promise Letter", icon: <Heart className="w-5 h-5 text-purple-500" /> },
  { value: "thank-you", label: "Thank You Letter", icon: <Heart className="w-5 h-5 text-teal-500" /> },
  { value: "get-well-soon", label: "Get Well Soon", icon: <Heart className="w-5 h-5 text-green-500" /> },
  { value: "military", label: "Military Deployment", icon: <Globe className="w-5 h-5 text-blue-600" /> },
  { value: "christmas", label: "Christmas", icon: <Gift className="w-5 h-5 text-red-600" /> },
  { value: "new-year", label: "New Year", icon: <Sparkles className="w-5 h-5 text-yellow-500" /> },
  { value: "graduation", label: "Graduation", icon: <GraduationCap className="w-5 h-5 text-indigo-500" /> },
];

const toneData: { value: Tone; label: string; icon: React.ReactNode; desc: string }[] = [
  { value: "romantic", label: "Romantic", icon: <Heart className="w-5 h-5 text-rose-500" />, desc: "Classic & passionate" },
  { value: "sweet", label: "Sweet", icon: <Flower2 className="w-5 h-5 text-pink-400" />, desc: "Gentle & loving" },
  { value: "deep", label: "Deep", icon: <Star className="w-5 h-5 text-purple-500" />, desc: "Profound & meaningful" },
  { value: "playful", label: "Playful", icon: <Smile className="w-5 h-5 text-yellow-500" />, desc: "Fun & lighthearted" },
  { value: "heartfelt", label: "Heartfelt", icon: <Heart className="w-5 h-5 text-red-500" />, desc: "Sincere & emotional" },
  { value: "elegant", label: "Elegant", icon: <Gem className="w-5 h-5 text-cyan-500" />, desc: "Refined & graceful" },
  { value: "poetic", label: "Poetic", icon: <Feather className="w-5 h-5 text-indigo-500" />, desc: "Lyrical & beautiful" },
];

const writingStyles: { value: WritingStyle; label: string; icon: React.ReactNode; preview: string }[] = [
  { value: "classic-romance", label: "Classic Romance", icon: <Heart className="w-4 h-4" />, preview: "bg-gradient-to-br from-rose-50 to-white border-rose-300" },
  { value: "royal-romance", label: "Royal Romance", icon: <Crown className="w-4 h-4" />, preview: "bg-gradient-to-br from-purple-50 to-rose-50 border-purple-300" },
  { value: "poetic", label: "Poetic", icon: <Feather className="w-4 h-4" />, preview: "bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-300" },
  { value: "vintage", label: "Vintage", icon: <ScrollText className="w-4 h-4" />, preview: "bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-300" },
  { value: "luxury", label: "Luxury", icon: <GemIcon className="w-4 h-4" />, preview: "bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-400" },
  { value: "modern", label: "Modern", icon: <Sparkles className="w-4 h-4" />, preview: "bg-gradient-to-br from-slate-50 to-white border-slate-300" },
  { value: "soulmate", label: "Soulmate", icon: <Star className="w-4 h-4" />, preview: "bg-gradient-to-br from-violet-50 to-purple-50 border-violet-300" },
];

// ─── Stationery themes ──────────────────────────────────────────────────────
const stationeryMap: Record<string, { border: string; bg: string; text: string; accent: string; seal: string }> = {
  "classic-romance": { border: "border-rose-300", bg: "bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3]", text: "text-gray-800", accent: "text-rose-600", seal: "from-rose-400 to-pink-500" },
  "royal-romance": { border: "border-purple-300", bg: "bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3]", text: "text-gray-800", accent: "text-purple-600", seal: "from-purple-400 to-indigo-500" },
  "poetic": { border: "border-indigo-300", bg: "bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3]", text: "text-indigo-900", accent: "text-indigo-600", seal: "from-indigo-400 to-blue-500" },
  "vintage": { border: "border-amber-300", bg: "bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3]", text: "text-amber-900", accent: "text-amber-700", seal: "from-amber-500 to-yellow-600" },
  "luxury": { border: "border-yellow-400", bg: "bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3]", text: "text-amber-900", accent: "text-yellow-600", seal: "from-yellow-500 to-amber-600" },
  "modern": { border: "border-slate-300", bg: "bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3]", text: "text-slate-800", accent: "text-slate-600", seal: "from-slate-400 to-gray-500" },
  "soulmate": { border: "border-violet-300", bg: "bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3]", text: "text-violet-900", accent: "text-violet-600", seal: "from-violet-400 to-purple-500" },
};

// ─── Signature options ──────────────────────────────────────────────────────
const signatureOptions: { value: Signature; label: string }[] = [
  { value: "love", label: "With all my love," },
  { value: "forever-yours", label: "Forever yours," },
  { value: "always-forever", label: "Always & forever," },
  { value: "endless-love", label: "With endless love," },
  { value: "yours-completely", label: "Yours completely," },
  { value: "whole-heart", label: "With my whole heart," },
];

// ─── Templates ──────────────────────────────────────────────────────────────
const openings: Record<string, string[]> = {
  romantic: ["My Dearest Love,", "To the One Who Holds My Heart,", "My Darling,", "My Beloved,"],
  sweet: ["My Sweet Love,", "To the Sweetest Person I Know,", "Honey,", "My Sugar Plum,"],
  deep: ["My Soulmate,", "To the One Who Completes Me,", "My Eternal Love,", "To My Other Half,"],
  playful: ["Hey Beautiful/Handsome,", "To My Favorite Person,", "My Love Bug,", "To My Partner in Crime,"],
  heartfelt: ["My Dearest Heart,", "To the One I Love Most,", "My Everything,", "To My True Love,"],
  elegant: ["My Dearest,", "To My Esteemed Love,", "My Cherished One,", "To My Refined Heart,"],
  poetic: ["My Muse,", "To the Poetry of My Soul,", "My Starlight,", "To the Rhythm of My Heart,"],
};

const bodies: Record<string, Record<string, string>> = {
  "just-because": {
    short: "I was thinking about you today — which is nothing new because you're always on my mind. I just wanted to remind you how much you mean to me. You make my world brighter just by being in it.",
    medium: "I was sitting here today, and out of nowhere, a smile spread across my face as I thought of you. It's amazing how you have that effect on me — even from a distance, even without trying. Thank you for being you. For your kindness, your laughter, and the way you make everything better just by being you.",
    long: "I was sitting here today, and out of nowhere, a smile spread across my face as I thought of you. It's amazing how you have that effect on me.\n\nYou've become such an important part of my life that I can't imagine a single day without you. Every moment we've shared, every conversation we've had, every laugh we've shared — they're all treasures I hold close to my heart.\n\nThank you for being you. Thank you for your kindness, your patience, and your incredible heart. I don't say it enough, but I appreciate every single thing about you.",
    "very-long": "I was sitting here today, and out of nowhere, a smile spread across my face as I thought of you. It's amazing how you have that effect on me.\n\nYou've become such an important part of my life that I can't imagine a single day without you. Every moment we've shared, every conversation we've had, every laugh we've shared — they're all treasures I hold close to my heart.\n\nI think about the little things that make you so incredibly special. The way your eyes light up when you talk about something you love. The way you care so deeply about the people around you. These are the things that made me fall in love with you.\n\nThank you for being you. Thank you for your kindness, your patience, and your incredible heart. Thank you for the way you care about me, for the way you make me feel seen and heard.\n\nI love you more than words can express. You are my greatest blessing."
  },
  anniversary: {
    short: "Happy anniversary, my love. Another year of loving you has passed, and my heart is fuller than ever. Thank you for every moment, every memory, and every reason to smile.",
    medium: "Happy anniversary, my love. I can't believe how lucky I am to have you in my life. Looking back at our journey together, I'm filled with so much gratitude. We've shared so many beautiful moments — the laughs, the adventures, the quiet nights in.\n\nThank you for being my partner, my best friend, and my greatest love. Here's to us and to many more years together.",
    long: "Happy anniversary, my love. As I look back on our journey together, I am overwhelmed with gratitude. What started as two people finding each other has become the most beautiful chapter of my life.\n\nWe've come so far together. We've laughed until we cried, cried until we laughed, and grown stronger with every challenge. You've taught me what unconditional love really means.\n\nThank you for being my partner, my confidante, my best friend, and my greatest love. I look forward to spending the rest of my life with you.",
    "very-long": "Happy anniversary, my love. As I look back on our journey together, I am overwhelmed with gratitude. What started as two people finding each other has become the most beautiful chapter of my life.\n\nWe've come so far together. We've laughed until we cried, cried until we laughed, and grown stronger with every challenge we've faced. I think about where we started — two people who took a chance on love, who opened their hearts to each other despite the risks. And look at us now.\n\nI'm so grateful for every moment we've shared. The big celebrations and the quiet ordinary days. Every single moment has been precious because I spent it with you.\n\nThank you for being my partner, my confidante, my best friend, and my greatest love. You've made me a better person just by being in my life."
  },
  "missing-you": {
    short: "I miss you. Every moment without you feels incomplete. I find myself looking at my phone, hoping for a message from you. Counting down the days until I can hold you again.",
    medium: "I miss you more than words can say. The distance between us feels unbearable sometimes, but I find comfort in knowing that every day apart brings us one day closer to being together again.\n\nI've been thinking about all the little things I miss — your laugh, your touch, the way you look at me. But through this distance, our love has only grown stronger.",
    long: "The miles between us feel like an ocean today. I find myself reaching for you in bed, listening for your voice, looking for your face in every crowd. But here's what I've learned — our love is stronger than any miles that separate us.\n\nI've been saving up all my hugs, all my kisses, and all my love for the moment I see you again. Until then, I'll keep loving you from afar.",
    "very-long": "The miles between us feel like an ocean today. I find myself reaching for you in bed, listening for your voice, looking for your face in every crowd.\n\nBut here's what I've learned from this distance — our love is stronger than any miles that separate us. Every night we end our calls with 'I love you,' every picture we share, every memory we make — they all build a bridge between us that distance cannot break.\n\nI've been thinking about all the things I love about you, and somehow the distance has made me appreciate them even more. Your laugh, the way you scrunch your nose when you're happy. Your voice, the way it calms me down.\n\nI've been saving up all my hugs, all my kisses, and all my love for the moment I see you again. Until then, I'll keep loving you from afar. Distance means so little when someone means so much."
  },
  "good-morning": {
    short: "Good morning, my love. Before the world demands your attention, I wanted to be the first voice in your heart today. I hope today brings you joy and moments that make you smile.",
    medium: "Good morning, my love. I hope you woke up feeling refreshed and ready to conquer the world today. I just wanted to remind you that you are amazing, you are strong, and you have everything it takes to make today incredible.\n\nI'm so proud of you — proud of the person you are, proud of everything you've accomplished. Go out there and shine today.",
    long: "Good morning, my love. As the sun rises on a new day, I find myself thinking of you — which is nothing new because you're the first thought in my mind every single morning.\n\nI hope you slept well and woke up feeling peaceful. I hope today brings you everything you've been working towards. You deserve all the success, happiness, and love in the world.\n\nRemember that no matter what challenges come your way today, you have someone who believes in you completely. Take a deep breath, embrace the day ahead.",
    "very-long": "Good morning, my love. As the sun rises on a new day, I find myself thinking of you — which is nothing new because you're the first thought in my mind every single morning.\n\nI hope you slept well and woke up feeling peaceful. I hope today brings you everything you've been working towards. You deserve all the success, happiness, and love in the world.\n\nRemember that no matter what challenges come your way today, you have someone who believes in you completely. Someone who is proud of you, who supports you, who loves you unconditionally.\n\nI want you to carry these words with you today: You are enough. You are strong. You are capable. You are loved beyond measure. And no matter what happens, I'll be here waiting for you at the end of the day.\n\nHave a beautiful day, my love."
  },
  "good-night": {
    short: "Good night, my love. As the day comes to an end, I wanted to be the last thought in your mind. Sleep well, dream sweet, and know that you are loved.",
    medium: "Good night, my love. I hope today was kind to you and that you're ending it with a smile. As you close your eyes tonight, I want you to know how much you're loved.\n\nThank you for another day of being the amazing person you are. Sleep well, my darling. Dream of beautiful things.",
    long: "Good night, my love. As the stars begin to light up the sky, I find myself sending a wish up to them — a wish that you sleep peacefully, that you dream of beautiful things, and that you wake up feeling refreshed and loved.\n\nToday might have had its challenges, but I hope you know that through all of it, my love for you never wavered for a second. You are the constant in my life.\n\nSleep well, my love. I'll be dreaming of you.",
    "very-long": "Good night, my love. As the stars begin to light up the sky, I find myself sending a wish up to them — a wish that you sleep peacefully, that you dream of beautiful things, and that you wake up feeling refreshed and loved.\n\nToday might have had its challenges, its stresses, its moments of doubt. But I hope you know that through all of it, my love for you never wavered for a second.\n\nI want you to close your eyes and take a deep breath. Let go of everything that troubled you today. You don't need to carry them alone. I'm here, and I'll always be here.\n\nAs you drift off to sleep, carry these words with you: You are enough. You are loved. You are everything I've ever wanted.\n\nSleep well, my love. I love you more than all the stars in the sky."
  },
  apology: {
    short: "I'm so sorry. I know I messed up, and I hate that I hurt you. You mean everything to me. Please give me a chance to make things right.",
    medium: "I'm writing this because I need you to know how truly sorry I am. I've been thinking about what happened, and I realize how much I hurt you. That was never my intention.\n\nYou are the most important person in my life. I promise to learn from this, to grow, and to be better for you.",
    long: "I've been sitting here trying to find the right words, but nothing feels adequate. What I did was wrong, and I'm deeply sorry for the pain I've caused you.\n\nYou deserve someone who treats you with kindness, respect, and love — always. And I failed to be that person. I'm not making excuses. I made a mistake, and I take full responsibility for it.\n\nWhat I feel for you is real. Our relationship is the most precious thing in my life. I can't promise to be perfect, but I can promise to learn from this and to become the partner you deserve.",
    "very-long": "I've been sitting here trying to find the right words, but nothing feels adequate. What I did was wrong, and I'm deeply sorry for the pain I've caused you.\n\nYou deserve someone who treats you with kindness, respect, and love — always. And I failed to be that person. I'm not making excuses. I made a mistake, and I take full responsibility for it.\n\nI've been reflecting on my actions, and I'm committed to understanding why I made the choices I did and how I can ensure I never hurt you like this again.\n\nWhat I feel for you is real. Our relationship is the most precious thing in my life. I want to earn back your trust, one day at a time. I want to show you through my actions that I am worthy of your love.\n\nI love you. I'm sorry. And I'm here, ready to heal and ready to fight for us."
  },
  birthday: {
    short: "Happy birthday, my love! Today is all about celebrating you — the amazing person you are and the incredible light you bring to my life. I hope your day is filled with joy.",
    medium: "Happy birthday, my love! Today, the world celebrates the day you were born, but I celebrate the day my life became better because you exist.\n\nYou are one of the most incredible people I know. Your kindness, your strength, your passion — they inspire me every single day. I hope today brings you as much joy as you've brought to my life.",
    long: "Happy birthday to the most amazing person I know. Today isn't just a celebration of the day you were born — it's a celebration of everything you are and everything you bring to this world.\n\nYou have a way of making everyone around you feel special, seen, and loved. Your kindness is genuine, your strength is inspiring, and your love has transformed my life.\n\nOn your special day, I want you to know how deeply you're loved and appreciated. Happy birthday, my love. Here's to many more celebrations together.",
    "very-long": "Happy birthday to the most amazing person I know. Today isn't just a celebration of the day you were born — it's a celebration of everything you are.\n\nYou have a way of making everyone around you feel special, seen, and loved. Your kindness is genuine, your strength is inspiring, and your love has transformed my life in ways I never thought possible.\n\nI'm so grateful for every moment we've shared and every memory we've created. I think about all the birthdays we'll celebrate together, all the cakes we'll share, and my heart fills with joy.\n\nOn your special day, I want you to know how deeply you're loved. Happy birthday, my love. Here's to many more celebrations together."
  },
  "long-distance": {
    short: "Even though we're miles apart, you're always in my heart. Every day brings us closer to being together again. Stay strong, my love. Our love is worth the distance.",
    medium: "The miles between us are many, but my love for you travels faster than any distance. It crosses oceans, mountains, and time zones just to reach you.\n\nI won't pretend this is easy. Some days are harder than others. But I hold onto the belief that our love is worth every mile.",
    long: "The miles between us are many, but my love for you travels faster than any distance. It crosses oceans, mountains, and time zones just to reach you.\n\nI won't pretend that this is easy. Some nights, the loneliness feels overwhelming. I miss your touch, your voice, your presence more than I can express.\n\nBut I hold on to the belief that our love is worth the distance. That every day apart is an investment in a future where we never have to say goodbye again.",
    "very-long": "The miles between us are many, but my love for you travels faster than any distance. It crosses oceans, mountains, and time zones just to reach you.\n\nI won't pretend that this is easy. Some nights, the loneliness feels overwhelming. I miss your touch, your voice, your presence more than I can express. But in those moments, I close my eyes and remember the feeling of your arms around me.\n\nI've learned so much from this experience. I've learned that love isn't just about physical presence — it's about emotional connection, trust, and commitment. Our love is strong enough to withstand any distance.\n\nI hold on to the belief that our love is worth the distance. That every day apart is an investment in a future where I wake up next to you every morning.\n\nI love you. Stay strong, my love. The distance is temporary, but our love is forever."
  },
  "valentines-day": {
    short: "Happy Valentine's Day, my love! Today is all about celebrating the beautiful love we share. You make every day feel like Valentine's Day. Thank you for being my Valentine.",
    medium: "Happy Valentine's Day, my love! On this day of love, I find myself reflecting on how lucky I am to have you. You've shown me what it means to be truly loved.\n\nEvery moment with you feels like a celebration of love. Your smile brightens my darkest days, your touch comforts my worried heart. Thank you for being my Valentine.",
    long: "Happy Valentine's Day, my love! On this day dedicated to love, I am overwhelmed with gratitude for the love we share. You've transformed my life.\n\nBefore you, I didn't know what it meant to be truly seen, truly understood, truly loved. But you came into my life and showed me that love isn't just a feeling — it's a choice, a commitment.\n\nThank you for choosing me every day. Thank you for loving me on my good days and my bad days. Happy Valentine's Day, my darling.",
    "very-long": "Happy Valentine's Day, my love! On this day dedicated to love, I am overwhelmed with gratitude for the love we share.\n\nBefore you, I didn't know what it meant to be truly seen, truly understood, truly loved. But you came into my life and showed me that love isn't just a feeling — it's a choice, a commitment, a daily decision to put someone else's happiness before your own.\n\nI think about all the ways you've shown me love. The way you listen when I need to talk. The way you hold me when I'm sad. The way you celebrate my victories as if they were your own.\n\nThank you for choosing me every day. Thank you for loving me on my good days and my bad days. Happy Valentine's Day, my darling. You are my forever Valentine."
  },
  wedding: {
    short: "To my beautiful love, today and every day, I choose you. I promise to love you, cherish you, and stand by you through all of life's adventures. You are my greatest blessing.",
    medium: "My love, on this beautiful day, I make you a promise. I promise to love you unconditionally, to support you endlessly, and to stand by you through every season of life.\n\nYou are my best friend, my confidante, and my greatest love. Today, I give you my heart, my soul, and my forever.",
    long: "My love, as I stand here today, I am filled with a joy so profound that words cannot fully capture it. Today, I marry my best friend, my soulmate, my everything.\n\nI promise to be your partner in every sense of the word. To share your joys and your sorrows, your triumphs and your challenges. To laugh with you in good times and hold you through the hard times.\n\nToday, I give you my heart, my soul, and my forever. I love you.",
    "very-long": "My love, as I stand here today, I am filled with a joy so profound that words cannot fully capture it. Today, I marry my best friend, my soulmate, my everything.\n\nI think about the journey that brought us here. The first time we met, the first time we held hands, the first time we said 'I love you.' Every moment has led us to this beautiful day.\n\nI promise to be your partner in every sense of the word. To share your joys and your sorrows, your triumphs and your challenges. I promise to respect you, to cherish you, and to always see the best in you.\n\nI promise to grow old with you, to create a home filled with love and laughter.\n\nToday, I give you my heart, my soul, and my forever. I love you more than I ever thought possible."
  },
  engagement: {
    short: "My love, every moment with you has felt like a dream, and today I'm asking you to make that dream our reality. Will you spend the rest of your life with me?",
    medium: "My love, from the moment I met you, I knew there was something special about you. But I never could have imagined how deeply you would change my life.\n\nYou've shown me what it means to love and be loved. Today, I want to ask you the most important question I'll ever ask. Will you marry me?",
    long: "My love, from the moment I met you, I knew there was something special about you. You've shown me what it means to love and be loved. You've made me a better person just by being in my life.\n\nI think about our future together, and it fills me with so much joy. I imagine waking up next to you every morning, building a home with you, growing old with you.\n\nToday, I want to ask you the most important question I'll ever ask. Will you marry me? I promise to love you, cherish you, and make you happy every single day.",
    "very-long": "My love, from the moment I met you, I knew there was something special about you. But I never could have imagined how deeply you would change my life.\n\nYou've shown me what it means to love and be loved. You've made me a better person just by being in my life. I think about all the moments we've shared — the laughter, the tears, the adventures, the quiet nights in. Every single moment has been precious because I spent it with you.\n\nI imagine our future together, and it fills me with so much joy. I imagine waking up next to you every morning, building a home filled with love and laughter, creating a family with you.\n\nToday, I want to ask you the most important question I'll ever ask. Will you marry me? Will you be my partner for life, my forever love, my everything?\n\nI promise to love you, cherish you, and make you happy every single day. I promise to never stop choosing you."
  },
  "first-date": {
    short: "I've been thinking about our first date, and I can't stop smiling. From the moment we met, I felt a connection I can't explain. Thank you for that beautiful evening.",
    medium: "I've been replaying our first date in my mind, and I can't stop smiling. From the moment we met, I felt something special — a connection that I knew was rare.\n\nThank you for being so wonderful. Thank you for the laughter, the conversation, and the way you made me feel so comfortable. I can't wait to see you again.",
    long: "I've been replaying our first date in my mind, and I can't stop smiling. From the moment we met, I felt something special — a connection that I knew was rare and precious.\n\nI remember the way you looked at me, the way you laughed at my jokes, the way the conversation flowed so effortlessly. It felt like I had known you for years.\n\nThank you for being so wonderful. I can't wait to see you again and create more beautiful memories together.",
    "very-long": "I've been replaying our first date in my mind, and I can't stop smiling. From the moment we met, I felt something special — a connection that I knew was rare and precious.\n\nI remember every detail. What you were wearing. The way your eyes lit up when you talked about the things you love. The way you laughed — genuinely, fully, beautifully.\n\nThere was a moment during our date when I looked at you and thought, 'This person is special. I want to know everything about them.' And that feeling has only grown stronger since.\n\nThank you for being so wonderful. I can't wait to see you again and create more beautiful memories together. I have a feeling this is just the beginning of something beautiful."
  },
};

// ─── Helpers ────────────────────────────────────────────────────────────────
function generateLetter(form: FormData): string {
  const tone = form.tone || "romantic";
  const occasion = form.occasion || "just-because";
  const opening = (openings[tone] || openings.romantic)[Math.floor(Math.random() * openings[tone].length)];
  let body = (bodies[occasion]?.[form.length] || bodies["just-because"].medium);
  if (form.specialMemory) body += `\n\nI'll never forget ${form.specialMemory}. That memory is etched in my heart forever.`;
  if (form.favoriteThing) body += `\n\nOne of my favorite things about you is ${form.favoriteThing}. It's just one of the countless reasons I love you.`;
  if (form.futureDream) body += `\n\nI dream of ${form.futureDream} with you. The thought of building that future together fills me with so much hope.`;
  const openingWithName = opening.replace(/My\s(\w+),/, `My ${form.partnerName || "Love"},`);
  const signature = signatureOptions.find(s => s.value === form.signature)?.label || "With all my love,";
  return `${openingWithName}\n\n${body}\n\n${signature}\n${form.yourName || "[Your Name]"}`;
}

function calcMood(form: FormData): MoodScore {
  const romance = Math.min(99, 55 + (form.tone === "romantic" || form.tone === "elegant" || form.tone === "poetic" ? 25 : form.tone ? 15 : 0));
  const emotion = Math.min(99, 45 + (form.tone === "heartfelt" || form.tone === "deep" ? 30 : form.tone ? 15 : 0));
  const personalization = Math.min(99, 25 + (form.partnerName ? 20 : 0) + (form.specialMemory ? 20 : 0) + (form.favoriteThing ? 15 : 0) + (form.futureDream ? 15 : 0));
  const avg = Math.round((romance + emotion + personalization) / 3);
  const impact = avg >= 90 ? "Very Emotional" : avg >= 75 ? "Deeply Romantic" : avg >= 60 ? "Warm & Sincere" : "Sweet & Thoughtful";
  return { romance, emotion, personalization, impact };
}

function calcShareInfo(letter: string): ShareInfo {
  const words = letter.split(/\s+/).length;
  return { words, emotionScore: 94, readingTime: Math.max(1, Math.ceil(words / 200)) };
}

const steps = ["Recipient", "Occasion", "Tone", "Your Story", "Style", "Create"];

function getScoreLabel(score: number): string {
  if (score >= 90) return "Exceptional";
  if (score >= 75) return "Very High";
  if (score >= 60) return "High";
  if (score >= 40) return "Good";
  return "Developing";
}

function getScoreColor(score: number): string {
  if (score >= 90) return "text-emerald-600";
  if (score >= 75) return "text-green-600";
  if (score >= 60) return "text-amber-600";
  return "text-gray-500";
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function LoveLetterGenerator() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    recipient: null, occasion: null, tone: null, length: "medium",
    writingStyle: "classic-romance", signature: "love", partnerName: "", yourName: "",
    specialMemory: "", favoriteThing: "", futureDream: "",
  });
  const [letter, setLetter] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [mood, setMood] = useState<MoodScore>({ romance: 55, emotion: 45, personalization: 25, impact: "Warm & Sincere" });
  const [shareInfo, setShareInfo] = useState<ShareInfo | null>(null);
  const [showAllRecipients, setShowAllRecipients] = useState(false);
  const [showAllOccasions, setShowAllOccasions] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [readingMode, setReadingMode] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [previewTab, setPreviewTab] = useState<"preview" | "reading">("preview");
  const [isCompleted, setIsCompleted] = useState(false);
  const [generationStatus, setGenerationStatus] = useState<"idle" | "thinking" | "writing" | "finalizing" | "completed">("idle");
  const [showActions, setShowActions] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const typingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const stationery = stationeryMap[formData.writingStyle] || stationeryMap["classic-romance"];

  // ─── Premium AI Feature States ──────────────────────────────────────
  const [qualityScores, setQualityScores] = useState<QualityScores | null>(null);
  const [writingInsights, setWritingInsights] = useState<WritingInsight[]>([]);
  const [smartSuggestions, setSmartSuggestions] = useState<SmartSuggestion[]>([]);
  const [aiBadges, setAiBadges] = useState<AIBadge[]>([]);
  const [smartWarnings, setSmartWarnings] = useState<SmartWarning[]>([]);
  const [versions, setVersions] = useState<LetterVersion[]>([]);
  const [savedLetters, setSavedLetters] = useState<SavedLetter[]>([]);
  const [isSaved, setIsSaved] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showCopyOptions, setShowCopyOptions] = useState(false);
  const [showExportOptions, setShowExportOptions] = useState(false);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [showSavedLetters, setShowSavedLetters] = useState(false);
  const [showSmartSuggestions, setShowSmartSuggestions] = useState(false);
  const [activeTone, setActiveTone] = useState<ToneMode>("romantic");
  const [activeLength, setActiveLength] = useState<LengthMode>("medium");
  const [selectedCopyMode, setSelectedCopyMode] = useState<CopyMode>("full");
  const [copySuccess, setCopySuccess] = useState(false);
  const [isRewriting, setIsRewriting] = useState(false);
  const [rewriteLabel, setRewriteLabel] = useState("");
  const [hoveredParagraph, setHoveredParagraph] = useState<number | null>(null);
  const [hoveredSentence, setHoveredSentence] = useState<{para: number; sent: number} | null>(null);
  const [showPersonalization, setShowPersonalization] = useState(false);
  const [advancedPersonalization, setAdvancedPersonalization] = useState({
    nickname: "",
    firstMeeting: "",
    favoritePlace: "",
    sharedHobby: "",
    relationshipLength: "",
    anniversaryDate: "",
  });

  const generationSteps = [
    { label: "Understanding recipient", icon: Heart, duration: 100 },
    { label: "Analyzing occasion", icon: Sparkles, duration: 100 },
    { label: "Matching emotional tone", icon: Star, duration: 100 },
    { label: "Building personalized structure", icon: PenTool, duration: 100 },
    { label: "Writing introduction", icon: PenLine, duration: 100 },
    { label: "Creating emotional paragraphs", icon: Feather, duration: 100 },
    { label: "Polishing writing style", icon: Wand2, duration: 100 },
    { label: "Finalizing letter", icon: CheckCircle2, duration: 100 },
  ];

  const canProceed = useMemo(() => {
    switch (step) {
      case 0: return !!formData.recipient;
      case 1: return !!formData.occasion;
      case 2: return !!formData.tone;
      case 3: case 4: case 5: return true;
      default: return false;
    }
  }, [step, formData]);

  const handleGenerate = useCallback(() => {
    if (isGenerating) return;
    setIsGenerating(true);
    setGenerationStep(0);
    setDisplayedText("");
    setIsTyping(false);
    setIsCompleted(false);
    setShowActions(false);
    setGenerationStatus("thinking");
    
    // Clear any existing timers
    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    
    // Scroll to preview on mobile
    if (window.innerWidth < 1024) {
      previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    
    // Animate through 8 generation steps sequentially
    const totalGenDuration = generationSteps.reduce((acc, step) => acc + step.duration, 0);
    
    generationSteps.forEach((genStep, index) => {
      const delay = genStep.duration * (index + 1);
      setTimeout(() => {
        setGenerationStep(index + 1);
        // Update status based on progress
        if (index < 2) setGenerationStatus("thinking");
        else if (index < 5) setGenerationStatus("writing");
        else setGenerationStatus("finalizing");
      }, delay);
    });
    
    // After all generation steps complete, start natural typing
    const typingStartDelay = totalGenDuration + 300;
    setTimeout(() => {
      setGenerationStatus("finalizing");
      // Use the new dynamic composition engine
      const result = composeLetter({
        recipient: formData.recipient,
        occasion: formData.occasion,
        tone: formData.tone as any,
        length: formData.length,
        writingStyle: formData.writingStyle,
        partnerName: formData.partnerName,
        yourName: formData.yourName,
        specialMemory: formData.specialMemory,
        favoriteThing: formData.favoriteThing,
        futureDream: formData.futureDream,
        enableFuture: !!formData.futureDream,
      });
      const l = result.letter;
      setLetter(l);
      setShareInfo(calcShareInfo(l));
      setMood(calcMood(formData));
      
      // Start natural typewriter effect
      setIsTyping(true);
      setIsGenerating(false);
      let currentIdx = 0;
      const fullText = l;
      
      const typeNextChar = () => {
        if (currentIdx >= fullText.length) {
          // Finished typing
          setIsTyping(false);
          setDisplayedText(fullText);
          setGenerationStatus("completed");
          setIsCompleted(true);
          // Stagger show actions
          setTimeout(() => setShowActions(true), 400);
          return;
        }
        
        // Calculate natural typing speed
        const char = fullText[currentIdx];
        let delay = 8 + Math.random() * 8; // Base random speed 25-60ms
        
        // Pause after punctuation
        if (char === ',' || char === ';') delay = 100 + Math.random() * 120;
        else if (char === '.' || char === '!' || char === '?') delay = 100 + Math.random() * 100;
        else if (char === '\n') delay = 100 + Math.random() * 200;
        else if (char === '—' || char === '–') delay = 150 + Math.random() * 100;
        else if (char === '"' || char === "'") delay = 60 + Math.random() * 40;
        
        // Random "thinking" pauses
        if (currentIdx > 0 && Math.random() < 0.008) delay += 200 + Math.random() * 300;
        
        setDisplayedText(fullText.slice(0, currentIdx + 1));
        currentIdx++;
        
        // Auto scroll during typing
        if (previewRef.current) {
          const paper = previewRef.current.querySelector('.letter-content');
          if (paper) {
            paper.scrollTop = paper.scrollHeight;
          }
        }
        
        typingTimerRef.current = setTimeout(typeNextChar, delay);
      };
      
      setTimeout(typeNextChar, 200);
      
      // Success celebration
      setCopied(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2500);
    }, typingStartDelay);
  }, [formData, isGenerating, generationSteps]);

  const handleCopy = useCallback(async () => {
    if (!letter) return;
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [letter]);

  const handleRewrite = useCallback((tone: Tone) => {
    setFormData(p => ({ ...p, tone }));
    setTimeout(() => handleGenerate(), 100);
  }, [handleGenerate]);

  const handleMakeLonger = useCallback(() => {
    setFormData(p => ({ ...p, length: p.length === "short" ? "medium" : p.length === "medium" ? "long" : "very-long" }));
    setTimeout(() => handleGenerate(), 100);
  }, [handleGenerate]);

  const handleDownload = useCallback(() => {
    if (!letter) return;
    const blob = new Blob([letter], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `love-letter-${formData.partnerName || "my-love"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [letter, formData.partnerName]);

  const handleShare = useCallback(async () => {
    if (!letter) return;
    if (navigator.share) {
      try { await navigator.share({ title: "A Love Letter for You ❤️", text: letter }); } catch { /* */ }
    } else { handleCopy(); }
  }, [letter, handleCopy]);

  const handleSaveToCollection = useCallback(() => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  // ─── Render ──────────────────────────────────────────────────────────────
  return (
    <main className="bg-[#FFFDF9] min-h-screen overflow-x-hidden">
      {/* Open Graph */}
      <meta property="og:image" content="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="AI Love Letter Generator - Create Beautiful Romantic Letters Instantly" />
      <meta name="twitter:image" content="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop" />
      <meta name="twitter:image:alt" content="AI Love Letter Generator - Create Beautiful Romantic Letters Instantly" />

      {/* Schema.org structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "BreadcrumbList", "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://myloveverse.com/" },
              { "@type": "ListItem", "position": 2, "name": "Love Letter Generator", "item": "https://myloveverse.com/love-letter-generator" }
            ]},
            { "@type": "SoftwareApplication", "name": "LoveVerse Love Letter Generator", "operatingSystem": "Web", "applicationCategory": "LifestyleApplication", "description": "Generate beautiful love letters for your girlfriend, boyfriend, wife, husband, soulmate, crush or long-distance partner.", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" } },
            { "@type": "HowTo", "name": "How to Write a Love Letter with AI", "description": "Create a personalized love letter in minutes using our AI generator.", "step": [
              { "@type": "HowToStep", "position": 1, "name": "Choose Recipient", "text": "Select who the letter is for — girlfriend, boyfriend, wife, husband, crush, soulmate, or long-distance partner." },
              { "@type": "HowToStep", "position": 2, "name": "Pick Occasion", "text": "Choose the occasion such as anniversary, birthday, Valentine's Day, apology, missing you, or just because." },
              { "@type": "HowToStep", "position": 3, "name": "Select Tone", "text": "Pick the emotional tone — romantic, sweet, deep, playful, heartfelt, elegant, or poetic." },
              { "@type": "HowToStep", "position": 4, "name": "Add Personal Details", "text": "Enter your partner's name, a special memory, what you love about them, and your future dreams together." },
              { "@type": "HowToStep", "position": 5, "name": "Generate Letter", "text": "Click generate and watch as AI crafts a beautiful, personalized love letter in seconds." }
            ]},
            { "@type": "FAQPage", "mainEntity": [
              { "@type": "Question", "name": "How do I write a love letter?", "acceptedAnswer": { "@type": "Answer", "text": "Start with a heartfelt salutation, express your feelings genuinely, include specific memories, mention what you love about them, and close with a warm signature. Our generator does this automatically." } },
              { "@type": "Question", "name": "How does the AI love letter generator work?", "acceptedAnswer": { "@type": "Answer", "text": "Our AI analyzes your inputs to craft a unique, personalized love letter that feels authentic and heartfelt." } },
              { "@type": "Question", "name": "Can I customize the generated letter?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! You can rewrite the letter with different tones, regenerate for new variations, and add personal memories." } },
              { "@type": "Question", "name": "Is my letter private?", "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. Your letter is generated in your browser and never stored on our servers." } },
              { "@type": "Question", "name": "What occasions can I write love letters for?", "acceptedAnswer": { "@type": "Answer", "text": "Our generator supports many occasions including anniversary, birthday, Valentine's Day, apology, missing you, good morning, good night, engagement, first date, long distance, wedding, and just because." } },
              { "@type": "Question", "name": "Can I write a love letter for my girlfriend?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! Select 'Girlfriend' as the recipient and choose from romantic, sweet, deep, playful, heartfelt, elegant, or poetic tones." } },
              { "@type": "Question", "name": "Can I write a love letter for my boyfriend?", "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. Our generator creates beautiful letters for boyfriends with personalized details." } },
              { "@type": "Question", "name": "How long should a love letter be?", "acceptedAnswer": { "@type": "Answer", "text": "Love letters can be short, medium, long, or very long. Choose the length that matches your feelings." } },
              { "@type": "Question", "name": "What should I include in a love letter?", "acceptedAnswer": { "@type": "Answer", "text": "Include a warm opening, express your genuine feelings, share specific memories, mention what you admire about them, talk about your future together, and close with affection." } },
              { "@type": "Question", "name": "Can I write a love letter for long distance relationship?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! Select 'Long Distance' as the occasion and our generator will craft a letter that expresses your love across the miles." } },
              { "@type": "Question", "name": "Can AI write emotional love letters?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! Our AI is designed to understand emotional nuances and craft letters that feel genuine, heartfelt, and deeply personal. Choose from romantic, heartfelt, deep, or poetic tones for maximum emotional impact." } },
              { "@type": "Question", "name": "Can I edit my love letter after generating?", "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. You can rewrite with different tones, adjust the length, use AI rewrite tools, or manually edit the text. You can also save multiple versions and restore previous drafts." } },
              { "@type": "Question", "name": "Can I print my love letter?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! You can download your letter as a PDF or TXT file, or use the print option to get a beautifully formatted physical copy to handwrite or gift." } },
              { "@type": "Question", "name": "Can I send my love letter as a text message?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. You can copy the letter in full or without the greeting/signature to send as a text message, email, or share on social media." } },
              { "@type": "Question", "name": "Is this love letter generator really free?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! Our AI love letter generator is 100% free forever. No hidden charges, no credit card required. Generate unlimited love letters for any occasion." } },
              { "@type": "Question", "name": "Can I write a love letter for my wife?", "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. Select 'Wife' as the recipient and choose from romantic, deep, heartfelt, or elegant tones. Add personal memories and dreams to make it uniquely special." } },
              { "@type": "Question", "name": "Can I write a love letter for my husband?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! Select 'Husband' as the recipient and our generator will craft a beautiful, personalized letter that expresses your love and appreciation." } },
              { "@type": "Question", "name": "Can I write a love letter for a crush?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! Select 'Crush' or 'Secret Crush' as the recipient. Choose a sweet or playful tone for a lighthearted, charming letter that expresses your interest." } },
              { "@type": "Question", "name": "Can I write apology love letters?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Select 'Apology' as the occasion and our generator will help you craft a sincere, heartfelt apology letter that expresses remorse and a commitment to do better." } },
              { "@type": "Question", "name": "How do I write a heartfelt love letter?", "acceptedAnswer": { "@type": "Answer", "text": "To write a heartfelt love letter, be genuine and vulnerable. Share specific memories, express what you truly feel, mention what you admire about them, and talk about your future together. Our 'Heartfelt' tone option does this beautifully." } },
            ]}
          ]
        })
      }} />

      {/* ─── HERO ───────────────────────────────────────────────────────── */}
      <section className="relative min-h-[45vh] lg:min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e11d48' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Desktop: 30 particles, Mobile: 10 particles for performance */}
          {[...Array(typeof window !== 'undefined' && window.innerWidth < 768 ? 10 : 30)].map((_, i) => (
            <motion.div key={i} className="absolute w-1.5 h-1.5 bg-yellow-400/30 rounded-full"
              style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
              animate={{ y: [0, -40, 0], opacity: [0.1, 0.9, 0.1] }}
              transition={{ duration: 4 + Math.random() * 5, repeat: Infinity, delay: Math.random() * 4 }} />
          ))}
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="mb-6">
                <span className="text-[#C9A96E] font-bold text-sm tracking-[0.4em] uppercase block mb-1">LoveVerse</span>
                <span className="text-[#C9A96E]/70 font-medium text-xs tracking-[0.3em] uppercase block">Signature Collection</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 font-playfair leading-tight mb-4">
                AI Love Letter Generator<br />
                <span className="bg-gradient-to-r from-amber-600 to-rose-500 bg-clip-text text-transparent">Create a Letter That Sounds Like You</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
                Generate personalized romantic letters for your girlfriend, boyfriend, wife, husband, soulmate, crush, or long-distance partner in seconds. Free, private, and beautifully written by AI.
              </p>
              {/* Social Proof - 2x2 Grid on Mobile */}
              <div className="grid grid-cols-2 gap-2 mb-8">
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-xl px-3 py-2 border border-amber-200/40">
                  <span className="font-semibold text-gray-900 text-sm">500K+</span>
                  <span className="text-[11px] text-gray-600">Letters Generated</span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-xl px-3 py-2 border border-amber-200/40">
                  <span className="font-semibold text-gray-900 text-sm">20+</span>
                  <span className="text-[11px] text-gray-600">Letter Types</span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-xl px-3 py-2 border border-green-200/40">
                  <Sparkles className="w-3.5 h-3.5 text-green-500" />
                  <span className="font-semibold text-gray-900 text-sm">4.9★</span>
                  <span className="text-[11px] text-gray-600">Average Rating</span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-xl px-3 py-2 border border-amber-200/40">
                  <Heart className="w-3.5 h-3.5 text-rose-500" />
                  <span className="font-semibold text-gray-900 text-sm">100%</span>
                  <span className="text-[11px] text-gray-600">Free Forever</span>
                </div>
              </div>

              <motion.button
                onClick={() => { setStep(0); document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" }); }}
                className="px-10 py-4 bg-gradient-to-r from-amber-600 to-rose-500 text-white rounded-2xl font-medium hover:from-amber-700 hover:to-rose-600 transition-all duration-300 shadow-xl shadow-amber-500/20 hover:shadow-2xl hover:shadow-rose-500/30 active:scale-[0.98] text-base sm:text-lg inline-flex items-center gap-2"
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Sparkles className="w-5 h-5" />
                Generate My Love Letter
              </motion.button>

              {/* Trust Signals */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 mt-6 text-[11px] text-gray-500">
                <div className="flex items-center gap-1.5 bg-white/60 backdrop-blur-sm rounded-full px-3 py-1.5 border border-amber-200/40">
                  <Globe className="w-3.5 h-3.5 text-amber-500" />
                  <span className="font-semibold text-gray-700">120+</span> Countries
                </div>
                <div className="flex items-center gap-1.5 bg-white/60 backdrop-blur-sm rounded-full px-3 py-1.5 border border-rose-200/40">
                  <Heart className="w-3.5 h-3.5 text-rose-500" />
                  <span className="font-semibold text-gray-700">1M+</span> Moments Created
                </div>
                <div className="flex items-center gap-1.5 bg-white/60 backdrop-blur-sm rounded-full px-3 py-1.5 border border-green-200/40">
                  <Sparkles className="w-3.5 h-3.5 text-green-500" />
                  <span className="font-semibold text-gray-700">100%</span> Free
                </div>
                <div className="flex items-center gap-1.5 bg-white/60 backdrop-blur-sm rounded-full px-3 py-1.5 border border-blue-200/40">
                  <Gem className="w-3.5 h-3.5 text-blue-500" />
                  <span className="font-semibold text-gray-700">Private</span> & Secure
                </div>
              </div>
            </motion.div>
            {/* Right decorative - AI Editor Screen */}
            <div className="hidden lg:flex items-center justify-center">
              <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
                {/* AI Editor Screen */}
                <div className="w-96 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-700">
                  {/* AI Header */}
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-700">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-rose-500 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm">LoveVerse AI</div>
                        <div className="text-gray-400 text-[10px]">Personalized Letter</div>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                  </div>
                  
                  {/* AI Form Fields */}
                  <div className="space-y-3 mb-4">
                    <div className="bg-gray-800/50 rounded-lg p-2.5 border border-gray-700">
                      <div className="text-[10px] text-gray-400 mb-1">Recipient</div>
                      <div className="text-white text-sm">Girlfriend</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-2.5 border border-gray-700">
                      <div className="text-[10px] text-gray-400 mb-1">Tone</div>
                      <div className="text-white text-sm">Romantic</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-2.5 border border-gray-700">
                      <div className="text-[10px] text-gray-400 mb-1">Occasion</div>
                      <div className="text-white text-sm">Anniversary</div>
                    </div>
                  </div>

                  {/* Writing Animation */}
                  <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700 min-h-[120px]">
                    <div className="text-gray-300 text-sm font-mono leading-relaxed">
                      <div className="text-rose-400 mb-2">My Dearest Sarah,</div>
                      <div className="text-gray-300">I was thinking about you</div>
                      <div className="text-gray-300">today<span className="inline-block w-0.5 h-4 bg-rose-500 ml-0.5 animate-pulse" /></div>
                    </div>
                  </div>

                  {/* AI Status */}
                  <div className="mt-3 flex items-center gap-2 text-[10px] text-gray-400">
                    <Loader2 className="w-3 h-3 animate-spin text-amber-500" />
                    <span>Writing your letter...</span>
                  </div>
                </div>
                
                {/* Decorative glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 to-rose-500/20 rounded-3xl blur-2xl -z-10" />
              </motion.div>
            </div>
          </div>
        </div>
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="w-6 h-6 text-rose-400" />
        </motion.div>
      </section>

      {/* ─── POPULAR LOVE RESOURCES ─────────────────────────────────────── */}
      <section className="px-4 overflow-hidden py-12 border-b border-rose-100/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 font-playfair mb-6 text-center">Popular Love Resources</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { href: "/love-letters", label: "Love Letter Examples", icon: <Heart className="w-4 h-4" /> },
              { href: "/date-ideas", label: "Romantic Date Ideas", icon: <Sparkles className="w-4 h-4" /> },
              { href: "/proposal-ideas", label: "Proposal Ideas", icon: <Gem className="w-4 h-4" /> },
              { href: "/love-stories", label: "Real Love Stories", icon: <BookOpen className="w-4 h-4" /> },
              { href: "/quotes", label: "Anniversary Messages", icon: <Star className="w-4 h-4" /> },
              { href: "/quotes/romantic-love-quotes", label: "Romantic Quotes", icon: <Feather className="w-4 h-4" /> },
            ].map(link => (
              <Link key={link.href} href={link.href}
                className="group flex flex-col items-center gap-2 p-4 bg-white/70 backdrop-blur-xl rounded-2xl border border-rose-200/40 hover:border-rose-300/60 hover:shadow-lg transition-all duration-300">
                <span className="text-rose-500 group-hover:scale-110 transition-transform">{link.icon}</span>
                <span className="text-[11px] font-medium text-gray-700 text-center leading-tight">{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SUCCESS CELEBRATION ─────────────────────────────────────────── */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div initial={{ opacity: 0, scale: 0.8, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
            <div className="relative bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border-2 border-amber-200 text-center max-w-md mx-4">
              <motion.div animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }} transition={{ duration: 0.6, repeat: 2 }}
                className="mb-4">
                <Heart className="w-16 h-16 text-rose-500 mx-auto" fill="currentColor" />
              </motion.div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-playfair mb-2">Your Love Letter Is Ready</h2>
              <p className="text-gray-600 text-sm">A beautiful letter crafted with love</p>
              {[...Array(20)].map((_, i) => (
                <motion.div key={i} className="absolute w-2 h-2 rounded-full"
                  style={{
                    left: `${50 + (Math.random() - 0.5) * 100}%`,
                    top: `${50 + (Math.random() - 0.5) * 50}%`,
                    background: ["#C9A96E", "#e11d48", "#f59e0b", "#ec4899", "#8b5cf6"][Math.floor(Math.random() * 5)],
                  }}
                  initial={{ opacity: 1, scale: 0 }}
                  animate={{ opacity: [1, 0], scale: [0, 1.5], y: [0, -100 - Math.random() * 100], x: [(Math.random() - 0.5) * 100] }}
                  transition={{ duration: 1.5, delay: Math.random() * 0.3 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── STUDIO ──────────────────────────────────────────────────────── */}
      <section id="studio" className="max-w-6xl mx-auto px-4 py-12 sm:py-20 overflow-x-hidden">
        {/* Mobile Bottom Floating Preview */}
        {(formData.recipient && formData.occasion && formData.tone) && (
          <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-rose-200/60 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500" />
                <span className="text-sm font-semibold text-gray-800">Letter Ready</span>
                <span className="text-[10px] bg-gradient-to-r from-rose-500 to-pink-500 text-white px-2 py-0.5 rounded-full font-medium">
                  {mood.romance}% Romance Score
                </span>
              </div>
              <button onClick={() => previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className="px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-1.5 shadow-lg shadow-rose-500/20 active:scale-95 transition-all">
                <Eye className="w-4 h-4" /> Preview
              </button>
            </div>
          </div>
        )}

        <div className="mb-4">
          {/* Mobile Progress Bar */}
          <div className="sm:hidden mb-4">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Step {step + 1} of {steps.length}</span>
              <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-pink-500 transition-all duration-300"
                style={{
                  width: `${((step + 1) / steps.length) * 100}%`,
                }}
              />
            </div>
            <p className="text-center text-rose-500 font-medium text-sm mt-3">
              {steps[step]}
            </p>
          </div>

          {/* Desktop Stepper */}
          <div className="hidden sm:block">
            <div className="text-center mb-4">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#C9A96E]">
                Love Letter Studio
              </p>
              <h2 className="text-lg font-semibold text-gray-900 mt-1">
                Step {step + 1} of {steps.length}
              </h2>
              <p className="text-rose-500 font-medium text-sm">
                {steps[step]}
              </p>
            </div>
            <div className="flex items-center justify-center px-2">
              {steps.map((label, i) => (
                <div key={i} className="flex items-center">
                  <button onClick={() => i <= step && setStep(i)}
                    className={`flex items-center gap-2 transition-all ${i <= step ? "cursor-pointer" : "cursor-default"}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      i === step ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/20 scale-110" :
                      i < step ? "bg-rose-100 text-rose-600" : "bg-gray-100 text-gray-400"
                    }`}>
                      {i < step ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className={`text-xs hidden sm:block ${
                      i === step ? "text-rose-600 font-semibold" : i < step ? "text-rose-500" : "text-gray-400"
                    }`}>{label}</span>
                  </button>
                  {i < steps.length - 1 && (
                    <div className={`w-10 h-0.5 mx-1 ${i < step ? "bg-rose-300" : "bg-gray-200"}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Preview Chip (Mobile) - replaced by sticky footer */}
        {(formData.recipient && formData.occasion && formData.tone) && (
          <button onClick={() => previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="lg:hidden fixed bottom-5 right-5 w-auto rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-2.5 shadow-xl shadow-rose-500/30 z-40 text-sm font-medium flex items-center gap-2 hover:shadow-2xl hover:scale-105 transition-all active:scale-95">
            <Eye className="w-4 h-4" /> <Heart className="w-4 h-4" /> Preview Letter
            {letter && <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">{mood.romance}%</span>}
          </button>
        )}

        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-8">
          {/* LEFT: Form */}
          <div>
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-rose-200/40 p-6 sm:p-8 shadow-xl shadow-rose-900/5 transition-all">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                    <div className="text-center mb-6">
                      <Heart className="w-8 h-8 text-rose-500 mx-auto mb-2" />
                      <h2 className="text-2xl font-bold text-gray-900 font-playfair">Who is this for?</h2>
                      <p className="text-gray-400 text-sm mt-1">Select your recipient</p>
                    </div>
                    {/* Popular recipients first with badges */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                      {recipientData.filter(r => ["girlfriend", "boyfriend", "wife", "husband", "soulmate", "crush"].includes(r.value)).map(r => (
                        <motion.button key={r.value} onClick={() => setFormData(p => ({ ...p, recipient: r.value }))}
                          className={`min-w-0 p-3 sm:p-4 rounded-2xl border-2 text-center transition-all relative ${
                            formData.recipient === r.value 
                              ? "border-rose-400 bg-rose-50 shadow-lg shadow-rose-200/20" 
                              : "border-gray-100 bg-white hover:border-rose-200 hover:bg-rose-50/30"
                          }`}
                          whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
                          <div className="flex justify-center mb-1">{r.icon}</div>
                          <span className={`text-[10px] sm:text-xs font-medium ${formData.recipient === r.value ? "text-rose-600" : "text-gray-600"}`}>{r.label}</span>
                          {r.badge && (
                            <span className={`absolute -top-1.5 -right-1.5 text-[8px] font-semibold px-1.5 py-0.5 rounded-full ${r.badgeColor || "bg-rose-100 text-rose-600"}`}>
                              {r.badge}
                            </span>
                          )}
                        </motion.button>
                      ))}
                    </div>
                    {/* View More */}
                    <button onClick={() => setShowAllRecipients(true)}
                      className="w-full mt-3 py-2.5 text-xs font-medium text-rose-500 hover:text-rose-600 transition-colors inline-flex items-center justify-center gap-1">
                      View All Recipients <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    {/* All recipients (hidden by default) */}
                    {showAllRecipients && (
                      <>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-3">
                          {recipientData.filter(r => !["girlfriend", "boyfriend", "wife", "husband", "soulmate", "crush"].includes(r.value)).map(r => (
                            <motion.button key={r.value} onClick={() => setFormData(p => ({ ...p, recipient: r.value }))}
                              className={`p-3 sm:p-4 rounded-2xl border-2 text-center transition-all relative ${
                                formData.recipient === r.value 
                                  ? "border-rose-400 bg-rose-50 shadow-lg shadow-rose-200/20" 
                                  : "border-gray-100 bg-white hover:border-rose-200 hover:bg-rose-50/30"
                              }`}
                              whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
                              <div className="flex justify-center mb-1">{r.icon}</div>
                              <span className={`text-[10px] sm:text-xs font-medium ${formData.recipient === r.value ? "text-rose-600" : "text-gray-600"}`}>{r.label}</span>
                              {r.badge && (
                                <span className={`absolute -top-1.5 -right-1.5 text-[8px] font-semibold px-1.5 py-0.5 rounded-full ${r.badgeColor || "bg-rose-100 text-rose-600"}`}>
                                  {r.badge}
                                </span>
                              )}
                            </motion.button>
                          ))}
                        </div>
                        <button onClick={() => setShowAllRecipients(false)}
                          className="w-full mt-3 py-2.5 text-xs font-medium text-rose-500 hover:text-rose-600 transition-colors inline-flex items-center justify-center gap-1">
                          Show Less <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </motion.div>
                )}
                {step === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                    <div className="text-center mb-6">
                      <PartyPopper className="w-8 h-8 text-rose-500 mx-auto mb-2" />
                      <h2 className="text-2xl font-bold text-gray-900 font-playfair">What's the occasion?</h2>
                      <p className="text-gray-400 text-sm mt-1">Why are you writing this letter?</p>
                    </div>
                    {!showAllOccasions ? (
                      <>
                        <div className="mb-4">
                          <h3 className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Popular</h3>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {occasionData.filter(o => ["just-because", "birthday", "anniversary", "valentines-day"].includes(o.value)).map(o => (
                              <motion.button key={o.value} onClick={() => setFormData(p => ({ ...p, occasion: o.value }))}
                                className={`p-3 rounded-2xl border-2 text-center transition-all ${formData.occasion === o.value ? "border-rose-400 bg-rose-50 shadow-lg shadow-rose-200/20" : "border-gray-100 bg-white hover:border-rose-200 hover:bg-rose-50/30"}`}
                                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                                <div className="flex justify-center mb-1">{o.icon}</div>
                                <span className={`text-[10px] sm:text-xs font-medium ${formData.occasion === o.value ? "text-rose-600" : "text-gray-600"}`}>{o.label}</span>
                              </motion.button>
                            ))}
                          </div>
                        </div>
                        <div className="mb-4">
                          <h3 className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Romantic</h3>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {occasionData.filter(o => ["apology", "missing-you", "good-morning", "good-night", "long-distance"].includes(o.value)).map(o => (
                              <motion.button key={o.value} onClick={() => setFormData(p => ({ ...p, occasion: o.value }))}
                                className={`p-3 rounded-2xl border-2 text-center transition-all ${formData.occasion === o.value ? "border-rose-400 bg-rose-50 shadow-lg shadow-rose-200/20" : "border-gray-100 bg-white hover:border-rose-200 hover:bg-rose-50/30"}`}
                                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                                <div className="flex justify-center mb-1">{o.icon}</div>
                                <span className={`text-[10px] sm:text-xs font-medium ${formData.occasion === o.value ? "text-rose-600" : "text-gray-600"}`}>{o.label}</span>
                              </motion.button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Special Events</h3>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {occasionData.filter(o => ["engagement", "first-date", "wedding", "promise", "graduation"].includes(o.value)).map(o => (
                              <motion.button key={o.value} onClick={() => setFormData(p => ({ ...p, occasion: o.value }))}
                                className={`p-3 rounded-2xl border-2 text-center transition-all ${formData.occasion === o.value ? "border-rose-400 bg-rose-50 shadow-lg shadow-rose-200/20" : "border-gray-100 bg-white hover:border-rose-200 hover:bg-rose-50/30"}`}
                                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                                <div className="flex justify-center mb-1">{o.icon}</div>
                                <span className={`text-[10px] sm:text-xs font-medium ${formData.occasion === o.value ? "text-rose-600" : "text-gray-600"}`}>{o.label}</span>
                              </motion.button>
                            ))}
                          </div>
                        </div>
                        <button onClick={() => setShowAllOccasions(true)}
                          className="w-full mt-4 py-2.5 text-xs font-medium text-rose-500 hover:text-rose-600 transition-colors inline-flex items-center justify-center gap-1">
                          View All Occasions <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {occasionData.map(o => (
                            <motion.button key={o.value} onClick={() => setFormData(p => ({ ...p, occasion: o.value }))}
                              className={`p-3 sm:p-4 rounded-2xl border-2 text-center transition-all ${formData.occasion === o.value ? "border-rose-400 bg-rose-50 shadow-lg shadow-rose-200/20" : "border-gray-100 bg-white hover:border-rose-200 hover:bg-rose-50/30"}`}
                              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                              <div className="flex justify-center mb-1">{o.icon}</div>
                              <span className={`text-[10px] sm:text-xs font-medium ${formData.occasion === o.value ? "text-rose-600" : "text-gray-600"}`}>{o.label}</span>
                            </motion.button>
                          ))}
                        </div>
                        <button onClick={() => setShowAllOccasions(false)}
                          className="w-full mt-3 py-2.5 text-xs font-medium text-rose-500 hover:text-rose-600 transition-colors inline-flex items-center justify-center gap-1">
                          Show Less <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </motion.div>
                )}
                {step === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                    <div className="text-center mb-6">
                      <Smile className="w-8 h-8 text-rose-500 mx-auto mb-2" />
                      <h2 className="text-2xl font-bold text-gray-900 font-playfair">Choose the emotion</h2>
                      <p className="text-gray-400 text-sm mt-1">How should your letter feel?</p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {toneData.map(t => (
                        <motion.button key={t.value} onClick={() => setFormData(p => ({ ...p, tone: t.value }))}
                          className={`p-4 rounded-2xl border-2 text-center transition-all ${formData.tone === t.value ? "border-rose-400 bg-rose-50 shadow-lg shadow-rose-200/20" : "border-gray-100 bg-white hover:border-rose-200 hover:bg-rose-50/30"}`}
                          whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
                          <div className="flex justify-center mb-1">{t.icon}</div>
                          <span className={`text-xs font-medium ${formData.tone === t.value ? "text-rose-600" : "text-gray-600"}`}>{t.label}</span>
                          <span className="text-[10px] text-gray-400 block mt-0.5">{t.desc}</span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
                {step === 3 && (
                  <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                    <div className="text-center mb-6">
                      <PenLine className="w-8 h-8 text-rose-500 mx-auto mb-2" />
                      <h2 className="text-2xl font-bold text-gray-900 font-playfair">Tell Your Story</h2>
                      <p className="text-gray-400 text-sm mt-1">Add personal touches to make it uniquely yours</p>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Partner's Name</label>
                          <input type="text" placeholder="Emma" value={formData.partnerName} onChange={e => setFormData(p => ({ ...p, partnerName: e.target.value }))}
                            className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-800 placeholder-gray-300 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all text-sm" />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Your Name</label>
                          <input type="text" placeholder="Sairam" value={formData.yourName} onChange={e => setFormData(p => ({ ...p, yourName: e.target.value }))}
                            className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-800 placeholder-gray-300 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all text-sm" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">A Special Memory</label>
                        <textarea placeholder="Our first beach trip..." value={formData.specialMemory} onChange={e => setFormData(p => ({ ...p, specialMemory: e.target.value }))}
                          rows={2} className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-800 placeholder-gray-300 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all resize-none text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">What You Love Most</label>
                        <textarea placeholder="Her smile..." value={formData.favoriteThing} onChange={e => setFormData(p => ({ ...p, favoriteThing: e.target.value }))}
                          rows={2} className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-800 placeholder-gray-300 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all resize-none text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Your Future Dream</label>
                        <textarea placeholder="Traveling Europe together..." value={formData.futureDream} onChange={e => setFormData(p => ({ ...p, futureDream: e.target.value }))}
                          rows={2} className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-800 placeholder-gray-300 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all resize-none text-sm" />
                      </div>
                    </div>
                  </motion.div>
                )}
                {step === 4 && (
                  <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                    <div className="text-center mb-6">
                      <Palette className="w-8 h-8 text-rose-500 mx-auto mb-2" />
                      <h2 className="text-2xl font-bold text-gray-900 font-playfair">Choose Your Style</h2>
                      <p className="text-gray-400 text-sm mt-1">Pick the look and length</p>
                    </div>
                    <div className="mb-5">
                      <h3 className="text-xs font-medium text-gray-600 mb-2">Writing Style</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {writingStyles.slice(0, 4).map(ws => (
                          <motion.button key={ws.value} onClick={() => setFormData(p => ({ ...p, writingStyle: ws.value }))}
                            className={`p-3 rounded-xl border-2 text-center transition-all ${formData.writingStyle === ws.value ? "border-rose-400 bg-rose-50" : "border-gray-100 hover:border-rose-200"}`}
                            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <div className={`w-full h-4 rounded-md mb-1.5 ${ws.preview.split(" ").slice(0, 3).join(" ")}`} />
                            <span className={`text-[10px] font-medium ${formData.writingStyle === ws.value ? "text-rose-600" : "text-gray-500"}`}>{ws.label}</span>
                          </motion.button>
                        ))}
                      </div>
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {writingStyles.slice(4).map(ws => (
                          <motion.button key={ws.value} onClick={() => setFormData(p => ({ ...p, writingStyle: ws.value }))}
                            className={`p-3 rounded-xl border-2 text-center transition-all ${formData.writingStyle === ws.value ? "border-rose-400 bg-rose-50" : "border-gray-100 hover:border-rose-200"}`}
                            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <div className={`w-full h-4 rounded-md mb-1.5 ${ws.preview.split(" ").slice(0, 3).join(" ")}`} />
                            <span className={`text-[10px] font-medium ${formData.writingStyle === ws.value ? "text-rose-600" : "text-gray-500"}`}>{ws.label}</span>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xs font-medium text-gray-600 mb-2">Length</h3>
                      <div className="flex gap-1.5 p-1 bg-gray-100 rounded-2xl">
                        {(["short", "medium", "long", "very-long"] as Length[]).map(l => (
                          <button key={l} onClick={() => setFormData(p => ({ ...p, length: l }))}
                            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-medium transition-all ${formData.length === l ? "bg-white text-rose-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                            {l === "short" ? "Short" : l === "medium" ? "Medium" : l === "long" ? "Long" : "Very Long"}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4">
                      <h3 className="text-xs font-medium text-gray-600 mb-2">Signature Style</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {signatureOptions.map(s => (
                          <button key={s.value} onClick={() => setFormData(p => ({ ...p, signature: s.value }))}
                            className={`p-2.5 rounded-xl border-2 text-center transition-all ${formData.signature === s.value ? "border-rose-400 bg-rose-50" : "border-gray-100 hover:border-rose-200"}`}>
                            <span className={`text-[10px] font-medium ${formData.signature === s.value ? "text-rose-600" : "text-gray-500"}`}>{s.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
                {step === 5 && (
                  <motion.div key="s5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                    <div className="text-center mb-6">
                      <Sparkles className="w-8 h-8 text-rose-500 mx-auto mb-2" />
                      <h2 className="text-2xl font-bold text-gray-900 font-playfair">Almost there!</h2>
                      <p className="text-gray-400 text-sm mt-1">Review and create your beautiful letter</p>
                    </div>
                    <div className="space-y-2.5 mb-6">
                      {[
                        { l: "Recipient", v: formData.recipient },
                        { l: "Occasion", v: formData.occasion?.replace(/-/g, " ") },
                        { l: "Tone", v: formData.tone },
                        { l: "Style", v: writingStyles.find(s => s.value === formData.writingStyle)?.label },
                        { l: "Length", v: formData.length },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center p-3 bg-rose-50/50 rounded-xl">
                          <span className="text-xs text-gray-500">{item.l}</span>
                          <span className="text-xs font-medium text-rose-600 capitalize">{item.v}</span>
                        </div>
                      ))}
                    </div>
                    <motion.button onClick={handleGenerate} disabled={isGenerating}
                      className="w-full py-4 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-2xl font-medium hover:from-rose-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-rose-500/20 hover:shadow-xl active:scale-[0.98] inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={!isGenerating ? { scale: 1.02 } : {}}
                      whileTap={!isGenerating ? { scale: 0.98 } : {}}>
                      {isGenerating ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Sparkles className="w-5 h-5" />
                      )}
                      {isGenerating ? "Generating..." : letter ? "Generate Another" : "Create Your Love Letter"}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="flex justify-between mt-6 pt-4 border-t border-rose-100">
                <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
                  className="px-4 py-2 text-sm text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                {step < 5 ? (
                  <button onClick={() => setStep(s => Math.min(5, s + 1))} disabled={!canProceed}
                    className="px-6 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl text-sm font-medium hover:from-rose-600 hover:to-pink-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all inline-flex items-center gap-1">
                    Continue <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {/* RIGHT: Live Preview */}
          <div ref={previewRef} className="pb-20 lg:pb-0">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-rose-200/40 p-6 sm:p-8 shadow-xl shadow-rose-900/5 min-h-[500px] sticky top-24">
              {/* LOVEVERSE SIGNATURE Badge */}
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 border border-amber-200/60 rounded-2xl px-6 py-2.5 shadow-sm inline-flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-rose-500 rounded-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-amber-700">LoveVerse Signature</div>
                    <div className="text-[9px] text-amber-500/70 font-medium tracking-wider">Crafted with AI · Inspired by Real Romance</div>
                  </div>
                </div>
              </div>

              {/* Glass AI Header */}
              <div className="mb-5 rounded-2xl bg-gradient-to-r from-amber-50/80 via-rose-50/60 to-pink-50/80 border border-amber-200/40 p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-gradient-to-br from-amber-500 to-rose-500 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-800">✨ AI Love Letter Preview</div>
                    </div>
                  </div>
                  {letter && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => setPreviewTab("preview")}
                        className={`px-3 py-1 text-[10px] font-medium rounded-lg transition-all ${
                          previewTab === "preview" 
                            ? "bg-white text-rose-600 shadow-sm border border-rose-200" 
                            : "text-gray-500 hover:text-gray-700"
                        }`}>
                        Live Preview
                      </button>
                      <button
                        onClick={() => { setPreviewTab("reading"); setReadingMode(true); }}
                        className={`px-3 py-1 text-[10px] font-medium rounded-lg transition-all ${
                          previewTab === "reading" 
                            ? "bg-white text-amber-600 shadow-sm border border-amber-200" 
                            : "text-gray-500 hover:text-gray-700"
                        }`}>
                        Reading Mode
                      </button>
                    </div>
                  )}
                </div>
                {/* Live Status Indicator */}
                <div className="mt-2 flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    generationStatus === "idle" ? "bg-gray-300" :
                    generationStatus === "completed" ? "bg-green-500 animate-pulse" :
                    "bg-rose-500 animate-pulse"
                  }`} aria-hidden="true" />
                  <span className={`text-[10px] font-medium ${
                    generationStatus === "completed" ? "text-green-600" : "text-rose-600"
                  }`}>
                    {generationStatus === "idle" ? "Ready" :
                     generationStatus === "thinking" ? "Thinking..." :
                     generationStatus === "writing" ? "Writing..." :
                     generationStatus === "finalizing" ? "Finalizing..." :
                     generationStatus === "completed" ? "Completed" : "Ready"}
                  </span>
                </div>
              </div>

              {isGenerating ? (
                <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-rose-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
                    <Sparkles className="w-10 h-10 text-white animate-pulse" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 font-playfair mb-4">AI Writing Live</h3>
                  <p className="text-gray-600 text-sm mb-6">LoveVerse AI is crafting your letter...</p>
                  
                  {/* Generation Progress */}
                  <div className="w-full max-w-md space-y-2 mb-6">
                    <div className="flex gap-1.5 justify-center">
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-6 h-8 rounded-md bg-gradient-to-b from-amber-500 to-rose-500"
                          animate={{
                            opacity: [0.3, 1, 0.3],
                            scale: [0.9, 1.1, 0.9],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.12,
                          }}
                        />
                      ))}
                    </div>
                    <p className="text-[10px] text-gray-400 font-medium mt-2">Generating your personalized letter</p>
                  </div>
                  
                  {/* Generation Steps */}
                  <div className="w-full max-w-md space-y-3">
                    {generationSteps.map((step, index) => {
                      const Icon = step.icon;
                      const isComplete = generationStep > index + 1;
                      const isCurrent = generationStep === index + 1;
                      return (
                        <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-white/60 border border-gray-200">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            isComplete ? "bg-green-500" : isCurrent ? "bg-amber-500 animate-pulse" : "bg-gray-300"
                          }`}>
                            {isComplete ? <CheckCircle2 className="w-5 h-5 text-white" /> : <Icon className="w-5 h-5 text-white" />}
                          </div>
                          <span className={`text-sm ${isComplete ? "text-green-700 font-medium" : isCurrent ? "text-amber-700 font-medium" : "text-gray-500"}`}>
                            {step.label}
                          </span>
                          {isCurrent && <Loader2 className="w-4 h-4 text-amber-500 animate-spin ml-auto" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : letter && previewTab === "reading" ? (
                <div>
                  {/* Reading Mode - Clean, distraction-free */}
                  <div className={`rounded-2xl border-[3px] border-double bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3] p-6 sm:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.08)] mb-5 relative overflow-hidden before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_top,rgba(201,169,110,0.05)_0%,transparent_50%)]`}>
                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' fill='%23C9A96E' fill-opacity='0.3'/%3E%3C/svg%3E")`,
                      backgroundSize: "120px 120px",
                    }} />
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#C9A96E]/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#C9A96E]/50 to-transparent" />
                    <div className="flex justify-center mb-4 relative z-10">
                      <div className={`w-12 h-12 bg-gradient-to-br ${stationery.seal} rounded-full border-2 border-white/50 shadow-md flex items-center justify-center`}>
                        <Heart className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className={`whitespace-pre-line text-sm sm:text-base leading-relaxed ${stationery.text} font-[Georgia,serif] relative z-10`}>
                      {displayedText}
                    </div>
                    <div className="mt-6 pt-4 border-t border-rose-200/50 relative z-10">
                      <p className={`text-sm italic ${stationery.accent}`} style={{ fontFamily: "'Brush Script MT', 'Great Vibes', cursive" }}>
                        ~ {formData.yourName || (formData.partnerName ? `Yours, ${formData.partnerName}` : "Your Love")}
                      </p>
                    </div>
                    <div className="absolute top-4 right-5 text-[10px] text-[#C9A96E]/50 tracking-[0.25em] uppercase font-semibold">
                      LoveVerse Signature
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center opacity-[0.03]">
                        <div className="text-6xl font-bold text-[#C9A96E]">LV</div>
                        <div className="text-xs tracking-[0.3em] uppercase font-semibold text-[#C9A96E]">LoveVerse</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <button
                      onClick={() => setPreviewTab("preview")}
                      className="px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl text-xs font-medium shadow-md hover:shadow-lg transition-all inline-flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" /> Back to Preview
                    </button>
                  </div>
                </div>
              ) : letter ? (
                <div>
                  {/* AI Badges */}
                  {aiBadges.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {aiBadges.map((badge, i) => (
                        <span key={i} className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-medium text-white bg-gradient-to-r ${badge.color} rounded-full shadow-sm`} title={badge.description}>
                          <span>{badge.icon}</span>
                          {badge.label}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Inspiration pills */}
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    <Link href="/love-letters" className="px-2.5 py-1 text-[10px] font-medium bg-rose-50 text-rose-600 rounded-full border border-rose-200/40 hover:bg-rose-100 transition-colors">💌 Love Examples</Link>
                    <Link href="/date-ideas" className="px-2.5 py-1 text-[10px] font-medium bg-rose-50 text-rose-600 rounded-full border border-rose-200/40 hover:bg-rose-100 transition-colors">🌸 Date Ideas</Link>
                    <Link href="/proposal-ideas" className="px-2.5 py-1 text-[10px] font-medium bg-rose-50 text-rose-600 rounded-full border border-rose-200/40 hover:bg-rose-100 transition-colors">💍 Proposals</Link>
                    <Link href="/love-stories" className="px-2.5 py-1 text-[10px] font-medium bg-rose-50 text-rose-600 rounded-full border border-rose-200/40 hover:bg-rose-100 transition-colors">📖 Love Stories</Link>
                  </div>

                  {/* Luxury Paper */}
                  <div className={`rounded-2xl border-[3px] border-double bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3] p-6 sm:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.08)] mb-5 relative overflow-hidden before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_top,rgba(201,169,110,0.05)_0%,transparent_50%)]`}>
                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' fill='%23C9A96E' fill-opacity='0.3'/%3E%3C/svg%3E")`,
                      backgroundSize: "120px 120px",
                    }} />
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#C9A96E]/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#C9A96E]/50 to-transparent" />
                    <div className="flex justify-center mb-4 relative z-10">
                      <div className={`w-12 h-12 bg-gradient-to-br ${stationery.seal} rounded-full border-2 border-white/50 shadow-md flex items-center justify-center`}>
                        <Heart className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div className={`whitespace-pre-line text-sm sm:text-base leading-relaxed ${stationery.text} font-[Georgia,serif] relative z-10`}>
                      {isTyping ? displayedText : letter}
                      {isTyping && <span className="inline-block w-0.5 h-4 bg-rose-500 ml-0.5 animate-pulse" />}
                    </div>
                    <div className="mt-6 pt-4 border-t border-rose-200/50 relative z-10">
                      <p className={`text-sm italic ${stationery.accent}`} style={{ fontFamily: "'Brush Script MT', 'Great Vibes', cursive" }}>
                        ~ {formData.yourName || (formData.partnerName ? `Yours, ${formData.partnerName}` : "Your Love")}
                      </p>
                    </div>
                    <div className="absolute top-4 right-5 text-[10px] text-[#C9A96E]/50 tracking-[0.25em] uppercase font-semibold">
                      LoveVerse Signature
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center opacity-[0.03]">
                        <div className="text-6xl font-bold text-[#C9A96E]">LV</div>
                        <div className="text-xs tracking-[0.3em] uppercase font-semibold text-[#C9A96E]">LoveVerse</div>
                      </div>
                    </div>
                  </div>

                  {/* ─── AI QUALITY ANALYSIS ───────────────────────────── */}
                  {qualityScores && (
                    <div className="mb-5 p-4 bg-gradient-to-br from-rose-50/80 via-white to-amber-50/80 rounded-2xl border border-rose-200/40">
                      <h3 className="text-xs font-semibold text-gray-600 mb-3 inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" /> AI Quality Analysis
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { label: "Romance", score: qualityScores.romance, color: "from-rose-500 to-pink-500" },
                          { label: "Emotion", score: qualityScores.emotion, color: "from-purple-500 to-indigo-500" },
                          { label: "Personalization", score: qualityScores.personalization, color: "from-amber-500 to-orange-500" },
                          { label: "Originality", score: qualityScores.originality, color: "from-emerald-500 to-teal-500" },
                        ].map((item) => (
                          <div key={item.label} className="bg-white/60 rounded-xl p-2.5 border border-rose-100/50">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[10px] font-medium text-gray-500">{item.label}</span>
                              <span className="text-[10px] font-bold text-gray-700">{item.score}%</span>
                            </div>
                            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.score}%` }}
                                transition={{ duration: 1, delay: 0.3 }}
                                className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between mt-2 text-[9px] text-gray-400">
                        <span>Reading Time: {qualityScores.readingTime} min</span>
                        <span>Word Count: {qualityScores.wordCount}</span>
                      </div>
                    </div>
                  )}

                  {/* ─── AI REWRITE TOOLBAR ─────────────────────────────── */}
                  <div className="mb-5">
                    <h3 className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1">
                      <Wand2 className="w-3.5 h-3.5 text-amber-500" /> AI Rewrite Tools
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { mode: "more-romantic" as RewriteMode, label: "♡ More Romantic" },
                        { mode: "more-emotional" as RewriteMode, label: "✨ More Emotional" },
                        { mode: "more-poetic" as RewriteMode, label: "📖 More Poetic" },
                        { mode: "more-playful" as RewriteMode, label: "😊 More Playful" },
                        { mode: "more-elegant" as RewriteMode, label: "💎 More Elegant" },
                        { mode: "simpler-language" as RewriteMode, label: "💬 Simpler Language" },
                        { mode: "shorter" as RewriteMode, label: "✂ Shorter" },
                        { mode: "longer" as RewriteMode, label: "📝 Longer" },
                      ].map(r => (
                        <button key={r.mode} onClick={() => {
                          if (!letter || isRewriting) return;
                          setIsRewriting(true);
                          setRewriteLabel(r.label);
                          const context = {
                            recipient: formData.recipient || "",
                            occasion: formData.occasion || "",
                            partnerName: formData.partnerName,
                            yourName: formData.yourName,
                            specialMemory: formData.specialMemory,
                            favoriteThing: formData.favoriteThing,
                            futureDream: formData.futureDream,
                            tone: formData.tone || "romantic",
                            writingStyle: formData.writingStyle,
                          };
                          const rewritten = rewriteLetter(letter, r.mode, context);
                          setLetter(rewritten);
                          setDisplayedText(rewritten);
                          // Re-analyze
                          const scores = analyzeLetter(rewritten, formData.partnerName, formData.specialMemory, formData.favoriteThing, formData.futureDream);
                          setQualityScores(scores);
                          setAiBadges(generateBadges(scores));
                          setWritingInsights(generateInsights(rewritten, scores, formData.partnerName, formData.specialMemory));
                          // Save version
                          const newVersions = saveVersion(rewritten, r.label, { romance: scores.romance, emotion: scores.emotion, personalization: scores.personalization, originality: scores.originality });
                          setVersions(newVersions);
                          setIsRewriting(false);
                        }}
                          disabled={isRewriting || isTyping}
                          className="px-2.5 py-1.5 text-[10px] bg-white border border-rose-200 rounded-xl text-rose-600 hover:bg-rose-50 transition-all font-medium inline-flex items-center gap-1 disabled:opacity-40">
                          {isRewriting && rewriteLabel === r.label ? <Loader2 className="w-2.5 h-2.5 animate-spin" /> : null}
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* ─── TONE ADJUSTMENT ────────────────────────────────── */}
                  <div className="mb-5">
                    <h3 className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-500" /> Tone Adjustment
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {(["romantic", "passionate", "deep", "comforting", "luxury", "elegant", "poetic", "minimal", "playful", "cute", "supportive"] as ToneMode[]).map(t => (
                        <button key={t} onClick={() => {
                          if (!letter || isRewriting) return;
                          setActiveTone(t);
                          const context = {
                            recipient: formData.recipient || "",
                            occasion: formData.occasion || "",
                            partnerName: formData.partnerName,
                            yourName: formData.yourName,
                            specialMemory: formData.specialMemory,
                            favoriteThing: formData.favoriteThing,
                            futureDream: formData.futureDream,
                            tone: formData.tone || "romantic",
                            writingStyle: formData.writingStyle,
                          };
                          const rewritten = changeTone(letter, t, context);
                          setLetter(rewritten);
                          setDisplayedText(rewritten);
                          const scores = analyzeLetter(rewritten, formData.partnerName, formData.specialMemory, formData.favoriteThing, formData.futureDream);
                          setQualityScores(scores);
                          setAiBadges(generateBadges(scores));
                          const newVersions = saveVersion(rewritten, `Tone: ${t}`, { romance: scores.romance, emotion: scores.emotion, personalization: scores.personalization, originality: scores.originality });
                          setVersions(newVersions);
                        }}
                          className={`px-2.5 py-1 text-[10px] rounded-xl font-medium transition-all border ${activeTone === t ? "bg-rose-500 text-white border-rose-500" : "bg-white border-rose-200 text-rose-600 hover:bg-rose-50"}`}>
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* ─── LETTER LENGTH ──────────────────────────────────── */}
                  <div className="mb-5">
                    <h3 className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1">
                      <PenLine className="w-3.5 h-3.5 text-indigo-500" /> Letter Length
                    </h3>
                    <div className="flex gap-1.5 p-1 bg-gray-100 rounded-2xl">
                      {(["short", "medium", "long", "very-long"] as LengthMode[]).map(l => (
                        <button key={l} onClick={() => {
                          if (!letter) return;
                          setActiveLength(l);
                          const context = {
                            recipient: formData.recipient || "",
                            occasion: formData.occasion || "",
                            partnerName: formData.partnerName,
                            yourName: formData.yourName,
                            specialMemory: formData.specialMemory,
                            favoriteThing: formData.favoriteThing,
                            futureDream: formData.futureDream,
                            tone: formData.tone || "romantic",
                            writingStyle: formData.writingStyle,
                          };
                          const rewritten = changeLength(letter, l, context);
                          setLetter(rewritten);
                          setDisplayedText(rewritten);
                          const scores = analyzeLetter(rewritten, formData.partnerName, formData.specialMemory, formData.favoriteThing, formData.futureDream);
                          setQualityScores(scores);
                          const newVersions = saveVersion(rewritten, `Length: ${l}`, { romance: scores.romance, emotion: scores.emotion, personalization: scores.personalization, originality: scores.originality });
                          setVersions(newVersions);
                        }}
                          className={`flex-1 py-2 px-3 rounded-xl text-[10px] font-medium transition-all ${activeLength === l ? "bg-white text-rose-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                          {l === "short" ? "Short" : l === "medium" ? "Medium" : l === "long" ? "Long" : "Very Long"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* ─── WRITING INSIGHTS ───────────────────────────────── */}
                  {writingInsights.length > 0 && (
                    <div className="mb-5 p-4 bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/80 rounded-2xl border border-indigo-200/40">
                      <h3 className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5 text-indigo-500" /> AI Writing Insights
                      </h3>
                      <div className="space-y-1.5">
                        {writingInsights.map((insight, i) => (
                          <div key={i} className={`flex items-start gap-2 p-2 rounded-lg text-[10px] ${
                            insight.type === "positive" ? "bg-green-50/60 text-green-700" :
                            insight.type === "suggestion" ? "bg-amber-50/60 text-amber-700" :
                            "bg-red-50/60 text-red-700"
                          }`}>
                            <span>{insight.icon}</span>
                            <span>{insight.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ─── SMART SUGGESTIONS ──────────────────────────────── */}
                  {smartSuggestions.length > 0 && (
                    <div className="mb-5 p-4 bg-gradient-to-br from-amber-50/80 via-white to-yellow-50/80 rounded-2xl border border-amber-200/40">
                      <h3 className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Smart Suggestions
                      </h3>
                      <div className="space-y-1.5">
                        {smartSuggestions.map((suggestion) => (
                          <button key={suggestion.id} onClick={() => {
                            // Scroll to the form and focus the relevant field
                            setStep(3);
                            document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
                          }}
                            className="w-full flex items-center gap-2 p-2 rounded-lg text-[10px] bg-white/60 hover:bg-amber-50/60 text-amber-700 transition-all text-left border border-amber-100/50">
                            <span>{suggestion.icon}</span>
                            <span className="flex-1">{suggestion.text}</span>
                            <ArrowRight className="w-3 h-3 shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ─── SMART WARNINGS ─────────────────────────────────── */}
                  {smartWarnings.length > 0 && (
                    <div className="mb-5 p-3 bg-gradient-to-br from-amber-50/80 via-white to-yellow-50/80 rounded-2xl border border-amber-200/40">
                      <h3 className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> Suggestions
                      </h3>
                      <div className="space-y-1">
                        {smartWarnings.map((warning, i) => (
                          <div key={i} className="flex items-center gap-2 p-1.5 rounded-lg text-[10px] text-amber-700">
                            <span>{warning.icon}</span>
                            <span>{warning.message}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ─── VERSION HISTORY ────────────────────────────────── */}
                  {versions.length > 1 && (
                    <div className="mb-5">
                      <button onClick={() => setShowVersionHistory(!showVersionHistory)}
                        className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1 hover:text-rose-600 transition-colors">
                        <BookMarked className="w-3.5 h-3.5 text-rose-500" /> Version History ({versions.length})
                        <ChevronDown className={`w-3 h-3 transition-transform ${showVersionHistory ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {showVersionHistory && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden space-y-1.5">
                            {versions.map((v, i) => (
                              <button key={v.id} onClick={() => {
                                const restored = restoreVersion(v.id);
                                if (restored) {
                                  setLetter(restored.letter);
                                  setDisplayedText(restored.letter);
                                  if (restored.scores) {
                                    setQualityScores(restored.scores as QualityScores);
                                  }
                                }
                              }}
                                className="w-full flex items-center justify-between p-2 rounded-xl bg-white/60 border border-rose-100/50 hover:bg-rose-50/60 transition-all text-left">
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-medium text-rose-600">V{versions.length - i}</span>
                                  <span className="text-[10px] text-gray-500">{v.label}</span>
                                </div>
                                <span className="text-[9px] text-gray-400">{new Date(v.timestamp).toLocaleTimeString()}</span>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  {/* ─── SAVED LETTERS ──────────────────────────────────── */}
                  <div className="mb-5">
                    <button onClick={() => setShowSavedLetters(!showSavedLetters)}
                      className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1 hover:text-rose-600 transition-colors">
                      <Heart className="w-3.5 h-3.5 text-rose-500" /> Saved Letters ({savedLetters.length})
                      <ChevronDown className={`w-3 h-3 transition-transform ${showSavedLetters ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {showSavedLetters && savedLetters.length > 0 && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden space-y-1.5">
                          {savedLetters.map((s) => (
                            <div key={s.id} className="flex items-center justify-between p-2 rounded-xl bg-white/60 border border-rose-100/50">
                              <div className="flex-1 min-w-0">
                                <div className="text-[10px] font-medium text-gray-700 truncate">{s.title}</div>
                                <div className="text-[9px] text-gray-400">{new Date(s.timestamp).toLocaleDateString()}</div>
                              </div>
                              <button onClick={() => {
                                setLetter(s.letter);
                                setDisplayedText(s.letter);
                              }}
                                className="px-2 py-1 text-[9px] text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                                Load
                              </button>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* ─── COPY OPTIONS ────────────────────────────────────── */}
                  <div className="mb-5">
                    <button onClick={() => setShowCopyOptions(!showCopyOptions)}
                      className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1 hover:text-rose-600 transition-colors">
                      <Copy className="w-3.5 h-3.5 text-rose-500" /> Copy Options
                      <ChevronDown className={`w-3 h-3 transition-transform ${showCopyOptions ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {showCopyOptions && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden grid grid-cols-2 gap-1.5">
                          {[
                            { mode: "full" as CopyMode, label: "Copy Full Letter" },
                            { mode: "without-greeting" as CopyMode, label: "Without Greeting" },
                            { mode: "without-signature" as CopyMode, label: "Without Signature" },
                            { mode: "plain-text" as CopyMode, label: "Plain Text" },
                          ].map((opt) => (
                            <button key={opt.mode} onClick={async () => {
                              if (!letter) return;
                              const text = copyLetter(letter, opt.mode);
                              await navigator.clipboard.writeText(text);
                              setSelectedCopyMode(opt.mode);
                              setCopySuccess(true);
                              setTimeout(() => setCopySuccess(false), 2000);
                            }}
                              className="p-2 rounded-xl bg-white/60 border border-rose-100/50 hover:bg-rose-50/60 transition-all text-[10px] text-gray-600 font-medium">
                              {copySuccess && selectedCopyMode === opt.mode ? "✓ Copied!" : opt.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* ─── EXPORT OPTIONS ──────────────────────────────────── */}
                  <div className="mb-5">
                    <button onClick={() => setShowExportOptions(!showExportOptions)}
                      className="text-xs font-semibold text-gray-600 mb-2 inline-flex items-center gap-1 hover:text-rose-600 transition-colors">
                      <Download className="w-3.5 h-3.5 text-rose-500" /> Export Options
                      <ChevronDown className={`w-3 h-3 transition-transform ${showExportOptions ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {showExportOptions && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden grid grid-cols-2 gap-1.5">
                          <button onClick={() => { if (letter) downloadAsTxt(letter, `love-letter-${formData.partnerName || "my-love"}`); }}
                            className="p-2 rounded-xl bg-white/60 border border-rose-100/50 hover:bg-rose-50/60 transition-all text-[10px] text-gray-600 font-medium">
                            Download TXT
                          </button>
                          <button onClick={() => { if (letter) downloadAsPdf(letter, `Love Letter for ${formData.partnerName || "My Love"}`); }}
                            className="p-2 rounded-xl bg-white/60 border border-rose-100/50 hover:bg-rose-50/60 transition-all text-[10px] text-gray-600 font-medium">
                            Download PDF
                          </button>
                          <button onClick={() => { if (letter) printLetter(letter, `Love Letter for ${formData.partnerName || "My Love"}`); }}
                            className="p-2 rounded-xl bg-white/60 border border-rose-100/50 hover:bg-rose-50/60 transition-all text-[10px] text-gray-600 font-medium">
                            Print Letter
                          </button>
                          <button onClick={async () => { if (letter) await shareLetterUtil(letter, `A Love Letter for ${formData.partnerName || "You"} ❤️`); }}
                            className="p-2 rounded-xl bg-white/60 border border-rose-100/50 hover:bg-rose-50/60 transition-all text-[10px] text-gray-600 font-medium">
                            Share Link
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* ─── MAIN ACTION BUTTONS ────────────────────────────── */}
                  <motion.div className="grid grid-cols-2 gap-2"
                    initial="hidden"
                    animate={showActions ? "visible" : "hidden"}
                    variants={{
                      visible: { transition: { staggerChildren: 0.08 } },
                      hidden: {},
                    }}>
                    <motion.button onClick={async () => {
                      if (!letter) return;
                      const text = copyLetter(letter, "full");
                      await navigator.clipboard.writeText(text);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }} disabled={!letter || isTyping}
                      variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                      className="py-3 px-4 rounded-2xl text-xs font-medium transition-all border border-rose-200 text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed">
                      {copied ? <><Copy className="w-3.5 h-3.5" /> Copied!</> : <><Copy className="w-3.5 h-3.5" /> Copy Letter</>}
                    </motion.button>
                    <motion.button onClick={() => { if (letter) downloadAsTxt(letter, `love-letter-${formData.partnerName || "my-love"}`); }} disabled={!letter || isTyping}
                      variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                      className="py-3 px-4 rounded-2xl text-xs font-medium transition-all border border-rose-200 text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed">
                      <Download className="w-3.5 h-3.5" /> Download
                    </motion.button>
                    <motion.button onClick={async () => { if (letter) await shareLetterUtil(letter, `A Love Letter for ${formData.partnerName || "You"} ❤️`); }} disabled={!letter || isTyping}
                      variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                      className="py-3 px-4 rounded-2xl text-xs font-medium transition-all border border-rose-200 text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed">
                      <Share2 className="w-3.5 h-3.5" /> Share
                    </motion.button>
                    <motion.button onClick={handleGenerate} disabled={isGenerating}
                      variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                      className="py-3 px-4 rounded-2xl text-xs font-medium transition-all bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-rose-600 hover:to-pink-600 flex items-center justify-center gap-1.5 shadow-md disabled:opacity-50 disabled:cursor-not-allowed">
                      {isGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                      {isGenerating ? "Generating..." : "Generate Again"}
                    </motion.button>
                  </motion.div>

                  {/* ─── SAVE / READING MODE ──────────────────────────────── */}
                  <motion.div className="mt-3 pt-3 border-t border-rose-100"
                    initial="hidden"
                    animate={showActions ? "visible" : "hidden"}
                    variants={{
                      visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
                      hidden: {},
                    }}>
                    <div className="grid grid-cols-2 gap-2">
                      <motion.button onClick={() => {
                        if (!letter) return;
                        const saved = saveToCollection(
                          letter,
                          `Love Letter for ${formData.partnerName || "My Love"}`,
                          formData.recipient || "",
                          formData.occasion || "",
                          formData.tone || "",
                          qualityScores || undefined
                        );
                        setSavedLetters(saved);
                        setIsSaved(true);
                        setShowSuccess(true);
                        setTimeout(() => setShowSuccess(false), 2500);
                      }} disabled={!letter || isTyping}
                        variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                        className="py-3 px-4 rounded-2xl text-xs font-medium transition-all bg-gradient-to-r from-amber-500 to-rose-500 text-white hover:from-amber-600 hover:to-rose-600 flex items-center justify-center gap-1.5 shadow-md disabled:opacity-50 disabled:cursor-not-allowed">
                        <Heart className="w-3.5 h-3.5" /> {isSaved ? "Saved!" : "Save Letter"}
                      </motion.button>
                      <motion.button onClick={() => { setPreviewTab("reading"); setReadingMode(true); }} disabled={!letter || isTyping}
                        variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                        className="py-3 px-4 rounded-2xl text-xs font-medium transition-all border border-amber-300 text-amber-700 hover:bg-amber-50 flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed">
                        <Eye className="w-3.5 h-3.5" /> Reading Mode
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                  {/* Premium Empty Stationery */}
                  <div className={`rounded-2xl border-2 ${formData.recipient && formData.occasion && formData.tone ? stationery.border : "border-amber-200/60"} bg-gradient-to-br from-[#fffdf8] via-[#fffaf0] to-[#fdf6e3] p-8 sm:p-10 shadow-inner mb-4 relative overflow-hidden w-full`}>
                    <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' fill='%23C9A96E' fill-opacity='0.2'/%3E%3C/svg%3E")`,
                      backgroundSize: "120px 120px",
                    }} />
                    <div className="relative z-10 flex flex-col items-center gap-4">
                      {/* Large AI Icon */}
                      <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-rose-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/20">
                        <Sparkles className="w-8 h-8 text-white" />
                      </div>
                      
                      {/* LoveVerse AI Title */}
                      <div className="text-center">
                        <h3 className="text-xl font-bold text-gray-900 font-playfair">LoveVerse AI</h3>
                        <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A96E] font-semibold mt-1">Writing Studio</p>
                      </div>
                      
                      {/* Divider */}
                      <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C9A96E]/40 to-transparent" />
                      
                      {/* Instructions */}
                      <p className="text-gray-400 text-xs max-w-xs leading-relaxed">
                        {formData.recipient && formData.occasion && formData.tone
                          ? "Everything looks great! Press the button below to generate your personalized love letter."
                          : "Complete the steps on the left to begin crafting your letter."}
                      </p>
                      
                      {/* Generate Button (visible when required fields are complete) */}
                      {formData.recipient && formData.occasion && formData.tone && (
                        <motion.button
                          onClick={handleGenerate}
                          disabled={isGenerating}
                          className="mt-2 px-8 py-3 bg-gradient-to-r from-amber-600 to-rose-500 text-white rounded-2xl font-medium hover:from-amber-700 hover:to-rose-600 transition-all duration-300 shadow-lg shadow-rose-500/20 hover:shadow-xl active:scale-[0.98] text-sm inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          aria-label="Generate your love letter">
                          <Sparkles className="w-4 h-4" />
                          Generate Love Letter
                        </motion.button>
                      )}
                    </div>
                    
                    {/* Watermark */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center opacity-[0.02]">
                        <div className="text-6xl font-bold text-[#C9A96E]">LV</div>
                        <div className="text-xs tracking-[0.3em] uppercase font-semibold text-[#C9A96E]">LoveVerse</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SEO CONTENT ─────────────────────────────────────────────────── */}
      <section className="py-16 border-t border-[#EFE7DB]">
        <div className="max-w-6xl mx-auto px-4">
          <article className="prose prose-rose max-w-none">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-playfair mb-8 text-center">Love Letter Generator — Create Beautiful Romantic Letters Instantly</h2>

            {/* How to Write a Love Letter - Editorial Section */}
            <section className="py-16 border-t border-[#EFE7DB]">
              <div className="max-w-6xl mx-auto">
                <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                  Writing Guide
                </span>
                <h2 className="font-playfair text-4xl sm:text-5xl mt-4 mb-8 text-[#1A1A2E]">
                  How To Write A Love Letter
                </h2>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-6">
                  Writing a love letter is one of the most romantic and meaningful ways to express your feelings. In a world of text messages and quick emails, a handwritten (or carefully crafted digital) love letter stands out as a timeless gesture of affection. Whether you're writing to your girlfriend, boyfriend, wife, husband, or someone special, the key is to write from the heart.
                </p>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-6">
                  <strong className="text-[#1A1A2E]">Start with a beautiful salutation.</strong> Begin your letter with a warm and heartfelt greeting. Instead of a simple "Hi," try something more romantic like "My Dearest Love," "To My Beautiful Soulmate," or "My Darling." The opening sets the tone for the entire letter.
                </p>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-6">
                  <strong className="text-[#1A1A2E]">Express your genuine feelings.</strong> Don't be afraid to be vulnerable. Tell them what they mean to you, how they've changed your life, and why you're grateful to have them. Specific, authentic emotions resonate far more than generic phrases.
                </p>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-6">
                  <strong className="text-[#1A1A2E]">Include personal memories.</strong> Reference a special moment you shared together — your first date, a memorable trip, a funny incident, or a quiet evening that meant the world to you. Personal details make your letter unique and deeply meaningful.
                </p>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-6">
                  <strong className="text-[#1A1A2E]">Mention what you love about them.</strong> Is it their smile, their kindness, their sense of humor, the way they make you feel safe? Highlighting specific qualities shows that you truly see and appreciate them.
                </p>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-6">
                  <strong className="text-[#1A1A2E]">Share your hopes for the future.</strong> Talk about the dreams you share — traveling together, building a home, starting a family, or simply growing old together. This creates a sense of shared purpose and commitment.
                </p>
                <p className="text-lg text-[#5F6573] leading-relaxed">
                  <strong className="text-[#1A1A2E]">Close with warmth.</strong> End your letter with a loving signature like "Forever Yours," "With All My Love," or "Always and Forever." Your name, written with care, completes the letter beautifully.
                </p>
              </div>
            </section>

            {/* Love Letter Collections - Editorial List */}
            <section className="py-16 border-t border-[#EFE7DB]">
              <div className="max-w-6xl mx-auto">
                <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                  Collections
                </span>
                <h2 className="font-playfair text-4xl sm:text-5xl mt-4 mb-10 text-[#1A1A2E]">
                  Love Letter Collections
                </h2>
                <div className="space-y-0">
                  <Link href="/love-letters/love-letters-for-girlfriend" className="group flex items-baseline justify-between py-4 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs text-[#C9A96E] font-medium w-8">01</span>
                      <h3 className="text-xl sm:text-2xl font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">Love Letters For Girlfriend</h3>
                    </div>
                    <span className="text-sm text-[#5F6573] group-hover:text-[#C9A96E] transition-colors">145 Letters →</span>
                  </Link>
                  <Link href="/love-letters/love-letters-for-boyfriend" className="group flex items-baseline justify-between py-4 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs text-[#C9A96E] font-medium w-8">02</span>
                      <h3 className="text-xl sm:text-2xl font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">Love Letters For Boyfriend</h3>
                    </div>
                    <span className="text-sm text-[#5F6573] group-hover:text-[#C9A96E] transition-colors">128 Letters →</span>
                  </Link>
                  <Link href="/love-letters/love-letters-for-wife" className="group flex items-baseline justify-between py-4 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs text-[#C9A96E] font-medium w-8">03</span>
                      <h3 className="text-xl sm:text-2xl font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">Love Letters For Wife</h3>
                    </div>
                    <span className="text-sm text-[#5F6573] group-hover:text-[#C9A96E] transition-colors">96 Letters →</span>
                  </Link>
                  <Link href="/love-letters/love-letters-for-husband" className="group flex items-baseline justify-between py-4 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs text-[#C9A96E] font-medium w-8">04</span>
                      <h3 className="text-xl sm:text-2xl font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">Love Letters For Husband</h3>
                    </div>
                    <span className="text-sm text-[#5F6573] group-hover:text-[#C9A96E] transition-colors">82 Letters →</span>
                  </Link>
                  <Link href="/love-letters/romantic-love-letters" className="group flex items-baseline justify-between py-4 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs text-[#C9A96E] font-medium w-8">05</span>
                      <h3 className="text-xl sm:text-2xl font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">Romantic Love Letters</h3>
                    </div>
                    <span className="text-sm text-[#5F6573] group-hover:text-[#C9A96E] transition-colors">156 Letters →</span>
                  </Link>
                  <Link href="/love-letters/long-distance-love-letters" className="group flex items-baseline justify-between py-4 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs text-[#C9A96E] font-medium w-8">06</span>
                      <h3 className="text-xl sm:text-2xl font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">Long Distance Love Letters</h3>
                    </div>
                    <span className="text-sm text-[#5F6573] group-hover:text-[#C9A96E] transition-colors">74 Letters →</span>
                  </Link>
                </div>
              </div>
            </section>

            {/* Love Letter Examples - Editorial Section */}
            <section className="py-16 border-t border-[#EFE7DB]">
              <div className="max-w-6xl mx-auto">
                <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                  Examples
                </span>
                <h2 className="font-playfair text-4xl sm:text-5xl mt-4 mb-8 text-[#1A1A2E]">
                  Love Letter Examples For Every Occasion
                </h2>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-6">
                  Not sure what to write? Browse our collection of love letter examples for every relationship and occasion. From anniversary love letters to apology love letters, from birthday love letters to proposal love letters, we have examples that will inspire you.
                </p>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-6">
                  Our AI-powered love letter generator takes this a step further. Instead of just showing examples, it creates a fully personalized letter based on your unique situation. Tell us who the letter is for, the occasion, and your preferred tone — and we'll craft a beautiful, customized love letter in seconds.
                </p>
                <p className="text-lg text-[#5F6573] leading-relaxed">
                  Whether you need a short and sweet message or a long, detailed declaration of love, our generator adapts to your needs. Add personal memories, mention your favorite things about them, and share your dreams for the future.
                </p>
              </div>
            </section>

            {/* Tips for Romantic Letter Writing - Editorial Section */}
            <section className="py-16 border-t border-[#EFE7DB]">
              <div className="max-w-6xl mx-auto">
                <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                  Guide
                </span>
                <h2 className="font-playfair text-4xl sm:text-5xl mt-4 mb-12 text-[#1A1A2E]">
                  Tips For Romantic Letter Writing
                </h2>
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-xl font-semibold text-[#1A1A2E] mb-6 font-playfair">The Do's</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <span className="text-[#C9A96E] mt-1">✓</span>
                        <span className="text-[#5F6573] leading-relaxed">Write from the heart with genuine emotions</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[#C9A96E] mt-1">✓</span>
                        <span className="text-[#5F6573] leading-relaxed">Include specific memories and details</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[#C9A96E] mt-1">✓</span>
                        <span className="text-[#5F6573] leading-relaxed">Mention what you love and appreciate about them</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[#C9A96E] mt-1">✓</span>
                        <span className="text-[#5F6573] leading-relaxed">Share your hopes and dreams together</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[#C9A96E] mt-1">✓</span>
                        <span className="text-[#5F6573] leading-relaxed">Use a warm, personal tone</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[#C9A96E] mt-1">✓</span>
                        <span className="text-[#5F6573] leading-relaxed">Keep it authentic and true to your voice</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#1A1A2E] mb-6 font-playfair">The Don'ts</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <span className="text-red-400 mt-1">✗</span>
                        <span className="text-[#5F6573] leading-relaxed">Use generic, copied phrases</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-red-400 mt-1">✗</span>
                        <span className="text-[#5F6573] leading-relaxed">Make it all about yourself</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-red-400 mt-1">✗</span>
                        <span className="text-[#5F6573] leading-relaxed">Rush through it — take your time</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-red-400 mt-1">✗</span>
                        <span className="text-[#5F6573] leading-relaxed">Focus only on physical appearance</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-red-400 mt-1">✗</span>
                        <span className="text-[#5F6573] leading-relaxed">Forget to proofread</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-red-400 mt-1">✗</span>
                        <span className="text-[#5F6573] leading-relaxed">Be afraid to show vulnerability</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Love Letter Templates - Editorial List */}
            <section className="py-16 border-t border-[#EFE7DB]">
              <div className="max-w-6xl mx-auto">
                <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                  Templates
                </span>
                <h2 className="font-playfair text-4xl sm:text-5xl mt-4 mb-4 text-[#1A1A2E]">
                  Love Letter Templates
                </h2>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-10">
                  Need a love letter template to get started? Here are some of the most popular templates our users love:
                </p>
                <div className="space-y-0">
                  {[
                    { title: "Romantic Love Letter Template", desc: "Perfect for expressing deep romantic feelings to your partner", href: "/love-letters/romantic-love-letters" },
                    { title: "Long Distance Love Letter Template", desc: "For those who love across the miles and want to bridge the distance", href: "/love-letters/long-distance-love-letters" },
                    { title: "Anniversary Love Letter Template", desc: "Celebrate your journey together with a heartfelt anniversary letter", href: "/love-letters/anniversary-love-letters" },
                    { title: "Apology Love Letter Template", desc: "When words matter most — apologize with sincerity and love", href: "/love-letters/apology-love-letters" },
                    { title: "Birthday Love Letter Template", desc: "Make their birthday unforgettable with a personalized love letter", href: "/love-letters/birthday-love-letters" },
                    { title: "Good Morning Love Letter Template", desc: "Start their day with love and warmth", href: "/love-letters/good-morning-love-letters" },
                  ].map((tmpl, i) => (
                    <Link key={i} href={tmpl.href} className="group flex items-baseline justify-between py-5 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs text-[#C9A96E] font-medium w-8">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <h3 className="text-lg font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">{tmpl.title}</h3>
                          <p className="text-sm text-[#5F6573] mt-1">{tmpl.desc}</p>
                        </div>
                      </div>
                      <span className="text-[#C9A96E] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* Continue Your Love Journey - Editorial Grid */}
            <section className="py-16 border-t border-[#EFE7DB]">
              <div className="max-w-6xl mx-auto">
                <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                  Explore
                </span>
                <h2 className="font-playfair text-4xl sm:text-5xl mt-4 mb-4 text-[#1A1A2E]">
                  Continue Your Love Journey
                </h2>
                <p className="text-lg text-[#5F6573] leading-relaxed mb-10">
                  Explore more ways to express love and create unforgettable moments
                </p>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { href: "/love-stories", label: "Love Stories", desc: "Real stories that will touch your heart" },
                    { href: "/date-ideas", label: "Date Ideas", desc: "Romantic experiences for every budget" },
                    { href: "/proposal-ideas", label: "Proposal Ideas", desc: "The perfect moment, perfectly planned" },
                    { href: "/relationship-advice", label: "Relationship Advice", desc: "Expert tips for stronger relationships" },
                    { href: "/quotes", label: "Romantic Quotes", desc: "Beautiful words for every occasion" },
                    { href: "/love-letters", label: "Love Letters", desc: "Hand-crafted examples for every relationship" },
                  ].map((item, i) => (
                    <Link key={item.href} href={item.href} className="group flex items-baseline gap-4 py-3 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                      <span className="text-xs text-[#C9A96E] font-medium w-8">{String(i + 1).padStart(2, '0')}</span>
                      <div className="flex-1">
                        <h3 className="text-lg font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">{item.label}</h3>
                        <p className="text-sm text-[#5F6573] mt-1">{item.desc}</p>
                      </div>
                      <span className="text-[#C9A96E] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* LoveVerse Editorial Promise - Editorial Section */}
            <section className="py-16 border-t border-[#EFE7DB]">
              <div className="max-w-6xl mx-auto">
                <div className="flex items-start gap-6 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#C9A96E] to-[#A6843C] rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg shrink-0">
                    LV
                  </div>
                  <div>
                    <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                      Our Promise
                    </span>
                    <h2 className="font-playfair text-3xl sm:text-4xl mt-2 mb-3 text-[#1A1A2E]">
                      LoveVerse Editorial Promise
                    </h2>
                    <p className="text-sm text-[#5F6573]">Crafted with care, reviewed with love</p>
                  </div>
                </div>
                <p className="text-lg text-[#5F6573] leading-relaxed">
                  Every template is crafted by relationship writers and reviewed for authenticity, emotional impact, and readability. We understand the nuances of romantic expression — from the butterflies of a new crush to the deep comfort of a decades-long marriage. Every word is chosen to help you say exactly what's in your heart.
                </p>
              </div>
            </section>

            {/* Love Letter Masterclass - Numbered Editorial */}
            <section className="py-16 border-t border-[#EFE7DB]">
              <div className="max-w-6xl mx-auto">
                <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                  Masterclass
                </span>
                <h2 className="font-playfair text-4xl sm:text-5xl mt-4 mb-12 text-[#1A1A2E]">
                  Love Letter Masterclass
                </h2>
                <div className="space-y-12">
                  <div className="grid md:grid-cols-[auto_1fr] gap-6 items-start">
                    <span className="text-5xl font-playfair text-[#C9A96E]">01</span>
                    <div>
                      <h3 className="text-2xl font-playfair text-[#1A1A2E] mb-4">Start With A Personal Greeting</h3>
                      <p className="text-[#5F6573] leading-relaxed mb-4">Begin with a warm, personal salutation. Use their name or a meaningful nickname. Set the tone with your opening words and make them feel special from the first line.</p>
                      <p className="text-[#5F6573] leading-relaxed">Examples: "My Dearest Love," "To My Beautiful Soulmate," "My Darling," — choose words that reflect your unique relationship.</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-[auto_1fr] gap-6 items-start">
                    <span className="text-5xl font-playfair text-[#C9A96E]">02</span>
                    <div>
                      <h3 className="text-2xl font-playfair text-[#1A1A2E] mb-4">Share A Meaningful Memory</h3>
                      <p className="text-[#5F6573] leading-relaxed mb-4">Reference a special moment you shared together — your first date, a memorable trip, a funny incident, or a quiet evening that meant the world to you. Personal details make your letter unique and deeply meaningful.</p>
                      <p className="text-[#5F6573] leading-relaxed">The more specific you are, the more your letter will resonate. Instead of "I had a nice time," write "I still think about that rainy evening when we danced in your kitchen."</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-[auto_1fr] gap-6 items-start">
                    <span className="text-5xl font-playfair text-[#C9A96E]">03</span>
                    <div>
                      <h3 className="text-2xl font-playfair text-[#1A1A2E] mb-4">Express Your Feelings</h3>
                      <p className="text-[#5F6573] leading-relaxed mb-4">Don't be afraid to be vulnerable. Tell them what they mean to you, how they've changed your life, and why you're grateful to have them. Specific, authentic emotions resonate far more than generic phrases.</p>
                      <p className="text-[#5F6573] leading-relaxed">Mention what you love about them — their smile, their kindness, their sense of humor, the way they make you feel safe. Highlighting specific qualities shows that you truly see and appreciate them.</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-[auto_1fr] gap-6 items-start">
                    <span className="text-5xl font-playfair text-[#C9A96E]">04</span>
                    <div>
                      <h3 className="text-2xl font-playfair text-[#1A1A2E] mb-4">Talk About The Future</h3>
                      <p className="text-[#5F6573] leading-relaxed mb-4">Share your hopes and dreams for the future together. Talk about traveling together, building a home, starting a family, or simply growing old together. This creates a sense of shared purpose and commitment.</p>
                      <p className="text-[#5F6573] leading-relaxed">When you write about the future, you're not just expressing love — you're inviting them into your dreams. This is one of the most powerful things you can do in a love letter.</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-[auto_1fr] gap-6 items-start">
                    <span className="text-5xl font-playfair text-[#C9A96E]">05</span>
                    <div>
                      <h3 className="text-2xl font-playfair text-[#1A1A2E] mb-4">End With Intention</h3>
                      <p className="text-[#5F6573] leading-relaxed mb-4">Close with a loving signature like "Forever Yours," "With All My Love," or "Always and Forever." Your name, written with care, completes the letter beautifully.</p>
                      <p className="text-[#5F6573] leading-relaxed">Leave them with a memorable closing thought. Reinforce your feelings in the final words. The ending is what they'll remember most, so make it count.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ - Clean Accordion */}
            <section className="py-16 border-t border-[#EFE7DB]">
              <div className="max-w-6xl mx-auto">
                <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                  Questions
                </span>
                <h2 className="font-playfair text-4xl sm:text-5xl mt-4 mb-12 text-[#1A1A2E]">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-0">
                  {[
                    { q: "How long should a love letter be?", a: "Love letters can be short, medium, long, or very long. Choose the length that matches your feelings. A short letter can be just as powerful as a long one — what matters most is sincerity." },
                    { q: "Can AI write a romantic letter?", a: "Yes! Our AI-powered generator creates personalized love letters based on your inputs. While AI provides the foundation, you can customize and add personal touches to make it truly yours." },
                    { q: "What makes a great love letter?", a: "A great love letter feels personal, sincere, and memorable. It includes specific memories, genuine emotions, and shows that you truly see and appreciate the recipient." },
                    { q: "How do I make my love letter more personal?", a: "Add specific memories, mention inside jokes, reference shared experiences, and include details that only the two of you would understand. The more personal, the more meaningful." },
                    { q: "Should I handwrite or type my love letter?", a: "Both are meaningful! Handwritten letters have a timeless, personal touch. Typed letters allow for perfect formatting and can be just as heartfelt. Choose what feels right for your relationship." },
                    { q: "How often should I write love letters?", a: "There's no rule — write when you feel inspired. Some couples exchange letters on special occasions, others make it a regular practice. The best time to write is when your heart is full." },
                  ].map((faq, i) => (
                    <details key={i} className="group border-b border-[#EFE7DB]">
                      <summary className="text-base sm:text-lg font-medium text-[#1A1A2E] cursor-pointer list-none flex items-center justify-between py-5 hover:text-[#C9A96E] transition-colors">
                        <span>{faq.q}</span>
                        <ChevronDown className="w-5 h-5 text-[#C9A96E] transition-transform group-open:rotate-180 shrink-0 ml-4" />
                      </summary>
                      <p className="text-[#5F6573] leading-relaxed pb-5">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          </article>
        </div>
      </section>

      {/* ─── RELATED CATEGORIES ──────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
              Categories
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-playfair mt-4 mb-3">Browse Love Letters By Category</h2>
            <p className="text-[#5F6573] text-sm">Explore our collection of hand-crafted love letters</p>
          </div>
          <div className="space-y-0">
            {[
              { slug: "love-letters-for-girlfriend", title: "For Girlfriend", count: 145 },
              { slug: "love-letters-for-boyfriend", title: "For Boyfriend", count: 128 },
              { slug: "romantic-love-letters", title: "Romantic Letters", count: 156 },
              { slug: "long-love-letters", title: "Long Love Letters", count: 89 },
              { slug: "good-morning-love-letters", title: "Good Morning", count: 64 },
              { slug: "missing-you-love-letters", title: "Missing You", count: 72 },
            ].map(cat => (
              <Link key={cat.slug} href={`/love-letters/${cat.slug}`}
                className="group flex items-baseline justify-between py-4 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-[#C9A96E] font-medium w-8">{cat.title.split(' ').pop()?.charAt(0) || '0'}</span>
                  <h3 className="text-lg sm:text-xl font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">{cat.title}</h3>
                </div>
                <span className="text-sm text-[#5F6573] group-hover:text-[#C9A96E] transition-colors">{cat.count} Letters →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LOVEVERSE INSPIRATION LIBRARY ──────────────────────────────── */}
      <section className="py-16 border-t border-[#EFE7DB]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
              Resources
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-playfair mt-4 mb-2">LoveVerse Inspiration Library</h2>
            <p className="text-[#5F6573] text-sm">Everything you need to create unforgettable romantic moments</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { href: "/love-letters", label: "Love Letters", desc: "Hand-crafted examples for every relationship" },
              { href: "/date-ideas", label: "Date Ideas", desc: "Romantic experiences for every budget" },
              { href: "/proposal-ideas", label: "Proposal Ideas", desc: "The perfect moment, perfectly planned" },
              { href: "/love-stories", label: "Love Stories", desc: "Real stories that will touch your heart" },
            ].map((item, i) => (
              <Link key={item.href} href={item.href} className="group flex items-baseline gap-4 py-4 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                <span className="text-xs text-[#C9A96E] font-medium w-8">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">{item.label}</h3>
                  <p className="text-sm text-[#5F6573] mt-1">{item.desc}</p>
                </div>
                <span className="text-[#C9A96E] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RELATED TOOLS ─────────────────────────────────────────────── */}
      <section className="py-16 border-t border-[#EFE7DB]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
              Tools
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-playfair mt-4 mb-2">Related Relationship Tools</h2>
            <p className="text-[#5F6573] text-sm">Discover more ways to understand and strengthen your relationship</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { href: "/love-tools/love-percentage-calculator", label: "Love Calculator" },
              { href: "/love-tools/crush-compatibility-test", label: "Compatibility Test" },
              { href: "/love-tools/soulmate-initial-predictor", label: "Soulmate Quiz" },
              { href: "/love-tools/flirting-style-quiz", label: "Flirting Style Quiz" },
              { href: "/love-tools/red-flag-test", label: "Red Flag Test" },
              { href: "/love-tools/green-flag-test", label: "Green Flag Test" },
            ].map((tool, i) => (
              <Link key={tool.href} href={tool.href} className="group flex items-baseline gap-4 py-3 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                <span className="text-xs text-[#C9A96E] font-medium w-8">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-base font-playfair text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors flex-1">{tool.label}</span>
                <span className="text-[#C9A96E] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOTTOM INTERNAL LINK GRID ─────────────────────────────────── */}
      <section className="py-12 border-t border-[#EFE7DB]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
              All Categories
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-playfair mt-4 mb-2">Love Letters For Every Relationship</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: "/love-letters/love-letters-for-girlfriend", label: "Love Letter For Girlfriend" },
              { href: "/love-letters/love-letters-for-boyfriend", label: "Love Letter For Boyfriend" },
              { href: "/love-letters/love-letters-for-wife", label: "Love Letter For Wife" },
              { href: "/love-letters/love-letters-for-husband", label: "Love Letter For Husband" },
              { href: "/love-letters/love-letters-for-crush", label: "Love Letter For Crush" },
              { href: "/love-letters/love-letters-for-soulmate", label: "Love Letter For Soulmate" },
              { href: "/love-letters/long-distance-love-letters", label: "Love Letter For Long Distance Relationship" },
              { href: "/love-letters/romantic-love-letters", label: "Romantic Love Letters" },
            ].map(link => (
              <Link key={link.href} href={link.href}
                className="group flex items-center justify-between p-4 border-b border-[#EFE7DB] hover:border-[#C9A96E] transition-colors">
                <span className="text-sm font-medium text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">{link.label}</span>
                <span className="text-[#C9A96E] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AUTHOR BOX (E-E-A-T) ──────────────────────────────────────── */}
      <section className="py-12 border-t border-[#EFE7DB]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#C9A96E] to-[#A6843C] rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg shrink-0">
              LV
            </div>
            <div>
              <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-xs font-semibold">
                Editorial Team
              </span>
              <h3 className="font-bold text-gray-900 font-playfair text-xl mt-2 mb-2">Reviewed by LoveVerse Editorial Team</h3>
              <p className="text-sm text-[#5F6573] leading-relaxed">
                Our team of relationship writers and romance content specialists craft every love letter template with care. We understand the nuances of romantic expression — from the butterflies of a new crush to the deep comfort of a decades-long marriage. Every word is chosen to help you say exactly what's in your heart.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ───────────────────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-rose-950 to-gray-900" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-rose-400 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-400 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-playfair leading-tight mb-4">
            The Most Beautiful Words<br />
            <span className="bg-gradient-to-r from-rose-300 to-pink-300 bg-clip-text text-transparent">Are The Ones You Write From The Heart</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg mb-8 max-w-6xl mx-auto">Whether you use our generator or write your own, your words have the power to touch a heart.</p>
          <Link href="/love-letters" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-2xl font-medium hover:bg-gray-100 transition-all shadow-xl">
            Browse All Love Letters <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}