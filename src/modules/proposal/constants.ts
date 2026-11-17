import { surprisePrices } from "@/lib/surprise-enquiry";
import type {
  DemoExperience,
  MomentStage,
  ProposalType,
  DiscoverItem,
  KitItem,
  ProposalStyle,
  PackagePlan,
  FaqItem,
} from "./types";

export const INSTAGRAM_URL = "https://www.instagram.com/myloveverseofficial/";

export const BASE_URL = "https://www.myloveverse.com";

export const PROPOSAL_URL = `${BASE_URL}/proposal-surprise`;

/** Contextual internal routes that exist in this app. */
export const INTERNAL_LINKS = {
  birthdaySurprise: `${BASE_URL}/birthday-surprise`,
  anniversarySurprise: `${BASE_URL}/anniversary-surprise`,
  loveLetters: `${BASE_URL}/love-letters`,
  loveStories: `${BASE_URL}/love-stories`,
  relationshipAdvice: `${BASE_URL}/relationship-advice`,
  proposalIdeas: `${BASE_URL}/proposal-ideas`,
  proposalSpeeches: `${BASE_URL}/proposal-speeches`,
} as const;

export const trustLine = "Private • Personalized • Shareable";

export const momentStages: MomentStage[] = [
  {
    index: "01",
    title: "The Plan",
    text: "You choose the moment. We build the stage it happens on.",
  },
  {
    index: "02",
    title: "The Question",
    text: "Your words, your song, your story — arranged for one person.",
  },
  {
    index: "03",
    title: "The Answer",
    text: "You watch it land. They open it. And say the word that changes everything.",
  },
];

export const experiences: DemoExperience[] = [
  {
    id: "memory-journey",
    index: "I.",
    name: "The Memory Journey",
    tagline: "Their story, played back one heartbeat at a time.",
    description:
      "A proposal that opens with your first meeting, walks through the milestones only you two share, and arrives at the question with nowhere else to go but yes.",
    label: "For couples with a story to retell.",
    accent: "from-[#c9a84c]/90 to-[#a5792f]/40",
    surface: "bg-[#140f0b]",
    chip: "Story-led reveal",
  },
  {
    id: "secret-letter",
    index: "II.",
    name: "The Secret Letter",
    tagline: "A wax-sealed message meant only for them.",
    description:
      "A private digital letter that begins sealed and ends with a spotlight, a ring, and the only question that matters. Restraint, then release.",
    label: "For the quiet, deliberate romantic.",
    accent: "from-[#5d2333]/90 to-[#3d1523]/40",
    surface: "bg-[#0c080a]",
    chip: "Intimate letter reveal",
  },
  {
    id: "midnight-proposal",
    index: "III.",
    name: "The Midnight Proposal",
    tagline: "A cinematic night scene that ends like a film's last take.",
    description:
      "Deep-midnight skies for the places you loved, until the reveal: Everywhere. Will you marry me? A quiet epic for a big moment.",
    label: "For the dramatic, lifelong frame.",
    accent: "from-[#3b4d7a]/90 to-[#1b2440]/40",
    surface: "bg-[#07090f]",
    chip: "Cinematic dark-mode finale",
  },
];
export const proposalTypes: ProposalType[] = [
  {
    id: "storyteller",
    name: "The Storyteller",
    tagline: "Years of memories to carry.",
    description:
      "The proposal is the final chapter. Send them back through the moments that built you before you ask for the one that rebuilds everything.",
    recommended: "The Memory Journey",
    accent: "#c9a84c",
    preview: ["Found you at a train station", "First trip — it rained", "You said yes, once, to a dinner"],
  },
  {
    id: "romantic",
    name: "The Romantic",
    tagline: "Words that stay folded in a wallet.",
    description:
      "You write the way you feel. A sealed letter that unfolds slowly, a line that becomes the question, a ring waiting in the dark.",
    recommended: "The Secret Letter",
    accent: "#8b3a5a",
    preview: ["I noticed you before you noticed me", "Keep reading…", "One final question"],
  },
  {
    id: "cinematic",
    name: "The Cinematic",
    tagline: "You want the drop to land like a scene.",
    description:
      "Every cut timed, every pause weighted. A dark stage, moonlight, and a reveal that holds its breath before it asks.",
    recommended: "The Midnight Proposal",
    accent: "#3b4d7a",
    preview: ["Our first date, under a low moon", "The day I knew", "Everywhere."],
  },
  {
    id: "minimalist",
    name: "The Minimalist",
    tagline: "One quiet, perfect moment.",
    description:
      "No noise. Ivory, gold, a single question. The restraint is the luxury — nothing competes with what you're actually asking.",
    recommended: "The Secret Letter",
    accent: "#e8e1d5",
    preview: ["A blank page", "A single line", "A very small box"],
  },
  {
    id: "adventurer",
    name: "The Adventurer",
    tagline: "Started long-distance, ending forever.",
    description:
      "Proposals that cross time zones. A link you send from wherever you are, and a screen that fills the distance for them.",
    recommended: "The Midnight Proposal",
    accent: "#2f6b5f",
    preview: ["Half a world away", "Five time zones apart", "Still the one"],
  },
];

export const discoverItems: DiscoverItem[] = [
  { index: "01", title: "Your Story", blurb: "The beginning, told exactly how you remember it.", caption: "Opening chapter" },
  { index: "02", title: "Your Photos", blurb: "The frames you'd frame. Arranged to land as feelings, not slideshows.", caption: "Gallery" },
  { index: "03", title: "Your Words", blurb: "A message only you could write, revealed line by line.", caption: "Love letter" },
  { index: "04", title: "Your Song", blurb: "The track that plays at the exact moment the mood turns.", caption: "Music" },
  { index: "05", title: "Your Memories", blurb: "The milestones that quietly made the case for forever.", caption: "Timeline" },
  { index: "06", title: "Your Question", blurb: "When the screen darkens, your question is all that's left.", caption: "The ask" },
  { index: "07", title: "Your Future", blurb: "A line you write now, about the life they're about to say yes to.", caption: "The answer they carry" },
];

export const kitItems: KitItem[] = [
  { icon: "link", label: "Private proposal page", note: "A dedicated page only you two will know" },
  { icon: "theme", label: "Personalized URL", note: "A link that reads like it was made for them" },
  { icon: "photo", label: "Photo memories", note: "Your pictures, paced cinematically" },
  { icon: "letter", label: "Love letter", note: "Your words, revealed slowly" },
  { icon: "music", label: "Music", note: "Your song at the emotional peak" },
  { icon: "video", label: "Video message", note: "A message in your own voice" },
  { icon: "clock", label: "Timeline & countdown", note: "Anticipation built exactly how you want" },
  { icon: "mobile", label: "Mobile experience", note: "Designed for the phone you'll send it to" },
];

export const proposalStyles: ProposalStyle[] = [
  {
    id: "midnight",
    index: "01",
    name: "Midnight",
    tagline: "Deep navy darkness, one gold ring.",
    description: "Everything else fades; the question becomes the light.",
    purpose: "High contrast, single spotlight",
    surface: "bg-[#070a12]",
    accent: "#c9a84c",
    copy: "#f4efe6",
    chip: "bg-[#c9a84c]/15 text-[#e6cc8a]",
  },
  {
    id: "champagne",
    index: "02",
    name: "Champagne",
    tagline: "Ivory silk and warm toast light.",
    description: "Soft, celebratory, unhurried. Gold poured over cream.",
    purpose: "Warm celebratory editorial",
    surface: "bg-[#f6eee3]",
    accent: "#a5792f",
    copy: "#3a2b1c",
    chip: "bg-[#a5792f]/15 text-[#7a5a1f]",
  },
  {
    id: "editorial",
    index: "03",
    name: "Editorial",
    tagline: "A magazine story with a centre page reserved.",
    description: "Bold serif types, open whitespace, museum restraint.",
    purpose: "Bold typographic statement",
    surface: "bg-[#ece7dd]",
    accent: "#1d1a16",
    copy: "#24211c",
    chip: "bg-black/10 text-[#3a352d]",
  },
  {
    id: "cinematic",
    index: "04",
    name: "Cinematic",
    tagline: "Letterboxed, scored, held for one beat.",
    description: "Widescreen pacing with a reveal timed like a final scene.",
    purpose: "Dramatic pacing & reveal",
    surface: "bg-[#0b0b0e]",
    accent: "#e8d9b4",
    copy: "#ece5d8",
    chip: "bg-white/10 text-[#e8d9b4]",
  },
  {
    id: "minimal",
    index: "05",
    name: "Minimal",
    tagline: "Nothing to hide behind. One line, one box.",
    description: "The hardest style to pull off — and the most intimate.",
    purpose: "Absolute restraint",
    surface: "bg-[#faf8f4]",
    accent: "#b9a26a",
    copy: "#26221c",
    chip: "bg-[#b9a26a]/15 text-[#7a6a3a]",
  },
  {
    id: "vintage",
    index: "06",
    name: "Vintage",
    tagline: "Love letters, cream paper, old gold.",
    description: "The style of a letter kept for fifty years before it's opened.",
    purpose: "Heritage & hand-written feel",
    surface: "bg-[#efe6d4]",
    accent: "#8a5a33",
    copy: "#3a2d23",
    chip: "bg-[#8a5a33]/15 text-[#6a4225]",
  },
];

export const packages: PackagePlan[] = [
  {
    name: "Essential",
    price: `₹${surprisePrices.Essential.toLocaleString("en-IN")}`,
    tagline: "A beautiful, private proposal page",
    description: "For a first digital proposal that still lands like a moment.",
    features: [
      "Private proposal page",
      "Personalized URL",
      "Up to 20 photos",
      "Love letter with reveal",
      "Mobile-optimized",
      "Our core themes",
    ],
    cta: "Start with Essential",
  },
  {
    name: "Premium",
    price: `₹${surprisePrices.Premium.toLocaleString("en-IN")}`,
    tagline: "The full experience",
    description: "Music, a timeline, and the pacing that makes it feel inevitable.",
    features: [
      "Everything in Essential",
      "Proposal music (your song)",
      "Memory timeline",
      "Countdown",
      "Premium themes",
      "Secret link sharing",
    ],
    highlight: true,
    cta: "Choose Premium",
  },
  {
    name: "Signature",
    price: `₹${surprisePrices.Signature.toLocaleString("en-IN")}`,
    tagline: "Designed like a film",
    description: "Video message, custom styling, and the cinematic reveal.",
    features: [
      "Everything in Premium",
      "Video message",
      "Custom color theme",
      "Cinematic reveal sequence",
      "Password protection",
      "Priority support",
    ],
    cta: "Choose Signature",
  },
  {
    name: "Custom",
    price: "On request",
    tagline: "A fully bespoke proposal",
    description: "A designer builds one moment, entirely around you both.",
    features: [
      "Everything in Signature",
      "Dedicated designer",
      "Fully custom build",
      "Licensed music options",
      "White-glove delivery",
      "Anything else you imagine",
    ],
    cta: "Talk to us",
  },
];
export const faqItems: FaqItem[] = [
  {
    question: "How much does a personalized surprise website cost?",
    answer: `Essential is INR ${surprisePrices.Essential}, Premium is INR ${surprisePrices.Premium}, and Signature is INR ${surprisePrices.Signature}. Custom work is quoted separately. US dollar figures beside the packages are approximate. Request an enquiry and confirm scope, delivery, hosting, revisions and payment details before ordering.`,
  },
  {
    question: "What is a digital proposal website?",
    answer:
      "It's a private, personalized web page that carries a marriage proposal. Instead of putting the question in a text or a phone call, your partner opens a link and is guided through your story — photos, a letter, music — until the screen arrives at the question itself. It turns 'Will you marry me?' into an experience.",
  },
  {
    question: "How does a LoveVerse proposal work?",
    answer:
      "You choose an experience style, add your photos, write your message, pick your music and theme, then preview the whole thing. When you're ready, you share a personal link with your partner. They open it on any device and move through your proposal at their own pace until the reveal.",
  },
  {
    question: "Can I add my own photos?",
    answer:
      "Yes. Your photos are the heart of it. Upload the real moments you two have lived, and they'll be arranged cinematically — within the pacing of your chosen experience.",
  },
  {
    question: "Can I write my own proposal message?",
    answer:
      "Absolutely. The words are yours from the first line to the final question. We just give them a beautiful frame and a slow, deliberate way of appearing on screen.",
  },
  {
    question: "Can I add music?",
    answer:
      "Yes. Add your song and choose where it sits in the experience. Music never plays automatically without the viewer's action, so your partner can listen on their own terms and volume.",
  },
  {
    question: "Can I include videos?",
    answer:
      "Yes. On plans that include video, you can add a personal video message — your voice, your face, saying what a letter can't. It appears at the emotional peak.",
  },
  {
    question: "Can I create a private proposal link?",
    answer:
      "A personal shareable link is not a password: anyone receiving or forwarding it may be able to open the page. Ask about the access settings available for your package, the hosting period and removal process before sharing sensitive media.",
  },
  {
    question: "Can my partner open it on mobile?",
    answer:
      "Yes. Proposals are built for the phone first — that's almost always how they'll be opened. The experience is designed, tested, and tuned for small screens as much as large ones.",
  },
  {
    question: "Can I customize the design?",
    answer:
      "Yes. Choose from our proposal styles — from Midnight to Vintage — set your colors, and on higher plans customize the theme further so it feels made for your moment rather than pulled from a shelf.",
  },
  {
    question: "Can I use it for a long-distance proposal?",
    answer:
      "Definitely. This is one of the most common reasons people build a LoveVerse proposal. You can be thousands of miles apart and still give them a moment with weight — your photos, your words, your song filling the distance.",
  },
  {
    question: "Can I create a proposal for my girlfriend?",
    answer:
      "Yes. Build it around her, her sense of humor, the trips you've taken, and the reasons only you know. The experience takes the shape you give it.",
  },
  {
    question: "Can I create a proposal for my boyfriend?",
    answer:
      "Yes. Proposals aren't gendered here. Choose a style and a tone that fit him, and the experience follows your lead.",
  },
  {
    question: "Can I preview it before sharing?",
    answer:
      "Yes. You preview the entire proposal exactly as your partner will experience it before anything is shared. What you see is what they'll open — no surprises, only the one you're planning.",
  },
  {
    question: "How quickly is it available?",
    answer:
      "Delivery depends on the selected package, custom work and when your details are ready. Include your reveal date and the recipient's time zone in the enquiry, and ask the team to confirm availability and a preview date before ordering. The demos are examples, rather than an instant published page.",
  },
  {
    question: "Can I contact LoveVerse for a custom proposal?",
    answer:
      "Yes. Our Custom plan pairs you with a designer for a fully bespoke proposal. Message us on Instagram at @myloveverseofficial and tell us what you're imagining.",
  },
  {
    question: "Do I need any design or technical skills?",
    answer:
      "None. You upload, write, and choose. The layout, pacing, music placement, and reveal are handled for you so the result looks designed — because it is.",
  },
  {
    question: "What happens after I share the link?",
    answer:
      "Once they open it, the link stays yours to revisit. You can share it again, keep it as the moment itself, or simply let it live as the place where the question was asked.",
  },
];
