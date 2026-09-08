const pageUrl = "https://www.myloveverse.com/travel/best-honeymoon-destinations";

import Link from "next/link";
import Script from "next/script";
import { SmartImage } from "@/components/ui/SmartImage"
import { getSEOTitle } from '@/lib/seo-utils';;
import { Metadata } from "next";
import {
  Heart, Sparkles, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, ArrowRight, Mountain, Building2, Sailboat,
  BookOpen, MapPin, Compass, Sun, Camera, Globe, Users, Clock,
  CheckCircle, Star, Award, TrendingUp
} from "lucide-react";
import InteractiveFilterSection from "./InteractiveFilterSection";
import StoryBlocksCarousel from "@/components/travel/StoryBlocksCarousel";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
  description: "Discover the world's most romantic honeymoon destinations for couples. Expert guide to Maldives, Paris, Bali, Santorini, Switzerland and more — with budget tips, season guides and comparison tools.",
  keywords: [
    "best honeymoon destinations",
    "luxury honeymoon destinations",
    "honeymoon destinations for couples",
    "romantic honeymoon destinations",
    "best honeymoon places",
    "honeymoon travel guide",
    "best honeymoon destinations in the world",
    "Maldives honeymoon",
    "Paris honeymoon",
    "Bali honeymoon",
    "Santorini honeymoon",
    "LoveVerse",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Best Honeymoon Destinations In The World 2026",
    description: "Discover the world's most romantic honeymoon destinations for couples — from Maldives to Paris, expert travel guides and comparison tools.",
    url: "https://www.myloveverse.com/travel/best-honeymoon-destinations",
    siteName: "LoveVerse",
    type: "website",
    images: [{ url: "https://www.myloveverse.com/images/travel/honeymoon-destinations-cover.jpg", width: 1200, height: 630, alt: "Best Honeymoon Destinations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
    description: "Expert guide to the world's most romantic honeymoon destinations for couples.",
    images: ["https://www.myloveverse.com/images/travel/honeymoon-destinations-cover.jpg"],
  },
  robots: { index: true, follow: true },
  authors: [{ name: "LoveVerse Travel Team" }],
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
  { name: "Paris", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200", alt: "Paris honeymoon destination", href: "/travel/honeymoon-destinations/paris-honeymoon-guide", highlight: "Iconic city romance with Seine-side suites and Michelin dining.", description: "Paris offers a honeymoon filled with intimate river cruises, art-filled afternoons and candlelit dinners.", bestFor: "Cultural couples", season: "Spring & autumn" },
  { name: "Santorini", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", alt: "Santorini honeymoon destination", href: "/travel/honeymoon-destinations/santorini-honeymoon-guide", highlight: "Sunset cliffs, whitewashed villas and Aegean magic.", description: "Santorini brings dramatic sunset moments, cliffside suites with private plunge pools.", bestFor: "Scenic seaside romance", season: "Late spring & early autumn" },
  { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", alt: "Bali honeymoon destination", href: "/travel/honeymoon-destinations/bali-honeymoon-guide", highlight: "Beach temples, private villas and wellness retreats.", description: "Bali blends luxury villas, private yoga sessions and cultural ceremonies.", bestFor: "Balanced adventure & relaxation", season: "May to September" },
];

const additionalDestinations = destinations.slice(6);

const additionalDeepDives = [
  { name: "Goa", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200", alt: "Goa honeymoon destination", href: "/travel/honeymoon-destinations/goa-honeymoon-guide", description: "Goa pairs golden beaches with boutique resorts, coastal dining and a spirited nightlife." },
  { name: "Kashmir", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg", alt: "Kashmir honeymoon destination", href: "/travel/honeymoon-destinations/kashmir-honeymoon-guide", description: "Kashmir offers mountain-houseboat romance, flower-scented gardens and snow-dusted adventures." },
  { name: "Udaipur", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur honeymoon destination", href: "/travel/honeymoon-destinations/udaipur-honeymoon-guide", description: "Udaipur feels like a fairy-tale honeymoon with palace hotels and heritage dining." },
  { name: "Andaman Islands", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941518/nopparuj-lamaikul-5rRWneZHerU-unsplash_na1jbe.jpg", alt: "Andaman Islands honeymoon destination", href: "/travel/romantic-destinations/andaman-islands-for-couples", description: "The Andaman Islands delight couples with white-sand beaches and secluded luxury resorts." },
];

const monthSections = [
  { id: "july", title: "Best Honeymoon Destinations In July", subtitle: "The best summer romance escapes for sun, sea and soft evenings.", highlights: ["Maldives overwater luxury", "Santorini sunsets with cooler evenings", "Bali beach and cultural rhythms"], summary: "July is one of the most exciting months for honeymoon planning, offering warm destinations and exclusive European escapes." },
  { id: "august", title: "Best Honeymoon Destinations In August", subtitle: "Top picks for late-summer luxury and sun-soaked romance.", highlights: ["Switzerland alpine beauty", "Bora Bora private lagoons", "Udaipur royal palaces"], summary: "August extends summer with luxury mountain air, island calm, and intimate cultural stops." },
  { id: "september", title: "Best Honeymoon Destinations In September", subtitle: "The ideal month for quieter crowds and softer light.", highlights: ["Santorini's golden glow", "Paris autumn alleys", "Bali rice terrace privacy"], summary: "September is the honeymoon sweet spot: fewer tourists and perfectly balanced destinations." },
  { id: "october", title: "Best Honeymoon Destinations In October", subtitle: "Dreamy escapes for post-peak luxury and warm autumn romance.", highlights: ["Switzerland crisp elegance", "Maldives calm lagoons", "Paris cozy cafe culture"], summary: "October offers clear skies without the crowds." },
  { id: "november", title: "Best Honeymoon Destinations In November", subtitle: "Warm-weather luxury and destination variety for honeymooners.", highlights: ["Bali sunsets and spa rituals", "Maldives calm luxury", "India's gentle winter season"], summary: "November is excellent for warm-weather honeymoons with private resort time." },
  { id: "december", title: "Best Honeymoon Destinations In December", subtitle: "Magic escapes for festive romance and winter honeymoon glow.", highlights: ["Switzerland snow-capped luxury", "Bora Bora overwater romance", "Paris holiday sparkle"], summary: "December transforms a honeymoon into a cinematic celebration." },
];

const countrySections = [
  { id: "india", title: "Best Honeymoon Destinations In India", subtitle: "A passionate collection of Indian destinations made for love.", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200", description: "India offers mountain houseboats, palace stays, island resorts and tea garden escapes." },
  { id: "europe", title: "Best Honeymoon Destinations In Europe", subtitle: "Classic romance, seaside elegance and alpine escapes.", image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1200", description: "Europe defines honeymoon romance with cities like Paris and islands like Santorini." },
  { id: "asia", title: "Best Honeymoon Destinations In Asia", subtitle: "Tropical temples, luxury beaches, and culture-rich escapes.", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", description: "Asia offers intimate beach villas in Bali and dramatic clifftop resorts." },
  { id: "greece", title: "Best Honeymoon Destinations In Greece", subtitle: "Whitewashed islands, dramatic sunsets, and Mediterranean romance.", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", description: "Greece is a honeymoon haven with iconic sunsets, cliffside suites and private cruises." },
  { id: "italy", title: "Best Honeymoon Destinations In Italy", subtitle: "Italian honeymoon charm with historic cities and lakeside luxury.", image: "https://images.unsplash.com/photo-1534445867742-43195f401b6c?q=80&w=1200", description: "Italy is built for romantic honeymoons, from Rome to the Amalfi Coast." },
  { id: "thailand", title: "Best Honeymoon Destinations In Thailand", subtitle: "Beachfront luxury, jungle resorts and island serenity.", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1200", description: "Thailand offers affordable luxury with world-class hospitality and private island resorts." },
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

const richTable = [
  { destination: "Maldives", budget: "\u20B93,40,000 - \u20B921,25,000 ($4,000 - $25,000+)", flights: "High", hotels: "Overwater villas & private resorts", luxury: "Yes" },
  { destination: "Paris", budget: "\u20B92,55,000 - \u20B912,75,000 ($3,000 - $15,000+)", flights: "Moderate", hotels: "Boutique city hotels", luxury: "Yes" },
  { destination: "Bali", budget: "\u20B91,70,000 - \u20B98,50,000 ($2,000 - $10,000+)", flights: "Moderate", hotels: "Private villas & wellness retreats", luxury: "Yes" },
  { destination: "Santorini", budget: "\u20B92,98,000 - \u20B915,30,000 ($3,500 - $18,000+)", flights: "Moderate", hotels: "Cliffside suites", luxury: "Yes" },
  { destination: "Switzerland", budget: "\u20B94,25,000 - \u20B917,00,000 ($5,000 - $20,000+)", flights: "Moderate", hotels: "Alpine chalets", luxury: "Yes" },
  { destination: "Goa", budget: "\u20B980,000 - \u20B98,00,000 ($950 - $9,500)", flights: "Low", hotels: "Beachfront resorts", luxury: "Yes" },
];

const prosCons = [
  { name: "Maldives", pros: ["Luxury", "Privacy", "Turquoise lagoons"], cons: ["Expensive", "Remote transfers", "Limited nightlife"] },
  { name: "Paris", pros: ["City romance", "Fine dining", "Iconic scenery"], cons: ["Crowds", "Seasonal pricing", "Busy streets"] },
  { name: "Bali", pros: ["Value", "Culture", "Beach wellness"], cons: ["Humidity", "Travel time", "Seasonal rain"] },
  { name: "Santorini", pros: ["Sunsets", "Cliffside luxury", "Mediterranean charm"], cons: ["Peak crowds", "Steep steps", "Higher resort costs"] },
  { name: "Switzerland", pros: ["Alpine beauty", "Year-round appeal", "Luxury chalets"], cons: ["Expensive", "Cold winters", "Crowded resorts"] },
  { name: "Goa", pros: ["Affordable", "Beach culture", "Nightlife"], cons: ["Crowded peak season", "Less pristine", "Monsoon"] },
];

const storyBlocks = [
  { id: "maldives", label: "01", name: "Maldives", headline: "The Ultimate Overwater Villa Fantasy", text: "The Maldives defines honeymoon luxury with crystal lagoons, private deck dinners and villas that float above turquoise water.", highlights: ["Overwater suites with private pools", "Sunset cruises and marine adventures", "Butler service and candlelit dinners"], budget: "\u20B93,40,000 ($4,000) - \u20B921,25,000+ ($25,000+)", months: "November - April", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400", quote: "The sunsets here feel unreal. Every evening was a private show just for us.", quoteAuthor: "Priya & Rahul" },
  { id: "paris", label: "02", name: "Paris", headline: "City Romance For Stylish Couples", text: "Paris is the perfect honeymoon city for intimate museum days, Michelin meals and moonlit Seine walks.", highlights: ["Chic boutique hotels in Le Marais", "Gourmet dinners and wine bars", "Iconic streets and riverboat nights"], budget: "\u20B92,55,000 ($3,000) - \u20B912,75,000+ ($15,000+)", months: "April - June / September - October", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1400", quote: "Paris in autumn feels like the city was designed for lovers.", quoteAuthor: "Aisha & Sameer" },
  { id: "santorini", label: "03", name: "Santorini", headline: "Sunset Rituals On The Caldera", text: "Santorini blends dramatic cliffside views with boutique hotels and endless golden-hour moments.", highlights: ["Caldera-view suites and pools", "Private catamaran cruises", "Volcanic wine tasting"], budget: "\u20B92,98,000 ($3,500) - \u20B915,30,000+ ($18,000+)", months: "May - June / September", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1400", quote: "Watching the sunset from our cliffside pool was the most romantic moment.", quoteAuthor: "Emma & James" },
  { id: "switzerland", label: "04", name: "Switzerland", headline: "Alpine Romance In Luxury Chalets", text: "Switzerland is for couples who want crisp mountain air, stunning lakes and elegant chalet escapes.", highlights: ["Luxury mountain lodges", "Scenic rail journeys", "Spa and snow-side dinners"], budget: "\u20B94,25,000 ($5,000) - \u20B917,00,000+ ($20,000+)", months: "June - September / December - March", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400", quote: "The Swiss Alps made us feel like we were in a romance film.", quoteAuthor: "Sarah & David" },
  { id: "bora-bora", label: "05", name: "Bora Bora", headline: "Lagoon Seclusion and Overwater Romance", text: "Bora Bora is the dream of private bungalows, quiet lagoons and personalised resort experiences.", highlights: ["Overwater villas with private decks", "Lagoon snorkeling and private sails", "Intimate in-villa dining"], budget: "\u20B96,80,000 ($8,000) - \u20B934,00,000+ ($40,000+)", months: "May - October", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400", quote: "Waking up to the lagoon beneath our bungalow was pure magic.", quoteAuthor: "Michael & Lisa" },
  { id: "bali", label: "06", name: "Bali", headline: "Tropical Wellness and Cultural Discovery", text: "Bali blends affordable luxury with spiritual wellness, private villas and a lively arts scene.", highlights: ["Private pool villas", "Rice-terrace walks and temples", "Wellness rituals and spa days"], budget: "\u20B91,70,000 ($2,000) - \u20B98,50,000+ ($10,000+)", months: "April - October", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg", quote: "Bali gave us the perfect mix of adventure and relaxation.", quoteAuthor: "Ananya & Vikram" },
  { id: "goa", label: "07", name: "Goa", headline: "Coastal Charm and Laidback Luxury", text: "Goa mixes lively beach culture with quiet boutique resorts.", highlights: ["Beachfront resorts and shacks", "Portuguese history and cuisine", "Sunset cruises"], budget: "\u20B980,000 ($950) - \u20B98,00,000 ($9,500)", months: "November - February", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1400", quote: "Goa's beach shacks and sunset vibes made our honeymoon effortlessly romantic.", quoteAuthor: "Nina & Arjun" },
  { id: "kashmir", label: "08", name: "Kashmir", headline: "Valley Houseboats and Alpine Meadows", text: "Kashmir offers lakeside houseboats, saffron-scented evenings and dramatic mountain scenery.", highlights: ["Shikara rides on Dal Lake", "Meadow walks and mountain vistas", "Heritage stays with local cuisine"], budget: "\u20B91,50,000 ($1,775) - \u20B98,00,000 ($9,500)", months: "April - October", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg", quote: "Our houseboat stay in Kashmir felt like a dream.", quoteAuthor: "Rohan & Meera" },
];

const budgetSections = [
  { title: "Under $2,000", description: "Budget-friendly escapes in Goa, Munnar and Southeast Asian beaches.", href: "/travel/honeymoon-destinations?budget=under-2k" },
  { title: "$2,000 - $5,000", description: "Balanced mid-range for beautiful resorts in Bali and Thailand.", href: "/travel/honeymoon-destinations?budget=2k-5k" },
  { title: "$5,000 - $10,000", description: "Premium honeymoon spots with overwater villas and alpine chalets.", href: "/travel/honeymoon-destinations?budget=5k-10k" },
  { title: "$10,000+", description: "Top-tier luxury in Maldives, Bora Bora and exclusive European retreats.", href: "/travel/honeymoon-destinations?budget=overnight-10k" },
];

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

const masterclassTopics = [
  { icon: Compass, title: "How To Choose The Perfect Honeymoon Destination", desc: "Match your love story with the ideal romantic escape." },
  { icon: MapPin, title: "Best Times To Visit Honeymoon Destinations", desc: "Seasonal guide for peak romance and perfect weather." },
  { icon: Sun, title: "How To Plan A Luxury Honeymoon", desc: "From overwater villas to private dining, craft your dream escape." },
  { icon: Camera, title: "Honeymoon Activities For Couples", desc: "Curated experiences that bring couples closer while traveling." },
  { icon: Globe, title: "Budget Planning For Your Honeymoon", desc: "Affordable destinations that still feel like a million-dollar escape." },
  { icon: Wine, title: "Best Honeymoon Resorts Worldwide", desc: "Where to stay for the most romantic honeymoon experience." },
  { icon: Heart, title: "How To Plan A Surprise Honeymoon", desc: "Step-by-step guide to planning an unforgettable surprise trip." },
];

const faqEntries = [
  { question: "What is the best honeymoon destination?", answer: "It depends on your preferences: Maldives for beaches and overwater luxury, Paris for city romance and cuisine, Switzerland for alpine beauty, Bali for culture and value." },
  { question: "Which honeymoon destination is cheapest?", answer: "Bali, Goa, Munnar and select Southeast Asian islands offer excellent value for money when planned in advance." },
  { question: "How long should a honeymoon be?", answer: "Most couples choose 5-10 days, but it depends on destination and budget. Longer trips allow slower-paced memories." },
  { question: "What is the ideal honeymoon budget?", answer: "Budgets vary widely: under $2,000 for budget trips, $2,000-$5,000 for mid-range, $5,000+ for luxury experiences." },
  { question: "Which honeymoon destination is best in India?", answer: "Kashmir, Manali, Udaipur, Goa and Munnar are top Indian honeymoon spots offering diverse experiences." },
  { question: "Do I need travel insurance for a honeymoon?", answer: "Yes — travel insurance protects against cancellations, medical costs and unexpected delays, especially for international trips." },
  { question: "How early should I book a honeymoon?", answer: "Book flights and premium resorts 4-9 months ahead for peak season travel; 2-4 months may suffice for off-season." },
  { question: "Can we honeymoon on a budget?", answer: "Absolutely — choose off-season travel, local experiences and budget-friendly stays to create a memorable trip." },
];

const footerHubLinks = [
  { category: "Top Destinations", links: [
    { title: "Romantic Destinations", href: "/travel/romantic-destinations" },
    { title: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
    { title: "Proposal Destinations", href: "/travel/proposal-destinations" },
    { title: "Best Romantic Destinations", href: "/travel/best-romantic-destinations" },
    { title: "Best Proposal Destinations", href: "/travel/best-proposal-destinations" },
  ]},
  { category: "Comparisons", links: [
    { title: "Maldives vs Bali", href: "/compare/maldives-vs-bali" },
    { title: "Paris vs Santorini", href: "/compare/paris-vs-santorini" },
    { title: "Goa vs Maldives", href: "/compare/goa-vs-maldives" },
    { title: "Kashmir vs Manali", href: "/compare/kashmir-vs-manali" },
  ]},
  { category: "Travel Resources", links: [
    { title: "Date Ideas", href: "/date-ideas" },
    { title: "Proposal Ideas", href: "/proposal-ideas" },
    { title: "Love Stories", href: "/love-stories" },
    { title: "Travel Date Ideas", href: "/date-ideas/travel-date-ideas" },
    { title: "Love Letter Generator", href: "/love-letter-generator" },
  ]},
  { category: "Inspiration", links: [
    { title: "Love Letters", href: "/love-letters" },
    { title: "Romantic Quotes", href: "/quotes" },
    { title: "Gift Ideas", href: "/gifts" },
    { title: "Luxury Gifts", href: "/gifts/luxury-romantic-gifts" },
    { title: "Proposal Ideas", href: "/proposal-ideas" },
  ]},
];

export default function BestHoneymoonDestinationsPage() {
  const schemas = [
    { "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png" },
    { "@context": "https://schema.org", "@type": "WebSite", name: "LoveVerse", url: "https://www.myloveverse.com" },
    { "@context": "https://schema.org", "@type": "CollectionPage", name: "Best Honeymoon Destinations", description: "The world's most romantic honeymoon destinations.", url: "https://www.myloveverse.com/travel/best-honeymoon-destinations" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Travel", item: "https://www.myloveverse.com/travel" },
      { "@type": "ListItem", position: 3, name: "Best Honeymoon Destinations", item: "https://www.myloveverse.com/travel/best-honeymoon-destinations" },
    ]},
    { "@context": "https://schema.org", "@type": "Article", headline: "Best Honeymoon Destinations In The World 2026", description: "Discover the world's most romantic honeymoon destinations.", author: { "@type": "Organization", name: "LoveVerse" }, publisher: { "@type": "Organization", name: "LoveVerse" }, datePublished: "2026-06-04", dateModified: "2026-06-24" },
    { "@context": "https://schema.org", "@type": "TravelGuide", name: "Best Honeymoon Destinations", description: "A comprehensive travel guide to the world's most romantic honeymoon destinations.", url: "https://www.myloveverse.com/travel/best-honeymoon-destinations" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqEntries.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    { "@context": "https://schema.org", "@type": "ItemList", itemListElement: destinations.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: `https://www.myloveverse.com${d.href}`, name: d.name })) },
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <Script key={i} id={`schema-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

        {/* ─────── HERO ─────── */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <SmartImage
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
              alt="Best Honeymoon Destinations"
              className="object-cover scale-105"
              priority
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,168,31,0.08),transparent_60%)]" />
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px]" />

          <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
              <Sparkles className="w-3 h-3 text-amber-400 md:w-4 md:h-4" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-amber-300/80 md:text-xs font-medium">LoveVerse Travel Guide 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white via-white to-amber-200 bg-clip-text text-transparent">Best Honeymoon</span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">Destinations In The World</span>
            </h1>

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
              Discover the world's most romantic honeymoon destinations for couples. From overwater villas in Maldives to sunset cliffs in Santorini and alpine luxury in Switzerland — Editorial Guides, budget tips and comparison tools for every couple.
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              <Link href="#top-destinations" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(251,168,31,0.3)]">
                <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
                Explore Destinations
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="#faq" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white">
                Browse FAQs
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
              {[
                { value: "50+", label: "Destinations Reviewed" },
                { value: "12", label: "Top Picks" },
                { value: "100+", label: "Travel Guides" },
                { value: "Updated", label: "June 2026" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl md:text-4xl font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/40 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 md:mt-20 flex flex-col items-center animate-bounce">
              <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-amber-400/40 to-transparent" />
            </div>
          </div>
        </section>

        {/* ─────── FEATURED DESTINATIONS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">LoveVerse Editor's Collection</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Premium Honeymoon Destinations</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-3xl mx-auto text-xs md:text-sm text-white/40">Cinematic destination stories edited for couples who want luxury, romance, and unforgettable memories.</p>
          </div>
          <StoryBlocksCarousel stories={storyBlocks} />
        </section>

        {/* ─────── TOP 12 RANKINGS ─────── */}
        <section id="top-destinations" className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Top Rankings</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Top 12 Honeymoon Destinations</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-3xl mx-auto text-xs md:text-sm text-white/40">A luxury ranking crafted for couples who want to choose a destination that feels cinematic, effortless and unforgettable.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {rankings.map((item) => (
              <div key={item.name} className="relative overflow-hidden rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-7 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                <span className="absolute -right-4 -top-4 text-6xl md:text-8xl font-black text-white/[0.03] select-none">#{String(item.rank).padStart(2, "0")}</span>
                <h3 className="text-lg md:text-2xl font-black">
                  <span className="text-amber-400 mr-2">#{item.rank}</span>
                  {item.name}
                </h3>
                <p className="mt-1 text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-400/80 font-medium">{item.style}</p>
                <p className="mt-2 text-xs md:text-sm text-white/50">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─────── DETAILED DESTINATION BREAKDOWN ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Editor's Pick</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Featured Destinations</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {detailedBreakdown.map((d) => (
              <Link key={d.name} href={d.href} className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900">
                <div className="relative h-56 md:h-72 overflow-hidden">
                  <SmartImage
                    src={d.image}
                    alt={d.alt}
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                    aspectRatio="4/3"
                    sizes="(max-width: 1024px) 100vw, 400px"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                  <h3 className="text-xl md:text-2xl font-bold mb-1">{d.name}</h3>
                  <p className="text-xs md:text-sm text-white/50">{d.highlight}</p>
                  <div className="mt-3 flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore Guide <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─────── GEO COMPARISON TABLE ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Quick Comparison</p>
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Honeymoon Destinations At A Glance</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-base border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Destination</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Budget (INR + USD)</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Flights</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Hotels</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Luxury</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {richTable.map((row, i) => (
                  <tr key={row.destination} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80">{row.destination}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-white/70 text-[10px] md:text-sm">{row.budget}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">{row.flights}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-white/70">{row.hotels}</td>
                    <td className="py-2 md:py-3 text-amber-400">{row.luxury}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─────── PROS & CONS ─────── */}
        <section id="pros-cons" className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Pros & Cons</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Quick Destination Strengths & Trade-Offs</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {prosCons.map((item) => (
              <div key={item.name} className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-7">
                <h3 className="text-lg md:text-xl font-bold text-white/80 mb-4">{item.name}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-green-400 font-medium mb-2">Pros</p>
                    <ul className="space-y-1.5">
                      {item.pros.map((pro) => (
                        <li key={pro} className="text-xs md:text-sm text-white/60 flex items-center gap-1.5">
                          <CheckCircle className="w-3 h-3 text-green-400 shrink-0" /> {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-red-400 font-medium mb-2">Cons</p>
                    <ul className="space-y-1.5">
                      {item.cons.map((con) => (
                        <li key={con} className="text-xs md:text-sm text-white/60 flex items-center gap-1.5">
                          <span className="text-red-400 shrink-0">—</span> {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─────── EEAT: WHY TRUST LOVERVERSE ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Why Trust LoveVerse</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Editorially Reviewed Honeymoon Research</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 text-center">
              <p className="text-3xl md:text-4xl font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">50+</p>
              <p className="mt-2 text-xs md:text-sm text-white/50">Destinations Independently Reviewed</p>
            </div>
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 text-center">
              <p className="text-3xl md:text-4xl font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">100+</p>
              <p className="mt-2 text-xs md:text-sm text-white/50">Travel Guides Published</p>
            </div>
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8 text-center">
              <p className="text-3xl md:text-4xl font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">Updated</p>
              <p className="mt-2 text-xs md:text-sm text-white/50">Monthly — Fresh Research & Insights</p>
            </div>
          </div>
        </section>

        {/* ─────── EEAT CONTENT ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">The Love Of Travel</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Why Your Honeymoon Destination Choice Matters</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>Finding the best honeymoon destinations in the world is the first step toward creating memories that will last a lifetime. Whether you dream of overwater villas in the Maldives, sunset cliffside dinners in Santorini, or a romantic Parisian escape along the Seine — the perfect honeymoon is out there, waiting for you.</p>
              <p>At LoveVerse, we have spent hundreds of hours researching and reviewing luxury honeymoon destinations, boutique resorts, and hidden romantic getaways across every continent. From the turquoise lagoons of Bora Bora to the snow-capped Alps of Switzerland, our editorial team has curated this definitive guide.</p>
              <p>This guide goes beyond a simple list. You will find detailed destination breakdowns, month-by-month recommendations, budget guides for every price point, and honest pros and cons. Whether you are planning a $2,000 getaway or a $10,000+ luxury escape, we have tailored recommendations for every type of couple.</p>
              <p>Explore our <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> guide, browse <Link href="/travel/proposal-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal destinations</Link>, read real <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link>, and capture your feelings with our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Letter Generator</Link>.</p>
            </div>
          </div>
        </section>

        {/* ─────── MONTH GUIDE ─────── */}
        <section id="months" className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Month Guide</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Honeymoon Destinations By Month</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {monthSections.map((month) => (
              <div key={month.id} className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
                <h3 className="text-base md:text-xl font-bold text-white/80">{month.title}</h3>
                <p className="mt-1 text-[10px] md:text-xs uppercase tracking-[0.2em] text-amber-400/70">{month.subtitle}</p>
                <p className="mt-3 text-xs md:text-sm text-white/50">{month.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {month.highlights.map((h) => (
                    <span key={h} className="px-2 py-1 rounded-full bg-amber-500/10 text-[8px] md:text-[10px] text-amber-400/80">{h}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─────── COUNTRY GUIDE ─────── */}
        <section id="country" className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Country Guide</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Honeymoon Destinations By Country</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-5">
            {countrySections.map((c) => (
              <div key={c.id} className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-slate-900">
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <SmartImage
                    src={c.image}
                    alt={c.title}
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                    aspectRatio="16/9"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h3 className="text-sm md:text-lg font-bold">{c.title}</h3>
                  <p className="mt-1 text-[10px] md:text-xs uppercase tracking-[0.1em] text-amber-400/70">{c.subtitle}</p>
                  <p className="mt-1 text-[10px] md:text-xs text-white/50 line-clamp-1">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─────── BUDGET & COUPLE TYPE ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Budget Guide</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Choose A Honeymoon Budget That Works For You</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {budgetSections.map((item) => (
              <Link key={item.title} href={item.href} className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6 text-center transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]">
                <h3 className="text-lg md:text-xl font-bold text-white/80">{item.title}</h3>
                <p className="mt-2 text-xs md:text-sm text-white/50">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ─────── COMPARISONS ─────── */}
        <section id="compare" className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Comparisons</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Brand-New Honeymoon Matchups</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {comparisonPages.map((page) => (
              <Link key={page.href} href={page.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]">
                <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-amber-400/70 font-medium mb-1">Compare</p>
                <h3 className="text-sm md:text-lg font-bold text-white/80 group-hover:text-white transition-colors">{page.title}</h3>
                <p className="mt-1 text-xs md:text-sm text-white/50">{page.summary}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">Read Comparison <ArrowRight className="w-3 h-3" /></span>
              </Link>
            ))}
          </div>
        </section>

        {/* ─────── USER STORIES ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Real Couple Stories</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Honeymoon Stories From Real Couples</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-5">
            {userStories.map((story) => (
              <div key={story.authors} className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
                <p className="text-xs md:text-sm text-white/60 italic leading-relaxed">"{story.quote}"</p>
                <div className="mt-4 flex items-center justify-between text-[10px] md:text-xs text-white/40">
                  <span>— {story.authors}</span>
                  <span className="text-amber-400">{'★'.repeat(story.rating)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─────── INTERACTIVE FILTER ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <InteractiveFilterSection destinations={destinations} additionalDeepDives={additionalDeepDives} destinationTagMap={destinationTagMap} filterTags={filterTags} />
        </section>

        {/* ─────── MASTERCLASS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Masterclass</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Honeymoon Planning Masterclass</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
            {masterclassTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <div key={topic.title} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="flex h-9 w-9 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
                      <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-xs md:text-lg font-bold text-white/80 group-hover:text-white transition-colors">{topic.title}</h3>
                      <p className="mt-1 text-[10px] md:text-sm text-white/40 leading-relaxed">{topic.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─────── FAQ ─────── */}
        <section id="faq" className="max-w-6xl mx-auto px-5 py-8 md:py-20 border-t border-white/5">
          <div className="text-center mb-6 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">FAQ</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Frequently Asked Questions</span>
            </h2>
          </div>
          <div className="space-y-3 md:space-y-4">
            {faqEntries.map((faq, index) => (
              <details key={index} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-300 hover:border-amber-500/10 open:bg-white/[0.04]">
                <summary className="flex cursor-pointer items-center justify-between text-xs md:text-lg font-semibold text-white/80 group-open:text-white">
                  <span>{faq.question}</span>
                  <span className="ml-3 md:ml-4 text-base md:text-xl text-amber-400 transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 md:mt-3 text-[10px] md:text-sm leading-6 md:leading-7 text-white/40">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ─────── RELATED GUIDES ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Related Guides</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Continue Planning Your Perfect Romantic Getaway</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {[
              { href: "/travel/best-romantic-destinations", label: "Best Romantic Destinations", icon: Heart },
              { href: "/travel/best-proposal-destinations", label: "Best Proposal Destinations", icon: Gem },
              { href: "/travel/romantic-destinations", label: "Romantic Destinations", icon: Globe },
              { href: "/travel/honeymoon-destinations", label: "Honeymoon Destinations", icon: Ship },
              { href: "/travel/proposal-destinations", label: "Proposal Destinations", icon: PartyPopper },
              { href: "/love-stories", label: "Love Stories", icon: BookOpen },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-5 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                  <h3 className="mt-2 text-xs md:text-sm font-bold text-white/80 group-hover:text-white transition-colors">{item.label}</h3>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ─────── FOOTER INTERLINK HUB ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Explore LoveVerse</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">More Travel Inspiration</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
            {footerHubLinks.map((group) => (
              <div key={group.category}>
                <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-amber-500/80 mb-3 md:mb-5">{group.category}</h3>
                <ul className="space-y-2 md:space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="group inline-flex items-center gap-2 text-xs md:text-base text-white/50 hover:text-amber-400 transition-colors">
                        <span className="w-1 h-1 rounded-full bg-amber-500/30 group-hover:bg-amber-400 transition-colors" />
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─────── CTA ─────── */}
        <section className="pb-32 px-6 lg:px-10">
          <div className="max-w-[1500px] mx-auto">
            <div className="relative overflow-hidden rounded-[50px] bg-gradient-to-br from-amber-500 via-rose-500 to-pink-600 p-10 sm:p-16 lg:p-24">
              <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-white font-black text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.0] tracking-[-2px]">
                  Ready To Plan The
                  <span className="block">Honeymoon Of Your Dreams?</span>
                </h2>
                <p className="mt-8 text-white/80 text-lg sm:text-xl leading-relaxed">
                  Discover the perfect destination, design your luxury experience, and step into a honeymoon that feels curated, cinematic, and unforgettable.
                </p>
                <Link href="/travel/honeymoon-destinations" className="inline-flex mt-10 items-center justify-center h-[64px] px-10 rounded-full bg-white text-[#09122C] font-black hover:scale-105 transition-transform">
                  Explore Guides <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}