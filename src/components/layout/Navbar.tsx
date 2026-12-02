"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Menu,
  X,
  Heart,
  BookHeart,
  Quote,
  CalendarHeart,
  Gift,
  Plane,
  Diamond,
  ChevronRight,
  GraduationCap,
  Infinity,
  Stars,
  MapPin,
  Frown,
  Smile,
  Sun,
  Trees,
  Home,
  Candy,
  Snowflake,
  Umbrella,
  Ship,
  Gem,
  Users,
  Sparkle,
  Star,
  Calculator,
  CircleUser,
  UserPlus,
  Sunrise,
  HeartHandshake,
  Mountain,
  Castle,
  Crown,
  Moon,
  AlertTriangle,
  CheckCircle,
  TriangleAlert,
  Flame,
  Gift as GiftIcon,
  Tent,
  PartyPopper,
  Music,
  MessageSquare,
} from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";

// ── Sub-menu definitions ──────────────────────────────────────────
interface SubItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  isGroupHeader?: boolean;
}

interface NavSection {
  label: string;
  href: string;
  icon: React.ReactNode;
  subs: SubItem[];
}

const NAV_SECTIONS: NavSection[] = [
  
    {
    label: "Home",
    href: "/",
    icon: <Home className="w-[18px] h-[18px]" />,
    subs: [],
  },

  {
    label: "Relationship Hub",
    href: "/relationship-advice",
    icon: <HeartHandshake className="w-[18px] h-[18px]" />,
    subs: [
      { label: "Questions for Couples", href: "/questions-for-couples", icon: <MessageSquare className="w-[15px] h-[15px]" /> },
      { label: "— Communication —", href: "#", icon: <MessageSquare className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "How to Save a Relationship", href: "/relationship-advice/communication/how-to-save-a-relationship", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "How to Stop Fighting", href: "/relationship-advice/communication/how-to-stop-fighting", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
      { label: "How to Be a Better Partner", href: "/relationship-advice/communication/how-to-be-a-better-partner", icon: <Stars className="w-[15px] h-[15px]" /> },
      { label: "Communication Tips", href: "/relationship-advice/communication/relationship-communication-tips", icon: <MessageSquare className="w-[15px] h-[15px]" /> },
      // Breakups & Healing
      { label: "— Breakups & Healing —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "How to Get Over a Breakup", href: "/relationship-advice/breakups/how-to-get-over-a-breakup-complete-guide", icon: <Sunrise className="w-[15px] h-[15px]" /> },
      // Trust & Apology
      { label: "— Trust & Apology —", href: "#", icon: <HeartHandshake className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "How to Build Trust", href: "/relationship-advice/trust/how-to-build-trust", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
      { label: "How to Apologize", href: "/relationship-advice/trust/how-to-apologize", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
      // Love & Attraction
      { label: "— Love & Attraction —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "How to Know If You're in Love", href: "/relationship-advice/love-and-attraction/how-to-know-if-you-are-in-love", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      // Emotional Intimacy
      { label: "— Emotional Intimacy —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "How to Make Someone Feel Loved", href: "/relationship-advice/emotional-intimacy/how-to-make-someone-feel-loved", icon: <Heart className="w-[15px] h-[15px]" /> },
      // Healthy Relationships
      { label: "— Healthy Relationships —", href: "#", icon: <CheckCircle className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Is My Relationship Healthy?", href: "/relationship-advice/healthy-relationships/is-my-relationship-healthy", icon: <CheckCircle className="w-[15px] h-[15px]" /> },
      { label: "Relationship Goals", href: "/relationship-advice/healthy-relationships/relationship-goals", icon: <Stars className="w-[15px] h-[15px]" /> },
      { label: "All Relationship Advice", href: "/relationship-advice", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
    ],
  },
  {
    label: "LoveVerse AI",
    href: "/relationship-advisor",
    icon: <Sparkles className="w-[18px] h-[18px]" />,
    subs: [
      { label: "— AI Tools —", href: "#", icon: <Sparkles className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "AI Love Letter Generator", href: "/love-letter-generator", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      { label: "Relationship Advisor AI", href: "/relationship-advisor", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
    ],
  },
   {
    label: "Love Tools",
    href: "/love-tools",
    icon: <Calculator className="w-[18px] h-[18px]" />,
    subs: [
      // Overview
      { label: "— Overview —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "All Love Tools", href: "/love-tools", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      // Categories
      { label: "— By Category —", href: "#", icon: <Star className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Compatibility Tests", href: "/love-tools/categories/compatibility-tests", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
      { label: "Relationship Health", href: "/love-tools/categories/relationship-health", icon: <CheckCircle className="w-[15px] h-[15px]" /> },
      { label: "Love Quizzes", href: "/love-tools/categories/quizzes", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      { label: "Compatibility Calculators", href: "/love-tools/categories/compatibility-calculators", icon: <Moon className="w-[15px] h-[15px]" /> },
      { label: "Crush Compatibility Test", href: "/love-tools/crush-compatibility-test", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Marriage Compatibility Test", href: "/love-tools/marriage-compatibility-test", icon: <Diamond className="w-[15px] h-[15px]" /> },
      { label: "Love Percentage Calculator", href: "/love-tools/love-percentage-calculator", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "First Kiss Calculator", href: "/love-tools/first-kiss-calculator", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Flirting Style Quiz", href: "/love-tools/flirting-style-quiz", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      { label: "Soulmate Initial Predictor", href: "/love-tools/soulmate-initial-predictor", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      // Attachment Style
      { label: "— Attachment Style —", href: "#", icon: <GraduationCap className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Attachment Style Test", href: "/attachment-style-test", icon: <GraduationCap className="w-[15px] h-[15px]" /> },
      // Would You Rather Games
      { label: "— Would You Rather —", href: "#", icon: <Sparkles className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Would You Rather", href: "/would-you-rather-couples", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      { label: "Romantic Edition", href: "/would-you-rather-couples-romantic", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Funny Edition", href: "/would-you-rather-couples-funny", icon: <Smile className="w-[15px] h-[15px]" /> },
      { label: "Deep Edition", href: "/would-you-rather-couples-deep", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      { label: "Long Distance Edition", href: "/would-you-rather-couples-long-distance", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Married Edition", href: "/would-you-rather-couples-married", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
      { label: "New Couples Edition", href: "/would-you-rather-new-couples", icon: <Stars className="w-[15px] h-[15px]" /> },
      { label: "Spicy Edition", href: "/would-you-rather-couples-spicy", icon: <Flame className="w-[15px] h-[15px]" /> },
    ],
  },
  {
    label: "Stories",
    href: "/love-stories",
    icon: <BookHeart className="w-[18px] h-[18px]" />,
    subs: [
      { label: "— Popular —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Soulmate Stories", href: "/love-stories/soulmate-stories", icon: <Infinity className="w-[15px] h-[15px]" /> },
      { label: "Real Love Stories", href: "/love-stories/real-love-stories", icon: <Smile className="w-[15px] h-[15px]" /> },
      { label: "Romantic Love Stories", href: "/love-stories/romantic-love-stories", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      // Milestones
      { label: "— Milestones —", href: "#", icon: <Diamond className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Proposal Stories", href: "/love-stories/proposal-stories", icon: <Diamond className="w-[15px] h-[15px]" /> },
      { label: "College Love Stories", href: "/love-stories/college-love-stories", icon: <GraduationCap className="w-[15px] h-[15px]" /> },
      { label: "Long Distance Stories", href: "/love-stories/long-distance-love-stories", icon: <MapPin className="w-[15px] h-[15px]" /> },
      // Emotional
      { label: "— Emotional —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Emotional Love Stories", href: "/love-stories/emotional-love-stories", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Heartbreak Stories", href: "/love-stories/heartbreak-stories", icon: <Frown className="w-[15px] h-[15px]" /> },
    ],
  },
  {
    label: "Love Letters",
    href: "/love-letters",
    icon: <BookHeart className="w-[18px] h-[18px]" />,
    subs: [
      { label: "— For Her —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "For Girlfriend", href: "/love-letters/love-letters-for-girlfriend", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "For Wife", href: "/love-letters/love-letters-for-wife", icon: <CircleUser className="w-[15px] h-[15px]" /> },
      { label: "Romantic Letters", href: "/love-letters/romantic-love-letters", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      // For Him
      { label: "— For Him —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "For Boyfriend", href: "/love-letters/love-letters-for-boyfriend", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "For Husband", href: "/love-letters/love-letters-for-husband", icon: <UserPlus className="w-[15px] h-[15px]" /> },
      // By Occasion
      { label: "— By Occasion —", href: "#", icon: <CalendarHeart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Anniversary Letters", href: "/love-letters/anniversary-love-letters", icon: <CalendarHeart className="w-[15px] h-[15px]" /> },
      { label: "Birthday Letters", href: "/love-letters/birthday-love-letters", icon: <PartyPopper className="w-[15px] h-[15px]" /> },
      { label: "Valentine's Letters", href: "/love-letters/valentines-love-letters", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      { label: "Apology Letters", href: "/love-letters/apology-love-letters", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
      { label: "Proposal Letters", href: "/love-letters/proposal-love-letters", icon: <Diamond className="w-[15px] h-[15px]" /> },
      // By Time & Emotion
      { label: "— By Time & Emotion —", href: "#", icon: <Sunrise className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Good Morning Letters", href: "/love-letters/good-morning-love-letters", icon: <Sunrise className="w-[15px] h-[15px]" /> },
      { label: "Good Night Letters", href: "/love-letters/good-night-love-letters", icon: <Moon className="w-[15px] h-[15px]" /> },
      { label: "Missing You Letters", href: "/love-letters/missing-you-love-letters", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Deep Love Letters", href: "/love-letters/deep-love-letters", icon: <Stars className="w-[15px] h-[15px]" /> },
      // By Length
      { label: "— By Length —", href: "#", icon: <Sparkle className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Long Love Letters", href: "/love-letters/long-love-letters", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      { label: "Short Love Letters", href: "/love-letters/short-love-letters", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      // Special
      { label: "— Special —", href: "#", icon: <Star className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Long Distance Letters", href: "/love-letters/long-distance-love-letters", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "First Love Letter", href: "/love-letters/first-love-letter", icon: <Stars className="w-[15px] h-[15px]" /> },
    ],
  },
 
  {
    label: "Date Ideas",
    href: "/date-ideas",
    icon: <CalendarHeart className="w-[18px] h-[18px]" />,
    subs: [
      { label: "— Popular —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Romantic Date Ideas", href: "/date-ideas/romantic-date-ideas", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Cute Date Ideas", href: "/date-ideas/cute-date-ideas", icon: <Candy className="w-[15px] h-[15px]" /> },
      { label: "Cheap Date Ideas", href: "/date-ideas/cheap-date-ideas", icon: <Gem className="w-[15px] h-[15px]" /> },
      { label: "Luxury Date Ideas", href: "/date-ideas/luxury-date-ideas", icon: <Crown className="w-[15px] h-[15px]" /> },
      { label: "Anniversary Date Ideas", href: "/date-ideas/anniversary-date-ideas", icon: <CalendarHeart className="w-[15px] h-[15px]" /> },
      { label: "First Date Ideas", href: "/date-ideas/first-date-ideas", icon: <Stars className="w-[15px] h-[15px]" /> },
      { label: "Birthday Date Ideas", href: "/date-ideas/birthday-date-ideas", icon: <PartyPopper className="w-[15px] h-[15px]" /> },
      // By Setting
      { label: "— By Setting —", href: "#", icon: <Trees className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Outdoor Date Ideas", href: "/date-ideas/outdoor-date-ideas", icon: <Trees className="w-[15px] h-[15px]" /> },
      { label: "Indoor Date Ideas", href: "/date-ideas/indoor-date-ideas", icon: <Home className="w-[15px] h-[15px]" /> },
      { label: "At-Home Date Ideas", href: "/date-ideas/at-home-date-ideas", icon: <Home className="w-[15px] h-[15px]" /> },
      { label: "Beach Date Ideas", href: "/date-ideas/beach-date-ideas", icon: <Umbrella className="w-[15px] h-[15px]" /> },
      { label: "Rainy Day Date Ideas", href: "/date-ideas/rainy-day-date-ideas", icon: <Umbrella className="w-[15px] h-[15px]" /> },
      { label: "Summer Date Ideas", href: "/date-ideas/summer-date-ideas", icon: <Sun className="w-[15px] h-[15px]" /> },
      { label: "Winter Date Ideas", href: "/date-ideas/winter-date-ideas", icon: <Snowflake className="w-[15px] h-[15px]" /> },
      // By Occasion
      { label: "— By Occasion —", href: "#", icon: <CalendarHeart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Valentine's Day Date Ideas", href: "/date-ideas/valentine-date-ideas", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Christmas Date Ideas", href: "/date-ideas/christmas-date-ideas", icon: <Stars className="w-[15px] h-[15px]" /> },
      { label: "Date Night Ideas", href: "/date-ideas/date-night-ideas", icon: <Moon className="w-[15px] h-[15px]" /> },
      { label: "Double Date Ideas", href: "/date-ideas/double-date-ideas", icon: <Users className="w-[15px] h-[15px]" /> },
      { label: "Proposal Date Ideas", href: "/date-ideas/proposal-date-ideas", icon: <Diamond className="w-[15px] h-[15px]" /> },
      // By Type
      { label: "— By Type —", href: "#", icon: <Plane className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Long Distance Date Ideas", href: "/date-ideas/long-distance-date-ideas", icon: <MapPin className="w-[15px] h-[15px]" /> },
            // City Guides
      { label: "— City Guides —", href: "#", icon: <MapPin className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Mumbai", href: "/date-ideas/mumbai", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Delhi", href: "/date-ideas/delhi", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Bangalore", href: "/date-ideas/bangalore", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Goa", href: "/date-ideas/goa", icon: <Umbrella className="w-[15px] h-[15px]" /> },
      { label: "Hyderabad", href: "/date-ideas/hyderabad", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Paris", href: "/date-ideas/paris", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Bali", href: "/date-ideas/bali", icon: <Umbrella className="w-[15px] h-[15px]" /> },
      { label: "Santorini", href: "/date-ideas/santorini", icon: <Sun className="w-[15px] h-[15px]" /> },
    ],
  },
  {
    label: "Gifts",
    href: "/gifts",
    icon: <Gift className="w-[18px] h-[18px]" />,
    subs: [
      { label: "— For Him & Her —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Gifts for Girlfriend", href: "/gifts/gifts-for-girlfriend", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Gifts for Boyfriend", href: "/gifts/gifts-for-boyfriend", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Gifts for Wife", href: "/gifts/gifts-for-wife", icon: <CircleUser className="w-[15px] h-[15px]" /> },
      { label: "Gifts for Husband", href: "/gifts/gifts-for-husband", icon: <UserPlus className="w-[15px] h-[15px]" /> },
      // Occasions
      { label: "— Occasions —", href: "#", icon: <CalendarHeart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Anniversary Gifts", href: "/gifts/anniversary-gifts", icon: <CalendarHeart className="w-[15px] h-[15px]" /> },
      { label: "Valentine's Day Gifts", href: "/gifts/valentines-day-gifts", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      { label: "Wedding Gifts", href: "/gifts/wedding-gifts", icon: <Castle className="w-[15px] h-[15px]" /> },
      { label: "Birthday Gifts", href: "/gifts/birthday-gifts", icon: <PartyPopper className="w-[15px] h-[15px]" /> },
      { label: "Christmas Gifts", href: "/gifts/christmas-gifts", icon: <Stars className="w-[15px] h-[15px]" /> },
      // Romantic
      { label: "— Romantic —", href: "#", icon: <Sparkle className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Proposal Gifts", href: "/gifts/proposal-gifts", icon: <Diamond className="w-[15px] h-[15px]" /> },
      { label: "Romantic Surprises", href: "/gifts/romantic-surprise-box-ideas", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      { label: "Soulmate Gifts", href: "/gifts/soulmate-gifts", icon: <Infinity className="w-[15px] h-[15px]" /> },
      { label: "Personalized Gifts", href: "/gifts/personalized-romantic-gifts", icon: <Gem className="w-[15px] h-[15px]" /> },
      { label: "Long Distance Gifts", href: "/gifts/long-distance-gifts", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Apology Gifts", href: "/gifts/apology-gifts", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
      { label: "Experience Gifts", href: "/gifts/experience-gifts", icon: <Music className="w-[15px] h-[15px]" /> },
      { label: "Gift Finder", href: "/gift-finder", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      // By Budget
      { label: "— By Budget —", href: "#", icon: <Gem className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Under ₹500", href: "/gifts/under-500", icon: <Gem className="w-[15px] h-[15px]" /> },
      { label: "Under ₹1,000", href: "/gifts/under-1000", icon: <Gem className="w-[15px] h-[15px]" /> },
      { label: "Under ₹2,000", href: "/gifts/under-2000", icon: <Gem className="w-[15px] h-[15px]" /> },
      { label: "Under ₹5,000", href: "/gifts/under-5000", icon: <Gem className="w-[15px] h-[15px]" /> },
      { label: "Under ₹10,000", href: "/gifts/under-10000", icon: <Gem className="w-[15px] h-[15px]" /> },
      { label: "Luxury Gifts", href: "/gifts/luxury-romantic-gifts", icon: <Crown className="w-[15px] h-[15px]" /> },
    ],
  },
  {
    label: "Travel",
    href: "/travel",
    icon: <Plane className="w-[18px] h-[18px]" />,
    subs: [
      { label: "— Romantic —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Romantic Destinations", href: "/travel/romantic-destinations", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Best Romantic Destinations", href: "/travel/best-romantic-destinations", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      // Honeymoon
      { label: "— Honeymoon —", href: "#", icon: <Ship className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Honeymoon Destinations", href: "/travel/honeymoon-destinations", icon: <Ship className="w-[15px] h-[15px]" /> },
      { label: "Best Honeymoon Destinations", href: "/travel/best-honeymoon-destinations", icon: <Stars className="w-[15px] h-[15px]" /> },
      // Proposals
      { label: "— Proposal —", href: "#", icon: <Diamond className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Proposal Destinations", href: "/travel/proposal-destinations", icon: <Diamond className="w-[15px] h-[15px]" /> },
      { label: "Best Proposal Destinations", href: "/travel/best-proposal-destinations", icon: <Stars className="w-[15px] h-[15px]" /> },
    ],
  },
  {
    label: "Proposal Ideas",
    href: "/proposal-ideas",
    icon: <Diamond className="w-[18px] h-[18px]" />,
    subs: [
      { label: "— By Style —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Romantic Proposals", href: "/proposal-ideas/romantic-proposals", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Adventure Proposals", href: "/proposal-ideas/adventure-proposals", icon: <Mountain className="w-[15px] h-[15px]" /> },
      { label: "Surprise Proposals", href: "/proposal-ideas/surprise-proposals", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      // By Location
      { label: "— By Location —", href: "#", icon: <MapPin className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Beach Proposals", href: "/proposal-ideas/beach-proposals", icon: <Umbrella className="w-[15px] h-[15px]" /> },
      { label: "Destination Proposals", href: "/proposal-ideas/destination-proposals", icon: <Plane className="w-[15px] h-[15px]" /> },
      // Proposal Speeches
      { label: "— Proposal Speeches —", href: "#", icon: <MessageSquare className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "All Proposal Speeches", href: "/proposal-speeches", icon: <MessageSquare className="w-[15px] h-[15px]" /> },
      { label: "Romantic Speeches", href: "/proposal-speeches/romantic-proposal-speeches", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Emotional Speeches", href: "/proposal-speeches/emotional-proposal-speeches", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Sweet Speeches", href: "/proposal-speeches/sweet-proposal-speeches", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      { label: "Luxury Speeches", href: "/proposal-speeches/luxury-proposal-speeches", icon: <Crown className="w-[15px] h-[15px]" /> },
      { label: "Short Speeches", href: "/proposal-speeches/short-proposal-speeches", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      { label: "Funny Speeches", href: "/proposal-speeches/funny-proposal-speeches", icon: <Smile className="w-[15px] h-[15px]" /> },
      { label: "Speech for Girlfriend", href: "/proposal-speeches/proposal-speech-for-girlfriend", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Speech for Boyfriend", href: "/proposal-speeches/proposal-speech-for-boyfriend", icon: <Heart className="w-[15px] h-[15px]" /> },
    ],
  },
 
  // {
  //   label: "Couple Adventures",
  //   href: "/couple-adventures",
  //   icon: <Tent className="w-[18px] h-[18px]" />,
  //   subs: [
  //     { label: "— Adventures —", href: "#", icon: <Tent className="w-[15px] h-[15px]" />, isGroupHeader: true },
  //     { label: "Home", href: "/couple-adventures", icon: <Home className="w-[15px] h-[15px]" /> },
  //     { label: "Daily Love Challenge", href: "/couple-adventures/daily-challenge", icon: <Sparkle className="w-[15px] h-[15px]" /> },
  //     { label: "Date Roulette", href: "/couple-adventures/date-roulette", icon: <Sparkles className="w-[15px] h-[15px]" /> },
  //     { label: "Secret Mission", href: "/couple-adventures/secret-mission", icon: <Sparkle className="w-[15px] h-[15px]" /> },
  //     { label: "Midnight Questions", href: "/couple-adventures/midnight-questions", icon: <Moon className="w-[15px] h-[15px]" /> },
  //     { label: "Lucky Wheel", href: "/couple-adventures/lucky-wheel", icon: <Star className="w-[15px] h-[15px]" /> },
  //     { label: "Memory Quest", href: "/couple-adventures/memory-quest", icon: <Stars className="w-[15px] h-[15px]" /> },
  //     { label: "Future Together", href: "/couple-adventures/future-together", icon: <Infinity className="w-[15px] h-[15px]" /> },
  //     { label: "Couple Dice", href: "/couple-adventures/couple-dice", icon: <Crown className="w-[15px] h-[15px]" /> },
  //   ],
  // },
   {
    label: "Messages",
    href: "/messages",
    icon: <Heart className="w-[18px] h-[18px]" />,
    subs: [
      { label: "— Morning & Night —", href: "#", icon: <Sunrise className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Good Morning Messages", href: "/messages/good-morning-messages", icon: <Sunrise className="w-[15px] h-[15px]" /> },
      { label: "Good Night Messages", href: "/messages/good-night-messages", icon: <Moon className="w-[15px] h-[15px]" /> },
      { label: "Morning Texts for Her", href: "/messages/morning-texts-for-her", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Morning Texts for Him", href: "/messages/morning-texts-for-him", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Night Texts for Her", href: "/messages/night-texts-for-her", icon: <Moon className="w-[15px] h-[15px]" /> },
      { label: "Night Texts for Him", href: "/messages/night-texts-for-him", icon: <Moon className="w-[15px] h-[15px]" /> },
      // Love & Romance
      { label: "— Love & Romance —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Love Messages", href: "/messages/love-messages", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Romantic Messages", href: "/messages/romantic-messages", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      { label: "I Love You Messages", href: "/messages/i-love-you-messages", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      { label: "Cute Text Messages", href: "/messages/cute-text-messages", icon: <Candy className="w-[15px] h-[15px]" /> },
      { label: "Flirty Text Messages", href: "/messages/flirty-text-messages", icon: <Smile className="w-[15px] h-[15px]" /> },
      // Occasions
      { label: "— Occasions —", href: "#", icon: <CalendarHeart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Anniversary Messages", href: "/messages/anniversary-messages", icon: <CalendarHeart className="w-[15px] h-[15px]" /> },
      { label: "Birthday Messages", href: "/messages/birthday-messages-for-girlfriend", icon: <PartyPopper className="w-[15px] h-[15px]" /> },
      { label: "Proposal Messages", href: "/messages/proposal-messages", icon: <Diamond className="w-[15px] h-[15px]" /> },
      { label: "Valentine Messages", href: "/messages/valentine-messages", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Christmas Love Messages", href: "/messages/christmas-love-messages", icon: <Stars className="w-[15px] h-[15px]" /> },
      { label: "New Year Messages", href: "/messages/new-year-love-messages", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      // Emotional
      { label: "— Emotional —", href: "#", icon: <Moon className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Emotional Love Messages", href: "/messages/emotional-love-messages", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Deep Love Messages", href: "/messages/deep-love-messages", icon: <Stars className="w-[15px] h-[15px]" /> },
      { label: "Soulmate Messages", href: "/messages/soulmate-messages", icon: <Infinity className="w-[15px] h-[15px]" /> },
      { label: "Miss You Messages", href: "/messages/miss-you-messages", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Sorry & Apology", href: "/messages/sorry-messages", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
      { label: "Long Distance", href: "/messages/long-distance-messages", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Breakup Messages", href: "/messages/breakup-messages", icon: <Frown className="w-[15px] h-[15px]" /> },
      // Paragraphs
      { label: "— Paragraphs —", href: "#", icon: <BookHeart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Paragraphs for Boyfriend", href: "/messages/paragraphs-for-boyfriend", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Paragraphs for Girlfriend", href: "/messages/paragraphs-for-girlfriend", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Paragraphs for Husband", href: "/messages/paragraphs-for-husband", icon: <Users className="w-[15px] h-[15px]" /> },
      { label: "Paragraphs for Wife", href: "/messages/paragraphs-for-wife", icon: <CircleUser className="w-[15px] h-[15px]" /> },
    ],
  },
  {
    label: "Quotes",
    href: "/quotes",
    icon: <Quote className="w-[18px] h-[18px]" />,
    subs: [
      { label: "— Most Loved —", href: "#", icon: <Heart className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Anniversary Quotes", href: "/quotes/anniversary-quotes", icon: <CalendarHeart className="w-[15px] h-[15px]" /> },
      { label: "Cute Love Quotes", href: "/quotes/cute-love-quotes", icon: <Candy className="w-[15px] h-[15px]" /> },
      { label: "Romantic Love Quotes", href: "/quotes/romantic-love-quotes", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      { label: "Heart Touching Quotes", href: "/quotes/heart-touching-love-quotes", icon: <HeartHandshake className="w-[15px] h-[15px]" /> },
      // Relationships
      { label: "— Relationships —", href: "#", icon: <Users className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Relationship Quotes", href: "/quotes/relationship-quotes", icon: <Users className="w-[15px] h-[15px]" /> },
      { label: "Quotes for Husband", href: "/quotes/quotes-for-husband", icon: <UserPlus className="w-[15px] h-[15px]" /> },
      { label: "Quotes for Wife", href: "/quotes/quotes-for-wife", icon: <CircleUser className="w-[15px] h-[15px]" /> },
      { label: "Marriage Quotes", href: "/quotes/marriage-quotes", icon: <Heart className="w-[15px] h-[15px]" /> },
      // Feelings
      { label: "— Feelings —", href: "#", icon: <Sunrise className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Good Morning Quotes", href: "/quotes/good-morning-love-quotes", icon: <Sunrise className="w-[15px] h-[15px]" /> },
      { label: "Love Proposal Quotes", href: "/quotes/love-proposal-quotes", icon: <Gem className="w-[15px] h-[15px]" /> },
      { label: "I Love You Quotes", href: "/quotes/i-love-you-quotes", icon: <Sparkles className="w-[15px] h-[15px]" /> },
      { label: "Missing You Quotes", href: "/quotes/missing-you-quotes", icon: <MapPin className="w-[15px] h-[15px]" /> },
      // Deep & Emotional
      { label: "— Deep & Emotional —", href: "#", icon: <Moon className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Deep Love Quotes", href: "/quotes/deep-love-quotes", icon: <Stars className="w-[15px] h-[15px]" /> },
      { label: "Sad Love Quotes", href: "/quotes/sad-love-quotes", icon: <Frown className="w-[15px] h-[15px]" /> },
      { label: "Long Distance Quotes", href: "/quotes/long-distance-love-quotes", icon: <MapPin className="w-[15px] h-[15px]" /> },
      { label: "Soulmate Quotes", href: "/quotes/soulmate-quotes", icon: <Infinity className="w-[15px] h-[15px]" /> },
      { label: "Short Love Quotes", href: "/quotes/short-love-quotes", icon: <Sparkle className="w-[15px] h-[15px]" /> },
      // Social & Fun
      { label: "— Social & Fun —", href: "#", icon: <PartyPopper className="w-[15px] h-[15px]" />, isGroupHeader: true },
      { label: "Instagram Captions", href: "/quotes/instagram-captions", icon: <Stars className="w-[15px] h-[15px]" /> },
      { label: "Instagram Anniversary Captions", href: "/quotes/instagram-anniversary-captions", icon: <CalendarHeart className="w-[15px] h-[15px]" /> },
      { label: "Short Anniversary Captions", href: "/quotes/short-anniversary-captions", icon: <Heart className="w-[15px] h-[15px]" /> },
      { label: "Friendship Love Quotes", href: "/quotes/friendship-love-quotes", icon: <Users className="w-[15px] h-[15px]" /> },
      { label: "Funny Anniversary Quotes", href: "/quotes/funny-anniversary-quotes", icon: <Smile className="w-[15px] h-[15px]" /> },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = menuPanelRef.current;
    const trigger = menuTriggerRef.current;
    if (!panel) return;
    const focusable = () => Array.from(panel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((element) => !element.closest("[inert]") && element.getClientRects().length > 0);
    (focusable()[0] ?? panel).focus({ preventScroll: true });
    const containFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const elements = focusable();
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!first || !last) {
        event.preventDefault();
        panel.focus({ preventScroll: true });
      } else if (!panel.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", containFocus);
    return () => {
      document.removeEventListener("keydown", containFocus);
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [open]);

  const toggleSection = (label: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  };

  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  };

  if (pathname.startsWith("/create-surprise-page/examples/")) return null;

  return (
    <>
      <header className="relative z-50 w-full px-3 sm:px-5 lg:px-8 pt-3 sm:pt-5">
        <div className="w-full h-[68px] sm:h-[86px] lg:h-[72px] bg-white/90 backdrop-blur-3xl border-[#ff2f7b]/15 rounded-[26px] lg:rounded-[36px] px-3 sm:px-6 lg:px-6 xl:px-9 flex items-center justify-between shadow-[0_20px_60px_rgba(15,23,42,0.08)] supports-[backdrop-filter]:bg-white/85">
          {/* LEFT SIDE */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-3 min-w-0"
            >
              <SmartImage
                src="/logo.png"
                alt="LoveVerse"
                width={70}
                height={70}
                priority
                className="w-[52px] h-[52px] sm:w-[72px] sm:h-[72px] lg:w-[86px] lg:h-[86px] object-contain shrink-0"
              />
              <div className="leading-none min-w-0 flex flex-col">
                <span className="text-[16px] sm:text-[27px] lg:text-[34px] font-black tracking-[-0.06em] text-[#09122C] truncate leading-none">
                  LoveVerse
                </span>
                <p className="flex items-center gap-1 text-[#ff2f7b] font-semibold text-[6px] xs:text-[7px] sm:text-[11px] lg:text-[12px] mt-[3px] whitespace-nowrap leading-none">
                  <span className="truncate">Curated Love Experiences</span>
                </p>
              </div>
            </Link>
          </div>

          <div className="ml-0 z-[10002]">
            <button
              type="button"
              ref={menuTriggerRef}
              aria-expanded={open}
              aria-controls="site-navigation-panel"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((prev) => !prev)}
              className="relative z-[10001] w-12 h-12 rounded-full border border-[#ff2f7b]/20 bg-white/5 flex items-center justify-center hover:bg-[#ff2f7b]/10 transition-colors duration-200"
            >
              {open ? (
                <X className="w-5 h-5 text-[#ff2f7b] transition-transform duration-200" />
              ) : (
                <Menu className="w-5 h-5 text-[#09122C] transition-transform duration-200" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE SIDEBAR ──────────────────────────────────────────── */}
      <div
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-0 z-[9999] transition-all duration-500 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* BACKDROP */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-500 z-0 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* SIDEBAR */}
        <div
          id="site-navigation-panel"
          ref={menuPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          tabIndex={-1}
          className={`fixed top-0 left-0 z-[10000] h-screen w-[84%] max-w-[340px] md:w-[340px] bg-gradient-to-b from-white via-[#faf7f2] to-[#f7f4ef] backdrop-blur-2xl border-r border-[#ff2f7b]/15 shadow-[0_25px_70px_rgba(0,0,0,0.16)] flex flex-col transform transition-all duration-500 ease-[cubic-bezier(0.32,0.94,0.6,1)] ${
            open
              ? "translate-x-0 opacity-100"
              : "-translate-x-full opacity-0"
          }`}
        >
          <div className="flex flex-col h-full overflow-y-auto px-5 pt-5 pb-8 scrollbar-thin">
            {/* ── TOP HEADER ── */}
            <div className="flex items-center justify-between mb-6 px-1 pt-1">
              <div className="flex items-center gap-3">
                <SmartImage
                  src="/logo.png"
                  alt="LoveVerse"
                  width={70}
                  height={70}
                  className="w-[40px] h-[40px] sm:w-[56px] sm:h-[56px] lg:w-[66px] lg:h-[66px] object-contain shrink-0"
                />
                <div>
                  <span className="block text-[22px] font-black text-[#09122C] leading-none tracking-tight">
                    LoveVerse
                  </span>
                  <p className="text-[#ff2f7b] text-[10px] font-semibold mt-1.5 flex items-center gap-1">
                    Curated Love
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="w-11 h-11 rounded-full border border-[#ff2f7b]/20 flex items-center justify-center hover:bg-[#ff2f7b]/10 transition-colors"
              >
                <X size={18} className="text-[#ff2f7b]" />
              </button>
            </div>

            {/* ── NAVIGATION WITH SUB-MENUS ── */}
            <div className="flex flex-col gap-1 mt-2">
              {NAV_SECTIONS.map((section) => {
                const isExpanded = expandedSections.has(section.label);
                const hasSubs = section.subs.length > 0;

                return (
                  <div key={section.label} className="group">
                    {/* Main nav item */}
                    <div className="flex items-center">
                      <Link
                        href={section.href}
                        onClick={() => {
                          if (!hasSubs) setOpen(false);
                        }}
                        className="flex-1 flex items-center gap-3.5 px-3 py-3.5 rounded-xl text-[15px] font-semibold text-[#09122C]/80 hover:text-[#09122C] hover:bg-[#ff2f7b]/8 transition-all duration-200"
                      >
                        <span className="flex items-center justify-center w-[20px] text-[#ff2f7b]">
                          {section.icon}
                        </span>
                        <span>{section.label}</span>
                      </Link>

                      {/* Expand / collapse toggle for sections with subs */}
                      {hasSubs && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSection(section.label);
                          }}
                          className="flex items-center justify-center w-10 h-10 mr-1 rounded-xl text-[#ff2f7b]/60 hover:text-[#ff2f7b] hover:bg-[#ff2f7b]/8 transition-all duration-200"
                          aria-expanded={isExpanded}
                          aria-label={isExpanded ? `Collapse ${section.label}` : `Expand ${section.label}`}
                        >
                          <ChevronRight
                            className={`w-[18px] h-[18px] transition-transform duration-300 ${
                              isExpanded ? "rotate-90" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {/* Sub-menu */}
                    {hasSubs && (
                      <div
                        inert={!isExpanded}
                        aria-hidden={!isExpanded}
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          isExpanded ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="ml-9 pl-2 border-l-2 border-[#ff2f7b]/20 mt-1 mb-1.5 space-y-0.5">
                          {(() => {
                            const items: React.ReactNode[] = [];
                            let currentGroup = "";
                            let groupItems: { sub: SubItem; index: number }[] = [];
                            
                            const pushGroup = () => {
                              if (currentGroup && groupItems.length > 0) {
                                const groupName = currentGroup;
                                const isGroupOpen = expandedGroups.has(groupName);
                                items.push(
                                  <div key={`group-${groupName}`}>
                                    <button
                                      aria-expanded={isGroupOpen}
                                      onClick={() => toggleGroup(groupName)}
                                      className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold text-[#ff2f7b]/60 uppercase tracking-[0.08em] hover:text-[#ff2f7b] transition-colors"
                                    >
                                      <ChevronRight
                                        className={`w-3 h-3 transition-transform duration-200 ${isGroupOpen ? "rotate-90" : ""}`}
                                      />
                                      <span>{groupName}</span>
                                    </button>
                                    <div inert={!isGroupOpen} aria-hidden={!isGroupOpen} className={`overflow-hidden transition-all duration-200 ${isGroupOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
                                      <div className="space-y-0.5 pl-1">
                                        {groupItems.map(({ sub, index }) => (
                                          <Link
                                            key={sub.href + index}
                                            href={sub.href}
                                            onClick={() => setOpen(false)}
                                            className="flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium text-[#09122C]/60 hover:text-[#09122C] hover:bg-[#ff2f7b]/8 transition-all duration-200"
                                          >
                                            <span className="flex items-center justify-center w-[16px] text-[#ff2f7b]/70 shrink-0">
                                              {sub.icon}
                                            </span>
                                            <span>{sub.label}</span>
                                          </Link>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                );
                              }
                              groupItems = [];
                            };

                            section.subs.forEach((sub, idx) => {
                              if (sub.isGroupHeader) {
                                pushGroup();
                                currentGroup = sub.label.replace(/— /g, "").replace(/ —/g, "");
                              } else {
                                groupItems.push({ sub, index: idx });
                              }
                            });
                            pushGroup();
                            
                            return items;
                          })()}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ── DIVIDER ── */}
            <div className="mt-6 mb-4 border-t border-[#ff2f7b]/15" />

            {/* ── FOOTER ── */}
            <div className="mt-auto pt-6 mt-8 border-t border-[#ff2f7b]/10">
              <div className="px-1">
                <p className="text-[10px] text-[#9CA3AF] font-medium">
                  © LoveVerse — Curated with <Heart className="inline w-[10px] h-[10px] text-rose-400" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
