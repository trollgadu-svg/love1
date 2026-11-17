import { surprisePrices } from "@/lib/surprise-enquiry";
import type { PackagePlan } from "../types";

// One-time INR prices shared across public surprise packages.
// No fake aggregateRating or offers data is created.

export const packages: PackagePlan[] = [
  {
    name: "Essential",
    price: `₹${surprisePrices.Essential.toLocaleString("en-IN")}`,
    tagline: "For a beautiful simple surprise.",
    highlight: false,
    popular: false,
    features: [
      "Digital anniversary page",
      "Upload 15 photos",
      "Photo gallery",
      "Love letter module",
      "Countdown timer",
      "Mobile responsive design",
      "Private secure link",
      "Hosting duration confirmed with your quote",
    ],
    cta: "Get Started",
  },
  {
    name: "Premium",
    price: `₹${surprisePrices.Premium.toLocaleString("en-IN")}`,
    tagline: "For a complete anniversary story.",
    highlight: true,
    popular: true,
    features: [
      "Everything in Essential",
      "Unlimited photos & videos",
      "Memory timeline",
      "Music feature",
      "Video messages",
      "Premium typography",
      "Custom color theme",
      "Password protection",
      "Guest wishes collection",
      "Priority support",
    ],
    cta: "Most Popular",
  },
  {
    name: "Signature",
    price: `₹${surprisePrices.Signature.toLocaleString("en-IN")}`,
    tagline: "For an unforgettable cinematic experience.",
    highlight: false,
    popular: false,
    features: [
      "Everything in Premium",
      "Cinematic design",
      "Custom domain",
      "Analytics dashboard",
      "Dedicated designer",
      "Animated timeline",
      "Gift reveal animation",
      "Confetti celebration",
      "Updates agreed with your quote",
      "VIP support",
    ],
    cta: "Go Signature",
  },
  {
    name: "Custom",
    price: "Custom",
    tagline: "For completely personalized experiences.",
    highlight: false,
    popular: false,
    features: [
      "Everything in Signature",
      "Personal designer consultation",
      "Custom illustrations",
      "Bespoke animations",
      "Multi-language support",
      "Full creative freedom",
      "White-label option",
      "Dedicated account manager",
    ],
    cta: "Contact Us",
  },
];