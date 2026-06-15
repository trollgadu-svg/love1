import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import InteractiveFilterSection from "../best-proposal-destinations/InteractiveFilterSection";

export const metadata: Metadata = {
  title: "Best Romantic Destinations For Couples In 2026 | LoveVerse",
  description:
    "Discover the best romantic destinations for couples, honeymoons, anniversaries and private getaways with expert travel tips and destination guides.",
  metadataBase: new URL("https://myloveverse.com"),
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
  alternates: {
    canonical: "https://myloveverse.com/travel/best-romantic-destinations",
  },
  openGraph: {
    title: "Best Romantic Destinations For Couples In 2026",
    description:
      "Explore the most romantic destinations worldwide for couple travel, honeymoons, anniversaries and intimate escapes.",
    url: "https://myloveverse.com/travel/best-romantic-destinations",
    siteName: "LoveVerse",
    type: "article",
    images: [
      {
        url: "https://myloveverse.com/images/romantic-destinations-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Best Romantic Destinations for Couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Romantic Destinations For Couples In 2026 | LoveVerse",
    description:
      "Plan your next romantic escape with the top destinations, planning advice and couple travel inspiration.",
    images: ["https://myloveverse.com/images/romantic-destinations-cover.jpg"],
  },
  other: {
    "article:published_time": "2026-06-05",
    "article:modified_time": "2026-06-05",
    reviewedBy: "LoveVerse Travel Team",
    reviewedByDescription: "Expert recommendations for romance and couple travel.",
  },
  authors: [
    {
      name: "LoveVerse Travel Team",
    },
  ],
};

const destinations = [
  {
    name: "Paris",
    score: "10/10",
    budget: "$3,000 - $12,000+",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg",
    alt: "Paris romantic city destination for couples",
    href: "/travel/romantic-destinations/paris-for-couples",
  },
  {
    name: "Maldives",
    score: "10/10",
    budget: "$5,000 - $25,000+",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200",
    alt: "Maldives romantic beach destination for couples",
    href: "/travel/romantic-destinations/maldives-honeymoon-guide",
  },
  {
    name: "Santorini",
    score: "10/10",
    budget: "$3,500 - $16,000+",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200",
    alt: "Santorini romantic island destination for couples",
    href: "/travel/romantic-destinations/santorini-romance-guide",
  },
  {
    name: "Bali",
    score: "9.8/10",
    budget: "$2,000 - $10,000+",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
    alt: "Bali romantic destination for couples",
    href: "/travel/romantic-destinations/bali-for-couples",
  },
  {
    name: "Venice",
    score: "9.9/10",
    budget: "$3,000 - $14,000+",
    image:
      "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=1200",
    alt: "Venice romantic canal destination for couples",
    href: "/travel/romantic-destinations/venice-for-couples",
  },
  {
    name: "Udaipur",
    score: "9.4/10",
    budget: "$2,500 - $14,000+",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg",
    alt: "Udaipur romantic palace destination for couples",
    href: "/travel/romantic-destinations/udaipur-romance-guide",
  },
  {
    name: "Goa",
    score: "9.1/10",
    budget: "₹80,000 - ₹4,00,000+",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200",
    alt: "Goa romantic beach destination for couples",
    href: "/travel/romantic-destinations/goa-romance-guide",
  },
  {
    name: "Kashmir",
    score: "9.2/10",
    budget: "₹1,20,000 - ₹8,00,000+",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg",
    alt: "Kashmir romantic mountain destination for couples",
    href: "/travel/romantic-destinations/kashmir-for-couples",
  },
  {
    name: "Munnar",
    score: "8.9/10",
    budget: "₹90,000 - ₹6,50,000+",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200",
    alt: "Munnar romantic hill station destination for couples",
    href: "/travel/romantic-destinations/munnar-for-couples",
  },
  {
    name: "Kyoto",
    score: "9.3/10",
    budget: "$2,500 - $12,000+",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947422/david-edelstein-N4DbvTUDikw-unsplash_vvfckj.jpg",
    alt: "Kyoto romantic destination for couples",
    href: "/travel/romantic-destinations/kyoto-romance-guide",
  },
  {
    name: "Prague",
    score: "9.0/10",
    budget: "$2,500 - $11,000+",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947430/martin-krchnacek-OyoaCpMCR0U-unsplash_dnq6ms.jpg",
    alt: "Prague romantic destination for couples",
    href: "/travel/romantic-destinations/prague-romance-guide",
  },
  {
    name: "Mauritius",
    score: "9.5/10",
    budget: "$4,000 - $18,000+",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947431/rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg",
    alt: "Mauritius romantic island destination for couples",
    href: "/travel/romantic-destinations/mauritius-romance-guide",
  },
];

const indiaDestinations = [
  {
    name: "Udaipur",
    score: "9.4/10",
    budget: "$2,500 - $14,000+",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg",
    alt: "Udaipur romantic palace destination for couples",
    href: "/travel/romantic-destinations/udaipur-romance-guide",
    highlight: "Royal lakeside palaces and heritage romance",
    bestFor: "Palace stays",
    season: "October - February",
  },
  {
    name: "Goa",
    score: "9.1/10",
    budget: "₹80,000 - ₹4,00,000+",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200",
    alt: "Goa romantic beach destination for couples",
    href: "/travel/romantic-destinations/goa-romance-guide",
    highlight: "Sunset beaches and laidback coastal luxury",
    bestFor: "Beach escapes",
    season: "November - February",
  },
  {
    name: "Kashmir",
    score: "9.2/10",
    budget: "₹1,20,000 - ₹8,00,000+",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg",
    alt: "Kashmir romantic mountain destination for couples",
    href: "/travel/romantic-destinations/kashmir-for-couples",
    highlight: "Houseboat evenings and alpine meadows",
    bestFor: "Mountain romance",
    season: "April - October",
  },
  {
    name: "Munnar",
    score: "8.9/10",
    budget: "₹90,000 - ₹6,50,000+",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200",
    alt: "Munnar romantic hill station destination for couples",
    href: "/travel/romantic-destinations/munnar-for-couples",
    highlight: "Mist-filled tea gardens and colonial charm",
    bestFor: "Hill station retreats",
    season: "September - March",
  },
  {
    name: "Coorg",
    score: "8.7/10",
    budget: "₹70,000 - ₹5,00,000+",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200",
    alt: "Coorg romantic coffee plantation destination for couples",
    href: "/travel/romantic-destinations/coorg-romance-guide",
    highlight: "Coffee plantations and misty hilltop resorts",
    bestFor: "Nature romance",
    season: "October - March",
  },
  {
    name: "Andaman",
    score: "8.8/10",
    budget: "₹1,00,000 - ₹7,00,000+",
    image:
      "https://images.unsplash.com/photo-1589556262488-dbe2f1e563b9?q=80&w=1200",
    alt: "Andaman romantic island destination for couples",
    href: "/travel/romantic-destinations/andaman-romance-guide",
    highlight: "Crystal clear waters and private island beaches",
    bestFor: "Island seclusion",
    season: "November - April",
  },
];

const detailedBreakdown = [
  {
    name: "Paris",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200",
    alt: "Paris romantic destination image",
    href: "/travel/romantic-destinations/paris-for-couples",
    highlight: "Classic city romance with candlelit riverside dinners and iconic Parisian views.",
    description:
      "Paris is perfect for couples who want timeless romance, elegant hotels, Seine river cruises, and charming café culture.",
    bestFor: "City romance",
    season: "Spring & Fall",
  },
  {
    name: "Maldives",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200",
    alt: "Maldives romantic destination image",
    href: "/travel/romantic-destinations/maldives-honeymoon-guide",
    highlight: "Private overwater villas, secluded beaches and unforgettable sunset meals.",
    description:
      "The Maldives is ideal for couples seeking privacy, luxury resorts, and an oceanic escape built around intimate romance.",
    bestFor: "Beach seclusion",
    season: "November - April",
  },
  {
    name: "Santorini",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200",
    alt: "Santorini romantic destination image",
    href: "/travel/romantic-destinations/santorini-romance-guide",
    highlight: "Cliffside sunsets, caldera views and whitewashed romance.",
    description:
      "Santorini's sunset terraces, private pools and ocean vistas make it a cinematic choice for couples.",
    bestFor: "Sunset romance",
    season: "Late Spring & Early Fall",
  },
  {
    name: "Bali",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
    alt: "Bali romantic destination image",
    href: "/travel/romantic-destinations/bali-for-couples",
    highlight: "Tropical villas, wellness stays and cultural sunset rituals.",
    description:
      "Bali blends private pool villas, temple visits and beachside dinners to create a romantic, restorative escape.",
    bestFor: "Wellness romance",
    season: "April - October",
  },
  {
    name: "Venice",
    image:
      "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=1200",
    alt: "Venice romantic destination image",
    href: "/travel/romantic-destinations/venice-for-couples",
    highlight: "Gondola rides, canal-side dining and historic palace stays.",
    description:
      "Venice offers iconic canals, intimate restaurants and timeless charm for couples seeking a romantic city escape.",
    bestFor: "Canal romance",
    season: "Spring & Fall",
  },
  {
    name: "Udaipur",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg",
    alt: "Udaipur romantic destination image",
    href: "/travel/romantic-destinations/udaipur-romance-guide",
    highlight: "Palace hotels, heritage dining and sunset boat rides.",
    description:
      "Udaipur delivers regal romance with lake palaces, twilight cruises and world-class heritage hospitality.",
    bestFor: "Royal romance",
    season: "October - February",
  },
];

const monthSections = [
  {
    id: "july",
    title: "Best Romantic Destinations In July",
    subtitle: "Warm-weather escapes for sunset dinners, quiet beaches, and island evenings.",
    highlights: [
      "Santorini cliffside sunsets",
      "Maldives overwater villa privacy",
      "Bali tropical pool nights",
      "Paris summer river walks",
    ],
    description:
      "July is ideal for couples who love summer warmth, long golden hours, and relaxed seaside romance.",
  },
  {
    id: "august",
    title: "Best Romantic Destinations In August",
    subtitle: "Summer luxury with fewer crowds and soft island light.",
    highlights: [
      "Bali beachfront dinners",
      "Greek island sails",
      "Swiss mountain lakes",
      "Croatia coastal escapes",
    ],
    description:
      "August suits couples who want a blend of warm beaches, scenic drives, and intimate resort stays away from peak travel frenzy.",
  },
  {
    id: "september",
    title: "Best Romantic Destinations In September",
    subtitle: "Quieter travel, softer light, and romantic discovery.",
    highlights: [
      "Paris fall foliage",
      "Santorini calm sunsets",
      "Bali rice terrace privacy",
      "Maldives glassy lagoons",
    ],
    description:
      "September offers cooler nights, fewer crowds, and dreamy conditions for couples who prefer calm luxury and memorable moments.",
  },
  {
    id: "october",
    title: "Best Romantic Destinations In October",
    subtitle: "Crisp air, candlelit dinners, and scenic escapes.",
    highlights: [
      "Kyoto autumn strolls",
      "Paris cozy cafes",
      "Italy vineyard romance",
      "Maldives still seas",
    ],
    description:
      "October brings warm interiors, crisp evenings, and intimate travel for couples who love a cozy romantic mood.",
  },
  {
    id: "november",
    title: "Best Romantic Destinations In November",
    subtitle: "Warm islands and festive cities for couple travel.",
    highlights: [
      "Maldives private islands",
      "Goa quiet beaches",
      "India palace stays",
      "Paris holiday charm",
    ],
    description:
      "November is perfect for couples seeking warmth, calm resorts, and destinations that feel special without the summer crowds.",
  },
  {
    id: "december",
    title: "Best Romantic Destinations In December",
    subtitle: "Winter lights, tropical warmth, and festive couple escapes.",
    highlights: [
      "Paris holiday sparkle",
      "Maldives luxury retreats",
      "Swiss snow chalet romance",
      "Bali serene beaches",
    ],
    description:
      "December adds an elegant layer of holiday romance to your trip, whether you choose snowy European charm or tropical island luxury.",
  },
];

const countrySections = [
  {
    id: "europe",
    title: "Best Romantic Destinations In Europe",
    subtitle: "Classic city romance, historic villages and coastal magic.",
    description:
      "Europe is filled with romantic cities, charming inns, and unforgettable coastlines that feel tailored for couples.",
  },
  {
    id: "asia",
    title: "Best Romantic Destinations In Asia",
    subtitle: "Lush islands, cultural journeys and luxurious resorts.",
    description:
      "Asia blends tropical luxury, cultural discovery, and elegant hospitality for couple trips with rich variety.",
  },
  {
    id: "india",
    title: "Best Romantic Destinations In India",
    subtitle: "Palaces, hills, beaches and riverside romance.",
    description:
      "India offers regal hotels, mountain retreats, beach hideaways and soulful heritage stays for a deeply romantic escape.",
  },
  {
    id: "islands",
    title: "Best Romantic Island Destinations",
    subtitle: "Private beaches, overwater villas and sunset views.",
    description:
      "Islands are built for romance with water villas, beach dinners, and quiet mornings beside the sea.",
  },
  {
    id: "mountains",
    title: "Best Romantic Mountain Destinations",
    subtitle: "Cozy lodges, scenic hikes and crisp alpine air.",
    description:
      "Mountain escapes create warmth, privacy and dramatic views for couples who love a serene, nature-centered trip.",
  },
  {
    id: "city",
    title: "Best Romantic City Destinations",
    subtitle: "Iconic landmarks, elegant dining and cultural nights.",
    description:
      "City destinations offer luxury hotels, art-filled days, and romantic evenings in iconic neighborhoods.",
  },
];

const comparisonPages = [
  {
    title: "Maldives vs Bali",
    href: "/compare/maldives-vs-bali",
    summary: "Secluded overwater romance versus vibrant tropical culture and private pool villas.",
  },
  {
    title: "Paris vs Santorini",
    href: "/compare/paris-vs-santorini",
    summary: "City romance with museums and cafés versus sunset cliffs and sea views.",
  },
  {
    title: "Goa vs Maldives",
    href: "/compare/goa-vs-maldives",
    summary: "India's relaxed beach culture compared with ultra-private island luxury.",
  },
  {
    title: "Kashmir vs Manali",
    href: "/compare/kashmir-vs-manali",
    summary: "High-alpine calm and houseboats versus cozy hill station charm.",
  },
];

const featuredDestinations = [
  {
    name: "Paris",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1400",
    href: "/travel/romantic-destinations/paris-for-couples",
    tagline: "Timeless city romance",
  },
  {
    name: "Maldives",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1400",
    href: "/travel/romantic-destinations/maldives-honeymoon-guide",
    tagline: "Overwater seclusion",
  },
  {
    name: "Santorini",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1400",
    href: "/travel/romantic-destinations/santorini-romance-guide",
    tagline: "Cliffside sunsets",
  },
  {
    name: "Bali",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1400",
    href: "/travel/romantic-destinations/bali-for-couples",
    tagline: "Tropical wellness",
  },
  {
    name: "Venice",
    image:
      "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=1400",
    href: "/travel/romantic-destinations/venice-for-couples",
    tagline: "Canal-side elegance",
  },
];

const filterTags = [
  "All",
  "Beach",
  "Luxury",
  "Budget",
  "City",
  "Island",
  "Mountain",
  "Europe",
  "Asia",
  "India",
];

const destinationTagMap = {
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
  {
    name: "Udaipur",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg",
    alt: "Udaipur romantic palace destination",
    href: "/travel/romantic-destinations/udaipur-romance-guide",
    description:
      "Royal lakeside palaces, heritage hotels and sunset cruises make Udaipur a top romantic destination.",
  },
  {
    name: "Goa",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200",
    alt: "Goa romantic beach destination",
    href: "/travel/romantic-destinations/goa-romance-guide",
    description:
      "Lively beaches, private resorts and sunset dining give Goa a relaxed romantic edge.",
  },
  {
    name: "Kashmir",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764b2f?q=80&w=1200",
    alt: "Kashmir romantic mountain destination",
    href: "/travel/romantic-destinations/kashmir-for-couples",
    description:
      "Houseboats, alpine meadows and quiet valley views create a deeply romantic experience.",
  },
  {
    name: "Kyoto",
    image: "https://images.unsplash.com/photo-1532915629724-1e88f8d0a09f?q=80&w=1200",
    alt: "Kyoto romantic cultural destination",
    href: "/travel/romantic-destinations/kyoto-romance-guide",
    description:
      "Temple gardens, tea ceremonies and autumn leaves offer unforgettable couple moments.",
  },
];

const indiaComparisonDestinations = [
  {
    name: "Udaipur",
    highlight: "Lake palace hotels",
    vibe: "Royal & regal",
    bestSeason: "Oct - Feb",
  },
  {
    name: "Goa",
    highlight: "Beachfront resorts",
    vibe: "Relaxed & coastal",
    bestSeason: "Nov - Feb",
  },
  {
    name: "Kashmir",
    highlight: "Houseboat stays",
    vibe: "Alpine & serene",
    bestSeason: "Apr - Oct",
  },
  {
    name: "Munnar",
    highlight: "Tea garden villas",
    vibe: "Misty & tranquil",
    bestSeason: "Sep - Mar",
  },
];

const internationalComparisonDestinations = [
  {
    name: "Paris",
    highlight: "Candlelit dinners",
    vibe: "Iconic & elegant",
    bestSeason: "Apr - Jun / Sep - Oct",
  },
  {
    name: "Maldives",
    highlight: "Overwater villas",
    vibe: "Luxurious & secluded",
    bestSeason: "Nov - Apr",
  },
  {
    name: "Santorini",
    highlight: "Caldera sunsets",
    vibe: "Dramatic & romantic",
    bestSeason: "May - Jun / Sep",
  },
  {
    name: "Bali",
    highlight: "Private pool villas",
    vibe: "Tropical & spiritual",
    bestSeason: "Apr - Oct",
  },
  {
    name: "Venice",
    highlight: "Gondola rides",
    vibe: "Timeless & charming",
    bestSeason: "Apr - Jun / Sep - Oct",
  },
];

const faqEntries = [
  {
    question: "What is the most romantic destination for couples?",
    answer:
      "Paris, Santorini, Maldives, Bali and Venice are among the most romantic destinations because they offer unforgettable scenery, intimate experiences and luxury accommodations.",
  },
  {
    question: "Can we plan a romantic trip on a budget?",
    answer:
      "Yes. Choose offseason travel, smaller resorts, and meaningful experiences that don't require expensive extras.",
  },
  {
    question: "What is the best season for romantic travel?",
    answer:
      "Spring, autumn and winter can all be romantic depending on the destination; choose the season that matches your ideal vibe.",
  },
  {
    question: "How many days should a romantic getaway be?",
    answer:
      "At least 5–7 days for a slower pace, but 3–4 days can still feel special for a focused city or beach escape.",
  },
  {
    question: "Should we book private dining experiences?",
    answer:
      "Yes. Private dinners, sunset cruises and in-room surprises are often the most memorable parts of a romantic trip.",
  },
  {
    question: "Which destination is best for a honeymoon?",
    answer:
      "The Maldives and Santorini are top honeymoon picks for privacy and scenic luxury, while Paris and Bali offer rich atmosphere with romance and culture.",
  },
  {
    question: "Is Maldives worth the romance premium?",
    answer:
      "For couples seeking privacy, overwater villas and flawless service, Maldives is an unforgettable option — especially when booked with quiet retreats in mind.",
  },
  {
    question: "Can we combine city and beach romance in one trip?",
    answer:
      "Yes. Many couples split their time between an iconic city like Paris and a nearby coastal escape, or choose a destination with both culture and seaside luxury.",
  },
  {
    question: "How early should we book romantic travel?",
    answer:
      "Book 4–9 months ahead for peak-season stays and premium resorts; for off-season travel, 2–4 months can still secure great experiences.",
  },
  {
    question: "Should we mix adventure and relaxation on a couple trip?",
    answer:
      "Absolutely. Balance one or two active days with restful mornings and romantic evenings so the trip feels both memorable and restorative.",
  },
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

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Best Romantic Destinations",
  description: "A curated collection of the world's most romantic destinations for couples, honeymoons, anniversaries and private escapes.",
  url: "https://myloveverse.com/travel/best-romantic-destinations",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqEntries.map((entry) => ({
    "@type": "Question",
    name: entry.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: entry.answer,
    },
  })),
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: destinations.map((destination, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: destination.name,
    item: `https://myloveverse.com${destination.href}`,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
    { "@type": "ListItem", position: 2, name: "Travel", item: "https://myloveverse.com/travel" },
    { "@type": "ListItem", position: 3, name: "Best Romantic Destinations", item: "https://myloveverse.com/travel/best-romantic-destinations" },
  ],
};

const travelGuideSchema = {
  "@context": "https://schema.org",
  "@type": "TravelGuide",
  name: "Best Romantic Destinations",
  description: "A comprehensive travel guide for the world's most romantic destinations.",
  url: "https://myloveverse.com/travel/best-romantic-destinations",
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Best Romantic Destinations For Couples",
  description: "A romantic travel hub connecting couples with destination guides, planning advice and honeymoon escapes.",
  url: "https://myloveverse.com/travel/best-romantic-destinations",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "LoveVerse",
  url: "https://myloveverse.com",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LoveVerse",
  url: "https://myloveverse.com",
  logo: "https://myloveverse.com/logo.png",
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Best Romantic Destinations For Couples",
  description: "A complete guide to the world's top romantic destinations for couples.",
  image: "https://myloveverse.com/images/romantic-destinations-cover.jpg",
  author: { "@type": "Organization", name: "LoveVerse" },
  publisher: {
    "@type": "Organization",
    name: "LoveVerse",
    logo: { "@type": "ImageObject", url: "https://myloveverse.com/logo.png" },
  },
  datePublished: "2026-06-05",
  dateModified: "2026-06-05",
};

const searchSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: "https://myloveverse.com",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://myloveverse.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function BestRomanticDestinationsPage() {
  return (
    <main className="relative overflow-x-hidden bg-white text-slate-900">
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

      <div
        id="reading-progress"
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left scale-x-0 transform bg-linear-to-r from-[#D4AF37] via-[#f8b6d8] to-white shadow-xl transition-transform duration-150 ease-out"
      />

      {/* HERO - Dark (#09122C) */}
      <section
        id="overview"
        className="relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1543832926-1b638b59d9c7?q=80&w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-[#09122C]/80" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(212,175,55,0.24), transparent 40%)",
          }}
        />
        <div className="relative mx-auto flex min-h-[75vh] max-w-screen-2xl flex-col justify-center px-4 pb-16 text-center">
          <div className="absolute left-4 top-6 hidden rounded-md bg-[#0d1630]/60 px-4 py-2 text-xs text-slate-200 sm:block">
            LOVEVERSE EDITORIAL · Updated June 2026 · 24 min read · Travel Guide
          </div>
          <p className="text-sm uppercase tracking-[0.4em] text-[#D4AF37] opacity-90">THE LOVEVERSE EDITION</p>
          <p className="mt-4 text-sm uppercase tracking-[0.35em] text-slate-200">
            Updated June 2026 · Reviewed by LoveVerse Travel Team · Romantic travel hub
          </p>
          <h1
            className="mt-6 text-[3.2rem] sm:text-[4.5rem] md:text-[6rem] lg:text-[8rem] font-black leading-[0.85] tracking-[-0.04em] text-white"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Best
            <br />
            Romantic
            <br />
            Destinations
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-[#f4ede7] sm:text-xl">
            The world's most romantic escapes for couples, anniversaries, honeymoons and intimate getaways.
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            Discover dreamy hotels, private dinners, scenic moments and the best destination ideas for your next couple trip.
          </p>
          <div className="mt-12 inline-flex items-center justify-center gap-3 rounded-full border border-[#D4AF37]/70 bg-[#D4AF37]/10 px-8 py-4 text-sm font-semibold tracking-[0.15em] text-[#F8F5F2]">
            Scroll To Explore
          </div>
        </div>
      </section>

      {/* INTRO CARD WITH SIDEBAR - Dark */}
      <section className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-6 sm:py-12 lg:py-16 overflow-hidden">
        <div className="grid grid-cols-1 gap-4 lg:gap-10 lg:grid-cols-[240px_minmax(0,1.2fr)]">
          <aside className="hidden h-fit self-start rounded-[30px] border border-slate-200/10 bg-white/90 p-4 sm:p-6 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:block">
            <p className="text-xs uppercase tracking-[0.34em] text-slate-500">Quick Navigate</p>
            <div className="mt-6 space-y-2">
              {["overview", "featured", "india", "international", "months", "compare", "faq"].map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="block rounded-3xl px-4 py-3 text-sm font-semibold text-slate-700 capitalize transition hover:bg-[#F8F0D9]"
                >
                  {id === "overview" && "Overview"}
                  {id === "featured" && "Featured"}
                  {id === "india" && "India"}
                  {id === "international" && "International"}
                  {id === "months" && "Months"}
                  {id === "compare" && "Compare"}
                  {id === "faq" && "FAQs"}
                </a>
              ))}
            </div>
          </aside>
          <div className="space-y-16">
            <section className="rounded-3xl sm:rounded-[40px] border border-white/10 bg-[#0d1630]/90 p-4 sm:p-6 lg:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
              <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
                <div className="relative overflow-hidden rounded-2xl sm:rounded-[40px] h-56 sm:h-64 md:h-105">
                  <Image
                    src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg"
                    alt="Romantic destination image"
                    fill
                    sizes="(min-width: 768px) 700px, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#09122C]/80 via-[#09122C]/10 to-transparent" />
                </div>
                <div className="flex flex-col justify-center gap-3 sm:gap-6">
                  <span className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Editor's Choice</span>
                  <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-slate-300">#1 Romantic Escape</p>
                  <h2 className="text-2xl sm:text-4xl font-black leading-[0.95] text-white">Paris</h2>
                  <p className="max-w-2xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-300">
                    Paris is the unrivaled destination for couples who want iconic views, candlelit dinners and timeless luxury.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href="/travel/romantic-destinations/paris-for-couples"
                      className="inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09122C] transition hover:bg-[#e0c96d]"
                    >
                      Read Guide <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS - White (#FFFFFF) */}
      <div className="w-full overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
          <section id="featured" className="space-y-10">
            <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 p-4 sm:p-6 lg:p-10">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Featured Destinations</p>
              <h2
                className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                The romantic escapes every couple should consider
              </h2>
              <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">
                These curated destinations pair atmosphere, luxury and unforgettable couple moments for every travel style.
              </p>
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {featuredDestinations.map((destination) => (
                  <Link
                    key={destination.name}
                    href={destination.href}
                    className="group relative overflow-hidden rounded-3xl border border-slate-200/10 bg-slate-950 text-white shadow-xl transition hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(15,23,42,0.18)]"
                  >
                    <div className="relative h-72 overflow-hidden">
                      <Image
                        src={destination.image}
                        alt={destination.name}
                        fill
                        sizes="(min-width: 1280px) 260px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-[#09122C]/90 via-[#09122C]/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Featured</p>
                        <h3 className="mt-2 text-xl font-black text-white">{destination.name}</h3>
                        <p className="mt-1 text-sm text-slate-300">{destination.tagline}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* TOP 12 RANKING + DETAILED BREAKDOWN - Cream (#F8F5F2) */}
      <section className="w-full overflow-hidden bg-[#F8F5F2]">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          <div className="space-y-16">
            <section className="space-y-10">
              <div className="flex flex-col h-full rounded-3xl sm:rounded-[40px] border border-white/10 bg-[#0d1630]/90 p-4 sm:p-6 lg:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Top 12 Romantic Destinations</p>
                <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-300">
                  A romantic ranking tailored for couples who want beautiful scenery, privacy and unforgettable hotels.
                </p>
                <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
                  {rankings.map((item) => (
                    <div key={item.name} className="w-full min-w-0 overflow-hidden">
                      <div className="flex flex-col h-full rounded-3xl sm:rounded-[40px] border border-white/10 bg-[#0d1630]/90 p-6 sm:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl leading-tight wrap-break-word font-black text-white">
                          {item.rank}. {item.name}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">{item.style}</p>
                        <p className="mt-3 text-sm sm:text-base text-slate-300">{item.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="space-y-10">
              <div className="rounded-3xl sm:rounded-[40px] border border-white/10 bg-[#0d1630]/90 p-4 sm:p-6 lg:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl">
                <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Detailed Destination Breakdown</p>
                <h2 className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-white">
                  Explore the top romantic destinations in depth
                </h2>
                <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-300">
                  A closer look at destinations that deliver the most memorable couple experiences.
                </p>
                <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
                  {detailedBreakdown.map((destination) => (
                    <div
                      key={destination.name}
                      className="group overflow-visible rounded-3xl sm:rounded-4xl border border-white/10 bg-[#09122C]/80 transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(0,0,0,0.3)]"
                    >
                      <div className="relative h-48 sm:h-64 overflow-hidden rounded-t-3xl sm:rounded-t-4xl">
                        <Image
                          src={destination.image}
                          alt={destination.alt}
                          fill
                          sizes="(min-width: 1024px) 400px, 100vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4 sm:p-6">
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white">{destination.name}</h3>
                        <p className="mt-4 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-300">{destination.highlight}</p>
                        <p className="mt-4 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-300">{destination.description}</p>
                        <div className="mt-6 space-y-3 text-xs sm:text-sm text-slate-300">
                          <p>
                            <span className="font-semibold text-white">Best for:</span> {destination.bestFor}
                          </p>
                          <p>
                            <span className="font-semibold text-white">Peak season:</span> {destination.season}
                          </p>
                        </div>
                        <Link
                          href={destination.href}
                          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#09122C] transition hover:bg-[#e0c96d]"
                        >
                          Learn more <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* INDIA SECTION - Dark (#09122C) */}
      <section id="india" className="w-full overflow-hidden bg-[#09122C]">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-3xl sm:rounded-[40px] border border-white/10 bg-[#0d1630]/90 p-4 sm:p-6 lg:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Romantic Places In India</p>
            <h2
              className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-white"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Best Romantic Destinations In India
            </h2>
            <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-300">
              From royal palaces to misty hill stations, India offers some of the world's most romantic escapes for couples seeking culture, luxury and intimacy.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {indiaDestinations.map((destination) => (
                <Link
                  key={destination.name}
                  href={destination.href}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#09122C]/80 text-white shadow-xl transition hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(0,0,0,0.3)]"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={destination.image}
                      alt={destination.alt}
                      fill
                      sizes="(min-width: 1024px) 400px, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#09122C]/90 via-[#09122C]/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">{destination.budget}</p>
                      <h3 className="mt-2 text-2xl font-black">{destination.name}</h3>
                      <p className="mt-1 text-sm text-slate-300">{destination.highlight}</p>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">{destination.bestFor}</span>
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]">{destination.score}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL SECTION (Country Sections) - White (#FFFFFF) */}
      <section id="international" className="w-full overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Best Romantic Destinations By Country</p>
            <h2
              className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              The most romantic countries for couple travel
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-2">
              {countrySections.map((country) => (
                <article key={country.id} className="rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-[#09122C] p-4 sm:p-6 lg:p-8 text-white">
                  <h3 className="text-lg sm:text-2xl lg:text-3xl font-black">{country.title}</h3>
                  <p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">{country.subtitle}</p>
                  <p className="mt-5 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-300">{country.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDIA + INTERNATIONAL COMPARISON - Cream (#F8F5F2) */}
      <section className="w-full overflow-hidden bg-[#F8F5F2]">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 bg-white p-4 sm:p-6 lg:p-10 shadow-[0_30px_70px_rgba(15,23,42,0.08)]">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Side by Side</p>
            <h2
              className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Best Romantic Destinations In India vs International
            </h2>
            <p className="mt-4 max-w-3xl text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-600">
              Whether you're dreaming of a palace stay in India or a villa in the Maldives, compare top destinations across both worlds.
            </p>
            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              {/* India Side */}
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-6">Best Romantic Destinations In India</h3>
                <div className="space-y-4">
                  {indiaComparisonDestinations.map((item) => (
                    <div key={item.name} className="rounded-3xl border border-slate-200/10 bg-[#09122C] p-5 text-white">
                      <h4 className="text-lg font-black text-[#D4AF37]">{item.name}</h4>
                      <p className="mt-2 text-sm text-slate-300"><span className="font-semibold text-white">Highlight:</span> {item.highlight}</p>
                      <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
                        <span>Vibe: {item.vibe}</span>
                        <span>Best: {item.bestSeason}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* International Side */}
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-6">Best Romantic Destinations Internationally</h3>
                <div className="space-y-4">
                  {internationalComparisonDestinations.map((item) => (
                    <div key={item.name} className="rounded-3xl border border-slate-200/10 bg-[#09122C] p-5 text-white">
                      <h4 className="text-lg font-black text-[#D4AF37]">{item.name}</h4>
                      <p className="mt-2 text-sm text-slate-300"><span className="font-semibold text-white">Highlight:</span> {item.highlight}</p>
                      <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
                        <span>Vibe: {item.vibe}</span>
                        <span>Best: {item.bestSeason}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BY MONTH - Dark (#09122C) */}
      <section id="months" className="w-full overflow-hidden bg-[#09122C]">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-3xl sm:rounded-[40px] border border-white/10 bg-[#0d1630]/90 p-4 sm:p-6 lg:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Best Romantic Destinations By Month</p>
            <h2
              className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-white"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Month-by-month romantic travel inspiration
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-2">
              {monthSections.map((month) => (
                <article key={month.id} className="rounded-3xl sm:rounded-4xl border border-white/10 bg-[#09122C] p-4 sm:p-6 lg:p-8 text-white">
                  <h3 className="text-2xl sm:text-3xl lg:text-5xl leading-tight wrap-break-word font-black">{month.title}</h3>
                  <p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">{month.subtitle}</p>
                  <p className="mt-5 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-300">{month.description}</p>
                  <ul className="mt-5 space-y-3 text-xs sm:text-sm text-slate-300">
                    {month.highlights.map((highlight) => (
                      <li key={highlight} className="rounded-2xl sm:rounded-3xl border border-white/10 bg-[#0b1324]/90 p-3 sm:p-4">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISONS - White (#FFFFFF) */}
      <section id="compare" className="w-full overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-3xl sm:rounded-[40px] border border-slate-200/10 p-4 sm:p-6 lg:p-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Comparison Pages</p>
            <h2
              className="mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-slate-900"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Helpful pairwise comparisons for romantic destination search
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
              {comparisonPages.map((page) => (
                <Link
                  key={page.title}
                  href={page.href}
                  className="group rounded-3xl sm:rounded-4xl border border-slate-200/10 bg-[#09122C] p-4 sm:p-6 lg:p-8 text-white transition hover:-translate-y-1 hover:bg-[#0d1730]"
                >
                  <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Compare</p>
                  <h3 className="mt-4 text-lg sm:text-2xl lg:text-3xl font-black">{page.title}</h3>
                  <p className="mt-4 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-300">{page.summary}</p>
                  <span className="mt-6 inline-flex text-xs sm:text-sm font-semibold text-[#D4AF37]">
                    Read the comparison →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FILTER - Cream (#F8F5F2) */}
      <section className="w-full overflow-hidden bg-[#F8F5F2]">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
          <InteractiveFilterSection
            destinations={destinations}
            additionalDeepDives={additionalDeepDives}
            destinationTagMap={destinationTagMap}
            filterTags={filterTags}
            heading="Find romantic destinations by mood, budget, region and style"
          />
        </div>
      </section>

      {/* E-E-A-T BLOCK - Dark (#09122C) */}
      <section className="w-full overflow-hidden bg-[#09122C]">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-3xl sm:rounded-[40px] border border-white/10 bg-[#0d1630]/90 p-4 sm:p-6 lg:p-10 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">E-E-A-T</p>
                <h2
                  className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.06em] text-white"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  Why Trust LoveVerse
                </h2>
                <p className="mt-4 text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-300">
                  Every romantic destination we recommend is backed by expert research, editorial review and real couple insights — so you can plan with confidence.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="rounded-3xl border border-white/10 bg-[#09122C] p-5 sm:p-6 text-white">
                  <p className="text-2xl sm:text-3xl font-black text-[#D4AF37]">50+</p>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300">Destinations researched and reviewed by our travel team</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#09122C] p-5 sm:p-6 text-white">
                  <p className="text-2xl sm:text-3xl font-black text-[#D4AF37]">100+</p>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300">Destination guides published across LoveVerse</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#09122C] p-5 sm:p-6 text-white">
                  <p className="text-2xl sm:text-3xl font-black text-[#D4AF37]">Editorial</p>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300">Travel editorial review process for every guide</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#09122C] p-5 sm:p-6 text-white">
                  <p className="text-2xl sm:text-3xl font-black text-[#D4AF37]">Annual</p>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300">Updated annually with new destinations and insights</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ - White (#FFFFFF) */}
      <section id="faq" className="w-full overflow-hidden bg-white">
        <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-3xl border border-slate-200/10 bg-white p-8 sm:p-10 shadow-[0_30px_70px_rgba(15,23,42,0.08)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">FAQs</p>
            <h2
              className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Frequently asked questions about romantic travel
            </h2>
            <div className="mt-8 space-y-6">
              {faqEntries.map((faq) => (
                <div key={faq.question} className="rounded-3xl border border-slate-200/10 bg-[#f8fafc] p-6">
                  <h3 className="text-xl font-semibold text-slate-900">{faq.question}</h3>
                  <p className="mt-3 text-sm sm:text-base leading-7 text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}