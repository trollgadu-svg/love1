import { surprisePrices } from "@/lib/surprise-enquiry";
import type { FAQItem } from "../types";

export const faqItems: FAQItem[] = [
  {
    question: "How much does a personalized surprise website cost?",
    answer: `Essential is INR ${surprisePrices.Essential}, Premium is INR ${surprisePrices.Premium}, and Signature is INR ${surprisePrices.Signature}. Custom work is quoted separately. US dollar figures beside the packages are approximate. Request an enquiry and confirm scope, delivery, hosting, revisions and payment details before ordering.`,
  },
  {
    question: "What is LoveVerse?",
    answer:
      "LoveVerse is a personalized digital surprise studio. Instead of a physical gift, we build a private, cinematic website experience for someone you love — filled with your photos, your words, your music, and your memories. When they open the link, they step into a moment designed entirely around your relationship.",
  },
  {
    question: "What is a digital surprise?",
    answer:
      "A digital surprise is a personalized online experience that unfolds like a story — a private link that opens into a countdown, a photo journey, a love letter, a timeline, or a proposal scene. It's a gift that never arrives in a box; it arrives as a moment, built from your own photos, messages, and memories.",
  },
  {
    question: "How does a LoveVerse surprise work?",
    answer:
      "Explore the sample experiences, then choose a package and prepare an enquiry with your occasion, requested date and time zone. Email the brief to LoveVerse and confirm the scope, quote, delivery and preview process before ordering. The interactive demos let you try ideas; they do not save or publish a finished website.",
  },
  {
    question: "Can I create a birthday surprise?",
    answer:
      "Yes. The birthday surprise experience is built for celebration — a countdown to their special moment, a photo reveal, a birthday message, memory cards, and a final burst of confetti. Explore the Birthday Surprise experience to see the full flow.",
  },
  {
    question: "Can I create an anniversary surprise?",
    answer:
      "Yes. The anniversary experience turns the story you've built together into a cinematic timeline — your first memories, key milestones, a photo gallery, a love letter, a favorite song moment, and a final message that lands like a promise.",
  },
  {
    question: "Can I create a proposal surprise?",
    answer:
      "Yes. The proposal experience is our most cinematic build — memories and a letter lead into a deliberate pause, a ring reveal, and the question itself, followed by celebration. You can also pair it with preparation support on the Proposal Surprise page.",
  },
  {
    question: "Can I add my own photos?",
    answer:
      "Absolutely. Photos are the heart of every LoveVerse surprise. You upload the moments that matter — first trips, quiet mornings, the little days — and they appear throughout the experience at the emotional moments you choose.",
  },
  {
    question: "Can I add videos?",
    answer:
      "Yes, on plans that include video. You can add a personal video message — your voice and your face saying what a written note can't — and it plays at exactly the right moment in the experience.",
  },
  {
    question: "Can I add music?",
    answer:
      "Yes. Add your song and choose where it sits. Music never autoplays — your person chooses to play it, so they always listen on their own terms and at their own volume.",
  },
  {
    question: "Can I write my own message?",
    answer:
      "Every word in your surprise is yours. From the first line of the letter to the final reveal, you write what you actually want to say — we just give it a beautiful frame and a slow, deliberate way of appearing on screen.",
  },
  {
    question: "Can I customize the design?",
    answer:
      "Yes. Choose your colors, typography, and theme from hand-crafted palettes, and on higher plans customize further so the experience feels made for your moment rather than picked from a shelf.",
  },
  {
    question: "Can I preview the surprise before sharing?",
    answer:
      "Yes. You preview the entire experience exactly as your person will see it before anything is shared. What you see is what they'll open — no surprises, only the one you're planning.",
  },
  {
    question: "How is the surprise shared?",
    answer:
      "After reviewing and approving your page with the team, share the link through a message or email. Test it on the recipient's likely device and confirm the reveal time zone. Ask about access controls and hosting duration before sharing.",
  },
  {
    question: "Does it work on mobile?",
    answer:
      "Yes. LoveVerse surprises are designed for the phone first — that's almost always how they'll be opened. The experience is tuned and tested for small screens as much as large ones.",
  },
  {
    question: "Can I create a private surprise?",
    answer:
      "A personal shareable link is not a password: anyone receiving or forwarding it may be able to open the page. Ask about the access settings available for your package, the hosting period and removal process before sharing sensitive media.",
  },
  {
    question: "Can I request a custom experience?",
    answer:
      "Yes. If you're imagining something none of the three experiences quite covers — a long-distance surprise, a just-because moment, a first date, an apology — message us on Instagram at @myloveverseofficial and tell us what you're picturing. We'll shape it with you.",
  },
  {
    question: "Do I need design or technical skills?",
    answer:
      "None. You upload, write, and choose. The layout, pacing, music placement, and reveal are handled for you, so the result looks designed — because it is.",
  },
  {
    question: "Which surprise should I choose?",
    answer:
      "Start with the feeling. If you want them to feel celebrated, choose Birthday. If you want them to feel remembered, choose Anniversary. If you want to ask a question they'll never forget, choose Proposal. Not sure? Use the personality selector on this page — it points you to the experience built for how you love.",
  },
];

export const useCases = [
  {
    icon: "cake",
    title: "Birthday",
    description:
      "A countdown, a photo journey, and a celebration that opens on the morning they wake up.",
    route: "/birthday-surprise",
  },
  {
    icon: "calendar",
    title: "Anniversary",
    description:
      "Every year of your story, told as a timeline they can't stop watching.",
    route: "/anniversary-surprise",
  },
  {
    icon: "ring",
    title: "Proposal",
    description:
      "A question asked through memories, a letter, and a pause only you can time.",
    route: "/proposal-surprise",
  },
  {
    icon: "plane",
    title: "Long Distance",
    description:
      "When miles are the obstacle, a private link closes the gap in a way calls can't.",
    route: "/gifts/long-distance-gifts",
  },
  {
    icon: "coffee",
    title: "First Date",
    description:
      "A surprise that starts with 'remember when' — perfect for a new story worth keeping.",
    route: "/date-ideas",
  },
  {
    icon: "flag",
    title: "Relationship Milestone",
    description:
      "A hundred days, a year, a move-in, a graduation — huge or small, it deserves framing.",
    route: "/anniversary-surprise",
  },
  {
    icon: "heart",
    title: "Apology",
    description:
      "Words that mean more when they arrive inside a moment built only for them.",
    route: "/messages/sorry-messages",
  },
  {
    icon: "sparkle",
    title: "Just Because",
    description:
      "No occasion at all — sometimes that's the best reason to build one.",
    route: "/love-letters",
  },
];