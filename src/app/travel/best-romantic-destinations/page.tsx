import Link from "next/link";
import Script from "next/script";
import { SmartImage } from "@/components/ui/SmartImage"
import { getSEOTitle } from '@/lib/seo-utils';;
import { Metadata } from "next";
const pageUrl = "https://www.myloveverse.com/travel/best-romantic-destinations";

import {
  Heart, Sparkles, Gem, Plane, Ship, Wine, PartyPopper,
  ArrowRight, Mountain, Building2, Sailboat,
  BookOpen, MapPin, Compass, Sun, Camera, Globe, Users, Clock,
  CheckCircle, Star, Award, TrendingUp
} from "lucide-react";
import InteractiveFilterSection from "../best-proposal-destinations/InteractiveFilterSection";
import StoryBlocksCarousel from "@/components/travel/StoryBlocksCarousel";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Best Romantic Destinations (2026) | Couple Travel Guide | LoveVerse",
  description: "Discover the best romantic destinations for couples, anniversaries and private getaways. Expert guide to Paris, Maldives, Bali, Venice and more — with budget tips, season guides and comparison tools.",
  keywords: [
    "Best Romantic Destinations",
    "Romantic Destinations",
    "Couples Travel",
    "Romantic Travel Guide",
    "Anniversary Travel Ideas",
    "Honeymoon Destinations",
    "Luxury Romantic Escapes",
    "Romantic City Getaways",
    "romantic weekend getaways",
    "anniversary travel ideas",
    "couple vacation destinations",
    "luxury romantic escapes",
    "best destinations for couples",
    "romantic places to visit",
    "romantic places in India",
    "best romantic destinations in India",
    "couple trip places India",
    "Beach Romance",
    "Mountain Romance",
    "Romantic Winter Destinations",
    "Romantic Summer Escapes",
    "Romantic Hotels for Couples",
    "Romantic Island Escapes",
    "Romantic Europe Destinations",
    "Romantic Asia Destinations",
    "Romantic India Travel",
    "Romantic Travel Planning",
    "Couple Travel Inspiration",
    "Romantic Travel Tips",
    "Couples Getaways",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Best Romantic Destinations For Couples In 2026",
    description: "Explore the most romantic destinations worldwide for couple travel, anniversaries and intimate escapes.",
    url: "https://www.myloveverse.com/travel/best-romantic-destinations",
    siteName: "LoveVerse",
    type: "website",
    images: [{ url: "https://www.myloveverse.com/images/romantic-destinations-cover.jpg", width: 1200, height: 630, alt: "Best Romantic Destinations for Couples" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Romantic Destinations (2026) | Couple Travel Guide | LoveVerse",
    description: "Plan your next romantic escape with the top destinations, planning advice and couple travel inspiration.",
    images: ["https://www.myloveverse.com/images/romantic-destinations-cover.jpg"],
  },
  robots: { index: true, follow: true },
  authors: [{ name: "LoveVerse Travel Team" }],
};

const destinations = [
  { name: "Paris", score: "10/10", budget: "₹2,55,000 ($3,000) - ₹10,20,000+ ($12,000+)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg", alt: "Paris romantic city destination for couples", href: "/travel/romantic-destinations" },
  { name: "Maldives", score: "10/10", budget: "₹4,25,000 ($5,000) - ₹21,25,000+ ($25,000+)", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200", alt: "Maldives romantic beach destination for couples", href: "/travel/romantic-destinations/maldives-honeymoon-guide" },
  { name: "Santorini", score: "10/10", budget: "₹2,98,000 ($3,500) - ₹13,60,000+ ($16,000+)", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", alt: "Santorini romantic island destination for couples", href: "/travel/romantic-destinations" },
  { name: "Bali", score: "9.8/10", budget: "₹1,70,000 ($2,000) - ₹8,50,000+ ($10,000+)", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", alt: "Bali romantic destination for couples", href: "/travel/romantic-destinations/bali-for-couples" },
  { name: "Venice", score: "9.9/10", budget: "₹2,55,000 ($3,000) - ₹11,90,000+ ($14,000+)", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=1200", alt: "Venice romantic canal destination for couples", href: "/travel/romantic-destinations/venice-for-couples" },
  { name: "Udaipur", score: "9.4/10", budget: "₹2,12,000 ($2,500) - ₹11,90,000+ ($14,000+)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur romantic palace destination for couples", href: "/travel/romantic-destinations/udaipur-romance-guide" },
  { name: "Goa", score: "9.1/10", budget: "₹80,000 ($950) - ₹4,00,000 ($4,750)", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200", alt: "Goa romantic beach destination for couples", href: "/travel/romantic-destinations" },
  { name: "Kashmir", score: "9.2/10", budget: "₹1,20,000 ($1,420) - ₹8,00,000 ($9,500)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg", alt: "Kashmir romantic mountain destination for couples", href: "/travel/romantic-destinations/kashmir-for-couples" },
  { name: "Munnar", score: "8.9/10", budget: "₹90,000 ($1,065) - ₹6,50,000 ($7,700)", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200", alt: "Munnar romantic hill station destination for couples", href: "/travel/romantic-destinations" },
  { name: "Kyoto", score: "9.3/10", budget: "₹2,12,000 ($2,500) - ₹10,20,000+ ($12,000+)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947422/david-edelstein-N4DbvTUDikw-unsplash_vvfckj.jpg", alt: "Kyoto romantic destination for couples", href: "/travel/romantic-destinations/kyoto-romance-guide" },
  { name: "Prague", score: "9.0/10", budget: "₹2,12,000 ($2,500) - ₹9,35,000+ ($11,000+)", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947430/martin-krchnacek-OyoaCpMCR0U-unsplash_dnq6ms.jpg", alt: "Prague romantic destination for couples", href: "/travel/romantic-destinations/prague-romance-guide" },
  { name: "Mauritius", score: "9.5/10", budget: "₹3,40,000 ($4,000) - ₹15,30,000+ ($18,000+)", image: "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=1200&auto=format&fit=crop", alt: "Mauritius romantic island destination for couples", href: "/travel/romantic-destinations/mauritius-romance-guide" },
];

const detailedBreakdown = [
  { name: "Paris", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200", alt: "Paris romantic destination", href: "/travel/romantic-destinations", highlight: "Iconic city romance with Seine-side suites and Michelin dining.", description: "Paris offers a romantic escape filled with intimate river cruises, art-filled afternoons and candlelit dinners.", bestFor: "Cultural couples", season: "Spring & autumn" },
  { name: "Maldives", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200", alt: "Maldives romantic destination", href: "/travel/romantic-destinations/maldives-honeymoon-guide", highlight: "Private overwater villas and sunset beach dinners.", description: "The Maldives delivers unmatched privacy with crystal lagoons and world-class resort romance.", bestFor: "Beach seclusion", season: "November - April" },
  { name: "Santorini", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200", alt: "Santorini romantic destination", href: "/travel/romantic-destinations", highlight: "Sunset cliffs, whitewashed villas and Aegean magic.", description: "Santorini brings dramatic sunset moments and cliffside suites with private plunge pools.", bestFor: "Scenic seaside romance", season: "Late spring & early autumn" },
  { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", alt: "Bali romantic destination", href: "/travel/romantic-destinations/bali-for-couples", highlight: "Beach temples, private villas and wellness retreats.", description: "Bali blends luxury villas, private yoga sessions and cultural ceremonies for a deeply romantic escape.", bestFor: "Balanced adventure & relaxation", season: "May to September" },
  { name: "Venice", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=1200", alt: "Venice romantic destination", href: "/travel/romantic-destinations/venice-for-couples", highlight: "Gondola rides, canal-side dining and historic palace stays.", description: "Venice offers iconic canals, intimate restaurants and timeless charm for couples seeking romance.", bestFor: "Canal romance", season: "Spring & fall" },
  { name: "Udaipur", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur romantic destination", href: "/travel/romantic-destinations/udaipur-romance-guide", highlight: "Palace hotels, heritage dining and sunset boat rides.", description: "Udaipur delivers regal romance with lake palaces, twilight cruises and world-class heritage hospitality.", bestFor: "Royal romance", season: "October - February" },
];

const monthSections = [
  { id: "july", title: "Best Romantic Destinations In July", subtitle: "Warm-weather escapes for sunset dinners and island evenings.", highlights: ["Santorini cliffside sunsets", "Maldives overwater villa privacy", "Bali tropical pool nights"], summary: "July is ideal for couples who love summer warmth, long golden hours, and relaxed seaside romance." },
  { id: "august", title: "Best Romantic Destinations In August", subtitle: "Summer luxury with fewer crowds and soft island light.", highlights: ["Bali beachfront dinners", "Greek island sails", "Swiss mountain lakes"], summary: "August suits couples who want warm beaches, scenic drives, and intimate resort stays." },
  { id: "september", title: "Best Romantic Destinations In September", subtitle: "Quieter travel, softer light, and romantic discovery.", highlights: ["Paris fall foliage", "Santorini calm sunsets", "Bali rice terrace privacy"], summary: "September offers cooler nights, fewer crowds, and dreamy conditions for romantic escapes." },
  { id: "october", title: "Best Romantic Destinations In October", subtitle: "Crisp air, candlelit dinners, and scenic escapes.", highlights: ["Kyoto autumn strolls", "Paris cozy cafes", "Italy vineyard romance"], summary: "October brings warm interiors, crisp evenings, and intimate travel for couples." },
  { id: "november", title: "Best Romantic Destinations In November", subtitle: "Warm islands and festive cities for couple travel.", highlights: ["Maldives private islands", "Goa quiet beaches", "India palace stays"], summary: "November is perfect for couples seeking warmth, calm resorts, and destinations that feel special." },
  { id: "december", title: "Best Romantic Destinations In December", subtitle: "Winter lights, tropical warmth, and festive couple escapes.", highlights: ["Paris holiday sparkle", "Maldives luxury retreats", "Swiss snow chalet romance"], summary: "December adds an elegant layer of holiday romance to your trip." },
];

const countrySections = [
  { id: "europe", title: "Best Romantic Destinations In Europe", subtitle: "Classic city romance, historic villages and coastal magic.", image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1200", description: "Europe is filled with romantic cities, charming inns, and unforgettable coastlines for couples." },
  { id: "asia", title: "Best Romantic Destinations In Asia", subtitle: "Lush islands, cultural journeys and luxurious resorts.", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", description: "Asia blends tropical luxury, cultural discovery, and elegant hospitality for couple trips." },
  { id: "india", title: "Best Romantic Destinations In India", subtitle: "Palaces, hills, beaches and riverside romance.", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200", description: "India offers regal hotels, mountain retreats and beach hideaways for a deeply romantic escape." },
  { id: "islands", title: "Best Romantic Island Destinations", subtitle: "Private beaches, overwater villas and sunset views.", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200", description: "Islands are built for romance with water villas, beach dinners, and quiet mornings beside the sea." },
  { id: "mountains", title: "Best Romantic Mountain Destinations", subtitle: "Cozy lodges, scenic hikes and crisp alpine air.", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200", description: "Mountain escapes create warmth, privacy and dramatic views for nature-centered trips." },
  { id: "city", title: "Best Romantic City Destinations", subtitle: "Iconic landmarks, elegant dining and cultural nights.", image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1200", description: "City destinations offer luxury hotels, art-filled days, and romantic evenings in iconic neighborhoods." },
];

const comparisonPages = [
  { title: "Maldives vs Bali", href: "/compare/maldives-vs-bali", summary: "Secluded overwater romance versus vibrant tropical culture and private pool villas." },
  { title: "Paris vs Santorini", href: "/compare/paris-vs-santorini", summary: "City romance with museums and cafés versus sunset cliffs and sea views." },
  { title: "Goa vs Maldives", href: "/compare/goa-vs-maldives", summary: "India's relaxed beach culture compared with ultra-private island luxury." },
  { title: "Kashmir vs Manali", href: "/compare/kashmir-vs-manali", summary: "High-alpine calm and houseboats versus cozy hill station charm." },
];

const featuredDestinations = [
  { name: "Paris", image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1400", href: "/travel/romantic-destinations", tagline: "Timeless city romance" },
  { name: "Maldives", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1400", href: "/travel/romantic-destinations/maldives-honeymoon-guide", tagline: "Overwater seclusion" },
  { name: "Santorini", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1400", href: "/travel/romantic-destinations", tagline: "Cliffside sunsets" },
  { name: "Bali", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1400", href: "/travel/romantic-destinations/bali-for-couples", tagline: "Tropical wellness" },
  { name: "Venice", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=1400", href: "/travel/romantic-destinations/venice-for-couples", tagline: "Canal-side elegance" },
];

const userStories = [
  { quote: "Paris in autumn was everything we dreamed of. The lights, the food, the quiet streets — it felt like the city was made just for us.", authors: "Aisha & Sameer", rating: 5 },
  { quote: "Our Bali trip combined adventure and pure relaxation. The private villa with a pool made it the most romantic getaway we've ever had.", authors: "Priya & Arjun", rating: 5 },
  { quote: "Venice was magical. Gondola rides at sunset and authentic Italian dinners — we fell in love all over again.", authors: "Neha & Rohan", rating: 5 },
];

const filterTags = ["All", "Beach", "Luxury", "Budget", "City", "Island", "Mountain", "Europe", "Asia", "India"];

const destinationTagMap: Record<string, string[]> = {
  Paris: ["City", "Europe", "Luxury"],
  Maldives: ["Beach", "Island", "Luxury"],
  Santorini: ["Beach", "Europe", "Romance"],
  Bali: ["Beach", "Asia", "Wellness"],
  Venice: ["City", "Europe", "Romance"],
  Udaipur: ["India", "Luxury", "Palace"],
  Goa: ["Beach", "India", "Budget"],
  Kashmir: ["Mountain", "India", "Nature"],
  Munnar: ["Mountain", "India", "Budget"],
  Kyoto: ["City", "Asia", "Culture"],
  Prague: ["City", "Europe", "Romance"],
  Mauritius: ["Beach", "Island", "Luxury"],
};

const additionalDeepDives = [
  { name: "Udaipur", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur romantic palace destination", href: "/travel/romantic-destinations/udaipur-romance-guide", description: "Royal lakeside palaces, heritage hotels and sunset cruises make Udaipur a top romantic destination." },
  { name: "Goa", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200", alt: "Goa romantic beach destination", href: "/travel/romantic-destinations", description: "Lively beaches, private resorts and sunset dining give Goa a relaxed romantic edge." },
  { name: "Kashmir", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200", alt: "Kashmir romantic mountain destination", href: "/travel/romantic-destinations/kashmir-for-couples", description: "Houseboats, alpine meadows and quiet valley views create a deeply romantic experience." },
  { name: "Kyoto", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200", alt: "Kyoto romantic cultural destination", href: "/travel/romantic-destinations/kyoto-romance-guide", description: "Temple gardens, tea ceremonies and autumn leaves offer unforgettable couple moments." },
];

const richTable = [
  { destination: "Paris", budget: "₹2,55,000 - ₹10,20,000 ($3,000 - $12,000+)", flights: "Moderate", hotels: "Boutique city hotels", luxury: "Yes" },
  { destination: "Maldives", budget: "₹4,25,000 - ₹21,25,000 ($5,000 - $25,000+)", flights: "High", hotels: "Overwater villas & private resorts", luxury: "Yes" },
  { destination: "Bali", budget: "₹1,70,000 - ₹8,50,000 ($2,000 - $10,000+)", flights: "Moderate", hotels: "Private villas & wellness retreats", luxury: "Yes" },
  { destination: "Santorini", budget: "₹2,98,000 - ₹13,60,000 ($3,500 - $16,000+)", flights: "Moderate", hotels: "Cliffside suites", luxury: "Yes" },
  { destination: "Venice", budget: "₹2,55,000 - ₹11,90,000 ($3,000 - $14,000+)", flights: "Moderate", hotels: "Historic canal hotels", luxury: "Yes" },
  { destination: "Goa", budget: "₹80,000 - ₹4,00,000 ($950 - $4,750)", flights: "Low", hotels: "Beachfront resorts", luxury: "Yes" },
];

const prosCons = [
  { name: "Paris", pros: ["Iconic romance", "World-class dining", "Cultural depth"], cons: ["Crowds", "High prices", "Weather variability"] },
  { name: "Maldives", pros: ["Total privacy", "Crystal waters", "Ultimate luxury"], cons: ["Very expensive", "Remote", "Limited activities"] },
  { name: "Bali", pros: ["Great value", "Rich culture", "Wellness focus"], cons: ["Traffic", "Rainy season", "Touristy areas"] },
  { name: "Santorini", pros: ["Famous sunsets", "Unique beauty", "Wine culture"], cons: ["Peak season crowds", "Steep terrain", "Premium prices"] },
  { name: "Venice", pros: ["Unique canals", "Timeless charm", "Italian cuisine"], cons: ["Crowded", "Expensive", "Seasonal flooding"] },
  { name: "Goa", pros: ["Affordable", "Beautiful beaches", "Relaxed vibe"], cons: ["Monsoon season", "Crowded peak", "Basic luxury"] },
];

const storyBlocks = [
  { id: "paris", label: "01", name: "Paris", headline: "The City Of Love For Every Couple", text: "Paris is the ultimate romantic escape with iconic landmarks, intimate cafés and world-class cultural experiences.", highlights: ["Chic boutique hotels in Le Marais", "Seine river cruises at dusk", "Michelin-starred dining"], budget: "₹2,55,000 ($3,000) - ₹10,20,000+ ($12,000+)", months: "April - June / September - October", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1400", quote: "Paris in autumn feels like the city was designed for lovers.", quoteAuthor: "Aisha & Sameer" },
  { id: "maldives", label: "02", name: "Maldives", headline: "Overwater Luxury And Secluded Romance", text: "The Maldives defines romantic luxury with crystal lagoons, private deck dinners and villas that float above turquoise water.", highlights: ["Overwater suites with private pools", "Sunset cruises and marine adventures", "Butler service and candlelit dinners"], budget: "₹4,25,000 ($5,000) - ₹21,25,000+ ($25,000+)", months: "November - April", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400", quote: "The sunsets here feel unreal. Every evening was a private show just for us.", quoteAuthor: "Priya & Rahul" },
  { id: "santorini", label: "03", name: "Santorini", headline: "Sunset Rituals On The Caldera", text: "Santorini blends dramatic cliffside views with boutique hotels and endless golden-hour moments.", highlights: ["Caldera-view suites and pools", "Private catamaran cruises", "Volcanic wine tasting"], budget: "₹2,98,000 ($3,500) - ₹13,60,000+ ($16,000+)", months: "May - June / September", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1400", quote: "Watching the sunset from our cliffside pool was the most romantic moment.", quoteAuthor: "Emma & James" },
  { id: "bali", label: "04", name: "Bali", headline: "Tropical Wellness And Cultural Discovery", text: "Bali blends affordable luxury with spiritual wellness, private villas and a lively arts scene.", highlights: ["Private pool villas", "Rice-terrace walks and temples", "Wellness rituals and spa days"], budget: "₹1,70,000 ($2,000) - ₹8,50,000+ ($10,000+)", months: "April - October", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg", quote: "Bali gave us the perfect mix of adventure and relaxation.", quoteAuthor: "Ananya & Vikram" },
  { id: "venice", label: "05", name: "Venice", headline: "Canal-Side Romance And Italian Elegance", text: "Venice offers iconic canals, historic palazzos and intimate restaurants for couples seeking timeless romantic charm.", highlights: ["Private gondola rides", "Historic palace stays", "Authentic Italian dining"], budget: "₹2,55,000 ($3,000) - ₹11,90,000+ ($14,000+)", months: "March - May / September - November", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=1400", quote: "Gondola rides at sunset in Venice were straight out of a movie.", quoteAuthor: "Neha & Rohan" },
  { id: "udaipur", label: "06", name: "Udaipur", headline: "Royal Lakeside Romance In India's Jewel", text: "Udaipur delivers regal romance with palace hotels, heritage dining and sunset boat rides on shimmering lakes.", highlights: ["Lake palace stays", "Heritage dining experiences", "Sunset boat cruises"], budget: "₹2,12,000 ($2,500) - ₹11,90,000+ ($14,000+)", months: "October - February", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", quote: "Udaipur's lake palace felt like a fairy-tale setting for our anniversary.", quoteAuthor: "Meera & Arjun" },
  { id: "goa", label: "07", name: "Goa", headline: "Coastal Charm And Laidback Romance", text: "Goa mixes lively beach culture with quiet boutique resorts for couples seeking a relaxed tropical escape.", highlights: ["Beachfront resorts and shacks", "Portuguese history and cuisine", "Sunset cruises"], budget: "₹80,000 ($950) - ₹4,00,000 ($4,750)", months: "November - February", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1400", quote: "Goa's beach shacks and sunset vibes made our trip effortlessly romantic.", quoteAuthor: "Nina & Arjun" },
  { id: "kyoto", label: "08", name: "Kyoto", headline: "Cultural Romance In Japan's Ancient Capital", text: "Kyoto offers serene temple gardens, traditional tea ceremonies and breathtaking seasonal beauty for culturally minded couples.", highlights: ["Temple garden strolls", "Traditional tea ceremonies", "Cherry blossom or autumn leaves"], budget: "₹2,12,000 ($2,500) - ₹10,20,000+ ($12,000+)", months: "March - May / October - December", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947422/david-edelstein-N4DbvTUDikw-unsplash_vvfckj.jpg", quote: "Walking through the bamboo groves in Kyoto was the most peaceful experience.", quoteAuthor: "Yuki & Kenji" },
];

const budgetSections = [
  { title: "Under $2,000", description: "Budget-friendly romantic escapes in Goa, Munnar and Southeast Asia.", href: "/travel/romantic-destinations#budget-under-2k" },
  { title: "$2,000 - $5,000", description: "Balanced mid-range for beautiful resorts in Bali and Thailand.", href: "/travel/romantic-destinations#budget-2k-5k" },
  { title: "$5,000 - $10,000", description: "Premium romantic spots with overwater villas and alpine chalets.", href: "/travel/romantic-destinations#budget-5k-10k" },
  { title: "$10,000+", description: "Top-tier luxury retreats in Maldives, Paris and exclusive European escapes.", href: "/travel/romantic-destinations#budget-overnight-10k" },
];

const rankings = [
  { rank: 1, name: "Paris", style: "City of Love", summary: "Iconic views, Seine cruises and timeless romance." },
  { rank: 2, name: "Maldives", style: "Private Overwater Romance", summary: "Secluded villas, turquoise lagoons and luxury seclusion." },
  { rank: 3, name: "Santorini", style: "Sunset Cliffside Magic", summary: "Dramatic caldera evenings and whitewashed romance." },
  { rank: 4, name: "Bali", style: "Tropical Wellness", summary: "Private villas, temple culture and lush island escapes." },
  { rank: 5, name: "Venice", style: "Canal-Side Elegance", summary: "Gondola rides, historic palaces and intimate city charm." },
  { rank: 6, name: "Udaipur", style: "Royal Lakeside Romance", summary: "Palace hotels, heritage dining and sunset boat rides." },
  { rank: 7, name: "Goa", style: "Beachside Leisure", summary: "Relaxed coastline luxury with vibrant beach culture." },
  { rank: 8, name: "Kashmir", style: "Mountain Serenity", summary: "Houseboats, alpine views and quiet evenings." },
  { rank: 9, name: "Munnar", style: "Tea Garden Charm", summary: "Mist-filled mornings, colonial stays and gentle romance." },
  { rank: 10, name: "Kyoto", style: "Cultural Romance", summary: "Traditional temples, gardens and seasonal beauty." },
  { rank: 11, name: "Prague", style: "Storybook Streets", summary: "Cobblestone alleys, historic bridges and candlelit meals." },
  { rank: 12, name: "Mauritius", style: "Island Paradise", summary: "Lush beaches, coral lagoons and resort romance." },
];

const masterclassTopics = [
  { icon: Compass, title: "How To Choose The Perfect Romantic Destination", desc: "Match your love story with the ideal romantic escape for two." },
  { icon: MapPin, title: "Best Times To Visit Romantic Destinations", desc: "Seasonal guide for peak romance and perfect weather." },
  { icon: Sun, title: "How To Plan A Romantic Getaway", desc: "From candlelit dinners to sunset cruises, craft your dream escape." },
  { icon: Camera, title: "Romantic Activities For Couples", desc: "Curated experiences that bring couples closer while traveling." },
  { icon: Globe, title: "Budget Planning For Romantic Travel", desc: "Affordable destinations that still feel like a million-dollar escape." },
  { icon: Wine, title: "Best Romantic Hotels Worldwide", desc: "Where to stay for the most memorable couple experience." },
  { icon: Heart, title: "How To Plan A Surprise Anniversary Trip", desc: "Step-by-step guide to planning an unforgettable surprise getaway." },
];

const faqEntries = [
  { question: "What is the most romantic destination for couples?", answer: "Paris, Santorini, Maldives, Bali and Venice are among the most romantic destinations for unforgettable scenery and intimate experiences." },
  { question: "Can we plan a romantic trip on a budget?", answer: "Yes. Choose offseason travel, smaller resorts, and meaningful experiences that don't require expensive extras." },
  { question: "What is the best season for romantic travel?", answer: "Spring, autumn and winter can all be romantic depending on the destination and your ideal vibe." },
  { question: "How many days should a romantic getaway be?", answer: "At least 5-7 days for a slower pace, but 3-4 days can still feel special for a focused city or beach escape." },
  { question: "Which destination is best for an anniversary trip?", answer: "Paris and Venice are top picks for anniversary romance, while Bali and Maldives offer tropical luxury." },
  { question: "Is Maldives worth the romance premium?", answer: "For couples seeking privacy, overwater villas and flawless service, Maldives is an unforgettable splurge." },
  { question: "Can we combine city and beach romance in one trip?", answer: "Yes. Many couples split time between an iconic city and a nearby coastal escape for variety." },
  { question: "How early should we book romantic travel?", answer: "Book 4-9 months ahead for peak-season stays and premium resorts; 2-4 months for off-season travel." },
  { question: "Should we mix adventure and relaxation?", answer: "Absolutely. Balance active days with restful mornings and romantic evenings for a memorable trip." },
  { question: "What should we pack for a romantic getaway?", answer: "Pack versatile clothing, comfortable walking shoes, camera, and something special for a romantic dinner." },
];

const footerHubLinks = [
  { category: "Top Destinations", links: [
    { title: "Best Honeymoon Destinations", href: "/travel/best-honeymoon-destinations" },
    { title: "Best Proposal Destinations", href: "/travel/best-proposal-destinations" },
    { title: "Romantic Destinations", href: "/travel/romantic-destinations" },
    { title: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
    { title: "Proposal Destinations", href: "/travel/proposal-destinations" },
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

export default function BestRomanticDestinationsPage() {
  const schemas = [
    { "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png" },
    { "@context": "https://schema.org", "@type": "WebSite", name: "LoveVerse", url: "https://www.myloveverse.com" },
    { "@context": "https://schema.org", "@type": "CollectionPage", name: "Best Romantic Destinations", description: "A curated collection of the world's most romantic destinations for couples.", url: "https://www.myloveverse.com/travel/best-romantic-destinations" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Travel", item: "https://www.myloveverse.com/travel" },
      { "@type": "ListItem", position: 3, name: "Best Romantic Destinations", item: "https://www.myloveverse.com/travel/best-romantic-destinations" },
    ]},
    { "@context": "https://schema.org", "@type": "Article", headline: "Best Romantic Destinations For Couples", description: "A complete guide to the world's top romantic destinations for couples.", author: { "@type": "Organization", name: "LoveVerse" }, publisher: { "@type": "Organization", name: "LoveVerse" }, datePublished: "2026-06-05", dateModified: "2026-06-24" },
    { "@context": "https://schema.org", "@type": "TravelGuide", name: "Best Romantic Destinations", description: "A comprehensive travel guide for the world's most romantic destinations.", url: "https://www.myloveverse.com/travel/best-romantic-destinations" },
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
              src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=2000&auto=format&fit=crop"
              alt="Best Romantic Destinations"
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
              <Heart className="w-3 h-3 text-amber-400 md:w-4 md:h-4" fill="currentColor" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-amber-300/80 md:text-xs font-medium">LoveVerse Travel Guide 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white via-white to-amber-200 bg-clip-text text-transparent">Best Romantic</span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">Destinations For Couples</span>
            </h1>

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
              Discover the best romantic destinations for couples, anniversaries and private getaways. From Paris to Maldives, Santorini to Bali — Editorial Guides, budget tips and comparison tools for every couple in love.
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Premium Romantic Destinations</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-3xl mx-auto text-xs md:text-sm text-white/40">Cinematic destination stories edited for couples who want romance, luxury, and unforgettable memories.</p>
          </div>
          <StoryBlocksCarousel stories={storyBlocks} />
        </section>

        {/* ─────── TOP 12 RANKINGS ─────── */}
        <section id="top-destinations" className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Top Rankings</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Top 12 Romantic Destinations</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-3xl mx-auto text-xs md:text-sm text-white/40">A romantic ranking crafted for couples who want to choose a destination that feels cinematic, effortless and unforgettable.</p>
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Featured Romantic Destinations</span>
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
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Quick Comparison</p>
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Romantic Destinations At A Glance</span>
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Editorially Reviewed Romantic Travel Research</span>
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Why Your Romantic Destination Choice Matters</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>Finding the best romantic destinations in the world is the first step toward creating memories that will last a lifetime. Whether you dream of a weekend in Paris, a beach escape in the Maldives, or a cultural journey through Kyoto — the perfect romantic getaway is out there, waiting for you.</p>
              <p>At LoveVerse, we have spent hundreds of hours researching and reviewing romantic destinations, boutique hotels, and hidden couple getaways across every continent. From the turquoise lagoons of Mauritius to the snow-capped Alps of Switzerland, our editorial team has curated this definitive guide for couples seeking romance.</p>
              <p>This guide goes beyond a simple list. You will find detailed destination breakdowns, month-by-month recommendations, budget guides for every price point, and honest pros and cons. Whether you are planning a $2,000 getaway or a $10,000+ luxury escape, we have tailored recommendations for every type of couple.</p>
              <p>Explore our <Link href="/travel/best-honeymoon-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">honeymoon destinations</Link> guide, browse <Link href="/travel/best-proposal-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal destinations</Link>, read real <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link>, and capture your feelings with our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Letter Generator</Link>.</p>
            </div>
          </div>
        </section>

        {/* ─────── MONTH GUIDE ─────── */}
        <section id="months" className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Month Guide</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Romantic Destinations By Month</span>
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Romantic Destinations By Country</span>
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
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Budget Guide</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Choose A Romantic Travel Budget That Works For You</span>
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Romantic Destination Matchups</span>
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Romantic Getaway Stories From Real Couples</span>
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
          <InteractiveFilterSection
            destinations={destinations}
            additionalDeepDives={additionalDeepDives}
            destinationTagMap={destinationTagMap}
            filterTags={filterTags}
            heading="Find romantic destinations by mood, budget, region and style"
          />
        </section>

        {/* ─────── MASTERCLASS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Masterclass</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Romantic Travel Planning Masterclass</span>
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
              { href: "/travel/best-honeymoon-destinations", label: "Best Honeymoon Destinations", icon: Heart },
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
                  Ready To Plan Your
                  <span className="block">Next Romantic Escape?</span>
                </h2>
                <p className="mt-8 text-white/80 text-lg sm:text-xl leading-relaxed">
                  Discover the perfect destination, design your luxury experience, and step into a romantic getaway that feels curated, cinematic, and unforgettable.
                </p>
                <Link href="/travel/romantic-destinations" className="inline-flex mt-10 items-center justify-center h-[64px] px-10 rounded-full bg-white text-[#09122C] font-black hover:scale-105 transition-transform">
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