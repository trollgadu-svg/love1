import { surprisePrices } from "@/lib/surprise-enquiry";
import type { PackageTier } from "../types";

// Pricing is sourced from the existing LoveVerse configuration
// (src/modules/anniversary/data/pricing.ts and src/modules/proposal/constants.ts).
// Prices reflect the current one-time pricing shown across the surprise pages.
export const packages: PackageTier[] = [
  {
    name: "Essential",
    price: `₹${surprisePrices.Essential.toLocaleString("en-IN")}`,
    period: "one-time",
    description: "A beautiful, private surprise page with the essentials done properly.",
    features: [
      "Private surprise page",
      "Personalized link",
      "Up to 20 photos",
      "Love letter with reveal",
      "Countdown timer",
      "Mobile-optimized",
    ],
    highlighted: false,
    cta: "Start with Essential",
    icon: "gift",
  },
  {
    name: "Premium",
    price: `₹${surprisePrices.Premium.toLocaleString("en-IN")}`,
    period: "one-time",
    description: "The full experience. Music, a timeline, and pacing that makes it feel inevitable.",
    features: [
      "Everything in Essential",
      "Your song, beautifully placed",
      "Memory timeline",
      "Unlimited photos",
      "Premium themes",
      "Secret link sharing",
    ],
    highlighted: true,
    cta: "Choose Premium",
    icon: "sparkles",
  },
  {
    name: "Signature",
    price: `₹${surprisePrices.Signature.toLocaleString("en-IN")}`,
    period: "one-time",
    description: "Designed like a film. Video, custom styling, and the cinematic reveal.",
    features: [
      "Everything in Premium",
      "Video message",
      "Custom color theme",
      "Cinematic reveal sequence",
      "Password protection",
      "Priority support",
    ],
    highlighted: false,
    cta: "Choose Signature",
    icon: "crown",
  },
  {
    name: "Custom",
    price: "On request",
    period: "bespoke",
    description: "A personal designer builds one moment, entirely around you both.",
    features: [
      "Everything in Signature",
      "Dedicated designer",
      "Fully custom build",
      "Anything else you imagine",
      "White-glove delivery",
    ],
    highlighted: false,
    cta: "Talk to us",
    icon: "compass",
  },
];