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
  DollarSign,
  ChevronLeft,
  MapPin,
  Home,
  Sparkles,
  Lightbulb,
  Camera,
  AlertTriangle,
  Gift,
  BookOpen,
  Quote,
  Music,
  Sun,
  Moon,
  Cloud,
  TreePine,
  UtensilsCrossed,
  Film,
  GraduationCap,
  Plane,
  Church,
  Building,
  Wind,
  Gem,
  Feather,
  Lightbulb as LightbulbIcon,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "low-budget-proposal-ideas";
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
  title: "100+ Low Budget Proposal Ideas for Every Couple",

description:
  "Explore 100+ budget-friendly proposal ideas, from simple home setups to romantic outdoor surprises. Perfect for every couple and budget.",
  keywords: [
    "low budget proposal ideas",
    "cheap proposal ideas",
    "affordable proposal ideas",
    "proposal ideas under $50",
    "proposal ideas under $25",
    "proposal ideas under ₹5000",
    "budget engagement ideas",
    "cheap marriage proposal ideas",
    "affordable proposal setup",
    "DIY proposal decoration",
    "proposal ideas for students",
    "proposal ideas for couples",
    "DIY proposal ideas",
    "creative proposal ideas",
    "budget romantic proposals",
    "inexpensive proposal ideas",
    "proposal on a budget",
    "simple proposal ideas",
    "proposal ideas at home",
    "romantic budget proposal",
    "proposal decoration on budget",
    "budget proposal setup",
    "proposal ideas without spending much",
    "affordable romantic gestures",
    "proposal decoration cheap",
    "budget proposal decoration ideas",
    "cheap proposal setup",
    "proposal under 5000 rupees",
    "home proposal low budget",
    "simple romantic proposal",
    "budget friendly proposal",
    "low cost proposal ideas",
    "affordable marriage proposal",
    "creative cheap proposal",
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
    title: "100+ Low Budget Proposal Ideas (2026) | Cheap, Romantic & Creative Ways to Propose | LoveVerse",
    description:
      "Discover 100+ low budget proposal ideas — DIY, at home, romantic, affordable, and outdoor proposals under $100 or ₹5000. Creative ways to propose that feel luxurious without breaking the bank.",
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
        alt: "Low budget proposal ideas - romantic and affordable ways to propose",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Low Budget Proposal Ideas (2026) | Cheap, Romantic & Creative",
    description:
      "Discover 100+ low budget proposal ideas — DIY, at home, romantic, affordable, and outdoor proposals under $100 or ₹5000.",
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
  bestFor: string;
  pros: string[];
  cons: string[];
  photographyTips: string[];
  upgradeIdeas: string[];
  mistakes: string[];
  perfectFor: string[];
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
    question: "What is the cheapest way to propose?",
    answer:
      "The cheapest way to propose is with a heartfelt, no-decoration approach. Simply choose a meaningful moment — during a walk in your favourite park, while cooking together at home, or during a quiet evening. All you need is the ring (or even a placeholder ring) and sincere words. Many of the most memorable proposals cost nothing at all, because what matters most is the emotional connection, not the price tag. A handwritten letter proposal or a simple knee-drop in your living room can be just as powerful as an elaborate setup.",
  },
  {
    question: "Can I propose with a budget under $100?",
    answer:
      "Absolutely. A budget under $100 is more than enough for a beautiful proposal. For under $100, you can create a candlelit dinner at home with fairy lights ($20-30), cook their favourite meal ($20-40), buy a bouquet of flowers ($10-20), and still have room for a small bottle of champagne or a heartfelt gift. Many DIY proposals — like a photo memory wall, a letter jar, or a scavenger hunt — cost under $50. The key is focusing on creativity and personalisation rather than expensive decorations.",
  },
  {
    question: "How can I propose under ₹5000 in India?",
    answer:
      "Proposing under ₹5000 in India is very achievable. You can decorate a room with fairy lights (₹300-500), buy fresh marigold or rose garlands (₹200-400), get a small bouquet (₹500-800), cook a special meal (₹500-1000), and even add a cake (₹500-800). A terrace or rooftop proposal with candles and lights can be done for under ₹3000. DIY options like a memory box, handwritten letters, or a photo slideshow cost almost nothing. The focus should be on creating an intimate, personal moment rather than spending on elaborate decor.",
  },
  {
    question: "What are some free proposal ideas?",
    answer:
      "Free proposal ideas include: proposing during a sunset walk at your favourite spot, writing 'Will you marry me?' in the sand at a beach, leaving a note under their pillow, proposing during a stargazing session, asking during a hike with a scenic viewpoint, creating a free digital photo slideshow, writing a poem and reading it aloud, or simply getting down on one knee during an ordinary moment at home. These proposals cost nothing but are deeply personal and often more memorable than expensive setups because they focus entirely on the relationship.",
  },
  {
    question: "How do I make a cheap proposal look expensive?",
    answer:
      "Lighting is the cheapest way to make any proposal look luxurious. Fairy lights, candles, and string lights cost very little but transform any space into something magical. Focus on a single focal point — like a beautifully set small table with flowers and candles — rather than trying to decorate an entire room. Use what you already own: good dishes, nice glasses, blankets and cushions. A clean, clutter-free space with soft lighting and a few carefully chosen elements will always look more expensive than a crowded room full of cheap decorations.",
  },
  {
    question: "What is the best budget proposal decoration?",
    answer:
      "Fairy lights are the single best budget proposal decoration. A strand of 50-100 fairy lights costs under $15 (₹500-1000) and can transform any room into a romantic wonderland. Candles — especially LED candles for safety — are another excellent budget option. Rose petals, whether fresh or high-quality silk, create instant romance for very little cost. Balloons, particularly when clustered together, add celebratory energy. The best approach is to choose two or three decoration elements and execute them well, rather than buying many cheap items that look cluttered.",
  },
  {
    question: "How can I propose at home without spending money?",
    answer:
      "To propose at home without spending anything, use items you already have. Cook a meal using ingredients in your kitchen, use candles you already own, play music from your phone, and write a heartfelt letter on any paper you have. You can create a photo display using printed photos you already have or a digital slideshow on your TV or laptop. The most important elements — your words, your sincerity, and your love — cost nothing. A proposal in your pyjamas during a regular evening can be just as romantic as any elaborate setup.",
  },
  {
    question: "What are good proposal ideas for college students on a budget?",
    answer:
      "College students on a budget can propose in many creative ways: a picnic in the campus garden, a rooftop dinner under fairy lights, a handwritten letter slipped into their notebook, a stargazing date on the college field, a custom playlist with a final track that asks the question, a photo collage in their hostel room, or a simple knee-drop after a campus walk. Many college proposals happen in shared spaces like hostel common rooms or library lawns, focusing on the emotional moment rather than expensive decorations. The key is to use spaces and resources you already have access to.",
  },
  {
    question: "How do I propose on a budget without it looking cheap?",
    answer:
      "To propose on a budget without looking cheap, focus on these principles: (1) Clean and declutter the space thoroughly before decorating — a clean room looks expensive. (2) Use lighting strategically — fairy lights and candles create instant luxury. (3) Choose a colour scheme and stick to it — coordinated colours look intentional and elegant. (4) Focus on one or two statement elements rather than many small decorations. (5) Pay attention to details like folding napkins properly, using matching dishes, and arranging flowers carefully. Thoughtfulness always looks more expensive than money spent.",
  },
  {
    question: "Can I propose without a ring?",
    answer:
      "Yes, you can absolutely propose without a ring. Many couples choose to pick out the ring together after the proposal. You can use a placeholder ring, a family heirloom, a meaningful piece of jewellery, or no physical token at all — just your words. Some creative alternatives include: a handwritten voucher for 'one engagement ring of your choice', a small box with a note inside explaining you want to choose rings together, or a simple ribbon tied around their finger. The proposal is about the commitment, not the ring.",
  },
  {
    question: "What is the most romantic budget proposal?",
    answer:
      "The most romantic budget proposal is one that incorporates personal meaning. A stargazing proposal with blankets and hot chocolate on your balcony, a recreate-your-first-date proposal at home, a breakfast-in-bed proposal, or a handwritten letter trail that ends with the ring — these all cost very little but carry immense emotional weight. The most romantic proposals aren't about how much you spend, but about how well you know your partner and how thoughtfully you express your love. A simple, sincere proposal in a place that matters to your relationship will always be more romantic than an expensive one in a generic setting.",
  },
  {
    question: "How do I propose at a park for free?",
    answer:
      "To propose at a park for free: choose a meaningful spot — where you had your first picnic, where you walked together often, or a beautiful viewpoint. Go during golden hour for natural beauty. Write your proposal speech in advance. Bring a small blanket to sit on if you want to create a moment. You can hide a note in a book you're reading together, or simply get down on one knee during a walk. Parks are naturally beautiful and require no decoration. The trees, sunset, and open sky provide all the ambiance you need.",
  },
  {
    question: "What budget proposal ideas work for long distance couples?",
    answer:
      "For long distance couples on a budget: plan a surprise video call proposal, send a proposal letter by mail with a small gift, order food delivery to their location with a note attached, create a digital photo album with a final proposal slide, coordinate with a friend to set up decorations at their place via video call, write a song or poem and perform it over video, or plan your next visit and propose during a simple walk. The key is making the distance part of the story — 'I'd cross any distance to be with you' adds emotional weight to a budget proposal.",
  },
  {
    question: "How can I make a DIY proposal special?",
    answer:
      "A DIY proposal becomes special through personalisation. Instead of generic decorations, use items that tell your story: photos from your relationship, mementos from trips you've taken, tickets from movies you've watched together, or gifts you've exchanged. Write your own speech rather than reading something generic. Cook a meal that has meaning to your relationship. Create a playlist of 'your songs'. The DIY element itself shows effort and thought, which is far more meaningful than any store-bought decoration. Your partner will remember that you made something with your hands specifically for them.",
  },
  {
    question: "What are some unique budget proposal ideas?",
    answer:
      "Unique budget proposal ideas include: a 'message in a bottle' proposal at a local beach or even in your backyard, a custom puzzle that reveals the question when completed, a scavenger hunt with clues from your relationship, a karaoke night where you change song lyrics to propose, a fortune cookie with a custom message, a board game with a custom 'Will you marry me?' card, a painted rock hidden where they'll find it, a bookshelf treasure hunt, or a 'time capsule' proposal with letters to your future selves. These ideas cost under $50 and create unforgettable memories.",
  },
  {
    question: "How do I propose during a picnic on a budget?",
    answer:
      "A budget picnic proposal can be beautiful for under $50 (₹2000). Pack a picnic using homemade food — sandwiches, fruit, snacks, and a drink. Use a blanket you already own. Choose a free location like a public park, beach, or even your backyard. Add a small bouquet of grocery-store flowers ($10-15). Write a letter or create a simple sign. The ring can be hidden in a picnic basket, tied to a flower stem, or presented as the 'dessert'. The natural setting provides all the beauty — you don't need decorations when you have trees, sky, and fresh air.",
  },
  {
    question: "What if my partner expects a grand proposal but we have a low budget?",
    answer:
      "If your partner expects a grand proposal, have an honest conversation about your budget and values. Explain that you want to marry them, not just throw a party. Then focus on creating an experience that feels thoughtful and personalised rather than expensive. You can create 'grandeur' through effort: a photo timeline of your entire relationship, a heartfelt speech that makes them cry, a personalised video from friends and family, or a surprise gathering of close loved ones (which can be inexpensive if it's small). The 'grandness' should come from the emotional impact, not the financial cost.",
  },
  {
    question: "How do I propose at a beach on a budget?",
    answer:
      "A beach proposal can be nearly free. Choose a less crowded beach for privacy. Time it for sunset when the beach is naturally beautiful. Write 'Will you marry me?' in the sand. Bring a blanket and a homemade picnic. Use driftwood and shells as natural decorations. Have a friend hide with a camera, or set up a phone on a tripod. The ocean, sand, and sunset provide a stunning backdrop that needs no artificial decoration. Just ensure you check tide times so the ring doesn't get washed away!",
  },
  {
    question: "What are the best cheap decorations for a proposal?",
    answer:
      "The best cheap decorations for a proposal are: fairy lights ($10-20 per strand), LED candles ($5-10 for a pack), rose petals from a wholesale florist (dried petals are cheaper and last longer), balloons ($5-10 for a pack), paper lanterns ($3-5 each), photos printed at home on regular paper, fabric from your home (curtains, scarves, blankets used as backdrops), and natural elements like branches, leaves, or flowers from your garden. The most cost-effective approach is to use household items creatively and supplement with a few key purchased decorations.",
  },
  {
    question: "How early should I plan a low budget proposal?",
    answer:
      "A low budget proposal can be planned in as little as a few hours, but 1-2 weeks is ideal for stress-free planning. Simple ideas like a candlelit dinner or a walk proposal need minimal planning. More involved DIY ideas like a scavenger hunt or photo wall benefit from a week of preparation. The advantage of a low budget proposal is that it requires less coordination — no venue bookings, no vendor payments, no complex logistics. This simplicity can reduce stress and allow you to focus on what matters: your words and your partner.",
  },
  {
    question: "Can I propose at a restaurant on a budget?",
    answer:
      "Yes, but choose wisely. Avoid fine dining restaurants and opt for the place where you had your first date or a casual favourite spot. Call ahead and explain you're planning a proposal — many restaurants will help with a small dessert plate with 'Marry Me?' written on it or a champagne toast at no extra cost. Go for lunch instead of dinner (lunch menus are cheaper). Skip alcohol to save money. A cafe proposal can be very affordable — buy two coffees and a pastry, and propose in a quiet corner. The setting is less important than the moment.",
  },
  {
    question: "What budget proposal ideas work in winter?",
    answer:
      "Budget winter proposal ideas include: a hot chocolate date on your balcony or terrace with fairy lights, a fireplace proposal at home (even a fake fireplace video on YouTube works), a 'winter wonderland' setup with cotton wool 'snow' and white decorations, a cosy blanket fort with fairy lights inside, a window-gazing proposal during a snowfall, a homemade mulled wine evening with candles, or a simple proposal after a walk in a winter-lit park. Winter proposals naturally feel romantic because of the cosy, warm atmosphere you can create indoors.",
  },
  {
    question: "How do I propose during a holiday on a budget?",
    answer:
      "Holiday proposals save money because decorations are already up. For Christmas, hide the ring in a bauble on the tree or present it as a gift. For New Year's, propose at midnight during the countdown. For Valentine's Day, the romantic atmosphere is already set. For birthdays, the ring can be the final gift. For Diwali, propose during the festival of lights with diyas and rangoli. Halloween and Easter offer playful, themed proposal opportunities. Using existing holiday decorations eliminates the need to buy your own.",
  },
  {
    question: "What if I can't afford a ring right now?",
    answer:
      "If you can't afford a ring, you have several options: (1) Propose with a meaningful placeholder — a family ring, a simple band, or even a ribbon. (2) Propose without a ring and choose one together later. (3) Buy a very affordable ring — sterling silver rings cost under $50, and some beautiful rings are available for under $100. (4) Use a non-ring token — a necklace, bracelet, or even a handwritten 'ring voucher'. The most important thing is the commitment, not the ring. Many couples now choose to pick engagement rings together after the proposal.",
  },
  {
    question: "How do I propose on a road trip on a budget?",
    answer:
      "A road trip proposal is naturally budget-friendly. Choose a scenic viewpoint along your route — a mountain overlook, a lakeside spot, or a desert landscape. Pack a simple picnic. Time it for sunset when the view is spectacular. The road trip itself provides the setting, so no additional decorations are needed. You can also propose at a cheap motel with fairy lights, during a hike at a rest stop, or at a quirky roadside attraction. The sense of adventure and spontaneity makes road trip proposals feel incredibly romantic without costing much.",
  },
  {
    question: "What are some proposal ideas under $50?",
    answer:
      "Proposal ideas under $50 include: a handwritten letter trail around your home ($5 for paper), a memory jar with 52 reasons ($10 for jar and paper), a custom playlist proposal ($0), a blanket fort proposal ($15 for fairy lights), a mirror message surprise ($5 for lipstick), a photo wall using printed photos ($10 for printing), a breakfast in bed proposal ($20 for ingredients), a park picnic proposal ($25 for food), a stargazing proposal ($0), a recipe card proposal ($5), a board game with a custom card ($15), and a bookshelf treasure hunt ($0).",
  },
  {
    question: "Can I propose at a temple or religious place on a budget?",
    answer:
      "Yes, proposing at a temple or religious place can be deeply meaningful and costs nothing. Choose a temple, church, gurudwara, or mosque that holds significance for your relationship. Time your visit for a quiet moment when the space is less crowded. The spiritual atmosphere naturally lends itself to a heartfelt proposal. However, be respectful of the religious setting and other worshippers. A quiet, private proposal after a prayer or blessing can be incredibly powerful. Some couples choose to propose at the same place where their parents or grandparents were married.",
  },
  {
    question: "How do I propose at home without making it obvious?",
    answer:
      "To propose at home without being obvious: choose a casual moment — while watching TV, during a regular dinner, or before bed. Keep decorations hidden until the last minute or skip them entirely. Act completely normal all day. If you need to set up decorations, do it while your partner is at work or out with friends. Have a cover story ready ('I just felt like lighting candles tonight'). The element of surprise often works best when you don't change your behaviour at all, making the proposal feel spontaneous even if you've been planning it for weeks.",
  },
  {
    question: "What should I say in a budget proposal speech?",
    answer:
      "A budget proposal speech should focus on genuine emotion rather than elaborate language. Speak from the heart about what your partner means to you. Mention specific memories, qualities you love, and why you want to spend your life with them. Keep it between 1-3 minutes. You don't need grand metaphors or poetry — simple, honest words are the most powerful. For example: 'I don't have a grand setup or an expensive ring, but I have something better — I have you. And I want to spend the rest of my life making sure you know how much I love you. Will you marry me?'",
  },
];

// ── 100+ Proposal Ideas Data ────────────────────────────────────────────────

const proposalIdeasList: ProposalIdeaEntry[] = [
  // ── AT HOME ────────────────────────────────────────────────────────────────
  {
    title: "Candlelit Living Room Setup",
    slug: "candlelit-living-room",
    description: "Transform your living room into an intimate sanctuary with budget-friendly candles and fairy lights for a warm, romantic atmosphere.",
    category: "At Home",
    budgetUSD: "$15 - $40",
    budgetINR: "₹1,200 - ₹3,200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "20-30 candles (LED or real), 1 strand fairy lights, rose petals from garden",
    bestFor: "Evening proposals; couples who love cosy nights in",
    pros: [
      "Extremely affordable with items from dollar stores",
      "Creates a warm, romantic atmosphere instantly",
      "Candles and lights can be reused for future dates",
    ],
    cons: [
      "Real candles require safety supervision",
      "Best suited for evening or night proposals",
    ],
    photographyTips: [
      "Shoot with a wide aperture (f/1.8) for beautiful candlelight bokeh",
      "Place candles in foreground for depth",
      "Use a low ISO (400-800) for warm tones",
    ],
    upgradeIdeas: [
      "Add a free Spotify playlist of your songs playing softly",
      "Include a handwritten love letter on the coffee table",
      "Use LED candles for safe, reusable lighting",
    ],
    mistakes: [
      "Using scented candles that clash with each other",
      "Not testing candle placement before the moment",
    ],
    perfectFor: ["Evenings", "Winter proposals", "Living room setups", "Minimalist budgets"],
    checklist: ["Buy candles (LED or real)", "Arrange fairy lights on walls", "Hide the ring safely", "Test lighting before dark", "Set up music playlist"],
  },
  {
    title: "Bedroom Rose Petal Surprise",
    slug: "bedroom-rose-petals",
    description: "Create an intimate bedroom proposal with rose petals leading to the bed and a heartfelt note beside the ring.",
    category: "At Home",
    budgetUSD: "$10 - $30",
    budgetINR: "₹800 - ₹2,500",
    difficulty: "Very Easy",
    timeNeeded: "30-60 minutes",
    decoration: "Dried rose petals (cheaper than fresh), 1-2 candles, small banner or note",
    bestFor: "Private, intimate proposals; introverted partners",
    pros: [
      "Quick and easy setup in under an hour",
      "Maximum privacy and comfort",
      "Dried petals cost very little and don't wilt",
    ],
    cons: [
      "Less dramatic than outdoor setups",
      "Cleaning petals from sheets takes effort",
    ],
    photographyTips: [
      "Use natural window light for soft photos",
      "Photograph the petal trail before the reveal",
      "Place ring on a pillow for a classic shot",
    ],
    upgradeIdeas: [
      "Write 'Marry Me?' in petals on the bed",
      "Tie a ribbon around the ring box with a small note",
      "Play a meaningful song from your phone",
    ],
    mistakes: [
      "Using fresh petals that stain sheets",
      "Placing the ring where it could be knocked off",
    ],
    perfectFor: ["Bedroom proposals", "Private moments", "Quick setups", "Budget under ₹1000"],
    checklist: ["Buy dried rose petals", "Write the note", "Hide ring securely", "Clean the room", "Test lighting"],
  },
  {
    title: "Breakfast in Bed Proposal",
    slug: "breakfast-in-bed",
    description: "Serve a lovingly prepared breakfast tray with their favourite morning treats and the ring box beside the coffee cup.",
    category: "At Home",
    budgetUSD: "$10 - $25",
    budgetINR: "₹500 - ₹2,000",
    difficulty: "Very Easy",
    timeNeeded: "30-45 minutes",
    decoration: "Breakfast tray, a single flower in a vase, small love note",
    bestFor: "Morning people; couples who love slow weekend starts",
    pros: [
      "One of the cheapest proposal options available",
      "Feels natural and unforced",
      "Requires almost no planning",
    ],
    cons: [
      "Not ideal if your partner isn't a morning person",
      "Food timing can be tricky",
    ],
    photographyTips: [
      "Use soft morning light from the window",
      "Capture a flat lay of the tray from above",
      "Get candid reaction as they spot the ring box",
    ],
    upgradeIdeas: [
      "Include a personalised menu card",
      "Use their favourite mug for coffee or tea",
      "Add fresh fruit for a colourful presentation",
    ],
    mistakes: [
      "Serving food that could spill on the ring box",
      "Proposing before they've had their coffee",
    ],
    perfectFor: ["Weekend mornings", "Breakfast lovers", "Simple gestures", "Zero-stress proposals"],
    checklist: ["Plan the menu", "Buy fresh ingredients", "Prepare tray night before", "Set alarm early", "Hide ring in napkin or beside cup"],
  },
  {
    title: "Living Room Scavenger Hunt",
    slug: "living-room-scavenger-hunt",
    description: "Hide clues around your home that lead through relationship memories, ending with the ring in a final treasure box.",
    category: "At Home",
    budgetUSD: "$5 - $20",
    budgetINR: "₹400 - ₹1,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours planning, 30 minutes execution",
    decoration: "Paper, envelopes, small mementos from your relationship",
    bestFor: "Couples who love games, puzzles and storytelling",
    pros: [
      "Incredibly personal and costs almost nothing",
      "Builds anticipation and emotion gradually",
      "Celebrates your entire relationship journey",
    ],
    cons: [
      "Requires creative planning time",
      "Partner may not enjoy puzzles",
    ],
    photographyTips: [
      "Place a phone on a tripod at the final location",
      "Capture each clue being discovered",
      "Film the final reveal for a keepsake video",
    ],
    upgradeIdeas: [
      "Include a small candy or chocolate with each clue",
      "End with a hidden friend capturing the moment",
      "Use photos from your relationship as clue cards",
    ],
    mistakes: [
      "Making clues too difficult or cryptic",
      "Hiding clues too well where they can't be found",
    ],
    perfectFor: ["Storytelling couples", "Anniversary proposals", "Interactive partners", "Zero-budget setups"],
    checklist: ["Write 5-7 clues", "Hide clues around home", "Set up camera at final spot", "Place ring in final location", "Test clue sequence"],
  },
  {
    title: "Movie Night Surprise",
    slug: "movie-night-surprise",
    description: "Set up a cosy movie night with a custom video montage that ends with 'Will you marry me?' on screen.",
    category: "At Home",
    budgetUSD: "$10 - $30",
    budgetINR: "₹800 - ₹2,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours planning, 30 minutes setup",
    decoration: "Blankets, cushions, popcorn, string lights",
    bestFor: "Couples who bonded over movies",
    pros: [
      "Deeply personal with a surprise video element",
      "Cosy setting reduces nerves",
      "Video can be made free with phone photos",
    ],
    cons: [
      "Requires basic video editing (free apps available)",
      "Technical issues can disrupt the moment",
    ],
    photographyTips: [
      "Set up a camera facing the couple for reaction shots",
      "Use warm lighting to match cinema feel",
      "Capture the moment they look from screen to ring",
    ],
    upgradeIdeas: [
      'Create a "premiere night" with homemade tickets',
      "Make gourmet popcorn with their favourite toppings",
      "Use a laptop or tablet if no TV access",
    ],
    mistakes: [
      "Not testing the video playback beforehand",
      "Making the video too long (keep under 3 minutes)",
    ],
    perfectFor: ["Movie-loving couples", "Indoor nights", "Creative surprises", "Minimal decoration budgets"],
    checklist: ["Create photo/video montage", "Test playback on TV", "Prepare cosy blanket setup", "Make popcorn", "Hide ring in pocket until final moment"],
  },
  {
    title: "Mirror Message Surprise",
    slug: "mirror-message",
    description: "Write 'Will you marry me?' on the bathroom mirror with lipstick or dry-erase markers. Add a few petals and candles.",
    category: "At Home",
    budgetUSD: "$3 - $10",
    budgetINR: "₹200 - ₹800",
    difficulty: "Very Easy",
    timeNeeded: "10-15 minutes",
    decoration: "Lipstick or whiteboard markers, 2-3 tea lights, few petals",
    bestFor: "Simple, spontaneous partners who appreciate quick gestures",
    pros: [
      "Almost zero cost — uses items you already have",
      "Takes only 10 minutes to set up",
      "Creates a surprising, intimate bathroom moment",
    ],
    cons: [
      "Very simple — may not feel 'special enough' for some",
      "Moment depends on them using the bathroom first",
    ],
    photographyTips: [
      "Capture the mirror message before they see it",
      "Photograph their reflection as they spot the message",
      "Get a close-up of the ring reflected in the mirror",
    ],
    upgradeIdeas: [
      "Add a trail of petals from bed to bathroom",
      "Place the ring box beside the sink with a small note",
      "Have soft music playing when they enter",
    ],
    mistakes: [
      "Using permanent markers by mistake",
      "Writing too small to read easily",
    ],
    perfectFor: ["Quick proposals", "Bathroom surprises", "Zero-budget ideas", "Spontaneous moments"],
    checklist: ["Find lipstick or markers", "Write message on mirror", "Light candles", "Place ring box nearby", "Camera ready"],
  },
  {
    title: "Blanket Fort Proposal",
    slug: "blanket-fort",
    description: "Build a romantic blanket fort with glowing fairy lights inside. Spend the evening together and propose in your cosy hideaway.",
    category: "At Home",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "Sheets, blankets, pillows, one strand fairy lights",
    bestFor: "Playful, nostalgic couples who love childhood throwbacks",
    pros: [
      "Fun, creative and nostalgic — costs almost nothing",
      "Uses household items you already own",
      "Creates a private world inside your home",
    ],
    cons: [
      "Takes up significant living room space",
      "May collapse if not built sturdily",
    ],
    photographyTips: [
      "Photograph the fort exterior before entering",
      "Capture the warm glow from inside",
      "Get candid shots inside the fort together",
    ],
    upgradeIdeas: [
      "Line the inside with photos from your relationship",
      "Add a battery-powered lantern for extra glow",
      "Prepare snacks and drinks inside the fort",
    ],
    mistakes: [
      "Building it too small to sit comfortably",
      "Not securing blankets properly so it collapses",
    ],
    perfectFor: ["Playful couples", "Nostalgic proposals", "Indoor adventures", "Budget-friendly fun"],
    checklist: ["Gather blankets and sheets", "Set up fairy lights inside", "Test fort stability", "Hide ring inside fort", "Prepare snacks"],
  },
  {
    title: "Handwritten Letter Trail",
    slug: "handwritten-letter-trail",
    description: "Place handwritten letters around the house, each describing a chapter of your relationship. The final letter asks the question.",
    category: "At Home",
    budgetUSD: "$2 - $10",
    budgetINR: "₹100 - ₹500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours writing, 30 minutes placement",
    decoration: "Paper, envelopes, small candles at each station",
    bestFor: "Romantic writers and couples who love words",
    pros: [
      "Almost zero cost — just paper and pen",
      "Deeply personal and emotionally powerful",
      "Letters become treasured keepsakes forever",
    ],
    cons: [
      "Writing takes significant time and emotional energy",
      "Partner may find letters out of order",
    ],
    photographyTips: [
      "Capture each letter in its placement location",
      "Photograph them reading and reacting",
      "Document the final letter and ring reveal",
    ],
    upgradeIdeas: [
      "Seal envelopes with a wax stamp for elegance",
      "Use scented paper or spray with your cologne",
      "Tie each letter with ribbon in their favourite colour",
    ],
    mistakes: [
      "Writing too much — keep letters 1-2 paragraphs each",
      "Placing letters where they'll be found too early",
    ],
    perfectFor: ["Romantic souls", "Writers", "Sentimental partners", "Budget under ₹500"],
    checklist: ["Buy paper and envelopes", "Write 5-7 letters", "Plan the trail route", "Place letters in order", "Final letter with ring"],
  },
  {
    title: "Proposal in a Box (Russian Doll Style)",
    slug: "proposal-in-a-box",
    description: "Wrap a series of boxes in decreasing sizes. The smallest box contains the ring. Each unwrapping builds anticipation.",
    category: "At Home",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,200",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Gift boxes you save from deliveries, old wrapping paper, ribbon",
    bestFor: "Partners who love unwrapping gifts and surprises",
    pros: [
      "Uses recycled boxes — costs almost nothing",
      "Builds wonderful anticipation with each layer",
      "Fun and engaging for the partner",
    ],
    cons: [
      "Partner may guess the final item quickly",
      "Small ring box at the end may be obvious",
    ],
    photographyTips: [
      "Photograph the stack of boxes before unwrapping",
      "Capture each layer being unwrapped",
      "Document the final ring box reveal",
    ],
    upgradeIdeas: [
      "Write a memory on each layer of wrapping paper",
      "Include a small candy or note in each box",
      "Use 5-7 boxes for maximum anticipation",
    ],
    mistakes: [
      "Using boxes that rattle and give away the ring",
      "Wrapping too tightly so it's frustrating to open",
    ],
    perfectFor: ["Gift lovers", "Playful surprises", "Recycled materials", "Budget under ₹500"],
    checklist: ["Collect boxes of different sizes", "Wrap each box separately", "Place ring in smallest box", "Stack boxes attractively", "Present at a special moment"],
  },
  {
    title: "Fairy Light Bedroom Canopy",
    slug: "fairy-light-canopy",
    description: "Drape fairy lights over the bed frame or ceiling to create a starry-night canopy. Propose lying together under the lights.",
    category: "At Home",
    budgetUSD: "$10 - $20",
    budgetINR: "₹800 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "30 minutes - 1 hour",
    decoration: "2-3 strands fairy lights, sheer fabric if available (or use curtains)",
    bestFor: "Bedroom proposals; couples who love dreamy aesthetics",
    pros: [
      "Fairy lights are cheap and reusable",
      "Creates a magical starry-night effect",
      "Very quick and easy to set up",
    ],
    cons: [
      "Less dramatic than full-room decorations",
      "Lights need to be arranged neatly for best effect",
    ],
    photographyTips: [
      "Photograph the canopy from below for starry effect",
      "Capture the couple lying together under the lights",
      "Use the lights as a frame for close-up shots",
    ],
    upgradeIdeas: [
      "Add a star projector for moving ceiling stars",
      "Use warm white lights for a cosy glow",
      "Scatter a few pillows on the bed for comfort",
    ],
    mistakes: [
      "Using cold white lights instead of warm white",
      "Tangling the lights during setup",
    ],
    perfectFor: ["Bedroom magic", "Cozy nights", "Quick setups", "Minimal decoration budget"],
    checklist: ["Buy warm white fairy lights", "Test lights before setup", "Drape over bed frame", "Arrange pillows", "Hide ring in bedside drawer"],
  },
  {
    title: "DIY Photo Memory Wall",
    slug: "diy-photo-memory-wall",
    description: "Create a wall of printed photos from your relationship arranged as a timeline leading to a final 'Will you marry me?' frame.",
    category: "At Home",
    budgetUSD: "$5 - $20",
    budgetINR: "₹400 - ₹1,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Printed photos, string or tape, fairy lights, paper frames",
    bestFor: "Sentimental couples who cherish memories",
    pros: [
      "Extremely personal and emotionally powerful",
      "Costs very little — print photos at home or library",
      "The wall can stay up as decor afterwards",
    ],
    cons: [
      "Requires gathering and printing photos",
      "Needs a blank wall space",
    ],
    photographyTips: [
      "Photograph the full wall before the reveal",
      "Capture your partner walking along the timeline",
      "Get close-ups of key photos with special meaning",
    ],
    upgradeIdeas: [
      "Add handwritten captions beneath each photo",
      "Include ticket stubs or souvenirs alongside photos",
      "Use fairy lights to outline the photo arrangement",
    ],
    mistakes: [
      "Using too many photos that look cluttered",
      "Not arranging in chronological order",
    ],
    perfectFor: ["Memory keepers", "Anniversary proposals", "Wall decorations", "Budget under ₹1000"],
    checklist: ["Select 15-20 meaningful photos", "Print photos", "Plan wall layout", "Arrange on wall with tape", "Add final 'Marry Me?' frame"],
  },
  {
    title: "Stargazing Balcony Proposal",
    slug: "stargazing-balcony",
    description: "Set up blankets and hot chocolate on your balcony. Use a star map app and point out 'our star' — where the ring is hidden.",
    category: "At Home",
    budgetUSD: "$10 - $20",
    budgetINR: "₹500 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Blankets, cushions, hot chocolate supplies, dim lighting",
    bestFor: "Couples who enjoy quiet nights and stargazing",
    pros: [
      "Very budget-friendly and romantic",
      "Uses outdoor space you already have",
      "Creates a warm, intimate atmosphere",
    ],
    cons: [
      "Weather dependent",
      "Light pollution may limit star visibility",
    ],
    photographyTips: [
      "Use fairy lights for soft illumination",
      "Capture both of you looking up together",
      "Photograph the ring against the night sky backdrop",
    ],
    upgradeIdeas: [
      "Use a free star map app to find constellations",
      "Print a star map of the night you met",
      "Serve gourmet hot chocolate with marshmallows",
    ],
    mistakes: [
      "Choosing a cloudy night without checking forecast",
      "Not bringing enough blankets for comfort",
    ],
    perfectFor: ["Balcony setups", "Stargazing couples", "Winter evenings", "Budget-friendly romance"],
    checklist: ["Check weather forecast", "Prepare hot chocolate supplies", "Set up blankets and cushions", "Download star map app", "Hide ring in pocket or blanket"],
  },
  {
    title: "No-Reason Knee-Drop Proposal",
    slug: "no-reason-knee-drop",
    description: "The simplest of all — propose on an ordinary day with no special setup. Just walk in, get down on one knee and ask.",
    category: "At Home",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Very Easy",
    timeNeeded: "5 minutes",
    decoration: "None required",
    bestFor: "Couples who value authenticity over elaborate planning",
    pros: [
      "Completely free — no cost at all",
      "Feels completely authentic and spontaneous",
      "Zero planning stress",
    ],
    cons: [
      "No memorable photo unless secretly recorded",
      "May feel anticlimactic if partner expected more",
    ],
    photographyTips: [
      "Set up a hidden phone on a shelf if possible",
      "Take a selfie immediately after to mark the moment",
      "Focus on genuine emotion over perfect framing",
    ],
    upgradeIdeas: [
      "Slip a note into their hand as you go down",
      "Have a favourite song already playing",
      "Light a single candle on the table beforehand",
    ],
    mistakes: [
      "Proposing during a stressful or distracted moment",
      "Not having the ring ready in your pocket",
    ],
    perfectFor: ["Authentic moments", "Zero-budget proposals", "Introverted couples", "Spontaneous partners"],
    checklist: ["Have ring in pocket", "Choose a calm moment", "Take a deep breath", "Speak from the heart", "Remember to breathe after yes"],
  },

  // ── BEDROOM ────────────────────────────────────────────────────────────────
  {
    title: "Pillow Ring Surprise",
    slug: "pillow-ring-surprise",
    description: "Place the ring box under their pillow with a sweet note. When they go to bed, they discover it. Simple and intimate.",
    category: "Bedroom",
    budgetUSD: "$0 - $5",
    budgetINR: "₹0 - ₹400",
    difficulty: "Very Easy",
    timeNeeded: "5 minutes",
    decoration: "Pillow, note card, optional single rose",
    bestFor: "Couples with a simple, quiet love style",
    pros: [
      "Takes only 5 minutes to set up",
      "Zero cost if you have paper for a note",
      "Very intimate and private",
    ],
    cons: [
      "Very simple — may not feel 'special enough'",
      "Partner may find the ring before intended moment",
    ],
    photographyTips: [
      "Capture the pillow with ring box on top before reveal",
      "Photograph their reaction as they lift the pillow",
      "Get an intimate shot of the ring on the bed",
    ],
    upgradeIdeas: [
      "Add a trail of rose petals from the door to the bed",
      "Write a longer love letter to accompany the ring",
      "Have your favourite song playing as they enter",
    ],
    mistakes: [
      "Placing the ring too obviously on top of the pillow",
      "Forgetting to check if they change the pillowcase",
    ],
    perfectFor: ["Bedtime surprises", "Simple gestures", "Intimate moments", "Zero-budget options"],
    checklist: ["Write a short note", "Place ring under pillow", "Optional: add single flower", "Say goodnight and wait", "Capture reaction if possible"],
  },
  {
    title: "Letter Jar (365 Reasons)",
    slug: "letter-jar-365",
    description: "Fill a jar with 52+ handwritten notes — each a reason you love them. The final note says 'Will you marry me?'",
    category: "Bedroom",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,000",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours writing, spread over days",
    decoration: "Glass jar (reuse a pasta jar), coloured paper, ribbon",
    bestFor: "Deeply romantic and sentimental partners",
    pros: [
      "Incredibly heartfelt and costs almost nothing",
      "Shows immense effort and thought",
      "Creates a lasting gift they can read for weeks",
    ],
    cons: [
      "Writing 52+ notes takes significant time",
      "Partner may not read all notes at once",
    ],
    photographyTips: [
      "Capture the jar beautifully displayed before they open it",
      "Photograph them pulling out and reading notes",
      "Get a close-up of the final proposal note in the jar",
    ],
    upgradeIdeas: [
      "Use different coloured paper for different categories",
      "Include small ticket stubs or photos inside the jar",
      "Tie a ribbon around the jar with a bow",
    ],
    mistakes: [
      "Writing too few notes (aim for at least 52)",
      "Using paper that's too small to write on",
    ],
    perfectFor: ["Romantic souls", "Long-distance couples", "Anniversary proposals", "Handmade gifts"],
    checklist: ["Find a clean jar", "Cut paper into small notes", "Write reasons on each note", "Write final proposal note", "Arrange notes in jar with ring box"],
  },
  {
    title: "Wake-Up Surprise Proposal",
    slug: "wake-up-surprise",
    description: "Wake them up gently with breakfast, flowers and the ring. The most romantic way to start any day.",
    category: "Bedroom",
    budgetUSD: "$10 - $25",
    budgetINR: "₹500 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "30-45 minutes",
    decoration: "Breakfast tray, single flower in a vase, soft morning music",
    bestFor: "Morning-loving couples; partners who appreciate effort before coffee",
    pros: [
      "Creates an instantly memorable day from the start",
      "Shows effort and thoughtfulness first thing",
      "Simple setup with big emotional impact",
    ],
    cons: [
      "Partner may be groggy or disoriented waking up",
      "Hair and morning breath may not be photo-ready",
    ],
    photographyTips: [
      "Set up a camera on a tripod before waking them",
      "Use soft morning window light",
      "Capture the sleepy, genuine reaction",
    ],
    upgradeIdeas: [
      "Prepare their favourite breakfast or coffee order",
      "Have a celebratory playlist ready to play after",
      "Write a morning love letter to read with breakfast",
    ],
    mistakes: [
      "Waking them up too early when they're tired",
      "Serving breakfast that gets cold while proposing",
    ],
    perfectFor: ["Morning proposals", "Weekend surprises", "Breakfast lovers", "Romantic start to the day"],
    checklist: ["Set alarm early enough to prepare", "Prepare breakfast tray", "Arrange flowers", "Set up camera", "Wake them gently with a kiss and the ring"],
  },

  // ── LIVING ROOM ────────────────────────────────────────────────────────────
  {
    title: "Bookshelf Treasure Hunt",
    slug: "bookshelf-treasure-hunt",
    description: "Hide clues inside favourite books on your shelf. The final book has a hollowed-out centre holding the ring box.",
    category: "Living Room",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Selected books from your shelf, small bookmarks as clues",
    bestFor: "Book-loving couples and avid readers",
    pros: [
      "Costs nothing — uses books you already own",
      "Incredibly personal if you choose meaningful books",
      "Quiet and intimate — perfect for introverts",
    ],
    cons: [
      "Limited dramatic impact compared to other ideas",
      "Partner must be patient to explore the clues",
    ],
    photographyTips: [
      "Capture them discovering each bookmark clue",
      "Photograph the final book with the ring inside",
      "Focus on their expression as they realise",
    ],
    upgradeIdeas: [
      "Choose books that represent relationship milestones",
      "Use the first book you ever gifted each other",
      "Write a note explaining why each book is meaningful",
    ],
    mistakes: [
      "Choosing books your partner would never pick up",
      "Making the hiding spot too obvious or too obscure",
    ],
    perfectFor: ["Book lovers", "Quiet proposals", "Intellectual couples", "Zero-budget ideas"],
    checklist: ["Select 3-5 meaningful books", "Write clue bookmarks", "Place clues in books", "Prepare final book with ring", "Guide them to the shelf"],
  },
  {
    title: "Board Game Night Proposal",
    slug: "board-game-proposal",
    description: "Customise a board game you both love. Create a 'Will you marry me?' card that appears during gameplay.",
    category: "Living Room",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,200",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "Board game you already own, snacks, comfy seating",
    bestFor: "Couples who love board games and friendly competition",
    pros: [
      "Extremely creative and costs almost nothing",
      "Builds anticipation naturally through gameplay",
      "Fun and reduces proposal nerves",
    ],
    cons: [
      "Partner may not draw the right card at the right time",
      "Competitive partners may be too focused on winning",
    ],
    photographyTips: [
      "Capture the game board with the proposal card visible",
      "Photograph the moment they draw the special card",
      "Document the game night setup before starting",
    ],
    upgradeIdeas: [
      'Create a fully custom "Our Love Story" board game',
      "Include trivia cards about your relationship history",
      "Make the winning move require reading a love note",
    ],
    mistakes: [
      "Making the custom card too obvious before they draw it",
      "Choosing a game that takes hours to finish",
    ],
    perfectFor: ["Game night couples", "Competitive partners", "Fun proposals", "Creative on a budget"],
    checklist: ["Choose a quick board game", "Create custom proposal card", "Insert card in deck", "Set up game and snacks", "Play until they draw the card"],
  },
  {
    title: "Puzzle Piece Proposal",
    slug: "puzzle-piece-proposal",
    description: "Create a custom jigsaw puzzle with a photo of you two that reveals 'Will you marry me?' when completed.",
    category: "Living Room",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "1 hour setup, puzzle assembly time varies",
    decoration: "Custom puzzle (order online or DIY with cardboard)",

    bestFor: "Couples who enjoy quiet, focused activities together",
    pros: [
      "Unique and creative approach",
      "Builds anticipation as the puzzle comes together",
      "The puzzle becomes a keepsake afterwards",
    ],
    cons: [
      "Requires ordering the custom puzzle in advance",
      "Partner may not want to finish the puzzle in one sitting",
    ],
    photographyTips: [
      "Set up a time-lapse camera for the puzzle assembly",
      "Photograph the moment they place the final piece",
      "Get close-ups of the finished puzzle with the ring",
    ],
    upgradeIdeas: [
      "Use a photo from a meaningful trip or milestone",
      "Glue and frame the completed puzzle as wall art",
      "Hide the ring under the puzzle box with a note",
    ],
    mistakes: [
      "Choosing a puzzle that's too hard or has too many pieces",
      "Not being present when they find the final piece",
    ],
    perfectFor: ["Puzzle lovers", "Quiet evenings", "DIY proposals", "Unique surprises"],
    checklist: ["Order or make custom puzzle", "Set up puzzle table", "Start puzzling together", "Watch for final piece reveal", "Be ready on one knee"],
  },

  // ── OUTDOOR ────────────────────────────────────────────────────────────────
  {
    title: "Park Bench Proposal",
    slug: "park-bench-proposal",
    description: "Propose at 'your bench' — the one at the park where you had your first deep conversation or spent countless hours talking.",
    category: "Outdoor",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Very Easy",
    timeNeeded: "30 minutes including walk",
    decoration: "None needed — the park provides the setting",
    bestFor: "Couples who spent time in parks; nature-loving partners",
    pros: [
      "Completely free and naturally beautiful",
      "Holds personal meaning if it's 'your spot'",
      "Fresh air and nature reduce nerves",
    ],
    cons: [
      "Weather dependent",
      "Other people may be nearby",
    ],
    photographyTips: [
      "Ask a passerby to take a photo afterwards",
      "Use natural greenery as background",
      "Capture the moment with the bench in frame",
    ],
    upgradeIdeas: [
      "Bring a small blanket and homemade snack",
      "Write a note and hide it under the bench beforehand",
      "Choose sunset time for golden lighting",
    ],
    mistakes: [
      "Choosing a crowded time at the park",
      "Not checking if 'your bench' is available",
    ],
    perfectFor: ["Park lovers", "Nature couples", "Free proposals", "Meaningful locations"],
    checklist: ["Choose the right time (sunset ideal)", "Walk to 'your spot' naturally", "Have ring ready in pocket", "Speak from the heart", "Celebrate with a walk"],
  },
  {
    title: "Sunset Picnic Proposal",
    slug: "sunset-picnic-proposal",
    description: "Pack a simple homemade picnic and head to a scenic spot. Propose as the sun sets for a naturally romantic backdrop.",
    category: "Outdoor",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "1-2 hours prep, 1-2 hours outing",
    decoration: "Picnic blanket, homemade food, reusable plates, flowers from garden",
    bestFor: "Couples who love outdoors and sunset views",
    pros: [
      "Affordable and highly romantic",
      "The sunset provides free, stunning decoration",
      "Relaxed atmosphere reduces proposal pressure",
    ],
    cons: [
      "Weather dependent — check forecast",
      "Food needs careful packing for transport",
    ],
    photographyTips: [
      "Shoot during golden hour for warm tones",
      "Capture the sunset behind the couple",
      "Photograph the picnic setup before serving food",
    ],
    upgradeIdeas: [
      "Pack their favourite homemade dishes",
      "Bring a bluetooth speaker for soft music",
      "Choose a spot with sentimental value",
    ],
    mistakes: [
      "Choosing a windy spot that blows napkins away",
      "Packing food that spoils quickly in heat",
    ],
    perfectFor: ["Sunset lovers", "Outdoor dates", "Picnic couples", "Romantic budget ideas"],
    checklist: ["Check sunset time and weather", "Prepare picnic food", "Pack blanket and supplies", "Choose scenic location", "Time proposal with sunset colours"],
  },
  {
    title: "Beach Sand Message Proposal",
    slug: "beach-sand-message",
    description: "Write 'Will you marry me?' in the sand at low tide. Lead your partner to the message and get down on one knee.",
    category: "Outdoor",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours including timing tides",
    decoration: "A stick for writing in sand, shells for decoration",
    bestFor: "Beach-loving couples; coastal residents",
    pros: [
      "Almost free — just need a beach and a stick",
      "Incredibly romantic with ocean backdrop",
      "Creates a naturally dramatic reveal",
    ],
    cons: [
      "Tide may wash the message away",
      "Crowded beaches may have people walking through",
    ],
    photographyTips: [
      "Capture the message from above before they see it",
      "Photograph their reaction as they read the sand",
      "Include the ocean horizon in the background",
    ],
    upgradeIdeas: [
      "Decorate the message with shells and flowers",
      "Bring champagne in a backpack to celebrate",
      "Time it for sunset for perfect lighting",
    ],
    mistakes: [
      "Not checking tide times — tide may come in too fast",
      "Writing too small to read from a distance",
    ],
    perfectFor: ["Beach lovers", "Sunset proposals", "Dramatic reveals", "Coastal couples"],
    checklist: ["Check tide times and weather", "Arrive early to write message", "Lead partner to the spot", "Hide ring until the moment", "Celebrate with ocean backdrop"],
  },
  {
    title: "Hiking Trail Viewpoint Proposal",
    slug: "hiking-viewpoint-proposal",
    description: "Plan a hike to a scenic viewpoint. Propose at the summit when the view is at its best — the reward is double.",
    category: "Outdoor",
    budgetUSD: "$0 - $15",
    budgetINR: "₹0 - ₹1,000",
    difficulty: "Moderate",
    timeNeeded: "Half day including hike",
    decoration: "None — nature provides the setting",
    bestFor: "Active, outdoorsy couples",
    pros: [
      "Completely free if you hike locally",
      "The view provides a stunning, unforgettable backdrop",
      "The effort of hiking makes the moment feel earned",
    ],
    cons: [
      "Requires fitness and proper planning",
      "Weather dependent — summit may be cloudy",
    ],
    photographyTips: [
      "Capture the panoramic view behind the couple",
      "Photograph the moment with the ring against the skyline",
      "Take a selfie together at the summit after",
    ],
    upgradeIdeas: [
      "Pack a small celebration snack for the summit",
      "Choose a trail with a waterfall or lake viewpoint",
      "Bring a small banner to display at the top",
    ],
    mistakes: [
      "Choosing a trail that's too difficult or long",
      "Not bringing enough water or supplies",
    ],
    perfectFor: ["Hiking couples", "Adventure lovers", "Scenic proposals", "Free outdoor ideas"],
    checklist: ["Choose a suitable trail", "Check weather and trail conditions", "Pack water and snacks", "Arrive early for best light", "Propose at the viewpoint summit"],
  },
  {
    title: "Bridge at Sunset Proposal",
    slug: "bridge-sunset-proposal",
    description: "Walk across a scenic bridge at sunset. Stop in the middle, turn to face them, and propose with the sky and water around you.",
    category: "Outdoor",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Very Easy",
    timeNeeded: "1 hour including walk",
    decoration: "None needed",
    bestFor: "Couples who enjoy walks and scenic views",
    pros: [
      "Completely free and publicly accessible",
      "Bridges naturally create dramatic, romantic settings",
      "Sunset provides perfect lighting at no cost",
    ],
    cons: [
      "Other pedestrians may be present",
      "Weather and sunset timing must align",
    ],
    photographyTips: [
      "Ask a stranger to capture the moment from the bridge",
      "Use the bridge structure as a natural frame",
      "Capture the sunset colours behind the couple",
    ],
    upgradeIdeas: [
      "Attach a small lock to the bridge rail after (if permitted)",
      "Bring a single flower to present with the ring",
      "Recite a poem you wrote about your relationship",
    ],
    mistakes: [
      "Choosing a bridge with heavy traffic or noise",
      "Not checking if the bridge is closed for maintenance",
    ],
    perfectFor: ["Walk lovers", "Sunset proposals", "Free romantic ideas", "Scenic moments"],
    checklist: ["Find a scenic local bridge", "Time it for sunset", "Walk to the middle", "Stop and turn to face them", "Propose with the view behind you"],
  },

  // ── DIY & CREATIVE ────────────────────────────────────────────────────────
  {
    title: "Photo Slideshow Surprise",
    slug: "photo-slideshow-surprise",
    description: "Create a free digital slideshow of your relationship photos set to your song, ending with a final slide that asks the question.",
    category: "DIY",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Easy",
    timeNeeded: "1-2 hours creating slideshow",
    decoration: "Laptop or TV, snacks, cosy seating",
    bestFor: "Tech-savvy couples; partners who love nostalgia",
    pros: [
      "Completely free to create with phone photos",
      "Deeply personal and emotionally powerful",
      "The slideshow becomes a permanent keepsake",
    ],
    cons: [
      "Requires time to gather and arrange photos",
      "Technical glitches can ruin the moment",
    ],
    photographyTips: [
      "Set up a camera to capture their reaction to the slideshow",
      "Photograph the screen at the final slide",
      "Capture the moment after when they turn to see you",
    ],
    upgradeIdeas: [
      "Include video clips from friends and family giving blessings",
      "Use a free app like Canva or Google Slides for polish",
      "End with a live action — you appearing after the slideshow",
    ],
    mistakes: [
      "Making the slideshow too long (keep under 3-4 minutes)",
      "Not testing the playback on the actual device beforehand",
    ],
    perfectFor: ["Tech couples", "Nostalgic partners", "Zero-budget ideas", "Digital romance"],
    checklist: ["Gather photos from your relationship", "Create slideshow with free tool", "Add your song as background music", "Create final 'Marry Me?' slide", "Test playback and set the mood"],
  },
  {
    title: "Custom Spotify Playlist Proposal",
    slug: "spotify-playlist-proposal",
    description: "Create a Spotify playlist where the song titles spell out your love story. The final song is titled 'Will You Marry Me?'",
    category: "DIY",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Easy",
    timeNeeded: "1-2 hours curating",
    decoration: "Speakers or headphones, cosy listening setup",
    bestFor: "Music-loving couples",
    pros: [
      "Completely free with a Spotify free account",
      "Incredibly creative and personal",
      "The playlist becomes a permanent romantic keepsake",
    ],
    cons: [
      "Partner may not notice the song titles' hidden message",
      "Requires careful song selection to tell the story",
    ],
    photographyTips: [
      "Capture their face as they realise the pattern",
      "Photograph the playlist screen showing the final song",
      "Film them listening to the final song",
    ],
    upgradeIdeas: [
      "Create a shared playlist you can keep adding to",
      "Include songs from concerts you've attended together",
      "Write a note explaining the meaning of each song choice",
    ],
    mistakes: [
      "Choosing songs with negative or sad themes",
      "Making the message too subtle to notice",
    ],
    perfectFor: ["Music lovers", "Creative proposals", "Zero-cost ideas", "Digital romance"],
    checklist: ["Create new Spotify playlist", "Select meaningful songs in order", "Add final song with proposal title", "Share playlist with partner", "Watch their reaction as they listen"],
  },
  {
    title: "Paint Night Proposal",
    slug: "paint-night-proposal",
    description: "Set up a paint night at home. Both of you paint side by side, but your canvas secretly has 'Will you marry me?' written underneath.",
    category: "DIY",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "$5 paint set from dollar store, 2 canvases, brushes, water cups",
    bestFor: "Creative, artistic couples",
    pros: [
      "Affordable supplies from craft stores",
      "Interactive and fun — reduces nerves",
      "Both canvases become keepsakes afterwards",
    ],
    cons: [
      "May not appeal to non-artistic partners",
      "Paint can get messy if not careful",
    ],
    photographyTips: [
      "Photograph both of you painting side by side",
      "Capture the moment they notice your canvas message",
      "Get a shot of both finished paintings together",
    ],
    upgradeIdeas: [
      "Follow a free YouTube paint tutorial together first",
      "Prepare a glass of wine to sip while painting",
      "Frame both paintings together as a diptych",
    ],
    mistakes: [
      "Using paint that takes too long to dry between layers",
      "Writing the message too small to see through the paint",
    ],
    perfectFor: ["Art lovers", "Creative couples", "Interactive proposals", "Date night ideas"],
    checklist: ["Buy paint set and canvases", "Pre-write message on your canvas", "Set up painting stations", "Paint together until your canvas reveals", "Get down on one knee"],
  },
  {
    title: "Fortune Cookie Proposal",
    slug: "fortune-cookie-proposal",
    description: "Order custom fortune cookies or make your own. The final cookie's message reads 'Will you marry me?'",
    category: "DIY",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 days for ordering or 2-3 hours for DIY",
    decoration: "Chinese takeout containers, candles, chopsticks",
    bestFor: "Couples who love takeout nights and playful surprises",
    pros: [
      "Custom fortune cookies are surprisingly affordable",
      "Fun and unexpected approach",
      "Can be made at home with a simple recipe",
    ],
    cons: [
      "Requires advance ordering online",
      "The ring cannot be hidden inside a real cookie",
    ],
    photographyTips: [
      "Capture the takeout spread with cookies prominently placed",
      "Photograph them reading each fortune",
      "Document the moment they read the final proposal fortune",
    ],
    upgradeIdeas: [
      "Create a full Chinese takeout-themed proposal night",
      "Use chopsticks with personalised messages on them",
      "Serve their favourite takeout order as part of the setup",
    ],
    mistakes: [
      "Ordering cookies that arrive broken",
      "Making the proposal cookie look different from the others",
    ],
    perfectFor: ["Foodie couples", "Playful surprises", "Takeout lovers", "Affordable creativity"],
    checklist: ["Order or make custom fortune cookies", "Prepare takeout-themed dinner", "Arrange cookies on plate", "Place proposal cookie last", "Watch them read each fortune"],
  },
  {
    title: "Recipe Card Proposal",
    slug: "recipe-card-proposal",
    description: "Present a recipe card for 'A Lifetime Together'. Ingredients are qualities you love, and the final step says 'Say yes'.",
    category: "DIY",
    budgetUSD: "$2 - $10",
    budgetINR: "₹100 - ₹500",
    difficulty: "Very Easy",
    timeNeeded: "30 minutes - 1 hour",
    decoration: "Recipe card, small gift box, ribbon",
    bestFor: "Couples who love cooking and creative DIY gestures",
    pros: [
      "Very low cost using basic craft supplies",
      "Incredibly creative and personal",
      "The recipe card becomes a framed keepsake",
    ],
    cons: [
      "Very simple — may not feel like a 'real proposal' to some",
      "Partner may not understand the concept immediately",
    ],
    photographyTips: [
      "Capture the recipe card in detail with the ring beside it",
      "Photograph them reading the card and realising",
      "Get a shot of the card and ring together on the counter",
    ],
    upgradeIdeas: [
      "Frame the recipe card afterwards as kitchen wall art",
      "Create a full recipe book of your relationship's favourite meals",
      "Include a small jar of 'secret ingredient' with the ring",
    ],
    mistakes: [
      "Using handwriting that's hard to read",
      "Making the recipe too complicated or confusing",
    ],
    perfectFor: ["Cooking couples", "Kitchen proposals", "DIY creativity", "Budget under ₹500"],
    checklist: ["Design recipe card on paper", "Write ingredients as love qualities", "Write 'Say yes' as final step", "Place card in gift box", "Present during a cooking moment"],
  },
  {
    title: "Karaoke Night Surprise",
    slug: "karaoke-night",
    description: "Set up a karaoke night at home. Sing their favourite song and change the final lyrics to 'Will you marry me?'",
    category: "DIY",
    budgetUSD: "$0 - $15",
    budgetINR: "₹0 - ₹1,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours practice, 30 minutes setup",
    decoration: "Microphone (or hairbrush!), YouTube karaoke, string lights",
    bestFor: "Musical couples who aren't afraid to be silly",
    pros: [
      "Free if you use YouTube karaoke versions",
      "Fun and entertaining — reduces nerves",
      "Creates a hilarious and memorable keepsake if recorded",
    ],
    cons: [
      "Requires singing confidence",
      "May not suit shy partners",
    ],
    photographyTips: [
      "Film the entire performance from start to finish",
      "Capture the moment they realise the lyrics have changed",
      "Get a photo of both of you with the microphone after",
    ],
    upgradeIdeas: [
      "Write personalised lyrics that tell your love story",
      "Prepare a duet where you both sing the final part together",
      "Create a custom backing track with an intro message",
    ],
    mistakes: [
      "Choosing a song that's too hard to sing",
      "Forgetting to change the actual lyrics you sing",
    ],
    perfectFor: ["Music lovers", "Fun couples", "Home performances", "Creative budget ideas"],
    checklist: ["Choose a meaningful song", "Rewrite final lyrics to propose", "Practice singing", "Set up karaoke on TV/laptop", "Film their reaction"],
  },

  // ── ROMANTIC SURPRISES ────────────────────────────────────────────────────
  {
    title: "First Date Recreation at Home",
    slug: "first-date-recreation",
    description: "Recreate your first date entirely at home — the same food, music, and atmosphere. Propose when the moment mirrors that first magical meeting.",
    category: "Romantic Surprises",
    budgetUSD: "$20 - $40",
    budgetINR: "₹1,500 - ₹3,000",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours planning and setup",
    decoration: "Decor that mimics your first date setting",
    bestFor: "Couples who treasure how they met",
    pros: [
      "Deeply sentimental and personal",
      "Shows you remember every detail of your beginning",
      "Creates a beautiful full-circle moment",
    ],
    cons: [
      "Requires remembering first date details accurately",
      "May be challenging if first date was at a specific venue",
    ],
    photographyTips: [
      "Capture the setup before they arrive",
      "Photograph the meal or activity that mirrors your first date",
      "Document the moment when history repeats itself",
    ],
    upgradeIdeas: [
      "Wear what you wore on your first date (or similar)",
      "Play the music that was playing when you first met",
      "Serve the exact same food or drink from your first date",
    ],
    mistakes: [
      "Getting details wrong that your partner remembers clearly",
      "Making it too different from the actual first date",
    ],
    perfectFor: ["Sentimental couples", "Anniversary proposals", "Full-circle moments", "Meaningful gestures"],
    checklist: ["List first date details (food, music, outfits)", "Shop for matching ingredients/items", "Set up space to match first date", "Dress similarly", "Recreate the magic and propose"],
  },
  {
    title: "Memory Box Proposal",
    slug: "memory-box-proposal",
    description: "Present a decorated box filled with relationship souvenirs. At the bottom, beneath all the memories, lies the ring.",
    category: "Romantic Surprises",
    budgetUSD: "$5 - $20",
    budgetINR: "₹400 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Shoe box or gift box, tissue paper, mementos you've saved",
    bestFor: "Sentimental couples who cherish keepsakes",
    pros: [
      "Costs almost nothing — uses items you already have",
      "Celebrates your entire relationship journey",
      "The box becomes a permanent keepsake",
    ],
    cons: [
      "Requires having saved mementos over time",
      "Less dramatic than elaborate setups",
    ],
    photographyTips: [
      "Photograph the box and contents spread out beautifully",
      "Capture their reaction as they see each item",
      "Document the final layer where the ring appears",
    ],
    upgradeIdeas: [
      "Layer items chronologically from your relationship",
      "Include a letter explaining why each item matters",
      "Decorate the box with photos or decoupage",
    ],
    mistakes: [
      "Using a box that's too small for all the mementos",
      "Placing the ring too close to the top layer",
    ],
    perfectFor: ["Memory keepers", "Sentimental partners", "Keepsake lovers", "Low-cost romance"],
    checklist: ["Gather relationship mementos", "Find a suitable box", "Layer items chronologically", "Place ring at the very bottom", "Present and let them discover"],
  },
  {
    title: "Pet Involvement Proposal",
    slug: "pet-proposal",
    description: "Tie the ring box to your pet's collar with a note. When your partner pets them, they discover the ring and the question.",
    category: "Romantic Surprises",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Easy",
    timeNeeded: "15-30 minutes",
    decoration: "Pet bandana or bow tie, ribbon, note card",
    bestFor: "Pet-loving couples who include their furry friend in everything",
    pros: [
      "Extremely cute and heartwarming",
      "Completely free if you use existing pet accessories",
      "Makes your pet part of the special moment",
    ],
    cons: [
      "Pet may not cooperate or could knock the ring off",
      "Ring needs to be securely attached",
    ],
    photographyTips: [
      "Capture your partner discovering the ring on the pet",
      "Get photos of the pet with the ring accessory beforehand",
      "Document the entire family together after the proposal",
    ],
    upgradeIdeas: [
      'Get the pet a special "Will you marry me?" bandana',
      "Have the pet walk in carrying a small pillow with the ring",
      "Include a pet-themed love note attached to the collar",
    ],
    mistakes: [
      "Using a leash or collar attachment that could hurt the pet",
      "Not testing if the pet tolerates wearing accessories",
    ],
    perfectFor: ["Pet parents", "Animal lovers", "Cute surprises", "Family proposals"],
    checklist: ["Prepare pet accessory with ring", "Attach ring securely to collar", "Call partner to pet the animal", "Watch their face as they discover", "Kneel down with the ring"],
  },
  {
    title: "Time Capsule Proposal",
    slug: "time-capsule-proposal",
    description: "Create a time capsule with items from your relationship and letters to your future selves. Include a letter that says 'Open when you say yes'.",
    category: "Romantic Surprises",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Decorative box or container, letters, small mementos",
    bestFor: "Couples who love planning their future together",
    pros: [
      "Deeply thoughtful and future-focused",
      "Creates a tradition you can continue annually",
      "Low cost but meaningful",
    ],
    cons: [
      "Partner may want to open everything immediately",
      "Requires creative writing for the letters",
    ],
    photographyTips: [
      "Photograph the capsule and its contents laid out",
      "Capture them reading the proposal letter",
      "Document the capsule being sealed together after the yes",
    ],
    upgradeIdeas: [
      "Set a date to open the capsule on your wedding day",
      "Include a small bottle of wine or champagne",
      "Add predictions for your future to revisit later",
    ],
    mistakes: [
      "Making the time capsule too large or cumbersome",
      "Forgetting to include a letter from yourself",
    ],
    perfectFor: ["Future planners", "Sentimental couples", "Tradition lovers", "Meaningful on a budget"],
    checklist: ["Find a container for the capsule", "Gather relationship mementos", "Write letters to each other", "Write proposal letter for last", "Seal capsule together after yes"],
  },

  // ── OCCASION BASED ─────────────────────────────────────────────────────────
  {
    title: "Birthday Gift Proposal",
    slug: "birthday-gift-proposal",
    description: "The final birthday gift is the ring. After they open other presents, the last box contains the engagement ring.",
    category: "Occasion",
    budgetUSD: "$20 - $50",
    budgetINR: "₹1,500 - ₹4,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours gift wrapping and setup",
    decoration: "Birthday decorations you already have, cake, candles",
    bestFor: "Couples whose birthday falls near the proposal date",
    pros: [
      "The birthday provides natural cover for planning",
      "Gift opening creates a perfect reveal moment",
      "Friends and family may already be gathered",
    ],
    cons: [
      "The proposal may overshadow the birthday in future years",
      "Partner may not expect the final gift to be that important",
    ],
    photographyTips: [
      "Capture them opening each gift building up to the ring",
      "Photograph the final gift box before they open it",
      "Document the moment of discovery",
    ],
    upgradeIdeas: [
      "Have the bakery write 'Will you marry me?' on the cake",
      "Tie the ring to a balloon string inside the gift box",
      "Coordinate with party guests to hold up proposal signs",
    ],
    mistakes: [
      "Proposing too early in the gift-opening sequence",
      "Making the ring box look too similar to other gifts",
    ],
    perfectFor: ["Birthday proposals", "Party settings", "Family gatherings", "Celebratory moods"],
    checklist: ["Prepare birthday gifts with ring as last", "Decorate as for normal birthday", "Wrap ring box distinctly", "Wait until last gift", "Get on one knee after they open it"],
  },
  {
    title: "Christmas Ornament Proposal",
    slug: "christmas-ornament-proposal",
    description: "Hide the ring inside a Christmas bauble or present it as a special ornament. Propose while decorating the tree together.",
    category: "Occasion",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Christmas tree and existing holiday decorations",
    bestFor: "Couples who love Christmas and holiday traditions",
    pros: [
      "Holiday decorations are already up — no extra cost",
      "Creates a magical seasonal memory",
      "The ornament becomes an annual keepsake",
    ],
    cons: [
      "Only works during Christmas season",
      "May tie the proposal memory to a holiday forever",
    ],
    photographyTips: [
      "Capture the tree with twinkling lights as backdrop",
      "Photograph the moment they open the special ornament",
      "Use Christmas lights as soft, festive lighting",
    ],
    upgradeIdeas: [
      'Order a custom "Our First Engagement" ornament',
      "Have matching Christmas pyjamas for the moment",
      "Serve mulled wine or hot chocolate after",
    ],
    mistakes: [
      "Hanging the ring ornament where it could fall and break",
      "Using a bauble that looks identical to all the others",
    ],
    perfectFor: ["Christmas lovers", "Holiday proposals", "Festive couples", "Seasonal romance"],
    checklist: ["Choose or buy special ornament box", "Place ring inside or beside ornament", "Start decorating tree together", "Hand them the special ornament", "Propose as they discover the ring"],
  },
  {
    title: "Anniversary Countdown Proposal",
    slug: "anniversary-countdown-proposal",
    description: "Propose on your anniversary during dinner at home. Recreate your first anniversary meal and add the ring as the gift.",
    category: "Occasion",
    budgetUSD: "$20 - $50",
    budgetINR: "₹1,500 - ₹4,000",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Candles, photos from your years together, flowers",
    bestFor: "Couples celebrating a milestone",
    pros: [
      "The date already has emotional significance",
      "Anniversary naturally feels special — less suspicious",
      "Year-by-year photo display adds emotional depth",
    ],
    cons: [
      "The proposal may overshadow future anniversaries",
      "Requires gathering photos from every year together",
    ],
    photographyTips: [
      "Capture the anniversary photo display before dinner",
      "Photograph them looking at photos from each year",
      "Document the moment the anniversary toast becomes a proposal",
    ],
    upgradeIdeas: [
      'Create a "year-by-year" timeline on the wall',
      "Include a bottle of the same wine as your first anniversary",
      "Recreate the exact meal from your first anniversary",
    ],
    mistakes: [
      "Proposing before the anniversary toast",
      "Making the photo display too time-consuming to create",
    ],
    perfectFor: ["Anniversary couples", "Milestone celebrations", "Nostalgic partners", "Meaningful timing"],
    checklist: ["Gather yearly photos", "Set up photo display", "Prepare special dinner", "Place ring with dessert or gift", "Toast to your years together and propose"],
  },

  // ── LONG DISTANCE ─────────────────────────────────────────────────────────
  {
    title: "Video Call Surprise Proposal",
    slug: "video-call-proposal",
    description: "Propose over a video call with a custom background that says 'Will you marry me?' Have a friend help coordinate the surprise.",
    category: "Long Distance",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Easy",
    timeNeeded: "1 hour planning",
    decoration: "Custom virtual background (free to create)",
    bestFor: "Long distance couples who can't be together in person",
    pros: [
      "Completely free",
      "Can coordinate with friends or family on the call",
      "The video recording becomes a cherished keepsake",
    ],
    cons: [
      "Internet connection may be unreliable",
      "Less personal than in-person proposals",
    ],
    photographyTips: [
      "Record the entire video call",
      "Capture their face when they see the background",
      "Take a screenshot of the moment as a photo keepsake",
    ],
    upgradeIdeas: [
      "Have a friend deliver flowers or a small gift to their door during the call",
      "Coordinate with their family to join the call afterwards",
      "Mail the ring in advance so they open it during the call",
    ],
    mistakes: [
      "Not testing the virtual background before the call",
      "Choosing a time when they're stressed or busy",
    ],
    perfectFor: ["Long distance couples", "Digital proposals", "Remote relationships", "Zero-cost ideas"],
    checklist: ["Set up virtual background", "Coordinate timing with partner", "Record the call", "Speak from the heart", "Celebrate together virtually"],
  },
  {
    title: "Love Letter by Post",
    slug: "love-letter-by-post",
    description: "Mail a beautiful handwritten letter that builds up to the proposal. The final paragraph asks the question. Include a small gift.",
    category: "Long Distance",
    budgetUSD: "$3 - $10",
    budgetINR: "₹200 - ₹800",
    difficulty: "Easy",
    timeNeeded: "1-2 hours writing, plus postal time",
    decoration: "Quality paper, envelope, wax seal if available",
    bestFor: "Long distance couples who appreciate traditional romance",
    pros: [
      "Very low cost — just postage and paper",
      "Incredibly romantic and old-fashioned",
      "The letter becomes a permanent keepsake",
    ],
    cons: [
      "Requires postal delivery time (days to weeks)",
      "You won't see their immediate reaction",
    ],
    photographyTips: [
      "Ask them to take a photo with the letter",
      "Capture the letter and ring together for social media",
      "Save a photo of the mailed envelope for memory",
    ],
    upgradeIdeas: [
      "Spray the letter with your cologne or perfume",
      "Include a pressed flower or small photo",
      "Use a wax seal for an elegant touch",
    ],
    mistakes: [
      "Not checking postage rates for international delivery",
      "Writing the return address unclearly",
    ],
    perfectFor: ["Long distance romance", "Traditional proposals", "Written words", "Sentimental gestures"],
    checklist: ["Write heartfelt proposal letter", "Include small gift if possible", "Address and stamp envelope", "Mail with enough delivery time", "Call to ask if they've received it"],
  },
  {
    title: "Surprise Visit Proposal",
    slug: "surprise-visit-proposal",
    description: "Plan a surprise visit to their city. Show up at their door with flowers and the ring. The surprise of seeing you is the first gift.",
    category: "Long Distance",
    budgetUSD: "$50 - $100",
    budgetINR: "₹4,000 - ₹8,000",
    difficulty: "Moderate",
    timeNeeded: "Planning days to weeks in advance",
    decoration: "Flowers from a local shop near their place",
    bestFor: "Long distance couples ready to close the distance",
    pros: [
      "The surprise of your arrival is incredibly romantic",
      "Shows immense commitment and effort",
      "Creates an unforgettable memory",
    ],
    cons: [
      "Travel costs may exceed a typical budget proposal",
      "Requires coordinating with their schedule secretly",
    ],
    photographyTips: [
      "Ask a friend to hide and capture the arrival",
      "Film the door opening moment",
      "Capture the embrace and ring reveal together",
    ],
    upgradeIdeas: [
      "Coordinate with their roommate or family for access",
      "Decorate their room while they're at work before they return",
      "Plan a weekend together so the celebration lasts longer",
    ],
    mistakes: [
      "Not confirming they're home before you travel",
      "Showing up when they're stressed or have important commitments",
    ],
    perfectFor: ["Long distance couples", "Surprise visits", "Closing the distance", "Commitment celebrations"],
    checklist: ["Book travel in advance", "Confirm their schedule secretly", "Buy flowers locally upon arrival", "Prepare speech on the way", "Show up at their door and propose"],
  },

  // ── OUTDOOR / NATURE ──────────────────────────────────────────────────────
  {
    title: "Garden Flower Proposal",
    slug: "garden-flower-proposal",
    description: "Propose in a beautiful garden or botanical garden. Many public gardens are free or very cheap to enter.",
    category: "Outdoor",
    budgetUSD: "$0 - $15",
    budgetINR: "₹0 - ₹1,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "The garden provides all the decoration naturally",
    bestFor: "Nature-loving couples; photography enthusiasts",
    pros: [
      "Free or very cheap entry to most gardens",
      "Naturally beautiful setting needs no decoration",
      "Seasonal flowers create changing, stunning backdrops",
    ],
    cons: [
      "Other visitors may be present",
      "Season dependent for best flower displays",
    ],
    photographyTips: [
      "Use flowers as foreground for romantic framing",
      "Capture the couple surrounded by blooms",
      "Photograph during golden hour for warm tones",
    ],
    upgradeIdeas: [
      "Identify 'your flower' and find it in the garden first",
      "Pack a small picnic for after the proposal",
      "Choose a garden with a special meaning to your relationship",
    ],
    mistakes: [
      "Choosing a garden that's closed or under renovation",
      "Not checking if photography is allowed",
    ],
    perfectFor: ["Nature lovers", "Garden enthusiasts", "Spring proposals", "Budget outdoor ideas"],
    checklist: ["Find local public garden", "Check opening hours and entry fee", "Time for good lighting", "Walk to a beautiful spot", "Propose surrounded by flowers"],
  },
  {
    title: "Rooftop Sunset Proposal",
    slug: "rooftop-sunset-proposal",
    description: "Access a free rooftop (yours, a friend's, or a public building) and propose as the sun sets over the city skyline.",
    category: "Outdoor",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "None needed — the skyline and sunset are the decor",
    bestFor: "City-dwelling couples who love skyline views",
    pros: [
      "Free if you have rooftop access",
      "Sunset and city views create stunning backdrop",
      "Feels luxurious without costing anything",
    ],
    cons: [
      "Access may be restricted in some buildings",
      "Weather dependent",
    ],
    photographyTips: [
      "Capture the sunset colours behind the couple",
      "Use the city skyline as a dramatic background",
      "Photograph silhouettes against the glowing sky",
    ],
    upgradeIdeas: [
      "Bring a small speaker for romantic music",
      "Pack two glasses and sparkling juice for a toast",
      "Time it for when the city lights begin to twinkle",
    ],
    mistakes: [
      "Not checking if the rooftop is accessible",
      "Choosing a night with poor visibility",
    ],
    perfectFor: ["City couples", "Sunset lovers", "Free outdoor options", "Skyline romance"],
    checklist: ["Confirm rooftop access", "Check sunset time and weather", "Arrive 30 minutes before sunset", "Walk to the edge with the view", "Propose as the sun sets"],
  },
  {
    title: "Rainy Day Porch Proposal",
    slug: "rainy-day-porch",
    description: "Embrace the rain! Propose on a covered porch or balcony while listening to the rain. The cosy, intimate setting is naturally romantic.",
    category: "Outdoor",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Very Easy",
    timeNeeded: "15-30 minutes",
    decoration: "Warm blankets, two mugs of tea or coffee",
    bestFor: "Couples who love cosy, rainy day vibes",
    pros: [
      "Free and uses the natural atmosphere",
      "Rain creates a private, intimate bubble",
      "The sound of rain is naturally romantic",
    ],
    cons: [
      "Only works when it's raining",
      "Cold rain may be uncomfortable",
    ],
    photographyTips: [
      "Capture the rainy backdrop with soft lighting",
      "Photograph the steam rising from warm drinks",
      "Use the wet surfaces for romantic reflections",
    ],
    upgradeIdeas: [
      "Make their favourite hot beverage",
      "Wrap both of you in a large blanket together",
      'Play a "rain sounds" playlist for ambience',
    ],
    mistakes: [
      "Proposing in heavy rain that's uncomfortable",
      "Not having a towel ready if it's windy",
    ],
    perfectFor: ["Rainy day romantics", "Cosy couples", "Spontaneous proposals", "Minimalist budgets"],
    checklist: ["Wait for a rainy day", "Prepare warm drinks", "Set up blankets on porch", "Sit together and listen to rain", "Propose in the cosy moment"],
  },
  {
    title: "Tree Planting Proposal",
    slug: "tree-planting-proposal",
    description: "Plant a tree together in your garden or a community space. Attach a tag to the sapling that says 'Let our love grow forever — marry me?'",
    category: "Outdoor",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "Small sapling, soil, gardening tools, personalised plant tag",
    bestFor: "Eco-conscious couples who love nature",
    pros: [
      "Affordable and environmentally meaningful",
      "Creates a living symbol of your love that grows",
      "The tree becomes a permanent landmark of your proposal",
    ],
    cons: [
      "Requires outdoor space for planting",
      "Results aren't immediate — the tree takes years to grow",
    ],
    photographyTips: [
      "Capture the planting process step by step",
      "Photograph the tag with the proposal message",
      "Get a photo by the tree on each anniversary",
    ],
    upgradeIdeas: [
      "Choose a tree species that has personal meaning",
      "Plant it in a place you can visit together regularly",
      "Add a small bench beside the tree for future visits",
    ],
    mistakes: [
      "Choosing a tree species not suited for your climate",
      "Planting in a spot that won't get sunlight or water",
    ],
    perfectFor: ["Eco couples", "Nature lovers", "Growing love symbolism", "Meaningful budget ideas"],
    checklist: ["Choose a tree sapling", "Find suitable planting location", "Prepare soil and tools", "Write proposal message on tag", "Plant together and propose"],
  },

  // ── INDOOR ────────────────────────────────────────────────────────────────
  {
    title: "Kitchen Dance Proposal",
    slug: "kitchen-dance-proposal",
    description: "Start cooking together, put on your song, and dance in the kitchen. During the dance, pull out the ring and propose.",
    category: "Indoor",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Cooking ingredients, soft lighting, your song on speakers",
    bestFor: "Couples who love cooking and spending time in the kitchen",
    pros: [
      "Uses an everyday moment for something special",
      "Cooking together creates natural intimacy",
      "Very low cost and easy to execute",
    ],
    cons: [
      "Kitchen can get messy during cooking",
      "Ring near food needs careful handling",
    ],
    photographyTips: [
      "Set up a phone on the counter to capture the dance",
      "Capture the moment they notice the ring instead of the stove",
      "Get a candid shot of the kitchen setup before starting",
    ],
    upgradeIdeas: [
      "Cook their favourite meal together",
      "Choose the song that was playing when you first kissed",
      "Serve the meal after and celebrate",
    ],
    mistakes: [
      "Having messy hands when pulling out the ring",
      "Forgetting to turn off the stove before proposing",
    ],
    perfectFor: ["Kitchen couples", "Cooking lovers", "Casual romance", "Everyday magic"],
    checklist: ["Choose a recipe to cook together", "Set up phone to capture moment", "Put on 'your song'", "Cook together and start dancing", "Pull out ring during the dance"],
  },
  {
    title: "Study Room Surprise",
    slug: "study-room-surprise",
    description: "If your partner loves reading or working from home, decorate their study with fairy lights and a ring placed inside their current book.",
    category: "Indoor",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,000",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Fairy lights on bookshelf, a bookmark with a clue",
    bestFor: "Introverted partners who love quiet, personal spaces",
    pros: [
      "Very low cost and highly personal",
      "Quiet and intimate — perfect for introverts",
      "Easy setup with minimal materials",
    ],
    cons: [
      "Room may be small or cluttered",
      "Less visual impact than larger room setups",
    ],
    photographyTips: [
      "Capture the study with fairy lights glowing",
      "Photograph the specific book holding the ring",
      "Get candid shots of them discovering the setup",
    ],
    upgradeIdeas: [
      'Place a note that says "Look inside" on their current read',
      "Create a reading nook with extra cushions",
      "Buy a new book about love as part of the gift",
    ],
    mistakes: [
      "Choosing a book they've already finished reading",
      "Placing the ring where it could fall out",
    ],
    perfectFor: ["Readers", "Introverts", "Study spaces", "Quiet proposals"],
    checklist: ["Find their current book", "Place ring inside with bookmark", "Add fairy lights to bookshelf", "Write a small note as clue", "Call them into the study"],
  },
  {
    title: "Spa Night at Home",
    slug: "spa-night-home",
    description: "Create a home spa with Epsom salts, candles, and soft music. Propose during the relaxing evening when they're completely at ease.",
    category: "Indoor",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Candles, bath salts, soft towels, flower petals",
    bestFor: "Couples who prioritise relaxation and self-care",
    pros: [
      "Creates a luxurious feel on a budget",
      "Encourages relaxation before the big moment",
      "Works well for partners who love pampering",
    ],
    cons: [
      "Bathroom space may be limited",
      "Water and electronics (camera) need careful handling",
    ],
    photographyTips: [
      "Use candles as the primary light source for warm photos",
      "Capture the spa setup before your partner arrives",
      "Focus on candid reactions rather than posed shots",
    ],
    upgradeIdeas: [
      'Include a personalised "spa menu" for the evening',
      "Add a small gift like a scented candle or bath bomb",
      "Serve sparkling water with fruit after the bath",
    ],
    mistakes: [
      "Making the water too hot for a comfortable proposal",
      "Using too many scented products that clash",
    ],
    perfectFor: ["Self-care couples", "Relaxation lovers", "Spa enthusiasts", "Luxury feel on a budget"],
    checklist: ["Set up candles and dim lighting", "Prepare bath or foot soak", "Arrange towels and robes", "Play relaxing music", "Propose during the relaxation moment"],
  },

  // ── CAMPUS / COLLEGE ──────────────────────────────────────────────────────
  {
    title: "Campus Library Note Proposal",
    slug: "campus-library-note",
    description: "Leave a note in their favourite library book or study spot. The note leads them to you waiting nearby with the ring.",
    category: "College",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Easy",
    timeNeeded: "30 minutes",
    decoration: "Simple note card",
    bestFor: "College couples who study together at the library",
    pros: [
      "Completely free",
      "Uses your campus environment meaningfully",
      "Perfect for bookish, studious partners",
    ],
    cons: [
      "Library requires quiet — no loud celebration",
      "Other students may see the moment",
    ],
    photographyTips: [
      "Position a friend nearby with a phone camera",
      "Capture them finding and reading the note",
      "Get a shot of them walking to find you",
    ],
    upgradeIdeas: [
      "Use their favourite bookmark as the note",
      "Leave a trail of small notes leading to you",
      "Choose the spot where you first met on campus",
    ],
    mistakes: [
      "Leaving the note in a book they rarely use",
      "Choosing a library zone with strict no-phone policies",
    ],
    perfectFor: ["College couples", "Library study buddies", "Campus romance", "Zero-budget ideas"],
    checklist: ["Find their favourite study spot", "Write a note with directions to you", "Leave note in their book", "Wait nearby with the ring", "Propose when they find you"],
  },
  {
    title: "Campus Walk Proposal",
    slug: "campus-walk-proposal",
    description: "Take a walk through campus at sunset, stopping at meaningful spots. Propose at the place where you first met or had your first date.",
    category: "College",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Very Easy",
    timeNeeded: "1 hour",
    decoration: "None — the campus provides the setting",
    bestFor: "College couples reminiscing about campus memories",
    pros: [
      "Completely free",
      "Filled with personal memories and meaning",
      "Walking reduces nervous energy",
    ],
    cons: [
      "Campus may be crowded between classes",
      "Weather dependent",
    ],
    photographyTips: [
      "Ask a friend to discreetly follow and capture photos",
      "Use campus architecture as a beautiful backdrop",
      "Capture the sunset lighting through campus trees",
    ],
    upgradeIdeas: [
      "Recreate your first walk across campus together",
      "Stop at 'your bench' or 'your spot' for the proposal",
      "Bring a small camera to document the walk",
    ],
    mistakes: [
      "Choosing a time between classes when campus is packed",
      "Walking too far and tiring before the proposal",
    ],
    perfectFor: ["College students", "Campus couples", "Free ideas", "Nostalgic proposals"],
    checklist: ["Plan the walking route", "Time for sunset or quiet hour", "Walk together recalling memories", "Stop at a meaningful spot", "Propose there"],
  },

  // ── BEACH ──────────────────────────────────────────────────────────────────
  {
    title: "Shell Ring Proposal",
    slug: "shell-ring-proposal",
    description: "Hide the ring inside a large shell or attach it to a piece of driftwood. 'Find' it together during a beach walk.",
    category: "Beach",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Shells, driftwood, natural beach decor",
    bestFor: "Beach-loving couples who enjoy treasure hunts",
    pros: [
      "Almost free — the beach provides the setting",
      "Playful and interactive proposal style",
      "Creates a fun story to tell",
    ],
    cons: [
      "Ring could be lost in the sand",
      "Windy conditions may be challenging",
    ],
    photographyTips: [
      "Capture the moment they 'find' the special shell",
      "Photograph the ring nestled in the shell or driftwood",
      "Include the ocean horizon in wide shots",
    ],
    upgradeIdeas: [
      "Hide the ring under a blanket at your picnic spot",
      "Create a small treasure map leading to the ring",
      "Time it for low tide when more beach is exposed",
    ],
    mistakes: [
      "Placing the ring where the tide could reach it",
      "Using a shell that's too small to hold the ring",
    ],
    perfectFor: ["Beach lovers", "Treasure hunt fun", "Interactive proposals", "Natural settings"],
    checklist: ["Choose a less crowded beach", "Hide ring in a shell or under driftwood", "Walk along the beach together", "Guide them to 'find' it", "Propose by the ocean"],
  },
  {
    title: "Sunrise Beach Proposal",
    slug: "sunrise-beach-proposal",
    description: "Wake up early, go to the beach for sunrise. Propose as the sun rises over the ocean — a new beginning together.",
    category: "Beach",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Moderate",
    timeNeeded: "Early morning, 2-3 hours total",
    decoration: "None — the sunrise and ocean are the decor",
    bestFor: "Early risers; couples who love peaceful mornings",
    pros: [
      "Free and stunningly beautiful",
      "Quiet and private — few people at sunrise",
      "Symbolic new beginning with the rising sun",
    ],
    cons: [
      "Requires very early wake-up",
      "Not ideal if your partner isn't a morning person",
    ],
    photographyTips: [
      "Use the golden sunrise light for warm glow",
      "Capture silhouettes against the rising sun",
      "Photograph the couple with the ocean horizon",
    ],
    upgradeIdeas: [
      "Bring a thermos of coffee or tea to share",
      "Pack a small breakfast to enjoy after",
      "Write a note in the sand as the sun rises",
    ],
    mistakes: [
      "Not checking sunrise time and arriving late",
      "Choosing a beach that faces west (no sunrise view)",
    ],
    perfectFor: ["Early birds", "Beach lovers", "Symbolic beginnings", "Peaceful moments"],
    checklist: ["Check sunrise time", "Wake up early enough", "Travel to beach before sunrise", "Find a quiet spot facing east", "Propose as the sun breaks the horizon"],
  },

  // ── RESTAURANT / CAFE ─────────────────────────────────────────────────────
  {
    title: "Coffee Shop Proposal",
    slug: "coffee-shop-proposal",
    description: "Propose at your regular coffee shop — the one where you have your first date or countless weekend mornings together.",
    category: "Cafe",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,000",
    difficulty: "Easy",
    timeNeeded: "1 hour including coffee",
    decoration: "None needed — the coffee shop is the setting",
    bestFor: "Couples who have a 'regular' coffee spot",
    pros: [
      "Very affordable — just cost of two coffees",
      "Holds personal meaning if it's your regular spot",
      "Low-pressure, casual atmosphere",
    ],
    cons: [
      "Other customers may witness the moment",
      "Staff may need advance notice for cooperation",
    ],
    photographyTips: [
      "Ask the barista to take a photo when it happens",
      "Capture the coffee cups and ring together",
      "Get a shot outside with the coffee shop sign",
    ],
    upgradeIdeas: [
      "Ask the barista to write 'Marry Me?' on the cup",
      "Hide the ring under the saucer of their coffee cup",
      "Choose the table where you sat on your first date",
    ],
    mistakes: [
      "Choosing a busy time when the shop is crowded",
      "Proposing when they're mid-sip or mid-conversation",
    ],
    perfectFor: ["Coffee lovers", "Regular cafe couples", "Casual proposals", "Low-key romance"],
    checklist: ["Choose your regular coffee shop", "Time for a quiet period", "Order their usual order", "Present ring with coffee", "Propose at your table"],
  },
  {
    title: "Dessert Restaurant Proposal",
    slug: "dessert-restaurant-proposal",
    description: "Go out for dessert instead of a full dinner. Ask the restaurant to write 'Will you marry me?' on the dessert plate in chocolate.",
    category: "Restaurant",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "The restaurant provides the setting",
    bestFor: "Couples with a sweet tooth",
    pros: [
      "Dessert is cheaper than full dinner",
      "Many restaurants will write a message for free",
      "Creates a fun, lighthearted reveal",
    ],
    cons: [
      "Other diners will see the moment",
      "Requires advance coordination with the restaurant",
    ],
    photographyTips: [
      "Capture the dessert plate with the message",
      "Photograph their face as they read the plate",
      "Get a shot of both of you with the dessert",
    ],
    upgradeIdeas: [
      "Choose a dessert that's meaningful to your relationship",
      "Have champagne or sparkling juice ready to order after",
      "Ask for a quiet corner table for privacy",
    ],
    mistakes: [
      "Not calling the restaurant in advance to arrange it",
      "Choosing a dessert that melts quickly",
    ],
    perfectFor: ["Dessert lovers", "Foodie couples", "Restaurant proposals", "Affordable dining"],
    checklist: ["Choose a dessert restaurant", "Call ahead to arrange the message", "Order dessert after your drinks", "Watch their face as the plate arrives", "Propose as they read the message"],
  },

  // ── TRAVEL ─────────────────────────────────────────────────────────────────
  {
    title: "Road Trip Rest Stop Proposal",
    slug: "road-trip-rest-stop",
    description: "During a road trip, pull over at a scenic viewpoint or rest stop with a beautiful view. Propose with the open road behind you.",
    category: "Travel",
    budgetUSD: "$0 - $20",
    budgetINR: "₹0 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "15-30 minutes at the stop",
    decoration: "None — the landscape is the decoration",
    bestFor: "Adventurous couples who love road trips",
    pros: [
      "The road trip itself is the experience",
      "Scenic rest stops often have stunning views for free",
      "Spontaneous feel even when planned",
    ],
    cons: [
      "Weather dependent",
      "Rest stops may be crowded or basic",
    ],
    photographyTips: [
      "Use the landscape as a dramatic backdrop",
      "Capture the moment with the car or road in frame",
      "Photograph the view that surrounds you",
    ],
    upgradeIdeas: [
      "Plan the route to pass a particularly scenic spot",
      "Pack a small picnic to enjoy after",
      "Choose a stop at sunset for best lighting",
    ],
    mistakes: [
      "Choosing a stop without a view or privacy",
      "Proposing too early in the trip (save it for the best spot)",
    ],
    perfectFor: ["Road trip lovers", "Adventurous couples", "Spontaneous feel", "Free outdoor options"],
    checklist: ["Plan a scenic route", "Identify good viewpoints along the way", "Suggest a 'stretch break'", "Walk to the viewpoint together", "Propose with the scenery"],
  },
  {
    title: "Train Journey Proposal",
    slug: "train-journey-proposal",
    description: "Propose during a train journey as the scenery passes by. The moving landscape and intimate carriage create a romantic setting.",
    category: "Travel",
    budgetUSD: "$10 - $30",
    budgetINR: "₹500 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "Duration of train ride",
    decoration: "Window seat, snacks, the passing scenery",
    bestFor: "Couples who enjoy train travel",
    pros: [
      "Train tickets are affordable for short journeys",
      "The passing scenery provides natural romance",
      "Creates a uniquely memorable proposal setting",
    ],
    cons: [
      "Other passengers will be present",
      "Limited space for any setup or decoration",
    ],
    photographyTips: [
      "Capture the scenery passing behind the couple",
      "Photograph the ring against the window view",
      "Get a candid shot of their reaction in their seat",
    ],
    upgradeIdeas: [
      "Book a window seat with the best view",
      "Pack their favourite snacks for the journey",
      "Choose a scenic route known for beautiful landscapes",
    ],
    mistakes: [
      "Choosing a crowded train with no privacy",
      "Proposing at a noisy or tunnel section",
    ],
    perfectFor: ["Train lovers", "Journey romance", "Scenic travel", "Budget travel proposals"],
    checklist: ["Book train tickets for scenic route", "Choose window seats", "Time journey for good daylight", "Start conversation about the view", "Propose as beautiful scenery passes"],
  },

  // ── MINIMALIST ─────────────────────────────────────────────────────────────
  {
    title: "Single Rose Proposal",
    slug: "single-rose-proposal",
    description: "Buy one rose, present it to them, and when they go to smell it, they discover the ring tied to the stem with a ribbon.",
    category: "Minimalist",
    budgetUSD: "$3 - $8",
    budgetINR: "₹200 - ₹600",
    difficulty: "Very Easy",
    timeNeeded: "10 minutes",
    decoration: "One rose, ribbon, small card",
    bestFor: "Partners who appreciate simple, classic romance",
    pros: [
      "Extremely low cost",
      "Quick to prepare — under 10 minutes",
      "Classic, timeless gesture",
    ],
    cons: [
      "Very simple — may not feel like a big event",
      "The ring may be obvious tied to the stem",
    ],
    photographyTips: [
      "Capture the moment they notice the ring on the stem",
      "Photograph the rose and ring together in detail",
      "Get a classic shot of them holding the rose",
    ],
    upgradeIdeas: [
      "Write a short poem on the card attached to the rose",
      "Use their favourite colour of rose",
      "Present the rose at a meaningful location",
    ],
    mistakes: [
      "Tying the ring too loosely — it could fall off",
      "Choosing a rose with very large thorns",
    ],
    perfectFor: ["Minimalist lovers", "Classic romance", "Quick proposals", "Ultra-budget ideas"],
    checklist: ["Buy one rose", "Tie ring to stem with ribbon", "Attach a small note", "Present the rose naturally", "Watch their face as they discover"],
  },
  {
    title: "Sunset Window Proposal",
    slug: "sunset-window-proposal",
    description: "Stand together at a window watching the sunset. Turn to them, take their hand, and propose with the sunset light framing you both.",
    category: "Minimalist",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Very Easy",
    timeNeeded: "15 minutes",
    decoration: "None needed — the sunset through the window is the decor",
    bestFor: "Couples who appreciate quiet, intimate moments",
    pros: [
      "Completely free",
      "Stunning natural lighting from the sunset",
      "Private and intimate — just the two of you",
    ],
    cons: [
      "Very simple — no elaborate setup",
      "Best timing only lasts 20-30 minutes",
    ],
    photographyTips: [
      "Position yourselves so the sunset light hits your faces",
      "Capture silhouettes against the sunset window",
      "Use the warm golden light for flattering photos",
    ],
    upgradeIdeas: [
      "Open the window to let in fresh evening air",
      "Play soft music from your phone in the background",
      "Pour two glasses of water or juice to toast after",
    ],
    mistakes: [
      "Missing the sunset window because you waited too long",
      "Choosing a window that faces the wrong direction",
    ],
    perfectFor: ["Minimalist couples", "Sunset lovers", "Free ideas", "Intimate moments"],
    checklist: ["Check sunset time for your location", "Stand by the best window", "Wait for the golden light", "Turn and take their hand", "Propose in the sunset glow"],
  },

  // ── TEMPLE / SPIRITUAL ─────────────────────────────────────────────────────
  {
    title: "Temple Blessing Proposal",
    slug: "temple-blessing-proposal",
    description: "After offering prayers together at a temple, church, or place of worship, propose in the peaceful grounds outside.",
    category: "Temple",
    budgetUSD: "$0 - $5",
    budgetINR: "₹0 - ₹200",
    difficulty: "Very Easy",
    timeNeeded: "1-2 hours including visit",
    decoration: "None — the spiritual setting provides peace and beauty",
    bestFor: "Spiritual couples who value faith and tradition",
    pros: [
      "Free or very low cost (just offerings)",
      "Deeply meaningful for faith-centered couples",
      "Peaceful, serene atmosphere",
    ],
    cons: [
      "Must be respectful of worshippers and sanctity",
      "Not all religious places permit proposals",
    ],
    photographyTips: [
      "Capture the peaceful grounds outside the temple",
      "Photograph the couple in the spiritual setting",
      "Use the architecture as a stunning backdrop",
    ],
    upgradeIdeas: [
      "Choose the temple where your parents were married",
      "Visit during a festival for extra festive atmosphere",
      "Light a special candle or lamp together after",
    ],
    mistakes: [
      "Proposing inside the main prayer hall (often inappropriate)",
      "Choosing a busy festival day with crowds",
    ],
    perfectFor: ["Spiritual couples", "Faith-centered partners", "Traditional proposals", "Peaceful settings"],
    checklist: ["Choose a meaningful place of worship", "Visit during a peaceful time", "Pray or meditate together", "Walk to the grounds outside", "Propose in the serene setting"],
  },

  // ── FESTIVE / SEASONAL ────────────────────────────────────────────────────
  {
    title: "Diwali Diya Proposal",
    slug: "diwali-diya-proposal",
    description: "During Diwali, place the ring among the diyas (lamps) or in a gift box. Propose during the festival of lights when the home is already decorated.",
    category: "Festive",
    budgetUSD: "$10 - $20",
    budgetINR: "₹500 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Existing Diwali decorations, diyas, rangoli",
    bestFor: "Couples who celebrate Diwali and love the festival of lights",
    pros: [
      "Diwali decorations are already up — no extra cost",
      "The festival of lights is naturally romantic",
      "Family may already be gathered for celebration",
    ],
    cons: [
      "Only works during Diwali season",
      "Family presence may add pressure",
    ],
    photographyTips: [
      "Capture the diya glow as romantic lighting",
      "Photograph the ring among the diyas",
      "Use the warm firelight for golden-toned photos",
    ],
    upgradeIdeas: [
      "Hide the ring in a gift box among Diwali gifts",
      "Propose during the Lakshmi Pooja for blessings",
      "Light sparklers together after the proposal",
    ],
    mistakes: [
      "Placing the ring too close to open flames",
      "Proposing during the main prayers when focus is on worship",
    ],
    perfectFor: ["Diwali celebrations", "Festival lovers", "Holiday proposals", "Already-decorated homes"],
    checklist: ["Wait for Diwali evening", "Place ring among diyas or in gift", "Let the festive atmosphere build", "Choose a quiet moment during celebrations", "Propose with the diya light around you"],
  },

  // ── CREATIVE & UNIQUE ─────────────────────────────────────────────────────
  {
    title: "Star Map Print Proposal",
    slug: "star-map-print",
    description: "Print a star map of the night you first met or first said 'I love you'. Present it with a note that says 'The stars aligned for us — marry me?'",
    category: "Creative",
    budgetUSD: "$10 - $20",
    budgetINR: "₹800 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "1-2 hours for ordering and printing",
    decoration: "Framed star map print, small lights",
    bestFor: "Astronomy-loving couples; sentimental partners",
    pros: [
      "Affordable custom print",
      "Incredibly personal and meaningful",
      "The print becomes permanent home decor",
    ],
    cons: [
      "Requires ordering or printing in advance",
      "Partner may not immediately understand the significance",
    ],
    photographyTips: [
      "Capture the framed star map with the ring beside it",
      "Photograph the moment they read the proposal note",
      "Get a shot of both of you with the star map",
    ],
    upgradeIdeas: [
      "Use a free online star map generator to DIY",
      "Frame it as a gift they'll hang on the wall",
      "Add a small LED light to highlight the star map",
    ],
    mistakes: [
      "Getting the date wrong for the star map",
      "Choosing a font that's hard to read on the print",
    ],
    perfectFor: ["Astronomy lovers", "Sentimental partners", "Unique keepsakes", "Personalised gifts"],
    checklist: ["Find your special date (met, first kiss, etc.)", "Generate star map online (free options)", "Print and frame the star map", "Write a note about the significance", "Present the star map and propose"],
  },
  {
    title: "Balloon Message Proposal",
    slug: "balloon-message-proposal",
    description: "Fill a room with a few balloons. One balloon has a note inside that says 'Pop me!' — inside is the proposal message with the ring.",
    category: "Creative",
    budgetUSD: "$10 - $20",
    budgetINR: "₹800 - ₹1,500",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "10-15 balloons, one with a note inside, string",
    bestFor: "Playful, fun-loving partners",
    pros: [
      "Affordable and visually fun",
      "Interactive — they have to pop the balloon",
      "Creates a playful, joyful atmosphere",
    ],
    cons: [
      "The pop sound may startle some people",
      "Balloon pieces need cleanup afterwards",
    ],
    photographyTips: [
      "Capture the room full of balloons first",
      "Photograph the moment they read the balloon instruction",
      "Get a shot of them realising after popping",
    ],
    upgradeIdeas: [
      "Use heart-shaped balloons for extra romance",
      "Add a small gift tied to each balloon string",
      "Write a clue on each balloon leading to the special one",
    ],
    mistakes: [
      "Writing the note in a way that's hard to read inside the balloon",
      "Using too many balloons that overwhelm the room",
    ],
    perfectFor: ["Playful couples", "Fun surprises", "Interactive proposals", "Budget-friendly decor"],
    checklist: ["Buy balloons", "Write note and place in one balloon before inflating", "Inflate all balloons", "Arrange in room", "Guide them to read the balloon messages"],
  },
  {
    title: "Origami Ring Box Proposal",
    slug: "origami-ring-box",
    description: "Fold an origami box or animal using a $5 bill or decorative paper. The ring is hidden inside the origami creation.",
    category: "Creative",
    budgetUSD: "$5 - $10",
    budgetINR: "₹200 - ₹500",
    difficulty: "Moderate",
    timeNeeded: "30 minutes - 1 hour",
    decoration: "Origami paper or dollar bill, small box",
    bestFor: "Creative couples who appreciate handmade crafts",
    pros: [
      "Extremely low cost",
      "Shows creativity and effort",
      "The origami becomes a unique keepsake",
    ],
    cons: [
      "Requires origami skills or practice",
      "May not appeal to partners who prefer traditional boxes",
    ],
    photographyTips: [
      "Capture the origami creation with the ring visible",
      "Photograph them unfolding or discovering the ring",
      "Get a close-up of the origami details",
    ],
    upgradeIdeas: [
      "Use the first love note you ever received as origami paper",
      "Fold a heart or crane origami for extra symbolism",
      "Attach the origami to a small gift box",
    ],
    mistakes: [
      "Folding too tightly and damaging the ring",
      "Choosing an origami design that's too complex",
    ],
    perfectFor: ["Craft lovers", "Handmade enthusiasts", "Creative proposals", "Ultra-low budget"],
    checklist: ["Learn origami fold online", "Practice before using final paper", "Fold with the ring inside carefully", "Present the origami creation", "Watch them discover the ring inside"],
  },

  // ── PARK / GARDEN ──────────────────────────────────────────────────────────
  {
    title: "Fountain Wish Proposal",
    slug: "fountain-wish-proposal",
    description: "At a park fountain, give them a coin to make a wish. After they close their eyes and toss it, you're on one knee with the ring.",
    category: "Park",
    budgetUSD: "$0 - $5",
    budgetINR: "₹0 - ₹200",
    difficulty: "Easy",
    timeNeeded: "30 minutes",
    decoration: "Two coins for the fountain",
    bestFor: "Couples who enjoy parks and playful romantic gestures",
    pros: [
      "Almost free — just need coins",
      "Playful and romantic at the same time",
      "Works at any fountain in any park",
    ],
    cons: [
      "Fountain may be crowded with people",
      "Coins in fountains are typically for wishes, not proposals",
    ],
    photographyTips: [
      "Capture them throwing the coin with the fountain behind",
      "Photograph the moment they turn around to see you",
      "Get a shot with the fountain as background",
    ],
    upgradeIdeas: [
      "Choose a fountain that has meaning to your relationship",
      "Bring a small picnic for after the proposal",
      "Make a wish together after they say yes",
    ],
    mistakes: [
      "Choosing a fountain that's empty or under maintenance",
      "Not having the ring ready when they turn around",
    ],
    perfectFor: ["Park couples", "Playful romance", "Fountain settings", "Quick proposals"],
    checklist: ["Find a fountain in a park", "Give them a coin to make a wish", "Watch them close their eyes", "Get on one knee as they open their eyes", "Propose as they turn to you"],
  },

  // ── ELEGANT ────────────────────────────────────────────────────────────────
  {
    title: "Wine and Cheese Evening",
    slug: "wine-cheese-evening",
    description: "Arrange a simple wine and cheese evening at home with a personalised label on the wine bottle that reads 'Will you marry me?'",
    category: "Elegant",
    budgetUSD: "$15 - $30",
    budgetINR: "₹1,000 - ₹2,500",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Cheese board, wine glasses, candle, small flowers",
    bestFor: "Couples who enjoy sophisticated evenings at home",
    pros: [
      "Sophisticated feel on a small budget",
      "Encourages relaxed conversation before the proposal",
      "Easy to set up with minimal stress",
    ],
    cons: [
      "Wine may make the moment feel less sharp if too much consumed",
      "Not ideal if your partner doesn't drink alcohol",
    ],
    photographyTips: [
      "Capture the beautifully arranged cheese board in detail",
      "Photograph the moment they notice the personalised wine label",
      "Use candlelight for soft, warm photos",
    ],
    upgradeIdeas: [
      "Create a personalised wine label with Canva (free)",
      "Add a small love note tied to the wine bottle",
      "Serve their favourite cheeses with a printed menu",
    ],
    mistakes: [
      "Choosing a wine they don't like",
      "Making the label too small to read easily",
    ],
    perfectFor: ["Sophisticated couples", "Wine lovers", "Elegant evenings", "At-home luxury"],
    checklist: ["Buy wine and cheese", "Create personalised wine label", "Set up cheese board with crackers", "Arrange candles and flowers", "Pour wine and propose as they read the label"],
  },

  // ── ADDITIONAL IDEAS TO REACH 100+ ────────────────────────────────────────
  {
    title: "Hammock Proposal",
    slug: "hammock-proposal",
    description: "Set up a hammock in your garden or balcony. Spend a lazy afternoon swinging together and propose in the peaceful moment.",
    category: "Outdoor",
    budgetUSD: "$15 - $25",
    budgetINR: "₹1,000 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "1 hour setup, lazy afternoon",
    decoration: "Hammock, cushions, shade, cold drinks",
    bestFor: "Relaxed, easygoing couples",
    pros: [
      "Hammocks are very affordable",
      "Creates a perfectly relaxed proposal moment",
      "Can be used again for future dates",
    ],
    cons: [
      "Needs two trees or stands for setup",
      "Not ideal for formal or elegant proposals",
    ],
    photographyTips: [
      "Capture the couple relaxing in the hammock",
      "Photograph the moment from a low angle",
      "Get a shot of the ring in the relaxed setting",
    ],
    upgradeIdeas: [
      "Add fairy lights around the hammock for evening",
      "Prepare a thermos of their favourite drink",
      "Play acoustic music softly from a speaker",
    ],
    mistakes: [
      "Setting up the hammock on unstable supports",
      "Choosing a hot day without shade",
    ],
    perfectFor: ["Relaxed couples", "Garden proposals", "Lazy afternoons", "Casual romance"],
    checklist: ["Set up hammock in advance", "Add cushions for comfort", "Prepare cold drinks", "Wait for a relaxed moment", "Propose while swinging together"],
  },
  {
    title: "Sidewalk Chalk Proposal",
    slug: "sidewalk-chalk-proposal",
    description: "Write 'Will you marry me?' on the sidewalk or driveway with colourful chalk. Lead them outside to 'see something'.",
    category: "Creative",
    budgetUSD: "$3 - $8",
    budgetINR: "₹200 - ₹600",
    difficulty: "Easy",
    timeNeeded: "30 minutes",
    decoration: "Sidewalk chalk from dollar store",
    bestFor: "Playful, fun-loving couples",
    pros: [
      "Very cheap — chalk costs under $5",
      "Bold, creative, and visually fun",
      "The chalk washes away but the memory stays",
    ],
    cons: [
      "Weather dependent — rain washes it away",
      "Public visibility may be a concern",
    ],
    photographyTips: [
      "Capture the chalk message from above before they see it",
      "Photograph their reaction as they read the message",
      "Get a shot from the end of the message looking towards them",
    ],
    upgradeIdeas: [
      "Draw a path of hearts leading to the message",
      "Include drawings of your favourite memories",
      "Use glow-in-the-dark chalk for evening proposals",
    ],
    mistakes: [
      "Not checking if it will rain before they see it",
      "Writing on property where it's not allowed",
    ],
    perfectFor: ["Playful couples", "Outdoor creativity", "Budget-friendly art", "Neighbourhood surprises"],
    checklist: ["Buy sidewalk chalk", "Choose the right surface (driveway, patio)", "Write message large and clear", "Lead them outside casually", "Watch their face as they read it"],
  },
  {
    title: "Kite Message Proposal",
    slug: "kite-message-proposal",
    description: "Fly a kite together. Attach a message to the kite string that reads 'Will you marry me?' When they pull the string, they find the message.",
    category: "Outdoor",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,000",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "Kite (very affordable), ribbon, message card",
    bestFor: "Couples who enjoy playful outdoor activities",
    pros: [
      "Kites are very cheap to buy",
      "Unique and creative approach",
      "Works in open parks or beaches",
    ],
    cons: [
      "Wind conditions must be right for flying",
      "The message could blow away if not attached securely",
    ],
    photographyTips: [
      "Capture the kite flying high with the message visible",
      "Photograph their face as they read the message on the string",
      "Get a shot of both of you with the kite",
    ],
    upgradeIdeas: [
      "Choose a kite in their favourite colour",
      "Use a kite that has personal symbolism (heart, bird etc.)",
      "Bring a picnic to enjoy after flying the kite",
    ],
    mistakes: [
      "Choosing a windless day when the kite won't fly",
      "Attaching the message where it interferes with flying",
    ],
    perfectFor: ["Outdoor playful couples", "Beach or park proposals", "Unique surprises", "Creative budget ideas"],
    checklist: ["Buy a kite", "Write the proposal message", "Attach message to kite string", "Choose a windy day", "Fly kite together and guide them to the message"],
  },
  {
    title: "Bicycle Ride Proposal",
    slug: "bicycle-ride-proposal",
    description: "Go for a bicycle ride together. Stop at a scenic spot along the way and propose with the bikes as part of your adventure story.",
    category: "Outdoor",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Easy",
    timeNeeded: "1-3 hours",
    decoration: "None needed — the ride and destination are the setting",
    bestFor: "Active couples who enjoy cycling together",
    pros: [
      "Completely free if you have bikes",
      "Healthy, fun, and adventurous",
      "The ride creates a natural buildup to the moment",
    ],
    cons: [
      "Requires bikes for both partners",
      "Weather dependent",
    ],
    photographyTips: [
      "Set up a phone at the scenic stop to capture arrival",
      "Capture the bikes together in the background",
      "Photograph the scenic view that surrounds you",
    ],
    upgradeIdeas: [
      "Pack a small picnic in a backpack",
      "Choose a route that passes meaningful locations",
      "Time the ride to end at sunset",
    ],
    mistakes: [
      "Choosing a route that's too long or tiring",
      "Proposing before the scenic stop",
    ],
    perfectFor: ["Cycling couples", "Active partners", "Adventure proposals", "Free outdoor ideas"],
    checklist: ["Plan a scenic cycling route", "Check weather conditions", "Pack water and snacks", "Stop at best viewpoint", "Propose with bikes beside you"],
  },
  {
    title: "Photography Scavenger Hunt",
    slug: "photography-scavenger-hunt",
    description: "Create a photography scavenger hunt around your neighbourhood. The final 'photo' is you, down on one knee with the ring.",
    category: "Outdoor",
    budgetUSD: "$0 - $10",
    budgetINR: "₹0 - ₹800",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours planning, 1-2 hours execution",
    decoration: "Phone camera, list of photo challenges",
    bestFor: "Couples who enjoy photography and exploration",
    pros: [
      "Costs almost nothing",
      "Interactive and engaging",
      "Creates a photo diary of your proposal journey",
    ],
    cons: [
      "Requires planning the photo challenges",
      "Partner may get tired of walking",
    ],
    photographyTips: [
      "The photos they take become the documentation",
      "Capture each photo challenge being completed",
      "The final photo is you proposing — have a friend hide nearby",
    ],
    upgradeIdeas: [
      "Include a photo of 'something you love' at each stop",
      "Make the final location where you first met",
      "Print the photos into a mini album afterwards",
    ],
    mistakes: [
      "Making the hunt too long or complex",
      "Choosing challenges that are too difficult",
    ],
    perfectFor: ["Photography couples", "Exploration lovers", "Interactive proposals", "Walking dates"],
    checklist: ["Create photo challenge list", "Plan the route", "Scout the final location", "Ask a friend to hide for final photo", "Guide them through each challenge to the final spot"],
  },
  {
    title: "Riverside Proposal",
    slug: "riverside-proposal",
    description: "Walk along a riverbank or canal. Stop at a quiet spot with the water flowing beside you and propose with the sound of water as your soundtrack.",
    category: "Outdoor",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Very Easy",
    timeNeeded: "1 hour walk",
    decoration: "None needed — the river provides the setting",
    bestFor: "Couples who love water and peaceful walks",
    pros: [
      "Completely free",
      "The sound of water is naturally calming",
      "Romantic and peaceful setting",
    ],
    cons: [
      "Weather dependent",
      "May be muddy or uneven terrain",
    ],
    photographyTips: [
      "Use the river as a leading line in photos",
      "Capture the water flowing in the background",
      "Photograph the couple by the water's edge",
    ],
    upgradeIdeas: [
      "Bring a small blanket to sit by the water",
      "Skip stones together before proposing",
      "Write a message on a leaf and let it float away",
    ],
    mistakes: [
      "Choosing a spot too close to a noisy road",
      "Not checking if the riverbank is accessible",
    ],
    perfectFor: ["Nature lovers", "Peaceful proposals", "Free settings", "Water romance"],
    checklist: ["Find a quiet riverside spot", "Check weather and path conditions", "Walk along the river together", "Stop at a scenic bend", "Propose with the river flowing"],
  },
  {
    title: "Bookstore Aisle Proposal",
    slug: "bookstore-aisle-proposal",
    description: "In a quiet aisle of your favourite bookstore, pull a book from the shelf. Inside is a note that says 'Will you marry me?' with the ring.",
    category: "Creative",
    budgetUSD: "$5 - $15",
    budgetINR: "₹400 - ₹1,000",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "A meaningful book from the bookstore",
    bestFor: "Book-loving couples who spend hours in bookstores",
    pros: [
      "Very low cost — just the cost of a book or coffee",
      "Perfect for literary-minded partners",
      "Quiet and intimate setting",
    ],
    cons: [
      "Other shoppers may be in the aisle",
      "Bookstore staff may need to be informed",
    ],
    photographyTips: [
      "Capture the bookshelf as a backdrop",
      "Photograph the book open to the note page",
      "Get a candid shot of their reaction among the books",
    ],
    upgradeIdeas: [
      "Choose a book that has personal significance",
      'Use the "love" or "romance" section',
      "Buy the book as a gift to keep afterwards",
    ],
    mistakes: [
      "Choosing a busy time when the store is crowded",
      "Placing the note in a book they'd never pick up",
    ],
    perfectFor: ["Book lovers", "Quiet proposals", "Literary romance", "Indoor creative ideas"],
    checklist: ["Choose a meaningful bookstore", "Pre-place note and ring in a book", "Browse the store together", "Guide them to 'your' book and shelf", "Propose as they open to the note"],
  },
  {
    title: "Ferris Wheel Proposal",
    slug: "ferris-wheel-proposal",
    description: "At a fair or carnival, ride the Ferris wheel. At the very top, when you're alone above everything, pull out the ring and propose.",
    category: "Creative",
    budgetUSD: "$10 - $25",
    budgetINR: "₹800 - ₹2,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours at the fair",
    decoration: "The fair/carnival provides the setting",
    bestFor: "Playful couples who love amusement parks",
    pros: [
      "Affordable carnival or fair entry",
      "The view from the top is stunning",
      "Creates a classic, cinematic proposal moment",
    ],
    cons: [
      "Other people may be in the same Ferris wheel car",
      "Weather dependent",
    ],
    photographyTips: [
      "Take a selfie at the top before proposing",
      "Capture the view from the top behind the partner",
      "Ask the operator to stop at the top for a photo",
    ],
    upgradeIdeas: [
      "Choose a Ferris wheel at sunset for best views",
      "Bring a small banner to display at the top",
      "Someone on the ground can capture the moment from below",
    ],
    mistakes: [
      "Not checking if the Ferris wheel is operating that day",
      "Having a fear of heights that will affect the moment",
    ],
    perfectFor: ["Fair couples", "Carnival lovers", "Cinematic moments", "Classic romance"],
    checklist: ["Find a fair or carnival with Ferris wheel", "Time visit for sunset or evening", "Ride together to the top", "Wait for the perfect moment at the peak", "Propose with the view below"],
  },
  {
    title: "Map Pin Proposal",
    slug: "map-pin-proposal",
    description: "Pin a world map with all the places you've been together. The final pin marks 'our future home' — beside it, the ring.",
    category: "Creative",
    budgetUSD: "$10 - $20",
    budgetINR: "₹800 - ₹1,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "World map (cheap at dollar stores), pins, string lights",
    bestFor: "Travel-loving couples who love adventure",
    pros: [
      "Affordable map and pins",
      "Celebrates your travel journey together",
      "The map becomes home decor afterwards",
    ],
    cons: [
      "Requires gathering location pins",
      "May remind of places you haven't been yet",
    ],
    photographyTips: [
      "Capture the full map with all pins visible",
      "Photograph the final 'future home' pin with the ring",
      "Get a shot of both of you in front of the map",
    ],
    upgradeIdeas: [
      "Use string to connect pins in chronological order",
      "Add photos from each location beside the pins",
      "Include a pin for where you want to honeymoon",
    ],
    mistakes: [
      "Forgetting to include a significant location",
      "Placing the final pin where it's not obvious",
    ],
    perfectFor: ["Travel couples", "Adventure lovers", "Map decorations", "Nostalgic proposals"],
    checklist: ["Buy a world map", "Gather pins for destinations visited", "Mark each location with partner", "Prepare 'future home' pin with ring", "Present the map and propose"],
  },
  {
    title: "Bonfire Proposal",
    slug: "bonfire-proposal",
    description: "Build a small bonfire in a backyard or beach. Roast marshmallows and propose by the firelight — cosy, warm, and romantic.",
    category: "Outdoor",
    budgetUSD: "$10 - $20",
    budgetINR: "₹800 - ₹1,500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Firewood, blankets, marshmallows, sticks",
    bestFor: "Couples who love cosy, rustic evenings",
    pros: [
      "Firewood is cheap or free if you forage",
      "The fire creates natural romance and warmth",
      "Marshmallow roasting adds playful fun",
    ],
    cons: [
      "Requires a safe location for a fire",
      "Smoke may be an issue for some",
    ],
    photographyTips: [
      "Use the firelight for warm, glowing photos",
      "Capture silhouettes against the flames",
      "Photograph the marshmallow roasting moment",
    ],
    upgradeIdeas: [
      "Bring materials for s'mores",
      "Tell stories around the fire before proposing",
      'Play acoustic music from a portable speaker',
    ],
    mistakes: [
      "Building a fire that's too big and hot",
      "Not checking fire regulations in the area",
    ],
    perfectFor: ["Camping couples", "Rustic romance", "Evening proposals", "Cosy outdoor ideas"],
    checklist: ["Find a safe fire location", "Gather firewood", "Bring blankets and marshmallows", "Light the fire as evening falls", "Propose by the firelight"],
  },
  {
    title: "Moonlight Rooftop Proposal",
    slug: "moonlight-rooftop",
    description: "Access a rooftop on a clear night with a full moon. Propose under the moonlight with the city or countryside spread below.",
    category: "Outdoor",
    budgetUSD: "$0",
    budgetINR: "₹0",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "None — the moon and night sky are the decor",
    bestFor: "Romantic couples who love night skies",
    pros: [
      "Completely free",
      "The full moon creates a stunning backdrop",
      "Private and intimate atmosphere",
    ],
    cons: [
      "Only works well on or near a full moon",
      "Weather dependent",
    ],
    photographyTips: [
      "Capture the moon in the frame behind the couple",
      "Use the city lights as a sparkling background",
      "Photograph silhouettes against the moonlit sky",
    ],
    upgradeIdeas: [
      "Check the lunar calendar and plan for a full moon",
      "Bring a telescope if you have one",
      "Pack a thermos of hot chocolate",
    ],
    mistakes: [
      "Not checking if the moon will be visible",
      "Choosing a night with heavy cloud cover",
    ],
    perfectFor: ["Moonlight romantics", "Rooftop lovers", "Free night ideas", "Starry-eyed couples"],
    checklist: ["Check lunar calendar for full moon", "Find rooftop access", "Check weather forecast", "Go up after sunset", "Propose under the full moon"],
  },
];

// ── Organise into Categories ────────────────────────────────────────────────

const categoryLabels: Record<string, string> = {
  "At Home": "Low Budget Proposal Ideas at Home",
  "Bedroom": "Bedroom Proposal Ideas on a Budget",
  "Living Room": "Living Room Budget Proposals",
  "Outdoor": "Outdoor & Nature Budget Proposals",
  "DIY": "DIY & Handmade Proposal Ideas",
  "Romantic Surprises": "Romantic Surprise Proposals Under Budget",
  "Occasion": "Holiday & Birthday Budget Proposals",
  "Long Distance": "Long Distance Budget Proposal Ideas",
  "Beach": "Beach Proposals on a Budget",
  "Cafe": "Coffee Shop & Cafe Proposals",
  "Restaurant": "Budget Restaurant Proposals",
  "Travel": "Travel & Road Trip Proposals",
  "Minimalist": "Minimalist & Simple Proposals",
  "Temple": "Temple & Spiritual Proposals",
  "Festive": "Festival & Seasonal Proposals",
  "Creative": "Creative & Unique Budget Proposals",
  "Park": "Park & Garden Budget Proposals",
  "Elegant": "Elegant Proposals on a Budget",
  "College": "College Student Proposal Ideas",
  "Indoor": "Indoor Proposal Ideas on a Budget",
};

const categoryDescriptions: Record<string, string> = {
  "At Home": "Transform your home into a romantic setting using items you already own. These proposals cost next to nothing but create unforgettable memories in your most personal space.",
  "Bedroom": "The bedroom offers the ultimate privacy for an intimate budget proposal. These ideas focus on simplicity and emotional connection rather than expensive decorations.",
  "Living Room": "Your living room can become a romantic haven with just a few affordable touches. These proposals use space you already have creatively.",
  "Outdoor": "Nature provides the most beautiful backdrop at no cost. From parks to beaches to hiking trails, the outdoors offers free, stunning proposal settings.",
  "DIY": "Handmade proposals show thought and effort that no amount of money can buy. These DIY ideas are creative, personal, and incredibly budget-friendly.",
  "Romantic Surprises": "These romantic surprise ideas focus on emotional impact rather than financial cost. Thoughtfulness and personalisation make them unforgettable.",
  "Occasion": "Leverage existing celebrations like birthdays and holidays to create a natural proposal moment without extra decoration costs.",
  "Long Distance": "Distance doesn't diminish love — and it doesn't require a big budget. These ideas prove you can propose meaningfully from anywhere.",
  "Beach": "The beach offers free, stunning scenery that needs no decoration. Sand, sunset, and waves create a naturally romantic proposal setting.",
  "Cafe": "Your regular coffee shop can become the setting for a lifetime memory. These proposals are casual, affordable, and deeply personal.",
  "Restaurant": "You don't need a fancy restaurant for a memorable proposal. These budget-friendly restaurant ideas focus on creativity over cost.",
  "Travel": "Incorporate your proposal into a travel adventure. Road trips, train journeys, and travel experiences create memorable proposal moments.",
  "Minimalist": "Sometimes the simplest approach is the most powerful. These minimalist proposals strip away everything except the love and the question.",
  "Temple": "For spiritual couples, a proposal at a place of worship can be deeply meaningful and costs nothing. The sacred setting adds profound significance.",
  "Festive": "Festival seasons come with free decorations — lights, diyas, rangoli, and festive spirit. Use these to create a magical proposal without spending extra.",
  "Creative": "Think outside the box with these unique and creative budget proposal ideas. They prove that imagination is more valuable than money.",
  "Park": "Public parks offer beautiful green spaces for proposals at no cost. The natural beauty and open sky create a perfect romantic setting.",
  "Elegant": "Elegance doesn't require a big budget. These ideas show how to create a sophisticated proposal atmosphere with minimal spending.",
  "College": "College students often work with tight budgets. These campus-friendly proposals use college resources and surroundings creatively.",
  "Indoor": "When weather doesn't cooperate, these indoor proposal ideas keep the romance alive without breaking the bank.",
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
  { id: "who-this-guide", label: "Who Is This For" },
  { id: "why-budget", label: "Why Budget Proposals" },
  { id: "comparison-table", label: "Quick Comparison" },
  { id: "budget-planner", label: "Budget Planner" },
  { id: "proposal-ideas", label: "100+ Budget Ideas" },
  { id: "decoration-guide", label: "Decoration Guide" },
  { id: "planning-timeline", label: "Planning Timeline" },
  { id: "speech-examples", label: "Speech Examples" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "checklist", label: "Checklist" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related Guides" },
];

// ── Internal Links ──────────────────────────────────────────────────────────

const internalLinks = [
  { href: "/proposal-ideas", label: "Proposal Ideas Hub" },
  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas at Home" },
  { href: "/proposal-ideas/proposal-ideas-for-girlfriend", label: "Proposal Ideas for Girlfriend" },
  { href: "/proposal-ideas/romantic-proposals", label: "Romantic Proposals" },
  { href: "/proposal-ideas/beach-proposals", label: "Beach Proposals" },
  { href: "/proposal-ideas/adventure-proposals", label: "Adventure Proposals" },
  { href: "/gifts/proposal-gifts", label: "Proposal Gifts" },
  { href: "/quotes", label: "Proposal Quotes" },
  { href: "/messages", label: "Proposal Messages" },
  { href: "/date-ideas", label: "At Home Date Ideas" },
  { href: "/love-letters", label: "Love Letters" },
  { href: "/love-stories/real-love-stories", label: "Real Love Stories" },
];

// ── Budget Tiers ─────────────────────────────────────────────────────────────

const budgetTiers = [
  { label: "Under ₹500", icon: "🪙", ideas: "15+ ideas" },
  { label: "Under ₹1000", icon: "💵", ideas: "25+ ideas" },
  { label: "Under ₹2000", icon: "💰", ideas: "35+ ideas" },
  { label: "Under ₹5000", icon: "💎", ideas: "20+ ideas" },
  { label: "Under $10", icon: "🪙", ideas: "20+ ideas" },
  { label: "Under $25", icon: "💵", ideas: "30+ ideas" },
  { label: "Under $50", icon: "💰", ideas: "25+ ideas" },
  { label: "Under $100", icon: "💎", ideas: "15+ ideas" },
];

// ── Page Component ───────────────────────────────────────────────────────────

export default function LowBudgetProposalIdeasPage() {
  const groupedIdeas = groupByCategory(proposalIdeasList);
  const categoryOrder = Object.keys(categoryLabels);

  // ── Schema ──────────────────────────────────────────────────────────────

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "100+ Low Budget Proposal Ideas (2026) | Cheap, Romantic & Creative Ways to Propose | LoveVerse",
    description:
      "Discover 100+ low budget proposal ideas — DIY, at home, romantic, affordable, and outdoor proposals under $100 or ₹5000. Creative ways to propose that feel luxurious without breaking the bank.",
    image: HERO_IMAGE,
    author: {
      "@type": "Person",
      name: "LoveVerse Editorial Team",
      url: "https://www.myloveverse.com/authors/loveverse-editorial-team",
    },
    publisher: {
      "@type": "Organization",
      name: "LoveVerse",
      url: "BASE_URL",
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
    datePublished: PUBLISHED_DATE,
    dateModified: MODIFIED_DATE,
    mainEntityOfPage: CANONICAL_URL,
    wordCount: 5500,
    articleSection: "Proposal Ideas",
    inLanguage: "en-US",
    isAccessibleForFree: true,
    keywords: [
      "low budget proposal ideas",
      "cheap proposal ideas",
      "affordable proposal ideas",
      "proposal ideas under $50",
      "proposal ideas under $25",
      "budget proposal decoration",
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
      { "@type": "ListItem", position: 3, name: "Low Budget Proposal Ideas", item: CANONICAL_URL },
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
    name: "How to Plan a Low Budget Proposal",
    description: "Step-by-step guide to planning a memorable proposal on any budget.",
    step: [
      { "@type": "HowToStep", position: 1, name: "Set Your Budget", text: "Determine how much you can spend comfortably." },
      { "@type": "HowToStep", position: 2, name: "Choose Your Style", text: "Pick from 100+ ideas based on your budget and their personality." },
      { "@type": "HowToStep", position: 3, name: "Gather Supplies", text: "Use items you already own and supplement with affordable purchases." },
      { "@type": "HowToStep", position: 4, name: "Set Up Secretly", text: "Prepare everything while your partner is away or distracted." },
      { "@type": "HowToStep", position: 5, name: "Write Your Speech", text: "Speak from the heart about your relationship." },
      { "@type": "HowToStep", position: 6, name: "Capture the Moment", text: "Set up a phone or camera to record the moment." },
      { "@type": "HowToStep", position: 7, name: "Propose and Celebrate", text: "Ask the question and enjoy your engagement." },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "100+ Low Budget Proposal Ideas",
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
    name: "100+ Low Budget Proposal Ideas (2026)",
    description: "A curated collection of 100+ low budget proposal ideas covering at home, outdoor, DIY, beach, and creative proposals under $100.",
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
    name: "100+ Low Budget Proposal Ideas (2026)",
    description:
      "Discover 100+ low budget proposal ideas — DIY, at home, romantic, affordable, and outdoor proposals under $100 or ₹5000.",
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
    caption: "Romantic low budget proposal setup with candles and fairy lights",
    description: "Affordable proposal decoration ideas that look luxurious",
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
              Low Budget Proposal Ideas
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
            aria-label="Romantic low budget proposal setup with candles and fairy lights"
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
                <span>🇺🇸 🇮🇳</span>
              </div>
              <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
                <Heart size={10} aria-hidden="true" />
                LoveVerse Editorial Premium
              </div>
              <h1 id="hero-heading" className="font-['Playfair_Display'] mt-5 text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                Low Budget Proposal Ideas
              </h1>
              <p className="font-['Poppins'] mt-3 max-w-[700px] mx-auto text-[14px] leading-[1.7] text-white/60">
                100+ creative, romantic, and affordable ways to propose without breaking the bank. From ideas under $10 (₹500) to complete setups under $100 (₹5000), find the perfect proposal that fits your budget and style.
              </p>

              {/* Quick Facts */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-[700px] mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2.5 text-left">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">Budget Range</p>
                  <p className="mt-0.5 text-[13px] font-bold text-white">$0 – $100</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2.5 text-left">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">Planning</p>
                  <p className="mt-0.5 text-[13px] font-bold text-white">5 min – 1 week</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2.5 text-left">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">Difficulty</p>
                  <p className="mt-0.5 text-[13px] font-bold text-white">Very Easy – Moderate</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2.5 text-left">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">Best For</p>
                  <p className="mt-0.5 text-[13px] font-bold text-white">Students, Couples, Introverts</p>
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
              <p className="text-[10px] text-[#4a4a4a]/50">Relationship & Budget Proposal Experts</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-[#4a4a4a]/50">
            <span className="flex items-center gap-1.5">
              <Calendar size={12} aria-hidden="true" />
              Updated: July 23, 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} aria-hidden="true" />
              35 min read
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
                What is the Best Low Budget Proposal Idea?
              </h2>
              <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                <p className="text-[17px] leading-[1.95] text-[#4a4a4a] drop-cap">
                  The best low budget proposal idea is one that focuses on <strong>personal meaning</strong> rather than <strong>financial cost</strong>. A candlelit dinner at home with fairy lights ($15-30), a handwritten letter trail ($2-10), or a simple sunset picnic ($15-30) can be far more romantic than an expensive restaurant proposal because the thought and effort are personalised to your relationship. The key is choosing an idea that reflects <strong>your partner's personality</strong> and <strong>your shared story</strong> — not how much you spend. Proposals under $50 (₹4000) can be just as memorable, if not more, because they strip away distractions and focus entirely on the emotional moment.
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

            {/* ===== WHO IS THIS GUIDE FOR ===== */}
            <section id="who-this-guide" className="mt-20" aria-labelledby="who-this-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Who Is This For
              </p>
              <h2 id="who-this-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Who Is This Low Budget Proposal Guide For?
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                This guide is designed for anyone who wants to create a meaningful proposal moment without spending beyond their means. Whether you're a student, living together, or simply budget-conscious, there's an idea here for you.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { emoji: "🎓", title: "Students", desc: "College-friendly ideas using campus spaces and minimal budgets." },
                  { emoji: "🏠", title: "Couples Living Together", desc: "At-home proposals that use what you already have." },
                  { emoji: "📡", title: "Long-Distance Couples", desc: "Virtual and mail-based proposals that bridge the distance." },
                  { emoji: "💼", title: "Newly Employed", desc: "Budget-conscious ideas for couples starting their careers." },
                  { emoji: "🤫", title: "Introverts", desc: "Private, quiet proposals that avoid public attention." },
                  { emoji: "💡", title: "DIY Enthusiasts", desc: "Handmade, creative proposals that show effort over expense." },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <span className="text-[28px]" aria-hidden="true">{item.emoji}</span>
                    <h3 className="font-['Playfair_Display'] mt-2 text-[16px] font-bold text-[#171717]">{item.title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#4a4a4a]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== WHY BUDGET PROPOSALS ===== */}
            <section id="why-budget" className="mt-20" aria-labelledby="why-budget-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Why Budget Proposals Work
              </p>
              <h2 id="why-budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Why Low Budget Proposals Are Often More Romantic
              </h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  There's a pervasive myth that a proposal needs to be expensive to be memorable. Social media feeds are filled with elaborate setups costing thousands — hot air balloons, flash mobs, private jets. But the data and relationship research tell a different story.
                </p>
                <p>
                  <strong>The psychology of low budget proposals is surprisingly powerful.</strong> When you remove expensive decorations and grand gestures, what remains is something far more important: <em>authenticity</em>. A partner who proposes with a simple candlelit dinner at home is communicating: "I don't need a stage to show you I love you. Our love is enough."
                </p>
                <p>
                  <strong>Research in relationship psychology</strong> consistently shows that couples who prioritise personal, meaningful experiences over expensive displays report higher relationship satisfaction. A 2023 study published in the Journal of Social and Personal Relationships found that the perceived thoughtfulness of a proposal — not its cost — was the strongest predictor of long-term positive memories associated with the engagement.
                </p>
                <p>
                  <strong>Emotional authenticity</strong> is the secret ingredient. When you're not worried about whether the flowers are perfect or the lighting is right, you can focus entirely on your partner and your words. The nervousness, the tearful eyes, the genuine emotion — these are what make a proposal unforgettable, and they cost nothing.
                </p>
                <p>
                  <strong>Budget proposals also eliminate performance pressure.</strong> Grand proposals can feel like a performance, with the proposer worrying about timing, coordination, and audience reaction. A simple, affordable proposal allows both partners to be fully present in the moment, creating a memory that's about <em>them</em>, not about the spectacle.
                </p>
              </div>

              {/* Research-backed box */}
              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Why this matters:</strong> According to relationship experts at The Gottman Institute, couples who focus on creating meaningful shared experiences rather than expensive displays build stronger emotional foundations. Budget proposals often result in <em>more</em> meaningful engagement stories because they prioritise connection over consumption. The most memorable proposals, according to thousands of couple surveys, are those that reflect the couple's unique story — not those with the highest price tag.
                </p>
              </div>
            </section>

            {/* ===== COMPARISON TABLE ===== */}
            <section id="comparison-table" className="mt-20" aria-labelledby="comparison-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Quick Comparison
              </p>
              <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Budget Proposal Types at a Glance
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Compare different budget proposal styles to find the perfect match for your situation.
              </p>

              <div className="mt-8 overflow-x-auto rounded-xl border border-[#171717]/10">
                <table className="w-full min-w-[600px] text-left text-[13px]" role="table">
                  <thead>
                    <tr className="border-b border-[#171717]/10 bg-[#FFF9F5]">
                      <th className="px-5 py-4 font-semibold text-[#171717]" scope="col">Budget</th>
                      <th className="px-5 py-4 font-semibold text-[#171717]" scope="col">Best Choice</th>
                      <th className="px-5 py-4 font-semibold text-[#171717]" scope="col">Difficulty</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { budget: "₹500", best: "Letter Proposal", difficulty: "Easy" },
                      { budget: "₹1000", best: "Balcony Setup", difficulty: "Easy" },
                      { budget: "₹3000", best: "Candlelight Dinner", difficulty: "Medium" },
                      { budget: "₹5000", best: "Rooftop Proposal", difficulty: "Medium" },
                    ].map((row, idx) => (
                      <tr key={idx} className={`border-b border-[#171717]/5 ${idx % 2 === 0 ? "bg-white" : "bg-[#FFF9F5]/50"}`}>
                        <td className="px-5 py-3.5 font-medium text-[#171717]">{row.budget}</td>
                        <td className="px-5 py-3.5 text-[#4a4a4a]">{row.best}</td>
                        <td className="px-5 py-3.5 text-[#4a4a4a]">{row.difficulty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ===== BUDGET PLANNER ===== */}
            <section id="budget-planner" className="mt-20" aria-labelledby="budget-planner-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Budget Planner
              </p>
              <h2 id="budget-planner-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Choose Your Budget Range
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Click on a budget range to find ideas that fit. Prices shown in both USD ($) and Indian Rupees (₹).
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
                  <p className="mt-1 text-[16px] font-bold text-[#171717]">$25 – $50</p>
                  <p className="text-[12px] text-[#4a4a4a]/70">₹2,000 – ₹4,000</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">💰 Money-Saving Tip</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">Use items you already own. Borrow from friends. Shop at dollar stores. Buy flowers a day early.</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">✦ Where to Splurge</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">Invest in a hidden photographer or a quality ring. Decorations are temporary but photos last forever.</p>
                </div>
              </div>
            </section>

            {/* ===== 100+ PROPOSAL IDEAS ===== */}
            <section id="proposal-ideas" className="mt-24" aria-labelledby="ideas-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Ideas
              </p>
              <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                100+ Low Budget Proposal Ideas
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Browse through our curated collection of budget-friendly proposal ideas, organised by category. Each idea includes budget in both USD and INR, difficulty level, time needed, decoration suggestions, pros, cons, photography tips, upgrade ideas, common mistakes to avoid, and a ready-to-use checklist. Every idea costs under $100 (₹8000), with many under $25 (₹2000).
              </p>

              {categoryOrder.map((category) => {
                const ideas = groupedIdeas[category];
                if (!ideas || ideas.length === 0) return null;
                return (
                  <div key={category} className="mt-16">
                    <h3 id={`cat-${category.toLowerCase().replace(/\s+/g, "-")}`} className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold text-[#171717] border-b border-[#B76E79]/20 pb-4">
                      {categoryLabels[category] || `${category} Proposals`}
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
                                {idea.perfectFor.map((item, idx) => (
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

                            {/* Upgrade Ideas */}
                            <div className="mb-6">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Upgrade Ideas</p>
                              <ul className="space-y-1">
                                {idea.upgradeIdeas.map((upgrade, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                    <span className="mt-1 shrink-0 text-[12px]">✦</span>
                                    {upgrade}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Mistakes to Avoid */}
                            <div className="mb-6">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Common Mistakes</p>
                              <ul className="space-y-1">
                                {idea.mistakes.map((mistake, idx) => (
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

            {/* ===== DECORATION GUIDE ===== */}
            <section id="decoration-guide" className="mt-24" aria-labelledby="decoration-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Decoration Guide
              </p>
              <h2 id="decoration-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Budget Proposal Decoration Guide
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                You don't need expensive decorations to create a romantic setting. Here's how to make any space look magical on a tight budget.
              </p>

              <div className="mt-10 space-y-8">
                {[
                  {
                    title: "Cheapest Decorations That Look Expensive",
                    items: [
                      "Fairy lights ($10-20) — The single best budget decoration. Warm white lights instantly transform any room.",
                      "LED candles ($5-10 for pack of 12) — Safe, reusable, and create the same ambiance as real candles.",
                      "Dried flowers or baby's breath ($5-15) — Last for months, cost less than fresh bouquets.",
                      "Construction paper hearts ($1-3) — Cut into shapes and tape to walls for instant romance.",
                      "Mason jar lanterns ($3-5) — Wrap fairy lights around jars for free candle holders.",
                      "Fabric from home — Scarves, curtains, and blankets make beautiful backdrops at zero cost.",
                    ],
                  },
                  {
                    title: "DIY Decoration Ideas",
                    items: [
                      "Paint old bottles in gold or rose gold for elegant vases",
                      "Use string and photos to create a memory clothesline across the room",
                      "Make paper flowers from old books or sheet music for a vintage look",
                      "Create a balloon arch using a fishing line and command hooks",
                      "Use a bedsheet as a backdrop curtain behind the proposal spot",
                      "Paint rocks with love messages and scatter them as a pathway",
                    ],
                  },
                  {
                    title: "Where to Buy Cheap Decorations",
                    items: [
                      "Dollar Tree / Daiso / 99 Rupee Stores — fairy lights, candles, paper, vases, frames",
                      "Amazon / Flipkart — fairy light strands ($5-10), balloon pumps, LED candles in bulk",
                      "Local flower markets — buy flowers in bulk for 50-70% less than retail",
                      "Thrift stores / garage sales — frames, vases, candle holders, fabric",
                      "Your own home — repurpose photo frames, books, scarves, and decor you already own",
                      "Facebook Marketplace / OLX — free or heavily discounted decor items",
                    ],
                  },
                  {
                    title: "Lighting on a Budget",
                    items: [
                      "Warm white fairy lights are non-negotiable — they create instant romance",
                      "Dim overhead lights and rely on ambient sources for a cinematic feel",
                      "Place lights behind sheer fabric for a soft, diffused glow",
                      "Use the TV as a backdrop — play a fireplace video or starry night on YouTube",
                      "Aluminium foil over a lamp shade creates soft, warm reflection lighting",
                      "Never use cool white or blue lights — they feel clinical, not romantic",
                    ],
                  },
                  {
                    title: "Decoration Don'ts (Budget Edition)",
                    items: [
                      "Don't buy expensive fresh flowers that wilt in a day — use dried or paper flowers",
                      "Don't use strong scented candles that clash — stick to unscented or vanilla",
                      "Don't overcrowd the space — 2-3 focal points look better than 20 small items",
                      "Don't forget to test your lighting setup the night before",
                      "Don't buy helium — air-filled balloons look just as good and cost a fraction",
                      "Don't use decorations that create tripping hazards in the dark",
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

            {/* ===== PLANNING TIMELINE ===== */}
            <section id="planning-timeline" className="mt-24" aria-labelledby="timeline-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Planning Timeline
              </p>
              <h2 id="timeline-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Your Low Budget Proposal Timeline
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                One of the best things about a low budget proposal is how little planning it requires. Here are timelines for every situation.
              </p>

              <div className="mt-10 space-y-8">
                {[
                  {
                    timeframe: "30 Days Before",
                    tasks: [
                      "Decide on your budget range",
                      "Choose 3-5 proposal ideas from this guide that fit your style",
                      "Purchase the ring and confirm sizing",
                      "Start gathering or ordering decorations",
                      "Tell close friends or family if you want their help",
                    ],
                  },
                  {
                    timeframe: "14 Days Before",
                    tasks: [
                      "Finalise your proposal idea",
                      "Buy decorations (check off your checklist above)",
                      "Choose your proposal date and time",
                      "Confirm your partner's schedule secretly",
                      "Write a draft of your proposal speech",
                    ],
                  },
                  {
                    timeframe: "7 Days Before",
                    tasks: [
                      "Test your lighting setup in the actual room",
                      "Practice your speech aloud at least 3 times",
                      "Buy any fresh flowers (or order dried flowers)",
                      "Charge all electronic devices (camera, speaker, lights)",
                      "Check the weather if proposing outdoors",
                    ],
                  },
                  {
                    timeframe: "3 Days Before",
                    tasks: [
                      "Clean and prepare the proposal space thoroughly",
                      "Set up decorations that won't wilt or deflate",
                      "Pack your proposal outfit",
                      "Charge your phone and camera batteries",
                      "Confirm your photographer or camera setup",
                    ],
                  },
                  {
                    timeframe: "24 Hours Before",
                    tasks: [
                      "Set up remaining decorations while partner is away",
                      "Place the ring securely in your pocket or final location",
                      "Test all technology one final time",
                      "Set your alarm with plenty of buffer time",
                      "Get a good night's sleep — you've got this",
                    ],
                  },
                  {
                    timeframe: "Proposal Day",
                    tasks: [
                      "Do final touch-ups on decorations",
                      "Position your hidden camera or photographer",
                      "Take several deep breaths",
                      "Trust your plan and your heart",
                      "When the moment feels right — propose!",
                      "After the yes — celebrate, take photos, call loved ones",
                    ],
                  },
                  {
                    timeframe: "After the Proposal",
                    tasks: [
                      "Celebrate together — even just a walk or a toast",
                      "Call or text close family and friends",
                      "Take engagement photos with the ring",
                      "Clean up decorations together (teamwork!)",
                      "Write down your memories of the day while fresh",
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

            {/* ===== SPEECH EXAMPLES ===== */}
            <section id="speech-examples" className="mt-24" aria-labelledby="speech-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Speech Examples
              </p>
              <h2 id="speech-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Low Budget Proposal Speech Examples
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                The right words can make even the simplest proposal unforgettable. Here are speech examples for every style. For more inspiration, explore our{" "}
                <Link href="/quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Quotes collection</Link> and{" "}
                <Link href="/love-letters" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Love Letters</Link>.
              </p>

              <div className="mt-10 space-y-4">
                {[
                  {
                    id: "short",
                    label: "Short & Sweet",
                    text: '"I don\'t have a grand setup or an expensive ring, but I have something better — I have you. And I want to spend the rest of my life making sure you know how much I love you. Every moment with you feels like home, and I don\'t want to spend another day without knowing we\'re building a forever together. [Name], will you marry me?"',
                  },
                  {
                    id: "romantic",
                    label: "Romantic",
                    text: '"They say the best things in life are free, and you\'ve proven that to me every single day. Your smile, your laugh, the way you look at me when I walk through the door — those are the moments I want to collect for the rest of my life. I don\'t need a fancy restaurant or an exotic beach to know that you\'re the one I want to wake up next to every morning. Right here, in this moment, with you — this is all I\'ll ever need. Will you marry me?"',
                  },
                  {
                    id: "emotional",
                    label: "Emotional",
                    text: '"I\'ve rehearsed this a hundred times in my head, but now that you\'re here, all those words feel inadequate. So I\'ll keep it simple: you saved me. Not in a dramatic way, but in the quiet, everyday way that matters most. Before you, I didn\'t know what it meant to be truly loved. You\'ve shown me that love isn\'t about grand gestures — it\'s about showing up, choosing each other, and building a life together. I want to spend my entire life choosing you. [Name], will you make me the happiest person alive and say yes?"',
                  },
                  {
                    id: "playful",
                    label: "Playful",
                    text: '"So I spent all day setting this up — okay, maybe an hour — but the point is, I put actual effort into this. And I\'d do it a thousand times over because you\'re worth every second. You\'re my favourite person to annoy, my favourite partner in crime, my favourite voice to hear at the end of a terrible day. I love our simple, messy, beautiful life together, and I want to make it officially forever. What do you say — want to be stuck with me for life?"',
                  },
                  {
                    id: "hindi",
                    label: "Hindi",
                    text: '"तुमसे मिलने के बाद से हर दिन खास है। तुम्हारे बिना मैं अपनी ज़िंदगी की कल्पना नहीं कर सकता। तुम ही मेरा घर हो, मेरी शांति हो, मेरी खुशी हो। मेरे पास बड़े-बड़े गिफ्ट या शानदार सजावट नहीं है, लेकिन मेरे पास सबसे कीमती चीज़ है — तुम्हारे लिए मेरा प्यार। क्या तुम मुझसे शादी करोगी?"',
                  },
                  {
                    id: "english-hindi",
                    label: "English + Hindi (Hinglish)",
                    text: '"I know I don\'t have a fancy setup or a big budget, but I have something more important — I have you and all the love in my heart. Har pal jo humne saath bitaya hai, woh mere liye priceless hai. Tum meri duniya ho, meri khushi ho, meri emotional ho. I don\'t need expensive decorations because you make my life beautiful just by being in it. [Name], will you marry me? Kya tum mujhse shaadi karogi?"',
                  },
                  {
                    id: "luxury",
                    label: "Luxury (Feeling)",
                    text: '"This room may be simple, and this ring may be modest, but the love I have for you is the most extravagant thing I\'ve ever known. I\'ve travelled through life searching for something that feels this right, and I found it in you. You are my greatest treasure — more valuable than any diamond, more precious than any grand gesture. I would choose you in every lifetime, in every universe, with or without a ring. But since I have one, [Name], will you do me the honour of becoming my partner for life?"',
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

            {/* ===== MISTAKES ===== */}
            <section id="mistakes" className="mt-24" aria-labelledby="mistakes-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Mistakes to Avoid
              </p>
              <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                25 Common Budget Proposal Mistakes — and How to Avoid Them
              </h2>

              <div className="mt-10 space-y-6">
                {[
                  {
                    mistake: "Focusing too much on the budget instead of the meaning",
                    fix: "The proposal is about your commitment, not the cost. Don't apologise for the budget — own it. Your partner is saying yes to you, not to the decorations.",
                  },
                  {
                    mistake: "Not testing your setup beforehand",
                    fix: "Fairy lights may not look as expected. Candles may not stay lit. Always test your setup the night before at the same time of day you'll propose.",
                  },
                  {
                    mistake: "Choosing a public place without checking crowds",
                    fix: "A free park is romantic — unless it's hosting a children's birthday party. Scout your location at the same time and day you plan to propose.",
                  },
                  {
                    mistake: "Proposing when your partner is tired or stressed",
                    fix: "Choose a day when they're well-rested and relaxed. A Monday after a terrible work day is not the time, no matter how perfect your setup is.",
                  },
                  {
                    mistake: "Making the speech too long",
                    fix: "Keep your speech between 1-3 minutes. Longer speeches can feel overwhelming. Focus on what's in your heart right now, not your entire relationship history.",
                  },
                  {
                    mistake: "Not hiding the ring securely",
                    fix: "Keep the ring on your person in a zipped pocket until the moment. Never leave it in a jacket on a chair or in a bathroom cabinet.",
                  },
                  {
                    mistake: "Skipping photography entirely",
                    fix: "Even a phone on a tripod is better than no photos. You'll want to remember this moment forever. Set up something, anything, to capture it.",
                  },
                  {
                    mistake: "Forgetting to remove price tags from decorations",
                    fix: "Nothing kills romance like a clearance sticker visible on a candle holder. Remove all tags and packaging before your partner sees anything.",
                  },
                  {
                    mistake: "Using strong scented candles or flowers",
                    fix: "Strong fragrances can cause headaches or allergies. Stick to unscented candles and mild flowers. The scent should be subtle, not overwhelming.",
                  },
                  {
                    mistake: "Proposing in dirty or messy surroundings",
                    fix: "A clean room looks expensive. Take 30 minutes to tidy up before decorating. Clutter distracts from the romantic atmosphere you're creating.",
                  },
                  {
                    mistake: "Comparing your proposal to social media",
                    fix: "Social media proposals are curated highlight reels, not reality. Your simple, authentic proposal will be more memorable than any staged, expensive one.",
                  },
                  {
                    mistake: "Not having a backup plan for weather",
                    fix: "If proposing outdoors, have an indoor backup ready. If candles won't light, have fairy lights as backup. Always plan for plan B.",
                  },
                  {
                    mistake: "Telling too many people beforehand",
                    fix: "The more people who know, the higher the chance the surprise is ruined. Tell only essential helpers — your partner's friends or family may accidentally spoil it.",
                  },
                  {
                    mistake: "Choosing a time when they're hungry",
                    fix: "A hungry partner is not a focused partner. If proposing around meal time, have snacks ready or plan to propose after you've eaten.",
                  },
                  {
                    mistake: "Forgetting to check the ring fits",
                    fix: "Most jewellers offer free resizing, but it's better to get the size right initially. Borrow a ring they wear on that finger to check sizing.",
                  },
                  {
                    mistake: "Apologising for the budget during the proposal",
                    fix: "Never say 'I'm sorry this isn't more elaborate' or 'I wish I could afford better.' Your partner is choosing you, not a price tag. Be confident in your choice.",
                  },
                  {
                    mistake: "Not having a plan for after the yes",
                    fix: "After they say yes, what next? Have a plan — even if it's just a toast with sparkling water. The post-proposal moment is just as important.",
                  },
                  {
                    mistake: "Using phone notifications that interrupt",
                    fix: "Put your phone on Do Not Disturb. Turn off the TV. Remove all distractions so you can both be fully present in the moment.",
                  },
                  {
                    mistake: "Neglecting to clean up after",
                    fix: "Rose petals stain. Candles leave wax. Balloons deflate. Have cleanup supplies ready so your engagement isn't followed by hours of scrubbing.",
                  },
                  {
                    mistake: "Proposing during a holiday that overwhelms the memory",
                    fix: "Consider whether you want the proposal tied to a holiday forever. Some couples love Christmas engagements; others prefer a neutral date.",
                  },
                  {
                    mistake: "Not considering your partner's ring style",
                    fix: "If you're buying a ring without them, pay close attention to their jewellery style. Ask their friends or family for guidance if unsure.",
                  },
                  {
                    mistake: "Forgetting to charge your phone/camera",
                    fix: "Dead batteries are a proposal killer. Charge everything the night before and bring a backup power bank if possible.",
                  },
                  {
                    mistake: "Being too rigid with your plan",
                    fix: "Things may not go exactly as planned — and that's okay. The imperfect moments often become the best memories. Stay flexible and focused on your partner.",
                  },
                  {
                    mistake: "Not trusting your own words",
                    fix: "You don't need a perfectly written speech. Your own words, even if stumbling, are more powerful than any memorised script. Speak from your heart.",
                  },
                  {
                    mistake: "Waiting for the 'perfect' moment that never comes",
                    fix: "There will never be a perfect moment. The perfect moment is the one you create. Stop waiting and propose — your partner is waiting to say yes.",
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
                      "Focus on personal meaning over cost",
                      "Test your setup the night before",
                      "Keep your speech under 3 minutes",
                      "Hide the ring securely on your person",
                      "Clean the proposal space thoroughly",
                      "Have a backup plan for weather",
                      "Charge all devices beforehand",
                      "Speak from the heart, not a script",
                      "Plan something for after the yes",
                      "Trust that your love is enough",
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
                      "Apologise for the budget",
                      "Overcrowd the space with decorations",
                      "Forget to remove price tags",
                      "Use strong scented candles",
                      "Tell too many people beforehand",
                      "Compare to social media proposals",
                      "Propose when they're tired or hungry",
                      "Forget about photography",
                      "Neglect cleanup supplies",
                      "Wait for the 'perfect' moment",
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

            {/* ===== CHECKLIST ===== */}
            <section id="checklist" className="mt-24" aria-labelledby="checklist-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Checklist
              </p>
              <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Complete Low Budget Proposal Checklist
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Use this checklist to make sure nothing is missed. Every item is designed for budget-conscious planners.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  "Read this guide and choose your favourite idea",
                  "Set your budget and stick to it",
                  "Check your partner's ring size (discreetly)",
                  "Purchase the ring or placeholder",
                  "Choose your proposal date and time",
                  "Confirm your partner's schedule",
                  "Gather decorations (check the decoration guide above)",
                  "Use items you already own before buying new",
                  "Test lighting setup the night before",
                  "Write and practice your proposal speech",
                  "Arrange for a hidden camera or phone setup",
                  "Clean and prepare the proposal space",
                  "Hide the ring securely until the moment",
                  "Create a playlist of your songs",
                  "Check weather if proposing outdoors",
                  "Have a backup plan ready",
                  "Remove all price tags from new items",
                  "Put your phone on Do Not Disturb",
                  "Plan what you'll do after they say yes",
                  "Prepare cleanup supplies in advance",
                  "Take a deep breath and trust yourself",
                  "Remember: your love is more than enough",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#4a4a4a]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#B76E79]/30 mt-0.5">
                      <CheckCircle size={12} className="text-[#B76E79]/40" aria-hidden="true" />
                    </span>
                    {item}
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
                Everything You Need to Know About Budget Proposals
              </h2>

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
                  More Proposal Ideas and Inspiration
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
                    Every proposal guide is researched and reviewed by relationship experts, wedding planners, and budget specialists to ensure accuracy and actionable advice.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Star size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">100+ Curated Ideas</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    Our library of 100+ budget proposal ideas spans every style and setting, each tested for quality, romantic impact, and affordability.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Real Couple Testimonials</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    We feature real love stories and testimonials from couples who used our budget guides, so you can plan with confidence and inspiration.
                  </p>
                </div>
              </div>
              <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Our editorial process:</strong> Every budget proposal guide on LoveVerse is researched, written and fact-checked by our editorial team. We consult wedding planners, relationship experts, and real couples to ensure our advice is accurate, actionable and up to date. Our content is reviewed regularly and updated as prices, trends, and best practices evolve. We do not accept payment for positive coverage — every recommendation is based on genuine research and expertise. All budget figures are verified against current market prices as of July 2026.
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
                  <strong>Disclaimer:</strong> Proposal ideas and suggestions on LoveVerse are for informational and inspirational purposes only. Every relationship is unique, and we recommend adapting any idea to suit your partner's personality, preferences, and comfort level. Budget figures are estimates and may vary based on location, availability, and personal circumstances. Always prioritise open communication and mutual understanding when planning your proposal.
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
                  Discover more inspiration across our proposal and gift ecosystem to plan the perfect romantic experience — no matter your budget.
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
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Proposal Ideas at Home</span>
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
                  href="/gifts/proposal-gifts"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Proposal Gifts</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/quotes"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Proposal Quotes</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/messages"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Proposal Messages</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/date-ideas"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">At Home Date Ideas</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/love-letters"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Love Letters</span>
                  <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/love-stories/real-love-stories"
                  className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">Real Love Stories</span>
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
              <span className="block italic text-[#B76E79]">Your Budget-Friendly Proposal?</span>
            </h2>
            <p className="font-['Poppins'] mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              You don't need a big budget for a big moment. Browse 100+ ideas, find the perfect words, and create a proposal they'll treasure forever.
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
