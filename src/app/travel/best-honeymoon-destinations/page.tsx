import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Star, ArrowRight } from "lucide-react";
import InteractiveFilterSection from "./InteractiveFilterSection";
import StoryBlocksCarousel from "@/components/travel/StoryBlocksCarousel";

export const metadata: Metadata = {
  title: "Best Honeymoon Destinations In The World (2026) | LoveVerse",
  description:
    "Discover the world's most romantic honeymoon destinations including Maldives, Paris, Bali, Santorini and more. A premium travel guide for every budget, season and couple type.",
  metadataBase: new URL("https://myloveverse.com"),
  keywords: [
    "best honeymoon destinations",
    "luxury honeymoon destinations",
    "honeymoon destinations for couples",
    "romantic honeymoon destinations",
    "best honeymoon places",
    "honeymoon travel guide",
    "best honeymoon destinations in the world",
  ],
  alternates: {
    canonical: "https://myloveverse.com/travel/best-honeymoon-destinations",
  },
  openGraph: {
    title: "Best Honeymoon Destinations In The World",
    description: "Explore the world's most romantic honeymoon destinations for couples.",
    url: "https://myloveverse.com/travel/best-honeymoon-destinations",
    siteName: "LoveVerse",
    type: "article",
    images: [
      {
        url: "https://myloveverse.com/images/honeymoon-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Best Honeymoon Destinations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Honeymoon Destinations In The World",
    description: "Discover the world's most romantic honeymoon destinations.",
    images: ["https://myloveverse.com/images/honeymoon-cover.jpg"],
  },
  other: {
    "article:published_time": "2026-06-04",
    "article:modified_time": "2026-06-12",
    "reviewedBy": "LoveVerse Travel Team",
    "reviewedByDescription": "50+ destinations researched, 100+ travel guides published.",
  },
  authors: [
    {
      name: "LoveVerse Travel Team",
      url: "https://myloveverse.com/about/editorial-team",
    },
  ],
};

function formatBudget(budget: string): string {
  const usdRanges: Record<string, { inr: string; usd: string }> = {
    "$4,000 - $25,000+": { inr: "\u20B93,40,000", usd: "$4,000" },
    "$3,000 - $15,000+": { inr: "\u20B92,55,000", usd: "$3,000" },
    "$3,500 - $18,000+": { inr: "\u20B92,98,000", usd: "$3,500" },
    "$2,000 - $10,000+": { inr: "\u20B91,70,000", usd: "$2,000" },
    "$5,000 - $20,000+": { inr: "\u20B94,25,000", usd: "$5,000" },
    "$8,000 - $40,000+": { inr: "\u20B96,80,000", usd: "$8,000" },
    "\u20B980,000 - \u20B98,00,000+": { inr: "\u20B980,000", usd: "$950" },
    "\u20B91,00,000 - \u20B910,00,000+": { inr: "\u20B91,00,000", usd: "$1,185" },
    "\u20B91,50,000 - \u20B98,00,000+": { inr: "\u20B91,50,000", usd: "$1,775" },
    "\u20B91,20,000 - \u20B912,00,000+": { inr: "\u20B91,20,000", usd: "$1,420" },
    "\u20B990,000 - \u20B97,00,000+": { inr: "\u20B990,000", usd: "$1,065" },
  };
  if (budget in usdRanges) {
    const range = usdRanges[budget];
    if (budget.startsWith("$")) {
      return budget.replace(/^\$[\d,]+/, `${range.inr} (${range.usd})`);
    }
    return budget.replace(/^\u20B9[\d,]+/, `${range.inr} (${range.usd})`);
  }
  return budget;
}

const destinations = [
  { name: "Maldives", score: "10/10", budget: "\u20B93,40,000 ($4,000) - \u20B921,25,000+ ($25,000+)", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200", alt: "Maldives honeymoon destination for couples", href: "/travel/honeymoon-destinations/maldives-honeymoon-guide" },
  { name: "Paris", score: "10/10", budget: "\u20B92,55,000 ($3,000) - \u20B912,75,000+ ($15,000+)", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200", alt: "Paris honeymoon destination for couples", href: "/travel/honeymoon-destinations/paris-honeymoon-guide" },
  { name: "Santorini", score: "10/10", budget: "\u20B92,98,000 ($3,500) - \u20B915,30,000+ ($18,000+)", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", alt: "Santorini honeymoon destination for couples", href: "/travel/honeymoon-destinations/santorini-honeymoon-guide" },
  { name: "Bali", score: "9.8/10", budget: "\u20B91,70,000 ($2,000) - \u20B98,50,000+ ($10,000+)", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", alt: "Bali honeymoon destination for couples", href: "/travel/honeymoon-destinations/bali-honeymoon-guide" },
  { name: "Goa", score: "9.5/10", budget: "\u20B980,000 ($950) - \u20B98,00,000 ($9,500)", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200", alt: "Goa honeymoon destination for couples", href: "/travel/honeymoon-destinations/goa-honeymoon-guide" },
  { name: "Manali", score: "9.8/10", budget: "\u20B91,00,000 ($1,185) - \u20B910,00,000 ($11,850)", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200", alt: "Manali honeymoon destination for couples", href: "/travel/honeymoon-destinations/manali-honeymoon-guide" },
  { name: "Switzerland", score: "9.9/10", budget: "\u20B94,25,000 ($5,000) - \u20B917,00,000+ ($20,000+)", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200", alt: "Switzerland honeymoon destination for couples", href: "/travel/honeymoon-destinations/switzerland-honeymoon-guide" },
  { name: "Bora Bora", score: "9.9/10", budget: "\u20B96,80,000 ($8,000) - \u20B934,00,000+ ($40,000+)", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200", alt: "Bora Bora honeymoon destination for couples", href: "/travel/romantic-destinations/bora-bora-for-couples" },
  { name: "Kashmir", score: "9.6/10", budget: "\u20B91,50,000 ($1,775) - \u20B98,00,000 ($9,500)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg", alt: "Kashmir honeymoon destination for couples", href: "/travel/honeymoon-destinations/kashmir-honeymoon-guide" },
  { name: "Udaipur", score: "9.2/10", budget: "\u20B91,20,000 ($1,420) - \u20B912,00,000 ($14,200)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur honeymoon destination for couples", href: "/travel/honeymoon-destinations/udaipur-honeymoon-guide" },
  { name: "Andaman Islands", score: "9.4/10", budget: "\u20B91,20,000 ($1,420) - \u20B98,00,000 ($9,500)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941518/nopparuj-lamaikul-5rRWneZHerU-unsplash_na1jbe.jpg", alt: "Andaman Islands honeymoon destination for couples", href: "/travel/romantic-destinations/andaman-islands-for-couples" },
  { name: "Munnar", score: "9.0/10", budget: "\u20B990,000 ($1,065) - \u20B97,00,000 ($8,300)", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200", alt: "Munnar honeymoon destination for couples", href: "/travel/honeymoon-destinations/munnar-honeymoon-guide" },
];

const detailedBreakdown = [
  { name: "Paris", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200", alt: "Paris honeymoon destination", href: "/travel/honeymoon-destinations/paris-honeymoon-guide", highlight: "Iconic city romance with Seine-side suites and Michelin dining.", description: "Paris offers a honeymoon filled with intimate river cruises, art-filled afternoons and candlelit dinners in charming neighborhoods.", bestFor: "Cultural couples", season: "Spring & autumn" },
  { name: "Santorini", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", alt: "Santorini honeymoon destination", href: "/travel/honeymoon-destinations/santorini-honeymoon-guide", highlight: "Sunset cliffs, whitewashed villas and Aegean magic.", description: "Santorini brings dramatic sunset moments, cliffside suites with private plunge pools, and island days that balance romance with island culture.", bestFor: "Scenic seaside romance", season: "Late spring & early autumn" },
  { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", alt: "Bali honeymoon destination", href: "/travel/honeymoon-destinations/bali-honeymoon-guide", highlight: "Beach temples, private villas and wellness retreats.", description: "Bali blends luxury villas, private yoga sessions and cultural ceremonies for couples who want a honeymoon rich with experiences.", bestFor: "Balanced adventure & relaxation", season: "May to September" },
];

const additionalDestinations = destinations.slice(6);

const additionalDeepDives = [
  { name: "Goa", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200", alt: "Goa honeymoon destination", href: "/travel/honeymoon-destinations/goa-honeymoon-guide", description: "Goa pairs golden beaches with boutique resorts, coastal dining and a spirited nightlife." },
  { name: "Kashmir", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg", alt: "Kashmir honeymoon destination", href: "/travel/honeymoon-destinations/kashmir-honeymoon-guide", description: "Kashmir offers mountain-houseboat romance, flower-scented gardens and snow-dusted adventures." },
  { name: "Udaipur", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur honeymoon destination", href: "/travel/honeymoon-destinations/udaipur-honeymoon-guide", description: "Udaipur feels like a fairy-tale honeymoon with palace hotels, boat rides on shimmering lakes and heritage dining." },
  { name: "Andaman Islands", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941518/nopparuj-lamaikul-5rRWneZHerU-unsplash_na1jbe.jpg", alt: "Andaman Islands honeymoon destination", href: "/travel/romantic-destinations/andaman-islands-for-couples", description: "The Andaman Islands delight couples with white-sand beaches, coral reefs and secluded luxury resorts." },
];

const monthSections = [
  { id: "july", title: "Best Honeymoon Destinations In July", subtitle: "The best summer romance escapes for sun, sea and soft evenings.", highlights: ["Maldives overwater luxury", "Santorini sunsets with cooler evenings", "Bali beach and cultural rhythms", "Goa boutique resorts and ocean dining"], summary: "July is one of the most exciting months for honeymoon planning, offering warm destinations, dramatic mountain retreats, or exclusive European escapes." },
  { id: "august", title: "Best Honeymoon Destinations In August", subtitle: "Top picks for late-summer luxury and sun-soaked romance.", highlights: ["Switzerland alpine beauty", "Bora Bora private lagoons", "Udaipur royal palaces", "Kashmir tranquil houseboats"], summary: "August extends summer with luxury mountain air, island calm, and intimate cultural stops for newlyweds." },
  { id: "september", title: "Best Honeymoon Destinations In September", subtitle: "The ideal month for quieter crowds, softer light, and romantic discovery.", highlights: ["Santorini's golden glow", "Paris autumn alleys", "Bali rice terrace privacy", "Maldives clear lagoon days"], summary: "September is the honeymoon sweet spot: fewer tourists, gentler weather, and perfectly balanced destinations." },
  { id: "october", title: "Best Honeymoon Destinations In October", subtitle: "Dreamy escapes for post-peak luxury and warm autumn romance.", highlights: ["Switzerland crisp elegance", "Maldives calm lagoons", "Paris cozy cafe culture", "Goa quiet beaches"], summary: "October offers clear skies without the crowds, with private beachfront resorts, alpine hideaways, and city stays." },
  { id: "november", title: "Best Honeymoon Destinations In November", subtitle: "Warm-weather luxury and destination variety for honeymooners.", highlights: ["Bali sunsets and spa rituals", "Maldives calm luxury", "Thailand private island escapes", "India's gentle winter season"], summary: "November is excellent for warm-weather honeymoons with private resort time, vibrant dining, and unforgettable sunsets." },
  { id: "december", title: "Best Honeymoon Destinations In December", subtitle: "Magic escapes for festive romance and winter honeymoon glow.", highlights: ["Switzerland snow-capped luxury", "Bora Bora overwater romance", "Paris holiday sparkle", "Andaman Islands warm beaches"], summary: "December transforms a honeymoon into a cinematic celebration with winter chalets, holiday lights, and tropical island retreats." },
];

const countrySections = [
  { id: "india", title: "Best Honeymoon Destinations In India", subtitle: "A passionate collection of Indian destinations made for love and luxury.", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200", description: "India offers everything from mountain houseboats in Kashmir to palace stays in Udaipur, island resorts in Goa and tea garden escapes in Munnar." },
  { id: "europe", title: "Best Honeymoon Destinations In Europe", subtitle: "Classic romance, seaside elegance and alpine escapes for couples.", image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1200", description: "Europe defines honeymoon romance with cities like Paris and islands like Santorini, plus alpine retreats in Switzerland." },
  { id: "asia", title: "Best Honeymoon Destinations In Asia", subtitle: "Tropical temples, luxury beaches, and culture-rich escapes.", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", description: "Asia offers intimate beach villas in Bali, dramatic clifftop resorts in Thailand, serene wellness stays in Vietnam." },
  { id: "usa", title: "Best Honeymoon Destinations In USA", subtitle: "American honeymoons with coastal luxury, mountain retreats and city romance.", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1200", description: "The USA gives honeymooners dynamic choices, from California coastlines to New York city nights and Aspen mountain lodges." },
  { id: "greece", title: "Best Honeymoon Destinations In Greece", subtitle: "Whitewashed islands, dramatic sunsets, and Mediterranean romance.", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", description: "Greece is a honeymoon haven for couples seeking iconic sunsets, cliffside suites, private cruises, and a relaxed pace." },
  { id: "italy", title: "Best Honeymoon Destinations In Italy", subtitle: "Italian honeymoon charm with historic cities, lakeside luxury, and seaside romance.", image: "https://images.unsplash.com/photo-1534445867742-43195f401b6c?q=80&w=1200", description: "Italy is built for romantic honeymoons, from candlelit dinners in Rome to Amalfi Coast villas and Tuscan countryside stays." },
  { id: "thailand", title: "Best Honeymoon Destinations In Thailand", subtitle: "Beachfront luxury, jungle resorts and island serenity.", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1200", description: "Thailand is perfect for honeymooners who want affordable luxury with world-class hospitality and private island resorts." },
];

const navLinks = [
  { id: "overview", label: "Overview" },
  { id: "top-destinations", label: "Top Destinations" },
  { id: "featured", label: "Featured" },
  { id: "pros-cons", label: "Pros & Cons" },
  { id: "planning-guide", label: "Planning Guide" },
  { id: "months", label: "Month Guide" },
  { id: "country", label: "Country Guide" },
  { id: "compare", label: "Comparisons" },
  { id: "faq", label: "FAQs" },
];

const comparisonPages = [
  { title: "Maldives vs Bali Honeymoon", href: "/compare/maldives-vs-bali", summary: "Compare overwater villa seclusion with island culture and wellness retreats." },
  { title: "Paris vs Santorini Honeymoon", href: "/compare/paris-vs-santorini", summary: "City romance versus cliffside sunsets for a honeymoon that fits your mood." },
  { title: "Goa vs Maldives Honeymoon", href: "/compare/goa-vs-maldives", summary: "Beach culture, value and nightlife versus private island luxury." },
  { title: "Kashmir vs Manali Honeymoon", href: "/compare/kashmir-vs-manali", summary: "Lakehouse luxury and alpine serenity compared with foothill adventure." },
];

const featuredDestinations = [
  { name: "Maldives", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400", href: "/travel/honeymoon-destinations/maldives-honeymoon-guide", label: "Editor's Pick" },
  { name: "Paris", image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1200", href: "/travel/honeymoon-destinations/paris-honeymoon-guide", label: "Most Romantic" },
  { name: "Santorini", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", href: "/travel/honeymoon-destinations/santorini-honeymoon-guide", label: "Luxury Escape" },
  { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", href: "/travel/honeymoon-destinations/bali-honeymoon-guide", label: "Best Value" },
  { name: "Switzerland", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200", href: "/travel/honeymoon-destinations/switzerland-honeymoon-guide", label: "Alpine Dream" },
];

const userStories = [
  { quote: "We spent 7 days in Maldives and every sunset felt like a private scene from our love story.", authors: "Priya & Rahul", rating: 5 },
  { quote: "October in Paris was unforgettable — the lights, the food, the quiet streets made it feel made for us.", authors: "Aisha & Sameer", rating: 5 },
  { quote: "Our Goa honeymoon was playful, luxurious and easy, with the sort of beach days we still dream about.", authors: "Nina & Arjun", rating: 5 },
];

const filterTags = ["All", "Beach", "Luxury", "Budget", "Adventure", "India", "International", "Europe", "Asia"];

const destinationTagMap: Record<string, string[]> = {
  Maldives: ["Beach", "Luxury", "International", "Asia"],
  Paris: ["Luxury", "Europe", "City", "Culture"],
  Santorini: ["Beach", "Luxury", "Europe", "Romance"],
  Bali: ["Beach", "Adventure", "Asia", "Budget"],
  Goa: ["Beach", "India", "Budget", "Nightlife"],
  Manali: ["Adventure", "India", "Mountain", "Budget"],
  Switzerland: ["Luxury", "Europe", "Mountain", "Winter"],
  "Bora Bora": ["Beach", "Luxury", "International", "Island"],
  Kashmir: ["Adventure", "India", "Mountain", "Nature"],
  Udaipur: ["Culture", "India", "Romance", "Luxury"],
  "Andaman Islands": ["Beach", "India", "Island", "Secluded"],
  Munnar: ["Budget", "India", "Nature", "Hills"],
};

const internalLinks = [
  ...destinations.map((d) => ({ name: `${d.name} Honeymoon Guide`, href: d.href })),
  { name: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
  { name: "Best Honeymoon Destinations By Budget", href: "/travel/honeymoon-destinations?budget=under-3k" },
  { name: "Best Luxury Honeymoon Destinations", href: "/travel/honeymoon-destinations?mood=luxury" },
  { name: "Best Honeymoon Destinations In India", href: "/travel/honeymoon-destinations?country=india" },
  { name: "Best Honeymoon Destinations In Europe", href: "/travel/honeymoon-destinations?country=europe" },
  { name: "Best Honeymoon Destinations In Asia", href: "/travel/honeymoon-destinations?country=asia" },
  { name: "Best Honeymoon Destinations In December", href: "/travel/honeymoon-destinations?month=december" },
  { name: "Cheap Honeymoon Destinations", href: "/travel/honeymoon-destinations?budget=under-3k" },
];

const richTable = [
  { destination: "Maldives", budget: "\u20B93,40,000 - \u20B921,25,000 ($4,000 - $25,000+)", flights: "High", hotels: "Overwater villas & private resorts", luxury: "Yes" },
  { destination: "Paris", budget: "\u20B92,55,000 - \u20B912,75,000 ($3,000 - $15,000+)", flights: "Moderate", hotels: "Boutique city hotels", luxury: "Yes" },
  { destination: "Bali", budget: "\u20B91,70,000 - \u20B98,50,000 ($2,000 - $10,000+)", flights: "Moderate", hotels: "Private villas & wellness retreats", luxury: "Yes" },
  { destination: "Santorini", budget: "\u20B92,98,000 - \u20B915,30,000 ($3,500 - $18,000+)", flights: "Moderate", hotels: "Cliffside suites", luxury: "Yes" },
];

const prosCons = [
  { name: "Maldives", pros: ["Luxury", "Privacy", "Turquoise lagoons"], cons: ["Expensive", "Remote transfers", "Limited nightlife"] },
  { name: "Paris", pros: ["City romance", "Fine dining", "Iconic scenery"], cons: ["Crowds", "Seasonal pricing", "Busy streets"] },
  { name: "Bali", pros: ["Value", "Culture", "Beach wellness"], cons: ["Humidity", "Travel time", "Seasonal rain"] },
  { name: "Santorini", pros: ["Sunsets", "Cliffside luxury", "Mediterranean charm"], cons: ["Peak crowds", "Steep steps", "Higher resort costs"] },
];

const budgetSections = [
  { title: "Under $2,000", description: "Budget-friendly escapes in Goa, Munnar and select Southeast Asian beaches that still feel romantic and memorable.", href: "/travel/honeymoon-destinations?budget=under-2k" },
  { title: "$2,000 - $5,000", description: "A balanced mid-range for beautiful resorts in Bali, Thailand and domestic luxury getaways.", href: "/travel/honeymoon-destinations?budget=2k-5k" },
  { title: "$5,000 - $10,000", description: "Premium honeymoon spots with overwater villas, alpine chalets and island-hopping adventures.", href: "/travel/honeymoon-destinations?budget=5k-10k" },
  { title: "$10,000+", description: "Top-tier luxury in Maldives, Bora Bora and exclusive European retreats with private transfers.", href: "/travel/honeymoon-destinations?budget=overnight-10k" },
];

const coupleTypeSections = [
  { title: "Adventure Couples", description: "For pairs who want mountain vistas, active excursions and a honeymoon that doubles as an experience.", href: "/travel/honeymoon-destinations?type=adventure" },
  { title: "Luxury Couples", description: "Overwater villas, butler service and private transfers for couples who want the finest honeymoon experience.", href: "/travel/honeymoon-destinations?type=luxury" },
  { title: "Beach Couples", description: "Soft sand, turquoise water and sunset cocktails for the ultimate beach honeymoon escape.", href: "/travel/honeymoon-destinations?type=beach" },
  { title: "Culture Lovers", description: "Cities and islands with rich heritage, markets, fine dining and photo-worthy rituals.", href: "/travel/honeymoon-destinations?type=culture" },
  { title: "Food Lovers", description: "Michelin-starred dinners, local culinary tours and wine-tasting experiences for gourmet couples.", href: "/travel/honeymoon-destinations?type=food" },
];

const travelChecklist = [
  { item: "Valid Passport", icon: "\uD83D\uDC46" },
  { item: "Travel Insurance", icon: "\uD83D\uDEE1\uFE0F" },
  { item: "Flights Booked", icon: "\u2708\uFE0F" },
  { item: "Resort Confirmed", icon: "\uD83C\uDFE8" },
  { item: "Photography Gear", icon: "\uD83D\uDCF7" },
  { item: "Visa (if needed)", icon: "\uD83D\uDCC4" },
  { item: "Packing Done", icon: "\uD83C\uDF92" },
  { item: "Romantic Dinner Reservation", icon: "\uD83C\uDF7D\uFE0F" },
];

const planningGuideSteps = [
  { step: "1", title: "Set Your Budget", description: "Determine your honeymoon budget first — it shapes every decision from destination to duration." },
  { step: "2", title: "Choose The Season", description: "Peak season offers perfect weather but higher prices; off-season brings value and fewer crowds." },
  { step: "3", title: "Consider Travel Time", description: "Long-haul flights to Maldives or Bora Bora demand more days; shorter flights suit quick romantic getaways." },
  { step: "4", title: "Pick An Activity Style", description: "Relaxation, adventure, culture or culinary — let your shared interests guide the destination choice." },
  { step: "5", title: "Set Luxury Level", description: "From budget boutique to overwater villa — define what luxury means for your honeymoon experience." },
];

const commonMistakes = [
  { title: "Booking Too Late", description: "Peak season resorts and flights sell out 3-6 months in advance. Book early for best availability and pricing.", icon: "\u23F3" },
  { title: "Ignoring The Weather", description: "Monsoon season can disrupt beach honeymoons. Always check historical weather patterns before booking.", icon: "\u2601\uFE0F" },
  { title: "Overplanning Every Day", description: "A packed itinerary leaves no room for spontaneous romance. Leave at least 40% of your days free.", icon: "\uD83D\uDCCB" },
  { title: "Not Buying Travel Insurance", description: "Medical emergencies, flight cancellations and lost luggage can derail a honeymoon. Insurance is non-negotiable.", icon: "\uD83D\uDEE1\uFE0F" },
];

const relatedGuides = [
  { title: "Best Romantic Destinations", href: "/travel/best-romantic-destinations", description: "Explore the most romantic getaways for couples in love." },
  { title: "Best Couple Destinations", href: "/travel/romantic-destinations", description: "Handpicked destinations made for two." },
  { title: "Best Anniversary Trips", href: "/travel/romantic-destinations", description: "Celebrate your love with unforgettable anniversary travel." },
  { title: "Luxury Couple Resorts", href: "/travel/honeymoon-destinations?mood=luxury", description: "The finest luxury resorts for couples worldwide." },
  { title: "Proposal Destinations", href: "/travel/best-proposal-destinations", description: "Picture-perfect destinations to pop the question." },
];

export default function BestHoneymoonDestinationsPage() {
  const tableSchema = { "@context": "https://schema.org", "@type": "Table", about: "Best Honeymoon Destinations" };
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: "Best Honeymoon Destinations", description: "The world's most romantic honeymoon destinations.", url: "https://myloveverse.com/travel/best-honeymoon-destinations" };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
    { "@type": "Question", name: "What is the best honeymoon destination?", acceptedAnswer: { "@type": "Answer", text: "It depends on preferences: Maldives for beaches, Paris for city romance, Switzerland for mountains." } },
    { "@type": "Question", name: "Which honeymoon destination is cheapest?", acceptedAnswer: { "@type": "Answer", text: "Bali, Goa and Munnar often offer excellent value for money." } },
    { "@type": "Question", name: "How long should a honeymoon be?", acceptedAnswer: { "@type": "Answer", text: "Most couples choose 5-10 days, but it depends on destination and budget." } },
    { "@type": "Question", name: "What is the ideal honeymoon budget?", acceptedAnswer: { "@type": "Answer", text: "Budgets vary: under $2,000 for budget trips, $5,000+ for luxury; plan based on travel style." } },
    { "@type": "Question", name: "Which honeymoon destination is best in India?", acceptedAnswer: { "@type": "Answer", text: "Kashmir, Manali, Udaipur, Goa and Munnar are top Indian honeymoon spots." } },
    { "@type": "Question", name: "Best honeymoon destination for winter?", acceptedAnswer: { "@type": "Answer", text: "Switzerland, Norway, and Japan offer magical winter experiences; for tropical warmth choose Maldives or Mauritius." } },
    { "@type": "Question", name: "Best honeymoon destination for summer?", acceptedAnswer: { "@type": "Answer", text: "Northern summer suits Iceland, Norway fjords, and alpine regions; southern hemisphere beaches like Bali are great in northern winter." } },
    { "@type": "Question", name: "Do I need travel insurance for a honeymoon?", acceptedAnswer: { "@type": "Answer", text: "Yes - travel insurance protects against cancellations, medical costs and unexpected delays, especially for costly international trips." } },
    { "@type": "Question", name: "How early should I book?", acceptedAnswer: { "@type": "Answer", text: "Book flights and premium resorts 4-9 months ahead for peak season travel; for off-season, 2-4 months may suffice." } },
    { "@type": "Question", name: "Is Maldives worth it?", acceptedAnswer: { "@type": "Answer", text: "Yes - for couples seeking privacy and luxury overwater experiences; it's less varied culturally but excels in relaxation and service." } },
    { "@type": "Question", name: "Paris vs Santorini: which is better for couples?", acceptedAnswer: { "@type": "Answer", text: "Paris is city romance with museums and cuisine; Santorini is scenic sunsets and cliffside luxury." } },
    { "@type": "Question", name: "Bali vs Maldives: which honeymoon is best?", acceptedAnswer: { "@type": "Answer", text: "Bali offers cultural depth and variety at lower cost; Maldives focuses on seclusion and luxury overwater stays." } },
    { "@type": "Question", name: "Can we honeymoon on a budget?", acceptedAnswer: { "@type": "Answer", text: "Absolutely - choose off-season travel, local experiences and budget-friendly stays to create a memorable trip without overspending." } },
    { "@type": "Question", name: "What should I pack for a honeymoon?", acceptedAnswer: { "@type": "Answer", text: "Versatile clothing, travel documents, chargers, basic meds, a nicer outfit for at least one special evening, and weather-specific items." } },
    { "@type": "Question", name: "Are overwater villas worth the cost?", acceptedAnswer: { "@type": "Answer", text: "For many couples, yes - they provide privacy and unique access to the sea." } },
    { "@type": "Question", name: "Should we plan every day of the honeymoon?", acceptedAnswer: { "@type": "Answer", text: "No - a soft itinerary with booked highlights and free time balances structure with spontaneity." } },
    { "@type": "Question", name: "What vaccinations or visas do we need?", acceptedAnswer: { "@type": "Answer", text: "Check official travel advisories and embassy resources; vaccines depend on destination and your medical history." } },
  ] };
  const itemListSchema = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: destinations.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: `https://myloveverse.com${d.href}`, name: d.name })) };
  const breadcrumbSchema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Travel", item: "https://myloveverse.com/travel" }, { "@type": "ListItem", position: 3, name: "Best Honeymoon Destinations", item: "https://myloveverse.com/travel/best-honeymoon-destinations" }] };
  const travelGuideSchema = { "@context": "https://schema.org", "@type": "TravelGuide", name: "Best Honeymoon Destinations", description: "A comprehensive travel guide to the world's most romantic honeymoon destinations.", url: "https://myloveverse.com/travel/best-honeymoon-destinations" };
  const webPageSchema = { "@context": "https://schema.org", "@type": "WebPage", name: "Best Honeymoon Destinations In The World", description: "Discover the world's most romantic honeymoon destinations for couples.", url: "https://myloveverse.com/travel/best-honeymoon-destinations" };
  const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", name: "LoveVerse", url: "https://myloveverse.com" };
  const organizationSchema = { "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com", logo: "https://myloveverse.com/logo.png" };
  const articleSchema = { "@context": "https://schema.org", "@type": "Article", headline: "Best Honeymoon Destinations In The World", description: "Discover the world's most romantic honeymoon destinations.", image: "https://myloveverse.com/images/honeymoon-cover.jpg", author: { "@type": "Organization", name: "LoveVerse" }, publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://myloveverse.com/logo.png" } }, datePublished: "2026-06-04", dateModified: "2026-06-12" };
  const searchSchema = { "@context": "https://schema.org", "@type": "WebSite", url: "https://myloveverse.com", potentialAction: { "@type": "SearchAction", target: "https://myloveverse.com/search?q={search_term_string}", "query-input": "required name=search_term_string" } };

  const rankings = [
    { rank: 1, name: "Maldives", style: "OVERWATER VILLA FANTASY", summary: "Privacy, turquoise lagoons and private deck dinners." },
    { rank: 2, name: "Paris", style: "CITY OF LOVE", summary: "Cultural romance, candlelit dinners and iconic views." },
    { rank: 3, name: "Santorini", style: "SUNSET RITUALS", summary: "Cliffside pools, whitewashed suites and cinematic evenings." },
    { rank: 4, name: "Switzerland", style: "ALPINE LUXURY", summary: "Chalets, lake views and luxury winter escapes." },
    { rank: 5, name: "Bora Bora", style: "LAGOON SECLUSION", summary: "Private bungalows, overwater dining and water adventures." },
    { rank: 6, name: "Bali", style: "TROPICAL WELLNESS", summary: "Rice terraces, boutique villas and spiritual rituals." },
    { rank: 7, name: "Kashmir", style: "MOUNTAIN SERENITY", summary: "Houseboats, meadows and scented evening walks." },
    { rank: 8, name: "Udaipur", style: "ROYAL INTIMACY", summary: "Palaces, lakeside dinners and heritage romance." },
    { rank: 9, name: "Goa", style: "BEACH ESCAPE", summary: "Sunset shacks, coastal resorts and relaxed luxury." },
    { rank: 10, name: "Munnar", style: "TEA-PLANTATION CALM", summary: "Mist-filled mornings, colonial villas and scenic hikes." },
    { rank: 11, name: "Andaman Islands", style: "ISLAND PRIVACY", summary: "Coral reefs, quiet beaches and marine life." },
    { rank: 12, name: "New Zealand", style: "ADVENTURE ROMANCE", summary: "Epic landscapes, cozy lodges and scenic drives." },
  ];

  const stats = [
    { value: "Updated June 2026", label: "50+ Destinations Reviewed" },
    { value: "100+", label: "Travel Guides Published" },
    { value: "LoveVerse", label: "Editorial Team" },
  ];

  const expandedFaq = [
    ["What is the best honeymoon destination?", "There is no single best destination; choose based on travel style, season, budget and the type of memories you want to create."],
    ["Which honeymoon destination is cheapest?", "Bali, Goa and select Southeast Asian islands can be very affordable when planned in advance."],
    ["Which honeymoon destination is most romantic?", "Paris, Santorini and Maldives are often cited as the most romantic for atmosphere and experiences."],
    ["How long should a honeymoon be?", "5-10 days is common, but longer itineraries offer slower-paced memories and deeper exploration."],
    ["Do I need travel insurance for a honeymoon?", "Yes - travel insurance protects against cancellations, medical costs and unexpected delays."],
    ["How early should I book?", "Book flights and premium resorts 4-9 months ahead for peak season travel; for off-season, 2-4 months may suffice."],
    ["Can we honeymoon on a budget?", "Absolutely - choose off-season travel, local experiences and budget-friendly stays to create a memorable trip without overspending."],
    ["What should I pack for a honeymoon?", "Pack versatile clothing, chargers, travel documents, basic meds, a nicer outfit for one special evening, and items suited to your destination's weather."],
    ["Should we plan every day of the honeymoon?", "No - a flexible itinerary with a few booked highlights and open time preserves restful moments and spontaneity."],
    ["Is it better to choose a resort or local stay?", "Resorts are easier for premium service and privacy; boutique local stays offer more cultural immersion and often better value."],
  ];

  const storyBlocks = [
    { id: "maldives", label: "01", name: "Maldives", headline: "The Ultimate Overwater Villa Fantasy", text: "The Maldives defines honeymoon luxury with crystal lagoons, private deck dinners and villas that float above turquoise water.", highlights: ["Overwater suites with private pools", "Sunset cruises and marine adventures", "Butler service and candlelit dinners"], budget: "\u20B93,40,000 ($4,000) - \u20B921,25,000+ ($25,000+)", months: "November - April", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400", quote: "The sunsets here feel unreal. Every evening was a private show just for us.", quoteAuthor: "Priya & Rahul" },
    { id: "paris", label: "02", name: "Paris", headline: "City Romance For Stylish Couples", text: "Paris is the perfect honeymoon city for intimate museum days, Michelin meals and moonlit Seine walks.", highlights: ["Chic boutique hotels in Le Marais", "Gourmet dinners and wine bars", "Iconic streets and riverboat nights"], budget: "\u20B92,55,000 ($3,000) - \u20B912,75,000+ ($15,000+)", months: "April - June / September - October", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1400", quote: "Paris in autumn feels like the city was designed for lovers. Every corner held a moment.", quoteAuthor: "Aisha & Sameer" },
    { id: "santorini", label: "03", name: "Santorini", headline: "Sunset Rituals On The Caldera", text: "Santorini blends dramatic cliffside views with boutique hotels and endless golden-hour moments.", highlights: ["Caldera-view suites and pools", "Private catamaran cruises", "Volcanic wine tasting"], budget: "\u20B92,98,000 ($3,500) - \u20B915,30,000+ ($18,000+)", months: "May - June / September", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1400", quote: "Watching the sunset from our cliffside pool was the most romantic moment of our lives.", quoteAuthor: "Emma & James" },
    { id: "switzerland", label: "04", name: "Switzerland", headline: "Alpine Romance In Luxury Chalets", text: "Switzerland is for couples who want crisp mountain air, stunning lakes and elegant chalet escape.", highlights: ["Luxury mountain lodges", "Scenic rail journeys", "Spa and snow-side dinners"], budget: "\u20B94,25,000 ($5,000) - \u20B917,00,000+ ($20,000+)", months: "June - September / December - March", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400", quote: "The Swiss Alps made us feel like we were in a romance film. Every view was postcard-perfect.", quoteAuthor: "Sarah & David" },
    { id: "bora-bora", label: "05", name: "Bora Bora", headline: "Lagoon Seclusion and Overwater Romance", text: "Bora Bora is the dream of private bungalows, quiet lagoons and personalised resort experiences.", highlights: ["Overwater villas with private decks", "Lagoon snorkeling and private sails", "Intimate in-villa dining"], budget: "\u20B96,80,000 ($8,000) - \u20B934,00,000+ ($40,000+)", months: "May - October", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400", quote: "Waking up to the lagoon beneath our bungalow was pure magic. We didn't want to leave.", quoteAuthor: "Michael & Lisa" },
    { id: "bali", label: "06", name: "Bali", headline: "Tropical Wellness and Cultural Discovery", text: "Bali blends affordable luxury with spiritual wellness, private villas and a lively arts scene.", highlights: ["Private pool villas", "Rice-terrace walks and temples", "Wellness rituals and spa days"], budget: "\u20B91,70,000 ($2,000) - \u20B98,50,000+ ($10,000+)", months: "April - October", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg", quote: "Bali gave us the perfect mix of adventure and relaxation. The temple sunsets were unforgettable.", quoteAuthor: "Ananya & Vikram" },
    { id: "goa", label: "07", name: "Goa", headline: "Coastal Charm and Laidback Luxury", text: "Goa mixes lively beach culture with quiet boutique resorts, offering variety for couples seeking sun and style.", highlights: ["Beachfront resorts and shacks", "Portuguese history and cuisine", "Sunset cruises and laidback nights"], budget: "\u20B980,000 ($950) - \u20B98,00,000 ($9,500)", months: "November - February", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1400", quote: "Goa's beach shacks and sunset vibes made our honeymoon feel effortlessly romantic.", quoteAuthor: "Nina & Arjun" },
    { id: "kashmir", label: "08", name: "Kashmir", headline: "Valley Houseboats and Alpine Meadows", text: "Kashmir offers lakeside houseboats, saffron-scented evenings and dramatic mountain scenery for an intimate honeymoon.", highlights: ["Shikara rides on Dal Lake", "Meadow walks and mountain vistas", "Heritage stays with local cuisine"], budget: "\u20B91,50,000 ($1,775) - \u20B98,00,000 ($9,500)", months: "April - October", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg", quote: "Our houseboat stay in Kashmir felt like a dream. The mountains, the lake, the calm — pure romance.", quoteAuthor: "Rohan & Meera" },
  ];

  const mobileNavLinks = [
    { id: "overview", label: "Overview" },
    { id: "top-destinations", label: "Top" },
    { id: "featured", label: "Featured" },
    { id: "pros-cons", label: "Pros & Cons" },
    { id: "planning-guide", label: "Guide" },
    { id: "months", label: "Months" },
    { id: "country", label: "Countries" },
    { id: "compare", label: "Compare" },
    { id: "faq", label: "FAQ" },
  ];

  const editorNotes = [
    { title: "Why We Recommend Maldives First", note: "After reviewing 50+ destinations, Maldives consistently delivers the highest satisfaction for luxury honeymooners seeking privacy and overwater experiences." },
    { title: "Paris Vs Santorini Decision", note: "Choose Paris for cultural immersion and fine dining; choose Santorini for sunset moments and seaside luxury. Both score 10/10." },
    { title: "Best Value Destination", note: "Bali offers the best balance of luxury, culture, and affordability. It's our top pick for couples who want variety without premium pricing." },
  ];

  const tocSections = [
    { id: "overview", label: "In This Guide" },
    { id: "top-destinations", label: "Top Destinations" },
    { id: "featured", label: "Featured Destinations" },
    { id: "pros-cons", label: "Pros & Cons" },
    { id: "months", label: "Month Guide" },
    { id: "country", label: "Country Guide" },
    { id: "compare", label: "Comparisons" },
    { id: "faq", label: "FAQ" },
  ];

  // Editorial gold divider component
  function GoldDivider() {
    return (
      <div className="flex items-center justify-center gap-4 py-12">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
        <span className="text-2xl tracking-[0.5em] text-[#D4AF37]/60" style={{ fontFamily: "serif" }}>✦ ✦ ✦</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      </div>
    );
  }

  return (
    <main className="relative overflow-x-hidden bg-white text-slate-900">
      {/* Schema Markup */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tableSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(travelGuideSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(searchSchema) }} />

      <div id="reading-progress" className="fixed inset-x-0 top-0 z-50 h-1 origin-left scale-x-0 transform bg-linear-to-r from-[#D4AF37] via-[#f8b6d8] to-white shadow-xl transition-transform duration-150 ease-out" />

      {/* Sticky Mobile Navigation with snap-x */}
      <div className="sticky top-0 z-40 overflow-x-auto border-b border-slate-200/20 bg-white/95 backdrop-blur-xl lg:hidden">
        <div className="flex gap-1 px-2 py-2 snap-x snap-mandatory overflow-x-auto scrollbar-none">
          {mobileNavLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="flex-shrink-0 snap-start rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap transition hover:bg-[#D4AF37]/20 hover:text-[#D4AF37]">{link.label}</a>
          ))}
        </div>
      </div>

      {/* Section 1: Dark Navy Hero with gradient */}
      <section id="overview" className="relative min-h-screen overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600')" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#09122C] via-[#0f1b3d] to-[#050912]" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at center, rgba(212,175,55,0.18), transparent 50%)" }} />
        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 pb-20 text-center">
          <div className="absolute left-4 top-6 hidden rounded-md bg-[#0f1b3d]/80 px-4 py-2 text-xs text-slate-200 sm:block">LOVEVERSE EDITORIAL · Updated June 2026 · 24 min read · Travel Guide</div>
          <p className="text-xs uppercase tracking-[0.45em] text-[#D4AF37] opacity-90">THE LOVEVERSE EDITION</p>
          <p className="mt-4 text-xs uppercase tracking-[0.4em] text-[#D4AF37]/70">2026 Luxury Collection</p>
          {/* Expert Bio Badge */}
          <div className="mx-auto mt-4 inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37] text-xs font-black text-[#09122C]">LV</div>
            <div className="text-left">
              <p className="text-xs font-semibold text-[#D4AF37]">Reviewed by LoveVerse Travel Team</p>
              <p className="text-[10px] text-slate-400">Travel researchers with 50+ destinations reviewed</p>
            </div>
          </div>
          <h1 className="mt-6 text-[2.8rem] sm:text-[4.5rem] md:text-[6rem] lg:text-[8rem] font-black leading-[0.88] tracking-[-0.03em] text-white" style={{ fontFamily: "var(--font-playfair), serif" }}>Best<br />Honeymoon<br />Destinations</h1>
          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-[#f4ede7] sm:text-xl tracking-[0.02em]">For Couples In Love</p>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">The world's most romantic escapes, from overwater villas in Maldives to sunsets in Santorini.</p>
          <div className="mt-12 inline-flex items-center justify-center gap-3 rounded-full border border-[#D4AF37]/70 bg-[#D4AF37]/10 px-8 py-4 text-sm font-semibold tracking-[0.15em] text-[#F8F5F2]">↓ Scroll To Explore</div>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6 -mt-8 relative z-10">
        <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-6 sm:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37] text-center">In This Guide</p>
          <h2 className="mt-2 text-center text-lg sm:text-2xl font-black text-slate-900">Everything You Need To Plan The Perfect Honeymoon</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {tocSections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="group rounded-2xl border border-slate-200/10 bg-[#f8fafc] p-4 text-center transition hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/5">
                <span className="text-xs font-semibold text-slate-700 group-hover:text-[#D4AF37]">{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Intro Paragraph */}
      <section className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6 py-12">
        <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)] p-6 sm:p-10 lg:p-14">
          <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Introduction</p>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Discover The Best Honeymoon Destinations For Every Couple</h2>
          <div className="mt-8 space-y-5 text-sm sm:text-base leading-7 sm:leading-8 text-slate-600 max-w-4xl">
            <p>Finding the <strong>best honeymoon destinations</strong> in the world is the first step toward creating memories that will last a lifetime. Whether you dream of overwater villas in the Maldives, sunset cliffside dinners in Santorini, or a romantic Parisian escape along the Seine — the perfect honeymoon is out there, waiting for you.</p>
            <p>At LoveVerse, we have spent hundreds of hours researching and reviewing <strong>luxury honeymoon destinations</strong>, boutique resorts, and hidden romantic getaways across every continent. From the turquoise lagoons of Bora Bora to the snow-capped Alps of Switzerland, our editorial team has curated this definitive guide to the <strong>romantic honeymoon destinations</strong> that truly deliver on their promise of magic.</p>
            <p>This guide goes beyond a simple list. You will find detailed destination breakdowns, month-by-month recommendations, budget guides for every price point, and honest pros and cons for each location. Whether you are planning a $2,000 getaway or a $10,000+ luxury escape, we have tailored recommendations for every type of couple. For those looking specifically for <strong>honeymoon destinations for couples</strong> who want adventure, we cover mountain retreats, cultural cities, and tropical islands alike.</p>
            <p>Our team of travel researchers has independently reviewed over 50 destinations, published more than 100 travel guides, and continuously updates this page with fresh insights. From the best honeymoon destinations in India — including Kashmir, Goa, and Udaipur — to international icons like Paris, Bali, and the Maldives, this is the only guide you will need to plan the honeymoon of your dreams.</p>
            <p>Scroll through our editor's picks, use the interactive filters to find your perfect match, and read real stories from couples who have traveled these destinations before you. Your dream honeymoon starts here.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            {["best honeymoon destinations", "honeymoon destinations for couples", "luxury honeymoon destinations", "romantic honeymoon destinations"].map((kw) => (
              <span key={kw} className="rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-4 py-1.5 text-xs text-slate-500">#{kw.replace(/\s+/g, "")}</span>
            ))}
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* Section: Why Trust LoveVerse */}
      <section className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6 py-4">
        <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)] p-6 sm:p-10 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Why Trust LoveVerse</p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="p-4"><p className="text-3xl font-black text-slate-900">50+</p><p className="mt-2 text-sm text-slate-500">Destinations Independently Reviewed</p></div>
            <div className="p-4"><p className="text-3xl font-black text-slate-900">100+</p><p className="mt-2 text-sm text-slate-500">Travel Guides Published</p></div>
            <div className="p-4"><p className="text-3xl font-black text-slate-900">Updated</p><p className="mt-2 text-sm text-slate-500">Monthly — Fresh Research & Insights</p></div>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* Section 2: Premium Destination Stories — with Load More */}
      <section className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6 space-y-10 py-8">
        <div>
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">LoveVerse Editor's Collection</p>
          <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Premium Honeymoon Destinations</h2>
          <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">Cinematic destination stories edited for couples who want luxury, romance, and unforgettable memories.</p>
        </div>
        <StoryBlocksCarousel stories={storyBlocks} />
      </section>

      <GoldDivider />

      {/* Section 3: Editor's Notes — Adds EEAT */}
      <section className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6 py-4">
        <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-[#F8F5F0] shadow-[0_20px_60px_rgba(15,23,42,0.06)] p-6 sm:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Travel Editor Notes</p>
          <h2 className="mt-4 text-2xl sm:text-3xl font-black text-slate-900">Insights From The LoveVerse Editorial Team</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {editorNotes.map((note) => (
              <div key={note.title} className="p-4 border-l-2 border-[#D4AF37]/40">
                <h3 className="text-base font-bold text-slate-900">{note.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{note.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/about/editorial-team" className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37]">Meet Our Editorial Team →</Link>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* Romantic Quotes Banner */}
      <section className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6 py-4">
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[40px] bg-gradient-to-br from-[#09122C] via-[#0f1b3d] to-[#050912] py-16 px-8 text-center shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_35%)]" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]/70">Romantic Travel</p>
            <blockquote className="mt-6 text-2xl sm:text-3xl lg:text-4xl font-black italic leading-[1.1] text-white">"The best thing to hold onto in life is each other."</blockquote>
            <p className="mt-4 text-sm text-slate-400">— Audrey Hepburn</p>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* Section 4: Cream Background - Featured Destinations Magazine Layout with Premium Labels */}
      <section id="featured" className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6 space-y-10 py-8">
        <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-[#F8F5F0] shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Featured Destinations</p>
          <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>The honeymoon slides every couple wants to explore</h2>
          <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">Cinematic destination features for Maldives, Paris, Santorini, Bali and Switzerland.</p>
          <div className="mt-10 space-y-6">
            <Link href={featuredDestinations[0].href} className="group relative block overflow-hidden rounded-3xl sm:rounded-[40px] bg-slate-950">
              <div className="relative h-80 sm:h-96 lg:h-[500px] overflow-hidden">
                <Image src={featuredDestinations[0].image} alt={featuredDestinations[0].name} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-12">
                <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">{featuredDestinations[0].label}</p>
                <h3 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-black text-white">{featuredDestinations[0].name}</h3>
                <p className="mt-3 max-w-xl text-sm sm:text-base text-slate-200">The world's most iconic overwater villa destination — private luxury, turquoise lagoons, and unforgettable sunsets.</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF37]">Read the guide →</span>
              </div>
            </Link>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {featuredDestinations.slice(1, 3).map((d) => (
                <Link key={d.name} href={d.href} className="group relative block overflow-hidden rounded-3xl sm:rounded-[40px] bg-slate-950">
                  <div className="relative h-64 sm:h-80 overflow-hidden">
                    <Image src={d.image} alt={d.name} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">{d.label}</p>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-black text-white">{d.name}</h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">Read the guide →</span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {featuredDestinations.slice(3, 5).map((d) => (
                <Link key={d.name} href={d.href} className="group relative block overflow-hidden rounded-3xl sm:rounded-[40px] bg-slate-950">
                  <div className="relative h-64 sm:h-80 overflow-hidden">
                    <Image src={d.image} alt={d.name} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">{d.label}</p>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-black text-white">{d.name}</h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">Read the guide →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* Section 5: Dark Navy Gradient - Rankings with Huge Background Typography */}
      <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6 space-y-16 py-8">
        <section id="top-destinations" className="space-y-10">
          <div className="flex flex-col h-full rounded-3xl sm:rounded-[40px] border border-white/10 bg-gradient-to-br from-[#09122C] via-[#0f1b3d] to-[#050912] p-4 sm:p-6 lg:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Top 12 Honeymoon Destinations</p>
            <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-300">A luxury ranking crafted for couples who want to choose a destination that feels cinematic, effortless and unforgettable.</p>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
              {rankings.map((item) => (
                <div key={item.name} className="relative w-full min-w-0 overflow-hidden">
                  <div className="relative flex flex-col h-full rounded-3xl sm:rounded-[40px] border border-white/10 bg-gradient-to-br from-[#09122C]/80 via-[#0f1b3d]/80 to-[#050912]/80 p-6 sm:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] overflow-hidden">
                    {/* Huge background typography for luxury magazine feel */}
                    <span className="absolute -right-4 -top-8 leading-none font-black select-none pointer-events-none" style={{ fontSize: "clamp(100px, 18vw, 180px)", opacity: 0.05, color: "#D4AF37", lineHeight: 1 }}>
                      #{String(item.rank).padStart(2, "0")}
                    </span>
                    {/* Also keep the smaller one visible */}
                    <span className="absolute -right-6 -bottom-6 leading-none font-black select-none pointer-events-none" style={{ fontSize: "clamp(60px, 10vw, 100px)", opacity: 0.03, color: "#D4AF37", lineHeight: 1 }}>
                      {String(item.rank).padStart(2, "0")}
                    </span>
                    <h3 className="relative text-2xl sm:text-3xl lg:text-4xl leading-tight break-words font-black text-white">
                      <span className="text-[#D4AF37] mr-2">#{item.rank}</span>
                      {item.name}
                    </h3>
                    <p className="relative mt-2 text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">{item.style}</p>
                    <p className="relative mt-3 text-sm sm:text-base text-slate-300">{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-8">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Detailed Destination Breakdown</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900">Explore the top honeymoon spots in depth</h2>
            <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">A closer look at the destinations that offer the most unforgettable honeymoon experiences.</p>
            <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
              {detailedBreakdown.map((d) => (
                <div key={d.name} className="group overflow-visible rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(15,23,42,0.12)]">
                  <div className="relative h-48 sm:h-64 overflow-hidden"><Image src={d.image} alt={d.alt} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" /></div>
                  <div className="p-4 sm:p-6">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900">{d.name}</h3>
                    <p className="mt-4 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-600">{d.highlight}</p>
                    <div className="mt-6 space-y-3 text-xs sm:text-sm text-slate-500">
                      <p><span className="font-semibold text-slate-900">Best for:</span> {d.bestFor}</p>
                      <p><span className="font-semibold text-slate-900">Peak season:</span> {d.season}</p>
                    </div>
                    <Link href={d.href} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09122C] transition hover:bg-[#e0c96d]">Learn more <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Section 6: Pros & Cons — Rendered */}
        <section id="pros-cons" className="space-y-10">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Pros & Cons</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Quick honeymoon destination strengths and trade-offs</h2>
            <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">Every destination has its magic and its trade-offs. Here's what to consider before you book.</p>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-2">
              {prosCons.map((item) => (
                <div key={item.name} className="rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-white p-4 sm:p-6 lg:p-8 shadow-[0_10px_40px_rgba(15,23,42,0.04)]">
                  <h3 className="text-lg sm:text-2xl lg:text-3xl font-black text-slate-900">{item.name}</h3>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-green-600">Pros</p>
                      <ul className="mt-4 space-y-3 text-xs sm:text-sm text-slate-700">{item.pros.map((pro) => (<li key={pro} className="flex items-center gap-2"><span className="text-green-500">✓</span> {pro}</li>))}</ul>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-red-500">Cons</p>
                      <ul className="mt-4 space-y-3 text-xs sm:text-sm text-slate-700">{item.cons.map((con) => (<li key={con} className="flex items-center gap-2"><span className="text-red-400">✗</span> {con}</li>))}</ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Honeymoon Planning Guide */}
        <section id="planning-guide" className="space-y-10">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Honeymoon Planning Guide</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>How To Choose The Perfect Honeymoon Destination</h2>
            <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">Follow these five steps to find a destination that matches your budget, season, travel style and expectations.</p>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
              {planningGuideSteps.map((step) => (
                <div key={step.step} className="rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-[#f8fafc] p-4 sm:p-6 lg:p-8 text-center transition hover:-translate-y-1">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37] text-xl font-black text-[#09122C]">{step.step}</div>
                  <h3 className="mt-4 text-base sm:text-lg font-black text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-xs sm:text-sm leading-6 text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Common Mistakes Section */}
        <section className="space-y-10">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-[#F8F5F0] shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Common Mistakes</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Honeymoon Planning Mistakes To Avoid</h2>
            <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">Don't let simple mistakes derail your dream honeymoon. Here are the most common pitfalls and how to avoid them.</p>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
              {commonMistakes.map((mistake) => (
                <div key={mistake.title} className="rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-white p-4 sm:p-6 lg:p-8 shadow-[0_10px_40px_rgba(15,23,42,0.04)] flex gap-4 items-start">
                  <span className="text-3xl flex-shrink-0">{mistake.icon}</span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900">{mistake.title}</h3>
                    <p className="mt-3 text-xs sm:text-sm leading-6 text-slate-600">{mistake.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Best Honeymoon By Budget (Expanded) & Couple Type */}
        <section className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Honeymoon By Budget</p>
          <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Choose A Honeymoon Budget That Works For You</h2>
          <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">From budget-friendly escapes to ultra-luxury retreats, find the perfect destination for your price range.</p>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {budgetSections.map((item) => (
              <Link key={item.title} href={item.href} className="rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-slate-50 p-4 sm:p-6 lg:p-8 transition hover:-translate-y-1 hover:bg-[#D4AF37]/5">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900">{item.title}</h3>
                <p className="mt-4 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-600">{item.description}</p>
              </Link>
            ))}
          </div>
          <div className="mt-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">By Couple Type</p>
            <h3 className="mt-4 text-xl sm:text-3xl font-black text-slate-900">Find Your Honeymoon Style</h3>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {coupleTypeSections.map((item) => (
                <Link key={item.title} href={item.href} className="rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-[#09122C] p-4 sm:p-6 lg:p-8 text-white transition hover:-translate-y-1 hover:bg-[#0d1730]">
                  <h4 className="text-base sm:text-lg font-black">{item.title}</h4>
                  <p className="mt-3 text-xs sm:text-sm leading-6 text-slate-300">{item.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Section 7: Cream - Month Guide (Compact) */}
        <section id="months" className="space-y-10">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-[#F8F5F0] shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Best Honeymoon Destinations By Month</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Month-by-month honeymoon inspiration for every season</h2>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-2">
              {monthSections.map((month) => (
                <article key={month.id} className="rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-white p-4 sm:p-6 lg:p-8 text-slate-900 shadow-[0_10px_40px_rgba(15,23,42,0.04)]">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl leading-tight break-words font-black">{month.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">{month.subtitle}</p>
                  <p className="mt-4 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-600">{month.summary}</p>
                  <Link href={`/travel/honeymoon-destinations?month=${month.id}`} className="mt-4 inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#D4AF37]">Read Guide →</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Section 8: Dark Navy Gradient - Country Guide with Images */}
        <section id="country" className="space-y-10">
          <div className="rounded-3xl sm:rounded-[40px] border border-white/10 bg-gradient-to-br from-[#09122C] via-[#0f1b3d] to-[#050912] p-4 sm:p-6 lg:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Best Honeymoon Destinations By Country</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-white">The most searched countries for luxury honeymoon travel</h2>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-2">
              {countrySections.map((c) => (
                <article key={c.id} className="group overflow-hidden rounded-3xl sm:rounded-4xl border border-white/10 bg-gradient-to-br from-[#09122C]/80 via-[#0f1b3d]/80 to-[#050912]/80 transition hover:-translate-y-1">
                  <div className="relative h-48 sm:h-56 overflow-hidden">
                    <Image src={c.image} alt={c.title} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-[#09122C]/90 via-[#09122C]/20 to-transparent" />
                  </div>
                  <div className="p-4 sm:p-6 lg:p-8">
                    <h3 className="text-lg sm:text-2xl lg:text-3xl font-black text-white">{c.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">{c.subtitle}</p>
                    <p className="mt-4 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-300">{c.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Travel Checklist */}
        <section className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Travel Checklist</p>
          <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Honeymoon Planning Checklist</h2>
          <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">Everything you need to prepare before your dream honeymoon.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {travelChecklist.map((item) => (
              <div key={item.item} className="flex items-center gap-3 rounded-2xl border border-slate-200/10 bg-[#f8fafc] p-4">
                <span className="text-xl">{item.icon}</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-700">{item.item}</span>
              </div>
            ))}
          </div>
        </section>

        <GoldDivider />

        {/* Section 9: White - Comparisons */}
        <section id="compare" className="space-y-10">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Comparison Pages</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Brand-new honeymoon matchups built for search intent</h2>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
              {comparisonPages.map((page) => (
                <Link key={page.title} href={page.href} className="group rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-[#09122C] p-4 sm:p-6 lg:p-8 text-white transition hover:-translate-y-1 hover:bg-[#0d1730]">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Compare</p>
                  <h3 className="mt-4 text-lg sm:text-2xl lg:text-3xl font-black">{page.title}</h3>
                  <p className="mt-4 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-300">{page.summary}</p>
                  <span className="mt-6 inline-flex text-xs sm:text-sm font-semibold text-[#D4AF37]">Read the comparison →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        <section id="ugc" className="space-y-10">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Real Couple Experiences</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Honeymoon quotes from real couples who traveled together</h2>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
              {userStories.map((story) => (
                <div key={story.authors} className="rounded-4xl border border-slate-200/10 bg-[#09122C] p-8 text-white">
                  <p className="text-xl leading-8 text-slate-200">"{story.quote}"</p>
                  <div className="mt-6 flex items-center justify-between text-sm text-slate-400"><span>{story.authors}</span><span>{'\u2605'.repeat(story.rating)}</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldDivider />

        <InteractiveFilterSection destinations={destinations} additionalDeepDives={additionalDeepDives} destinationTagMap={destinationTagMap} filterTags={filterTags} />

        <GoldDivider />

        <section id="table" className="space-y-10">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Rich Honeymoon Tables</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Snapshot the best honeymoon destinations at a glance</h2>
            <div className="mt-10 overflow-x-auto rounded-3xl sm:rounded-4xl border border-slate-200/10">
              <table className="min-w-full table-auto border-collapse text-left">
                <thead className="bg-[#f8fafc]">
                  <tr><th className="px-3 sm:px-6 py-3 sm:py-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Destination</th><th className="px-3 sm:px-6 py-3 sm:py-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Budget (INR + USD)</th><th className="px-3 sm:px-6 py-3 sm:py-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Flights</th><th className="px-3 sm:px-6 py-3 sm:py-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Hotels</th><th className="px-3 sm:px-6 py-3 sm:py-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Luxury</th></tr>
                </thead>
                <tbody>{richTable.map((row) => (<tr key={row.destination} className="border-t border-slate-200"><td className="px-3 sm:px-6 py-3 sm:py-5 text-xs sm:text-sm font-semibold text-slate-900">{row.destination}</td><td className="px-3 sm:px-6 py-3 sm:py-5 text-xs sm:text-sm text-slate-600">{row.budget}</td><td className="px-3 sm:px-6 py-3 sm:py-5 text-xs sm:text-sm text-slate-600">{row.flights}</td><td className="px-3 sm:px-6 py-3 sm:py-5 text-xs sm:text-sm text-slate-600">{row.hotels}</td><td className="px-3 sm:px-6 py-3 sm:py-5 text-xs sm:text-sm text-slate-600">{row.luxury}</td></tr>))}</tbody>
              </table>
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* Section: Stats */}
        <section className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">{stats.map((stat) => (<div key={stat.label} className="rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-[#F8F5F0] p-4 sm:p-6 lg:p-8 text-center"><p className="text-lg sm:text-xl lg:text-2xl font-black tracking-tighter text-[#D4AF37]">{stat.value}</p><p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.35em] text-slate-500">{stat.label}</p></div>))}</div>
        </section>

        <GoldDivider />

        {/* Cinematic Full-Width Banner Before FAQ */}
        <section className="rounded-3xl sm:rounded-[40px] border border-white/10 bg-gradient-to-br from-[#09122C] via-[#0f1b3d] to-[#050912] py-20 px-6 sm:py-28 text-center shadow-[0_40px_120px_rgba(0,0,0,0.3)] relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(212,175,55,0.12), transparent 50%)" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.08), transparent 65%)" }} />
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "url('data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22%20fill%3D%22%23D4AF37%22%2F%3E%3C%2Fsvg%3E')" }} />
          <div className="relative mx-auto max-w-4xl">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]/70">LoveVerse Editorial</p>
            <blockquote className="mt-8 text-3xl sm:text-5xl lg:text-6xl font-black italic leading-[1.08] text-white" style={{ fontFamily: "var(--font-playfair), serif" }}>
              "A honeymoon is not a trip."
            </blockquote>
            <p className="mt-6 text-xl sm:text-2xl lg:text-3xl font-light italic leading-relaxed text-[#f4ede7]/80">
              It is the first chapter of your married life.
            </p>
            <p className="mt-8 max-w-2xl mx-auto text-sm sm:text-base text-slate-400 leading-relaxed">
              Every destination in this guide has been chosen to help you begin that chapter in the most beautiful way possible.
            </p>
          </div>
        </section>

        <GoldDivider />

        {/* Related Guides Section */}
        <section className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Related Guides</p>
          <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Continue Planning Your Perfect Romantic Getaway</h2>
          <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">Explore more guides for couples who love to travel together.</p>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedGuides.map((guide) => (
              <Link key={guide.title} href={guide.href} className="group rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-gradient-to-br from-[#09122C] via-[#0f1b3d] to-[#050912] p-4 sm:p-6 lg:p-8 text-white transition hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,23,42,0.15)]">
                <h3 className="text-base sm:text-lg lg:text-xl font-black group-hover:text-[#D4AF37] transition-colors">{guide.title}</h3>
                <p className="mt-3 text-xs sm:text-sm leading-6 text-slate-300">{guide.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37]">Explore →</span>
              </Link>
            ))}
          </div>
        </section>

        <GoldDivider />

        {/* CTA Banner */}
        <section className="rounded-3xl sm:rounded-[40px] border border-white/10 bg-gradient-to-br from-[#09122C] via-[#0f1b3d] to-[#050912] p-6 sm:p-10 lg:p-16 text-center shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-[-0.06em] text-white">Ready To Plan The Honeymoon Of Your Dreams?</h2>
          <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-8 text-slate-300">Discover the perfect destination, design your luxury experience, and step into a honeymoon that feels curated, cinematic, and unforgettable.</p>
          <Link href="/travel/honeymoon-destinations" className="mt-8 sm:mt-10 inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full bg-[#D4AF37] px-6 sm:px-8 lg:px-10 py-2 sm:py-3 lg:py-4 text-xs sm:text-sm font-semibold text-[#09122C] shadow-[0_24px_90px_rgba(212,175,55,0.3)] transition hover:bg-[#e0c96d]">Explore Guides →</Link>
        </section>

        <GoldDivider />

        <section className="space-y-4 sm:space-y-6 rounded-3xl sm:rounded-[40px] bg-[#09122C] p-6 sm:p-8 lg:p-12 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Editorial</p>
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-300 sm:flex-row sm:gap-4 lg:gap-8">
            <span>LOVEVERSE EDITORIAL</span><span>Updated June 2026</span><span>24 min read</span><span>Travel Guide</span>
          </div>
        </section>

        <GoldDivider />

        {/* Section: FAQ */}
        <section id="faq" className="space-y-10">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white shadow-[0_30px_70px_rgba(15,23,42,0.08)] p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Frequently Asked Questions</p>
            <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>Everything you need to know about honeymoon destinations</h2>
            <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">{expandedFaq.map(([q, a]) => (<div key={q} className="rounded-2xl sm:rounded-3xl lg:rounded-4xl border border-slate-200/10 bg-[#f8fafc] p-4 sm:p-5 lg:p-6 text-left"><h3 className="text-base sm:text-lg lg:text-xl font-semibold text-slate-900">{q}</h3><p className="mt-3 text-xs sm:text-sm text-slate-600">{a}</p></div>))}</div>
          </div>
        </section>
      </div>

      <script dangerouslySetInnerHTML={{ __html: `(function(){const p=document.getElementById('reading-progress');if(!p)return;const u=()=>{const s=document.documentElement.scrollTop||document.body.scrollTop,h=document.documentElement.scrollHeight-document.documentElement.clientHeight;p.style.transform='scaleX('+(h>0?Math.min(1,Math.max(0,s/h)):0)+')'};document.addEventListener('scroll',u,{passive:true});u()})()` }} />
    </main>
  );
}