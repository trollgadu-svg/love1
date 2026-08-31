import type { ExperienceData, PersonalityTrait } from "../types";

export const experiences: ExperienceData[] = [
  {
    id: "birthday",
    theme: "CELEBRATE",
    heading: "Birthday",
    subheading: "For the person who deserves more than a birthday message.",
    description:
      "A warm, energetic world of countdowns and flashes of light, wrapped around everything you'd say if a text weren't enough.",
    visualTheme: "warm energetic celebration",
    colorScheme: {
      primary: "#E8796B",
      secondary: "#F6C15C",
      accent: "#F9E8C2",
      surface: "#1C1213",
      text: "#FDF6EE",
      muted: "#D8B9A4",
    },
    cta: "Explore Birthday Surprise",
    route: "/birthday-surprise",
    demoLabel: "Celebrate",
  },
  {
    id: "anniversary",
    theme: "REMEMBER",
    heading: "Anniversary",
    subheading: "Turn the story you've built together into something they can experience.",
    description:
      "A cinematic walk through your timeline — first hello, every milestone, and the letter that says what you've never found the words for.",
    visualTheme: "cinematic relationship timeline",
    colorScheme: {
      primary: "#C9A84C",
      secondary: "#B76E79",
      accent: "#F2E6D8",
      surface: "#171210",
      text: "#F7F1E6",
      muted: "#B4A48E",
    },
    cta: "Explore Anniversary Surprise",
    route: "/anniversary-surprise",
    demoLabel: "Remember",
  },
  {
    id: "proposal",
    theme: "ASK",
    heading: "Proposal",
    subheading: "For the question you'll remember forever.",
    description:
      "A dark, cinematic build — memories, a letter, a pause — before the room falls quiet and one question changes everything.",
    visualTheme: "dark cinematic proposal scene",
    colorScheme: {
      primary: "#D8C49A",
      secondary: "#5D2333",
      accent: "#3B4D7A",
      surface: "#0B0710",
      text: "#F4EFE6",
      muted: "#A0927E",
    },
    cta: "Explore Proposal Surprise",
    route: "/proposal-surprise",
    demoLabel: "Ask",
  },
];

export const personalityTraits: PersonalityTrait[] = [
  {
    id: "storyteller",
    name: "The Storyteller",
    tagline: "You keep every chapter.",
    description:
      "You remember the details — the café, the song, the way the light fell. A surprise for you is a story told properly, from the first hello to right now.",
    recommendation: "anniversary",
    why: "Because a surprise for you isn't a moment — it's a timeline. Anniversary surprises walk someone through the whole story, chapter by chapter.",
    accent: "#C9A84C",
  },
  {
    id: "romantic",
    name: "The Romantic",
    tagline: "You'd write the letter anyway.",
    description:
      "You say the words most people keep. A surprise for you is a letter, a quiet room, and the few sentences that matter most.",
    recommendation: "proposal",
    why: "Because the proposal experience is built on a love letter that unfolds slowly — words, music, and a question that arrives exactly when it should.",
    accent: "#B76E79",
  },
  {
    id: "celebrator",
    name: "The Celebrator",
    tagline: "You make ordinary days loud.",
    description:
      "You believe birthdays and milestones deserve more than dinner and cake. A surprise for you is bright, warm, and impossible to forget.",
    recommendation: "birthday",
    why: "Because a birthday surprise is built to feel like a party — confetti, countdown, photos, and a room full of joy delivered to a phone screen.",
    accent: "#E8796B",
  },
  {
    id: "dreamer",
    name: "The Dreamer",
    tagline: "You think in films.",
    description:
      "You imagine the moment before it happens — the music, the pacing, the reveal. A surprise for you should feel like a scene directed for one person.",
    recommendation: "proposal",
    why: "Because the proposal experience is the most cinematic surprise we build — dark, deliberate, and choreographed like a film's final scene.",
    accent: "#3B4D7A",
  },
  {
    id: "minimalist",
    name: "The Minimalist",
    tagline: "Restraint is its own elegance.",
    description:
      "You say the most with the least. A surprise for you is a single idea executed perfectly — no noise, just the moment.",
    recommendation: "custom",
    why: "Because a custom experience lets you strip away everything except the one thing that matters. Tell us the idea, and we'll shape it around it.",
    accent: "#8B8B8B",
  },
  {
    id: "dramatic",
    name: "The Dramatic One",
    tagline: "You love a good reveal.",
    description:
      "You live for the pause before the answer. A surprise for you builds and holds, then releases at exactly the right second.",
    recommendation: "proposal",
    why: "Because the proposal experience is built around the pause — the build, the silence, the question. Drama is the whole point.",
    accent: "#5D2333",
  },
];

export function getExperience(id: string): ExperienceData {
  return experiences.find((e) => e.id === id) ?? experiences[0];
}

export function getPersonality(id: string): PersonalityTrait | undefined {
  return personalityTraits.find((p) => p.id === id);
}