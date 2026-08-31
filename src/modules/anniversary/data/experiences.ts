import type { ExperienceCard } from "../types";

export const experiences: ExperienceCard[] = [
  {
    id: "memory-film",
    title: "The Memory Film",
    subtitle: "A cinematic timeline",
    description:
      "Your relationship told as a film — the first hello, your first trip, every milestone — moving forward like a story you never want to end.",
    gradient: "from-[#9f6f4f] via-[#c9a84c] to-[#e9d9b4]",
    accentColor: "#a5792f",
    icon: "film",
    previewLabel: "Play Experience",
    ctaLabel: "Create This Experience",
  },
  {
    id: "love-letter",
    title: "The Love Letter",
    subtitle: "An elegant digital letter",
    description:
      "A sealed luxury envelope that unfolds into the words you've never quite said — revealed line by line, with your song beneath.",
    gradient: "from-[#8b3a5a] via-[#c77e9a] to-[#f2d9e0]",
    accentColor: "#8b3a5a",
    icon: "mail",
    previewLabel: "Open Letter",
    ctaLabel: "Create This Experience",
  },
  {
    id: "memory-vault",
    title: "The Memory Vault",
    subtitle: "A private memory world",
    description:
      "A private gallery of everything you've kept — our song, our photos, our favorite places — gathered in one place they can revisit forever.",
    gradient: "from-[#2c2a38] via-[#5d2333] to-[#c9a84c]/40",
    accentColor: "#1c1b24",
    icon: "vault",
    previewLabel: "Open The Vault",
    ctaLabel: "Create This Experience",
  },
];