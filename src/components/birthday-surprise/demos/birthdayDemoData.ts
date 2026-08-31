import type { PersonalizationState } from "@/modules/demo-engine/types";

export const birthdayMemories = [
  {
    src: "/og/birthday-love-letters.jpg",
    title: "The midnight cake",
    caption: "That tiny kitchen, one candle, and everyone trying not to laugh too loudly.",
  },
  {
    src: "/og/date-ideas-goa.jpg",
    title: "The sea-side weekend",
    caption: "You kept saying it was just a normal trip. It became our favorite photo.",
  },
  {
    src: "/og/good-morning-love-letters.jpg",
    title: "Slow Sunday light",
    caption: "Coffee, soft music, and the kind of morning nobody wanted to end.",
  },
];

export const birthdayWishes = [
  "May this year bring you the calm you give everyone else.",
  "I hope you feel celebrated in all the quiet ways too.",
  "More laughter, more little trips, more reasons to smile.",
  "You make ordinary days feel chosen.",
];

export function birthdayLetter({ name, from, relationship }: PersonalizationState) {
  return [
    `Dear ${name},`,
    `I hope this feels like opening a small room built only for you.`,
    `You are my favorite ${relationship.toLowerCase()} to celebrate, not because today says we should, but because every year with you gives us more reasons.`,
    "I kept the best memories here so you could find them slowly.",
    `Happy birthday. I am so glad this world has you in it.`,
    `Always, ${from}`,
  ];
}

export function birthdayVideoTitle({ from }: PersonalizationState) {
  return `A little video from ${from} and everyone who loves you`;
}

