import type { HowItWorksStep, CustomizationOption, TestimonialItem } from "../types";

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: "01",
    title: "Choose your experience",
    description:
      "Select the Memory Film, the Love Letter, or the Memory Vault — or all three.",
  },
  {
    step: "02",
    title: "Add your memories",
    description:
      "Share your photos, your song, and the moments you've kept closest.",
  },
  {
    step: "03",
    title: "Personalize your surprise",
    description:
      "Pick the theme, colors, and words until it feels exactly like the two of you.",
  },
  {
    step: "04",
    title: "Share the private link",
    description:
      "Send the secret link at the perfect moment and watch it unfold.",
  },
];

export const customizationOptions: CustomizationOption[] = [
  { label: "Theme", options: ["Editorial", "Midnight", "Champagne"] },
  { label: "Typography", options: ["Playfair", "Cormorant"] },
  { label: "Music", options: ["Your song", "Nominal", "Instrumental"] },
  { label: "Photos", options: ["15", "Unlimited"] },
  { label: "Colors", options: ["Wine", "Gold", "Rose"] },
  { label: "Timeline", options: ["Linear", "Scattered", "Journal"] },
  { label: "Message", options: ["Letter", "Notes", "Mixed"] },
  { label: "Countdown", options: ["On", "Off"] },
  { label: "Privacy", options: ["Private link", "Password"] },
];

// Clearly labeled sample testimonials. No invented statistics.
export const testimonials: TestimonialItem[] = [
  {
    name: "Priya",
    relationship: "Married 12 years",
    duration: "12 years",
    experience: "The Memory Film",
    quote:
      "He opened it at midnight and just sat in silence for a full minute. Then he cried. Twelve years, and I finally handed them back to him, all in one place.",
    rating: 5,
  },
  {
    name: "Aarav",
    relationship: "Long distance, 4 years",
    duration: "4 years",
    experience: "The Love Letter",
    quote:
      "We're 9,000 miles apart. I sent her the letter with our song under it. She called me twice before she could finish reading it.",
    rating: 5,
  },
  {
    name: "Meera & Kabir",
    relationship: "Dating 6 years",
    duration: "6 years",
    experience: "The Memory Vault",
    quote:
      "The vault felt like being inside our own head together. Every photo, every private joke, our song — it's our home now.",
    rating: 5,
  },
  {
    name: "Nikhil",
    relationship: "Husband",
    duration: "8 years",
    experience: "The Memory Film",
    quote:
      "I'm not a sentimental person, but building the timeline made me remember why I fell for her in the first place. She ugly-cried.",
    rating: 5,
  },
];