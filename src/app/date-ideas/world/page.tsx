import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import { IndiaToc } from "@/components/dateIdeas/IndiaToc";
import {
  ArrowRight,
  Calendar,
  Heart,
  MapPin,
  Utensils,
  Compass,
  Sparkles,
  CheckCircle,
  Star,
  Clock,
  Mountain,
  Waves,
  Sun,
  Users,
  Gift,
  Cake,
  BadgeCheck,
  Globe,
  Plane,
  Landmark,
  Palmtree,
  Wine,
  Tent,
  Gem,
  DollarSign,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const CANONICAL_URL = "https://www.myloveverse.com/date-ideas/world";
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783579941/resized_leonard-cotte-R5scocnOOdM-unsplash_fe6eoc.webp";
const PUBLISHED_DATE = "2026-08-02";
const MODIFIED_DATE = "2026-08-02";
const REVIEWED_DATE = "2026-08-02";
const READING_TIME = 30;

const SEO_TITLE = "150 Romantic Date Ideas Around the World (2026) | Best Places for Couples, Honeymoons & Proposals";
const SEO_DESCRIPTION =
  "Discover 150 romantic date ideas around the world. Explore Paris, Bali, Santorini, Maldives, Dubai, Rome, Kyoto, Tokyo, Cappadocia, and more with luxury, budget, beach, city, and adventure date guides for couples, honeymoons, and proposals.";

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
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
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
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
        alt: "Romantic date ideas around the world — Paris, Bali, Santorini, Maldives and more for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [HERO_IMAGE],
  },
  other: { "theme-color": "#ec4899" },
};

// ── Types ───────────────────────────────────────────────────────────────────

interface FAQItem {
  question: string;
  answer: string;
}

interface Destination {
  name: string;
  slug: string;
  oneLiner: string;
  bestSeason: string;
  budget: string;
  duration: string;
  perfectFor: string;
  rating: number;
  continent: "europe" | "asia" | "middle-east" | "islands" | "adventure";
}

interface Continent {
  name: string;
  highlights: string[];
  destinations: Destination[];
}

interface ThemeSection {
  id: string;
  title: string;
  intro: string;
  items: { label: string; detail: string; href: string; anchor: string }[];
}

interface Occasion {
  label: string;
  detail: string;
  href: string;
  anchor: string;
  icon: "first" | "anniversary" | "birthday" | "proposal" | "valentine" | "honeymoon";
}

// ── Destination Data (13 linked international destinations) ────────────────

const destinations: Destination[] = [
  {
    name: "Paris",
    slug: "paris",
    oneLiner: "Eiffel Tower picnics, Seine river cruises, and Montmartre sunset walks.",
    bestSeason: "April to June, September to October",
    budget: "$150 – $400",
    duration: "3–5 days",
    perfectFor: "Iconic romance & first dates",
    rating: 5,
    continent: "europe",
  },
  {
    name: "Bali",
    slug: "bali",
    oneLiner: "Temple sunrises, jungle villas, and beach-club evenings in Uluwatu.",
    bestSeason: "April to October",
    budget: "$80 – $250",
    duration: "5–7 days",
    perfectFor: "Tropical escapes & honeymoons",
    rating: 5,
    continent: "asia",
  },
  {
    name: "Santorini",
    slug: "santorini",
    oneLiner: "Caldera sunsets, white-washed villages, and cliffside infinity pools.",
    bestSeason: "May to October",
    budget: "$200 – $500",
    duration: "3–5 days",
    perfectFor: "Sunset views & luxury",
    rating: 5,
    continent: "islands",
  },
  {
    name: "Maldives",
    slug: "maldives",
    oneLiner: "Overwater villas, private sandbanks, and underwater dining for two.",
    bestSeason: "November to April",
    budget: "$400 – $1,200",
    duration: "5–7 days",
    perfectFor: "Ultimate privacy & luxury",
    rating: 5,
    continent: "islands",
  },
  {
    name: "Dubai",
    slug: "dubai",
    oneLiner: "Desert safaris, sky-high dinners, and fountain-side evenings.",
    bestSeason: "November to March",
    budget: "$200 – $600",
    duration: "3–5 days",
    perfectFor: "Luxury & adventure",
    rating: 4.5,
    continent: "middle-east",
  },
  {
    name: "Rome",
    slug: "rome",
    oneLiner: "Colosseum evenings, Trastevere trattorias, and gelato walks at midnight.",
    bestSeason: "April to June, September to October",
    budget: "$120 – $350",
    duration: "3–4 days",
    perfectFor: "History & food dates",
    rating: 4.5,
    continent: "europe",
  },
  {
    name: "Venice",
    slug: "venice",
    oneLiner: "Gondola rides, hidden canals, and St. Mark's Square at golden hour.",
    bestSeason: "April to June, September to October",
    budget: "$150 – $400",
    duration: "2–3 days",
    perfectFor: "Canal romance & proposals",
    rating: 5,
    continent: "europe",
  },
  {
    name: "Prague",
    slug: "prague",
    oneLiner: "Charles Bridge sunrises, castle views, and riverside beer gardens.",
    bestSeason: "May to September",
    budget: "$80 – $200",
    duration: "2–3 days",
    perfectFor: "Fairytale settings & budget",
    rating: 4.5,
    continent: "europe",
  },
  {
    name: "Vienna",
    slug: "vienna",
    oneLiner: "Palace concerts, coffee-house afternoons, and waltz lessons for two.",
    bestSeason: "April to June, September to October",
    budget: "$100 – $300",
    duration: "3–4 days",
    perfectFor: "Classical romance & culture",
    rating: 4.5,
    continent: "europe",
  },
  {
    name: "Kyoto",
    slug: "kyoto",
    oneLiner: "Cherry-blossom walks, temple gardens, and tea ceremonies in silence.",
    bestSeason: "March to May, October to November",
    budget: "$100 – $300",
    duration: "3–5 days",
    perfectFor: "Serenity & tradition",
    rating: 5,
    continent: "asia",
  },
  {
    name: "Tokyo",
    slug: "tokyo",
    oneLiner: "Neon nights, sushi counters, and rooftop bars above the city lights.",
    bestSeason: "March to May, October to November",
    budget: "$120 – $350",
    duration: "3–5 days",
    perfectFor: "City energy & food",
    rating: 4.5,
    continent: "asia",
  },
  {
    name: "Cappadocia",
    slug: "cappadocia",
    oneLiner: "Hot-air balloon sunrises, cave hotels, and fairy-chimney valleys.",
    bestSeason: "April to June, September to October",
    budget: "$100 – $300",
    duration: "3–4 days",
    perfectFor: "Adventure & surreal views",
    rating: 5,
    continent: "adventure",
  },
  {
    name: "Swiss Alps",
    slug: "swiss-alps",
    oneLiner: "Glacier trains, alpine lakes, and cosy chalets above the clouds.",
    bestSeason: "December to March (snow), June to September",
    budget: "$200 – $600",
    duration: "5–7 days",
    perfectFor: "Mountain romance & adventure",
    rating: 5,
    continent: "europe",
  },
];

const continents: Continent[] = [
  {
    name: "Europe",
    highlights: ["Iconic landmarks", "Old-world charm", "Café culture"],
    destinations: destinations.filter((d) =>
      ["Paris", "Rome", "Venice", "Prague", "Vienna", "Swiss Alps"].includes(d.name)
    ),
  },
  {
    name: "Asia",
    highlights: ["Temple serenity", "Neon energy", "Culinary adventures"],
    destinations: destinations.filter((d) => ["Tokyo", "Kyoto", "Bali"].includes(d.name)),
  },
  {
    name: "Middle East",
    highlights: ["Desert luxury", "Skyline views", "Arabian nights"],
    destinations: destinations.filter((d) => d.name === "Dubai"),
  },
  {
    name: "Island Escapes",
    highlights: ["Overwater villas", "Caldera sunsets", "Private beaches"],
    destinations: destinations.filter((d) => ["Maldives", "Santorini"].includes(d.name)),
  },
  {
    name: "Adventure",
    highlights: ["Balloon rides", "Cave hotels", "Surreal landscapes"],
    destinations: destinations.filter((d) => d.name === "Cappadocia"),
  },
];

// ── Theme Sections with Natural Interlinking ────────────────────────────────

const budgetIdeas: ThemeSection = {
  id: "budget-date-ideas",
  title: "Date Ideas by Budget",
  intro:
    "Romance doesn't require a five-star budget. Some of the world's most memorable dates — a Prague castle walk, a Tokyo street-food crawl, a Bali temple sunrise — cost less than a dinner back home.",
  items: [
    {
      label: "Under $100 — City Gems",
      detail:
        "Charles Bridge at sunrise in Prague, street-food tours in Tokyo, and temple walks in Kyoto deliver world-class romance without the price tag.",
      href: "/date-ideas/prague",
      anchor: "budget dates in Prague",
    },
    {
      label: "$100 – $250 — Mid-Range Magic",
      detail:
        "Bali's beach clubs, Rome's trattorias, and Vienna's coffee houses offer authentic local romance at a comfortable mid-range price.",
      href: "/date-ideas/bali",
      anchor: "mid-range dates in Bali",
    },
    {
      label: "$250+ — Splurge-Worthy",
      detail:
        "When the occasion calls for it, Santorini's caldera views, Maldives overwater villas, and Dubai's sky-high dinners are worth every dollar.",
      href: "/date-ideas/santorini",
      anchor: "luxury dates in Santorini",
    },
  ],
};

const luxuryIdeas: ThemeSection = {
  id: "luxury-date-ideas",
  title: "Luxury Date Ideas Around the World",
  intro:
    "For anniversaries, proposals, and once-in-a-lifetime moments, these destinations deliver the world's most extravagant romantic experiences — private islands, cliffside infinity pools, and candlelit dinners above the clouds.",
  items: [
    {
      label: "Overwater Villas in the Maldives",
      detail:
        "Wake up to glass-floor views of the ocean, dine on a private sandbank, and watch bioluminescent plankton glow in the shallows after dark.",
      href: "/date-ideas/maldives",
      anchor: "luxury dates in the Maldives",
    },
    {
      label: "Cliffside Dining in Santorini",
      detail:
        "A table on a caldera-edge terrace in Oia, with the sun sinking into the Aegean, is the most photographed romantic moment on earth.",
      href: "/date-ideas/santorini",
      anchor: "cliffside dates in Santorini",
    },
    {
      label: "Sky-High Dinners in Dubai",
      detail:
        "Dine above the clouds at a 122nd-floor restaurant, then watch the Dubai Fountain dance from a private terrace.",
      href: "/date-ideas/dubai",
      anchor: "luxury dates in Dubai",
    },
    {
      label: "Palace Evenings in Paris",
      detail:
        "A private dinner cruise on the Seine, a suite at the Ritz, and a midnight walk to the Eiffel Tower — Paris luxury is a language of its own.",
      href: "/date-ideas/paris",
      anchor: "luxury dates in Paris",
    },
  ],
};

const beachDates: ThemeSection = {
  id: "beach-date-ideas",
  title: "Beach Date Ideas Around the World",
  intro:
    "Beach dates have a universal romance — the horizon, the salt air, and the sound of waves do the heavy lifting. These destinations offer the world's most beautiful shorelines for couples.",
  items: [
    {
      label: "Bali's Beach Clubs",
      detail:
        "Daybeds on the sand, infinity pools above the surf, and sunset cocktails at Uluwatu's cliffside clubs make Bali the world's beach-date capital.",
      href: "/date-ideas/bali",
      anchor: "beach dates in Bali",
    },
    {
      label: "Maldives Private Sandbanks",
      detail:
        "A private sandbank picnic, surrounded by turquoise water on every side, is the ultimate beach date — just you, your partner, and the ocean.",
      href: "/date-ideas/maldives",
      anchor: "private beach dates in the Maldives",
    },
    {
      label: "Santorini's Volcanic Beaches",
      detail:
        "Red sand, black sand, and white sand beaches ring the caldera — each with its own dramatic colour and quiet coves for two.",
      href: "/date-ideas/santorini",
      anchor: "beach dates in Santorini",
    },
    {
      label: "Dubai's Private Beaches",
      detail:
        "White-sand beaches, warm Arabian Gulf waters, and beachfront brunches make Dubai a year-round beach destination for couples.",
      href: "/date-ideas/dubai",
      anchor: "beach dates in Dubai",
    },
  ],
};

const cityDates: ThemeSection = {
  id: "city-date-ideas",
  title: "City Date Ideas Around the World",
  intro:
    "Great cities are built for romance — grand boulevards, hidden courtyards, rooftop bars, and the electric hum of possibility. These are the world's most romantic cities for dates.",
  items: [
    {
      label: "Paris — The Eternal City of Love",
      detail:
        "From Montmartre's artists' square to the Louvre at dusk, Paris is engineered for romance. Every corner offers a new backdrop for a memorable date.",
      href: "/date-ideas/paris",
      anchor: "city dates in Paris",
    },
    {
      label: "Rome — History at Every Turn",
      detail:
        "Walk the ancient streets, toss a coin in the Trevi Fountain, and share gelato in Trastevere — Rome makes history feel intimate.",
      href: "/date-ideas/rome",
      anchor: "city dates in Rome",
    },
    {
      label: "Tokyo — Neon Nights & Sushi Counters",
      detail:
        "From Shibuya's crossing to hidden izakayas and rooftop bars, Tokyo's energy is electric — and surprisingly romantic after dark.",
      href: "/date-ideas/tokyo",
      anchor: "city dates in Tokyo",
    },
    {
      label: "Venice — Canals & Candlelight",
      detail:
        "Gondola rides through quiet canals, St. Mark's Square at golden hour, and hidden wine bars make Venice the world's most romantic city.",
      href: "/date-ideas/venice",
      anchor: "city dates in Venice",
    },
  ],
};

const natureDates: ThemeSection = {
  id: "nature-date-ideas",
  title: "Nature Date Ideas Around the World",
  intro:
    "Nature strips away distractions and leaves room for connection. From alpine lakes to temple gardens, these destinations pair breathtaking landscapes with intimate moments.",
  items: [
    {
      label: "Swiss Alps — Above the Clouds",
      detail:
        "Glacier trains, alpine lakes, and cosy chalets — the Swiss Alps offer the world's most spectacular mountain dates, in every season.",
      href: "/date-ideas/swiss-alps",
      anchor: "mountain dates in the Swiss Alps",
    },
    {
      label: "Kyoto's Temple Gardens",
      detail:
        "Raked gravel, moss gardens, and centuries-old maple trees — Kyoto's temple gardens are designed for quiet contemplation and slow walks together.",
      href: "/date-ideas/kyoto",
      anchor: "nature dates in Kyoto",
    },
    {
      label: "Cappadocia's Fairy Chimneys",
      detail:
        "Sunrise balloon rides over surreal rock formations, cave hotels, and valley hikes make Cappadocia a nature date like no other.",
      href: "/date-ideas/cappadocia",
      anchor: "nature dates in Cappadocia",
    },
    {
      label: "Bali's Rice Terraces",
      detail:
        "Tegalalang's emerald rice terraces, hidden waterfalls, and jungle temples offer a lush, tropical nature date that feels a world away.",
      href: "/date-ideas/bali",
      anchor: "nature dates in Bali",
    },
  ],
};

const foodWineDates: ThemeSection = {
  id: "food-wine-dates",
  title: "Food & Wine Dates Around the World",
  intro:
    "Food is the world's most universal love language. From Parisian patisseries to Tokyo sushi counters, these destinations turn every meal into a date to remember.",
  items: [
    {
      label: "Parisian Patisserie Crawl",
      detail:
        "Croissants at dawn, macarons at noon, and a candlelit bistro dinner at night — Paris is a feast for every sense.",
      href: "/date-ideas/paris",
      anchor: "food dates in Paris",
    },
    {
      label: "Rome's Trattoria Evenings",
      detail:
        "Cacio e pepe, carbonara, and house wine in a family-run trattoria — Rome's food culture is made for slow, delicious dates.",
      href: "/date-ideas/rome",
      anchor: "food dates in Rome",
    },
    {
      label: "Tokyo's Sushi Counters",
      detail:
        "A seat at a world-class sushi counter, watching the chef work, is one of the most intimate dining experiences on earth.",
      href: "/date-ideas/tokyo",
      anchor: "sushi dates in Tokyo",
    },
    {
      label: "Vienna's Coffee Houses",
      detail:
        "Sachertorte, melange, and hours of conversation in a grand Viennese coffee house — a UNESCO-listed dating tradition.",
      href: "/date-ideas/vienna",
      anchor: "coffee house dates in Vienna",
    },
  ],
};

const adventureDates: ThemeSection = {
  id: "adventure-date-ideas",
  title: "Adventure Dates Around the World",
  intro:
    "Adrenaline is a shortcut to closeness. Facing something thrilling together — a balloon ride, a desert safari, a mountain trail — creates bonds that ordinary dates can't match.",
  items: [
    {
      label: "Hot-Air Balloons in Cappadocia",
      detail:
        "Float above fairy chimneys at sunrise with a hundred other balloons painting the sky — the world's most surreal adventure date.",
      href: "/date-ideas/cappadocia",
      anchor: "balloon dates in Cappadocia",
    },
    {
      label: "Desert Safaris in Dubai",
      detail:
        "Dune bashing, camel rides, and a Bedouin-style dinner under the stars — Dubai's desert is an adventure playground for couples.",
      href: "/date-ideas/dubai",
      anchor: "desert dates in Dubai",
    },
    {
      label: "Alpine Hikes in Switzerland",
      detail:
        "Cable cars, mountain trails, and picnic spots above the clouds — the Swiss Alps offer adventure at every fitness level.",
      href: "/date-ideas/swiss-alps",
      anchor: "hiking dates in the Swiss Alps",
    },
    {
      label: "Surf Lessons in Bali",
      detail:
        "Catch your first wave together at a Bali beach break, then celebrate with a sunset drink at a cliffside bar.",
      href: "/date-ideas/bali",
      anchor: "surf dates in Bali",
    },
  ],
};

const seasonalGuide: ThemeSection = {
  id: "seasonal-travel-guide",
  title: "Seasonal Travel Guide for Couples",
  intro:
    "The right season can make or break a romantic trip. Here's when to visit each destination for the best weather, the fewest crowds, and the most magical moments.",
  items: [
    {
      label: "Spring (March – May)",
      detail:
        "Cherry blossoms in Kyoto, tulip season in Amsterdam, and perfect weather in Paris and Rome. Spring is the world's most romantic season.",
      href: "/date-ideas/kyoto",
      anchor: "spring dates in Kyoto",
    },
    {
      label: "Summer (June – August)",
      detail:
        "Santorini and the Greek islands at their peak, Swiss Alps hiking season, and long European evenings. Book early — this is peak season.",
      href: "/date-ideas/santorini",
      anchor: "summer dates in Santorini",
    },
    {
      label: "Autumn (September – November)",
      detail:
        "Golden leaves in Kyoto and Vienna, harvest festivals in Tuscany, and the Maldives' dry season beginning. Autumn is the sweet spot for many destinations.",
      href: "/date-ideas/vienna",
      anchor: "autumn dates in Vienna",
    },
    {
      label: "Winter (December – February)",
      detail:
        "Swiss Alps snow dates, Dubai's perfect weather, and Maldives' peak season. Winter is for cosy chalets, desert sunsets, and tropical escapes.",
      href: "/date-ideas/swiss-alps",
      anchor: "winter dates in the Swiss Alps",
    },
  ],
};

// ── Occasions ───────────────────────────────────────────────────────────────

const occasions: Occasion[] = [
  {
    label: "First Date",
    detail: "Low-pressure cafés, garden walks, and easy conversation spots.",
    href: "/date-ideas/prague",
    anchor: "first date ideas in Prague",
    icon: "first",
  },
  {
    label: "Anniversary",
    detail: "Cliffside dinners, overwater villas, and once-in-a-lifetime settings.",
    href: "/date-ideas/santorini",
    anchor: "anniversary dates in Santorini",
    icon: "anniversary",
  },
  {
    label: "Birthday",
    detail: "Balloon rides, desert safaris, and cake with a view.",
    href: "/date-ideas/cappadocia",
    anchor: "birthday dates in Cappadocia",
    icon: "birthday",
  },
  {
    label: "Proposal",
    detail: "Cinematic backdrops — Eiffel Tower, caldera sunsets, and alpine peaks.",
    href: "/proposal-ideas",
    anchor: "proposal ideas around the world",
    icon: "proposal",
  },
  {
    label: "Valentine's Day",
    detail: "Romantic dinners, flower markets, and candlelit evenings.",
    href: "/date-ideas/paris",
    anchor: "Valentine's dates in Paris",
    icon: "valentine",
  },
  {
    label: "Honeymoon",
    detail: "Private islands, jungle villas, and the world's most romantic resorts.",
    href: "/date-ideas/maldives",
    anchor: "honeymoon dates in the Maldives",
    icon: "honeymoon",
  },
];

// ── FAQ Data ────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "What are the best date ideas around the world for couples?",
    answer:
      "The best date ideas around the world span iconic cities, tropical islands, and mountain escapes. Paris offers Eiffel Tower picnics and Seine cruises, Bali delivers temple sunrises and beach-club evenings, Santorini is famous for caldera sunsets and cliffside dining, and the Maldives provides overwater villas and private sandbank picnics. For city energy, Tokyo's sushi counters and rooftop bars, Rome's trattorias and ancient streets, and Venice's gondola rides are unforgettable. Each destination has a dedicated guide with specific venues, budgets, and seasonal tips, so you can match the place to your mood and your relationship stage.",
  },
  {
    question: "What is the most romantic destination in the world for a date?",
    answer:
      "Paris is widely considered the most romantic city in the world — the Eiffel Tower, Montmartre, and the Seine create an atmosphere of love that's unmatched. Santorini's caldera sunsets and white-washed villages are a close second, followed by Venice's canals, the Maldives' overwater villas, and Kyoto's temple gardens. The right pick depends on whether you want iconic landmarks, tropical luxury, or serene nature. For a proposal, Paris and Santorini are the classic choices. For a honeymoon, the Maldives and Bali lead the way. For a first date, Prague and Vienna offer fairytale settings at a more relaxed pace.",
  },
  {
    question: "How much does a romantic international date cost?",
    answer:
      "A memorable international date can cost anywhere from $50 to $1,200. Budget dates — castle walks in Prague, street-food tours in Tokyo, temple visits in Kyoto — cost under $100. Mid-range experiences like Bali beach clubs, Rome trattorias, and Vienna coffee houses run $100–250. Luxury dates — Santorini cliffside dinners, Maldives overwater villas, Dubai sky-high restaurants — start around $300 and go up. The beauty of international dating is that you can scale the experience to your budget without losing the romance. A sunrise walk in Kyoto costs nothing but feels priceless, while a private sandbank dinner in the Maldives is a splurge you'll remember forever.",
  },
  {
    question: "Which international city is best for a first date?",
    answer:
      "Prague is the go-to first-date city — fairytale architecture, affordable cafés, and a relaxed, walkable centre that keeps plans flexible. Vienna also works beautifully with its grand coffee houses and palace gardens. For a more adventurous first date, Tokyo's energy and food scene are electric. Each of these cities has dedicated date guides with curated venues and budgets, so you can pick a spot that feels comfortable and low-pressure. The key to a great first date anywhere in the world is choosing a place where conversation flows easily — a quiet café, a garden walk, or a riverside bench.",
  },
  {
    question: "What is the best time of year for a romantic international trip?",
    answer:
      "Spring (March–May) is the sweet spot for most destinations — cherry blossoms in Kyoto, perfect weather in Paris and Rome, and fewer crowds than summer. Autumn (September–November) offers golden leaves in Kyoto and Vienna, harvest festivals, and the Maldives' dry season beginning. Winter (December–February) is ideal for Swiss Alps snow dates, Dubai's perfect weather, and the Maldives' peak season. Summer (June–August) is peak season for Santorini and the Greek islands, with long evenings and warm seas. The right season is half the romance, so check the best-season notes on each destination card before you book.",
  },
  {
    question: "Which destinations are best for a proposal?",
    answer:
      "Paris is the classic proposal destination — the Eiffel Tower at sunset, a Seine cruise, or a Montmartre viewpoint all create cinematic moments. Santorini's caldera sunsets are equally iconic, with cliffside terraces designed for the question. Venice's gondola rides and St. Mark's Square offer old-world romance, while the Maldives' private sandbanks provide ultimate intimacy. For adventure proposals, Cappadocia's sunrise balloon rides are unforgettable. Each of these destinations has dedicated date guides, and our proposal ideas section offers detailed planning advice for popping the question anywhere in the world.",
  },
  {
    question: "Are there good budget-friendly international date ideas?",
    answer:
      "Yes — some of the world's best dates are nearly free. Sunrise walks on Charles Bridge in Prague, temple visits in Kyoto, beach strolls in Bali, and garden picnics in Vienna all cost under $50. Street-food tours in Tokyo and Rome are delicious and affordable. Budget hotels and hostels start near $50–100 per night, making even a weekend getaway possible. The most memorable dates are rarely the most expensive ones — they are the ones where you feel connected. A shared plate of street food, a long walk with no destination, or a sunset watched from a quiet bench can be more romantic than a five-star dinner.",
  },
  {
    question: "Which international destinations are best for a honeymoon?",
    answer:
      "The Maldives is the ultimate honeymoon destination — overwater villas, private sandbanks, and world-class snorkelling. Bali offers jungle villas, temple sunrises, and beach clubs at a more accessible price. Santorini's caldera views and cliffside pools are perfect for couples who want iconic scenery. The Swiss Alps provide mountain romance with cosy chalets and glacier trains. For a city honeymoon, Paris and Venice are timeless choices. Each destination has a dedicated date guide with venue recommendations, budgets, and seasonal tips, so you can plan the perfect honeymoon for your style and budget.",
  },
  {
    question: "Which country is best for a romantic vacation?",
    answer:
      "France, Italy, Greece, and the Maldives consistently rank as the world's most romantic countries. France offers Paris's iconic landmarks alongside the French Riviera's coastal glamour. Italy delivers Rome's history, Venice's canals, and the Amalfi Coast's cliffside villages. Greece's Santorini and Mykonos provide caldera sunsets and island romance. The Maldives offers ultimate privacy with overwater villas and private sandbanks. For value, Bali in Indonesia and Prague in the Czech Republic offer world-class romantic experiences at a fraction of the cost. The best country depends on your priorities — whether you want iconic landmarks, beach relaxation, mountain adventure, or cultural immersion.",
  },
  {
    question: "Which international destination is best for couples on a budget?",
    answer:
      "Prague is the best budget destination for couples — fairytale architecture, world-class beer gardens, and a relaxed, walkable centre with hotels starting around $50 per night. Bali offers incredible value with beach clubs, jungle villas, and temple experiences for under $100 per day. Lisbon, Budapest, and Krakow are also excellent budget-friendly European cities with romantic charm. Tokyo's street-food scene and Kyoto's free temple gardens make Japan surprisingly affordable for budget-conscious couples, especially outside peak seasons. The key is to travel in shoulder season (spring and autumn) and stay slightly outside the tourist core for the best combination of romance and value.",
  },
];

// ── Related Guides ──────────────────────────────────────────────────────────

const relatedGuides = [
  { name: "All Date Ideas", href: "/date-ideas" },
  { name: "Date Ideas in India", href: "/date-ideas/india" },
  { name: "Proposal Ideas", href: "/proposal-ideas" },
  { name: "Proposal Ideas in India", href: "/proposal-ideas/india" },
  { name: "Love Letters", href: "/love-letters" },
  { name: "Love Quotes", href: "/quotes" },
  { name: "Romantic Gifts", href: "/gifts" },
  { name: "Relationship Advice", href: "/relationship-advice" },
  { name: "Anniversary Gifts", href: "/gifts/anniversary-gifts" },
  { name: "Luxury Romantic Gifts", href: "/gifts/luxury-romantic-gifts" },
  { name: "Experience Gifts for Couples", href: "/gifts/experience-gifts-for-couples" },
  { name: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems = [
  { href: "#quick-overview", label: "Quick Overview" },
  { href: "#why-travel", label: "Why Travel Makes Better Dates" },
  { href: "#destinations", label: "Best Date Destinations" },
  { href: "#continents", label: "Browse by Continent" },
  { href: "#occasions", label: "Perfect Destination by Occasion" },
  { href: "#relationship-stage", label: "Date Ideas by Relationship Stage" },
  { href: "#budget-date-ideas", label: "Date Ideas by Budget" },
  { href: "#luxury-date-ideas", label: "Luxury Date Ideas" },
  { href: "#beach-date-ideas", label: "Beach Date Ideas" },
  { href: "#city-date-ideas", label: "City Date Ideas" },
  { href: "#nature-date-ideas", label: "Nature Date Ideas" },
  { href: "#food-wine-dates", label: "Food & Wine Dates" },
  { href: "#adventure-date-ideas", label: "Adventure Dates" },
  { href: "#seasonal-travel-guide", label: "Seasonal Travel Guide" },
  { href: "#travel-planning-tips", label: "Travel Planning" },
  { href: "#faq", label: "FAQs" },
];

// ── JSON-LD Schema ──────────────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.myloveverse.com/#organization",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
      logo: "https://www.myloveverse.com/LoveVerse.png",
      description:
        "Create beautiful romantic proposal pages, love messages, anniversary surprises, and magical relationship memories.",
      foundingDate: "2024",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "hello@myloveverse.com",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.myloveverse.com/#website",
      url: "https://www.myloveverse.com",
      name: "LoveVerse",
      publisher: { "@id": "https://www.myloveverse.com/#organization" },
    },
    {
      "@type": "ImageObject",
      "@id": `${CANONICAL_URL}#primaryimage`,
      url: HERO_IMAGE,
      width: 1920,
      height: 850,
      caption: "Romantic date ideas around the world for couples",
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: SEO_TITLE,
      description: SEO_DESCRIPTION,
      isPartOf: { "@id": "https://www.myloveverse.com/#website" },
      breadcrumb: { "@id": `${CANONICAL_URL}#breadcrumb` },
      primaryImageOfPage: { "@id": `${CANONICAL_URL}#primaryimage` },
      inLanguage: "en-US",
      about: { "@type": "Thing", name: "Date Ideas Around the World" },
      audience: { "@type": "Audience", audienceType: "Couples planning romantic international dates" },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#quick-overview p", "#faq"],
      },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
        { "@type": "ListItem", position: 2, name: "Date Ideas", item: "https://www.myloveverse.com/date-ideas" },
        { "@type": "ListItem", position: 3, name: "Date Ideas Around the World", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: SEO_TITLE,
      description: SEO_DESCRIPTION,
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      author: {
        "@type": "Organization",
        name: "LoveVerse Editorial Team",
        url: "https://www.myloveverse.com/authors/loveverse-editorial-team",
      },
      publisher: {
        "@type": "Organization",
        name: "LoveVerse",
        logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/LoveVerse.png" },
      },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      dateReviewed: REVIEWED_DATE,
      mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL_URL },
      wordCount: 4800,
      timeRequired: `PT${READING_TIME}M`,
      about: { "@type": "Thing", name: "Romantic Date Ideas Around the World" },
      mentions: destinations.map((d) => ({ "@type": "City", name: d.name })),
      reviewedBy: { "@type": "Organization", name: "LoveVerse Editorial Team" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      })),
    },
    {
      "@type": "ItemList",
      name: "Best Date Destinations Around the World",
      itemListElement: destinations.map((d, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${d.name} Date Ideas`,
        url: `https://www.myloveverse.com/date-ideas/${d.slug}`,
      })),
    },
    {
      "@type": "CollectionPage",
      "@id": `${CANONICAL_URL}#collection`,
      url: CANONICAL_URL,
      name: "Date Ideas Around the World",
      description: SEO_DESCRIPTION,
      hasPart: destinations.map((d) => ({
        "@type": "WebPage",
        name: `${d.name} Date Ideas`,
        url: `https://www.myloveverse.com/date-ideas/${d.slug}`,
      })),
    },
    {
      "@type": "TouristDestination",
      name: "Romantic Date Destinations Around the World",
      description: "The best international cities and regions for couples seeking romantic date experiences.",
      touristType: { "@type": "Audience", audienceType: "Couples" },
      includesAttraction: destinations.map((d) => ({
        "@type": "City",
        name: d.name,
      })),
    },
  ],
};

// ── Reusable Section Header ─────────────────────────────────────────────────

function SectionHeader({
  id,
  kicker,
  title,
  intro,
}: {
  id: string;
  kicker: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-500 mb-3">{kicker}</p>
      <h2 id={id} className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 leading-tight">
        {title}
      </h2>
      <p className="mt-3 text-gray-600 leading-relaxed text-base sm:text-lg">{intro}</p>
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-400" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: full }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
      ))}
      {half && <Star className="h-3.5 w-3.5 fill-current opacity-50" aria-hidden="true" />}
    </span>
  );
}

function OccasionIcon({ icon }: { icon: Occasion["icon"] }) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "first":
      return <Users className={cls} aria-hidden="true" />;
    case "anniversary":
      return <Heart className={cls} aria-hidden="true" />;
    case "birthday":
      return <Cake className={cls} aria-hidden="true" />;
    case "proposal":
      return <Gem className={cls} aria-hidden="true" />;
    case "valentine":
      return <Gift className={cls} aria-hidden="true" />;
    case "honeymoon":
      return <Palmtree className={cls} aria-hidden="true" />;
  }
}

// ── Page ────────────────────────────────────────────────────────────────────

export default function DateIdeasWorldPage() {
  return (
    <>
      <Script
        id="date-ideas-world-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="bg-white">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-pink-600">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/date-ideas" className="hover:text-pink-600">
                Date Ideas
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-gray-800">
              World
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-pink-600">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              LoveVerse World
            </p>
            <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.1]">
              150 Romantic Date Ideas Around the World (2026){" "}
              <span className="text-pink-600">— Best Places for Couples, Honeymoons & Proposals</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-600">
              Whether you're planning a first date trip, an anniversary vacation, a honeymoon,
              or a once-in-a-lifetime proposal, this guide covers the world's most romantic
              destinations — from budget escapes to luxury getaways — built for 2026 and beyond.
            </p>

            {/* EEAT trust line */}
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-3.5 w-3.5 text-pink-500" aria-hidden="true" />
                Reviewed by LoveVerse Editorial Team
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-pink-500" aria-hidden="true" />
                Last updated August 2026
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-pink-500" aria-hidden="true" />
                {READING_TIME} minute read
              </span>
            </p>

            {/* 3 highlights */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-pink-50/50 p-4">
                <DollarSign className="h-6 w-6 shrink-0 text-pink-500" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Budget Dates</p>
                  <p className="text-xs text-gray-500">From $50</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-pink-50/50 p-4">
                <Gem className="h-6 w-6 shrink-0 text-pink-500" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Luxury Dates</p>
                  <p className="text-xs text-gray-500">Overwater villas & cliffside dining</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-pink-50/50 p-4">
                <Plane className="h-6 w-6 shrink-0 text-pink-500" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">13 Destinations</p>
                  <p className="text-xs text-gray-500">Across 5 continents</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#destinations"
                className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-700"
              >
                Explore Destinations
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#occasions"
                className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-6 py-3 text-sm font-semibold text-pink-600 transition hover:border-pink-300 hover:bg-pink-50"
              >
                Find Your Perfect Destination
                <Calendar className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Hero Image — the only image on the page, LCP optimized */}
          <div className="relative mt-8 w-full overflow-hidden rounded-2xl h-[240px] sm:h-[320px] lg:h-[360px]">
            <SmartImage
              src={HERO_IMAGE}
              alt="Couple enjoying a romantic sunset over the water on an international date"
              fill
              priority
              variant="hero"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1920px"
              className="h-full w-full object-cover"
            />
          </div>
        </header>

        {/* Body: Sticky TOC (desktop) + Content */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-14 lg:grid lg:grid-cols-[260px_1fr] lg:gap-12">
          {/* Sticky TOC with scroll-spy (desktop only) */}
          <aside className="hidden lg:block" aria-label="On this page">
            <IndiaToc items={tocItems} />
          </aside>

          {/* Main content */}
          <div className="space-y-14 sm:space-y-16">
            {/* Quick Overview */}
            <section id="quick-overview" aria-labelledby="quick-overview-heading">
              <SectionHeader
                id="quick-overview-heading"
                kicker="Quick Overview"
                title="Dating Around the World: What Couples Should Know in 2026"
                intro="The world is full of places built for romance — cities that glow at dusk, islands that float in turquoise water, and mountains that rise above the clouds. Thirteen destinations, five continents, and a range of budgets mean there is a perfect date for every couple, every occasion, and every season."
              />
              <div className="text-gray-600 leading-relaxed">
                <p>
                  The secret to a great international date is matching the place to your mood. Want
                  iconic romance and city lights? Try{" "}
                  <Link href="/date-ideas/paris" className="text-pink-600 font-medium hover:text-pink-700">
                    romantic dates in Paris
                  </Link>{" "}
                  along the Seine or in Montmartre{"'"}s cafés. Chasing sunsets and slow evenings? Plan{" "}
                  <Link href="/date-ideas/santorini" className="text-pink-600 font-medium hover:text-pink-700">
                    caldera dates in Santorini
                  </Link>{" "}
                  around cliffside terraces and infinity pools. Prefer tropical luxury?{" "}
                  <Link href="/date-ideas/maldives" className="text-pink-600 font-medium hover:text-pink-700">
                    overwater dates in the Maldives
                  </Link>{" "}
                  are made for privacy and indulgence. And for pure, cinematic adventure, nothing
                  rivals{" "}
                  <Link href="/date-ideas/cappadocia" className="text-pink-600 font-medium hover:text-pink-700">
                    balloon dates in Cappadocia
                  </Link>
                  .
                </p>
                <p className="mt-3">
                  In this guide you{"'"}ll find the best international date destinations, breakdowns by
                  continent, budget tiers from $50 to luxury, and themed date ideas — beach, city,
                  nature, food & wine, and adventure. Each section links to a detailed destination
                  guide so you can dig deeper without losing the big picture.
                </p>
              </div>

              {/* Apple-style stat strip */}
              <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center">
                  <Globe className="mx-auto h-6 w-6 text-pink-500" aria-hidden="true" />
                  <dd className="mt-2 text-2xl font-bold text-gray-900">13</dd>
                  <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Destinations</dt>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center">
                  <DollarSign className="mx-auto h-6 w-6 text-pink-500" aria-hidden="true" />
                  <dd className="mt-2 text-2xl font-bold text-gray-900">$50</dd>
                  <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Budget From</dt>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center">
                  <Sun className="mx-auto h-6 w-6 text-pink-500" aria-hidden="true" />
                  <dd className="mt-2 text-2xl font-bold text-gray-900">Year-Round</dd>
                  <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Best Season</dt>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center">
                  <Sparkles className="mx-auto h-6 w-6 text-pink-500" aria-hidden="true" />
                  <dd className="mt-2 text-2xl font-bold text-gray-900">7</dd>
                  <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Themes</dt>
                </div>
              </dl>
            </section>

            {/* Why Travel Makes Better Dates */}
            <section id="why-travel" aria-labelledby="why-travel-heading">
              <SectionHeader
                id="why-travel-heading"
                kicker="The Case for Travel"
                title="Why Travel Makes Better Dates"
                intro="Travel compresses the best ingredients of a relationship into a single trip — new experiences, undivided attention, and the kind of shared memories that ordinary weekends can't create."
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Plane className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Novelty Sparks Connection</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    New places activate the brain's reward centres — couples feel closer when they explore together.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Heart className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Undivided Attention</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Away from work and routine, you get hours of uninterrupted conversation and presence.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Landmark className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Shared Memories</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    A sunset in Santorini or a balloon ride in Cappadocia becomes a story you retell for years.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Wine className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Culinary Adventures</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Tasting new cuisines together is a sensory experience that deepens intimacy.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Compass className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Adventure Builds Trust</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Navigating new cities and experiences together strengthens your partnership.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Sparkles className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Milestone Moments</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Proposals, anniversaries, and honeymoons deserve the world's most beautiful backdrops.
                  </p>
                </div>
              </div>
            </section>

            {/* Best Date Destinations Around the World — Destination Grid */}
            <section id="destinations" aria-labelledby="destinations-heading">
              <SectionHeader
                id="destinations-heading"
                kicker="Date Destinations"
                title="Best Date Destinations Around the World"
                intro="These thirteen destinations are the backbone of international romantic dating. Each card captures the destination's signature date style, the best season to visit, and a realistic budget for a full date day."
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {destinations.map((dest) => (
                  <Link
                    key={dest.slug}
                    href={`/date-ideas/${dest.slug}`}
                    className="group rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-pink-700">
                        {dest.name}
                      </h3>
                      <Stars rating={dest.rating} />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{dest.oneLiner}</p>
                    <dl className="mt-3 space-y-1.5 text-xs text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <Heart className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                        <dt className="sr-only">Perfect for</dt>
                        <dd className="font-medium text-gray-700">Perfect for: {dest.perfectFor}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                        <dt className="sr-only">Budget</dt>
                        <dd className="font-medium text-gray-700">Budget: {dest.budget}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                        <dt className="sr-only">Best season</dt>
                        <dd className="font-medium text-gray-700">Best season: {dest.bestSeason}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                        <dt className="sr-only">Duration</dt>
                        <dd className="font-medium text-gray-700">Duration: {dest.duration}</dd>
                      </div>
                    </dl>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-pink-600">
                      Explore
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Browse by Continent */}
            <section id="continents" aria-labelledby="continents-heading">
              <SectionHeader
                id="continents-heading"
                kicker="Browse by Continent"
                title="Find Date Ideas by Continent"
                intro="Each continent has its own romantic personality. Pick the region that matches your mood, then dive into its destinations."
              />
              <div className="space-y-6">
                {continents.map((continent) => (
                  <div key={continent.name} className="rounded-2xl border border-pink-100 bg-pink-50/30 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-xl font-bold text-gray-900">{continent.name}</h3>
                      <ul className="flex flex-wrap gap-2">
                        {continent.highlights.map((h) => (
                          <li
                            key={h}
                            className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white px-3 py-1 text-xs font-medium text-gray-700"
                          >
                            <CheckCircle className="h-3 w-3 text-pink-500" aria-hidden="true" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-2.5">
                      {continent.destinations.map((dest) => (
                        <li key={dest.slug}>
                          <Link
                            href={`/date-ideas/${dest.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-pink-300 hover:text-pink-700"
                          >
                            <MapPin className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                            {dest.name} dates
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Perfect Destination by Occasion */}
            <section id="occasions" aria-labelledby="occasions-heading">
              <SectionHeader
                id="occasions-heading"
                kicker="For Every Occasion"
                title="Perfect Destination by Occasion"
                intro="Whether it's a first date, an anniversary, or a honeymoon, these occasion-based picks point you to the right destination and the right experience."
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {occasions.map((occ) => (
                  <div
                    key={occ.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                        <OccasionIcon icon={occ.icon} />
                      </span>
                      <h3 className="text-base font-semibold text-gray-900">{occ.label}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">{occ.detail}</p>
                    <Link
                      href={occ.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                    >
                      {occ.anchor}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Best Date Ideas by Relationship Stage */}
            <section id="relationship-stage" aria-labelledby="relationship-stage-heading">
              <SectionHeader
                id="relationship-stage-heading"
                kicker="For Every Relationship"
                title="Best Date Ideas by Relationship Stage"
                intro="The right destination depends on where you are in your relationship. From first dates to honeymoons, these picks match each stage to the perfect international backdrop."
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    label: "First Date",
                    detail: "Low-pressure cities with easy conversation spots — Prague's cafés and Vienna's gardens are perfect for getting to know someone new.",
                    href: "/date-ideas/prague",
                    anchor: "first date destinations in Prague",
                  },
                  {
                    label: "New Relationship",
                    detail: "Adventure builds early bonds — Bali's waterfalls and Tokyo's neon nights create shared stories that fast-track connection.",
                    href: "/date-ideas/bali",
                    anchor: "new relationship dates in Bali",
                  },
                  {
                    label: "Long Distance",
                    detail: "Make every meeting count — Paris and Venice offer romantic backdrops that justify the miles and make reunions unforgettable.",
                    href: "/date-ideas/paris",
                    anchor: "long distance reunion dates in Paris",
                  },
                  {
                    label: "Married Couples",
                    detail: "Rediscover each other in the Swiss Alps or Kyoto's quiet temples — destinations designed for deep conversation and reconnection.",
                    href: "/date-ideas/swiss-alps",
                    anchor: "married couple dates in the Swiss Alps",
                  },
                  {
                    label: "Honeymoon",
                    detail: "The Maldives and Santorini deliver the world's most romantic settings — overwater villas and caldera sunsets made for newlyweds.",
                    href: "/date-ideas/maldives",
                    anchor: "honeymoon dates in the Maldives",
                  },
                  {
                    label: "Anniversary",
                    detail: "Celebrate milestones in style — Rome's history or Cappadocia's balloons turn an anniversary into a story you'll retell forever.",
                    href: "/date-ideas/cappadocia",
                    anchor: "anniversary dates in Cappadocia",
                  },
                ].map((stage) => (
                  <div
                    key={stage.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <Users className="h-6 w-6 text-pink-500" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold text-gray-900">{stage.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{stage.detail}</p>
                    <Link
                      href={stage.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                    >
                      {stage.anchor}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Date Ideas by Budget */}
            <section id="budget-date-ideas" aria-labelledby="budget-date-ideas-heading">
              <SectionHeader
                id="budget-date-ideas-heading"
                kicker="On a Budget"
                title={budgetIdeas.title}
                intro={budgetIdeas.intro}
              />
              <div className="space-y-4">
                {budgetIdeas.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                      <DollarSign className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">{item.label}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.detail}</p>
                      <Link
                        href={item.href}
                        className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                      >
                        {item.anchor}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Luxury Date Ideas */}
            <section id="luxury-date-ideas" aria-labelledby="luxury-date-ideas-heading">
              <SectionHeader
                id="luxury-date-ideas-heading"
                kicker="Splurge-Worthy"
                title={luxuryIdeas.title}
                intro={luxuryIdeas.intro}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {luxuryIdeas.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 border-t-4 border-t-pink-500 bg-white p-5 transition hover:border-pink-300"
                  >
                    <h3 className="text-base font-semibold text-gray-900">{item.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.detail}</p>
                    <Link
                      href={item.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                    >
                      {item.anchor}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Beach Date Ideas */}
            <section id="beach-date-ideas" aria-labelledby="beach-date-ideas-heading">
              <SectionHeader
                id="beach-date-ideas-heading"
                kicker="Coastal Romance"
                title={beachDates.title}
                intro={beachDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {beachDates.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <Waves className="h-6 w-6 text-pink-500" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold text-gray-900">{item.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.detail}</p>
                    <Link
                      href={item.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                    >
                      {item.anchor}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* City Date Ideas */}
            <section id="city-date-ideas" aria-labelledby="city-date-ideas-heading">
              <SectionHeader
                id="city-date-ideas-heading"
                kicker="Urban Romance"
                title={cityDates.title}
                intro={cityDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cityDates.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <Landmark className="h-6 w-6 text-pink-500" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold text-gray-900">{item.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.detail}</p>
                    <Link
                      href={item.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                    >
                      {item.anchor}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Nature Date Ideas */}
            <section id="nature-date-ideas" aria-labelledby="nature-date-ideas-heading">
              <SectionHeader
                id="nature-date-ideas-heading"
                kicker="Natural Beauty"
                title={natureDates.title}
                intro={natureDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {natureDates.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <Mountain className="h-6 w-6 text-pink-500" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold text-gray-900">{item.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.detail}</p>
                    <Link
                      href={item.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                    >
                      {item.anchor}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Food & Wine Dates */}
            <section id="food-wine-dates" aria-labelledby="food-wine-dates-heading">
              <SectionHeader
                id="food-wine-dates-heading"
                kicker="Taste the Love"
                title={foodWineDates.title}
                intro={foodWineDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {foodWineDates.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <Utensils className="h-6 w-6 text-pink-500" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold text-gray-900">{item.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.detail}</p>
                    <Link
                      href={item.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                    >
                      {item.anchor}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Adventure Dates */}
            <section id="adventure-date-ideas" aria-labelledby="adventure-date-ideas-heading">
              <SectionHeader
                id="adventure-date-ideas-heading"
                kicker="Adrenaline for Two"
                title={adventureDates.title}
                intro={adventureDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {adventureDates.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-3 py-1 text-xs font-semibold text-white">
                      <Compass className="h-3 w-3" aria-hidden="true" />
                      Adventure
                    </span>
                    <h3 className="mt-3 text-base font-semibold text-gray-900">{item.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.detail}</p>
                    <Link
                      href={item.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                    >
                      {item.anchor}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Seasonal Travel Guide */}
            <section id="seasonal-travel-guide" aria-labelledby="seasonal-travel-guide-heading">
              <SectionHeader
                id="seasonal-travel-guide-heading"
                kicker="When to Go"
                title={seasonalGuide.title}
                intro={seasonalGuide.intro}
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {seasonalGuide.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <Sun className="h-6 w-6 text-pink-500" aria-hidden="true" />
                    <h3 className="mt-3 text-base font-semibold text-gray-900">{item.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.detail}</p>
                    <Link
                      href={item.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-pink-600 hover:text-pink-700"
                    >
                      {item.anchor}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Travel Planning Tips */}
            <section id="travel-planning-tips" aria-labelledby="travel-planning-tips-heading">
              <SectionHeader
                id="travel-planning-tips-heading"
                kicker="Plan With Confidence"
                title="Travel Planning Tips for Couples"
                intro="A little planning turns a good trip into a flawless one. These seven tips cover the practical side of international romantic travel — from booking windows to packing."
              />
              <ol className="space-y-4">
                {[
                  {
                    title: "Book 2–4 months ahead for peak season",
                    detail:
                      "Santorini, the Maldives, and the Swiss Alps book out fast in peak season. Lock hotels early and choose refundable rates when possible.",
                    cost: "$1,500 – $5,000",
                    duration: "5–10 days",
                    month: "Check destination",
                    link: { href: "/date-ideas/santorini", anchor: "planning a trip to Santorini" },
                  },
                  {
                    title: "Match the season to the destination",
                    detail:
                      "Check the best-season notes on each destination card before booking. Spring suits Europe, winter suits the Maldives and Dubai, and summer suits the Alps.",
                    cost: "Varies by destination",
                    duration: "3–14 days",
                    month: "Check destination card",
                    link: null,
                  },
                  {
                    title: "Choose couple-friendly stays",
                    detail:
                      "Most resorts in Bali, the Maldives, and Santorini are designed for couples. Read recent reviews mentioning couples before booking.",
                    cost: "$100 – $800/night",
                    duration: "3–10 nights",
                    month: "Year-round",
                    link: { href: "/date-ideas/bali", anchor: "couple stays in Bali" },
                  },
                  {
                    title: "Take the scenic route at least once",
                    detail:
                      "Glacier trains in Switzerland, gondola rides in Venice, and balloon rides in Cappadocia are dates in themselves. Slow travel gives you window seats and unhurried conversation.",
                    cost: "$50 – $500",
                    duration: "2–8 hours",
                    month: "Check destination",
                    link: { href: "/date-ideas/swiss-alps", anchor: "scenic trains in the Swiss Alps" },
                  },
                  {
                    title: "Plan around golden hour",
                    detail:
                      "Sunset is prime time for romantic travel photography. In Santorini, Paris, and the Maldives, plan your location by 5pm and let the light do the rest.",
                    cost: "Free",
                    duration: "1–2 hours",
                    month: "Year-round",
                    link: null,
                  },
                  {
                    title: "Pack for the evening, not the day",
                    detail:
                      "Evenings get cool even in warm destinations. Carry a light layer, comfy walking shoes for city trails, and a power bank for long photo sessions.",
                    cost: "Free",
                    duration: "—",
                    month: "Year-round",
                    link: null,
                  },
                  {
                    title: "Keep one unplanned slot",
                    detail:
                      "The best dates abroad are often unplanned — a hidden café, an unexpected viewpoint, a local festival on the street. Leave room in your itinerary for serendipity.",
                    cost: "Free",
                    duration: "—",
                    month: "Year-round",
                    link: null,
                  },
                ].map((tip, index) => (
                  <li
                    key={tip.title}
                    className="flex gap-4 rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pink-600 text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-gray-900">{tip.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        {tip.detail}{" "}
                        {tip.link && (
                          <Link href={tip.link.href} className="text-pink-600 font-medium hover:text-pink-700">
                            {tip.link.anchor}
                          </Link>
                        )}
                      </p>
                      <dl className="mt-3 grid grid-cols-1 gap-2 text-xs text-gray-500 sm:grid-cols-3">
                        <div className="flex items-center gap-1.5">
                          <DollarSign className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                          <dt className="sr-only">Estimated cost</dt>
                          <dd className="font-medium text-gray-700">Cost: {tip.cost}</dd>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                          <dt className="sr-only">Ideal duration</dt>
                          <dd className="font-medium text-gray-700">Duration: {tip.duration}</dd>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                          <dt className="sr-only">Best month</dt>
                          <dd className="font-medium text-gray-700">Best: {tip.month}</dd>
                        </div>
                      </dl>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* FAQs */}
            <section id="faq" aria-labelledby="faq-heading">
              <SectionHeader
                id="faq-heading"
                kicker="Common Questions"
                title="Frequently Asked Questions About Date Ideas Around the World"
                intro="Straight answers to the questions couples ask most when planning romantic international dates — covering seasons, budgets, and the best places for every occasion."
              />
              <div className="space-y-4">
                {faqItems.map((faq) => (
                  <div key={faq.question} className="rounded-2xl border border-pink-100 bg-white p-6 transition hover:border-pink-300">
                    <h3 className="text-base font-semibold text-gray-900">{faq.question}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Guides */}
            <section id="related-guides" aria-labelledby="related-guides-heading">
              <SectionHeader
                id="related-guides-heading"
                kicker="Keep Exploring"
                title="Related LoveVerse Guides"
                intro="If you're planning a proposal, writing a love letter, or hunting for the perfect gift, these guides will take you further."
              />
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {relatedGuides.map((guide) => (
                  <li key={guide.href}>
                    <Link
                      href={guide.href}
                      className="flex items-center justify-between gap-2 rounded-2xl border border-pink-100 bg-white px-4 py-3.5 text-sm font-medium text-gray-700 transition hover:border-pink-300 hover:bg-pink-50"
                    >
                      {guide.name}
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-pink-400" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* CTA */}
            <section aria-labelledby="cta-heading" className="rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 px-6 py-10 sm:p-12 text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                <CheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Your Next Date Starts Here
              </span>
              <h2 id="cta-heading" className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Ready to Plan the Perfect Date Around the World?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/85">
                Pick a destination, choose your season, and let our detailed date guides handle the rest —
                venues, budgets, and the little details that make a big impression.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href="#destinations"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-pink-700 transition hover:bg-pink-50"
                >
                  Find Your Perfect Destination
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
