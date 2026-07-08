import Link from "next/link";
import Script from "next/script";
import { SmartImage } from "@/components/ui/SmartImage";
import { Metadata } from "next";
import {
  Heart, Sparkles, Gem, Plane, Ship, Wine, PartyPopper,
  ArrowRight, Mountain, Building2, Sailboat,
  BookOpen, MapPin, Compass, Sun, Camera, Globe, Users, Clock,
  CheckCircle, Star, Award, TrendingUp, Diamond
} from "lucide-react";
import InteractiveFilterSection from "./InteractiveFilterSection";
import StoryBlocksCarousel from "@/components/travel/StoryBlocksCarousel";

export const metadata: Metadata = {
  title: "Best Proposal Destinations In The World & India (2026) | LoveVerse",
  description: "Discover the world's most romantic proposal destinations for couples. Expert guide to Maldives, Paris, Bali, Santorini, Switzerland and more — with budget tips, season guides and comparison tools.",
  keywords: [
    "best proposal destinations",
    "proposal destinations",
    "proposal destinations India",
    "romantic places in India for couples",
    "luxury proposal destinations India",
    "romantic proposal destinations",
    "luxury proposal destinations",
    "proposal travel guide",
    "honeymoon places India",
    "destinations for couples",
    "best proposal places",
    "romantic destinations India",
    "international proposal destinations",
    "weekend proposal trips India",
    "proposal planning guide",
    "maldives vs bali proposal",
    "paris vs santorini proposal",
  ],
  alternates: { canonical: "https://myloveverse.com/travel/best-proposal-destinations" },
  openGraph: {
    title: "Best Proposal Destinations In The World & India (2026) | LoveVerse",
    description: "Explore the world's most romantic proposal destinations for couples. From Maldives to Kashmir — luxury escapes for every couple.",
    url: "https://myloveverse.com/travel/best-proposal-destinations",
    siteName: "LoveVerse",
    type: "website",
    images: [{ url: "https://myloveverse.com/images/Proposal-cover.jpg", width: 1200, height: 630, alt: "Best Proposal Destinations" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Proposal Destinations In The World & India (2026) | LoveVerse",
    description: "Discover the world's most romantic proposal destinations — from Maldives to Kashmir.",
    images: ["https://myloveverse.com/images/Proposal-cover.jpg"],
  },
  robots: { index: true, follow: true },
  authors: [{ name: "LoveVerse Travel Team" }],
};

function formatBudget(budget: string): string {
  const usdRanges: Record<string, { inr: string; usd: string }> = {
    "$4,000 - $25,000+": { inr: "₹3,40,000", usd: "$4,000" },
    "$3,000 - $15,000+": { inr: "₹2,55,000", usd: "$3,000" },
    "$3,500 - $18,000+": { inr: "₹2,98,000", usd: "$3,500" },
    "$2,000 - $10,000+": { inr: "₹1,70,000", usd: "$2,000" },
    "$5,000 - $20,000+": { inr: "₹4,25,000", usd: "$5,000" },
    "$8,000 - $40,000+": { inr: "₹6,80,000", usd: "$8,000" },
    "₹80,000 - ₹8,00,000+": { inr: "₹80,000", usd: "$950" },
    "₹1,00,000 - ₹10,00,000+": { inr: "₹1,00,000", usd: "$1,185" },
    "₹1,50,000 - ₹8,00,000+": { inr: "₹1,50,000", usd: "$1,775" },
    "₹1,20,000 - ₹12,00,000+": { inr: "₹1,20,000", usd: "$1,420" },
    "₹90,000 - ₹7,00,000+": { inr: "₹90,000", usd: "$1,065" },
  };
  if (budget in usdRanges) {
    const range = usdRanges[budget];
    if (budget.startsWith("$")) {
      return budget.replace(/^\$[\d,]+/, `${range.inr} (${range.usd})`);
    }
    return budget.replace(/^₹[\d,]+/, `${range.inr} (${range.usd})`);
  }
  return budget;
}

const destinations = [
  { name: "Maldives", score: "10/10", budget: "₹3,40,000 ($4,000) - ₹21,25,000+ ($25,000+)", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200", alt: "Maldives proposal destination for couples", href: "/travel/proposal-destinations/maldives-proposal-guide" },
  { name: "Paris", score: "10/10", budget: "₹2,55,000 ($3,000) - ₹12,75,000+ ($15,000+)", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200", alt: "Paris proposal destination for couples", href: "/travel/proposal-destinations/paris-proposal-guide" },
  { name: "Santorini", score: "10/10", budget: "₹2,98,000 ($3,500) - ₹15,30,000+ ($18,000+)", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", alt: "Santorini proposal destination for couples", href: "/travel/proposal-destinations/santorini-proposal-guide" },
  { name: "Bali", score: "9.8/10", budget: "₹1,70,000 ($2,000) - ₹8,50,000+ ($10,000+)", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", alt: "Bali proposal destination for couples", href: "/travel/proposal-destinations/bali-proposal-guide" },
  { name: "Goa", score: "9.5/10", budget: "₹80,000 ($950) - ₹8,00,000 ($9,500)", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200", alt: "Goa proposal destination for couples", href: "/travel/proposal-destinations/goa-proposal-guide" },
  { name: "Manali", score: "9.8/10", budget: "₹1,00,000 ($1,185) - ₹10,00,000 ($11,850)", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200", alt: "Manali proposal destination for couples", href: "/travel/proposal-destinations/manali-proposal-guide" },
  { name: "Switzerland", score: "9.9/10", budget: "₹4,25,000 ($5,000) - ₹17,00,000+ ($20,000+)", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200", alt: "Switzerland proposal destination for couples", href: "/travel/proposal-destinations/switzerland-proposal-guide" },
  { name: "Bora Bora", score: "9.9/10", budget: "₹6,80,000 ($8,000) - ₹34,00,000+ ($40,000+)", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200", alt: "Bora Bora proposal destination for couples", href: "/travel/proposal-destinations/bora-bora-proposal-guide" },
  { name: "Kashmir", score: "9.6/10", budget: "₹1,50,000 ($1,775) - ₹8,00,000 ($9,500)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780984410/naweedey-XHG0uFAlEGM-unsplash_gc4dnt.jpg", alt: "Kashmir proposal destination for couples", href: "/travel/proposal-destinations/kashmir-proposal-guide" },
  { name: "Udaipur", score: "9.2/10", budget: "₹1,20,000 ($1,420) - ₹12,00,000 ($14,200)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur proposal destination for couples", href: "/travel/proposal-destinations/udaipur-proposal-guide" },
  { name: "Andaman Islands", score: "9.4/10", budget: "₹1,20,000 ($1,420) - ₹8,00,000 ($9,500)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941518/nopparuj-lamaikul-5rRWneZHerU-unsplash_na1jbe.jpg", alt: "Andaman Islands proposal destination for couples", href: "/travel/proposal-destinations/andaman-proposal-guide" },
  { name: "Munnar", score: "9.0/10", budget: "₹90,000 ($1,065) - ₹7,00,000 ($8,300)", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200", alt: "Munnar proposal destination for couples", href: "/travel/proposal-destinations/munnar-proposal-guide" },
];

const indiaDestinations = ["Goa", "Kashmir", "Udaipur", "Andaman Islands", "Munnar", "Manali"];
const internationalDestinations = ["Maldives", "Paris", "Santorini", "Bali", "Switzerland", "Bora Bora"];

const detailedBreakdown = [
  { name: "Maldives", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200", alt: "Maldives proposal destination", href: "/travel/proposal-destinations/maldives-proposal-guide", highlight: "Overwater villas and private deck proposal dinners.", description: "The Maldives offers the ultimate proposal setting with crystal lagoons, private butler service and sunset cruises.", bestFor: "Luxury beach proposals", season: "November - April" },
  { name: "Paris", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200", alt: "Paris proposal destination", href: "/travel/proposal-destinations/paris-proposal-guide", highlight: "Eiffel Tower views, Seine river proposals and Michelin dining.", description: "Paris delivers timeless romance with chic hotels, candlelit dinners and iconic streets made for popping the question.", bestFor: "City romance proposals", season: "Spring & autumn" },
  { name: "Santorini", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", alt: "Santorini proposal destination", href: "/travel/proposal-destinations/santorini-proposal-guide", highlight: "Cliffside sunset proposals with caldera views.", description: "Santorini brings cinematic proposal moments with boutique hotels, private catamaran cruises and endless golden hour light.", bestFor: "Scenic sunset proposals", season: "Late spring & early autumn" },
  { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", alt: "Bali proposal destination", href: "/travel/proposal-destinations/bali-proposal-guide", highlight: "Private pool villas, temple ceremonies and wellness retreats.", description: "Bali blends affordable luxury with spiritual rituals and private villas for couples who want a meaningful proposal setting.", bestFor: "Wellness & culture proposals", season: "April - October" },
  { name: "Switzerland", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200", alt: "Switzerland proposal destination", href: "/travel/proposal-destinations/switzerland-proposal-guide", highlight: "Alpine chalet proposals with lake and mountain views.", description: "Switzerland offers crisp mountain air, scenic rail journeys and elegant chalets perfect for an alpine proposal.", bestFor: "Alpine adventure proposals", season: "June - September / December - March" },
  { name: "Goa", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200", alt: "Goa proposal destination", href: "/travel/proposal-destinations/goa-proposal-guide", highlight: "Sunset beach proposals and boutique coastal resorts.", description: "Goa mixes lively beach culture with quiet boutique resorts for couples seeking a relaxed, sun-soaked proposal experience.", bestFor: "Beachfront proposals", season: "November - February" },
  { name: "Kashmir", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780984410/naweedey-XHG0uFAlEGM-unsplash_gc4dnt.jpg", alt: "Kashmir proposal destination", href: "/travel/proposal-destinations/kashmir-proposal-guide", highlight: "Houseboat proposals and flower-scented garden evenings.", description: "Kashmir offers lakeside houseboats, saffron-scented evenings and dramatic mountain scenery for a truly unique proposal.", bestFor: "Houseboat romance proposals", season: "April - October" },
  { name: "Udaipur", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur proposal destination", href: "/travel/proposal-destinations/udaipur-proposal-guide", highlight: "Palace hotel proposals and sunset lake cruises.", description: "Udaipur delivers regal romance with palace stays, heritage dining and boat rides on shimmering lakes for a fairy-tale proposal.", bestFor: "Royal palace proposals", season: "October - February" },
];

const monthSections = [
  { id: "july", title: "Best Proposal Destinations In July", subtitle: "Summer romance escapes for sun, sea and soft evenings.", highlights: ["Maldives overwater luxury", "Santorini sunsets with cooler evenings", "Bali beach and cultural rhythms"], summary: "July is one of the most exciting months for proposal planning, offering warm, clear destinations and exclusive romantic escapes." },
  { id: "august", title: "Best Proposal Destinations In August", subtitle: "Top picks for late-summer luxury and sun-soaked romance.", highlights: ["Switzerland alpine beauty", "Bora Bora private lagoons", "Udaipur royal palaces"], summary: "August extends summer with luxury mountain air, island calm, and intimate cultural stops for a memorable proposal." },
  { id: "september", title: "Best Proposal Destinations In September", subtitle: "Quieter crowds, softer light, and romantic discovery.", highlights: ["Santorini's golden glow", "Paris autumn alleys", "Bali rice terrace privacy"], summary: "September is the proposal sweet spot: fewer tourists, gentler weather, and perfectly balanced destinations." },
  { id: "october", title: "Best Proposal Destinations In October", subtitle: "Dreamy escapes for post-peak luxury and autumn romance.", highlights: ["Switzerland crisp elegance", "Maldives calm lagoons", "Paris cozy cafe culture"], summary: "October offers clear skies without the crowds — perfect for a proposal in comfort and style." },
  { id: "november", title: "Best Proposal Destinations In November", subtitle: "Warm-weather luxury and destination variety.", highlights: ["Bali sunsets and spa rituals", "Maldives calm luxury", "India's gentle winter season"], summary: "November is excellent for warm-weather proposals with private resort time." },
  { id: "december", title: "Best Proposal Destinations In December", subtitle: "Magic escapes for festive romance and winter proposal glow.", highlights: ["Switzerland snow-capped luxury", "Bora Bora overwater romance", "Paris holiday sparkle"], summary: "December transforms a proposal into a cinematic celebration." },
];

const countrySections = [
  { id: "india", title: "Best Proposal Destinations In India", subtitle: "Palaces, houseboats and mountain escapes made for love.", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200", description: "India offers mountain proposals in Kashmir, palace proposals in Udaipur and beach proposals in Goa." },
  { id: "europe", title: "Best Proposal Destinations In Europe", subtitle: "Classic romance, sunset cliffs and alpine luxury.", image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1200", description: "Europe defines proposal romance with cities like Paris and islands like Santorini." },
  { id: "asia", title: "Best Proposal Destinations In Asia", subtitle: "Tropical temples, luxury beaches, and culture-rich escapes.", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", description: "Asia offers intimate beach proposals in Bali and dramatic clifftop proposals in Thailand." },
  { id: "maldives", title: "Best Proposal Destinations In Maldives", subtitle: "Overwater villas, crystal lagoons and private island luxury.", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200", description: "The Maldives is the world's top proposal destination for overwater villa romance." },
  { id: "greece", title: "Best Proposal Destinations In Greece", subtitle: "Whitewashed islands, dramatic sunsets, and Mediterranean magic.", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", description: "Greece is a proposal haven with iconic sunsets and cliffside suites." },
  { id: "switzerland", title: "Best Proposal Destinations In Switzerland", subtitle: "Alpine chalets, lake views and luxury winter escapes.", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200", description: "Switzerland offers breathtaking mountain proposals with elegant chalets and scenic rail journeys." },
];

const comparisonPages = [
  { title: "Maldives vs Bali Proposal", href: "/compare/maldives-vs-bali", summary: "Compare overwater villa seclusion with island culture and wellness retreats." },
  { title: "Paris vs Santorini Proposal", href: "/compare/paris-vs-santorini", summary: "City romance versus cliffside sunsets for a proposal that fits your mood." },
  { title: "Goa vs Maldives Proposal", href: "/compare/goa-vs-maldives", summary: "Beach culture, value and nightlife versus private island luxury." },
  { title: "Kashmir vs Manali Proposal", href: "/compare/kashmir-vs-manali", summary: "Lakehouse luxury and alpine serenity compared with foothill adventure." },
];
//ah
const featuredDestinations = [
  { name: "Maldives", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400", href: "/travel/proposal-destinations/maldives-proposal-guide", label: "Editor's Pick" },
  { name: "Paris", image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1200", href: "/travel/proposal-destinations/paris-proposal-guide", label: "Most Romantic" },
  { name: "Santorini", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", href: "/travel/proposal-destinations/santorini-proposal-guide", label: "Luxury Escape" },
  { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", href: "/travel/proposal-destinations/bali-proposal-guide", label: "Best Value" },
  { name: "Switzerland", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200", href: "/travel/proposal-destinations/switzerland-proposal-guide", label: "Alpine Dream" },
];

const userStories = [
  { quote: "I proposed on the deck of our overwater villa in Maldives at sunset. The staff decorated everything with flowers and candles. It was perfect.", authors: "Rahul & Priya", rating: 5 },
  { quote: "We chose Paris because it's where we had our first trip together. I proposed at the Louvre at golden hour — absolutely magical.", authors: "Arjun & Neha", rating: 5 },
  { quote: "Our Goa proposal was intimate and playful. A private beach dinner with fairy lights and the sound of waves — I'll never forget it.", authors: "Vikram & Ananya", rating: 5 },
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

const additionalDeepDives = [
  { name: "Goa", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200", alt: "Goa proposal destination", href: "/travel/proposal-destinations/goa-proposal-guide", description: "Goa pairs golden beaches with boutique resorts, coastal dining and a spirited nightlife — ideal for sunset proposal moments." },
  { name: "Kashmir", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780984410/naweedey-XHG0uFAlEGM-unsplash_gc4dnt.jpg", alt: "Kashmir proposal destination", href: "/travel/proposal-destinations/kashmir-proposal-guide", description: "Kashmir offers mountain-houseboat romance and flower-scented proposals for couples seeking quiet luxury." },
  { name: "Udaipur", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur proposal destination", href: "/travel/proposal-destinations/udaipur-proposal-guide", description: "Udaipur feels like a fairy-tale proposal with palace hotels, boat rides on shimmering lakes and heritage dining." },
  { name: "Andaman Islands", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941518/nopparuj-lamaikul-5rRWneZHerU-unsplash_na1jbe.jpg", alt: "Andaman Islands proposal destination", href: "/travel/proposal-destinations/andaman-proposal-guide", description: "The Andaman Islands offer white-sand beaches, coral reefs and secluded luxury resorts for private proposals." },
];

const richTable = [
  { destination: "Maldives", budget: "₹3,40,000 - ₹21,25,000 ($4,000 - $25,000+)", flights: "High", hotels: "Overwater villas & private resorts", luxury: "Yes" },
  { destination: "Paris", budget: "₹2,55,000 - ₹12,75,000 ($3,000 - $15,000+)", flights: "Moderate", hotels: "Boutique city hotels", luxury: "Yes" },
  { destination: "Bali", budget: "₹1,70,000 - ₹8,50,000 ($2,000 - $10,000+)", flights: "Moderate", hotels: "Private villas & wellness retreats", luxury: "Yes" },
  { destination: "Santorini", budget: "₹2,98,000 - ₹15,30,000 ($3,500 - $18,000+)", flights: "Moderate", hotels: "Cliffside suites", luxury: "Yes" },
  { destination: "Switzerland", budget: "₹4,25,000 - ₹17,00,000 ($5,000 - $20,000+)", flights: "Moderate", hotels: "Alpine chalets", luxury: "Yes" },
  { destination: "Goa", budget: "₹80,000 - ₹8,00,000 ($950 - $9,500)", flights: "Low", hotels: "Beachfront resorts", luxury: "Yes" },
];

const prosCons = [
  { name: "Maldives", pros: ["Ultimate luxury", "Total privacy", "Crystal lagoons"], cons: ["Very expensive", "Remote location", "Limited nightlife"] },
  { name: "Paris", pros: ["Iconic romance", "Fine dining", "Cultural depth"], cons: ["Crowds", "High season pricing", "Weather variability"] },
  { name: "Bali", pros: ["Affordable luxury", "Rich culture", "Wellness focus"], cons: ["Humidity", "Rainy season", "Traffic"] },
  { name: "Santorini", pros: ["World-famous sunsets", "Unique architecture", "Wine culture"], cons: ["Peak crowds", "Steep terrain", "Premium pricing"] },
  { name: "Switzerland", pros: ["Alpine grandeur", "Year-round beauty", "Luxury infrastructure"], cons: ["Extremely expensive", "Cold winters", "Crowded ski resorts"] },
  { name: "Goa", pros: ["Budget-friendly", "Relaxed vibe", "Beautiful beaches"], cons: ["Monsoon season", "Crowded in peak", "Less luxury options"] },
];

const storyBlocks = [
  { id: "maldives", label: "01", name: "Maldives", headline: "The Ultimate Overwater Villa Fantasy", text: "The Maldives defines proposal luxury with crystal lagoons, private deck dinners and villas that float above turquoise water.", highlights: ["Overwater suites with private pools", "Sunset cruises and marine adventures", "Butler service and candlelit dinners"], budget: "₹3,40,000 ($4,000) - ₹21,25,000+ ($25,000+)", months: "November - April", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400", quote: "Proposing at sunset in the Maldives felt like stepping into a dream. Every detail was perfect.", quoteAuthor: "Rahul & Priya" },
  { id: "paris", label: "02", name: "Paris", headline: "City Romance For Stylish Couples", text: "Paris is the perfect proposal city for intimate museum days, Michelin meals and moonlit Seine walks.", highlights: ["Chic boutique hotels in Le Marais", "Gourmet dinners and wine bars", "Iconic streets and riverboat nights"], budget: "₹2,55,000 ($3,000) - ₹12,75,000+ ($15,000+)", months: "April - June / September - October", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1400", quote: "I proposed at the Louvre pyramid at golden hour. Paris gave us a memory we'll cherish forever.", quoteAuthor: "Arjun & Neha" },
  { id: "santorini", label: "03", name: "Santorini", headline: "Sunset Rituals On The Caldera", text: "Santorini blends dramatic cliffside views with boutique hotels and endless golden-hour moments.", highlights: ["Caldera-view suites and pools", "Private catamaran cruises", "Volcanic wine tasting"], budget: "₹2,98,000 ($3,500) - ₹15,30,000+ ($18,000+)", months: "May - June / September", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1400", quote: "Dropping to one knee as the sun set over the caldera was the most romantic moment of our lives.", quoteAuthor: "Ananya & Vikram" },
  { id: "switzerland", label: "04", name: "Switzerland", headline: "Alpine Romance In Luxury Chalets", text: "Switzerland is for couples who want crisp mountain air, stunning lakes and elegant chalet proposals.", highlights: ["Luxury mountain lodges", "Scenic rail journeys", "Spa and snow-side dinners"], budget: "₹4,25,000 ($5,000) - ₹17,00,000+ ($20,000+)", months: "June - September / December - March", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400", quote: "Getting engaged overlooking Lake Lucerne was absolutely breathtaking.", quoteAuthor: "Nina & Kabir" },
  { id: "bora-bora", label: "05", name: "Bora Bora", headline: "Lagoon Seclusion and Overwater Romance", text: "Bora Bora is the dream of private bungalows, quiet lagoons and personalised proposal experiences.", highlights: ["Overwater villas with private decks", "Lagoon snorkeling and private sails", "Intimate in-villa dining"], budget: "₹6,80,000 ($8,000) - ₹34,00,000+ ($40,000+)", months: "May - October", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400", quote: "Proposing in Bora Bora with the lagoon beneath our bungalow was pure magic.", quoteAuthor: "Sneha & Rohan" },
  { id: "bali", label: "06", name: "Bali", headline: "Tropical Wellness and Cultural Discovery", text: "Bali blends affordable luxury with spiritual wellness, private villas and a lively arts scene.", highlights: ["Private pool villas", "Rice-terrace walks and temples", "Wellness rituals and spa days"], budget: "₹1,70,000 ($2,000) - ₹8,50,000+ ($10,000+)", months: "April - October", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg", quote: "Bali gave us the perfect mix of adventure and romance for our proposal trip.", quoteAuthor: "Meera & Arjun" },
  { id: "goa", label: "07", name: "Goa", headline: "Coastal Charm and Laidback Luxury", text: "Goa mixes lively beach culture with quiet boutique resorts for relaxed proposal vibes.", highlights: ["Beachfront resorts and shacks", "Portuguese history and cuisine", "Sunset cruises"], budget: "₹80,000 ($950) - ₹8,00,000 ($9,500)", months: "November - February", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1400", quote: "A private dinner on a Goa beach with fairy lights was the perfect setting for my proposal.", quoteAuthor: "Karan & Shreya" },
  { id: "kashmir", label: "08", name: "Kashmir", headline: "Valley Houseboats and Alpine Meadows", text: "Kashmir offers lakeside houseboats, saffron-scented evenings and dramatic mountain scenery.", highlights: ["Shikara rides on Dal Lake", "Meadow walks and mountain vistas", "Heritage stays with local cuisine"], budget: "₹1,50,000 ($1,775) - ₹8,00,000 ($9,500)", months: "April - October", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg", quote: "Proposing on a houseboat in Kashmir with the mountains in the background was unforgettable.", quoteAuthor: "Aditya & Pallavi" },
];

const budgetSections = [
  { title: "Under $2,000", description: "Budget-friendly proposal escapes in Goa, Munnar and Southeast Asian beaches.", href: "/travel/proposal-destinations?budget=under-2k" },
  { title: "$2,000 - $5,000", description: "Balanced mid-range for beautiful resorts in Bali and Thailand.", href: "/travel/proposal-destinations?budget=2k-5k" },
  { title: "$5,000 - $10,000", description: "Premium proposal spots with overwater villas and alpine chalets.", href: "/travel/proposal-destinations?budget=5k-10k" },
  { title: "$10,000+", description: "Top-tier luxury proposals in Maldives, Bora Bora and exclusive European retreats.", href: "/travel/proposal-destinations?budget=overnight-10k" },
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
  { icon: Compass, title: "How To Choose The Perfect Proposal Destination", desc: "Match your love story with the ideal romantic setting for the big question." },
  { icon: MapPin, title: "Best Times To Visit Proposal Destinations", desc: "Seasonal guide for peak romance and perfect weather for proposals." },
  { icon: Sun, title: "How To Plan A Luxury Proposal Trip", desc: "From overwater villas to private dining, craft your dream proposal experience." },
  { icon: Camera, title: "Proposal Photography Tips", desc: "Capture the moment with professional photography tips for every destination." },
  { icon: Globe, title: "Budget Planning For Your Proposal Trip", desc: "Affordable destinations that still feel like a million-dollar proposal." },
  { icon: Wine, title: "Best Proposal Resorts Worldwide", desc: "Where to stay for the most romantic proposal experience." },
  { icon: Heart, title: "How To Plan A Surprise Proposal Trip", desc: "Step-by-step guide to planning an unforgettable surprise proposal." },
];

const faqEntries = [
  { question: "What is the best proposal destination in the world?", answer: "It depends on your preferences: Maldives for overwater luxury, Paris for city romance, Switzerland for alpine charm, Bali for cultural value." },
  { question: "Which proposal destination is cheapest?", answer: "Bali, Goa, Munnar and select Southeast Asian islands offer excellent value for money when planned in advance." },
  { question: "How long should a proposal trip be?", answer: "Most couples plan 5-7 days for a proposal trip with time to celebrate together." },
  { question: "What is the ideal proposal trip budget?", answer: "Budgets vary widely: under $2,000 for budget-friendly, $2,000-$5,000 for mid-range, $5,000+ for luxury proposal experiences." },
  { question: "Which proposal destination is best in India?", answer: "Kashmir, Manali, Udaipur, Goa and Andaman Islands are the top-rated Indian proposal destinations." },
  { question: "Do I need travel insurance for a proposal trip?", answer: "Yes — travel insurance protects against cancellations, medical costs and unexpected delays, especially for international trips." },
  { question: "How early should I book a proposal trip?", answer: "Book flights and premium resorts 4-9 months ahead for peak season travel; 2-4 months may suffice for off-season." },
  { question: "Can I propose on a budget?", answer: "Absolutely — choose off-season travel, local experiences and budget-friendly stays to create a memorable proposal." },
  { question: "Should I hire a proposal planner?", answer: "Many luxury resorts offer complimentary proposal setup services. For complex surprises, consider a local planner." },
  { question: "What should I pack for a proposal trip?", answer: "Pack the ring in your carry-on, versatile clothing, chargers, travel documents and items suited to your destination's weather." },
];

const footerHubLinks = [
  { category: "Top Destinations", links: [
    { title: "Romantic Destinations", href: "/travel/romantic-destinations" },
    { title: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
    { title: "Proposal Destinations", href: "/travel/proposal-destinations" },
    { title: "Best Romantic Destinations", href: "/travel/best-romantic-destinations" },
    { title: "Best Honeymoon Destinations", href: "/travel/best-honeymoon-destinations" },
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

export default function BestProposalDestinationsPage() {
  const schemas = [
    { "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com", logo: "https://myloveverse.com/logo.png" },
    { "@context": "https://schema.org", "@type": "WebSite", name: "LoveVerse", url: "https://myloveverse.com" },
    { "@context": "https://schema.org", "@type": "CollectionPage", name: "Best Proposal Destinations", description: "The world's most romantic proposal destinations.", url: "https://myloveverse.com/travel/best-proposal-destinations" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Travel", item: "https://myloveverse.com/travel" },
      { "@type": "ListItem", position: 3, name: "Best Proposal Destinations", item: "https://myloveverse.com/travel/best-proposal-destinations" },
    ]},
    { "@context": "https://schema.org", "@type": "Article", headline: "Best Proposal Destinations In The World & India (2026)", description: "Discover the world's most romantic proposal destinations.", author: { "@type": "Organization", name: "LoveVerse" }, publisher: { "@type": "Organization", name: "LoveVerse" }, datePublished: "2026-06-04", dateModified: "2026-06-24" },
    { "@context": "https://schema.org", "@type": "TravelGuide", name: "Best Proposal Destinations", description: "A comprehensive travel guide to the world's most romantic proposal destinations.", url: "https://myloveverse.com/travel/best-proposal-destinations" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqEntries.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    { "@context": "https://schema.org", "@type": "ItemList", itemListElement: destinations.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: `https://myloveverse.com${d.href}`, name: d.name })) },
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
              alt="Best Proposal Destinations"
              className="object-cover scale-105"
              priority
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08),transparent_60%)]" />
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px]" />

          <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
              <Sparkles className="w-3 h-3 text-amber-400 md:w-4 md:h-4" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-amber-300/80 md:text-xs font-medium">LoveVerse Travel Guide 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white via-white to-amber-200 bg-clip-text text-transparent">Best Proposal</span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">Destinations In The World</span>
            </h1>

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
              Discover the world's most romantic proposal destinations for couples. From overwater villas in Maldives to sunset cliffs in Santorini and alpine luxury in Switzerland — expert guides, budget tips and comparison tools for every couple planning the perfect proposal.
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              <Link href="#top-destinations" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(251,168,31,0.3)]">
                <Diamond className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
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
        <section className="max-w-7xl mx-auto px-5 py-12 md:py-20">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">LoveVerse Editor's Collection</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Premium Proposal Destinations</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-3xl mx-auto text-xs md:text-sm text-white/40">Cinematic destination stories edited for couples planning the perfect proposal.</p>
          </div>
          <StoryBlocksCarousel stories={storyBlocks} />
        </section>

        {/* ─────── TOP 12 RANKINGS ─────── */}
        <section id="top-destinations" className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Top Rankings</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Top 12 Proposal Destinations</span>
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
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Editor's Pick</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Featured Proposal Destinations</span>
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

        {/* ─────── QUICK COMPARISON TABLE ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Quick Comparison</p>
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Proposal Destinations At A Glance</span>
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
        <section id="pros-cons" className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Expert-Reviewed Proposal Research</span>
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
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">The Moment Matters</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Why Your Proposal Destination Choice Matters</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>Finding the best proposal destinations in the world is the first step toward creating a moment that will last a lifetime. Whether you dream of an overwater villa proposal in the Maldives, a sunset cliffside question in Santorini, or a romantic Parisian surprise along the Seine — the perfect setting is out there, waiting for you.</p>
              <p>At LoveVerse, we have spent hundreds of hours researching and reviewing luxury proposal destinations, boutique resorts, and hidden romantic getaways across every continent. From the turquoise lagoons of Bora Bora to the snow-capped Alps of Switzerland, our editorial team has curated this definitive guide for couples planning the perfect proposal.</p>
              <p>This guide goes beyond a simple list. You will find detailed destination breakdowns, month-by-month recommendations, budget guides for every price point, and honest pros and cons. Whether you are planning a $2,000 getaway or a $10,000+ luxury escape, we have tailored recommendations for every type of couple.</p>
              <p>Explore our <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> guide, browse <Link href="/travel/honeymoon-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">honeymoon destinations</Link>, read real <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal stories</Link>, and capture your feelings with our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Letter Generator</Link>.</p>
            </div>
          </div>
        </section>

        {/* ─────── MONTH GUIDE ─────── */}
        <section id="months" className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Month Guide</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Proposal Destinations By Month</span>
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
        <section id="country" className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Country Guide</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Proposal Destinations By Country</span>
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

        {/* ─────── BUDGET ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Budget Guide</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Choose A Proposal Budget That Works For You</span>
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
        <section id="compare" className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Comparisons</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Proposal Destination Matchups</span>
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
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Real Couple Stories</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Proposal Stories From Real Couples</span>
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
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <InteractiveFilterSection destinations={destinations} additionalDeepDives={additionalDeepDives} destinationTagMap={destinationTagMap} filterTags={filterTags} />
        </section>

        {/* ─────── MASTERCLASS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Masterclass</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Proposal Planning Masterclass</span>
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
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Related Guides</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Continue Planning Your Perfect Proposal</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {[
              { href: "/travel/best-romantic-destinations", label: "Best Romantic Destinations", icon: Heart },
              { href: "/travel/best-honeymoon-destinations", label: "Best Honeymoon Destinations", icon: Gem },
              { href: "/travel/romantic-destinations", label: "Romantic Destinations", icon: Globe },
              { href: "/travel/honeymoon-destinations", label: "Honeymoon Destinations", icon: Ship },
              { href: "/travel/proposal-destinations", label: "Proposal Destinations", icon: PartyPopper },
              { href: "/proposal-ideas", label: "Proposal Ideas", icon: Diamond },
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
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Explore LoveVerse</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">More Proposal Inspiration</span>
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
                  <span className="block">Proposal Of Your Dreams?</span>
                </h2>
                <p className="mt-8 text-white/80 text-lg sm:text-xl leading-relaxed">
                  Discover the perfect destination, design your luxury experience, and step into a proposal that feels curated, cinematic, and unforgettable.
                </p>
                <Link href="/travel/proposal-destinations" className="inline-flex mt-10 items-center justify-center h-[64px] px-10 rounded-full bg-white text-[#09122C] font-black hover:scale-105 transition-transform">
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