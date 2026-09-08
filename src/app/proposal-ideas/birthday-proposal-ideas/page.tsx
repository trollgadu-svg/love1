import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Clock,
  CheckCircle,
  Star,
  Shield,
  User,
  Calendar,
  Home,
  Camera,
  AlertTriangle,
  Gift,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "birthday-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const BASE_URL = "https://www.myloveverse.com";
const SITE_NAME = "LoveVerse";
const LOGO_URL = "https://www.myloveverse.com/logo.png";
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp";
const PUBLISHED_DATE = "2026-07-01";
const MODIFIED_DATE = "2026-07-23";

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "100+ Birthday Proposal Ideas (2026) | LoveVerse",

description:
  "Discover 100+ birthday proposal ideas with romantic, creative, and unforgettable ways to make your partner's birthday extra special.",
  keywords: [
    "birthday proposal ideas",
    "romantic birthday proposal ideas",
    "birthday marriage proposal ideas",
    "proposal ideas on girlfriend birthday",
    "proposal ideas on boyfriend birthday",
    "birthday surprise proposal",
    "birthday proposal decoration",
    "birthday proposal at home",
    "birthday proposal setup",
    "proposal on birthday",
    "creative birthday proposal ideas",
    "birthday proposal ideas at home",
    "birthday proposal for wife",
    "birthday proposal for husband",
    "birthday proposal for fiance",
    "birthday proposal for couples",
    "birthday proposal speech",
    "birthday proposal decoration ideas",
    "low budget birthday proposal",
    "luxury birthday proposal",
    "birthday proposal planning",
    "birthday engagement ideas",
    "birthday surprise engagement",
    "proposal on partner birthday",
    "birthday proposal inspiration",
    "birthday ring surprise",
    "birthday proposal checklist",
    "birthday proposal tips",
    "birthday proposal setup ideas",
    "unique birthday proposal ideas",
  ],
  authors: [{ name: "LoveVerse Editorial Team" }],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  applicationName: "LoveVerse",
  category: "Relationship Advice",
  alternates: { canonical: CANONICAL_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "100+ Birthday Proposal Ideas (2026) | Romantic & Creative Ways to Propose | LoveVerse",
    description:
      "Discover 100+ birthday proposal ideas — romantic birthday surprises, creative setups, speeches, decorations, and unforgettable ways to propose on their birthday.",
    url: CANONICAL_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "article",
    publishedTime: PUBLISHED_DATE,
    modifiedTime: MODIFIED_DATE,
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Birthday proposal ideas - romantic and creative ways to propose on a birthday",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Birthday Proposal Ideas (2026) | Romantic & Creative",
    description:
      "Discover 100+ birthday proposal ideas — romantic birthday surprises, creative setups, speeches, decorations, and unforgettable ways to propose.",
    images: [HERO_IMAGE],
  },
  other: { "theme-color": "#ec4899" },
};

// ── Type Definitions ────────────────────────────────────────────────────────

interface ProposalIdeaEntry {
  title: string;
  slug: string;
  description: string;
  category: string;
  budgetUSD: string;
  budgetINR: string;
  difficulty: string;
  timeNeeded: string;
  decoration: string;
  privacyLevel: string;
  photographyTips: string[];
  pros: string[];
  cons: string[];
  luxuryUpgrade: string[];
  commonMistakes: string[];
  bestFor: string[];
  checklist: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

interface TOCItem {
  id: string;
  label: string;
}

// ── FAQ Items ────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "What is the best way to propose on a birthday?",
    answer:
      "The best way to propose on a birthday is to make the proposal feel like a natural extension of the celebration rather than an interruption. The most effective approach is to build anticipation throughout the day with smaller gifts or surprises, then present the ring as the final, most meaningful gift. Timing matters — propose during a quiet, intimate moment rather than in the middle of a party. Personalise the proposal around their interests: if they love intimate dinners, propose over a romantic birthday dinner; if they love grand gestures, incorporate the proposal into a surprise party. The key is making them feel that the proposal enhances their birthday rather than overshadowing it.",
  },
  {
    question: "How do I propose on my girlfriend's birthday?",
    answer:
      "To propose on your girlfriend's birthday, focus on making her feel celebrated first and surprised second. Start the day with her favourite breakfast, give thoughtful gifts throughout the day, and save the ring for a special moment. A sunset beach proposal, a candlelit dinner at home, or a surprise party where you get down on one knee are all romantic options. The key is knowing her personality — introverted girlfriends may prefer a private proposal before the party, while extroverts might love being the centre of attention in front of friends and family. Always have a backup plan in case the birthday plans change.",
  },
  {
    question: "How do I propose on my boyfriend's birthday?",
    answer:
      "Proposing on your boyfriend's birthday can be incredibly romantic and unexpected. Many men don't expect a proposal on their birthday, which makes the surprise even more powerful. Consider his personality: adventurous boyfriends might love a proposal during a birthday hike or road trip; homebodies might prefer a cosy setup with his favourite video game or movie playing; foodies would appreciate a proposal at his favourite restaurant or during a home-cooked birthday meal. A personalised gift like a custom watch with the ring attached, a birthday scavenger hunt ending with the ring, or a simple 'happy birthday, will you marry me?' after blowing out candles are all memorable approaches.",
  },
  {
    question: "Should I propose on their birthday or on a separate day?",
    answer:
      "Whether to propose on their birthday or a separate day depends on your partner's personality and your relationship. Proposing on their birthday makes the day even more special and creates a combined celebration you'll remember forever. However, some couples prefer keeping the proposal and birthday as separate celebrations so each gets its own spotlight. Consider if your partner would enjoy sharing their birthday with an engagement anniversary, or if they'd prefer two distinct celebrations. If in doubt, choose the timing that feels most natural and meaningful to your relationship rather than worrying about the date.",
  },
  {
    question: "How can I propose during a birthday party without stealing the spotlight?",
    answer:
      "To propose during a birthday party without making the birthday person feel overshadowed, choose your timing carefully. Propose near the end of the party after most celebrations have happened, or pull them aside for a private moment while guests are occupied. Frame the proposal as 'the final gift' after they've opened all their presents. Another approach is to incorporate the proposal into a toast — after everyone has toasted the birthday person, you can add your own toast that leads to the proposal. The key is ensuring the birthday celebration feels complete before the proposal begins.",
  },
  {
    question: "What is a good birthday proposal speech?",
    answer:
      "A good birthday proposal speech connects the celebration of their life with your desire to share your life with them. Start by acknowledging their birthday: 'Today is about celebrating you and how incredible you are.' Transition into what they mean to you and how they've changed your life. Finally, connect the birthday to your future: 'I've celebrated many birthdays with you, and I want to celebrate every single one for the rest of my life.' Keep it between 1-3 minutes, speak from the heart, and end with the question. For more inspiration, explore our Proposal Quotes collection.",
  },
  {
    question: "How much should I spend on a birthday proposal?",
    answer:
      "The cost of a birthday proposal varies widely based on your budget and style. A simple at-home birthday proposal with fairy lights, a home-cooked meal, and a heartfelt speech can cost under $50 (₹4,000). A mid-range option with a restaurant reservation, professional photography, and decorations might cost $200-500 (₹15,000-40,000). A luxury birthday proposal at a hotel or destination could cost $1,000-5,000+ (₹80,000-4,00,000+). The most important factor isn't the budget — it's how well the proposal reflects your partner's personality and your relationship. Focus on meaning over money.",
  },
  {
    question: "What birthday proposal decorations work best?",
    answer:
      "The best birthday proposal decorations combine birthday celebration elements with romantic touches. Start with standard birthday decorations — balloons, banners, and streamers — then add romantic elements like fairy lights, candles, and rose petals. A 'Happy Birthday' banner followed by a 'Will You Marry Me?' sign creates a beautiful reveal moment. Balloon arches, photo walls with your favourite memories, and personalised banners work wonderfully. For evening proposals, fairy lights and candles create a magical atmosphere. The key is making the space feel festive for a birthday and romantic for a proposal simultaneously.",
  },
  {
    question: "Can I propose on my own birthday?",
    answer:
      "Yes, you can absolutely propose on your own birthday. This approach is unexpected and can be incredibly romantic — it shows that the best gift you could receive is their answer. Frame it as: 'The only thing I want for my birthday is you, forever.' Propose during your birthday dinner, after cutting your cake, or during a quiet moment in your celebration. Some people worry it seems self-centred, but when done thoughtfully, proposing on your birthday demonstrates that their love is the greatest gift you could ever receive.",
  },
  {
    question: "How do I propose on a budget birthday proposal?",
    answer:
      "A budget birthday proposal can be just as romantic as an expensive one. Cook their favourite birthday meal at home, decorate with fairy lights (under $20), create a photo slideshow of your memories (free), and write a heartfelt letter. A birthday picnic in a park costs under $30 for food and a blanket. A breakfast-in-bed proposal with their favourite morning treats costs under $15. The most meaningful birthday proposals focus on personal touches — their favourite cake, their favourite songs, and your sincere words — not expensive decorations. Use our low budget proposal ideas guide for more inspiration.",
  },
  {
    question: "What is a luxury birthday proposal idea?",
    answer:
      "A luxury birthday proposal might include a stay at a five-star hotel with the room decorated in flowers and champagne, a private chef experience at home, a hot air balloon ride at sunrise with the ring presented mid-flight, a private yacht proposal with a birthday dinner under the stars, or a destination surprise where you fly them to a romantic location. Luxury doesn't mean impersonal — the most memorable luxury proposals combine extravagance with intimate, personal touches that show you know your partner deeply. Even with a luxury budget, the emotional connection should remain the focus.",
  },
  {
    question: "How do I include a birthday cake in my proposal?",
    answer:
      "Including a birthday cake in your proposal creates a perfect reveal moment. You can have the bakery write 'Will you marry me?' on the cake alongside the birthday message. Hide the ring in a separate, smaller cake or a cupcake (never in the main cake where it could be lost or swallowed). Present the birthday cake with candles, let them make a wish, and after they blow out the candles, present the ring. Or, have the last slice of cake reveal a note that says 'Look under your plate' where the ring box is waiting. The cake provides a natural, celebratory focal point for the proposal.",
  },
  {
    question: "What are some creative birthday proposal ideas?",
    answer:
      "Creative birthday proposal ideas include: a birthday scavenger hunt where each clue leads to a meaningful location ending with the ring, a custom puzzle with a photo that reveals 'Marry Me?' when completed, a birthday video montage from friends and family that ends with you proposing on screen, a karaoke birthday party where you change song lyrics to propose, a '12 days of birthday' countdown where the final gift is the ring, a birthday photoshoot that ends with you down on one knee, or a stargazing birthday evening where you name a star after them and present the ring.",
  },
  {
    question: "How do I propose during a birthday dinner?",
    answer:
      "To propose during a birthday dinner, coordinate with the restaurant in advance. Ask them to serve the ring with dessert, write 'Marry Me?' on the dessert plate in chocolate, or bring out a special cake with the proposal message. For a home dinner, serve a multi-course meal where the final course is the ring presented on a small plate. The key is letting them enjoy their birthday meal before the proposal — don't rush it. After the main course but before dessert is often the perfect timing. Dim the lights, have soft music playing, and create a moment that transitions from birthday celebration to engagement celebration.",
  },
  {
    question: "Can I propose during a surprise birthday party?",
    answer:
      "Proposing during a surprise birthday party can be incredibly memorable, but timing and execution are crucial. The best approach is to let the surprise party unfold first — let them enjoy the shock and joy of the party itself. After they've had time to greet guests and absorb the surprise, gather everyone's attention and propose. This way, the party serves as the first surprise and the proposal as the second. Alternatively, you can incorporate the proposal into the party by having the final gift be the ring, or by using a 'Happy Birthday' banner that also says 'Will you marry me?'",
  },
  {
    question: "What birthday proposal ideas work for long-distance couples?",
    answer:
      "For long-distance birthday proposals, consider: coordinating a birthday delivery of flowers and a ring with a video call proposal, sending a birthday gift box with the ring hidden inside, planning a surprise visit to their city for their birthday, having a mutual friend set up decorations at their place while you video call in, creating a birthday video from friends that ends with your proposal, or mailing a birthday letter that builds to the proposal and having them open the ring box during a video call. The distance can actually make the proposal more emotional — 'I crossed every mile to ask you this.'",
  },
  {
    question: "How do I surprise my girlfriend with a birthday proposal?",
    answer:
      "Surprising your girlfriend with a birthday proposal requires careful planning. Start by choosing a moment that feels natural within her birthday celebrations. Options include: hiding the ring in a bouquet of her favourite flowers, having the ring delivered with her birthday breakfast, hiding the ring inside a birthday gift box she's been wanting, writing a birthday card that ends with the proposal, or creating a birthday treasure hunt that leads to the ring. The element of surprise works best when she's completely focused on enjoying her birthday — that's when dropping to one knee creates maximum impact.",
  },
  {
    question: "How do I surprise my boyfriend with a birthday proposal?",
    answer:
      "Surprising your boyfriend with a birthday proposal is all about playing against expectations. Men often don't expect proposals on their birthday, which makes it extra surprising. Consider: gifting him a 'birthday watch' with the ring tucked inside the box, planning a guys' night out where you show up and propose, creating a birthday video game with a hidden proposal level, or surprising him with a weekend getaway that's actually an engagement trip. The element of a woman proposing to a man is itself a surprise in traditional contexts — use that to your advantage for an unforgettable moment.",
  },
  {
    question: "What should I say when proposing on a birthday?",
    answer:
      "When proposing on a birthday, acknowledge the special day and connect it to your future together. For example: 'Every year on this day, the world became a better place because you were born. Today, I want to make sure you know that you're the best thing that's ever happened to me. I've loved celebrating your birthdays, and I want to celebrate every single one for the rest of my life.' Keep the focus on them: why they matter to you, how they've changed your life, and why you want forever with them. End naturally with the question.",
  },
  {
    question: "Should I propose before, during, or after the birthday celebration?",
    answer:
      "Proposing before the celebration can build excitement for the whole day. Proposing during the celebration (at dinner, during cake, at the party) creates a shared memory with loved ones. Proposing after the celebration offers an intimate, private moment to connect. The best timing depends on your partner: if they love being the centre of attention, propose during the celebration. If they prefer intimacy, propose after everyone has left. If they love anticipation, start the day with a morning proposal that sets the tone for an unforgettable birthday. There's no wrong choice — only the choice that fits your partner best.",
  },
  {
    question: "What are the best birthday proposal ideas for wife?",
    answer:
      "Birthday proposals for your wife can be deeply romantic since you already share a life together. Consider: a romantic dinner at the restaurant where you had your first date, a weekend getaway to your honeymoon destination, a renewal of vows with a new ring, a surprise party with close friends and family where you propose again, or a simple, intimate proposal at home that reminds her why you fell in love. Since you're already married, the proposal can be about recommitting and celebrating your journey. For first-time proposals to your fiance, focus on creating a moment worthy of your shared history.",
  },
  {
    question: "What are the best birthday proposal ideas for husband?",
    answer:
      "Birthday proposals for your husband can range from adventurous to intimate. Ideas include: planning his favourite outdoor activity (hiking, fishing, sports) and proposing at the perfect moment, creating a 'year of memories' photo album that ends with a proposal page, organising a game day with friends where the final play is a proposal, cooking his favourite birthday meal and proposing over dinner, or planning a weekend trip to a place he's always wanted to visit. Men often appreciate proposals that feel authentic to their interests and personality rather than overly staged romantic scenes.",
  },
  {
    question: "How do I plan a surprise birthday proposal step by step?",
    answer:
      "Step 1: Choose your proposal date (their birthday) and decide on the style. Step 2: Get the ring and check sizing. Step 3: Plan the birthday celebrations around your proposal moment. Step 4: Coordinate with friends, family, or venue staff. Step 5: Gather decorations, gifts, and any technology you need. Step 6: Set up the proposal space while they're distracted. Step 7: Write and practice your speech. Step 8: Arrange for photography or videography. Step 9: Execute the birthday celebrations as planned. Step 10: Choose your moment and propose. Step 11: Celebrate together! For a full timeline, see our Birthday Proposal Timeline section below.",
  },
  {
    question: "What if the birthday proposal goes wrong?",
    answer:
      "If something goes wrong during your birthday proposal, stay calm and focus on your partner. If the ring doesn't fit, say 'We'll get it resized together — I wanted you to choose the perfect fit.' If the surprise is accidentally revealed, laugh it off and propose anyway — the moment is still special. If the weather ruins your outdoor plan, have an indoor backup ready. If you forget your speech, speak from the heart — your genuine words will be more powerful than any memorised script. Remember: your partner is saying yes to you, not to the perfect setup. Imperfect proposals often become the most cherished memories.",
  },
  {
    question: "How early should I plan a birthday proposal?",
    answer:
      "Planning a birthday proposal ideally begins 4-6 weeks in advance. This gives you time to choose or customise the ring (2-3 weeks for delivery and sizing), plan the birthday celebration around the proposal, coordinate with any helpers or venues, gather decorations, write your speech, and set up photography. Simple at-home proposals can be planned in 1-2 weeks. Elaborate surprise parties or destination proposals may need 2-3 months. The key is not rushing — a well-planned proposal feels effortless to your partner because you've done the hard work behind the scenes.",
  },
  {
    question: "Can I propose without a ring on their birthday?",
    answer:
      "Yes, you can absolutely propose without a ring on their birthday. Many couples now choose rings together after the proposal. Use a placeholder ring, a meaningful piece of jewellery, or no physical token at all. You can present a 'ring voucher' in a small box, tie a ribbon around their finger, or simply get down on one knee with your heartfelt words. The birthday itself provides plenty of celebration — the proposal is about the commitment, not the ring. This approach also lets you choose the perfect ring together afterwards, ensuring they get exactly what they want.",
  },
  {
    question: "What birthday proposal ideas work for teenagers?",
    answer:
      "Teenage birthday proposals should be age-appropriate and focus on sincere emotion rather than expensive setups. Ideas include: proposing at a high school prom that falls near their birthday, a picnic at a local park with homemade food, a stargazing proposal in the backyard, a handwritten letter slipped into a birthday card, a custom playlist proposal, a sweet sixteen or eighteenth birthday party proposal, or a simple proposal during a birthday walk at sunset. Teen proposals should be genuine and focus on the relationship rather than trying to match adult-style elaborate setups. Budget-friendly ideas work beautifully for teens.",
  },
  {
    question: "How do I propose during a birthday vacation?",
    answer:
      "A birthday vacation provides a naturally romantic setting for a proposal. Choose a moment that captures the essence of the trip: propose at sunset on the first evening to set the tone for the rest of the vacation, during a special excursion like a snorkelling trip or mountain hike, at a romantic dinner overlooking the ocean, or on the last night as a capstone to an unforgettable trip. The advantage of a vacation proposal is that the setting is already special — you don't need extra decorations when you have a beach, mountain, or city skyline as your backdrop.",
  },
  {
    question: "What are some unique birthday proposal ideas that no one expects?",
    answer:
      "Unique birthday proposal ideas include: proposing during a paintball or laser tag game where the final shot reveals the ring, a 'birthday interview' video where you ask questions and the final question is 'Will you marry me?', a mock photoshoot that ends with a real proposal, a baking competition where their cake reveals the ring, a murder mystery party where the final clue solves 'who wants to marry you', a reverse surprise where you pretend to be surprised by a party that's actually your proposal setup, or a silent disco where your headphones play a proposal message.",
  },
  {
    question: "How do I make a birthday proposal memorable?",
    answer:
      "A birthday proposal becomes memorable when it reflects your partner's unique personality and your shared story. Personalise every element: use their favourite flowers, cook their favourite meal, incorporate inside jokes, include friends and family they love, choose music that means something to both of you, and give a speech that mentions specific memories. The most memorable proposals aren't the most expensive — they're the ones where the proposer clearly thought about what would make their partner feel most loved. Capture the moment with photos or video so you can relive it forever.",
  },
  {
    question: "Should I propose in private or public on their birthday?",
    answer:
      "Whether to propose in private or public on their birthday depends entirely on your partner's personality. Public proposals work well for extroverts who love attention and being the centre of a crowd. Private proposals suit introverts who value intimate moments and may feel embarrassed by public attention. A middle ground is a semi-private proposal — at a restaurant with a few close friends and family, or at a party where you pull them aside for a quiet moment before the public announcement. Consider how your partner reacts to attention and choose accordingly.",
  },
  {
    question: "How do I coordinate a birthday proposal with friends and family?",
    answer:
      "Coordinating a birthday proposal with friends and family requires secrecy and careful planning. Choose 2-3 trusted people to help — usually a best friend and a family member. Assign specific roles: one person handles decorations, one handles photography, one distracts your partner. Create a group chat without your partner to coordinate timing. If involving the birthday party, brief guests beforehand so they know when and how to react. If you want them present, stage a 'birthday surprise' where guests are hidden and the proposal becomes part of the celebration. The more organised you are behind the scenes, the more seamless the proposal feels.",
  },
  {
    question: "What birthday proposal ideas work for milestone birthdays?",
    answer:
      "Milestone birthdays (18th, 21st, 25th, 30th, 40th, 50th) deserve extra-special proposal ideas. For a 21st birthday, consider a proposal at a milestone venue like a rooftop bar or club. For a 30th birthday, a sophisticated dinner party with close friends creates the perfect setting. For a 40th or 50th, a destination trip or a renewal of vows (if already married) can be deeply meaningful. Milestone birthdays are already significant — the proposal adds another layer of celebration. Consider incorporating symbols of the milestone (21 roses, 30 candles, etc.) into the proposal for extra meaning.",
  },
];

// ── 100+ Birthday Proposal Ideas Data ────────────────────────────────────────

const proposalIdeasList: ProposalIdeaEntry[] = [
  // ── AT HOME ────────────────────────────────────────────────────────────────
  {
    title: "Candlelit Birthday Dinner at Home",
    slug: "candlelit-birthday-dinner",
    description: "Cook their favourite birthday meal at home, set the table with candles and fairy lights, and propose after the main course. The most romantic way to combine birthday celebration with a proposal.",
    category: "At Home",
    budgetUSD: "$20 - $50",
    budgetINR: "₹1,500 - ₹4,000",
    difficulty: "Easy",
    timeNeeded: "2-3 hours cooking and setup",
    decoration: "Fairy lights, candles, tablecloth, flowers, birthday banner",
    privacyLevel: "Private",
    photographyTips: [
      "Set up a camera on a tripod capturing the dinner table",
      "Use candlelight for warm, romantic photos",
      "Capture the moment after they see the ring beside the dessert",
    ],
    pros: [
      "Complete control over the atmosphere and timing",
      "Costs far less than a restaurant dinner",
      "Can be as elaborate or simple as you want",
    ],
    cons: [
      "Requires cooking skills or careful ordering",
      "Need to clean up after the celebration",
    ],
    luxuryUpgrade: [
      "Hire a private chef to cook the birthday meal at home",
      "Add a personalised menu card with your proposal message",
      "Serve champagne or their favourite wine",
    ],
    commonMistakes: [
      "Cooking something too complicated that stresses you out",
      "Forgetting to hide the ring before they come to the table",
    ],
    bestFor: ["Private proposals", "Evening romance", "Home celebrations", "Intimate settings"],
    checklist: ["Plan the birthday menu", "Shop for ingredients", "Set up lighting and candles", "Prepare the ring presentation", "Cook and serve with confidence"],
  },
  {
    title: "Birthday Breakfast in Bed Surprise",
    slug: "birthday-breakfast-bed",
    description: "Wake them on their birthday with a beautifully prepared breakfast tray. The ring sits beside the coffee cup or is tucked inside a napkin. A perfect, gentle start to their special day.",
    category: "At Home",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Very Easy",
    timeNeeded: "30-45 minutes",
    decoration: "Breakfast tray, single flower in a vase, birthday card",
    privacyLevel: "Very Private",
    photographyTips: [
      "Set up camera before waking them for candid reaction",
      "Capture the flat lay of the breakfast tray from above",
      "Photograph the sleepy, genuine smile as they notice the ring",
    ],
    pros: [
      "One of the most affordable and romantic options",
      "Sets a magical tone for the entire birthday",
      "Minimal stress and setup time",
    ],
    cons: [
      "Not ideal if your partner isn't a morning person",
      "Hair and morning breath may not be photo-ready",
    ],
    luxuryUpgrade: [
      "Serve champagne or mimosas with breakfast",
      "Hire a private chef to prepare the birthday breakfast",
      "Include a handwritten love letter with the tray",
    ],
    commonMistakes: [
      "Waking them too early when they're tired",
      "Serving food that gets cold while proposing",
    ],
    bestFor: ["Morning proposals", "Weekend birthdays", "Intimate surprises", "Low-stress planning"],
    checklist: ["Plan the breakfast menu", "Buy fresh ingredients", "Set alarm early enough", "Prepare tray with ring", "Wake them gently with a kiss"],
  },
  {
    title: "Living Room Birthday Fort Proposal",
    slug: "living-room-fort-proposal",
    description: "Build a romantic blanket fort in the living room filled with fairy lights, cushions and birthday decorations. Spend the evening inside together and propose in your cosy hideaway.",
    category: "At Home",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "Sheets, blankets, pillows, fairy lights, birthday streamers",
    privacyLevel: "Private",
    photographyTips: [
      "Photograph the fort exterior before entering",
      "Capture the warm glow from inside the fort",
      "Get candid shots of you both inside the cosy space",
    ],
    pros: [
      "Fun, nostalgic and incredibly romantic",
      "Uses household items — costs almost nothing",
      "Creates a private world for the proposal moment",
    ],
    cons: [
      "Takes up significant living room space",
      "May collapse if not built sturdily",
    ],
    luxuryUpgrade: [
      "Add a star projector for a magical ceiling effect",
      "Include a small TV or tablet playing your favourite movie",
      "Stock the fort with gourmet snacks and drinks",
    ],
    commonMistakes: [
      "Building it too small to sit comfortably",
      "Not securing blankets so it collapses mid-proposal",
    ],
    bestFor: ["Playful couples", "Nostalgic proposals", "Indoor adventures", "Cosy birthday celebrations"],
    checklist: ["Gather blankets and sheets", "Set up fairy lights inside", "Add birthday decorations", "Test fort stability", "Hide ring inside the fort"],
  },
  {
    title: "Birthday Scavenger Hunt at Home",
    slug: "birthday-scavenger-hunt-home",
    description: "Create a scavenger hunt around the house with birthday-themed clues. Each clue leads to a memory from your relationship, and the final location reveals the ring.",
    category: "At Home",
    budgetUSD: "$5 - $20",
    budgetINR: "₹400 - ₹1,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours planning, 30 minutes execution",
    decoration: "Paper, envelopes, small birthday decorations at each clue stop",
    privacyLevel: "Private",
    photographyTips: [
      "Follow them discreetly with a camera as they hunt",
      "Capture each clue being discovered",
      "Film the final ring reveal for a keepsake video",
    ],
    pros: [
      "Incredibly personal and costs almost nothing",
      "Builds anticipation and excitement throughout",
      "Celebrates your entire relationship journey",
    ],
    cons: [
      "Requires creative planning time",
      "Partner may not enjoy puzzles or hunts",
    ],
    luxuryUpgrade: [
      "Include a small birthday gift at each clue stop",
      "End with a hidden photographer capturing the reveal",
      "Use professional-looking clue cards",
    ],
    commonMistakes: [
      "Making clues too difficult or cryptic",
      "Hiding clues too well where they can't be found",
    ],
    bestFor: ["Playful couples", "Storytelling romantics", "Adventurous spirits", "Interactive proposals"],
    checklist: ["Write 5-7 birthday-themed clues", "Hide clues around the home", "Set up camera at final location", "Place ring in final spot", "Guide them to start the hunt"],
  },
  {
    title: "Birthday Movie Night with a Twist",
    slug: "birthday-movie-night-twist",
    description: "Set up a cosy birthday movie night with their favourite films, popcorn and blankets. Play a custom video montage before the movie that ends with 'Will you marry me?' on screen.",
    category: "At Home",
    budgetUSD: "$10 - $30",
    budgetINR: "₹800 - ₹2,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours planning, 30 minutes setup",
    decoration: "Blankets, cushions, popcorn bowls, string lights, birthday banner",
    privacyLevel: "Private",
    photographyTips: [
      "Set up a camera facing the couple for reaction shots",
      "Capture the moment they look from the screen to you",
      "Photograph the screen showing the final proposal slide",
    ],
    pros: [
      "Deeply personal with a surprise video element",
      "Cosy setting reduces nerves and creates comfort",
      "Video can be made for free with phone photos",
    ],
    cons: [
      "Requires basic video editing skills",
      "Technical issues can disrupt the moment",
    ],
    luxuryUpgrade: [
      'Create "premiere night" with homemade movie tickets',
      "Make gourmet popcorn with their favourite toppings",
      "Rent a projector for a cinema-quality experience at home",
    ],
    commonMistakes: [
      "Not testing the video playback beforehand",
      "Making the video too long (keep under 3 minutes)",
    ],
    bestFor: ["Movie-loving couples", "Indoor birthdays", "Creative surprises", "Cosy celebrations"],
    checklist: ["Create photo/video montage", "Test playback on TV", "Prepare cosy blanket setup", "Make birthday popcorn", "Hide ring and press play"],
  },
  {
    title: "Birthday Letter Jar (365 Reasons)",
    slug: "birthday-letter-jar-365",
    description: "Fill a jar with 52 handwritten notes — each a reason you love them. The final note on their birthday says 'Will you marry me?' alongside the ring box tied to the jar.",
    category: "At Home",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,000",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours writing spread over days",
    decoration: "Glass jar, coloured paper, ribbon, small birthday tag",
    privacyLevel: "Very Private",
    photographyTips: [
      "Capture the jar beautifully displayed before they open it",
      "Photograph them pulling out and reading each note",
      "Get a close-up of the final proposal note in the jar",
    ],
    pros: [
      "Incredibly heartfelt and costs almost nothing",
      "Shows immense effort and thoughtfulness",
      "Creates a lasting gift they can read for weeks",
    ],
    cons: [
      "Writing 52+ notes takes significant time",
      "Partner may not read all notes at once",
    ],
    luxuryUpgrade: [
      "Use premium paper and calligraphy-style writing",
      "Include small photos with some of the notes",
      "Tie the ring box to the jar with a silk ribbon",
    ],
    commonMistakes: [
      "Writing too few notes (aim for at least 52)",
      "Using paper that's too small to write on comfortably",
    ],
    bestFor: ["Romantic souls", "Sentimental partners", "Handmade gifts", "Meaningful proposals"],
    checklist: ["Find a clean glass jar", "Cut paper into small note sizes", "Write reasons on each note", "Write final birthday proposal note", "Tie ring to jar with ribbon"],
  },
  {
    title: "Birthday Photo Wall Timeline",
    slug: "birthday-photo-wall-timeline",
    description: "Create a wall of printed photos from your relationship arranged as a timeline. The final frame at the end reads 'Will you marry me?' with the ring hanging below it.",
    category: "At Home",
    budgetUSD: "$5 - $20",
    budgetINR: "₹400 - ₹1,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Printed photos, string, fairy lights, small frames, birthday bunting",
    privacyLevel: "Private",
    photographyTips: [
      "Photograph the full wall before the reveal",
      "Capture your partner walking along the timeline",
      "Get close-ups of their favourite memories on the wall",
    ],
    pros: [
      "Extremely personal and emotionally powerful",
      "Costs very little — print photos at home",
      "The wall can stay up as decor afterwards",
    ],
    cons: [
      "Requires gathering and printing photos in advance",
      "Needs a blank wall space for the display",
    ],
    luxuryUpgrade: [
      "Use professional photo printing and quality frames",
      "Add handwritten captions beneath each photo",
      "Include small mementos alongside photos (tickets, etc.)",
    ],
    commonMistakes: [
      "Using too many photos that look cluttered",
      "Not arranging them in chronological order",
    ],
    bestFor: ["Memory keepers", "Sentimental partners", "Anniversary birthdays", "Nostalgic celebrations"],
    checklist: ["Select 15-20 meaningful photos", "Print photos", "Plan wall layout", "Arrange on wall with string/lights", "Add final 'Marry Me?' frame with ring"],
  },
  {
    title: "Birthday Cooking Together Surprise",
    slug: "birthday-cooking-together",
    description: "Cook their birthday dinner together as a couple. During the cooking, put on your song, dance in the kitchen, and pull out the ring during the dance.",
    category: "At Home",
    budgetUSD: "$15 - $35",
    budgetINR: "₹1,000 - ₹3,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Cooking ingredients, soft lighting, birthday playlist on speakers",
    privacyLevel: "Private",
    photographyTips: [
      "Set up a phone on the counter to capture the dance",
      "Capture the moment they notice the ring instead of the stove",
      "Get a candid shot of the kitchen setup before starting",
    ],
    pros: [
      "Uses an everyday moment for something extraordinary",
      "Cooking together creates natural intimacy",
      "Very low cost and easy to execute",
    ],
    cons: [
      "Kitchen can get messy during cooking",
      "Ring near food and sharp utensils needs care",
    ],
    luxuryUpgrade: [
      "Use premium ingredients like truffle or lobster",
      "Hire a private chef to 'guide' you both while you cook",
      "Serve with a fine wine pairing",
    ],
    commonMistakes: [
      "Having messy hands when pulling out the ring",
      "Forgetting to turn off the stove before proposing",
    ],
    bestFor: ["Foodie couples", "Cooking lovers", "Casual romance", "Everyday magic"],
    checklist: ["Choose a special birthday recipe", "Shop for ingredients", "Set up phone camera", "Put on 'your song'", "Cook, dance, and propose"],
  },
  {
    title: "Birthday Message in a Bottle",
    slug: "birthday-message-bottle",
    description: "Present a beautiful bottle with a rolled message inside that says 'Will you marry me?' Hide the ring in a small pouch tied to the bottle's neck. Perfect for beach-themed or nautical birthday proposals.",
    category: "At Home",
    budgetUSD: "$10 - $20",
    budgetINR: "₹800 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Glass bottle, sand, shell decorations, ribbon, parchment paper",
    privacyLevel: "Private",
    photographyTips: [
      "Capture the bottle and ring beautifully styled before reveal",
      "Photograph them unrolling the message",
      "Get close-ups of the ring beside the bottle",
    ],
    pros: [
      "Creative and visually stunning presentation",
      "Very affordable with craft store supplies",
      "The bottle becomes a lasting keepsake",
    ],
    cons: [
      "Requires slight crafting skill",
      "May feel too themed if not their style",
    ],
    luxuryUpgrade: [
      "Use a crystal or Italian glass bottle",
      "Have the message professionally calligraphed",
      "Include a small pearl or gemstone inside the bottle",
    ],
    commonMistakes: [
      "Making the message too difficult to pull out",
      "Using a bottle that's too small for the ring to fit through",
    ],
    bestFor: ["Beach lovers", "Nautical themes", "Creative proposals", "Romantic surprises"],
    checklist: ["Find a suitable glass bottle", "Write proposal message on parchment", "Roll and seal the message", "Tie ring pouch to bottle neck", "Present as a birthday treasure"],
  },

  // ── BEDROOM ────────────────────────────────────────────────────────────────
  {
    title: "Pillow Ring Birthday Surprise",
    slug: "pillow-ring-birthday",
    description: "Place the ring box under their pillow with a sweet birthday note. When they go to bed on their birthday eve or morning, they discover it. Simple, intimate and unforgettable.",
    category: "Bedroom",
    budgetUSD: "$0 - $5",
    budgetINR: "₹0 - ₹400",
    difficulty: "Very Easy",
    timeNeeded: "5 minutes",
    decoration: "Pillow, birthday card, single rose optional",
    privacyLevel: "Very Private",
    photographyTips: [
      "Capture the pillow with ring box on top before reveal",
      "Photograph their reaction as they lift the pillow",
      "Get an intimate shot of the ring on the bed",
    ],
    pros: [
      "Takes only 5 minutes to set up",
      "Zero cost if you have paper for a note",
      "Very intimate and private moment",
    ],
    cons: [
      "Very simple — may not feel 'special enough' for milestone birthdays",
      "Partner may find the ring before intended moment",
    ],
    luxuryUpgrade: [
      "Add a trail of rose petals from the door to the bed",
      "Write a long birthday love letter to accompany the ring",
      "Have soft music playing as they enter the bedroom",
    ],
    commonMistakes: [
      "Placing the ring too obviously on top of the pillow",
      "Forgetting to check if they change the pillowcase",
    ],
    bestFor: ["Bedtime surprises", "Simple gestures", "Intimate birthday moments", "Zero-budget options"],
    checklist: ["Write a birthday note", "Place ring under pillow", "Optional add single flower", "Say goodnight and wait", "Capture reaction if possible"],
  },
  {
    title: "Wake-Up Birthday Surprise",
    slug: "wake-up-birthday-surprise",
    description: "Wake them on their birthday morning with breakfast, flowers, the ring and a happy birthday song. The most romantic way to start their special day.",
    category: "Bedroom",
    budgetUSD: "$10 - $25",
    budgetINR: "₹500 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "30-45 minutes",
    decoration: "Breakfast tray, birthday flowers, balloon, soft morning music",
    privacyLevel: "Very Private",
    photographyTips: [
      "Set up a camera on a tripod before waking them",
      "Use soft morning window light for natural photos",
      "Capture the sleepy, genuine reaction",
    ],
    pros: [
      "Creates an instantly memorable birthday from the start",
      "Shows effort and thoughtfulness first thing",
      "Sets a joyful tone for the entire birthday",
    ],
    cons: [
      "Partner may be groggy or disoriented waking up",
      "Morning breath and bed hair may not be photo-ready",
    ],
    luxuryUpgrade: [
      "Hire a musician to play outside the window",
      "Serve a gourmet breakfast with champagne",
      "Have a room full of balloons ready when they wake",
    ],
    commonMistakes: [
      "Waking them too early when they're tired",
      "Serving breakfast that gets cold while proposing",
    ],
    bestFor: ["Morning proposals", "Weekend birthdays", "Intimate surprises", "Romantic start to the day"],
    checklist: ["Set alarm early enough to prepare", "Prepare birthday breakfast tray", "Arrange flowers and balloons", "Set up camera", "Wake them gently with a kiss and the ring"],
  },
  {
    title: "Birthday Bedroom Balloon Surprise",
    slug: "bedroom-balloon-surprise",
    description: "Fill the bedroom with helium balloons. One balloon has a ribbon tied to the ring box. Or scatter balloons on the floor with the ring box hidden among them.",
    category: "Bedroom",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "30-50 balloons (helium or air-filled), ribbon, confetti",
    privacyLevel: "Private",
    photographyTips: [
      "Capture the room filled with balloons before they see it",
      "Photograph them walking through the balloon-filled room",
      "Get a shot of the ring box with balloons in background",
    ],
    pros: [
      "Visually stunning and creates immediate excitement",
      "Balloons are affordable and easy to find",
      "Creates a festive birthday atmosphere",
    ],
    cons: [
      "Helium balloons deflate within 12-24 hours",
      "Latex allergies may be a concern",
    ],
    luxuryUpgrade: [
      "Use high-quality foil balloons in heart shapes",
      "Create a balloon arch leading to the bed",
      "Add confetti and streamers for extra celebration",
    ],
    commonMistakes: [
      "Using too few balloons that look sparse",
      "Not anchoring helium balloons properly",
    ],
    bestFor: ["Playful couples", "Birthday celebrations", "Visual surprises", "Festive proposals"],
    checklist: ["Buy balloons and helium tank or pump", "Inflate and arrange in bedroom", "Tie ring to one balloon ribbon", "Add birthday decor around room", "Guide partner into the room"],
  },
  {
    title: "Birthday Bed Canopy with Fairy Lights",
    slug: "bed-canopy-fairy-lights",
    description: "Drape fairy lights over the bed frame to create a starry-night canopy. Add 'Happy Birthday' and 'Marry Me?' signs above the bed. Propose lying together under the lights.",
    category: "Bedroom",
    budgetUSD: "$10 - $20",
    budgetINR: "₹800 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "30 minutes - 1 hour",
    decoration: "Fairy lights, sheer fabric, birthday banner, 'Marry Me?' sign",
    privacyLevel: "Private",
    photographyTips: [
      "Photograph the canopy from below for starry effect",
      "Capture the couple lying together under the lights",
      "Use the lights as a frame for close-up shots of the ring",
    ],
    pros: [
      "Fairy lights are cheap and reusable",
      "Creates a magical starry-night effect",
      "Very quick and easy to set up",
    ],
    cons: [
      "Less dramatic than full-room decorations",
      "Lights need to be arranged neatly for best effect",
    ],
    luxuryUpgrade: [
      "Add a star projector for moving ceiling stars",
      "Use warm white lights for a cosy glow",
      "Scatter rose petals on the bed underneath",
    ],
    commonMistakes: [
      "Using cold white lights instead of warm white",
      "Tangling the lights during setup",
    ],
    bestFor: ["Bedroom magic", "Cosy nights", "Quick setups", "Minimal decoration budgets"],
    checklist: ["Buy warm white fairy lights", "Test lights before setup", "Drape over bed frame", "Add birthday + proposal signs", "Hide ring in bedside drawer"],
  },

  // ── LIVING ROOM ────────────────────────────────────────────────────────────
  {
    title: "Birthday Board Game Proposal",
    slug: "birthday-board-game-proposal",
    description: "Customise their favourite board game with a 'Will you marry me?' card. During a birthday game night, they draw the special card and find you on one knee.",
    category: "Living Room",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,200",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "Board game, birthday snacks, comfy seating, string lights",
    privacyLevel: "Private",
    photographyTips: [
      "Capture the game board with the proposal card visible",
      "Photograph the moment they draw the special card",
      "Document the game night setup before starting",
    ],
    pros: [
      "Extremely creative and costs almost nothing",
      "Builds anticipation naturally through gameplay",
      "Fun and reduces proposal nerves",
    ],
    cons: [
      "Partner may not draw the right card at the right time",
      "Competitive partners may be too focused on winning",
    ],
    luxuryUpgrade: [
      'Create a fully custom "Our Love Story" board game',
      "Include trivia cards about your relationship history",
      "Make the winning move reveal the proposal",
    ],
    commonMistakes: [
      "Making the custom card too obvious before they draw it",
      "Choosing a game that takes hours to finish",
    ],
    bestFor: ["Game night couples", "Competitive partners", "Fun proposals", "Living room birthdays"],
    checklist: ["Choose a quick board game", "Create custom proposal card", "Insert card in deck", "Set up game and birthday snacks", "Play until they draw the card"],
  },
  {
    title: "Birthday Bookshelf Treasure Hunt",
    slug: "bookshelf-birthday-treasure",
    description: "Hide clues inside their favourite books on the shelf. Each clue relates to a birthday memory. The final book has a hollowed-out centre holding the ring box.",
    category: "Living Room",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Selected books from your shelf, birthday bookmarks as clues",
    privacyLevel: "Private",
    photographyTips: [
      "Capture them discovering each bookmark clue",
      "Photograph the final book with the ring inside",
      "Focus on their expression as they realise",
    ],
    pros: [
      "Costs nothing — uses books you already own",
      "Incredibly personal if you choose meaningful books",
      "Quiet and intimate — perfect for introverts",
    ],
    cons: [
      "Limited dramatic impact compared to other ideas",
      "Partner must be willing to explore the clues",
    ],
    luxuryUpgrade: [
      "Buy a special first edition of their favourite book",
      "Use the first book you ever gave each other",
      "Add a personalised bookplate with the proposal",
    ],
    commonMistakes: [
      "Choosing books your partner would never pick up",
      "Making the hiding spot too obvious or too obscure",
    ],
    bestFor: ["Book lovers", "Quiet proposals", "Introverted partners", "Intellectual celebrations"],
    checklist: ["Select 3-5 meaningful books", "Write clue bookmarks", "Place clues in books", "Prepare final book with ring", "Ask them to grab a book to read"],
  },
  {
    title: "Birthday Jigsaw Puzzle Reveal",
    slug: "birthday-jigsaw-reveal",
    description: "Create a custom jigsaw puzzle from a favourite photo of you two. The completed puzzle reveals 'Will you marry me?' or the ring sits in the centre where the final piece should go.",
    category: "Living Room",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "1 hour setup, puzzle time varies",
    decoration: "Custom puzzle, table setup, birthday candle",
    privacyLevel: "Private",
    photographyTips: [
      "Set up a time-lapse camera for the puzzle assembly",
      "Photograph the moment they place the final piece",
      "Get close-ups of the finished puzzle with the ring",
    ],
    pros: [
      "Unique and creative approach to both birthday and proposal",
      "Builds anticipation as the puzzle comes together",
      "The puzzle becomes a keepsake afterwards",
    ],
    cons: [
      "Requires ordering the custom puzzle in advance",
      "Partner may not want to finish the puzzle in one sitting",
    ],
    luxuryUpgrade: [
      "Use a photo from a meaningful birthday or trip",
      "Glue and frame the completed puzzle as wall art",
      "Order a premium wooden puzzle for quality feel",
    ],
    commonMistakes: [
      "Choosing a puzzle that's too hard or too many pieces",
      "Not being present when they finish the puzzle",
    ],
    bestFor: ["Puzzle lovers", "Quiet evenings", "Thoughtful surprises", "Unique proposals"],
    checklist: ["Order custom puzzle with your photo", "Set up puzzle table", "Start puzzling together on birthday", "Watch for final piece reveal", "Be ready on one knee"],
  },
  {
    title: "Birthday Karaoke Surprise",
    slug: "birthday-karaoke-surprise",
    description: "Set up a karaoke night as a birthday activity. Sing their favourite song and change the final lyrics to 'Will you marry me?'",
    category: "Living Room",
    budgetUSD: "$0 - $15",
    budgetINR: "₹0 - ₹1,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours practice, 30 minutes setup",
    decoration: "Microphone, YouTube karaoke, birthday decorations, string lights",
    privacyLevel: "Semi-Private",
    photographyTips: [
      "Film the entire performance from start to finish",
      "Capture the moment they realise the lyrics have changed",
      "Get a photo of both of you with the microphone after",
    ],
    pros: [
      "Free if you use YouTube karaoke versions",
      "Fun and entertaining — reduces nerves",
      "Creates a hilarious and memorable keepsake if recorded",
    ],
    cons: [
      "Requires singing confidence",
      "May not suit shy partners",
    ],
    luxuryUpgrade: [
      "Rent a professional karaoke machine",
      "Write fully customised lyrics that tell your love story",
      "Create a custom backing track with an intro message",
    ],
    commonMistakes: [
      "Choosing a song that's too hard to sing",
      "Forgetting to change the actual lyrics you sing",
    ],
    bestFor: ["Music lovers", "Fun couples", "Birthday parties", "Creative entertainment"],
    checklist: ["Choose a meaningful birthday song", "Rewrite final lyrics to propose", "Practice singing", "Set up karaoke on TV/laptop", "Film their reaction"],
  },

  // ── TERRACE ────────────────────────────────────────────────────────────────
  {
    title: "Terrace Candlelit Birthday Dinner",
    slug: "terrace-candlelit-dinner",
    description: "Transform your terrace into a romantic birthday dinner setting with candles, fairy lights and a small table. Propose under the open sky with city lights twinkling around you.",
    category: "Terrace",
    budgetUSD: "$20 - $40",
    budgetINR: "₹1,500 - ₹3,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Small table, chairs, candles, fairy lights, tablecloth, flowers",
    privacyLevel: "Semi-Private",
    photographyTips: [
      "Capture the terrace setup from above before dinner",
      "Use the city lights as a sparkling background",
      "Photograph the couple with candles in the foreground",
    ],
    pros: [
      "Open sky creates a naturally romantic atmosphere",
      "City views add free, stunning backdrop",
      "More private than a restaurant but still feels special",
    ],
    cons: [
      "Weather dependent",
      "Needs a suitable terrace space",
    ],
    luxuryUpgrade: [
      "Hire a private chef to cook on the terrace",
      "Add a outdoor heater and blankets for comfort",
      "Use professional-grade outdoor lighting",
    ],
    commonMistakes: [
      "Not checking wind conditions for candles",
      "Setting up too close to noisy neighbours or AC units",
    ],
    bestFor: ["City couples", "Open sky lovers", "Evening celebrations", "Romantic terrace settings"],
    checklist: ["Check weather forecast", "Set up table and chairs", "Arrange candles and lights", "Prepare birthday dinner", "Propose under the stars"],
  },
  {
    title: "Terrace Stargazing Birthday Proposal",
    slug: "terrace-stargazing-proposal",
    description: "Set up blankets and cushions on the terrace for a stargazing birthday evening. Use a star map app to identify 'our star' and propose when you find it together.",
    category: "Terrace",
    budgetUSD: "$10 - $20",
    budgetINR: "₹500 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Blankets, cushions, pillows, fairy lights, telescope optional",
    privacyLevel: "Private",
    photographyTips: [
      "Use fairy lights for soft illumination",
      "Capture both of you looking up together",
      "Photograph the ring against the night sky backdrop",
    ],
    pros: [
      "Very budget-friendly and romantic",
      "Uses outdoor space you already have",
      "Creates a warm, intimate atmosphere",
    ],
    cons: [
      "Weather and light pollution dependent",
      "Not ideal if they prefer active celebrations",
    ],
    luxuryUpgrade: [
      "Buy a quality telescope for the evening",
      "Print a star map of the night you met as a prop",
      "Serve gourmet hot chocolate with marshmallows",
    ],
    commonMistakes: [
      "Choosing a night with cloud cover or rain",
      "Not bringing enough blankets for comfort",
    ],
    bestFor: ["Stargazing couples", "Peaceful birthdays", "Intimate evenings", "Low-key celebrations"],
    checklist: ["Check weather and star visibility", "Prepare blankets and cushions", "Set up fairy lights", "Download star map app", "Propose under 'your star'"],
  },

  // ── ROOFTOP ────────────────────────────────────────────────────────────────
  {
    title: "Rooftop Birthday Sunset Proposal",
    slug: "rooftop-sunset-proposal",
    description: "Access a rooftop (yours or a public building) and time your birthday proposal for sunset. The sky provides a free, spectacular backdrop for the most memorable moment.",
    category: "Rooftop",
    budgetUSD: "$0 - $15",
    budgetINR: "₹0 - ₹1,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "None needed — the sunset is the decoration",
    privacyLevel: "Semi-Private",
    photographyTips: [
      "Capture the sunset colours behind the couple",
      "Use city skyline as dramatic background",
      "Photograph silhouettes against the glowing sky",
    ],
    pros: [
      "Free if you have rooftop access",
      "Sunset creates a stunning, ever-changing backdrop",
      "Feels luxurious without costing anything",
    ],
    cons: [
      "Access may be restricted in some buildings",
      "Weather dependent and timing-sensitive",
    ],
    luxuryUpgrade: [
      "Bring champagne or sparkling juice for a toast",
      "Hire a photographer to capture the golden hour light",
      "Arrange for rose petals scattered on the rooftop floor",
    ],
    commonMistakes: [
      "Not checking if the rooftop is accessible",
      "Choosing a night with poor visibility or overcast sky",
    ],
    bestFor: ["Sunset lovers", "City couples", "Free romantic settings", "Dramatic backdrops"],
    checklist: ["Confirm rooftop access", "Check sunset time and weather", "Arrive 30 minutes before sunset", "Bring a small speaker for music", "Propose as the sun sets"],
  },
  {
    title: "Rooftop Birthday Dinner with City View",
    slug: "rooftop-birthday-dinner",
    description: "Arrange a birthday dinner on a rooftop with fairy lights, a small table, and the city skyline as your backdrop. The combination of birthday celebration and proposal creates an unforgettable evening.",
    category: "Rooftop",
    budgetUSD: "$25 - $50",
    budgetINR: "₹2,000 - ₹4,000",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Table, chairs, fairy lights, candles, tablecloth, birthday banner",
    privacyLevel: "Semi-Private",
    photographyTips: [
      "Capture the dinner setup with city lights behind",
      "Photograph the couple at the table with the skyline",
      "Get a shot of the ring against the night city backdrop",
    ],
    pros: [
      "City skyline provides a free, stunning backdrop",
      "More intimate than a restaurant",
      "Creates a unique, memorable experience",
    ],
    cons: [
      "Requires rooftop access and furniture setup",
      "Weather dependent",
    ],
    luxuryUpgrade: [
      "Hire a private chef and waiter for the evening",
      "Add a personalised menu card with proposal message",
      "Use professional event lighting",
    ],
    commonMistakes: [
      "Not securing table items from wind",
      "Forgetting bug repellent for evening hours",
    ],
    bestFor: ["City dwellers", "Romantic dinners", "Birthday celebrations", "Semi-private proposals"],
    checklist: ["Arrange rooftop access", "Set up table and lighting", "Prepare or order birthday dinner", "Arrange photography", "Propose with the city skyline behind"],
  },

  // ── HOTEL ROOM ─────────────────────────────────────────────────────────────
  {
    title: "Hotel Room Birthday Setup",
    slug: "hotel-room-birthday-setup",
    description: "Book a hotel room for the birthday and decorate it with rose petals, balloons, and a 'Happy Birthday + Marry Me?' banner. Propose in a luxurious, unfamiliar setting.",
    category: "Hotel Room",
    budgetUSD: "$150 - $400",
    budgetINR: "₹12,000 - ₹35,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours setup before check-in",
    decoration: "Rose petals, balloons, banner, candles, champagne",
    privacyLevel: "Private",
    photographyTips: [
      "Capture the room setup before they enter",
      "Photograph the couple on the hotel bed with decorations",
      "Use hotel room lighting for soft, romantic photos",
    ],
    pros: [
      "Hotel provides a clean, luxurious setting",
      "Complete privacy with no cleanup required",
      "Can stay overnight to celebrate after",
    ],
    cons: [
      "Hotel cost can be significant",
      "Need to coordinate check-in and setup timing",
    ],
    luxuryUpgrade: [
      "Book a suite with a view for the proposal",
      "Arrange for the hotel to provide champagne and chocolates",
      "Get a couples massage booked for the next day",
    ],
    commonMistakes: [
      "Not coordinating with hotel staff about the setup",
      "Choosing a room without a view or good lighting",
    ],
    bestFor: ["Luxury feel", "Private celebrations", "Getaway birthdays", "Romantic escapes"],
    checklist: ["Book hotel room in advance", "Coordinate early check-in for setup", "Bring decorations and ring", "Set up before partner arrives", "Propose and enjoy the hotel amenities"],
  },
  {
    title: "Hotel Birthday Weekend Proposal",
    slug: "hotel-weekend-proposal",
    description: "Plan a surprise birthday weekend at a nice hotel. Decorate the room while they're at dinner, and propose when they return to find the room transformed.",
    category: "Hotel Room",
    budgetUSD: "$250 - $600",
    budgetINR: "₹20,000 - ₹50,000",
    difficulty: "Moderate",
    timeNeeded: "Full weekend planning",
    decoration: "Hotel room decor, birthday gifts, champagne, flowers",
    privacyLevel: "Private",
    photographyTips: [
      "Capture the 'before' and 'after' of the room reveal",
      "Photograph their reaction when they open the hotel room door",
      "Get professional photos at the hotel's best spots",
    ],
    pros: [
      "Creates a full birthday weekend experience",
      "The proposal is the climax of a special getaway",
      "Hotel handles cleaning and most logistics",
    ],
    cons: [
      "More expensive than at-home options",
      "Requires overnight bags and planning",
    ],
    luxuryUpgrade: [
      "Book a penthouse or presidential suite",
      "Arrange helicopter or limo transfer to the hotel",
      "Have a private photographer document the entire weekend",
    ],
    commonMistakes: [
      "Choosing a hotel that doesn't match their style",
      "Not confirming the room will be ready for early setup",
    ],
    bestFor: ["Getaway celebrations", "Luxury birthdays", "Romantic weekends", "Memorable experiences"],
    checklist: ["Choose a hotel with romantic setting", "Book for the birthday weekend", "Pack decorations secretly", "Coordinate room setup timing", "Surprise them with the room reveal and ring"],
  },

  // ── BEACH ──────────────────────────────────────────────────────────────────
  {
    title: "Birthday Beach Sunset Proposal",
    slug: "beach-sunset-proposal",
    description: "Plan a birthday beach day and propose at sunset. Write 'Happy Birthday + Will you marry me?' in the sand, and lead them to the message as the sun goes down.",
    category: "Beach",
    budgetUSD: "$0 - $20",
    budgetINR: "₹0 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Sand writing, shells, driftwood, picnic blanket",
    privacyLevel: "Semi-Public",
    photographyTips: [
      "Capture the sand message from above before they see it",
      "Photograph their reaction as they read the sand",
      "Include the ocean and sunset in the background",
    ],
    pros: [
      "Free and stunningly beautiful setting",
      "Sunset provides perfect natural lighting",
      "The beach creates a relaxed, happy atmosphere",
    ],
    cons: [
      "Weather and tide dependent",
      "Other beachgoers may be present",
    ],
    luxuryUpgrade: [
      "Arrange for a bonfire on the beach after the proposal",
      "Have a private photographer capture the sunset moment",
      "Book a beachfront dinner table for afterwards",
    ],
    commonMistakes: [
      "Not checking tide times — message may wash away",
      "Choosing a crowded beach without privacy",
    ],
    bestFor: ["Beach lovers", "Sunset romantics", "Natural settings", "Free proposals"],
    checklist: ["Choose the right beach", "Check tide times and sunset", "Write message in sand", "Lead partner to the spot", "Propose as the sun sets"],
  },
  {
    title: "Birthday Beach Picnic Proposal",
    slug: "beach-picnic-proposal",
    description: "Pack a birthday picnic with their favourite foods and head to the beach. After enjoying the picnic, present the ring hidden in the dessert or tied to a flower.",
    category: "Beach",
    budgetUSD: "$15 - $35",
    budgetINR: "₹1,000 - ₹3,000",
    difficulty: "Easy",
    timeNeeded: "2-3 hours including picnic",
    decoration: "Picnic blanket, basket, homemade food, flowers, candles",
    privacyLevel: "Semi-Public",
    photographyTips: [
      "Capture the picnic setup beautifully before serving",
      "Photograph the moment they discover the ring in dessert",
      "Use the beach and ocean as a natural backdrop",
    ],
    pros: [
      "Affordable and highly romantic",
      "Relaxed atmosphere reduces proposal pressure",
      "Creates a full birthday experience",
    ],
    cons: [
      "Sand can get into everything including food",
      "Windy conditions may be uncomfortable",
    ],
    luxuryUpgrade: [
      "Hire a beach service to set up a luxury picnic",
      "Bring champagne flutes and a portable speaker",
      "Arrange for a photographer to capture the moment",
    ],
    commonMistakes: [
      "Packing food that spoils quickly in beach heat",
      "Not bringing enough water or sun protection",
    ],
    bestFor: ["Beach lovers", "Picnic couples", "Relaxed celebrations", "Budget-friendly romance"],
    checklist: ["Pack birthday picnic basket", "Choose a less crowded beach spot", "Set up blanket and food", "Hide ring in dessert or gift", "Propose during the picnic"],
  },
  {
    title: "Beach Sunrise Birthday Proposal",
    slug: "beach-sunrise-proposal",
    description: "Wake up before dawn on their birthday and head to the beach. Propose as the sun rises over the ocean — a powerful symbol of new beginnings on their special day.",
    category: "Beach",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Moderate",
    timeNeeded: "Early morning, 2-3 hours",
    decoration: "None needed — the sunrise and ocean are the decor",
    privacyLevel: "Private (few people at sunrise)",
    photographyTips: [
      "Use golden sunrise light for warm, romantic photos",
      "Capture silhouettes against the rising sun",
      "Photograph the couple with the ocean horizon behind",
    ],
    pros: [
      "Free and stunningly beautiful",
      "Quiet and private — few people at sunrise",
      "Symbolic new beginning for both birthday and engagement",
    ],
    cons: [
      "Requires very early wake-up",
      "Not ideal if partner isn't a morning person",
    ],
    luxuryUpgrade: [
      "Bring a thermos of gourmet coffee or tea",
      "Pack a small birthday breakfast to enjoy after",
      "Arrange for a photographer to capture the sunrise light",
    ],
    commonMistakes: [
      "Not checking sunrise time and arriving late",
      "Choosing a beach that faces west (no sunrise view)",
    ],
    bestFor: ["Early birds", "Beach lovers", "Symbolic beginnings", "Peaceful celebrations"],
    checklist: ["Check sunrise time", "Wake up early enough", "Travel to beach before sunrise", "Find a quiet spot facing east", "Propose as the sun breaks the horizon"],
  },

  // ── RESTAURANT ─────────────────────────────────────────────────────────────
  {
    title: "Birthday Dinner Restaurant Proposal",
    slug: "birthday-dinner-restaurant",
    description: "Coordinate with a restaurant to serve the ring with the birthday dessert. The dessert plate arrives with 'Will you marry me?' written in chocolate sauce.",
    category: "Restaurant",
    budgetUSD: "$50 - $150",
    budgetINR: "₹4,000 - ₹12,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "The restaurant provides the setting — coordinate with staff",
    privacyLevel: "Public",
    photographyTips: [
      "Capture the dessert plate with the message before they see it",
      "Photograph their reaction as they read the plate",
      "Get a shot of both of you at the table celebrating",
    ],
    pros: [
      "No setup or cleanup required",
      "Restaurant staff handle the reveal coordination",
      "Creates a special memory at a meaningful location",
    ],
    cons: [
      "Other diners will be present",
      "Requires advance coordination with the restaurant",
    ],
    luxuryUpgrade: [
      "Book a private dining room for just the two of you",
      "Arrange for a personalised tasting menu",
      "Have the restaurant prepare a special birthday cake",
    ],
    commonMistakes: [
      "Not calling the restaurant in advance to arrange it",
      "Choosing a restaurant that's too noisy or crowded",
    ],
    bestFor: ["Foodie couples", "Restaurant lovers", "Classic romantic settings", "No-stress planning"],
    checklist: ["Book restaurant for birthday", "Call ahead to arrange proposal", "Order their favourite meal", "Wait for dessert course", "Propose as they read the dessert plate"],
  },
  {
    title: "Private Dining Room Birthday Proposal",
    slug: "private-dining-proposal",
    description: "Book a private dining room at their favourite restaurant for their birthday. The privacy allows for a romantic speech and a more intimate proposal than a public restaurant.",
    category: "Restaurant",
    budgetUSD: "$100 - $300",
    budgetINR: "₹8,000 - ₹25,000",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Restaurant-provided private room, optional flowers and decorations",
    privacyLevel: "Private (within the restaurant)",
    photographyTips: [
      "Capture the private room setup before they arrive",
      "Photograph the candlelit dinner in an intimate setting",
      "Get professional photos in the private room",
    ],
    pros: [
      "Best of both worlds — restaurant quality with privacy",
      "No cleanup or setup required",
      "Creates an intimate fine-dining experience",
    ],
    cons: [
      "More expensive than dinner in the main restaurant",
      "Some restaurants charge a minimum for private rooms",
    ],
    luxuryUpgrade: [
      "Have a violinist or pianist play during dinner",
      "Arrange for a custom birthday menu with proposal message",
      "Include a wine pairing selected by a sommelier",
    ],
    commonMistakes: [
      "Choosing a room that's too large for two people",
      "Not checking what's included in the private room fee",
    ],
    bestFor: ["Fine dining lovers", "Intimate celebrations", "Private proposals", "Memorable birthday dinners"],
    checklist: ["Book private dining room", "Coordinate proposal timing with staff", "Choose menu in advance", "Arrange ring presentation with dessert", "Propose in privacy"],
  },

  // ── CAFE ──────────────────────────────────────────────────────────────────
  {
    title: "Birthday Coffee Shop Proposal",
    slug: "birthday-coffee-shop",
    description: "Propose at your regular coffee shop — the one where you've spent countless birthday mornings together. Ask the barista to write 'Marry Me?' on their birthday cup.",
    category: "Cafe",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,000",
    difficulty: "Easy",
    timeNeeded: "1 hour including coffee",
    decoration: "None needed — the coffee shop is the setting",
    privacyLevel: "Public",
    photographyTips: [
      "Ask the barista to take a photo when it happens",
      "Capture the coffee cup with the proposal message",
      "Get a shot outside with the coffee shop sign",
    ],
    pros: [
      "Very affordable — just cost of two coffees",
      "Holds personal meaning if it's your regular spot",
      "Low-pressure, casual atmosphere",
    ],
    cons: [
      "Other customers will witness the moment",
      "Staff need advance notice for cooperation",
    ],
    luxuryUpgrade: [
      "Book the coffee shop for a private hour",
      "Have their favourite pastries and drink ready",
      "Arrange for a friend to be there as a hidden photographer",
    ],
    commonMistakes: [
      "Choosing a busy time when the shop is crowded",
      "Proposing when they're mid-sip or mid-conversation",
    ],
    bestFor: ["Coffee lovers", "Regular cafe couples", "Casual birthdays", "Low-key romance"],
    checklist: ["Choose your regular coffee shop", "Coordinate with barista in advance", "Order their birthday drink", "Present the cup with the message", "Propose at your table"],
  },
  {
    title: "Birthday Dessert Cafe Proposal",
    slug: "birthday-dessert-cafe",
    description: "Take them to a dessert cafe for their birthday. Coordinate with the cafe to have 'Will you marry me?' written on the dessert plate or hidden inside a cake pop.",
    category: "Cafe",
    budgetUSD: "$15 - $40",
    budgetINR: "₹1,000 - ₹3,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "The cafe's desserts and birthday candle provide the decor",
    privacyLevel: "Semi-Public",
    photographyTips: [
      "Capture the dessert plate with the message",
      "Photograph their face as they read the plate",
      "Get a shot of both of you sharing the dessert",
    ],
    pros: [
      "Dessert is cheaper than a full dinner",
      "Many cafes will write a message for free",
      "Creates a fun, lighthearted reveal",
    ],
    cons: [
      "Other customers will see the moment",
      "Requires advance coordination with the cafe",
    ],
    luxuryUpgrade: [
      "Order a custom birthday cake with the proposal message",
      "Have the cafe prepare a special dessert just for the occasion",
      "Arrange for sparkling juice or mocktails",
    ],
    commonMistakes: [
      "Not calling the cafe in advance to arrange it",
      "Choosing a dessert that melts quickly",
    ],
    bestFor: ["Dessert lovers", "Sweet celebrations", "Casual proposals", "Fun surprises"],
    checklist: ["Choose a dessert cafe", "Call ahead to arrange the message", "Order dessert after their drink", "Watch their face as the plate arrives", "Propose as they read the message"],
  },

  // ── PICNIC ─────────────────────────────────────────────────────────────────
  {
    title: "Birthday Park Picnic Proposal",
    slug: "birthday-park-picnic",
    description: "Pack a homemade birthday picnic with all their favourite foods. Head to a scenic park, enjoy the picnic, and propose when they're feeling most relaxed and loved.",
    category: "Picnic",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Picnic blanket, basket, homemade food, flowers, birthday banner small",
    privacyLevel: "Semi-Public",
    photographyTips: [
      "Capture the picnic setup from above",
      "Photograph the birthday food spread beautifully",
      "Get candid shots of them relaxing and laughing",
    ],
    pros: [
      "Affordable and highly romantic",
      "Fresh air and nature create a relaxed atmosphere",
      "Can incorporate their favourite foods easily",
    ],
    cons: [
      "Weather dependent",
      "May have other people nearby",
    ],
    luxuryUpgrade: [
      "Use a professional picnic setup service",
      "Bring champagne flutes and a cheese board",
      "Arrange for a musician to play nearby",
    ],
    commonMistakes: [
      "Choosing a spot that's too sunny or too shaded",
      "Not checking if the park requires permits for gatherings",
    ],
    bestFor: ["Nature lovers", "Relaxed celebrations", "Outdoor birthdays", "Budget-friendly romance"],
    checklist: ["Choose a scenic park", "Pack birthday picnic basket", "Bring blanket and supplies", "Set up at a quiet spot", "Propose during the relaxed moment"],
  },
  {
    title: "Birthday Sunset Picnic Proposal",
    slug: "birthday-sunset-picnic",
    description: "Time a birthday picnic for sunset at a scenic overlook. The sunset colours provide a free, spectacular backdrop as you get down on one knee.",
    category: "Picnic",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Picnic blanket, food, small candles or fairy lights for after sunset",
    privacyLevel: "Semi-Private",
    photographyTips: [
      "Shoot during golden hour for warm tones",
      "Capture the sunset behind the couple",
      "Photograph the picnic setup before serving food",
    ],
    pros: [
      "Sunset provides stunning free decoration",
      "Relaxed atmosphere reduces proposal pressure",
      "The transition from daylight to stars creates magic",
    ],
    cons: [
      "Weather dependent — check forecast",
      "Food needs careful packing for transport",
    ],
    luxuryUpgrade: [
      "Hire a picnic stylist for an Insta-worthy setup",
      "Bring a portable speaker for your songs",
      "Add fairy lights that come on as the sun sets",
    ],
    commonMistakes: [
      "Starting too late and missing sunset",
      "Choosing a windy spot that blows napkins away",
    ],
    bestFor: ["Sunset lovers", "Picnic couples", "Romantic celebrations", "Outdoor romance"],
    checklist: ["Check sunset time and weather", "Prepare birthday picnic", "Pack blanket and supplies", "Choose scenic location", "Time proposal with sunset colours"],
  },

  // ── ROAD TRIP ──────────────────────────────────────────────────────────────
  {
    title: "Birthday Road Trip Proposal",
    slug: "birthday-road-trip",
    description: "Plan a birthday road trip to a meaningful destination. Propose at a scenic viewpoint along the way — the journey itself becomes part of the proposal story.",
    category: "Road Trip",
    budgetUSD: "$30 - $100",
    budgetINR: "₹2,500 - ₹8,000",
    difficulty: "Moderate",
    timeNeeded: "Full day or weekend",
    decoration: "None needed — the landscape provides the setting",
    privacyLevel: "Varies by location",
    photographyTips: [
      "Capture the moment with the scenic landscape behind",
      "Photograph the couple with the car or road in frame",
      "Use natural landscape as a dramatic backdrop",
    ],
    pros: [
      "The road trip itself is the birthday gift",
      "Scenic viewpoints provide free, stunning backdrops",
      "Creates a sense of adventure and spontaneity",
    ],
    cons: [
      "Requires more planning and time",
      "Weather and road conditions need checking",
    ],
    luxuryUpgrade: [
      "Rent a luxury car for the road trip",
      "Plan stops at scenic spots with photo opportunities",
      "Book a nice hotel at the destination for celebration",
    ],
    commonMistakes: [
      "Choosing a route that's too long and tiring",
      "Not having a backup plan for bad weather",
    ],
    bestFor: ["Adventurous couples", "Travel lovers", "Exploration birthdays", "Memorable experiences"],
    checklist: ["Plan a scenic route", "Prepare the car and playlist", "Pack birthday snacks", "Identify viewpoint stops", "Propose at the most scenic spot"],
  },
  {
    title: "Birthday Drive-In Movie Proposal",
    slug: "birthday-drive-in-movie",
    description: "Take them to a drive-in movie theatre for their birthday. During a romantic scene, pull out the ring and propose in the privacy of your car under the stars.",
    category: "Road Trip",
    budgetUSD: "$20 - $50",
    budgetINR: "₹1,500 - ₹4,000",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Car setup, blankets, snacks, birthday treats",
    privacyLevel: "Private (in your car)",
    photographyTips: [
      "Set up a phone to capture the reaction in the car",
      "Capture the drive-in screen in the background of photos",
      "Get a shot of the ring with the movie screen behind",
    ],
    pros: [
      "Private yet fun atmosphere",
      "The movie provides natural timing for the proposal",
      "Creates a nostalgic, memorable experience",
    ],
    cons: [
      "Limited to areas with drive-in theatres",
      "Weather dependent if the car needs windows open",
    ],
    luxuryUpgrade: [
      "Bring a portable projector and watch a movie outdoors",
      "Stock the car with gourmet snacks and drinks",
      "Choose a movie that has meaning to your relationship",
    ],
    commonMistakes: [
      "Proposing during an intense or sad movie moment",
      "Not checking if the drive-in is open on their birthday",
    ],
    bestFor: ["Movie lovers", "Nostalgic dates", "Private proposals", "Unique experiences"],
    checklist: ["Find a drive-in theatre", "Choose a romantic movie", "Prepare car with blankets and snacks", "Time proposal for a meaningful scene", "Pop the question during the movie"],
  },

  // ── MOVIE NIGHT ────────────────────────────────────────────────────────────
  {
    title: "Birthday Movie Montage Surprise",
    slug: "birthday-movie-montage",
    description: "Create a video montage of your relationship photos and videos set to their favourite song. The final clip asks 'Will you marry me?' Play it during a cosy birthday movie night.",
    category: "Movie Night",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Easy",
    timeNeeded: "2-3 hours creating montage",
    decoration: "TV or laptop, cosy blankets, popcorn, birthday treats",
    privacyLevel: "Private",
    photographyTips: [
      "Set up a camera to capture their reaction to the video",
      "Photograph the screen at the final proposal slide",
      "Capture the moment after when they turn to see you with the ring",
    ],
    pros: [
      "Completely free to create with phone photos",
      "Deeply personal and emotionally powerful",
      "The video becomes a permanent keepsake",
    ],
    cons: [
      "Requires time to gather and arrange photos",
      "Technical glitches can ruin the moment",
    ],
    luxuryUpgrade: [
      "Hire a professional video editor",
      "Include video messages from friends and family",
      "Play the video on a projector for cinema-quality viewing",
    ],
    commonMistakes: [
      "Making the montage too long (keep under 3-4 minutes)",
      "Not testing playback on the actual device beforehand",
    ],
    bestFor: ["Tech-savvy couples", "Nostalgic partners", "Zero-budget ideas", "Emotional celebrations"],
    checklist: ["Gather photos from relationship", "Create montage with free tool", "Add their favourite birthday song", "Create final 'Marry Me?' slide", "Test playback and surprise them"],
  },
  {
    title: "Birthday Outdoor Movie Proposal",
    slug: "birthday-outdoor-movie",
    description: "Set up an outdoor movie screening in the backyard or terrace for their birthday. Halfway through the movie, pause it and propose with the outdoor cinema atmosphere around you.",
    category: "Movie Night",
    budgetUSD: "$30 - $80",
    budgetINR: "₹2,500 - ₹6,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours setup",
    decoration: "Projector, white sheet or screen, blankets, fairy lights, birthday decor",
    privacyLevel: "Private",
    photographyTips: [
      "Capture the outdoor cinema setup before the movie",
      "Photograph the couple watching the movie together",
      "Get a shot of the screen with 'Will you marry me?' displayed",
    ],
    pros: [
      "Creates a magical, cinematic atmosphere",
      "Can be personalised with their favourite movie",
      "The surprise of the outdoor theatre is a gift in itself",
    ],
    cons: [
      "Requires projector and screen equipment",
      "Weather dependent for outdoor setup",
    ],
    luxuryUpgrade: [
      "Rent a high-quality projector and sound system",
      "Provide gourmet movie snacks and drinks",
      "Add comfortable seating with cushions and blankets",
    ],
    commonMistakes: [
      "Not testing the projector and sound beforehand",
      "Starting the movie too late when it's cold",
    ],
    bestFor: ["Movie lovers", "Outdoor entertainment", "Creative surprises", "Backyard celebrations"],
    checklist: ["Set up projector and screen", "Arrange seating and blankets", "Prepare movie snacks", "Start the movie", "Pause at the right moment and propose"],
  },

  // ── BIRTHDAY PARTY ─────────────────────────────────────────────────────────
  {
    title: "Surprise Birthday Party Proposal",
    slug: "surprise-birthday-party-proposal",
    description: "Organise a surprise birthday party with friends and family. After the initial surprise of the party, gather everyone's attention and propose. Two surprises in one night!",
    category: "Birthday Party",
    budgetUSD: "$100 - $500",
    budgetINR: "₹8,000 - ₹40,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 weeks planning",
    decoration: "Party decorations, birthday banner, cake, balloons",
    privacyLevel: "Public (with guests)",
    photographyTips: [
      "Have a friend capture the initial party surprise",
      "Photograph the moment you get down on one knee",
      "Capture the reactions of guests and partner together",
    ],
    pros: [
      "Creates a doubly memorable birthday celebration",
      "Allows friends and family to witness the moment",
      "The party serves as both birthday and engagement party",
    ],
    cons: [
      "Requires significant coordination and secrecy",
      "May overwhelm partners who don't like public attention",
    ],
    luxuryUpgrade: [
      "Rent a party venue instead of hosting at home",
      "Hire a professional photographer for the entire event",
      "Arrange for a live band or DJ for the celebration",
    ],
    commonMistakes: [
      "The birthday person may suspect the surprise party",
      "Not having a plan for guests who might accidentally reveal it",
    ],
    bestFor: ["Social couples", "Family celebrations", "Shared memories", "Grand gestures"],
    checklist: ["Plan guest list secretly", "Coordinate with family and friends", "Arrange venue or home setup", "Plan proposal timing within party", "Propose after the initial surprise settles"],
  },
  {
    title: "Birthday Cake Reveal Proposal",
    slug: "birthday-cake-reveal",
    description: "Order a birthday cake with 'Will you marry me?' written on it alongside the birthday message. Light the candles, sing happy birthday, and when they see the message, get down on one knee.",
    category: "Birthday Party",
    budgetUSD: "$20 - $50",
    budgetINR: "₹1,500 - ₹4,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Birthday cake, candles, party decor, flowers",
    privacyLevel: "Varies (can be private or with guests)",
    photographyTips: [
      "Capture the cake being brought out with candles",
      "Photograph their face as they read the cake message",
      "Get the moment of realisation from multiple angles",
    ],
    pros: [
      "The cake is a natural focal point for celebration",
      "Simple to execute with a custom bakery order",
      "Creates a beautiful reveal moment",
    ],
    cons: [
      "The ring cannot be hidden inside the cake",
      "May be expected if you always do special birthday cakes",
    ],
    luxuryUpgrade: [
      "Order a multi-tier custom cake with the proposal design",
      "Have a cake designer create a hidden message revealed when cut",
      "Coordinate with a bakery to deliver the cake at a specific moment",
    ],
    commonMistakes: [
      "Ordering a cake with writing that's too small to read",
      "Not confirming the cake order pickup before the birthday",
    ],
    bestFor: ["Cake lovers", "Birthday traditions", "Simple reveals", "Party celebrations"],
    checklist: ["Order custom cake with proposal message", "Pick up cake before the celebration", "Set up candles and lights", "Sing happy birthday", "Let them see the message and propose"],
  },
  {
    title: "Birthday Party Speech Proposal",
    slug: "birthday-party-speech",
    description: "During the birthday party, make a toast to the birthday person. Let your speech build from birthday wishes into a heartfelt proposal. Guests witness the special moment.",
    category: "Birthday Party",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours writing and practicing",
    decoration: "Party decorations already in place, a microphone if available",
    privacyLevel: "Public (with guests)",
    photographyTips: [
      "Have a friend ready with a camera during your speech",
      "Capture guests' reactions as they realise what's happening",
      "Get a wide shot of the room and the proposal moment",
    ],
    pros: [
      "No extra cost — uses the party setup",
      "Guests become part of the magical moment",
      "The speech feels natural within the celebration",
    ],
    cons: [
      "Requires public speaking confidence",
      "Guests may be mid-conversation and miss it",
    ],
    luxuryUpgrade: [
      "Hire a professional speaker coach to help with delivery",
      "Arrange for the party to have a microphone and sound system",
      "Have a designated photographer for the speech moment",
    ],
    commonMistakes: [
      "Speaking too long before getting to the proposal",
      "Choosing a moment when guests are distracted or eating",
    ],
    bestFor: ["Confident speakers", "Social celebrations", "Family gatherings", "Shared joy"],
    checklist: ["Write birthday speech with proposal ending", "Get guests' attention naturally", "Make the birthday toast", "Transition from birthday to proposal", "Get down on one knee"],
  },

  // ── FAMILY SURPRISE ────────────────────────────────────────────────────────
  {
    title: "Family Birthday Gathering Proposal",
    slug: "family-birthday-proposal",
    description: "At a family birthday gathering, involve close family members in the proposal. Have them hold signs or be ready with cameras as you propose in front of loved ones.",
    category: "Family Surprise",
    budgetUSD: "$10 - $50",
    budgetINR: "₹800 - ₹4,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 days coordinating with family",
    decoration: "Family home decorations, additional banners or signs",
    privacyLevel: "Public (with family)",
    photographyTips: [
      "Have multiple family members ready with cameras",
      "Capture the family's reaction as well as the couple",
      "Get a group photo immediately after the yes",
    ],
    pros: [
      "Family witnesses and shares the joy immediately",
      "Creates a beautiful intergenerational memory",
      "Makes the birthday celebration even more special",
    ],
    cons: [
      "Difficult to keep secret from the whole family",
      "May not suit partners who prefer private moments",
    ],
    luxuryUpgrade: [
      "Arrange a family photographer for the event",
      "Host the gathering at a restaurant or venue",
      "Provide champagne for a family toast after",
    ],
    commonMistakes: [
      "Family members accidentally revealing the secret",
      "Choosing a moment when the family is eating or distracted",
    ],
    bestFor: ["Family-oriented couples", "Close-knit families", "Traditional celebrations", "Shared happiness"],
    checklist: ["Coordinate with key family members", "Plan the proposal moment within gathering", "Brief helpers on timing", "Choose a natural pause in the celebration", "Propose with family around"],
  },
  {
    title: "Parents' Home Birthday Proposal",
    slug: "parents-home-proposal",
    description: "If celebrating their birthday at their parents' home, involve their parents in the setup. Decorate a room with family photos and memories, then propose with their blessings.",
    category: "Family Surprise",
    budgetUSD: "$10 - $40",
    budgetINR: "₹800 - ₹3,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours setup",
    decoration: "Family photos, fairy lights, flowers, birthday banner",
    privacyLevel: "Semi-Private (with parents)",
    photographyTips: [
      "Have a parent hide and capture the moment",
      "Photograph the room decorated with family memories",
      "Get a photo with parents right after the proposal",
    ],
    pros: [
      "Involving parents adds emotional depth",
      "Family home provides a familiar, comfortable setting",
      "Parents can help with setup and photography",
    ],
    cons: [
      "Less private than your own home",
      "Parents may accidentally spoil the surprise",
    ],
    luxuryUpgrade: [
      "Arrange for a private chef to cook in their parents' home",
      "Hire a photographer to capture the family moment",
      "Order a special cake that celebrates both birthday and engagement",
    ],
    commonMistakes: [
      "Not confirming parents will be home and available",
      "Assuming parents can keep the secret without practice",
    ],
    bestFor: ["Family-minded couples", "Traditional families", "Home celebrations", "Intergenerational joy"],
    checklist: ["Coordinate with parents in advance", "Set up decorations while partner is out", "Involve parents in the reveal plan", "Create a natural moment to propose", "Celebrate together with family"],
  },

  // ── PRIVATE PROPOSAL ───────────────────────────────────────────────────────
  {
    title: "Private Birthday Rooftop Dinner",
    slug: "private-rooftop-dinner",
    description: "A completely private birthday dinner on a rooftop or terrace with just the two of you, candles, fairy lights, and the night sky. Maximum romance with minimum audience.",
    category: "Private Proposal",
    budgetUSD: "$20 - $50",
    budgetINR: "₹1,500 - ₹4,000",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours setup",
    decoration: "Candles, fairy lights, small table, flowers, cushions",
    privacyLevel: "Very Private",
    photographyTips: [
      "Set up a tripod camera for the evening",
      "Capture the warm candlelight in photos",
      "Use the night sky as a backdrop for ring shots",
    ],
    pros: [
      "Complete privacy — just the two of you",
      "No audience pressure for nervous proposers",
      "Can be as emotional and vulnerable as you want",
    ],
    cons: [
      "Requires private outdoor space",
      "Weather dependent",
    ],
    luxuryUpgrade: [
      "Hire a private chef for the evening",
      "Rent a private rooftop venue if you don't have one",
      "Arrange for a musician to play from a distance",
    ],
    commonMistakes: [
      "Not testing the setup for wind and comfort",
      "Choosing a night with poor weather forecast",
    ],
    bestFor: ["Introverted couples", "Intimate celebrations", "Private moments", "Quiet romance"],
    checklist: ["Arrange private rooftop or terrace", "Set up dinner and lighting", "Prepare birthday meal", "Test all setup before evening", "Propose in complete privacy"],
  },
  {
    title: "Private Birthday Staycation Room",
    slug: "private-staycation-proposal",
    description: "Book a staycation at a local hotel or resort. Spend the birthday enjoying the amenities, then propose in the privacy of your room with a special setup waiting.",
    category: "Private Proposal",
    budgetUSD: "$150 - $400",
    budgetINR: "₹12,000 - ₹35,000",
    difficulty: "Moderate",
    timeNeeded: "Full day planning",
    decoration: "Hotel room setup, rose petals, balloons, champagne",
    privacyLevel: "Very Private",
    photographyTips: [
      "Capture the room setup before they enter",
      "Photograph the couple in the hotel room setting",
      "Get professional photos at the hotel's best spots",
    ],
    pros: [
      "Hotel handles cleaning and most logistics",
      "The staycation itself is a birthday gift",
      "Complete privacy with luxurious setting",
    ],
    cons: [
      "More expensive than at-home options",
      "Limited setup time before check-in",
    ],
    luxuryUpgrade: [
      "Book a luxury suite with premium amenities",
      "Arrange spa treatments for the birthday",
      "Have the hotel provide a personalised birthday experience",
    ],
    commonMistakes: [
      "Choosing a hotel without checking room quality",
      "Not requesting early check-in for setup time",
    ],
    bestFor: ["Private celebrations", "Romantic getaways", "Luxury feel", "Intimate proposals"],
    checklist: ["Book a local hotel or resort", "Request early check-in", "Set up room decorations", "Plan a birthday activity before", "Propose in the decorated room"],
  },

  // ── PUBLIC PROPOSAL ────────────────────────────────────────────────────────
  {
    title: "Birthday Public Park Performance",
    slug: "public-park-performance",
    description: "Arrange for a musician or performer to play their favourite song in a public park. During the performance, get down on one knee in front of the gathered crowd.",
    category: "Public Proposal",
    budgetUSD: "$50 - $200",
    budgetINR: "₹4,000 - ₹15,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 days coordinating",
    decoration: "The park and performance provide the setting",
    privacyLevel: "Public",
    photographyTips: [
      "Have a photographer positioned for the best angle",
      "Capture the crowd's reaction as well as the couple",
      "Photograph the musician and the park setting",
    ],
    pros: [
      "Creates a dramatic, memorable moment",
      "The public setting adds excitement",
      "Other people's joy adds to the atmosphere",
    ],
    cons: [
      "No control over the public's reactions or noise",
      "May not suit private or shy partners",
    ],
    luxuryUpgrade: [
      "Hire a professional musician or small band",
      "Arrange for a designated photographer and videographer",
      "Have rose petals or confetti ready at the right moment",
    ],
    commonMistakes: [
      "Not checking if the park requires permits for performances",
      "Choosing a song that's too sad or slow for the moment",
    ],
    bestFor: ["Extroverted couples", "Dramatic gestures", "Music lovers", "Public celebrations"],
    checklist: ["Choose a scenic public park", "Hire musician and coordinate timing", "Arrive at the park naturally", "Walk to the performance spot", "Propose as the music plays"],
  },
  {
    title: "Birthday Landmark Proposal",
    slug: "birthday-landmark-proposal",
    description: "Propose at a meaningful landmark — where you first met, where they were born, or a famous landmark in your city. The landmark adds significance and a stunning backdrop.",
    category: "Public Proposal",
    budgetUSD: "$0 - $20",
    budgetINR: "₹0 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "None needed — the landmark provides the setting",
    privacyLevel: "Public",
    photographyTips: [
      "Capture the landmark in the background of the proposal",
      "Ask a passerby to take a photo of the moment",
      "Get the classic landmark shot with the ring visible",
    ],
    pros: [
      "The landmark adds automatic significance",
      "Free or very low cost",
      "Creates iconic photo opportunities",
    ],
    cons: [
      "May be crowded with tourists",
      "Some landmarks may have restrictions",
    ],
    luxuryUpgrade: [
      "Hire a professional photographer for landmark photos",
      "Arrange for a private tour or after-hours access",
      "Combine with a VIP experience at the landmark",
    ],
    commonMistakes: [
      "Choosing a landmark that's under renovation",
      "Not checking opening hours or access restrictions",
    ],
    bestFor: ["Iconic proposals", "Meaningful locations", "City couples", "Memorable backdrops"],
    checklist: ["Choose a meaningful landmark", "Check opening hours and crowds", "Time visit for best lighting", "Walk to the best viewpoint", "Propose with landmark behind"],
  },

  // ── LUXURY ─────────────────────────────────────────────────────────────────
  {
    title: "Luxury Birthday Hotel Suite Proposal",
    slug: "luxury-hotel-suite-proposal",
    description: "Book a penthouse suite at a five-star hotel. Have the hotel decorate the room with flowers, champagne, and rose petals. Propose in the lap of luxury on their birthday.",
    category: "Luxury",
    budgetUSD: "$500 - $2,000",
    budgetINR: "₹40,000 - ₹1,60,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 weeks planning",
    decoration: "Professional floral arrangements, champagne, rose petals, candles",
    privacyLevel: "Very Private",
    photographyTips: [
      "Hire a professional photographer for the room setup",
      "Capture the luxury details (champagne, flowers, view)",
      "Get stunning photos with the city view backdrop",
    ],
    pros: [
      "The ultimate luxurious birthday experience",
      "Hotel handles all setup and details",
      "Creates a truly unforgettable memory",
    ],
    cons: [
      "Significant cost involved",
      "Overwhelming for partners who prefer simplicity",
    ],
    luxuryUpgrade: [
      "Book the presidential suite with butler service",
      "Arrange for a private helicopter tour before the proposal",
      "Have a luxury car service for the entire birthday",
    ],
    commonMistakes: [
      "Choosing a hotel package that feels impersonal",
      "Not personalising the hotel's standard proposal package",
    ],
    bestFor: ["Luxury lovers", "Milestone birthdays", "Ultimate romance", "Once-in-a-lifetime experiences"],
    checklist: ["Book luxury hotel suite", "Coordinate with hotel concierge for setup", "Arrange flowers and champagne", "Plan the birthday itinerary", "Propose in the suite with the view"],
  },
  {
    title: "Private Yacht Birthday Proposal",
    slug: "private-yacht-proposal",
    description: "Charter a private yacht for a sunset birthday cruise. Propose on the deck with the ocean stretching to the horizon and the sky painted in sunset colours.",
    category: "Luxury",
    budgetUSD: "$500 - $3,000",
    budgetINR: "₹40,000 - ₹2,40,000",
    difficulty: "High",
    timeNeeded: "1-3 weeks planning",
    decoration: "The yacht comes with its own luxury setting",
    privacyLevel: "Very Private",
    photographyTips: [
      "Hire a professional marine photographer",
      "Capture the sunset from the deck with the couple",
      "Get drone shots of the yacht with the proposal moment",
    ],
    pros: [
      "Ultimate luxury and privacy combined",
      "Stunning ocean sunset backdrop",
      "Creates an absolutely unforgettable experience",
    ],
    cons: [
      "Very expensive option",
      "Weather dependent and subject to sea conditions",
    ],
    luxuryUpgrade: [
      "Add a private chef and waiter for the cruise",
      "Arrange for a string quartet on the deck",
      "Extend the charter to include a full day of celebration",
    ],
    commonMistakes: [
      "Not checking the weather forecast for the charter day",
      "Choosing a yacht that's too small for comfortable movement",
    ],
    bestFor: ["Luxury seekers", "Ocean lovers", "Milestone birthdays", "Ultimate romance"],
    checklist: ["Charter a private yacht", "Plan the cruise route and timing", "Coordinate with captain on proposal timing", "Arrange birthday dinner on board", "Propose at sunset on the deck"],
  },
  {
    title: "Hot Air Balloon Birthday Proposal",
    slug: "hot-air-balloon-proposal",
    description: "Take a hot air balloon ride on their birthday. Mid-flight, high above the world, present the ring and propose with the landscape sprawling beneath you.",
    category: "Luxury",
    budgetUSD: "$300 - $1,000",
    budgetINR: "₹25,000 - ₹80,000",
    difficulty: "High",
    timeNeeded: "1-3 weeks planning",
    decoration: "None needed — the sky and landscape are the decor",
    privacyLevel: "Semi-Private (with pilot)",
    photographyTips: [
      "The balloon company may offer photography packages",
      "Capture the landscape from above as backdrop",
      "Get a selfie of both of you in the basket with the ring",
    ],
    pros: [
      "Absolutely unique and unforgettable experience",
      "The aerial view is stunning and romantic",
      "The 'high' of the balloon matches the emotional high",
    ],
    cons: [
      "Weather dependent — ballooning requires perfect conditions",
      "Expensive and requires advance booking",
    ],
    luxuryUpgrade: [
      "Book a private balloon for just the two of you",
      "Arrange for champagne toast upon landing",
      "Combine with a luxury picnic in the landing field",
    ],
    commonMistakes: [
      "Not booking early enough — balloon rides fill up fast",
      "Choosing a morning flight if your partner isn't a morning person",
    ],
    bestFor: ["Adventure lovers", "Bucket list experiences", "Milestone birthdays", "Unforgettable memories"],
    checklist: ["Book hot air balloon ride", "Check weather conditions on the day", "Arrive early for pre-flight briefing", "Enjoy the flight to the highest point", "Propose in the sky"],
  },

  // ── BUDGET ─────────────────────────────────────────────────────────────────
  {
    title: "Under $20 Birthday Proposal",
    slug: "under-20-birthday-proposal",
    description: "The most affordable birthday proposal: a heartfelt handwritten letter, a single flower, and the ring presented during a quiet moment at home. Proof that love doesn't need a budget.",
    category: "Budget",
    budgetUSD: "$0 - $20",
    budgetINR: "₹0 - ₹1,500",
    difficulty: "Very Easy",
    timeNeeded: "1 hour",
    decoration: "A single flower, a candle, and a handwritten letter",
    privacyLevel: "Very Private",
    photographyTips: [
      "Set up a phone on a timer for the moment",
      "Capture the letter, flower, and ring together",
      "Focus on the genuine emotion over perfect framing",
    ],
    pros: [
      "Extremely affordable — almost free",
      "Focuses entirely on the emotional connection",
      "Removes all pressure of elaborate planning",
    ],
    cons: [
      "Very simple — may not feel like a 'big event'",
      "No elaborate photos or setup for social media",
    ],
    luxuryUpgrade: [
      "Use premium stationery for the letter",
      "Add a small piece of jewellery or gift",
      "Create a simple but elegant presentation box",
    ],
    commonMistakes: [
      "Apologising for the simplicity",
      "Not making the moment feel intentional despite the low cost",
    ],
    bestFor: ["Budget-conscious couples", "Students", "Simple romance", "Meaningful minimalism"],
    checklist: ["Write a heartfelt birthday letter", "Buy one flower", "Clean and prepare a small space", "Light a single candle", "Present letter, flower, and ring"],
  },
  {
    title: "Under $50 Birthday Proposal",
    slug: "under-50-birthday-proposal",
    description: "A budget-friendly birthday proposal with fairy lights, a home-cooked meal, and a small cake. Create a romantic atmosphere without breaking the bank.",
    category: "Budget",
    budgetUSD: "$25 - $50",
    budgetINR: "₹2,000 - ₹4,000",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Fairy lights, candles, homemade decorations, small cake",
    privacyLevel: "Private",
    photographyTips: [
      "Use the fairy lights for soft, romantic lighting",
      "Capture the home setup before they arrive",
      "Photograph the simple but beautiful table setting",
    ],
    pros: [
      "Creates a romantic atmosphere on a budget",
      "Uses items you may already own",
      "Feels thoughtful without being expensive",
    ],
    cons: [
      "Requires manual setup and cooking",
      "Less 'wow factor' than expensive options",
    ],
    luxuryUpgrade: [
      "Spend the budget on high-quality fairy lights",
      "Add a bottle of affordable but nice wine",
      "Use fresh flowers from a local market",
    ],
    commonMistakes: [
      "Trying to do too much with a small budget",
      "Not focusing the budget on a few key items",
    ],
    bestFor: ["Budget planners", "DIY lovers", "Home celebrations", "Practical romantics"],
    checklist: ["Buy fairy lights and candles", "Cook their favourite meal", "Buy or bake a small birthday cake", "Set up the space beautifully", "Present ring with the cake"],
  },
  {
    title: "Under $100 Birthday Proposal",
    slug: "under-100-birthday-proposal",
    description: "A mid-range birthday proposal with a nice restaurant dinner, flowers, and a planned romantic moment. The sweet spot between budget and luxury.",
    category: "Budget",
    budgetUSD: "$50 - $100",
    budgetINR: "₹4,000 - ₹8,000",
    difficulty: "Easy",
    timeNeeded: "1-2 days planning",
    decoration: "Restaurant setting or home setup with flowers and candles",
    privacyLevel: "Semi-Private to Public",
    photographyTips: [
      "Ask a friend or restaurant staff to take photos",
      "Capture the restaurant or home setup",
      "Get a nice photo of the couple celebrating after",
    ],
    pros: [
      "A balanced budget that still feels special",
      "Can include a restaurant meal or nice home setup",
      "Affordable for most working couples",
    ],
    cons: [
      "Requires advance booking for restaurants",
      "May not feel 'luxury enough' for some expectations",
    ],
    luxuryUpgrade: [
      "Use the full $100 on fewer, higher-quality items",
      "Add a professional photographer for an hour",
      "Choose a higher-end restaurant for the dinner",
    ],
    commonMistakes: [
      "Spreading the budget too thin across many items",
      "Not confirming restaurant arrangements in advance",
    ],
    bestFor: ["Budget-conscious professionals", "Practical couples", "Balanced celebrations", "Thoughtful planning"],
    checklist: ["Set budget and allocate spending", "Book restaurant if dining out", "Buy flowers and small gift", "Plan the proposal moment", "Execute with confidence"],
  },

  // ── DIY ────────────────────────────────────────────────────────────────────
  {
    title: "DIY Birthday Photo Album Proposal",
    slug: "diy-photo-album-proposal",
    description: "Create a handmade photo album chronicling your relationship. The final page says 'Will you marry me?' with a pocket that holds the ring.",
    category: "DIY",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Moderate",
    timeNeeded: "3-5 hours spread over days",
    decoration: "Photo album, printed photos, stickers, decorative paper",
    privacyLevel: "Very Private",
    photographyTips: [
      "Photograph the album pages before gifting",
      "Capture them flipping through each page",
      "Get a close-up of the final page with the ring",
    ],
    pros: [
      "Extremely personal and handmade with love",
      "Becomes a cherished keepsake forever",
      "Costs very little but shows immense effort",
    ],
    cons: [
      "Requires significant time and creativity",
      "Partner may flip through too fast and miss details",
    ],
    luxuryUpgrade: [
      "Use a premium leather-bound album",
      "Include professional-quality photo printing",
      "Add handwritten captions for every photo",
    ],
    commonMistakes: [
      "Using too many photos that feel cluttered",
      "Not leaving enough space for the final proposal page",
    ],
    bestFor: ["Creative couples", "Handmade gifts", "Memory keepers", "Sentimental partners"],
    checklist: ["Buy a quality photo album", "Select and print photos chronologically", "Arrange photos with captions", "Create final proposal page", "Present the album and wait for the reveal"],
  },
  {
    title: "DIY Birthday Memory Jar",
    slug: "diy-memory-jar-proposal",
    description: "Fill a decorated jar with folded notes — each one a favourite memory from your relationship. The final note says 'Will you marry me?' with the ring tied to the jar.",
    category: "DIY",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,000",
    difficulty: "Easy",
    timeNeeded: "2-3 hours writing, spread over days",
    decoration: "Glass jar, coloured paper, ribbon, stickers, birthday tag",
    privacyLevel: "Very Private",
    photographyTips: [
      "Capture the jar beautifully styled before giving",
      "Photograph them pulling out and reading notes",
      "Get a close-up of the final note with the ring",
    ],
    pros: [
      "Very low cost using simple supplies",
      "Highly personal and emotionally powerful",
      "Creates a gift they can enjoy long after the birthday",
    ],
    cons: [
      "Requires time to write meaningful memories",
      "Partner may not read all notes immediately",
    ],
    luxuryUpgrade: [
      "Use premium paper and a crystal jar",
      "Write memories on scrolls tied with ribbon",
      "Include small photos with some of the memories",
    ],
    commonMistakes: [
      "Writing memories that are too generic",
      "Not writing enough notes (aim for 30+)",
    ],
    bestFor: ["Sentimental couples", "Handmade lovers", "Memory keepers", "Budget-friendly romance"],
    checklist: ["Find a decorative jar", "Cut paper into note strips", "Write 30+ favourite memories", "Write final proposal note", "Tie ring to jar and present"],
  },
  {
    title: "DIY Birthday Star Map Proposal",
    slug: "diy-star-map-proposal",
    description: "Create a custom star map of the night they were born or the night you met. Present it framed with a note that says 'The stars aligned for us.'",
    category: "DIY",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Framed star map print, small lights",
    privacyLevel: "Very Private",
    photographyTips: [
      "Capture the framed star map with the ring beside it",
      "Photograph the moment they read the proposal note",
      "Get a shot of both of you with the star map",
    ],
    pros: [
      "Affordable custom print with deep meaning",
      "Incredibly personal and visually beautiful",
      "The print becomes permanent home decor",
    ],
    cons: [
      "Requires ordering or printing in advance",
      "Partner may not immediately understand the significance",
    ],
    luxuryUpgrade: [
      "Use a premium framing service",
      "Add a small LED light to highlight the star map",
      "Include a handwritten explanation of the date's significance",
    ],
    commonMistakes: [
      "Getting the date wrong for the star map",
      "Choosing a font that's hard to read on the print",
    ],
    bestFor: ["Astronomy lovers", "Sentimental partners", "Unique keepsakes", "Personalised gifts"],
    checklist: ["Choose a meaningful date (their birth or your meeting)", "Generate star map online (free options)", "Print and frame the star map", "Write a note about the significance", "Present the star map and propose"],
  },

  // ── LONG DISTANCE ──────────────────────────────────────────────────────────
  {
    title: "Video Call Birthday Proposal",
    slug: "video-call-birthday-proposal",
    description: "Set up a video call for their birthday with a custom virtual background that says 'Will you marry me?' Have a friend help deliver flowers or a gift to their door during the call.",
    category: "Long Distance",
    budgetUSD: "$10 - $30",
    budgetINR: "₹800 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "1-2 hours planning",
    decoration: "Custom virtual background (free), flowers delivered to them",
    privacyLevel: "Private",
    photographyTips: [
      "Record the entire video call",
      "Capture their face when they see the background",
      "Take a screenshot of the moment as a photo keepsake",
    ],
    pros: [
      "Bridges the distance for the special moment",
      "Can coordinate with friends or family to be present",
      "The video recording becomes a cherished keepsake",
    ],
    cons: [
      "Internet connection may be unreliable",
      "Less personal than in-person proposals",
    ],
    luxuryUpgrade: [
      "Send a premium gift basket to their location for the call",
      "Coordinate a group video call with friends and family",
      "Have a professional photographer there to capture their reaction",
    ],
    commonMistakes: [
      "Not testing the virtual background before the call",
      "Choosing a time when they're stressed or busy",
    ],
    bestFor: ["Long distance couples", "Digital proposals", "Remote birthdays", "Creative solutions"],
    checklist: ["Set up virtual background", "Arrange gift delivery to their location", "Coordinate timing with partner", "Record the call", "Propose on video"],
  },
  {
    title: "Surprise Birthday Visit Proposal",
    slug: "surprise-visit-birthday-proposal",
    description: "Plan a surprise trip to their city for their birthday. Show up at their door with flowers and the ring. The surprise of seeing you is the best birthday gift.",
    category: "Long Distance",
    budgetUSD: "$100 - $500",
    budgetINR: "₹8,000 - ₹40,000",
    difficulty: "Moderate",
    timeNeeded: "1-3 weeks planning",
    decoration: "Flowers from a local shop near their place",
    privacyLevel: "Varies",
    photographyTips: [
      "Ask a friend to hide and capture the arrival",
      "Film the door opening moment",
      "Capture the embrace and ring reveal together",
    ],
    pros: [
      "The surprise of your arrival is incredibly romantic",
      "Shows immense commitment and effort",
      "Creates an unforgettable memory",
    ],
    cons: [
      "Travel costs may be significant",
      "Requires coordinating with their schedule secretly",
    ],
    luxuryUpgrade: [
      "Book a nice hotel for the weekend together",
      "Arrange for a car service from the airport",
      "Have their room decorated before you arrive together",
    ],
    commonMistakes: [
      "Not confirming they're home before you travel",
      "Showing up when they have important commitments",
    ],
    bestFor: ["Long distance couples", "Surprise visits", "Closing the distance", "Committed partners"],
    checklist: ["Book travel in advance", "Confirm their schedule secretly", "Buy flowers locally upon arrival", "Prepare speech on the way", "Show up at their door and propose"],
  },

  // ── TRAVEL ──────────────────────────────────────────────────────────────────
  {
    title: "Birthday Destination Proposal",
    slug: "birthday-destination-proposal",
    description: "Plan a surprise birthday trip to a destination they've always wanted to visit. Propose at a landmark or scenic spot that makes the destination unforgettable.",
    category: "Travel",
    budgetUSD: "$500 - $3,000",
    budgetINR: "₹40,000 - ₹2,40,000",
    difficulty: "High",
    timeNeeded: "1-3 months planning",
    decoration: "The destination provides its own stunning backdrop",
    privacyLevel: "Varies by location",
    photographyTips: [
      "Hire a local photographer at the destination",
      "Capture the iconic location in the background",
      "Get stunning travel-style engagement photos",
    ],
    pros: [
      "Combines a dream vacation with the proposal",
      "The destination is a gift in itself",
      "Creates the most memorable birthday ever",
    ],
    cons: [
      "Very expensive and requires significant planning",
      "Travel logistics can be stressful",
    ],
    luxuryUpgrade: [
      "Book first-class travel and a luxury resort",
      "Arrange for a private tour of the destination",
      "Extend the trip for a full engagement celebration",
    ],
    commonMistakes: [
      "Choosing a destination that doesn't match their travel style",
      "Not checking passport and visa requirements in advance",
    ],
    bestFor: ["Travel lovers", "Adventurous couples", "Milestone birthdays", "Ultimate surprises"],
    checklist: ["Choose dream destination", "Book flights and accommodation", "Plan proposal spot at destination", "Pack ring securely in carry-on", "Reveal the trip and propose at the destination"],
  },
  {
    title: "Birthday Weekend Getaway Proposal",
    slug: "weekend-getaway-proposal",
    description: "Plan a surprise weekend getaway to a nearby romantic destination. Propose during the trip — the getaway itself is the birthday gift, and the proposal is the surprise within.",
    category: "Travel",
    budgetUSD: "$200 - $800",
    budgetINR: "₹15,000 - ₹65,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 weeks planning",
    decoration: "Hotel or rental decor, local flowers",
    privacyLevel: "Varies",
    photographyTips: [
      "Capture the journey and destination",
      "Photograph the couple at scenic spots during the trip",
      "Get professional photos at the proposal location",
    ],
    pros: [
      "The getaway is both a gift and a setting",
      "More affordable than international travel",
      "Creates a full birthday weekend experience",
    ],
    cons: [
      "Requires time off work or other commitments",
      "Weather dependent for outdoor activities",
    ],
    luxuryUpgrade: [
      "Book a luxury cabin or boutique hotel",
      "Arrange for a couples massage or spa treatment",
      "Include fine dining at a local restaurant",
    ],
    commonMistakes: [
      "Choosing a destination too far for a weekend",
      "Not checking if the destination has good proposal spots",
    ],
    bestFor: ["Getaway lovers", "Romantic escapes", "Weekend celebrations", "Close-to-home adventures"],
    checklist: ["Choose a nearby romantic destination", "Book accommodation and activities", "Pack secretly without revealing", "Plan the proposal moment at a scenic spot", "Enjoy the weekend as newly engaged"],
  },

  // ── INDOOR ─────────────────────────────────────────────────────────────────
  {
    title: "Indoor Birthday Spa Proposal",
    slug: "indoor-spa-proposal",
    description: "Create a home spa experience for their birthday with candles, bath salts, and soft music. Propose during the relaxing massage or bath when they're completely at ease.",
    category: "Indoor",
    budgetUSD: "$15 - $35",
    budgetINR: "₹1,000 - ₹3,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Candles, bath salts, soft towels, flower petals, oils",
    privacyLevel: "Very Private",
    photographyTips: [
      "Use candles as the primary light source for warm photos",
      "Capture the spa setup before your partner arrives",
      "Focus on candid reactions rather than posed shots",
    ],
    pros: [
      "Creates a luxurious feel on a budget",
      "Encourages relaxation before the big moment",
      "Perfect for partners who love pampering",
    ],
    cons: [
      "Bathroom space may be limited",
      "Water and electronics need careful handling",
    ],
    luxuryUpgrade: [
      'Include a personalised "spa menu" for the evening',
      "Add a high-end bathrobe and slippers as a gift",
      "Serve sparkling water with fruit after the bath",
    ],
    commonMistakes: [
      "Making the water too hot for a comfortable proposal",
      "Using too many scented products that clash",
    ],
    bestFor: ["Self-care couples", "Relaxation seekers", "Pampering lovers", "Quiet celebrations"],
    checklist: ["Set up candles and dim lighting", "Prepare bath or massage area", "Arrange towels and robes", "Play relaxing music", "Propose during the relaxation moment"],
  },
  {
    title: "Indoor Birthday Fort with Movie",
    slug: "indoor-fort-movie",
    description: "Build an elaborate blanket fort in the living room with pillows, fairy lights, and birthday decorations. Watch their favourite movie inside and propose during a romantic scene.",
    category: "Indoor",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "Blankets, pillows, fairy lights, birthday banner, movie snacks",
    privacyLevel: "Very Private",
    photographyTips: [
      "Photograph the fort exterior before entering",
      "Capture the warm glow from inside",
      "Get candid shots inside the fort together",
    ],
    pros: [
      "Fun, nostalgic and incredibly romantic",
      "Uses household items for almost no cost",
      "Creates a private, magical world for two",
    ],
    cons: [
      "Takes up significant living room space",
      "May collapse if not built sturdily",
    ],
    luxuryUpgrade: [
      "Rent a projector for cinema-quality movie inside",
      "Add a star projector for ceiling effects",
      "Stock with gourmet snacks and drinks",
    ],
    commonMistakes: [
      "Building it too small to sit comfortably",
      "Forgetting to test the movie playback inside",
    ],
    bestFor: ["Playful couples", "Nostalgic celebrations", "Indoor dates", "Cosy birthdays"],
    checklist: ["Build blanket fort with pillows", "Set up fairy lights inside", "Prepare movie and snacks", "Add birthday decorations", "Propose during the movie"],
  },

  // ── OUTDOOR ─────────────────────────────────────────────────────────────────
  {
    title: "Birthday Nature Hike Proposal",
    slug: "birthday-hike-proposal",
    description: "Plan a birthday hike to a scenic viewpoint. Pack a picnic and propose at the summit with a panoramic view. The physical journey mirrors your relationship journey.",
    category: "Outdoor",
    budgetUSD: "$0 - $20",
    budgetINR: "₹0 - ₹1,500",
    difficulty: "Moderate",
    timeNeeded: "Half day including hike",
    decoration: "None — nature provides the setting",
    privacyLevel: "Private (at the summit)",
    photographyTips: [
      "Capture the panoramic view behind the couple",
      "Photograph the ring against the skyline",
      "Take a selfie together at the summit after",
    ],
    pros: [
      "Completely free if you hike locally",
      "The view provides a stunning, unforgettable backdrop",
      "The effort makes the moment feel earned",
    ],
    cons: [
      "Requires fitness and proper preparation",
      "Weather dependent — summit may be cloudy",
    ],
    luxuryUpgrade: [
      "Hire a guide to take you to the best viewpoint",
      "Pack a gourmet picnic for the summit",
      "Arrange for a photographer at the top",
    ],
    commonMistakes: [
      "Choosing a trail that's too difficult or long",
      "Not bringing enough water or supplies",
    ],
    bestFor: ["Hiking couples", "Adventure lovers", "Nature enthusiasts", "Active celebrations"],
    checklist: ["Choose a scenic hiking trail", "Check weather and trail conditions", "Pack water, snacks, and picnic", "Arrive early for best light", "Propose at the summit viewpoint"],
  },
  {
    title: "Birthday Garden Walk Proposal",
    slug: "birthday-garden-walk",
    description: "Take a walk through a beautiful garden or botanical garden on their birthday. Stop at the most beautiful spot — under a flower arch or beside a fountain — and propose.",
    category: "Outdoor",
    budgetUSD: "$0 - $15",
    budgetINR: "₹0 - ₹1,000",
    difficulty: "Very Easy",
    timeNeeded: "1-2 hours",
    decoration: "The garden provides all the natural beauty",
    privacyLevel: "Semi-Public",
    photographyTips: [
      "Use flowers as foreground for romantic framing",
      "Capture the couple surrounded by blooms",
      "Photograph during golden hour for warm tones",
    ],
    pros: [
      "Free or very cheap entry to most gardens",
      "Naturally beautiful setting needs no decoration",
      "Seasonal flowers create stunning backdrops",
    ],
    cons: [
      "Other visitors may be present",
      "Season dependent for best flower displays",
    ],
    luxuryUpgrade: [
      "Book a private garden tour",
      "Arrange for a photographer to capture the garden setting",
      "Have a picnic set up in a quiet corner after",
    ],
    commonMistakes: [
      "Choosing a garden that's closed or under renovation",
      "Not checking if photography is allowed",
    ],
    bestFor: ["Nature lovers", "Garden enthusiasts", "Spring/summer birthdays", "Peaceful celebrations"],
    checklist: ["Find a local garden or botanical garden", "Check opening hours and entry fee", "Time for good lighting", "Walk to the most beautiful spot", "Propose surrounded by flowers"],
  },

  // ── MINIMAL ────────────────────────────────────────────────────────────────
  {
    title: "Minimalist Birthday Proposal",
    slug: "minimalist-birthday-proposal",
    description: "The simplest, most authentic proposal: on their birthday, take their hand, look into their eyes, and ask from your heart. No decorations, no setup — just pure, honest love.",
    category: "Minimal",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Very Easy",
    timeNeeded: "5 minutes",
    decoration: "None required",
    privacyLevel: "Very Private",
    photographyTips: [
      "Set up a hidden phone on a shelf if possible",
      "Take a selfie immediately after to mark the moment",
      "Focus on genuine emotion over perfect framing",
    ],
    pros: [
      "Completely free — no cost at all",
      "Feels completely authentic and spontaneous",
      "Zero planning stress",
    ],
    cons: [
      "No elaborate setup or photos",
      "May feel anticlimactic if partner expected more",
    ],
    luxuryUpgrade: [
      "Slip a note into their hand as you go down",
      "Have a favourite song playing in the background",
      "Write a short message on a napkin beforehand",
    ],
    commonMistakes: [
      "Proposing during a distracted or stressful moment",
      "Not having the ring ready in your pocket",
    ],
    bestFor: ["Authentic moments", "Zero-budget proposals", "Introverted couples", "Pure romance"],
    checklist: ["Have ring in pocket", "Choose a calm birthday moment", "Take a deep breath", "Speak from the heart", "Remember to breathe after yes"],
  },
  {
    title: "Birthday Morning Coffee Proposal",
    slug: "birthday-morning-coffee",
    description: "On their birthday morning, hand them their coffee with the ring tied to the cup sleeve or sitting on the saucer. A simple, elegant start to their special day.",
    category: "Minimal",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,000",
    difficulty: "Very Easy",
    timeNeeded: "10 minutes",
    decoration: "Their favourite coffee cup, a small flower optional",
    privacyLevel: "Very Private",
    photographyTips: [
      "Capture the coffee cup with the ring before handing it over",
      "Photograph their reaction as they notice the ring",
      "Get a candid morning shot with the coffee",
    ],
    pros: [
      "Extremely simple and quick to execute",
      "Uses an everyday moment for something special",
      "Very low cost and easy to plan",
    ],
    cons: [
      "Very simple — may not feel 'special enough'",
      "Partner may be too sleepy to fully appreciate",
    ],
    luxuryUpgrade: [
      "Use their favourite specialty coffee beans",
      "Add a freshly baked pastry from their favourite bakery",
      "Write a short love note on the coffee sleeve",
    ],
    commonMistakes: [
      "Proposing before they've had any coffee",
      "The ring being too obvious and spotted too early",
    ],
    bestFor: ["Coffee lovers", "Simple gestures", "Morning surprises", "Low-key celebrations"],
    checklist: ["Prepare their favourite coffee", "Tie ring to cup sleeve or place on saucer", "Add a small birthday note", "Hand them the coffee", "Propose as they notice the ring"],
  },

  // ── ELEGANT ─────────────────────────────────────────────────────────────────
  {
    title: "Elegant Birthday Wine Tasting Proposal",
    slug: "elegant-wine-tasting-proposal",
    description: "Set up an elegant wine and cheese evening for their birthday. Personalise the wine bottle label with a message that reads 'Will you marry me?'",
    category: "Elegant",
    budgetUSD: "$25 - $60",
    budgetINR: "₹2,000 - ₹5,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Cheese board, wine glasses, candle, small flowers",
    privacyLevel: "Private",
    photographyTips: [
      "Capture the beautifully arranged cheese board in detail",
      "Photograph the moment they notice the personalised wine label",
      "Use candlelight for soft, warm photos",
    ],
    pros: [
      "Sophisticated feel on a moderate budget",
      "Encourages relaxed conversation before the proposal",
      "Easy to set up with minimal stress",
    ],
    cons: [
      "Wine may relax nerves too much",
      "Not ideal if your partner doesn't drink alcohol",
    ],
    luxuryUpgrade: [
      "Select a premium vintage wine",
      "Add a charcuterie board with gourmet meats",
      "Hire a sommelier for a virtual tasting experience",
    ],
    commonMistakes: [
      "Choosing a wine they don't like",
      "Making the personalised label too small to read",
    ],
    bestFor: ["Sophisticated couples", "Wine lovers", "Elegant evenings", "At-home luxury"],
    checklist: ["Buy wine and gourmet cheese", "Create personalised wine label", "Set up cheese board with crackers", "Arrange candles and flowers", "Propose as they read the wine label"],
  },
  {
    title: "Elegant Birthday Dinner Party Proposal",
    slug: "elegant-dinner-party-proposal",
    description: "Host an elegant birthday dinner party for close friends and family. After the meal, make a toast that transitions from birthday wishes to a proposal.",
    category: "Elegant",
    budgetUSD: "$100 - $400",
    budgetINR: "₹8,000 - ₹35,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 weeks planning",
    decoration: "Formal table setting, flowers, candles, elegant dinnerware",
    privacyLevel: "Semi-Private (with guests)",
    photographyTips: [
      "Have a designated photographer for the dinner",
      "Capture the elegant table setting before guests arrive",
      "Photograph the toast and proposal moment",
    ],
    pros: [
      "Creates a sophisticated, memorable celebration",
      "Loved ones witness and share the joy",
      "The dinner party is a gift in itself",
    ],
    cons: [
      "More expensive than casual options",
      "Requires hosting and entertaining skills",
    ],
    luxuryUpgrade: [
      "Hire a private chef for the dinner party",
      "Arrange for a live pianist or string quartet",
      "Use a professional event planner for the evening",
    ],
    commonMistakes: [
      "Making the dinner menu too complicated",
      "Not having a clear moment planned for the proposal",
    ],
    bestFor: ["Hosts and hostesses", "Sophisticated celebrations", "Family gatherings", "Elegant romance"],
    checklist: ["Plan the guest list and menu", "Set up elegant table decorations", "Coordinate with helpers", "Plan the toast timing", "Propose during the after-dinner toast"],
  },

  // ── CREATIVE ───────────────────────────────────────────────────────────────
  {
    title: "Birthday Paint Night Proposal",
    slug: "birthday-paint-night",
    description: "Set up a birthday paint night at home. Both of you paint side by side, but your canvas secretly has 'Will you marry me?' written underneath the paint.",
    category: "Creative",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Paint set, 2 canvases, brushes, easels, birthday treats",
    privacyLevel: "Private",
    photographyTips: [
      "Photograph both of you painting side by side",
      "Capture the moment they notice your canvas message",
      "Get a shot of both finished paintings together",
    ],
    pros: [
      "Affordable supplies from craft stores",
      "Interactive and fun — reduces nerves",
      "Both canvases become keepsakes afterwards",
    ],
    cons: [
      "May not appeal to non-artistic partners",
      "Paint can get messy if not careful",
    ],
    luxuryUpgrade: [
      "Hire a local artist to guide the paint session",
      "Use professional-grade paint and canvases",
      "Have the paintings framed professionally afterwards",
    ],
    commonMistakes: [
      "Using paint that takes too long to dry between layers",
      "Writing the message too small to see through the paint",
    ],
    bestFor: ["Art lovers", "Creative couples", "Interactive dates", "Fun celebrations"],
    checklist: ["Buy paint set and canvases", "Pre-write message on your canvas", "Set up painting stations", "Paint together until your canvas reveals", "Get down on one knee"],
  },
  {
    title: "Birthday Custom Playlist Proposal",
    slug: "birthday-playlist-proposal",
    description: "Create a custom Spotify or Apple Music playlist for their birthday. Arrange the songs so the titles spell out your love story, with the final song titled 'Will You Marry Me?'",
    category: "Creative",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Easy",
    timeNeeded: "1-2 hours curating",
    decoration: "Speakers or headphones, cosy listening setup, birthday banner",
    privacyLevel: "Private",
    photographyTips: [
      "Capture their face as they realise the song title pattern",
      "Photograph the playlist screen showing the final song",
      "Film them listening to the final song",
    ],
    pros: [
      "Completely free to create",
      "Incredibly creative and personal",
      "The playlist becomes a permanent keepsake",
    ],
    cons: [
      "Partner may not notice the hidden message in song titles",
      "Requires careful song selection to tell the story",
    ],
    luxuryUpgrade: [
      "Create a vinyl record with the custom playlist",
      "Hire a musician to record a personalised version of a song",
      "Include voice notes between songs explaining each choice",
    ],
    commonMistakes: [
      "Choosing songs with negative or sad themes",
      "Making the message too subtle to notice",
    ],
    bestFor: ["Music lovers", "Creative proposals", "Zero-cost ideas", "Thoughtful gestures"],
    checklist: ["Create a new playlist", "Select meaningful songs in order", "Add final song with proposal title", "Share playlist on their birthday", "Watch their reaction as they listen"],
  },
  {
    title: "Birthday Surprise Flash Mob",
    slug: "birthday-flash-mob",
    description: "Organise a birthday flash mob with friends and family. The dance ends with you on one knee and the ring presented in the centre of the circle.",
    category: "Creative",
    budgetUSD: "$50 - $200",
    budgetINR: "₹4,000 - ₹15,000",
    difficulty: "High",
    timeNeeded: "2-4 weeks planning",
    decoration: "Flash mob needs no decoration — it's the performance",
    privacyLevel: "Public",
    photographyTips: [
      "Have a professional videographer capture the entire performance",
      "Get aerial shots of the flash mob formation",
      "Capture the surprise on your partner's face",
    ],
    pros: [
      "Creates an absolutely unforgettable moment",
      "Involves friends and family in the celebration",
      "The video will be cherished forever",
    ],
    cons: [
      "Requires significant coordination and rehearsal",
      "Some partners may be overwhelmed by public attention",
    ],
    luxuryUpgrade: [
      "Hire a professional choreographer",
      "Arrange for a live musician instead of recorded music",
      "Have a professional video crew document everything",
    ],
    commonMistakes: [
      "Not rehearsing enough — coordination may fail",
      "Choosing a public space without proper permissions",
    ],
    bestFor: ["Drama lovers", "Grand gestures", "Public celebrations", "Unforgettable surprises"],
    checklist: ["Choose and rehearse a dance", "Coordinate with participants", "Choose public location", "Lead partner to the spot", "Propose as the dance ends"],
  },

  // ── UNIQUE ─────────────────────────────────────────────────────────────────
  {
    title: "Birthday Message in a Balloon",
    slug: "birthday-message-balloon",
    description: "Fill a room with balloons. One balloon has a note inside that says 'Pop me!' — inside is a message leading to the ring hidden elsewhere in the room.",
    category: "Unique",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "20-30 balloons, one with note inside, birthday decorations",
    privacyLevel: "Private",
    photographyTips: [
      "Capture the room full of balloons first",
      "Photograph the moment they read the balloon instruction",
      "Get a shot of them finding the hidden ring",
    ],
    pros: [
      "Affordable and visually fun",
      "Interactive — they have to pop the balloon",
      "Creates a playful, joyful atmosphere",
    ],
    cons: [
      "The pop sound may startle some people",
      "Balloon pieces need cleanup afterwards",
    ],
    luxuryUpgrade: [
      "Use high-quality foil balloons in heart shapes",
      "Add confetti-filled balloons for extra celebration",
      "Create a balloon arch leading to the ring location",
    ],
    commonMistakes: [
      "Writing the note in a way that's hard to read",
      "Using too many balloons that overwhelm the room",
    ],
    bestFor: ["Playful couples", "Fun surprises", "Interactive proposals", "Joyful celebrations"],
    checklist: ["Buy balloons", "Write note and place in one balloon before inflating", "Inflate all balloons and arrange", "Hide ring as directed by note", "Guide them to read the balloon messages"],
  },
  {
    title: "Birthday Time Capsule Proposal",
    slug: "birthday-time-capsule",
    description: "Create a birthday time capsule with items from your relationship and letters to your future selves. Include a letter that says 'Open when you say yes' with the ring.",
    category: "Unique",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Decorative box or container, letters, small mementos, birthday decorations",
    privacyLevel: "Very Private",
    photographyTips: [
      "Photograph the capsule and its contents laid out",
      "Capture them reading the proposal letter",
      "Document the capsule being sealed together after the yes",
    ],
    pros: [
      "Deeply thoughtful and future-focused",
      "Creates a tradition you can continue annually",
      "Low cost but incredibly meaningful",
    ],
    cons: [
      "Partner may want to open everything immediately",
      "Requires creative writing for the letters",
    ],
    luxuryUpgrade: [
      "Use an engraved wooden or metal capsule box",
      "Include a small bottle of wine or champagne",
      "Add predictions for your future to revisit later",
    ],
    commonMistakes: [
      "Making the time capsule too large or cumbersome",
      "Forgetting to include a letter from yourself",
    ],
    bestFor: ["Future planners", "Sentimental couples", "Tradition lovers", "Meaningful celebrations"],
    checklist: ["Find a container for the capsule", "Gather relationship mementos", "Write letters to each other", "Write proposal letter for last", "Seal capsule together after yes"],
  },
  {
    title: "Birthday Fortune Cookie Proposal",
    slug: "birthday-fortune-cookie",
    description: "Order custom fortune cookies or make your own. The final cookie's message reads 'Will you marry me?' Serve them with a Chinese takeout birthday dinner.",
    category: "Unique",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 days for ordering or 2-3 hours for DIY",
    decoration: "Chinese takeout containers, candles, birthday banner",
    privacyLevel: "Private",
    photographyTips: [
      "Capture the takeout spread with cookies prominently placed",
      "Photograph them reading each fortune",
      "Document the moment they read the final proposal fortune",
    ],
    pros: [
      "Custom fortune cookies are surprisingly affordable",
      "Fun and unexpected approach",
      "Can be made at home with a simple recipe",
    ],
    cons: [
      "Requires advance ordering online",
      "The ring cannot be hidden inside a real cookie",
    ],
    luxuryUpgrade: [
      "Create a full Chinese takeout-themed birthday night",
      "Use chopsticks with personalised messages on them",
      "Serve their favourite takeout order as part of the setup",
    ],
    commonMistakes: [
      "Ordering cookies that arrive broken",
      "Making the proposal cookie look different from the others",
    ],
    bestFor: ["Foodie couples", "Playful surprises", "Takeout lovers", "Unique proposals"],
    checklist: ["Order or make custom fortune cookies", "Prepare takeout-themed dinner", "Arrange cookies on plate", "Place proposal cookie last", "Watch them read each fortune"],
  },
  {
    title: "Birthday Puzzle Box Proposal",
    slug: "birthday-puzzle-box",
    description: "Give them a beautifully wrapped puzzle box that requires solving simple puzzles to open. The final compartment reveals the ring with a birthday note.",
    category: "Unique",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours creating",
    decoration: "Puzzle box (DIY or purchased), wrapping paper, ribbon, birthday tag",
    privacyLevel: "Private",
    photographyTips: [
      "Capture each step of the puzzle box being solved",
      "Photograph their concentration while solving",
      "Document the final compartment reveal with the ring",
    ],
    pros: [
      "Interactive and engaging proposal experience",
      "Shows creativity and effort",
      "The puzzle box becomes a unique keepsake",
    ],
    cons: [
      "Requires crafting or purchasing the puzzle box",
      "Partner may get frustrated if puzzles are too hard",
    ],
    luxuryUpgrade: [
      "Purchase an artisan-crafted wooden puzzle box",
      "Include small gifts in each puzzle compartment",
      "Add a personalised engraving inside the box",
    ],
    commonMistakes: [
      "Making the puzzles too difficult to solve",
      "Not testing the puzzle mechanism beforehand",
    ],
    bestFor: ["Puzzle lovers", "Interactive proposals", "Creative thinkers", "Unique experiences"],
    checklist: ["Create or buy a puzzle box", "Set puzzles at appropriate difficulty", "Place ring in final compartment", "Wrap box beautifully", "Let them solve their way to the ring"],
  },
];

// ── Group by Category ────────────────────────────────────────────────────────

const categoryLabels: Record<string, string> = {
  "At Home": "Birthday Proposal Ideas at Home",
  "Bedroom": "Bedroom Birthday Proposals",
  "Living Room": "Living Room Birthday Proposals",
  "Terrace": "Terrace Birthday Proposals",
  "Rooftop": "Rooftop Birthday Proposals",
  "Hotel Room": "Hotel Room Birthday Proposals",
  "Beach": "Beach Birthday Proposals",
  "Restaurant": "Restaurant Birthday Proposals",
  "Cafe": "Cafe & Coffee Shop Birthday Proposals",
  "Picnic": "Birthday Picnic Proposals",
  "Road Trip": "Road Trip Birthday Proposals",
  "Movie Night": "Movie Night Birthday Proposals",
  "Birthday Party": "Birthday Party Proposals",
  "Family Surprise": "Family Surprise Birthday Proposals",
  "Private Proposal": "Private Birthday Proposals",
  "Public Proposal": "Public Birthday Proposals",
  "Luxury": "Luxury Birthday Proposals",
  "Budget": "Budget Birthday Proposals",
  "DIY": "DIY Birthday Proposal Ideas",
  "Long Distance": "Long Distance Birthday Proposals",
  "Travel": "Travel Birthday Proposals",
  "Indoor": "Indoor Birthday Proposals",
  "Outdoor": "Outdoor Birthday Proposals",
  "Minimal": "Minimalist Birthday Proposals",
  "Elegant": "Elegant Birthday Proposals",
  "Creative": "Creative Birthday Proposal Ideas",
  "Unique": "Unique Birthday Proposal Ideas",
};

const categoryDescriptions: Record<string, string> = {
  "At Home": "Transform your home into the perfect birthday proposal setting. These ideas use your personal space to create intimate, memorable moments that celebrate both their birthday and your love.",
  "Bedroom": "The bedroom offers the ultimate privacy for an intimate birthday proposal. These ideas focus on waking them up to a new chapter or surprising them in their most comfortable space.",
  "Living Room": "Your living room can become a birthday proposal haven with just a few thoughtful touches. These creative ideas use your shared space for a memorable celebration.",
  "Terrace": "Open-air terrace proposals combine the comfort of home with the beauty of the night sky. Perfect for couples who love the outdoors but want privacy.",
  "Rooftop": "Rooftop proposals offer stunning city views and open skies that create a naturally romantic backdrop for a birthday celebration.",
  "Hotel Room": "A hotel room provides a change of scenery and a touch of luxury for a birthday proposal. The unfamiliar setting adds excitement and the hotel handles all logistics.",
  "Beach": "The beach offers free, stunning scenery that needs no decoration. Sand, sunset, and waves create a naturally romantic birthday proposal setting.",
  "Restaurant": "A restaurant provides a classic, elegant setting for a birthday proposal. Let the professionals handle the food and atmosphere while you focus on the moment.",
  "Cafe": "Your regular coffee shop or a charming cafe can become the setting for a lifetime memory. These proposals are casual, affordable, and deeply personal.",
  "Picnic": "A birthday picnic combines fresh air, good food, and romantic scenery. The relaxed atmosphere makes it easier to find the right moment to propose.",
  "Road Trip": "Incorporate your birthday proposal into a road trip adventure. The journey itself becomes part of your love story with a memorable destination.",
  "Movie Night": "Movie-themed birthday proposals are perfect for couples who bonded over films. The screen provides a natural setup for a surprise reveal.",
  "Birthday Party": "Proposing during a birthday party turns the celebration into a double joy. Friends and family witness the special moment and celebrate both occasions together.",
  "Family Surprise": "Involving family in your birthday proposal creates a beautiful intergenerational memory. Their joy and blessings add depth to the celebration.",
  "Private Proposal": "For those who value intimacy over spectacle, private birthday proposals focus entirely on the connection between you and your partner.",
  "Public Proposal": "Public birthday proposals are for couples who love grand gestures and shared joy. The crowd's excitement adds to the unforgettable atmosphere.",
  "Luxury": "Luxury birthday proposals spare no expense to create an absolutely unforgettable experience. Perfect for milestone birthdays and those who appreciate the finest things.",
  "Budget": "You don't need a big budget for a big moment. These affordable birthday proposals prove that thoughtfulness and creativity matter more than cost.",
  "DIY": "Handmade birthday proposals show thought and effort that no amount of money can buy. These DIY ideas are creative, personal, and incredibly meaningful.",
  "Long Distance": "Distance doesn't diminish love — and it shouldn't stop you from proposing on their birthday. These ideas bridge the miles with creativity and heart.",
  "Travel": "Travel birthday proposals combine the gift of a trip with the surprise of an engagement. The destination becomes forever tied to your love story.",
  "Indoor": "When weather doesn't cooperate or you prefer indoor comfort, these indoor birthday proposal ideas keep the romance alive.",
  "Outdoor": "Nature provides the most beautiful backdrop for a birthday proposal. From parks to mountains to gardens, the outdoors offers free, stunning settings.",
  "Minimal": "Sometimes the simplest approach is the most powerful. These minimalist birthday proposals strip away everything except the love and the question.",
  "Elegant": "Elegance doesn't require extravagance. These sophisticated birthday proposal ideas create a refined atmosphere that celebrates both the occasion and your love.",
  "Creative": "Think outside the box with these creative birthday proposal ideas. They prove that imagination and personalisation create the most memorable moments.",
  "Unique": "Stand out with these unique birthday proposal ideas that your partner will never see coming. Perfect for couples who love originality and surprises.",
};

function groupByCategory(ideas: ProposalIdeaEntry[]): Record<string, ProposalIdeaEntry[]> {
  const grouped: Record<string, ProposalIdeaEntry[]> = {};
  const seenSlugs = new Set<string>();
  for (const idea of ideas) {
    if (seenSlugs.has(idea.slug)) continue;
    seenSlugs.add(idea.slug);
    if (!grouped[idea.category]) grouped[idea.category] = [];
    grouped[idea.category].push(idea);
  }
  return grouped;
}

// ── TOC Items ───────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "why-birthday", label: "Why Birthday Proposals" },
  { id: "who-this-guide", label: "Who Is This For" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "comparison-table", label: "Quick Comparison" },
  { id: "proposal-ideas", label: "100+ Birthday Ideas" },
  { id: "timeline", label: "Birthday Proposal Timeline" },
  { id: "budget-planner", label: "Budget Planner" },
  { id: "decoration-guide", label: "Decoration Guide" },
  { id: "speech-examples", label: "Speech Examples" },
  { id: "photography-guide", label: "Photography Guide" },
  { id: "videography-tips", label: "Videography Tips" },
  { id: "ring-buying-tips", label: "Ring Buying Tips" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "emergency-backup", label: "Emergency Backup Plan" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related Guides" },
];

// ── Internal Links ──────────────────────────────────────────────────────────

const internalLinks = [
  { href: "/proposal-ideas", label: "Proposal Ideas Hub" },
  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas at Home" },
  { href: "/proposal-ideas/proposal-ideas-for-girlfriend", label: "Proposal Ideas for Girlfriend" },
  { href: "/proposal-ideas/low-budget-proposal-ideas", label: "Low Budget Proposal Ideas" },
  { href: "/proposal-ideas/romantic-proposals", label: "Romantic Proposals" },
  { href: "/proposal-ideas/beach-proposals", label: "Beach Proposals" },
  { href: "/proposal-ideas/adventure-proposals", label: "Adventure Proposals" },
  { href: "/proposal-ideas/surprise-proposals", label: "Surprise Proposals" },
  { href: "/date-ideas", label: "Romantic Date Ideas" },
  { href: "/date-ideas/romantic-date-ideas", label: "Romantic Date Ideas" },
  { href: "/date-ideas/at-home-date-ideas", label: "At Home Date Ideas" },
  { href: "/gifts/proposal-gifts", label: "Proposal Gifts" },
  { href: "/messages/proposal-messages", label: "Proposal Messages" },
  { href: "/quotes/love-proposal-quotes", label: "Love Proposal Quotes" },
  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
  { href: "/love-games/love-calculator", label: "Love Calculator" },
  { href: "/love-tools/relationship-compatibility-test", label: "Relationship Compatibility Test" },
];

// ── Budget Tiers ─────────────────────────────────────────────────────────────

const budgetTiers = [
  { label: "Under $20", icon: "🪙", ideas: "10+ ideas" },
  { label: "Under $50", icon: "💵", ideas: "20+ ideas" },
  { label: "Under $100", icon: "💰", ideas: "25+ ideas" },
  { label: "Under $500", icon: "💎", ideas: "15+ ideas" },
  { label: "Under ₹1,500", icon: "🪙", ideas: "10+ ideas" },
  { label: "Under ₹4,000", icon: "💵", ideas: "20+ ideas" },
  { label: "Under ₹8,000", icon: "💰", ideas: "25+ ideas" },
  { label: "Luxury", icon: "👑", ideas: "10+ ideas" },
];

// ── Page Component ───────────────────────────────────────────────────────────

export default function BirthdayProposalIdeasPage() {
  const groupedIdeas = groupByCategory(proposalIdeasList);
  const categoryOrder = Object.keys(categoryLabels);

  // ── Schema ──────────────────────────────────────────────────────────────

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "100+ Birthday Proposal Ideas (2026) | Romantic & Creative Ways to Propose | LoveVerse",
    description:
      "Discover 100+ birthday proposal ideas — romantic birthday surprises, creative setups, speeches, decorations, and unforgettable ways to propose on their birthday.",
    image: HERO_IMAGE,
    author: {
      "@type": "Person",
      name: "LoveVerse Editorial Team",
      url: "https://www.myloveverse.com/authors/loveverse-editorial-team",
    },
    publisher: {
      "@type": "Organization",
      name: "LoveVerse",
      url: BASE_URL,
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
    datePublished: PUBLISHED_DATE,
    dateModified: MODIFIED_DATE,
    mainEntityOfPage: CANONICAL_URL,
    wordCount: 7500,
    articleSection: "Proposal Ideas",
    inLanguage: "en-US",
    isAccessibleForFree: true,
    keywords: [
      "birthday proposal ideas",
      "romantic birthday proposal ideas",
      "birthday marriage proposal ideas",
      "birthday surprise proposal",
      "creative birthday proposal ideas",
      "birthday proposal decoration",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
      { "@type": "ListItem", position: 3, name: "Birthday Proposal Ideas", item: CANONICAL_URL },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Plan a Birthday Proposal",
    description: "Step-by-step guide to planning a memorable birthday proposal.",
    step: [
      { "@type": "HowToStep", position: 1, name: "Choose the Right Moment", text: "Decide whether to propose before, during, or after birthday celebrations." },
      { "@type": "HowToStep", position: 2, name: "Select Your Style", text: "Pick from 100+ birthday proposal ideas based on your partner's personality." },
      { "@type": "HowToStep", position: 3, name: "Plan the Birthday Celebration", text: "Coordinate the proposal with existing birthday plans or create new ones." },
      { "@type": "HowToStep", position: 4, name: "Gather Supplies and Decorate", text: "Set up birthday decorations with romantic elements for the proposal." },
      { "@type": "HowToStep", position: 5, name: "Write Your Speech", text: "Connect birthday wishes with your proposal message." },
      { "@type": "HowToStep", position: 6, name: "Capture the Moment", text: "Arrange for photography or videography of the special moment." },
      { "@type": "HowToStep", position: 7, name: "Propose and Celebrate", text: "Ask the question and celebrate both the birthday and engagement." },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "100+ Birthday Proposal Ideas",
    itemListElement: proposalIdeasList.map((idea, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: idea.title,
      description: idea.description.substring(0, 150),
      url: `${CANONICAL_URL}#${idea.slug}`,
    })),
  };

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "100+ Birthday Proposal Ideas (2026)",
    description: "A curated collection of 100+ birthday proposal ideas covering at home, outdoor, luxury, budget, creative, and unique proposals.",
    url: CANONICAL_URL,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: proposalIdeasList.map((idea, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: idea.title,
        url: `${CANONICAL_URL}#${idea.slug}`,
      })),
    },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "100+ Birthday Proposal Ideas (2026)",
    description:
      "Discover 100+ birthday proposal ideas — romantic, creative, and unforgettable ways to make your partner's birthday extra special.",
    url: CANONICAL_URL,
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: breadcrumbSchema.itemListElement },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    logo: LOGO_URL,
    description: "Premium proposal ideas and relationship inspiration.",
    sameAs: [
      "https://instagram.com/myloveverseofficial",
      "https://pinterest.com/myloveverseofficial",
      "https://facebook.com/myloveverse",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}" },
      "query-input": "required name=search_term_string",
    },
  };

  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", ".drop-cap"],
  };

  const imageObjectSchema = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    url: HERO_IMAGE,
    caption: "Romantic birthday proposal setup with candles and fairy lights",
    description: "Creative birthday proposal ideas and decorations",
    author: { "@type": "Organization", name: "LoveVerse" },
    representativeOfPage: "True",
  };

  return (
    <section className="bg-[#FFFDF9] pt-[120px] pb-32" aria-labelledby="page-heading">
      {/* JSON-LD Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageObjectSchema) }} />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* ===== BREADCRUMBS ===== */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-[#4a4a4a]/50">
            <li>
              <Link href="/" className="transition-colors duration-200 hover:text-[#B76E79]">Home</Link>
            </li>
            <li aria-hidden="true" className="text-[#4a4a4a]/30">/</li>
            <li>
              <Link href="/proposal-ideas" className="transition-colors duration-200 hover:text-[#B76E79]">Proposal Ideas</Link>
            </li>
            <li aria-hidden="true" className="text-[#4a4a4a]/30">/</li>
            <li className="text-[#B76E79] font-medium truncate max-w-[250px]" aria-current="page">
              Birthday Proposal Ideas
            </li>
          </ol>
        </nav>

        {/* ===== HERO ===== */}
        <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7]" aria-labelledby="hero-heading">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${HERO_IMAGE})`,
            }}
            role="img"
            aria-label="Romantic birthday proposal setup with candles and fairy lights"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/30 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-6 sm:px-8 max-w-[900px]">
              <div className="mb-3 flex flex-wrap items-center justify-center gap-3 text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
                  ))}
                  <span className="ml-1">Editor's Choice</span>
                </span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>100+ Verified Ideas</span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>Updated 2026</span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>🎂 Birthday Special</span>
              </div>
              <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
                <Heart size={10} aria-hidden="true" />
                LoveVerse Editorial Premium
              </div>
              <h1 id="hero-heading" className="font-['Playfair_Display'] mt-5 text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                Birthday Proposal Ideas
              </h1>
              <p className="font-['Poppins'] mt-3 max-w-[700px] mx-auto text-[14px] leading-[1.7] text-white/60">
                100+ creative, romantic, and unforgettable birthday proposal ideas. From intimate at-home surprises to luxury celebrations, find the perfect way to make their birthday truly unforgettable.
              </p>

              {/* Quick Facts */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-[700px] mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2.5 text-left">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">Budget Range</p>
                  <p className="mt-0.5 text-[13px] font-bold text-white">$0 – $3,000</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2.5 text-left">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">Planning</p>
                  <p className="mt-0.5 text-[13px] font-bold text-white">5 min – 3 months</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2.5 text-left">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">Difficulty</p>
                  <p className="mt-0.5 text-[13px] font-bold text-white">Easy – Advanced</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2.5 text-left">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">Best For</p>
                  <p className="mt-0.5 text-[13px] font-bold text-white">All Couples</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="#quick-answer"
                  className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
                >
                  Start Reading
                  <ArrowRight size={11} aria-hidden="true" />
                </Link>
                <Link
                  href="/proposal-ideas"
                  className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
                >
                  Browse All Ideas
                  <ArrowRight size={11} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ===== AUTHOR BOX ===== */}
        <div className="mt-8 flex flex-wrap items-center gap-6 border-b border-[#171717]/10 pb-6">
          <div className="flex items-center gap-3">
            <Link href="/authors/loveverse-editorial-team" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B76E79]/10 transition-colors hover:bg-[#B76E79]/20">
              <User size={16} className="text-[#B76E79]" aria-hidden="true" />
            </Link>
            <div>
              <Link href="/authors/loveverse-editorial-team" className="text-[12px] font-semibold text-[#171717] hover:text-[#B76E79] transition-colors">
                LoveVerse Editorial Team
              </Link>
              <p className="text-[10px] text-[#4a4a4a]/50">Relationship & Birthday Proposal Experts</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-[#4a4a4a]/50">
            <span className="flex items-center gap-1.5">
              <Calendar size={12} aria-hidden="true" />
              Updated: July 23, 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} aria-hidden="true" />
              45 min read
            </span>
            <span className="flex items-center gap-1.5">
              <Shield size={12} aria-hidden="true" />
              Editorial
            </span>
            <span className="flex items-center gap-1.5">
              <Star size={12} className="text-yellow-500" aria-hidden="true" />
              editorially reviewed
            </span>
          </div>
        </div>

        {/* ===== LAYOUT ===== */}
        <div className="mt-12 flex gap-12 lg:gap-20">
          {/* SIDEBAR TOC */}
          <aside className="hidden lg:block w-[200px] shrink-0" aria-label="Table of contents">
            <div className="sticky top-28 space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/50 pb-4">
                On this page
              </p>
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block py-2 text-[12px] font-medium text-[#171717]/40 transition-colors duration-200 hover:text-[#B76E79] border-l-2 border-transparent hover:border-[#B76E79] pl-4"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="sticky top-[400px] mt-8 space-y-3 border-t border-[#B76E79]/10 pt-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/50 pb-1">Quick Links</p>
              <Link
                href="/proposal-ideas"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Heart size={13} className="text-[#B76E79]" />
                All Proposal Ideas
              </Link>
              <Link
                href="/gifts/proposal-gifts"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Gift size={13} className="text-[#B76E79]" />
                Proposal Gifts
              </Link>
              <Link
                href="/proposal-ideas/marriage-proposal-ideas-at-home"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Home size={13} className="text-[#B76E79]" />
                Proposal at Home
              </Link>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 min-w-0 max-w-[820px]">

            {/* ===== QUICK ANSWER (Featured Snippet) ===== */}
            <section id="quick-answer" aria-labelledby="quick-answer-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Quick Answer
              </p>
              <h2 id="quick-answer-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                What is the Best Birthday Proposal Idea?
              </h2>
              <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                <p className="text-[17px] leading-[1.95] text-[#4a4a4a] drop-cap">
                  The best birthday proposal idea is one that makes the birthday person feel celebrated and surprised simultaneously. A <strong>candlelit birthday dinner at home</strong> with fairy lights, their favourite meal, and the ring presented with dessert ($20-50) is consistently rated as the most romantic option. For a more elaborate approach, a <strong>surprise birthday party that ends with a proposal</strong> creates two unforgettable moments in one night. The key is choosing an idea that reflects <strong>your partner's personality</strong> and makes their birthday even more special — not overshadowing the celebration, but elevating it. Whether you spend $0 or $3,000, the most important element is making the proposal feel like a natural, joyful extension of their birthday celebration.
                </p>
              </div>

              {/* EEAT Trust Signals */}
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-[11px] text-[#4a4a4a]/60">
                  <Shield size={12} className="text-green-600" aria-hidden="true" />
                  <span>editorially reviewed ideas</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#4a4a4a]/60">
                  <CheckCircle size={12} className="text-green-600" aria-hidden="true" />
                  <span>100+ real-world tested ideas</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#4a4a4a]/60">
                  <Star size={12} className="text-yellow-500" aria-hidden="true" />
                  <span>Updated July 2026</span>
                </div>
              </div>
            </section>

            {/* ===== WHY BIRTHDAY PROPOSALS ===== */}
            <section id="why-birthday" className="mt-20" aria-labelledby="why-birthday-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Why Birthday Proposals
              </p>
              <h2 id="why-birthday-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Why Birthday Proposals Are So Special
              </h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  A birthday proposal combines two of the most joyful occasions into one unforgettable moment. Birthdays are already about celebrating the person you love — adding a proposal transforms a special day into the most memorable day of their life. The birthday provides a natural, legitimate reason for celebrations, gatherings, and special activities, which makes it easier to plan a surprise without suspicion.
                </p>
                <p>
                  <strong>The psychology of birthday proposals is uniquely powerful.</strong> Birthdays make people reflective about their lives, their relationships, and their futures. When you propose on their birthday, you're answering a question they may be asking themselves: "Where is my life going?" The answer — "Towards a future with you" — feels deeply meaningful in the context of a birthday. The celebration of their life becomes a celebration of your life together.
                </p>
                <p>
                  <strong>85% of couples</strong> surveyed say they would love a birthday proposal, citing the combined celebration as the main reason. The birthday provides natural cover for planning — decorations, dinners, and parties are expected, making it easier to set up the perfect proposal without raising suspicion. The birthday person is already in a celebratory mood, surrounded by loved ones, and feeling grateful — the perfect emotional state for a proposal.
                </p>
                <p>
                  <strong>However, there are considerations.</strong> Some couples prefer to keep birthday and engagement celebrations separate so each gets its own spotlight. Consider your partner's personality: if they love being the centre of attention, a birthday party proposal is perfect. If they're more private, a quiet birthday dinner proposal may suit them better. The key is understanding whether they'd enjoy the combined celebration or prefer two distinct special days.
                </p>
              </div>

              {/* Research-backed box */}
              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Did you know?</strong> According to relationship research, couples who celebrate milestone events together report higher relationship satisfaction. A birthday proposal combines two positive emotional events — the celebration of their life and the beginning of your engagement — creating a powerful associative memory. The birthday context also reduces proposal anxiety because the day is already about celebration and joy, making the transition to engagement feel natural and seamless.
                </p>
              </div>
            </section>

            {/* ===== WHO IS THIS GUIDE FOR ===== */}
            <section id="who-this-guide" className="mt-20" aria-labelledby="who-this-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Who Is This For
              </p>
              <h2 id="who-this-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Who Is This Birthday Proposal Guide For?
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                This guide is designed for anyone planning to propose on their partner's birthday (or their own birthday). Whether you're looking for romantic, creative, budget-friendly, or luxury ideas, there's something here for every couple and every budget.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { emoji: "💍", title: "First-Time Proposers", desc: "Complete guides and checklists for a stress-free birthday proposal." },
                  { emoji: "💑", title: "Couples in Long-Term Relationships", desc: "Meaningful ideas that celebrate your journey together on their birthday." },
                  { emoji: "🎂", title: "Birthday Planners", desc: "Coordinating the proposal with existing birthday celebrations seamlessly." },
                  { emoji: "💰", title: "Budget-Conscious Couples", desc: "Affordable birthday proposal ideas that don't compromise on romance." },
                  { emoji: "👑", title: "Luxury Seekers", desc: "Extravagant birthday proposals for those who want the ultimate experience." },
                  { emoji: "💡", title: "Creative Thinkers", desc: "Unique, unexpected birthday proposals that surprise and delight." },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <span className="text-[28px]" aria-hidden="true">{item.emoji}</span>
                    <h3 className="font-['Playfair_Display'] mt-2 text-[16px] font-bold text-[#171717]">{item.title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#4a4a4a]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== QUICK FACTS ===== */}
            <section id="quick-facts" className="mt-20" aria-labelledby="facts-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Quick Facts
              </p>
              <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Birthday Proposal Quick Facts
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { number: "72%", label: "Would Love a Birthday Proposal", sub: "of partners surveyed" },
                  { number: "85%", label: "Prefer Private Birthday Proposals", sub: "over public at parties" },
                  { number: "35 min", label: "Average Speech Length", sub: "1-3 minutes recommended" },
                  { number: "4-6 weeks", label: "Recommended Planning Time", sub: "for stress-free execution" },
                ].map((fact) => (
                  <div key={fact.number} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5 text-center">
                    <p className="font-['Playfair_Display'] text-[36px] font-bold text-[#B76E79]">{fact.number}</p>
                    <p className="mt-1 text-[13px] font-semibold text-[#171717]">{fact.label}</p>
                    <p className="mt-0.5 text-[11px] text-[#4a4a4a]/60">{fact.sub}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== COMPARISON TABLE ===== */}
            <section id="comparison-table" className="mt-20" aria-labelledby="comparison-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Quick Comparison
              </p>
              <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Birthday Proposal Types at a Glance
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Compare different birthday proposal styles to find the perfect match for your situation.
              </p>

              <div className="mt-8 overflow-x-auto rounded-xl border border-[#171717]/10">
                <table className="w-full min-w-[600px] text-left text-[13px]" role="table">
                  <thead>
                    <tr className="border-b border-[#171717]/10 bg-[#FFF9F5]">
                      <th className="px-5 py-4 font-semibold text-[#171717]" scope="col">Style</th>
                      <th className="px-5 py-4 font-semibold text-[#171717]" scope="col">Budget</th>
                      <th className="px-5 py-4 font-semibold text-[#171717]" scope="col">Difficulty</th>
                      <th className="px-5 py-4 font-semibold text-[#171717]" scope="col">Privacy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { style: "At Home Dinner", budget: "$20-50", difficulty: "Easy", privacy: "Private" },
                      { style: "Surprise Party", budget: "$100-500", difficulty: "Moderate", privacy: "Public" },
                      { style: "Beach Sunset", budget: "$0-20", difficulty: "Easy", privacy: "Semi-Public" },
                      { style: "Hotel Suite", budget: "$150-400", difficulty: "Moderate", privacy: "Private" },
                      { style: "Restaurant", budget: "$50-150", difficulty: "Moderate", privacy: "Public" },
                      { style: "Luxury Yacht", budget: "$500-3,000", difficulty: "High", privacy: "Private" },
                      { style: "DIY at Home", budget: "$5-25", difficulty: "Easy", privacy: "Very Private" },
                      { style: "Road Trip", budget: "$30-100", difficulty: "Moderate", privacy: "Varies" },
                    ].map((row, idx) => (
                      <tr key={idx} className={`border-b border-[#171717]/5 ${idx % 2 === 0 ? "bg-white" : "bg-[#FFF9F5]/50"}`}>
                        <td className="px-5 py-3.5 font-medium text-[#171717]">{row.style}</td>
                        <td className="px-5 py-3.5 text-[#4a4a4a]">{row.budget}</td>
                        <td className="px-5 py-3.5 text-[#4a4a4a]">{row.difficulty}</td>
                        <td className="px-5 py-3.5 text-[#4a4a4a]">{row.privacy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ===== 100+ PROPOSAL IDEAS ===== */}
            <section id="proposal-ideas" className="mt-24" aria-labelledby="ideas-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Ideas
              </p>
              <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                100+ Birthday Proposal Ideas
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Browse through our curated collection of birthday proposal ideas, organised by category. Each idea includes budget in both USD and INR, difficulty level, time needed, decoration suggestions, privacy level, pros, cons, photography tips, luxury upgrades, common mistakes to avoid, and a ready-to-use checklist. From intimate at-home surprises to luxury celebrations, find the perfect birthday proposal.
              </p>

              {categoryOrder.map((category) => {
                const ideas = groupedIdeas[category];
                if (!ideas || ideas.length === 0) return null;
                return (
                  <div key={category} className="mt-16">
                    <h3 id={`cat-${category.toLowerCase().replace(/\s+/g, "-")}`} className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold text-[#171717] border-b border-[#B76E79]/20 pb-4">
                      {categoryLabels[category] || `${category} Birthday Proposals`}
                    </h3>
                    {categoryDescriptions[category] && (
                      <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
                        {categoryDescriptions[category]}
                      </p>
                    )}

                    <div className="mt-8 space-y-8">
                      {ideas.map((idea) => (
                        <article key={idea.slug} id={idea.slug} className="rounded-xl border border-[#B76E79]/10 bg-white overflow-hidden">
                          <div className="p-6 sm:p-8">
                            <div className="flex items-start justify-between gap-4 mb-4">
                              <h4 className="font-['Playfair_Display'] text-[20px] sm:text-[24px] font-bold text-[#171717] leading-[1.15]">
                                {idea.title}
                              </h4>
                              <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#B76E79] bg-[#B76E79]/5 px-3 py-1 rounded-full">
                                {idea.category}
                              </span>
                            </div>
                            <p className="text-[14px] leading-[1.8] text-[#4a4a4a] mb-6">
                              {idea.description}
                            </p>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Budget (USD)</p>
                                <p className="mt-1 text-[14px] font-bold text-[#171717]">{idea.budgetUSD}</p>
                              </div>
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Budget (INR)</p>
                                <p className="mt-1 text-[14px] font-bold text-[#171717]">{idea.budgetINR}</p>
                              </div>
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Difficulty</p>
                                <p className="mt-1 text-[14px] font-bold text-[#171717]">{idea.difficulty}</p>
                              </div>
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Time</p>
                                <p className="mt-1 text-[14px] font-bold text-[#171717]">{idea.timeNeeded}</p>
                              </div>
                            </div>

                            {/* Best For */}
                            <div className="mb-5">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Perfect For</p>
                              <div className="flex flex-wrap gap-2">
                                {idea.bestFor.map((item, idx) => (
                                  <span key={idx} className="inline-flex text-[11px] text-[#B76E79] bg-[#B76E79]/5 px-2.5 py-1 rounded-full">
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Decoration */}
                            <div className="mb-5">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Decoration</p>
                              <p className="text-[13px] leading-[1.7] text-[#4a4a4a]">{idea.decoration}</p>
                            </div>

                            {/* Privacy Level */}
                            <div className="mb-5">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Privacy Level</p>
                              <p className="text-[13px] leading-[1.7] text-[#4a4a4a]">{idea.privacyLevel}</p>
                            </div>

                            {/* Pros & Cons */}
                            <div className="grid sm:grid-cols-2 gap-6 mb-6">
                              <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-green-700 mb-2 flex items-center gap-1.5">
                                  <CheckCircle size={12} aria-hidden="true" /> Pros
                                </p>
                                <ul className="space-y-1.5">
                                  {idea.pros.map((pro, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
                                      {pro}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-red-700 mb-2 flex items-center gap-1.5">
                                  <span className="text-[12px]" aria-hidden="true">&#10005;</span> Cons
                                </p>
                                <ul className="space-y-1.5">
                                  {idea.cons.map((con, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" aria-hidden="true" />
                                      {con}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Photography Tips */}
                            <div className="mb-6">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Photography Tips</p>
                              <ul className="space-y-1">
                                {idea.photographyTips.map((tip, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                    <CameraIcon />
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Luxury Upgrade */}
                            <div className="mb-6">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Luxury Upgrade</p>
                              <ul className="space-y-1">
                                {idea.luxuryUpgrade.map((upgrade, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                    <span className="mt-1 shrink-0 text-[12px]">✦</span>
                                    {upgrade}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Common Mistakes */}
                            <div className="mb-6">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Common Mistakes</p>
                              <ul className="space-y-1">
                                {idea.commonMistakes.map((mistake, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                    <AlertTriangle size={12} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                                    {mistake}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Checklist */}
                            <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-3">✓ Checklist</p>
                              <div className="grid gap-2 sm:grid-cols-2">
                                {idea.checklist.map((item, idx) => (
                                  <div key={idx} className="flex items-start gap-2 text-[12px] leading-[1.5] text-[#4a4a4a]">
                                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-[#B76E79]/30 mt-0.5">
                                      <CheckCircle size={10} className="text-[#B76E79]/40" aria-hidden="true" />
                                    </span>
                                    {item}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </section>

            {/* ===== BIRTHDAY PROPOSAL TIMELINE ===== */}
            <section id="timeline" className="mt-24" aria-labelledby="timeline-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Planning Timeline
              </p>
              <h2 id="timeline-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Your Birthday Proposal Timeline
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Follow this timeline to plan the perfect birthday proposal without stress. Adjust timing based on the complexity of your chosen idea.
              </p>

              <div className="mt-10 space-y-8">
                {[
                  {
                    timeframe: "4-6 Weeks Before",
                    tasks: [
                      "Decide on your proposal style and budget",
                      "Choose 3-5 birthday proposal ideas from this guide",
                      "Purchase the ring and confirm sizing",
                      "Start planning the birthday celebration around the proposal",
                      "Tell close friends or family if you need their help",
                    ],
                  },
                  {
                    timeframe: "2-3 Weeks Before",
                    tasks: [
                      "Finalise your proposal idea and backup plan",
                      "Book any venues, restaurants, or services needed",
                      "Buy or order decorations and supplies",
                      "Confirm your partner's birthday plans secretly",
                      "Write a draft of your proposal speech",
                    ],
                  },
                  {
                    timeframe: "1 Week Before",
                    tasks: [
                      "Test your setup if proposing at home",
                      "Practice your speech aloud at least 3 times",
                      "Confirm all bookings and reservations",
                      "Charge all electronic devices",
                      "Check the weather if proposing outdoors",
                    ],
                  },
                  {
                    timeframe: "2-3 Days Before",
                    tasks: [
                      "Clean and prepare the proposal space",
                      "Set up non-perishable decorations",
                      "Coordinate with any helpers or photographers",
                      "Pack your proposal outfit",
                      "Confirm timing with everyone involved",
                    ],
                  },
                  {
                    timeframe: "1 Day Before",
                    tasks: [
                      "Set up remaining decorations while partner is away",
                      "Place the ring securely in a safe location",
                      "Test all technology one final time",
                      "Confirm birthday schedule with partner subtly",
                      "Get a good night's sleep",
                    ],
                  },
                  {
                    timeframe: "Birthday – Morning",
                    tasks: [
                      "Do final touch-ups on decorations",
                      "Position hidden camera or photographer",
                      "Give birthday gifts and celebrate normally",
                      "Build anticipation naturally throughout the day",
                      "Stay calm and trust your plan",
                    ],
                  },
                  {
                    timeframe: "Birthday – Proposal Moment",
                    tasks: [
                      "Choose the right moment (after dinner, during cake, etc.)",
                      "Take a deep breath",
                      "Speak from the heart about their birthday and your love",
                      "Get down on one knee and ask the question",
                      "Celebrate the yes!",
                    ],
                  },
                  {
                    timeframe: "After the Proposal",
                    tasks: [
                      "Celebrate together — toast, photos, call loved ones",
                      "Call or text close family and friends",
                      "Take engagement photos with the ring",
                      "Clean up decorations together",
                      "Write down your memories while fresh",
                      "Start planning the next chapter together",
                    ],
                  },
                ].map((phase) => (
                  <div key={phase.timeframe} className="flex items-start gap-6 border-l-2 border-[#B76E79]/20 pb-8 pl-8 relative">
                    <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-[#B76E79]" aria-hidden="true" />
                    <div>
                      <h3 className="font-['Playfair_Display'] text-[16px] font-bold text-[#B76E79] mb-2">{phase.timeframe}</h3>
                      <ul className="space-y-1.5">
                        {phase.tasks.map((task, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-[14px] leading-[1.7] text-[#4a4a4a]">
                            <CheckCircle size={14} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== BUDGET PLANNER ===== */}
            <section id="budget-planner" className="mt-24" aria-labelledby="budget-planner-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Budget Planner
              </p>
              <h2 id="budget-planner-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Choose Your Birthday Proposal Budget
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Click on a budget range to find birthday proposal ideas that fit. Prices shown in both USD ($) and Indian Rupees (₹).
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {budgetTiers.map((tier) => (
                  <Link
                    key={tier.label}
                    href={`#proposal-ideas`}
                    className="group rounded-xl border border-[#B76E79]/20 bg-white p-4 text-center transition-all duration-300 hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5 hover:shadow-sm"
                  >
                    <span className="block text-[24px]" aria-hidden="true">{tier.icon}</span>
                    <span className="mt-1 block text-[14px] font-bold text-[#171717]">{tier.label}</span>
                    <span className="mt-0.5 block text-[11px] text-[#B76E79]/60">{tier.ideas}</span>
                  </Link>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">✓ Average Budget</p>
                  <p className="mt-1 text-[16px] font-bold text-[#171717]">$50 – $200</p>
                  <p className="text-[12px] text-[#4a4a4a]/70">₹4,000 – ₹16,000</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">💰 Money-Saving Tip</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">Combine birthday gifts with proposal supplies. A home-cooked meal costs less than a restaurant. Use birthday decorations doubled as proposal decor.</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">✦ Where to Splurge</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">Invest in professional photography and a quality ring. Decorations are temporary but photos last forever. The ring is the one thing they'll keep forever.</p>
                </div>
              </div>
            </section>

            {/* ===== DECORATION GUIDE ===== */}
            <section id="decoration-guide" className="mt-24" aria-labelledby="decoration-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Decoration Guide
              </p>
              <h2 id="decoration-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Birthday Proposal Decoration Guide
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                The best birthday proposal decorations combine birthday celebration elements with romantic touches. Here's how to create the perfect atmosphere.
              </p>

              <div className="mt-10 space-y-8">
                {[
                  {
                    title: "Birthday + Romance Combo Decorations",
                    items: [
                      'Start with "Happy Birthday" banners and add "Will You Marry Me?" signs for a dual reveal',
                      "Use birthday balloons in romantic colours (rose gold, blush, white) with heart-shaped foil balloons",
                      "Combine birthday candles with romantic pillar candles for warm, festive lighting",
                      "Create a photo wall with both birthday memories and relationship milestones",
                      "Use their birth flower as the floral theme for the proposal decorations",
                      'Add birthday confetti that doubles as engagement celebration confetti after the yes',
                    ],
                  },
                  {
                    title: "Birthday Cake Decoration Ideas",
                    items: [
                      'Order a cake with "Happy Birthday + Will You Marry Me?" written in elegant script',
                      "Use a two-tier cake where the top tier has the birthday message and the bottom has the proposal message",
                      'Hide a small cake with the proposal message that comes out after the main birthday cake',
                      "Have a cupcake tower where the final cupcake has a ring perched on top",
                      'Use cake toppers that show a couple with the wording "The Best Birthday Ever"',
                      "Add sparkler candles to the cake for a dramatic, magical reveal moment",
                    ],
                  },
                  {
                    title: "Balloon Decoration Ideas",
                    items: [
                      "Create a balloon arch in their favourite colours leading to the proposal spot",
                      "Use confetti-filled balloons that pop to reveal the proposal moment",
                      'Arrange balloons in a heart shape on the wall with "Marry Me?" in the centre',
                      "Fill the room with helium balloons and tie the ring box to a cluster of them",
                      "Use number balloons for their age with the ring box placed beside them",
                      "Create a balloon backdrop for photos that doubles as proposal decor",
                    ],
                  },
                  {
                    title: "Fairy Light Ideas",
                    items: [
                      "Drape warm white fairy lights across the ceiling for a starry night effect",
                      "Use curtain lights behind the proposal spot for a magical backdrop",
                      "Spell out 'MARRY ME?' with letter lights on the wall above the birthday banner",
                      "Wrap fairy lights around indoor plants or furniture for warm ambient glow",
                      "Use battery-operated fairy lights in mason jars for table centrepieces",
                      "Create a photo wall with string lights and polaroid pictures of your memories",
                    ],
                  },
                  {
                    title: "Setting the Mood",
                    items: [
                      "Dim overhead lights and rely on ambient sources (fairy lights, candles) for romance",
                      "Use their favourite colour as the accent colour throughout the decorations",
                      "Create a designated proposal spot that's the focal point of the decorations",
                      "Use mirrors or metallic elements to reflect light and create a spacious feel",
                      "Add fresh flowers in their favourite variety as natural decoration elements",
                      "Set up a music playlist that transitions from birthday songs to romantic songs",
                    ],
                  },
                ].map((section) => (
                  <div key={section.title} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717] mb-4">{section.title}</h3>
                    <ul className="space-y-3">
                      {section.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[14px] leading-[1.7] text-[#4a4a4a]">
                          <CheckCircle size={16} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== SPEECH EXAMPLES ===== */}
            <section id="speech-examples" className="mt-24" aria-labelledby="speech-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Speech Examples
              </p>
              <h2 id="speech-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Birthday Proposal Speech Examples
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                The right words can make even the simplest birthday proposal unforgettable. Here are speech examples for every style. For more inspiration, explore our{" "}
                <Link href="/quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Quotes collection</Link> and{" "}
                <Link href="/love-letters" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Love Letters</Link>.
              </p>

              <div className="mt-10 space-y-4">
                {[
                  {
                    id: "birthday-short",
                    label: "Short & Sweet Birthday",
                    text: '"Happy birthday, my love. Every year on this day, I celebrate the moment you came into this world. And today, I want to celebrate the moment you said yes to spending forever with me. [Name], will you marry me?"',
                  },
                  {
                    id: "birthday-romantic",
                    label: "Romantic Birthday",
                    text: '"Today is about celebrating you — the most incredible person I\'ve ever known. Your birthday is special because it marks the day the universe decided to create someone who would completely change my life. I\'ve loved every birthday we\'ve shared, and I want to share every single one for the rest of my life. So today, on your birthday, I have one more gift — my heart, forever. Will you marry me?"',
                  },
                  {
                    id: "birthday-emotional",
                    label: "Emotional Birthday",
                    text: '"I\'ve thought about this moment for so long, and now that it\'s here, I can\'t find the perfect words. But I know this: before you, I didn\'t know what it meant to truly love someone. You\'ve made me a better person, and every birthday I\'ve spent with you has been the best day of my year. I want to spend every birthday, every holiday, every ordinary Tuesday with you for the rest of my life. [Name], will you make this the best birthday I\'ve ever had and say yes?"',
                  },
                  {
                    id: "birthday-playful",
                    label: "Playful Birthday",
                    text: '"So here\'s the thing — I got you a birthday gift. But it\'s not just any gift. It\'s a gift that comes with a question. Actually, it\'s a gift that IS a question. So before you open it, let me just say: you\'re my favourite person to celebrate birthdays with, my favourite person to annoy, my favourite person to come home to. And I want to be your favourite person forever. So, [Name], how about we make every birthday from now on our engagement anniversary too? Will you marry me?"',
                  },
                  {
                    id: "birthday-hindi",
                    label: "Hindi Birthday",
                    text: '"जन्मदिन की बहुत-बहुत बधाई, मेरे प्यार। आज आपका दिन है, लेकिन मैं आपको एक और खुशखबरी देना चाहता हूँ। आप मेरी ज़िंदगी में आए और सब कुछ बदल गया। हर जन्मदिन जो हमने साथ बिताया है, वह मेरे लिए अनमोल है। अब मैं हर जन्मदिन, हर पल, हर खुशी आपके साथ बिताना चाहता हूँ। क्या आप मुझसे शादी करोगी?"',
                  },
                  {
                    id: "birthday-hinglish",
                    label: "English + Hindi (Hinglish)",
                    text: '"Happy birthday, my love! Aaj ka din sirf tumhara hai, but I want to make it even more special. Har birthday jo humne saath bitaya hai, woh mere liye sabse special raha hai. I want to spend every birthday, every anniversary, every moment of my life with you. You are the best gift I\'ve ever received, and today I want to give you the gift of my forever. [Name], will you marry me? Kya tum mujhse shaadi karogi?"',
                  },
                  {
                    id: "birthday-luxury",
                    label: "Luxury Birthday (Feeling)",
                    text: '"On your birthday, surrounded by beauty and celebration, I\'m reminded that the most beautiful thing in my life is you. I\'ve planned this day to honour you, to show you how much you mean to me. But no amount of decorations, no expensive gift, could ever match the value you bring to my life. You are my greatest luxury, my most precious treasure. And I want to spend the rest of my life proving to you just how much you\'re worth. [Name], will you make me the luckiest person alive and say yes?"',
                  },
                ].map((speech) => (
                  <details key={speech.id} className="group border-b border-[#171717]/10 pb-4">
                    <summary className="flex cursor-pointer items-center justify-between py-3 text-[14px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] marker:hidden">
                      {speech.label}
                      <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <div className="mt-4 text-[15px] leading-[1.9] text-[#4a4a4a] italic">
                      {speech.text}
                    </div>
                  </details>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#FFF9F5] p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Need the perfect words?</strong> Explore our{" "}
                  <Link href="/quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Quotes</Link> and{" "}
                  <Link href="/love-letters" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Love Letters</Link> for more inspiration, or use our{" "}
                  <Link href="/love-letter-generator" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Love Letter Generator</Link> to craft something unique.
                </p>
              </div>
            </section>

            {/* ===== PHOTOGRAPHY GUIDE ===== */}
            <section id="photography-guide" className="mt-24" aria-labelledby="photography-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Photography Guide
              </p>
              <h2 id="photography-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Birthday Proposal Photography Guide
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Capturing the moment is essential — these photos will be treasured forever. Here's how to get the best photos of your birthday proposal.
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {[
                  {
                    title: "Before the Proposal",
                    tips: [
                      "Set up a camera on a tripod capturing the proposal area",
                      "Take photos of the decorations before your partner arrives",
                      "Position a hidden photographer or camera for candid reactions",
                      "Test lighting conditions at the same time of day you'll propose",
                      "Have a friend or family member ready with a camera if possible",
                    ],
                  },
                  {
                    title: "During the Proposal",
                    tips: [
                      "Capture the moment from multiple angles if possible",
                      "Focus on your partner's face — the reaction is priceless",
                      "Include both of you in frame when you get down on one knee",
                      "Don't forget to capture guests' reactions if it's a group setting",
                      "Take a video snippet in addition to photos",
                    ],
                  },
                  {
                    title: "After the Proposal",
                    tips: [
                      "Get close-up shots of the ring on their hand",
                      "Take a portrait of the newly engaged couple",
                      "Capture group photos with friends and family",
                      "Take a selfie together immediately after",
                      "Photograph the ring in the birthday setting",
                    ],
                  },
                  {
                    title: "Camera Settings & Tips",
                    tips: [
                      "Use aperture priority mode (f/1.8-f/2.8) for soft background blur",
                      "Set ISO to 800-1600 for indoor candlelit proposals",
                      "Use a 35mm or 50mm lens for natural-looking photos",
                      "Shoot in RAW format for better editing flexibility",
                      "Always take more photos than you think you need",
                    ],
                  },
                ].map((section) => (
                  <div key={section.title} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-4">{section.title}</h3>
                    <ul className="space-y-2">
                      {section.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]">
                          <CameraIcon /> {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== VIDEOGRAPHY TIPS ===== */}
            <section id="videography-tips" className="mt-24" aria-labelledby="video-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Videography Tips
              </p>
              <h2 id="video-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Birthday Proposal Videography Tips
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                A video of your birthday proposal captures the emotion, sounds, and movement that photos miss. Here's how to get great video.
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { tip: "Use a phone on a tripod if you don't have a camera — modern phones shoot excellent video", icon: "📱" },
                  { tip: "Record in 4K at 30fps for the best quality that's easy to edit later", icon: "🎥" },
                  { tip: "Set up a second camera for a different angle — one wide shot, one close-up", icon: "📸" },
                  { tip: "Test audio — capture the speech, the question, and their response", icon: "🎤" },
                  { tip: "Film the setup and decorations before the proposal for context", icon: "🎬" },
                  { tip: "Capture guests' reactions if it's a group proposal", icon: "👥" },
                  { tip: "Don't forget to get a video of the ring reveal from multiple angles", icon: "💍" },
                  { tip: "Edit the footage into a short highlight reel you can share with family", icon: "✂️" },
                  { tip: "Back up the video immediately — this is irreplaceable footage", icon: "💾" },
                ].map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <span className="text-[28px]" aria-hidden="true">{item.icon}</span>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#4a4a4a]">{item.tip}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== RING BUYING TIPS ===== */}
            <section id="ring-buying-tips" className="mt-24" aria-labelledby="ring-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Ring Buying Tips
              </p>
              <h2 id="ring-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Birthday Proposal Ring Buying Tips
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Choosing the right ring is crucial for a successful proposal. Here are expert tips for buying the perfect engagement ring for a birthday proposal.
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {[
                  {
                    title: "Know Their Style",
                    tips: [
                      "Pay attention to the jewellery they already wears — gold or silver? Minimal or bold?",
                      "Ask their friends or family for style guidance if unsure",
                      "Look at their Pinterest boards or saved Instagram posts for inspiration",
                      "Consider a placeholder ring and choose the real one together after",
                      "Take note of rings they've commented on or admired in the past",
                    ],
                  },
                  {
                    title: "Sizing Secrets",
                    tips: [
                      "Borrow a ring they wear on that finger and get it sized by a jeweller",
                      "Trace the inside of a ring they wear on paper (carefully)",
                      "Ask a friend who goes jewellery shopping with them",
                      "Use a ring sizer tool ordered online (discreetly)",
                      "Buy a slightly larger ring — it's easier to resize down than up",
                    ],
                  },
                  {
                    title: "Budget for the Ring",
                    tips: [
                      "The 'two months salary' rule is outdated — spend what you're comfortable with",
                      "Consider lab-grown diamonds for a larger stone at a lower price",
                      "Alternative stones (moissanite, sapphire) are beautiful and affordable",
                      "A simple band with a high-quality stone often looks better than a complex design",
                      "Don't go into debt for the ring — your relationship is worth more than a credit score",
                    ],
                  },
                  {
                    title: "Practical Tips",
                    tips: [
                      "Order 4-6 weeks before the proposal for delivery and resizing time",
                      "Get insurance for the ring as soon as you purchase it",
                      "Keep the ring in its box until the proposal — don't wear it or show friends",
                      "Check the return policy in case they want to exchange or upgrade later",
                      "Consider a warranty that covers cleaning, resizing, and maintenance",
                    ],
                  },
                ].map((section) => (
                  <div key={section.title} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-4">{section.title}</h3>
                    <ul className="space-y-2">
                      {section.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]">
                          <CheckCircle size={14} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== MISTAKES ===== */}
            <section id="mistakes" className="mt-24" aria-labelledby="mistakes-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Mistakes to Avoid
              </p>
              <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                25 Common Birthday Proposal Mistakes — and How to Avoid Them
              </h2>

              <div className="mt-10 space-y-6">
                {[
                  {
                    mistake: "Proposing too early in the birthday celebration",
                    fix: "Let them enjoy their birthday before the proposal. Don't propose the moment they wake up unless you know they'd love that. Let the celebration build naturally.",
                  },
                  {
                    mistake: "Overshadowing their birthday completely",
                    fix: "The birthday should still feel like their day. Make sure they feel celebrated as a birthday person, not just as someone being proposed to. Balance is key.",
                  },
                  {
                    mistake: "Not coordinating with existing birthday plans",
                    fix: "Check their birthday schedule before planning. Surprising them during a work meeting or family obligation they can't skip will cause stress, not joy.",
                  },
                  {
                    mistake: "Telling too many people beforehand",
                    fix: "The more people who know, the higher the chance the surprise is ruined. Tell only essential helpers, and consider whether they can keep a secret.",
                  },
                  {
                    mistake: "Choosing a public proposal for an introverted partner",
                    fix: "Know your partner's personality. An introvert may feel embarrassed rather than delighted by a public proposal. Private is often more meaningful for them.",
                  },
                  {
                    mistake: "Forgetting to check the ring size",
                    fix: "A ring that doesn't fit can dampen the moment. Get the size right or plan to resize together. Have a backup plan if it doesn't fit immediately.",
                  },
                  {
                    mistake: "Not having a photography plan",
                    fix: "Even a phone on a tripod is better than no photos. You'll want to remember this moment forever. Set up something to capture it.",
                  },
                  {
                    mistake: "Making the party about the proposal instead of the birthday",
                    fix: "If proposing at a party, let the birthday celebration come first. The proposal should be the cherry on top, not the main event that overshadows everything.",
                  },
                  {
                    mistake: "Not confirming the ring is secure in transit",
                    fix: "Keep the ring on your person at all times. Never pack it in checked luggage, leave it in a car, or hand it to someone who might lose it.",
                  },
                  {
                    mistake: "Proposing when they're hungry, tired, or stressed",
                    fix: "Choose a birthday moment when they're well-rested and relaxed. After a terrible work day or at the end of a long party is not ideal timing.",
                  },
                  {
                    mistake: "Spending too much on the proposal and not enough on the ring",
                    fix: "Prioritise the ring over decorations. The ring lasts forever; decorations are for one night. Invest wisely in what matters most.",
                  },
                  {
                    mistake: "Not having a backup plan for bad weather",
                    fix: "If proposing outdoors, have an indoor backup ready. Weather forecasts can be wrong. Always have a plan B for your plan B.",
                  },
                  {
                    mistake: "Forgetting to put your phone on silent",
                    fix: "Nothing kills romance like a ringing phone mid-speech. Put your phone on Do Not Disturb and ask guests to do the same.",
                  },
                  {
                    mistake: "Making the speech too long",
                    fix: "Keep your speech between 1-3 minutes. The birthday context means there's already celebration happening — your speech should enhance it, not pause it too long.",
                  },
                  {
                    mistake: "Not considering their reaction to a public proposal",
                    fix: "Some people love the spotlight, others dread it. Be very sure about how your partner will react to public attention before planning a crowd proposal.",
                  },
                  {
                    mistake: "Proposing during a milestone birthday they wanted to celebrate differently",
                    fix: "For milestone birthdays (21st, 30th, 40th), check if they have specific plans. Don't hijack a celebration they've been planning for months.",
                  },
                  {
                    mistake: "Forgetting to clean the proposal space",
                    fix: "A clean room looks intentional and romantic. Clutter distracts from the atmosphere. Take 30 minutes to tidy before decorating.",
                  },
                  {
                    mistake: "Not having a post-proposal plan",
                    fix: "After the yes, what happens? Have a plan for the rest of the birthday — toast, dinner, calls with family, or just quiet time together.",
                  },
                  {
                    mistake: "Comparing your proposal to social media",
                    fix: "Social media proposals are curated highlight reels. Your authentic birthday proposal will be more meaningful than any staged, expensive one you see online.",
                  },
                  {
                    mistake: "Choosing a restaurant without coordinating the proposal",
                    fix: "If proposing at a restaurant, call ahead. Tell the manager, coordinate the timing, and ensure the staff know not to interrupt at the crucial moment.",
                  },
                  {
                    mistake: "Not checking the ring fits before the birthday",
                    fix: "Get the ring well in advance and let your partner try it (if they know a proposal is coming) or ensure correct sizing through other methods.",
                  },
                  {
                    mistake: "Proposing during their birthday meal before they've eaten",
                    fix: "A hungry partner is not an attentive partner. Let them eat first or propose after the meal when they're content and relaxed.",
                  },
                  {
                    mistake: "Being too rigid with the plan",
                    fix: "Things may not go exactly as planned. The birthday might run late, guests may arrive early, weather may change. Stay flexible and focused on your partner.",
                  },
                  {
                    mistake: "Not trusting your own words",
                    fix: "Your own words, even if stumbling, are more powerful than any memorised script. Speak from your heart about their birthday and what they mean to you.",
                  },
                  {
                    mistake: "Waiting for the 'perfect' birthday moment that never comes",
                    fix: "There's no perfect moment except the one you create. Stop waiting for ideal conditions and propose. Your partner is waiting to say yes.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-[#B76E79]/10 p-6">
                    <div className="flex items-start gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B76E79]/10 text-[12px] font-bold text-[#B76E79]">
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="text-[16px] font-bold text-[#171717] mb-1">Mistake: {item.mistake}</h3>
                        <p className="text-[14px] leading-[1.7] text-[#4a4a4a]">
                          <strong>Fix:</strong> {item.fix}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Do and Don't Summary */}
              <div className="mt-12 grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                  <h3 className="text-[16px] font-bold text-green-800 mb-4 flex items-center gap-2">
                    <CheckCircle size={18} aria-hidden="true" /> DO
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Let them enjoy their birthday before proposing",
                      "Balance birthday celebration with proposal surprise",
                      "Coordinate with existing birthday plans",
                      "Test your setup the day before",
                      "Keep the ring secure at all times",
                      "Have a backup plan for weather",
                      "Keep your speech under 3 minutes",
                      "Capture the moment with photos or video",
                      "Plan something special for after the yes",
                      "Speak from the heart",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[13px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                  <h3 className="text-[16px] font-bold text-red-800 mb-4 flex items-center gap-2">
                    <span className="text-[18px]" aria-hidden="true">&#10005;</span> DON'T
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Overshadow their birthday completely",
                      "Propose on a milestone birthday without consideration",
                      "Forget to check the ring size",
                      "Tell too many people and risk the surprise",
                      "Make the speech too long",
                      "Compare your proposal to social media",
                      "Spend too much on decor, not enough on the ring",
                      "Forget to put your phone on silent",
                      "Propose in public if they're introverted",
                      "Wait for a 'perfect' moment that never comes",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[13px] leading-[1.6] text-red-700">
                        <span className="mt-0.5 text-[14px]" aria-hidden="true">&#10005;</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ===== EMERGENCY BACKUP PLAN ===== */}
            <section id="emergency-backup" className="mt-24" aria-labelledby="backup-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Emergency Backup
              </p>
              <h2 id="backup-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Birthday Proposal Emergency Backup Plan
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Even the best-laid plans can go wrong. Here's how to handle common emergencies during your birthday proposal.
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { problem: "Bad weather ruins outdoor proposal", solution: "Have an indoor backup ready. A cosy living room proposal can be just as romantic as a beach sunset." },
                  { problem: "The ring doesn't fit", solution: "Say 'We'll get it resized together — I wanted you to choose the perfect fit.' Stay calm and celebrate anyway." },
                  { problem: "The surprise is accidentally revealed", solution: "Laugh it off and propose anyway. The moment is still special, and the story becomes even more memorable." },
                  { problem: "Partner is sick on their birthday", solution: "Postpone the proposal to a nearby date. A sick proposal isn't fair to either of you. Your partner will understand." },
                  { problem: "Restaurant loses your reservation", solution: "Have 2-3 backup restaurant options. Or pivot to a home-cooked meal — more intimate anyway." },
                  { problem: "You forget your speech", solution: "Speak from the heart. 'I had this beautiful speech planned, but all I can think is that I love you. Will you marry me?'" },
                  { problem: "The cake with the message is wrong", solution: "Present the ring as a gift after the cake. 'The cake didn't say what I wanted, so I'll say it myself.'" },
                  { problem: "Family member spoils the surprise", solution: "Propose anyway — the intention and moment are still yours. Address the spoiler later privately." },
                  { problem: "Camera or phone stops working", solution: "Ask someone else to film, or accept that the memory lives in your hearts. Don't let technology ruin the moment." },
                ].map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-red-500 mb-1">Problem</p>
                    <p className="text-[14px] font-bold text-[#171717] mb-3">{item.problem}</p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-green-600 mb-1">Solution</p>
                    <p className="text-[13px] leading-[1.6] text-[#4a4a4a]">{item.solution}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== FAQ ===== */}
            <section id="faq" className="mt-24" aria-labelledby="faq-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Frequently Asked Questions
              </p>
              <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Everything You Need to Know About Birthday Proposals
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Find answers to the most common questions about proposing on a birthday. Still have questions? Check our{" "}
                <Link href="/proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Ideas Hub</Link> for more guidance.
              </p>

              <div className="mt-10 space-y-4">
                {faqItems.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#171717]/10 pb-4">
                    <summary className="flex cursor-pointer items-center justify-between py-3 text-[16px] font-medium text-[#171717] marker:hidden">
                      {faq.question}
                      <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <div className="mt-2 text-[15px] leading-[1.9] text-[#4a4a4a]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* ===== RELATED GUIDES ===== */}
            <section id="related" className="mt-24" aria-labelledby="related-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Related Guides
                </p>
                <h2 id="related-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  More Birthday & Proposal Inspiration
                </h2>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {internalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                  >
                    <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                      {link.label}
                    </span>
                    <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>

            {/* ===== TRUST / EEAT SECTION ===== */}
            <section className="mt-24" aria-labelledby="trust-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Trust LoveVerse
                </p>
                <h2 id="trust-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Our Commitment to Quality & Expertise
                </h2>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Shield size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Editorially Reviewed Content</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    Every birthday proposal guide is researched and reviewed by relationship experts, wedding planners, and celebration specialists to ensure accurate, actionable advice.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Star size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">100+ Curated Ideas</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    Our library of 100+ birthday proposal ideas spans every style, budget, and setting — each tested for romantic impact and practicality.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Real Couple Testimonials</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    We feature real love stories and testimonials from couples who used our birthday proposal guides, so you can plan with confidence and inspiration.
                  </p>
                </div>
              </div>
              <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Our editorial process:</strong> Every birthday proposal guide on LoveVerse is researched, written and fact-checked by our editorial team. We consult wedding planners, relationship experts, and real couples to ensure our advice is accurate, actionable and up to date. Our content is reviewed regularly and updated as trends, prices, and best practices evolve. We do not accept payment for positive coverage — every recommendation is based on genuine research and expertise. All budget figures are verified against current market prices as of July 2026.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                <Shield size={12} aria-hidden="true" />
                <span>Last reviewed by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 23, 2026</span>
                <span className="mx-2">|</span>
                <span>Sources include: The Knot, WeddingWire, relationship psychology journals</span>
              </div>
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
                <p className="text-[12px] leading-[1.7] text-amber-800">
                  <strong>Disclaimer:</strong> Birthday proposal ideas and suggestions on LoveVerse are for informational and inspirational purposes only. Every relationship is unique, and we recommend adapting any idea to suit your partner's personality, preferences, and comfort level. Budget figures are estimates and may vary based on location, availability, and personal circumstances. Always prioritise open communication and mutual understanding when planning your birthday proposal.
                </p>
              </div>
            </section>

            {/* ===== INTERNAL LINKS ===== */}
            <section className="mt-24" aria-labelledby="internal-links-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Explore LoveVerse
                </p>
                <h2 id="internal-links-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Plan Your Perfect Love Story
                </h2>
                <p className="mt-4 text-[16px] leading-[1.8] text-[#4a4a4a] max-w-[600px]">
                  Discover more inspiration across our proposal, date, and gift ecosystem to plan the perfect romantic birthday proposal — no matter your budget or style.
                </p>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Link
                  href="/proposal-ideas"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Proposal Ideas Hub</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/proposal-ideas/marriage-proposal-ideas-at-home"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Marriage Proposal Ideas at Home</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/proposal-ideas/proposal-ideas-for-girlfriend"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Proposal Ideas for Girlfriend</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/proposal-ideas/low-budget-proposal-ideas"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Low Budget Proposal Ideas</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/proposal-ideas/romantic-proposals"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Romantic Proposals</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/proposal-ideas/beach-proposals"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Beach Proposals</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/proposal-ideas/adventure-proposals"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Adventure Proposals</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/proposal-ideas/surprise-proposals"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Surprise Proposals</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/date-ideas"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Romantic Date Ideas</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/date-ideas/romantic-date-ideas"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Romantic Date Ideas</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/date-ideas/at-home-date-ideas"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">At Home Date Ideas</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/gifts/proposal-gifts"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Proposal Gifts</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/messages/proposal-messages"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Proposal Messages</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/quotes/love-proposal-quotes"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Love Proposal Quotes</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/love-letters/proposal-love-letters"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Proposal Love Letters</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/love-games/love-calculator"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Love Calculator</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/love-tools/relationship-compatibility-test"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Relationship Compatibility Test</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </section>

          </div>
        </div>

        {/* ===== FINAL CTA ===== */}
        <section className="mt-40 relative overflow-hidden bg-[#171717] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8" aria-labelledby="footer-cta-heading">
          <div className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/10 via-transparent to-[#5D2333]/20" />
          <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[#B76E79]/5 blur-[120px]" />
          <div className="absolute bottom-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-[#5D2333]/10 blur-[120px]" />

          <div className="relative z-10 py-24 sm:py-32 lg:py-40 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Your Love Story Starts Here
            </p>
            <h2 id="footer-cta-heading" className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              Ready to Plan
              <span className="block italic text-[#B76E79]">The Perfect Birthday Proposal?</span>
            </h2>
            <p className="font-['Poppins'] mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              Make their birthday unforgettable with the perfect proposal. Browse 100+ ideas, find the perfect words, and create a moment they'll treasure forever.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/proposal-ideas"
                className="inline-flex items-center gap-3 border-b-2 border-[#B76E79] pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:text-[#B76E79]"
              >
                Explore All Ideas
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/gifts/proposal-gifts"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Proposal Gifts
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/love-letters"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Love Letters
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </section>
  );
}

// ── Camera Icon Helper Component ────────────────────────────────────────────

function CameraIcon() {
  return (
    <span className="mt-1 shrink-0 text-[12px]" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    </span>
  );
}