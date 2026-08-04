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
  IndianRupee,
  CheckCircle,
  Star,
  Clock,
  Mountain,
  Waves,
  CloudRain,
  PartyPopper,
  Gem,
  Tent,
  Sun,
  Users,
  Gift,
  Cake,
  BadgeCheck,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const CANONICAL_URL = "https://www.myloveverse.com/date-ideas/india";
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004415/resized_pexels-visuals-media-2153719228-33230283_pjg8rp.webp";
const PUBLISHED_DATE = "2026-08-02";
const MODIFIED_DATE = "2026-08-02";
const REVIEWED_DATE = "2026-08-02";
const READING_TIME = 28;

const SEO_TITLE = "150 Romantic Date Ideas in India — The 2026 Couples Guide";
const SEO_DESCRIPTION =
  "Discover 150 romantic date ideas in India for couples — beaches, hill stations, palace dinners, and budget dates that create lasting memories in 2026.";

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
    locale: "en_IN",
    type: "article",
    publishedTime: PUBLISHED_DATE,
    modifiedTime: MODIFIED_DATE,
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Romantic date ideas in India — beaches, hills, palaces and food dates for couples",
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

interface City {
  name: string;
  slug: string;
  oneLiner: string;
  bestSeason: string;
  budget: string;
  perfectFor: string;
  rating: number;
}

interface Region {
  name: string;
  highlights: string[];
  cities: City[];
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
  icon: "first" | "anniversary" | "birthday" | "proposal" | "valentine" | "weekend";
}

// ── City Data (16 linked destinations) ──────────────────────────────────────

const cities: City[] = [
  {
    name: "Mumbai",
    slug: "mumbai",
    oneLiner: "Marine Drive sunsets, street-food walks, and late-night sea-facing cafés.",
    bestSeason: "November to February",
    budget: "₹1,500 – ₹5,000",
    perfectFor: "Ocean views & city energy",
    rating: 4.5,
  },
  {
    name: "Delhi",
    slug: "delhi",
    oneLiner: "Mughal-era gardens, heritage dinners, and old-city food trails.",
    bestSeason: "October to March",
    budget: "₹1,000 – ₹4,000",
    perfectFor: "Heritage & food trails",
    rating: 4.5,
  },
  {
    name: "Bangalore",
    slug: "bangalore",
    oneLiner: "Café hopping, lake walks, and brewery nights in a mild, green climate.",
    bestSeason: "September to February",
    budget: "₹1,200 – ₹4,000",
    perfectFor: "Cafés & first dates",
    rating: 4.5,
  },
  {
    name: "Hyderabad",
    slug: "hyderabad",
    oneLiner: "Biryani dates, charminar evenings, and Hussain Sagar sunset strolls.",
    bestSeason: "October to February",
    budget: "₹1,000 – ₹3,500",
    perfectFor: "Food & sunset walks",
    rating: 4.5,
  },
  {
    name: "Chennai",
    slug: "chennai",
    oneLiner: "Marina sunrise walks, heritage trails, and coastal seafood dinners.",
    bestSeason: "November to February",
    budget: "₹1,000 – ₹3,500",
    perfectFor: "Sunrise & coastal dates",
    rating: 4.5,
  },
  {
    name: "Pune",
    slug: "pune",
    oneLiner: "Koregaon Park cafés, Sinhagad treks, and monsoon breeze drives.",
    bestSeason: "June to February",
    budget: "₹1,000 – ₹3,500",
    perfectFor: "Cafés & treks",
    rating: 4.5,
  },
  {
    name: "Goa",
    slug: "goa",
    oneLiner: "Beach sunsets, shack dinners, water sports, and riverside slow dates.",
    bestSeason: "November to March",
    budget: "₹2,500 – ₹8,000",
    perfectFor: "Beaches & sunsets",
    rating: 5,
  },
  {
    name: "Kerala",
    slug: "kerala",
    oneLiner: "Houseboat cruises, backwater villages, and lush plantation stays.",
    bestSeason: "September to March",
    budget: "₹3,000 – ₹10,000",
    perfectFor: "Backwaters & privacy",
    rating: 5,
  },
  {
    name: "Kolkata",
    slug: "kolkata",
    oneLiner: "Colonial architecture, tram rides, and late-night adda over phuchka.",
    bestSeason: "October to February",
    budget: "₹800 – ₹3,000",
    perfectFor: "Street food & culture",
    rating: 4.5,
  },
  {
    name: "Jaipur",
    slug: "jaipur",
    oneLiner: "Palace courtyards, rooftop dinners, and heritage haveli stays.",
    bestSeason: "October to March",
    budget: "₹2,000 – ₹6,000",
    perfectFor: "Heritage & luxury",
    rating: 4.5,
  },
  {
    name: "Udaipur",
    slug: "udaipur",
    oneLiner: "Lake Pichola sunsets, palace dining, and boat rides after dark.",
    bestSeason: "September to March",
    budget: "₹3,000 – ₹9,000",
    perfectFor: "Lake & palace romance",
    rating: 5,
  },
  {
    name: "Manali",
    slug: "manali",
    oneLiner: "Snowy walks, riverside bonfires, and cosy cabin evenings.",
    bestSeason: "December to February (snow), March–June",
    budget: "₹2,500 – ₹7,000",
    perfectFor: "Snow & adventure",
    rating: 4.5,
  },
  {
    name: "Shimla",
    slug: "shimla",
    oneLiner: "Mall Road strolls, colonial cafés, and pine-forest viewpoints.",
    bestSeason: "March to June, December–February",
    budget: "₹2,000 – ₹6,000",
    perfectFor: "Colonial charm & views",
    rating: 4.5,
  },
  {
    name: "Ooty",
    slug: "ooty",
    oneLiner: "Toy train rides, tea-garden walks, and misty lake mornings.",
    bestSeason: "April to June, September–November",
    budget: "₹2,000 – ₹6,000",
    perfectFor: "Tea gardens & mist",
    rating: 4.5,
  },
  {
    name: "Pondicherry",
    slug: "pondicherry",
    oneLiner: "French Quarter cafés, seafront promenades, and pastel-photo walks.",
    bestSeason: "October to March",
    budget: "₹1,800 – ₹5,000",
    perfectFor: "French Quarter & beaches",
    rating: 4.5,
  },
  {
    name: "Visakhapatnam",
    slug: "visakhapatnam",
    oneLiner: "Quiet beaches, lighthouse views, and Araku Valley day trips.",
    bestSeason: "November to February",
    budget: "₹1,500 – ₹4,500",
    perfectFor: "Quiet beaches & hills",
    rating: 4.5,
  },
];

const regions: Region[] = [
  {
    name: "North India",
    highlights: ["Grand heritage", "Mountain romance", "Winter festivals"],
    cities: cities.filter((c) => ["Delhi", "Jaipur", "Udaipur", "Manali", "Shimla"].includes(c.name)),
  },
  {
    name: "South India",
    highlights: ["Green landscapes", "Coastal light", "Café culture"],
    cities: cities.filter((c) =>
      ["Bangalore", "Hyderabad", "Chennai", "Ooty", "Kerala", "Pondicherry", "Visakhapatnam"].includes(c.name)
    ),
  },
  {
    name: "East India",
    highlights: ["Poetic charm", "Midnight food", "Affordable stays"],
    cities: cities.filter((c) => c.name === "Kolkata"),
  },
  {
    name: "West India",
    highlights: ["Ocean energy", "Café cosiness", "Beach weekends"],
    cities: cities.filter((c) => ["Mumbai", "Pune", "Goa"].includes(c.name)),
  },
];

// ── Theme Sections with Natural Interlinking ────────────────────────────────

const budgetIdeas: ThemeSection = {
  id: "budget-date-ideas",
  title: "Budget Date Ideas in India",
  intro:
    "You don't need a five-star backdrop to make a date unforgettable. Some of the most romantic moments in India — a Marina sunrise, a shared plate of street food, a long walk with no destination — cost almost nothing.",
  items: [
    {
      label: "Under ₹500 — Zero-Cost Romance",
      detail:
        "Sunrise walks at Marina Beach in Chennai, evening aarti at ghats, public-garden picnics, and hand-holding walks through old-city lanes.",
      href: "/date-ideas/chennai",
      anchor: "sunrise dates in Chennai",
    },
    {
      label: "₹500 – ₹1,500 — Street-Food Dates",
      detail:
        "A guided phuchka trail in Kolkata, chaat hopping in Delhi, or a dosa crawl in Bangalore. Food dates are a beloved Indian love language.",
      href: "/date-ideas/delhi",
      anchor: "budget-friendly dates in Delhi",
    },
    {
      label: "₹1,500 – ₹3,000 — City Evenings",
      detail:
        "Café dates, rooftop chai, bookshops, and gallery walks in Pune. Evenings here feel curated without feeling expensive.",
      href: "/date-ideas/pune",
      anchor: "date nights in Pune",
    },
  ],
};

const luxuryIdeas: ThemeSection = {
  id: "luxury-date-ideas",
  title: "Luxury Date Ideas in India",
  intro:
    "When the occasion calls for something extraordinary, India delivers some of the world's most romantic luxury experiences — palace rooms, private lake dinners, and cliff-side resorts.",
  items: [
    {
      label: "Palace Dining in Udaipur",
      detail:
        "A candlelit dinner beside Lake Pichola, with the City Palace glowing across the water, is the most celebrated romantic evening in India.",
      href: "/date-ideas/udaipur",
      anchor: "luxury dates in Udaipur",
    },
    {
      label: "Royal Heritage Stays",
      detail:
        "Spend a night inside a converted palace in Jaipur — courtyards, butlers, and slow breakfasts under arches.",
      href: "/date-ideas/jaipur",
      anchor: "palace dates in Jaipur",
    },
    {
      label: "Private Beach Resorts",
      detail:
        "South Goa's luxury resorts offer private beach access, infinity pools above the ocean, and spa evenings designed for two.",
      href: "/date-ideas/goa",
      anchor: "private beach dates in Goa",
    },
    {
      label: "Houseboat Overnights",
      detail:
        "A private Kerala houseboat with your own crew, chef, and a stretch of backwater to yourselves is the ultimate slow-luxury date in India.",
      href: "/date-ideas/kerala",
      anchor: "luxury houseboat dates in Kerala",
    },
  ],
};

const weekendEscapes: ThemeSection = {
  id: "weekend-escapes",
  title: "Weekend Date Escapes in India",
  intro:
    "A weekend date is about leaving routine behind — long drives, a new skyline, and two full days of each other. India is full of getaways that sit just a few hours from its biggest cities.",
  items: [
    {
      label: "From Bangalore",
      detail:
        "Coorg, Mysuru, and Chikmagalur are all within reach — coffee plantations, waterfalls, and homestays that feel a world away from the office.",
      href: "/date-ideas/bangalore",
      anchor: "weekend getaways from Bangalore",
    },
    {
      label: "From Mumbai",
      detail:
        "Lonavala and Alibaug are the classic couple escapes — misty hills or beach cottages, both under three hours away.",
      href: "/date-ideas/mumbai",
      anchor: "weekend dates from Mumbai",
    },
    {
      label: "From Delhi",
      detail:
        "Pushkar, Neemrana, and Rishikesh each offer a different flavour of the same promise: a short drive and a completely different mood.",
      href: "/date-ideas/delhi",
      anchor: "quick weekend dates from Delhi",
    },
    {
      label: "Goa for Long Weekends",
      detail:
        "With a long weekend, Goa becomes the default romantic choice — beach mornings, sunset cruises, and riverside villages with almost no crowds.",
      href: "/date-ideas/goa",
      anchor: "long weekend dates in Goa",
    },
  ],
};

const beachDates: ThemeSection = {
  id: "beach-dates",
  title: "Beach Date Ideas in India",
  intro:
    "Beach dates have a built-in romance: the horizon, the wind, and the sound of waves do most of the work. India's coastline spans thousands of kilometres.",
  items: [
    {
      label: "Goa's Sunset Shacks",
      detail:
        "Grab a table at a beach shack as the sun drops, order fresh catch and kokum coolers, and stay until the stars come out.",
      href: "/date-ideas/goa",
      anchor: "beach sunsets in Goa",
    },
    {
      label: "Pondicherry's Promenade",
      detail:
        "The seafront promenade, French Quarter cafés, and quiet Rock Beach steps make Pondicherry India's most photogenic coastal date town.",
      href: "/date-ideas/pondicherry",
      anchor: "beach dates in Pondicherry",
    },
    {
      label: "Visakhapatnam's Quiet Shores",
      detail:
        "Lighthouse walks, nearly-empty beaches, and the drive up to Araku Valley give Vizag a relaxed, unhurried coastal rhythm.",
      href: "/date-ideas/visakhapatnam",
      anchor: "beach dates in Visakhapatnam",
    },
    {
      label: "Chennai's Marina Mornings",
      detail:
        "Early-morning Marina walks before the city wakes are a beloved Chennai ritual — chai from a roadside stall, sea spray, and conversation that lasts for hours.",
      href: "/date-ideas/chennai",
      anchor: "coastal dates in Chennai",
    },
  ],
};

const hillStationDates: ThemeSection = {
  id: "hill-station-dates",
  title: "Hill Station Date Ideas in India",
  intro:
    "Nothing cools a relationship like fresh mountain air. Hill stations compress all the best date ingredients — long walks, cosy cafés, bonfires, and views — into a single weekend.",
  items: [
    {
      label: "Manali's Snow Dates",
      detail:
        "Snowball fights, riverside bonfires, and cabin evenings with the heater on and the mountains outside the window.",
      href: "/date-ideas/manali",
      anchor: "hill station dates in Manali",
    },
    {
      label: "Shimla's Colonial Evenings",
      detail:
        "Mall Road strolls, old-world coffee houses, and the quiet of the pine forests above the town make Shimla timelessly romantic.",
      href: "/date-ideas/shimla",
      anchor: "mountain dates in Shimla",
    },
    {
      label: "Ooty's Misty Mornings",
      detail:
        "Toy-train rides, tea-garden walks, and boating on misty Ooty Lake — a gentle, old-fashioned pace that couples still adore.",
      href: "/date-ideas/ooty",
      anchor: "tea-garden dates in Ooty",
    },
  ],
};

const foodDates: ThemeSection = {
  id: "food-dates",
  title: "Food Date Ideas in India",
  intro:
    "Food is India's most universal love language. A great meal — shared, debated, celebrated — turns strangers into couples and couples into lifelong partners.",
  items: [
    {
      label: "Hyderabad's Biryani Evenings",
      detail:
        "Start with Irani chai, move to a legendary biryani house, and end with a walk around Charminar under the lights.",
      href: "/date-ideas/hyderabad",
      anchor: "food tours in Hyderabad",
    },
    {
      label: "Kolkata's Midnight Adda",
      detail:
        "Phuchka, kathi rolls, and sweets at 11pm — Kolkata's food streets come alive after dark, and so do conversations.",
      href: "/date-ideas/kolkata",
      anchor: "street food dates in Kolkata",
    },
    {
      label: "Delhi's Old-City Trail",
      detail:
        "From Paranthe Wali Gali to Chandni Chowk's chaat corners, Delhi's old city is a walking feast best shared with someone you love.",
      href: "/date-ideas/delhi",
      anchor: "food dates in Delhi",
    },
    {
      label: "Goa's Seafood Shacks",
      detail:
        "Grilled prawns, fish curry rice, and feni sunsets — beach dining in Goa is casual, loud, and completely charming.",
      href: "/date-ideas/goa",
      anchor: "seafood dates in Goa",
    },
  ],
};

const adventureDates: ThemeSection = {
  id: "adventure-dates",
  title: "Adventure Date Ideas in India",
  intro:
    "Adrenaline is a shortcut to closeness. When couples face something thrilling together — a rapid, a ridge, a wave — they remember each other differently.",
  items: [
    {
      label: "River Rafting in Manali",
      detail:
        "The Beas river offers rafting runs for every comfort level, followed by riverside cafés where the stories get better with every retelling.",
      href: "/date-ideas/manali",
      anchor: "adventure dates in Manali",
    },
    {
      label: "Water Sports in Goa",
      detail:
        "Jet-skiing, parasailing, and banana-boat rides turn a beach day into a laughter-filled adrenaline date.",
      href: "/date-ideas/goa",
      anchor: "water sport dates in Goa",
    },
    {
      label: "Treks Around Pune",
      detail:
        "Sunrise treks at Sinhagad or Rajmachi pair a physical challenge with the best reward in dating — breakfast with a view.",
      href: "/date-ideas/pune",
      anchor: "trek dates around Pune",
    },
  ],
};

const rainySeasonDates: ThemeSection = {
  id: "rainy-season-dates",
  title: "Rainy Season Date Ideas in India",
  intro:
    "Monsoon is India's most underrated romantic season. The rain turns everything greener, cancels crowds, and gives couples the perfect excuse to stay close.",
  items: [
    {
      label: "Kerala in Monsoon",
      detail:
        "The backwaters and plantations are at their most vivid from June to September, and hotels drop their prices dramatically.",
      href: "/date-ideas/kerala",
      anchor: "monsoon dates in Kerala",
    },
    {
      label: "Mumbai's Rainy Cafés",
      detail:
        "Vada-pav in the rain, chai by a window, and Marine Drive turning moody and dramatic — Mumbai in monsoon is cinema you can live inside.",
      href: "/date-ideas/mumbai",
      anchor: "rainy-day dates in Mumbai",
    },
    {
      label: "Pune's Green Drives",
      detail:
        "Monsoon transforms the hills around Pune into waterfalls and cloud cover — a long drive with no destination is the whole date.",
      href: "/date-ideas/pune",
      anchor: "monsoon drives in Pune",
    },
  ],
};

const festivalDates: ThemeSection = {
  id: "festival-date-ideas",
  title: "Festival Date Ideas in India",
  intro:
    "Indian festivals add light, colour, and meaning to dating. Celebrating together — whether it's Diwali, Holi, Durga Puja, or a local mela — creates shared memories that no ordinary Saturday can match.",
  items: [
    {
      label: "Jaipur During Festivals",
      detail:
        "Teej and Diwali transform the pink city into a lantern-lit wonderland, with bazaars, folk performances, and rooftop views made for couples.",
      href: "/date-ideas/jaipur",
      anchor: "festival dates in Jaipur",
    },
    {
      label: "Kolkata at Durga Puja",
      detail:
        "Pandal-hopping in Kolkata is the city's great romantic tradition — five nights of art, food, and city-wide celebration.",
      href: "/date-ideas/kolkata",
      anchor: "pandal-hopping dates in Kolkata",
    },
    {
      label: "Udaipur's Lighted Evenings",
      detail:
        "During Gangaur and Diwali, Lake Pichola becomes a mirror of lights — the most photographed romantic scene in Rajasthan.",
      href: "/date-ideas/udaipur",
      anchor: "festive dates in Udaipur",
    },
  ],
};

// ── Occasions ───────────────────────────────────────────────────────────────

const occasions: Occasion[] = [
  {
    label: "First Date",
    detail: "Low-pressure cafés, garden walks, and easy conversation spots.",
    href: "/date-ideas/bangalore",
    anchor: "first date ideas in Bangalore",
    icon: "first",
  },
  {
    label: "Anniversary",
    detail: "Palace dinners, private houseboats, and once-in-a-lifetime settings.",
    href: "/date-ideas/udaipur",
    anchor: "anniversary date ideas in Udaipur",
    icon: "anniversary",
  },
  {
    label: "Birthday",
    detail: "Sunset cruises, rooftop surprises, and cake with a view.",
    href: "/date-ideas/goa",
    anchor: "birthday dates in Goa",
    icon: "birthday",
  },
  {
    label: "Proposal",
    detail: "Cinematic backdrops — lakes, beaches, and snow-capped peaks.",
    href: "/proposal-ideas/india",
    anchor: "proposal ideas in India",
    icon: "proposal",
  },
  {
    label: "Valentine's Day",
    detail: "Romantic dinners, flower markets, and candlelit evenings.",
    href: "/date-ideas/jaipur",
    anchor: "Valentine's dates in Jaipur",
    icon: "valentine",
  },
  {
    label: "Weekend Escape",
    detail: "Hill stations, beach towns, and heritage getaways for two.",
    href: "/date-ideas/manali",
    anchor: "weekend escapes in Manali",
    icon: "weekend",
  },
];

// ── FAQ Data ────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "Where are the best date places in India for couples?",
    answer:
      "The best date places in India span beaches, hills, palaces, and food streets. Goa offers beach sunsets and shack dinners, Udaipur delivers lake-side palace evenings, Manali pairs snow with cozy cabins, and Kerala's backwaters give couples complete privacy on a houseboat. For city energy, Mumbai's Marine Drive, Delhi's heritage gardens, and Bangalore's café lanes are excellent first-date venues. Each of these destinations has a dedicated guide with specific venues, budgets, and seasonal tips, so you can match the place to your mood and your relationship stage. Whether you are planning a first date, an anniversary surprise, or a spontaneous weekend away, India's romantic places are as varied as the couples who visit them.",
  },
  {
    question: "What is the best season for a romantic date in India?",
    answer:
      "October to March is the sweet spot for most of India — clear skies, pleasant evenings, and festival lights. For hill stations like Manali and Shimla, March to June offers green valleys and December to February offers snow. Goa and Kerala are best from November to February, when the beaches and backwaters are at their most inviting. Monsoon (June to September) is surprisingly romantic for Kerala backwaters, Mumbai café dates, and Pune hill drives, with lush greenery and far fewer crowds. The right season is half the romance, so check the best-season notes on each city card before you book. This is especially important for weekend trips for couples, where a single rainy day can change the whole plan.",
  },
  {
    question: "How much does a date cost in India?",
    answer:
      "A memorable date in India can cost anywhere from ₹500 to ₹10,000. Street-food and sunrise dates cost under ₹1,000. Café dates in Bangalore, Delhi, and Pune typically run ₹1,000–3,000. A premium evening with dinner and a nice venue costs ₹3,000–6,000, while luxury experiences — palace dining, private houseboats, beach resorts — start around ₹8,000 and go up. The beauty of dating in India is that you can scale the experience to your budget without losing the romance. A sunrise walk on Chennai's Marina costs nothing but feels priceless, while a palace dinner in Udaipur is a splurge you will remember for years. Budget hotels and homestays start near ₹1,500–2,500, making even a weekend getaway affordable for couples.",
  },
  {
    question: "Which Indian city is best for a first date?",
    answer:
      "Bangalore is the go-to first-date city — relaxed cafés, green parks, and a mild climate that keeps plans flexible. Mumbai and Pune also work beautifully with sea-facing and café settings. For a slower, more intentional first date, Pondicherry's French Quarter cafés and promenade are unmatched. Each of these cities has dedicated date guides with curated venues and budgets, so you can pick a spot that feels comfortable and low-pressure. The key to a great first date in India is choosing a place where conversation flows easily — a quiet café, a garden walk, or a riverside bench. Avoid anything too loud or too formal, and let the setting do the work of making you both feel at ease.",
  },
  {
    question: "Are there good budget-friendly date ideas in India?",
    answer:
      "Yes — some of India's best dates are nearly free. Sunrise walks on Chennai's Marina, street-food trails in Delhi and Kolkata, garden picnics in Bangalore, ghat-side evenings in Varanasi, and beach strolls in Visakhapatnam all cost under ₹1,000. Budget hotels and homestays start near ₹1,500–2,500, making even a weekend getaway affordable for couples. The most memorable dates are rarely the most expensive ones — they are the ones where you feel connected. A shared plate of street food, a long walk with no destination, or a sunset watched from a quiet bench can be more romantic than a five-star dinner. India's private date places, from hidden beaches to quiet temple courtyards, are often free to enjoy.",
  },
  {
    question: "What is the most romantic place in India for a couple?",
    answer:
      "Udaipur is widely considered the most romantic place in India — a lake city of palaces, boat rides, and rooftop dinners. Kashmir's Dal Lake, Kerala's backwaters, Goa's quieter beaches, and Manali's snow landscapes are close contenders. The right pick depends on whether you want heritage, water, mountains, or coastline — each is covered in our city date guides. For honeymoon destinations in India, Kerala and Udaipur lead the way with their private, luxurious settings. For a more adventurous couple, Manali and Shimla offer mountain romance with plenty of activities. Whatever your style, India's romantic places are designed to make couples feel special, from the moment they arrive to the moment they leave.",
  },
  {
    question: "Can couples travel together freely in India?",
    answer:
      "Yes. Couples travel freely across India, and most hotels, resorts, and homestays welcome unmarried couples. Goa, Kerala, Pondicherry, Bangalore, and the hill stations are especially couple-friendly. A few practical tips: carry both ID cards, book through reputed platforms, and read recent reviews that mention couples. Our travel planning section below covers what to pack, when to book, and how to avoid common mistakes. For couple travel in India, the key is to choose destinations that match your comfort level and to book accommodation that explicitly welcomes couples. With a little planning, you can enjoy romantic places in India with complete peace of mind, whether you are exploring a bustling city or a quiet hill station.",
  },
  {
    question: "Which Indian destinations are best for a weekend couple trip?",
    answer:
      "The best weekend trips depend on your city. From Bangalore, Coorg, Mysuru, and Chikmagalur are ideal. From Mumbai, Lonavala and Alibaug are classic escapes. From Delhi, Pushkar, Neemrana, and Rishikesh are within easy reach. Long weekends are perfect for Goa, Udaipur, or Kerala — destinations that reward an extra day with slower, deeper experiences. For weekend trips for couples, the golden rule is to keep travel time under four hours so you can maximise your time together. A Friday-evening departure and Sunday return unlock mountains, beaches, and heritage towns without burning annual leave. India's weekend date escapes are designed for exactly this — quick, romantic, and refreshingly different from your daily routine.",
  },
];

// ── Related Guides ──────────────────────────────────────────────────────────

const relatedGuides = [
  { name: "All Date Ideas", href: "/date-ideas" },
  { name: "Proposal Ideas in India", href: "/proposal-ideas/india" },
  { name: "Proposal Ideas", href: "/proposal-ideas" },
  { name: "Love Letters", href: "/love-letters" },
  { name: "Love Quotes", href: "/quotes" },
  { name: "Anniversary Gifts", href: "/gifts/anniversary-gifts" },
  { name: "Romantic Gifts", href: "/gifts" },
  { name: "Relationship Advice", href: "/relationship-advice" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems = [
  { href: "#quick-overview", label: "Quick Overview" },
  { href: "#why-india", label: "Why India Is Perfect for Couples" },
  { href: "#destinations", label: "Best Indian Date Destinations" },
  { href: "#regions", label: "Browse by Region" },
  { href: "#occasions", label: "Date Ideas by Occasion" },
  { href: "#budget-date-ideas", label: "Budget Date Ideas" },
  { href: "#luxury-date-ideas", label: "Luxury Date Ideas" },
  { href: "#weekend-escapes", label: "Weekend Escapes" },
  { href: "#beach-dates", label: "Beach Dates" },
  { href: "#hill-station-dates", label: "Hill Station Dates" },
  { href: "#food-dates", label: "Food Dates" },
  { href: "#adventure-dates", label: "Adventure Dates" },
  { href: "#rainy-season-dates", label: "Rainy Season Dates" },
  { href: "#festival-date-ideas", label: "Festival Date Ideas" },
  { href: "#travel-planning-tips", label: "Travel Planning Tips" },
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
      caption: "Romantic date ideas in India for couples",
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
      inLanguage: "en-IN",
      about: { "@type": "Thing", name: "Date Ideas in India" },
      audience: { "@type": "Audience", audienceType: "Couples planning romantic dates in India" },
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
        { "@type": "ListItem", position: 3, name: "Date Ideas in India", item: CANONICAL_URL },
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
      wordCount: 4500,
      timeRequired: `PT${READING_TIME}M`,
      about: { "@type": "Thing", name: "Romantic Date Ideas in India" },
      mentions: cities.map((city) => ({ "@type": "City", name: city.name })),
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
      name: "Best Date Destinations in India",
      itemListElement: cities.map((city, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${city.name} Date Ideas`,
        url: `https://www.myloveverse.com/date-ideas/${city.slug}`,
      })),
    },
    {
      "@type": "CollectionPage",
      "@id": `${CANONICAL_URL}#collection`,
      url: CANONICAL_URL,
      name: "Date Ideas in India",
      description: SEO_DESCRIPTION,
      hasPart: cities.map((city) => ({
        "@type": "WebPage",
        name: `${city.name} Date Ideas`,
        url: `https://www.myloveverse.com/date-ideas/${city.slug}`,
      })),
    },
    {
      "@type": "TouristDestination",
      name: "Romantic Date Destinations in India",
      description: "The best Indian cities and regions for couples seeking romantic date experiences.",
      touristType: { "@type": "Audience", audienceType: "Couples" },
      includesAttraction: cities.map((city) => ({
        "@type": "City",
        name: city.name,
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
    case "weekend":
      return <Tent className={cls} aria-hidden="true" />;
  }
}

// ── Page ────────────────────────────────────────────────────────────────────

export default function DateIdeasIndiaPage() {
  return (
    <>
      <Script
        id="date-ideas-india-schema"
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
              India
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-pink-600">
              <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              LoveVerse India
            </p>
            <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.1]">
              150 Romantic Date Ideas in India{" "}
              <span className="text-pink-600">for Every Couple & Every Budget</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-600">
              From sunrise walks on Chennai{"'"}s Marina to candlelit dinners on Lake Pichola,
              this is the most complete guide to romantic places in India — beaches, hill stations,
              palaces, and hidden gems — built for 2026 and beyond.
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
                <IndianRupee className="h-6 w-6 shrink-0 text-pink-500" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Budget Dates</p>
                  <p className="text-xs text-gray-500">From ₹500</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-pink-50/50 p-4">
                <Gem className="h-6 w-6 shrink-0 text-pink-500" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Luxury Dates</p>
                  <p className="text-xs text-gray-500">Palaces & houseboats</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-pink-50/50 p-4">
                <Tent className="h-6 w-6 shrink-0 text-pink-500" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Weekend Escapes</p>
                  <p className="text-xs text-gray-500">2–3 day getaways</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#destinations"
                className="inline-flex items-center gap-2 rounded-full bg-pink-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-700"
              >
                Explore Cities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#occasions"
                className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-6 py-3 text-sm font-semibold text-pink-600 transition hover:border-pink-300 hover:bg-pink-50"
              >
                Find Your Perfect City
                <Calendar className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Hero Image — the only image on the page, LCP optimized */}
          <div className="relative mt-8 w-full overflow-hidden rounded-2xl h-[240px] sm:h-[320px] lg:h-[360px]">
            <SmartImage
              src={HERO_IMAGE}
              alt="Couple enjoying a romantic sunset over the water in India"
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
                title="Dating Across India: What Couples Should Know in 2026"
                intro="India is one of the most romantic countries on earth — not despite its scale, but because of it. Sixteen cities, four distinct regions, and a climate that ranges from snow to monsoon to desert sunset means there is a perfect date for every couple, every budget, and every season."
              />
              <div className="text-gray-600 leading-relaxed">
                <p>
                  The secret to a great date in India is matching the place to your mood. Want
                  energy and ocean views? Try <Link href="/date-ideas/mumbai" className="text-pink-600 font-medium hover:text-pink-700">romantic dates in Mumbai</Link> along Marine Drive or in Bandra{"'"}s cafés. Chasing sunsets and
                  slow evenings? Plan{" "}
                  <Link href="/date-ideas/goa" className="text-pink-600 font-medium hover:text-pink-700">
                    weekend dates in Goa
                  </Link>{" "}
                  around beach shacks and river cruises. Prefer cold air and quiet?{" "}
                  <Link href="/date-ideas/manali" className="text-pink-600 font-medium hover:text-pink-700">
                    hill station dates in Manali
                  </Link>{" "}
                  are made for bonfires and long walks. And for pure, cinematic romance, nothing in
                  India rivals{" "}
                  <Link href="/date-ideas/udaipur" className="text-pink-600 font-medium hover:text-pink-700">
                    lake dates in Udaipur
                  </Link>
                  .
                </p>
                <p className="mt-3">
                  In this guide you{"'"}ll find the best Indian date destinations, breakdowns by
                  region, budget tiers from ₹500 to luxury, and themed date ideas — beach, hill
                  station, food, adventure, monsoon, and festival. Each section links to a detailed
                  city guide so you can dig deeper without losing the big picture.
                </p>
              </div>

              {/* Apple-style stat strip */}
              <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center">
                  <MapPin className="mx-auto h-6 w-6 text-pink-500" aria-hidden="true" />
                  <dd className="mt-2 text-2xl font-bold text-gray-900">16</dd>
                  <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Cities</dt>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center">
                  <IndianRupee className="mx-auto h-6 w-6 text-pink-500" aria-hidden="true" />
                  <dd className="mt-2 text-2xl font-bold text-gray-900">₹500</dd>
                  <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Budget From</dt>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center">
                  <Sun className="mx-auto h-6 w-6 text-pink-500" aria-hidden="true" />
                  <dd className="mt-2 text-2xl font-bold text-gray-900">Oct–Mar</dd>
                  <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Best Season</dt>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-4 text-center">
                  <Sparkles className="mx-auto h-6 w-6 text-pink-500" aria-hidden="true" />
                  <dd className="mt-2 text-2xl font-bold text-gray-900">8</dd>
                  <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Themes</dt>
                </div>
              </dl>
            </section>

            {/* Why India */}
            <section id="why-india" aria-labelledby="why-india-heading">
              <SectionHeader
                id="why-india-heading"
                kicker="The Case for India"
                title="Why India Is Perfect for Couples"
                intro="India offers something most romantic destinations can't: variety within reach. In a single country you can watch a Himalayan sunrise on Saturday and a beach sunset on Sunday."
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <MapPin className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Spectacular Settings</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Palaces, houseboats, tea estates, and silent beaches built for two.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <IndianRupee className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Unbeatable Value</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Palace dinners and private boats cost a fraction of Europe or the Maldives.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Calendar className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Year-Round Romance</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Winter for the north, summer in the hills, monsoon for the coasts.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Utensils className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Food as a Love Language</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Regional cuisines give couples an endless sequence of shared meals.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Compass className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Weekend-Ready Scale</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Most romantic getaways sit within a few hours of a metro.
                  </p>
                </div>
                <div className="rounded-2xl border border-pink-100 bg-white p-5">
                  <Sparkles className="h-6 w-6 text-pink-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-gray-900">Memories with Meaning</h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Festivals and local warmth turn dates into stories you retell for years.
                  </p>
                </div>
              </div>
            </section>

            {/* Best Indian Date Destinations — City Grid */}
            <section id="destinations" aria-labelledby="destinations-heading">
              <SectionHeader
                id="destinations-heading"
                kicker="Date Destinations"
                title="Best Indian Date Destinations"
                intro="These sixteen cities and regions are the backbone of romantic dating in India. Each card captures the destination's signature date style, the best season to visit, and a realistic budget for a full date day."
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/date-ideas/${city.slug}`}
                    className="group rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-pink-700">
                        {city.name}
                      </h3>
                      <Stars rating={city.rating} />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{city.oneLiner}</p>
                    <dl className="mt-3 space-y-1.5 text-xs text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <Heart className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                        <dt className="sr-only">Perfect for</dt>
                        <dd className="font-medium text-gray-700">Perfect for: {city.perfectFor}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <IndianRupee className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                        <dt className="sr-only">Budget</dt>
                        <dd className="font-medium text-gray-700">Budget: {city.budget}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                        <dt className="sr-only">Best season</dt>
                        <dd className="font-medium text-gray-700">Best season: {city.bestSeason}</dd>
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

            {/* Browse by Region */}
            <section id="regions" aria-labelledby="regions-heading">
              <SectionHeader
                id="regions-heading"
                kicker="Browse by Region"
                title="Find Date Ideas by Indian Region"
                intro="India's regional personalities shape its dating culture. Pick the region that matches your mood, then dive into its cities."
              />
              <div className="space-y-6">
                {regions.map((region) => (
                  <div key={region.name} className="rounded-2xl border border-pink-100 bg-pink-50/30 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-xl font-bold text-gray-900">{region.name} India</h3>
                      <ul className="flex flex-wrap gap-2">
                        {region.highlights.map((h) => (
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
                      {region.cities.map((city) => (
                        <li key={city.slug}>
                          <Link
                            href={`/date-ideas/${city.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-pink-300 hover:text-pink-700"
                          >
                            <MapPin className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                            {city.name} dates
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Date Ideas by Occasion */}
            <section id="occasions" aria-labelledby="occasions-heading">
              <SectionHeader
                id="occasions-heading"
                kicker="For Every Occasion"
                title="Best Date Ideas by Occasion"
                intro="Whether it's a first date, an anniversary, or a birthday surprise, these occasion-based picks point you to the right city and the right experience."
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

            {/* Budget Date Ideas — left icon, right content */}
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
                      <IndianRupee className="h-5 w-5" aria-hidden="true" />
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

            {/* Luxury Date Ideas — accent top border */}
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

            {/* Weekend Escapes */}
            <section id="weekend-escapes" aria-labelledby="weekend-escapes-heading">
              <SectionHeader
                id="weekend-escapes-heading"
                kicker="Escape the Routine"
                title={weekendEscapes.title}
                intro={weekendEscapes.intro}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {weekendEscapes.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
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

            {/* Beach Dates */}
            <section id="beach-dates" aria-labelledby="beach-dates-heading">
              <SectionHeader
                id="beach-dates-heading"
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

            {/* Hill Station Dates */}
            <section id="hill-station-dates" aria-labelledby="hill-station-dates-heading">
              <SectionHeader
                id="hill-station-dates-heading"
                kicker="Mountain Air"
                title={hillStationDates.title}
                intro={hillStationDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-3">
                {hillStationDates.items.map((item) => (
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

            {/* Food Dates */}
            <section id="food-dates" aria-labelledby="food-dates-heading">
              <SectionHeader
                id="food-dates-heading"
                kicker="Taste the Love"
                title={foodDates.title}
                intro={foodDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {foodDates.items.map((item) => (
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

            {/* Adventure Dates — gradient badge */}
            <section id="adventure-dates" aria-labelledby="adventure-dates-heading">
              <SectionHeader
                id="adventure-dates-heading"
                kicker="Adrenaline for Two"
                title={adventureDates.title}
                intro={adventureDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-3">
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

            {/* Rainy Season Dates */}
            <section id="rainy-season-dates" aria-labelledby="rainy-season-dates-heading">
              <SectionHeader
                id="rainy-season-dates-heading"
                kicker="Monsoon Magic"
                title={rainySeasonDates.title}
                intro={rainySeasonDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-3">
                {rainySeasonDates.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <CloudRain className="h-6 w-6 text-pink-500" aria-hidden="true" />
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

            {/* Festival Date Ideas */}
            <section id="festival-date-ideas" aria-labelledby="festival-date-ideas-heading">
              <SectionHeader
                id="festival-date-ideas-heading"
                kicker="Celebrate Together"
                title={festivalDates.title}
                intro={festivalDates.intro}
              />
              <div className="grid gap-4 sm:grid-cols-3">
                {festivalDates.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-pink-100 bg-white p-5 transition hover:border-pink-300 hover:bg-pink-50"
                  >
                    <PartyPopper className="h-6 w-6 text-pink-500" aria-hidden="true" />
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
                title="Travel Planning Tips for Couples in India"
                intro="A little planning turns a good date into a flawless one. These seven tips cover the practical side of romantic travel in India — from booking windows to packing."
              />
              <ol className="space-y-4">
                {[
                  {
                    title: "Book 3–6 weeks ahead for weekends",
                    detail:
                      "Friday-to-Sunday travel books out fast in Goa, Udaipur, and the hill stations. Lock hotels early and choose refundable rates when possible.",
                    cost: "₹8,000 – ₹25,000",
                    duration: "2–3 days",
                    month: "Oct – Mar",
                    link: { href: "/date-ideas/kerala", anchor: "planning a trip to Kerala" },
                  },
                  {
                    title: "Match the season to the region",
                    detail:
                      "Check the best-season notes on each city card before booking. October–March suits most of India; summer suits the hills; monsoon suits Kerala and the west coast.",
                    cost: "Varies by region",
                    duration: "1–4 days",
                    month: "Check city card",
                    link: null,
                  },
                  {
                    title: "Choose couple-friendly stays",
                    detail:
                      "Most resorts and homestays in Goa, Kerala, Pondicherry, and the hills happily host couples. Read recent reviews mentioning couples before booking.",
                    cost: "₹1,500 – ₹8,000/night",
                    duration: "1–3 nights",
                    month: "Year-round",
                    link: { href: "/date-ideas/pondicherry", anchor: "couple stays in Pondicherry" },
                  },
                  {
                    title: "Take the scenic train at least once",
                    detail:
                      "India's toy trains and mountain railways — like the one up to Ooty — are dates in themselves. Slow travel gives you window seats, hill views, and unhurried conversation.",
                    cost: "₹200 – ₹1,000",
                    duration: "3–6 hours",
                    month: "Apr – Jun, Sep – Nov",
                    link: { href: "/date-ideas/ooty", anchor: "train rides to Ooty" },
                  },
                  {
                    title: "Plan around golden hour",
                    detail:
                      "Sunset is prime time for Indian date photography. In Udaipur, Goa, and Pondicherry, plan your location by 5pm and let the light do the rest.",
                    cost: "Free",
                    duration: "1–2 hours",
                    month: "Year-round",
                    link: null,
                  },
                  {
                    title: "Pack for the evening, not the day",
                    detail:
                      "Evenings get cool even in warm cities. Carry a light layer, comfy walking shoes for food trails, and a power bank for long photo sessions.",
                    cost: "Free",
                    duration: "—",
                    month: "Year-round",
                    link: null,
                  },
                  {
                    title: "Keep one unplanned slot",
                    detail:
                      "The best dates in India are often unplanned — a sudden chai stall, an unexpected viewpoint, a local festival on the street. Leave room in your itinerary for serendipity.",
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
                          <IndianRupee className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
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
                title="Frequently Asked Questions About Date Ideas in India"
                intro="Straight answers to the questions couples ask most when planning romantic dates in India — covering seasons, budgets, privacy, and the best places for every occasion."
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
                Ready to Plan the Perfect Date in India?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/85">
                Pick a city, choose your season, and let our detailed date guides handle the rest —
                venues, budgets, and the little details that make a big impression.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href="#destinations"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-pink-700 transition hover:bg-pink-50"
                >
                  Find Your Perfect City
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