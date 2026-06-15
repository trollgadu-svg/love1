import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import InteractiveFilterSection from "./InteractiveFilterSection";

export const metadata: Metadata = {
  title: "Best Proposal Destinations In The World & India (2026) | LoveVerse",
  description:
    "Discover The world's most romantic proposal destinations including Maldives, Paris, Bali, Santorini and top Indian destinations like Kashmir, Goa, Udaipur. A premium travel guide for every budget, month, country and couple type.",
  metadataBase: new URL("https://myloveverse.com"),
  keywords: [
    "Best Proposal Destinations",
    "Proposal destinations",
    "Proposal destinations India",
    "romantic places in India for couples",
    "luxury proposal destinations India",
    "romantic proposal destinations",
    "luxury Proposal destinations",
    "Proposal travel guide",
    "honeymoon places India",
    "destinations for couples",
    "best Proposal places",
    "romantic destinations India",
    "international proposal destinations",
    "weekend proposal trips India",
    "Proposal planning guide",
    "maldives vs bali Proposal",
    "paris vs santorini Proposal",
  ],
  alternates: {
    canonical: "https://myloveverse.com/travel/best-proposal-destinations",
  },
  openGraph: {
    title: "Best Proposal Destinations In The World & India (2026) | LoveVerse",
    description: "Explore The world's most romantic proposal destinations for couples. From Maldives to Kashmir — luxury escapes for every couple.",
    url: "https://myloveverse.com/travel/best-proposal-destinations",
    siteName: "LoveVerse",
    type: "article",
    images: [
      {
        url: "https://myloveverse.com/images/Proposal-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Best Proposal Destinations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Proposal Destinations In The World & India (2026) | LoveVerse",
    description: "Discover The world's most romantic proposal destinations — from Maldives to Kashmir.",
    images: ["https://myloveverse.com/images/Proposal-cover.jpg"],
  },
  other: {
    "article:published_time": "2026-06-04",
    "article:modified_time": "2026-06-04",
    "reviewedBy": "LoveVerse Travel Team",
    "reviewedByDescription": "50+ destinations researched, 100+ travel guides published.",
  },
  authors: [
    {
      name: "LoveVerse Travel Team",
    },
  ],
};

const destinations = [
  {
    name: "Maldives",
    score: "10/10",
    budget: "$4,000 - $25,000+",
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200",
    alt: "Maldives Proposal destination for couples",
    href: "/travel/proposal-destinations/maldives-proposal-guide",
  },
  {
    name: "Paris",
    score: "10/10",
    budget: "$3,000 - $15,000+",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200",
    alt: "Paris Proposal destination for couples",
    href: "/travel/proposal-destinations/paris-proposal-guide",
  },
  {
    name: "Santorini",
    score: "10/10",
    budget: "$3,500 - $18,000+",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200",
    alt: "Santorini Proposal destination for couples",
    href: "/travel/proposal-destinations/santorini-proposal-guide",
  },
  {
    name: "Bali",
    score: "9.8/10",
    budget: "$2,000 - $10,000+",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
    alt: "Bali Proposal destination for couples",
    href: "/travel/proposal-destinations/bali-proposal-guide",
  },
  {
    name: "Goa",
    score: "9.5/10",
    budget: "₹80,000 - ₹8,00,000+",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200",
    alt: "Goa Proposal destination for couples",
    href: "/travel/proposal-destinations/goa-proposal-guide",
  },
  {
    name: "Manali",
    score: "9.8/10",
    budget: "₹1,00,000 - ₹10,00,000+",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200",
    alt: "Manali Proposal destination for couples",
    href: "/travel/proposal-destinations/manali-proposal-guide",
  },
  {
    name: "Switzerland",
    score: "9.9/10",
    budget: "$5,000 - $20,000+",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200",
    alt: "Switzerland Proposal destination for couples",
    href: "/travel/proposal-destinations/switzerland-proposal-guide",
  },
  {
    name: "Bora Bora",
    score: "9.9/10",
    budget: "$8,000 - $40,000+",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
    alt: "Bora Bora Proposal destination for couples",
    href: "/travel/proposal-destinations/bora-bora-proposal-guide",
  },
  {
    name: "Kashmir",
    score: "9.6/10",
    budget: "₹1,50,000 - ₹8,00,000+",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764b2f?q=80&w=1200",
    alt: "Kashmir Proposal destination for couples",
    href: "/travel/proposal-destinations/kashmir-proposal-guide",
  },
  {
    name: "Udaipur",
    score: "9.2/10",
    budget: "₹1,20,000 - ₹12,00,000+",
    image: "https://images.unsplash.com/photo-1526481280698-7f0f4b2a9b3b?q=80&w=1200",
    alt: "Udaipur Proposal destination for couples",
    href: "/travel/proposal-destinations/udaipur-proposal-guide",
  },
  {
    name: "Andaman Islands",
    score: "9.4/10",
    budget: "₹1,20,000 - ₹8,00,000+",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941518/nopparuj-lamaikul-5rRWneZHerU-unsplash_na1jbe.jpg",
    alt: "Andaman Islands Proposal destination for couples",
    href: "/travel/proposal-destinations/andaman-proposal-guide",
  },
  {
    name: "Munnar",
    score: "9.0/10",
    budget: "₹90,000 - ₹7,00,000+",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200",
    alt: "Munnar Proposal destination for couples",
    href: "/travel/proposal-destinations/munnar-proposal-guide",
  },
];

const indiaDestinations = ["Goa", "Kashmir", "Udaipur", "Andaman Islands", "Munnar", "Manali"];
const internationalDestinations = ["Maldives", "Paris", "Santorini", "Bali", "Switzerland", "Bora Bora"];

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

const comparisonPages = [
  {
    title: "Maldives vs Bali Proposal",
    href: "/compare/maldives-vs-bali",
    summary: "Compare overwater villa seclusion with island culture and wellness retreats.",
  },
  {
    title: "Paris vs Santorini Proposal",
    href: "/compare/paris-vs-santorini",
    summary: "City romance versus cliffside sunsets for a Proposal that fits your mood.",
  },
  {
    title: "Goa vs Maldives Proposal",
    href: "/compare/goa-vs-maldives",
    summary: "Beach culture, value and nightlife versus private island luxury.",
  },
  {
    title: "Kashmir vs Manali Proposal",
    href: "/compare/kashmir-vs-manali",
    summary: "Lakehouse luxury and alpine serenity compared with foothill adventure and cozy retreats.",
  },
];

const monthSections = [
  {
    id: "july",
    title: "Best Proposal Destinations In July",
    subtitle: "The best summer romance escapes for sun, sea and soft evenings.",
    highlights: ["Maldives overwater luxury", "Santorini sunsets with cooler evenings", "Bali beach and cultural rhythms", "Goa boutique resorts and ocean dining"],
    description: "July is one of the most exciting months for Proposal planning because couples can choose warm, clear destinations, dramatic mountain retreats, or European escapes that feel both exclusive and effortless.",
  },
  {
    id: "august",
    title: "Best Proposal Destinations In August",
    subtitle: "Top picks for late-summer luxury and sun-soaked romance.",
    highlights: ["Switzerland alpine beauty", "Bora Bora private lagoons", "Udaipur royal palaces", "Kashmir tranquil houseboats"],
    description: "August lets couples extend summer with luxury mountain air, island calm, and cultural stops that feel intimate even when the world is busy.",
  },
  {
    id: "september",
    title: "Best Proposal Destinations In September",
    subtitle: "The ideal month for quieter crowds, softer light, and romantic discovery.",
    highlights: ["Santorini's golden glow", "Paris autumn alleys", "Bali rice terrace privacy", "Maldives clear lagoon days"],
    description: "September is the Proposal sweet spot: fewer tourists, gentler weather, and perfectly balanced destinations.",
  },
  {
    id: "october",
    title: "Best Proposal Destinations In October",
    subtitle: "Dreamy escapes for post-peak luxury and warm autumn romance.",
    highlights: ["Switzerland crisp elegance", "Maldives calm lagoons", "Paris cozy cafe culture", "Goa quiet beaches"],
    description: "October is perfect for couples who want the romance of clear skies without the crowds.",
  },
  {
    id: "november",
    title: "Best Proposal Destinations In November",
    subtitle: "Warm-weather luxury and destination variety for Proposalers.",
    highlights: ["Bali sunsets and spa rituals", "Maldives calm luxury", "Private island escapes", "India's gentle winter season"],
    description: "November is an excellent time to Proposal where the weather is warm and the atmosphere is relaxed.",
  },
  {
    id: "december",
    title: "Best Proposal Destinations In December",
    subtitle: "Magic escapes for festive romance and winter Proposal glow.",
    highlights: ["Switzerland snow-capped luxury", "Bora Bora overwater romance", "Paris holiday sparkle", "Andaman Islands warm beaches"],
    description: "December transforms a Proposal into a cinematic celebration with winter chalets and tropical island retreats.",
  },
];

const ProposalMistakes = [
  {
    title: "Waiting until the last minute to book",
    description: "Last-minute planning often means higher prices and fewer resorts, which can turn a romantic trip into a stressful scramble.",
  },
  {
    title: "Choosing a destination without matching travel styles",
    description: "A Proposal should reflect both partners — mismatched expectations can lead to disappointment instead of delight.",
  },
  {
    title: "Overpacking the schedule",
    description: "Trying to see everything leaves little room for relaxation, turning a Proposal into a hurried itinerary rather than a shared escape.",
  },
  {
    title: "Ignoring local seasonality and weather",
    description: "A dream destination can feel very different in the wrong season, so build your plans around ideal travel months.",
  },
];

const budgetSections = [
  {
    title: "Under $3K / ₹2.5L",
    description: "Chic beaches, cozy escapes and wellness retreats that feel luxe without stretching your Proposal budget.",
    href: "/travel/proposal-destinations?budget=under-3k",
  },
  {
    title: "$3K - $7K / ₹5L",
    description: "A balanced Proposal range for beautiful resorts, culinary highlights and private experiences.",
    href: "/travel/proposal-destinations?budget=3k-7k",
  },
  {
    title: "$7K+ / Luxury",
    description: "Top-tier Proposal spots with premium villas, private transfers and unforgettable adventure.",
    href: "/travel/proposal-destinations?budget=overnight-7k",
  },
];

const indiaBudgetSections = [
  { title: "Under ₹1 Lakh", desc: "Budget-friendly romantic getaways in India perfect for couples planning a proposal on a tighter budget.", href: "/travel/proposal-destinations?budget=under-1l" },
  { title: "₹1 - ₹2 Lakhs", desc: "Mid-range luxury with boutique stays, private dinners and memorable experiences across India.", href: "/travel/proposal-destinations?budget=1l-2l" },
  { title: "₹2 Lakhs+", desc: "Premium Indian proposal experiences with palace hotels, houseboats and five-star resorts.", href: "/travel/proposal-destinations?budget=above-2l" },
];

const coupleTypes = [
  { title: "Adventure Couples", desc: "Mountain treks, water sports and scenic expeditions for active duos.", href: "/travel/proposal-destinations?type=adventure", icon: "🏔️" },
  { title: "Luxury Couples", desc: "Five-star resorts, private villas and Michelin dining for discerning travelers.", href: "/travel/proposal-destinations?type=luxury", icon: "💎" },
  { title: "Budget Couples", desc: "Affordable yet romantic destinations that don't compromise on experience.", href: "/travel/proposal-destinations?type=budget", icon: "💰" },
  { title: "Beach Couples", desc: "Coastal escapes, island resorts and sunset shores for ocean lovers.", href: "/travel/proposal-destinations?type=beach", icon: "🏖️" },
  { title: "Mountain Couples", desc: "Alpine retreats, cozy cabins and scenic high-altitude romance.", href: "/travel/proposal-destinations?type=mountain", icon: "⛰️" },
  { title: "Cultural Couples", desc: "Heritage cities, historic hotels and immersive local experiences.", href: "/travel/proposal-destinations?type=culture", icon: "🏛️" },
];

const filterTags = ["All", "Beach", "Luxury", "Budget", "Adventure", "India", "International", "Europe", "Asia"];
const destinationTagMap = {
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
  { name: "Goa", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200", alt: "Goa Proposal destination", href: "/travel/proposal-destinations/goa-proposal-guide", description: "Goa pairs golden beaches with boutique resorts, coastal dining and a spirited nightlife. It's ideal for couples who want sun-soaked days, relaxed luxury and Portuguese heritage." },
  { name: "Kashmir", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780984410/naweedey-XHG0uFAlEGM-unsplash_gc4dnt.jpg", alt: "Kashmir Proposal destination", href: "/travel/proposal-destinations/kashmir-proposal-guide", description: "Kashmir offers mountain-houseboat romance, flower-scented gardens and snow-dusted adventures. Perfect for couples seeking quiet luxury and alpine scenery." },
  { name: "Udaipur", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941368/pranav-panchal-IEArgDckRuQ-unsplash_e8w4uv.jpg", alt: "Udaipur Proposal destination", href: "/travel/proposal-destinations/udaipur-proposal-guide", description: "Udaipur feels like a fairy-tale Proposal with palace hotels, boat rides on shimmering lakes and heritage dining. Couples love its royal aura." },
  { name: "Andaman Islands", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941518/nopparuj-lamaikul-5rRWneZHerU-unsplash_na1jbe.jpg", alt: "Andaman Islands Proposal destination", href: "/travel/proposal-destinations/andaman-proposal-guide", description: "The Andaman Islands delight couples with white-sand beaches, coral reefs and secluded luxury resorts — a top pick for marine lovers." },
];

const storyBlocks = [
  { id: "maldives", label: "01", name: "Maldives", headline: "The Ultimate Overwater Villa Fantasy", text: "The Maldives defines Proposal luxury with crystal lagoons, private deck dinners and villas that float above turquoise water.", highlights: ["Overwater suites with private pools", "Sunset cruises and marine adventures", "Butler service and candlelit dinners"], budget: "$4,000 - $25,000+", months: "November - April", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400" },
  { id: "paris", label: "02", name: "Paris", headline: "City Romance For Stylish Couples", text: "Paris is the perfect Proposal city for intimate museum days, Michelin meals and moonlit Seine walks.", highlights: ["Chic boutique hotels in Le Marais", "Gourmet dinners and wine bars", "Iconic streets and riverboat nights"], budget: "$3,000 - $15,000+", months: "April - June / September - October", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1400" },
  { id: "santorini", label: "03", name: "Santorini", headline: "Sunset Rituals On The Caldera", text: "Santorini blends dramatic cliffside views with boutique hotels and endless golden-hour moments.", highlights: ["Caldera-view suites and pools", "Private catamaran cruises", "Volcanic wine tasting"], budget: "$3,500 - $18,000+", months: "May - June / September", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1400" },
  { id: "switzerland", label: "04", name: "Switzerland", headline: "Alpine Romance In Luxury Chalets", text: "Switzerland is for couples who want crisp mountain air, stunning lakes and elegant chalet escape.", highlights: ["Luxury mountain lodges", "Scenic rail journeys", "Spa and snow-side dinners"], budget: "$5,000 - $20,000+", months: "June - September / December - March", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400" },
  { id: "bora-bora", label: "05", name: "Bora Bora", headline: "Lagoon Seclusion and Overwater Romance", text: "Bora Bora is the dream of private bungalows, quiet lagoons and personalised resort experiences.", highlights: ["Overwater villas with private decks", "Lagoon snorkeling and private sails", "Intimate in-villa dining"], budget: "$8,000 - $40,000+", months: "May - October", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400" },
  { id: "bali", label: "06", name: "Bali", headline: "Tropical Wellness and Cultural Discovery", text: "Bali blends affordable luxury with spiritual wellness, private villas and a lively arts scene.", highlights: ["Private pool villas", "Rice-terace walks and temples", "Wellness rituals and spa days"], budget: "$2,000 - $10,000+", months: "April - October", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg" },
  { id: "goa", label: "07", name: "Goa", headline: "Coastal Charm and Laidback Luxury", text: "Goa mixes lively beach culture with quiet boutique resorts, offering variety for couples seeking sun and style.", highlights: ["Beachfront resorts and shacks", "Portuguese history and cuisine", "Sunset cruises and laidback nights"], budget: "₹80,000 - ₹8,00,000+", months: "November - February", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1400" },
  { id: "kashmir", label: "08", name: "Kashmir", headline: "Valley Houseboats and Alpine Meadows", text: "Kashmir offers lakeside houseboats, saffron-scented evenings and dramatic mountain scenery.", highlights: ["Shikara rides on Dal Lake", "Meadow walks and mountain vistas", "Heritage stays with local cuisine"], budget: "₹1,50,000 - ₹8,00,000+", months: "April - October", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780984410/naweedey-XHG0uFAlEGM-unsplash_gc4dnt.jpg" },
];

const expandedFaq = [
  ["What is the best Proposal destination?","There is no single best destination; choose based on travel style, season, budget and the type of memories you want to create."],
  ["Which Proposal destination is cheapest?","Bali, Goa and select Southeast Asian islands can be very affordable when planned in advance."],
  ["Which Proposal destination is most romantic?","Paris, Santorini and Maldives are often cited as the most romantic for atmosphere and experiences."],
  ["Which is the best Proposal destination in India?","Kashmir, Udaipur, Goa and Andaman Islands are the top-rated Indian proposal destinations."],
  ["How long should a Proposal be?","5–10 days is common, but longer itineraries offer slower-paced memories and deeper exploration."],
  ["Do I need travel insurance for a Proposal?","Yes — travel insurance protects against cancellations, medical costs and unexpected delays."],
  ["How early should I book?","Book flights and premium resorts 4–9 months ahead for peak season travel; for off-season, 2–4 months may suffice."],
  ["Can we Proposal on a budget?","Absolutely — choose off-season travel, local experiences and budget-friendly stays to create a memorable trip."],
  ["What should I pack for a Proposal?","Pack versatile clothing, chargers, travel documents, basic meds, and items suited to your destination's weather."],
  ["What is the best Proposal destination under ₹1 Lakh?","Goa, Munnar and select destinations in Southeast Asia offer great experiences under ₹1 Lakh for couples."],
];

const chooseGuide = [
  { icon: "💰", title: "Budget", desc: "Set a realistic range for flights, hotels and experiences before browsing destinations." },
  { icon: "🌤️", title: "Season", desc: "Match your travel months to each destination's ideal weather window." },
  { icon: "✈️", title: "Travel Style", desc: "Resort luxury, cultural immersion or adventure — choose what fits your relationship." },
  { icon: "🔒", title: "Privacy", desc: "Consider how secluded you want the experience to be, from private villas to boutique hotels." },
  { icon: "🍽️", title: "Activities", desc: "From diving to fine dining — pick a destination that offers your shared passions." },
  { icon: "⏱️", title: "Flight Time", desc: "Long-haul flights can eat into your trip; balance travel time with destination appeal." },
];

const navLinks = [
  { id: "top-destinations", label: "Top Destinations" },
  { id: "luxury-picks", label: "Luxury Picks" },
  { id: "india-section", label: "India Destinations" },
  { id: "month-guide", label: "Month Guide" },
  { id: "budget", label: "Budget" },
  { id: "couple-types", label: "Couple Types" },
  { id: "comparisons", label: "Comparisons" },
  { id: "mistakes", label: "Mistakes" },
  { id: "faq", label: "FAQ" },
];

const destinationFinderQuestions = [
  { q: "What is your budget?", options: ["Under $3K / ₹2.5L", "$3K - $7K", "$7K+ / Luxury"] },
  { q: "India or International?", options: ["India", "International", "Both"] },
  { q: "Beach or Mountains?", options: ["Beach", "Mountains", "City"] },
  { q: "Luxury or Budget?", options: ["Luxury", "Mid-Range", "Budget"] },
];

export default function BestProposalDestinationsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Best Proposal Destinations",
    description: "The world's most romantic proposal destinations.",
    url: "https://myloveverse.com/travel/best-proposal-destinations",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "What is the best Proposal destination?", acceptedAnswer: { "@type": "Answer", text: "It depends on preferences: Maldives for beaches, Paris for city romance, Switzerland for mountains." } },
      { "@type": "Question", name: "Which Proposal destination is cheapest?", acceptedAnswer: { "@type": "Answer", text: "Bali, Goa and Munnar often offer excellent value for money." } },
      { "@type": "Question", name: "Which is the best Proposal destination in India?", acceptedAnswer: { "@type": "Answer", text: "Kashmir, Manali, Udaipur, Goa and Andaman Islands are top Indian Proposal spots." } },
      { "@type": "Question", name: "Best Proposal destination for winter?", acceptedAnswer: { "@type": "Answer", text: "Switzerland, Norway, and Japan offer magical winter experiences; for tropical warmth choose Maldives or Mauritius." } },
      { "@type": "Question", name: "Best Proposal destination for summer?", acceptedAnswer: { "@type": "Answer", text: "Northern summer suits Iceland, Norway fjords, and alpine regions; southern hemisphere beaches like Bali are great in northern winter." } },
      { "@type": "Question", name: "What is the best Proposal destination under ₹1 Lakh?", acceptedAnswer: { "@type": "Answer", text: "Goa, Munnar and some Southeast Asian destinations offer great experiences under ₹1 Lakh." } },
      { "@type": "Question", name: "Paris vs Santorini: which is better for couples?", acceptedAnswer: { "@type": "Answer", text: "Paris is city romance with museums and cuisine; Santorini is scenic sunsets and cliffside luxury." } },
      { "@type": "Question", name: "Bali vs Maldives: which Proposal is best?", acceptedAnswer: { "@type": "Answer", text: "Bali offers cultural depth and variety at lower cost; Maldives focuses on seclusion and luxury overwater stays." } },
      { "@type": "Question", name: "Can we Proposal on a budget?", acceptedAnswer: { "@type": "Answer", text: "Absolutely — choose off-season travel, local experiences and budget-friendly stays to create a memorable trip without overspending." } },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: destinations.map((d, i) => ({
      "@type": "ListItem", position: i + 1, url: `https://myloveverse.com${d.href}`, name: d.name,
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Travel", item: "https://myloveverse.com/travel" },
      { "@type": "ListItem", position: 3, name: "Best Proposal Destinations", item: "https://myloveverse.com/travel/best-proposal-destinations" },
    ],
  };

  const travelGuideSchema = {
    "@context": "https://schema.org",
    "@type": "TravelGuide",
    name: "Best Proposal Destinations",
    description: "A comprehensive travel guide to The world's most romantic proposal destinations.",
    url: "https://myloveverse.com/travel/best-proposal-destinations",
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Proposal Destinations In The World & India",
    description: "Discover The world's most romantic proposal destinations.",
    image: "https://myloveverse.com/images/Proposal-cover.jpg",
    author: { "@type": "Organization", name: "LoveVerse" },
    publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://myloveverse.com/logo.png" } },
    datePublished: "2026-06-04",
    dateModified: "2026-06-04",
  };

  return (
    <main className="relative overflow-x-hidden bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(travelGuideSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />

      <div id="reading-progress" className="fixed inset-x-0 top-0 z-50 h-1 origin-left scale-x-0 transform bg-linear-to-r from-[#D4AF37] via-[#f8b6d8] to-white shadow-xl transition-transform duration-150 ease-out" />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-cover bg-center min-h-[80vh] sm:min-h-[85vh]"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600')" }}
      >
        <div className="absolute inset-0 bg-[#09122C]/85" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at center, rgba(212,175,55,0.20), transparent 45%)" }} />
        <div className="relative mx-auto flex min-h-[80vh] sm:min-h-[85vh] max-w-7xl flex-col justify-center px-5 pb-14 text-center sm:px-6">
          <p className="text-sm uppercase tracking-[0.4em] text-[#D4AF37] opacity-90">
            THE LOVEVERSE EDITION
          </p>
          <h1 className="mt-5 text-[3.5rem] sm:text-[4.5rem] lg:text-[5.5rem] font-black leading-[0.9] tracking-[-0.03em] text-white" style={{ fontFamily: "var(--font-playfair), serif" }}>
            The World's Most
            <br />
            Romantic
            <br />
            Proposal Destinations
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-[#f4ede7] sm:text-lg">
            From Maldives To Kashmir — Luxury Escapes For Every Couple
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Expertly curated destinations across India and the world. Overwater villas, palace hotels, sunset cliffs and alpine retreats.
          </p>
          <div className="mt-8 inline-flex items-center justify-center gap-3 rounded-full border border-[#D4AF37]/70 bg-[#D4AF37]/10 px-8 py-4 text-sm font-semibold tracking-[0.15em] text-[#F8F5F2]">
            Scroll To Explore
          </div>
        </div>
      </section>

      {/* ===== EDITORIAL INTRO (SEO Content) ===== */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-18">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Editorial Introduction</p>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>
            Best Proposal Destinations In The World & India
          </h2>
          <div className="mt-6 space-y-5 text-sm sm:text-base leading-7 sm:leading-8 text-slate-600">
            <p>
              Choosing from the <strong>best proposal destinations</strong> in the world is one of the most exciting decisions
              a couple can make. Whether you dream of a secluded overwater villa in the Maldives, a candlelit dinner beneath
              the Eiffel Tower, or a houseboat stay in Kashmir, the perfect setting can transform your proposal into an
              unforgettable memory. This guide is designed for couples seeking <strong>romantic proposal destinations</strong>
              that combine luxury, intimacy, and once-in-a-lifetime experiences.
            </p>
            <p>
              Our team has researched over 50 locations across six continents and India to bring you this curated selection of
              <strong> luxury proposal destinations</strong>. From the turquoise lagoons of Bora Bora to the alpine
              serenity of Switzerland — and from the royal palaces of Udaipur to the beaches of Goa — each destination
              has been evaluated for romance, privacy, seasonal appeal, and overall couple experience. Whether this is
              your first <strong>proposal travel guide</strong> or you're a seasoned traveler, you'll find
              <strong> romantic places in India for couples</strong> and international <strong>destinations for couples</strong>
              that match every budget and travel style.
            </p>
            <p>
              We've included detailed rankings, month-by-month recommendations, budget breakdowns in both USD and INR,
              <strong> proposal destinations India</strong> guides, and expert tips to help you plan the perfect romantic
              getaway. Use this guide as your starting point to discover the <strong>best proposal places</strong> on earth
              — and begin crafting a love story that will last a lifetime.
            </p>
          </div>
        </div>
      </section>

      {/* ===== DESTINATION FINDER ===== */}
      <section className="bg-[#F8F5F2] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Find Your Match</p>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>
              Find Your Perfect Proposal Destination
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">Answer a few questions and we'll help narrow down the best destinations for you.</p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {destinationFinderQuestions.map((item) => (
                <div key={item.q} className="rounded-2xl border border-slate-200/10 bg-white p-5 text-left shadow-sm">
                  <p className="text-xs font-semibold text-slate-500">{item.q}</p>
                  <div className="mt-3 space-y-2">
                    {item.options.map((opt) => (
                      <Link key={opt} href={`/travel/proposal-destinations?q=${encodeURIComponent(opt.toLowerCase())}`} className="block rounded-xl bg-[#F8F5F2] px-4 py-2.5 text-sm text-slate-700 transition hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]">
                        {opt}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SIDEBAR LAYOUT ===== */}
      <section className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-6 lg:gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">

          {/* SIDEBAR */}
          <aside className="hidden h-fit self-start rounded-3xl border border-slate-200/10 bg-white/90 p-5 shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:block sticky top-24">
            <p className="text-xs uppercase tracking-[0.34em] text-slate-500">In This Guide</p>
            <div className="mt-5 space-y-1">
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`} className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-[#F8F0D9]">
                  {link.label}
                </a>
              ))}
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="space-y-12 sm:space-y-16">

            {/* ===== TOP 12 RANKING ===== */}
            <section id="top-destinations">
              <div className="rounded-3xl border border-white/10 bg-[#09122C] p-5 sm:p-6 lg:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
                <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Top Destinations</p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-white" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  Top 12 Proposal Destinations
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                  A luxury ranking crafted for couples who want a destination that feels cinematic, effortless and unforgettable.
                </p>
                <div className="mt-8 space-y-3">
                  {rankings.map((item) => (
                    <div key={item.name} className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1630]/80 p-4 sm:p-5 transition hover:bg-[#0f1a3a]">
                      <span className="absolute -right-2 -top-3 select-none text-[7rem] sm:text-[9rem] font-black leading-none text-white/5" style={{ fontFamily: "var(--font-playfair), serif" }}>
                        {String(item.rank).padStart(2, '0')}
                      </span>
                      <div className="relative">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-white">{item.name}</h3>
                            <p className="mt-0.5 text-xs uppercase tracking-[0.3em] text-[#D4AF37]">{item.style}</p>
                          </div>
                          <span className="shrink-0 text-xl sm:text-2xl font-black text-white/20">{String(item.rank).padStart(2, '0')}</span>
                        </div>
                        <p className="mt-1 max-w-xl text-sm text-slate-300">{item.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ===== INDIA DESTINATIONS SECTION ===== */}
            <section id="india-section">
              <div className="rounded-3xl border border-slate-200/10 bg-white p-5 sm:p-6 lg:p-8 shadow-[0_30px_70px_rgba(15,23,42,0.08)]">
                <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">India</p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  Best Proposal Destinations In India
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                  India offers some of the most diverse and romantic proposal destinations in the world — from houseboats in Kashmir to royal palaces in Udaipur.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {destinations.filter(d => indiaDestinations.includes(d.name)).map((d) => (
                    <Link key={d.name} href={d.href} className="group rounded-2xl border border-slate-200/10 bg-[#09122C] p-5 text-white transition hover:-translate-y-0.5 hover:bg-[#0d1730]">
                      <h3 className="text-lg font-black">{d.name}</h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.25em] text-[#D4AF37]">{d.score}</p>
                      <p className="mt-2 text-sm text-slate-300">{d.budget}</p>
                    </Link>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl border border-slate-200/10 bg-[#F8F5F2] p-5">
                  <h3 className="text-lg font-black text-slate-900">India Budget Guide</h3>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {indiaBudgetSections.map((item) => (
                      <Link key={item.title} href={item.href} className="rounded-xl bg-white p-4 text-left shadow-sm transition hover:shadow-md">
                        <p className="text-sm font-bold text-slate-900">{item.title}</p>
                        <p className="mt-1 text-xs text-slate-600">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ===== INDIA VS INTERNATIONAL ===== */}
            <section className="rounded-3xl border border-white/10 bg-[#09122C] p-5 sm:p-6 lg:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">India vs International</p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-white" style={{ fontFamily: "var(--font-playfair), serif" }}>
                India vs International Proposal Destinations
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                Compare the best of India with top international destinations to find the perfect fit for your proposal.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#0d1630]/80 p-5">
                  <h3 className="text-lg font-black text-[#D4AF37]">🇮🇳 Best In India</h3>
                  <div className="mt-4 space-y-2">
                    {indiaDestinations.map((name) => {
                      const d = destinations.find(x => x.name === name);
                      return d ? (
                        <Link key={d.name} href={d.href} className="flex items-center justify-between rounded-xl bg-[#09122C]/90 px-4 py-3 text-sm text-slate-200 transition hover:bg-[#D4AF37]/10">
                          <span>{d.name}</span>
                          <span className="text-xs text-[#D4AF37]">{d.budget}</span>
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0d1630]/80 p-5">
                  <h3 className="text-lg font-black text-[#D4AF37]">🌍 International</h3>
                  <div className="mt-4 space-y-2">
                    {internationalDestinations.map((name) => {
                      const d = destinations.find(x => x.name === name);
                      return d ? (
                        <Link key={d.name} href={d.href} className="flex items-center justify-between rounded-xl bg-[#09122C]/90 px-4 py-3 text-sm text-slate-200 transition hover:bg-[#D4AF37]/10">
                          <span>{d.name}</span>
                          <span className="text-xs text-[#D4AF37]">{d.budget}</span>
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* ===== LUXURY PICKS ===== */}
            <section id="luxury-picks" className="bg-white">
              <div className="rounded-3xl border border-slate-200/10 bg-white p-5 sm:p-6 lg:p-8 shadow-[0_30px_70px_rgba(15,23,42,0.08)]">
                <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Luxury Picks</p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  Expert Destination Stories
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                  In-depth destination guides for the world's most romantic proposal locations.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-5 sm:gap-6">
                  {storyBlocks.map((story) => (
                    <div key={story.id} className="group overflow-hidden rounded-2xl border border-slate-200/10 bg-[#09122C] transition hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
                      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr]">
                        <div className="relative h-52 sm:h-60 overflow-hidden">
                          <Image src={story.image} alt={story.name} fill sizes="(min-width: 768px) 500px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                        </div>
                        <div className="p-5 sm:p-6 lg:p-8">
                          <span className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">{story.label}</span>
                          <h3 className="mt-2 text-xl sm:text-2xl font-black text-white">{story.name}</h3>
                          <p className="mt-2 text-sm font-medium text-slate-200">{story.headline}</p>
                          <p className="mt-3 text-sm leading-6 text-slate-300">{story.text}</p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {story.highlights.slice(0, 3).map((highlight) => (
                              <span key={highlight} className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#D4AF37]">{highlight}</span>
                            ))}
                          </div>
                          <div className="mt-4 grid grid-cols-2 gap-3">
                            <div className="rounded-xl border border-white/10 bg-[#0b1324]/90 p-3">
                              <span className="block text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Budget</span>
                              <p className="mt-1 text-xs sm:text-sm font-semibold text-white">{story.budget}</p>
                            </div>
                            <div className="rounded-xl border border-white/10 bg-[#0b1324]/90 p-3">
                              <span className="block text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Best Months</span>
                              <p className="mt-1 text-xs sm:text-sm font-semibold text-white">{story.months}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ===== HOW TO CHOOSE ===== */}
            <section className="bg-[#F8F5F2] rounded-3xl p-5 sm:p-6 lg:p-8">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Planning Guide</p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>
                How To Choose A Proposal Destination
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                Six factors every couple should consider before booking their dream proposal trip.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {chooseGuide.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-slate-200/10 bg-white p-5 shadow-sm">
                    <span className="text-2xl">{item.icon}</span>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== PROPOSAL MISTAKES ===== */}
            <section id="mistakes">
              <div className="rounded-3xl border border-white/10 bg-[#09122C] p-5 sm:p-6 lg:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
                <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Common Mistakes</p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-white" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  Proposal Planning Mistakes To Avoid
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  Avoid these common planning missteps that can turn your dream escape into a missed opportunity.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {ProposalMistakes.map((item) => (
                    <div key={item.title} className="rounded-2xl border border-white/10 bg-[#0d1630]/80 p-4 sm:p-5 text-left">
                      <h3 className="text-sm sm:text-base font-bold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ===== COMPARISONS ===== */}
            <section id="comparisons" className="bg-white">
              <div className="rounded-3xl border border-slate-200/10 bg-white p-5 sm:p-6 lg:p-8 shadow-[0_30px_70px_rgba(15,23,42,0.08)]">
                <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Comparisons</p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  Destination Comparisons
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                  Side-by-side comparisons of the most debated proposal destinations.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {comparisonPages.map((page) => (
                    <Link key={page.title} href={page.href} className="group rounded-2xl border border-slate-200/10 bg-[#09122C] p-5 sm:p-6 text-white transition hover:-translate-y-0.5 hover:bg-[#0d1730]">
                      <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Compare</p>
                      <h3 className="mt-3 text-lg sm:text-xl font-black">{page.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{page.summary}</p>
                      <span className="mt-3 inline-flex text-xs font-semibold text-[#D4AF37]">Read comparison →</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* ===== MONTH GUIDE ===== */}
            <section id="month-guide" className="bg-[#09122C] rounded-3xl p-5 sm:p-6 lg:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Month Guide</p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-white" style={{ fontFamily: "var(--font-playfair), serif" }}>
                Best By Month
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                Month-by-month proposal inspiration for every season.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {monthSections.map((month) => (
                  <article key={month.id} className="rounded-2xl border border-white/10 bg-[#0d1630]/80 p-5 sm:p-6 text-white">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-black">{month.title}</h3>
                    <p className="mt-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37]">{month.subtitle}</p>
                    <p className="mt-4 text-sm leading-6 text-slate-300">{month.description}</p>
                    <ul className="mt-4 space-y-2">
                      {month.highlights.map((highlight) => (
                        <li key={highlight} className="rounded-xl border border-white/10 bg-[#09122C]/90 p-3 text-xs sm:text-sm text-slate-300">{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* ===== BUDGET ===== */}
            <section id="budget" className="bg-white">
              <div className="rounded-3xl border border-slate-200/10 bg-white p-5 sm:p-6 lg:p-8 shadow-[0_30px_70px_rgba(15,23,42,0.08)]">
                <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Budget</p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  Best By Budget
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                  Find the best destinations based on how much you want to invest in hotels, dining and experiences.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {budgetSections.map((item) => (
                    <Link key={item.title} href={item.href} className="rounded-2xl border border-slate-200/10 bg-[#09122C] p-5 text-white transition hover:-translate-y-0.5 hover:bg-[#0d1730]">
                      <h3 className="text-lg sm:text-xl font-black">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            {/* ===== COUPLE TYPES ===== */}
            <section id="couple-types" className="bg-[#F8F5F2] rounded-3xl p-5 sm:p-6 lg:p-8">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">By Couple Type</p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-slate-900" style={{ fontFamily: "var(--font-playfair), serif" }}>
                Find Your Travel Style
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                Adventure, luxury, beach or mountain — discover destinations tailored to the way you travel together.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {coupleTypes.map((item) => (
                  <Link key={item.title} href={item.href} className="rounded-2xl border border-slate-200/10 bg-white p-5 shadow-sm transition hover:shadow-md">
                    <span className="text-2xl">{item.icon}</span>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
                  </Link>
                ))}
              </div>
            </section>

            {/* ===== FILTER SECTION ===== */}
            <InteractiveFilterSection
              destinations={destinations}
              additionalDeepDives={additionalDeepDives}
              destinationTagMap={destinationTagMap}
              filterTags={filterTags}
            />

            {/* ===== WHY TRUST LOVEVERSE ===== */}
            <section className="rounded-3xl border border-slate-200/10 bg-white p-5 sm:p-6 lg:p-8 shadow-[0_30px_70px_rgba(15,23,42,0.08)]">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Why Trust LoveVerse</p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200/10 bg-[#09122C] p-5 text-center text-white">
                  <p className="text-3xl font-black text-[#D4AF37]">50+</p>
                  <p className="mt-2 text-sm text-slate-300">Destinations Researched</p>
                </div>
                <div className="rounded-2xl border border-slate-200/10 bg-[#09122C] p-5 text-center text-white">
                  <p className="text-3xl font-black text-[#D4AF37]">100+</p>
                  <p className="mt-2 text-sm text-slate-300">Travel Guides Published</p>
                </div>
                <div className="rounded-2xl border border-slate-200/10 bg-[#09122C] p-5 text-center text-white">
                  <p className="text-3xl font-black text-[#D4AF37]">Editorial</p>
                  <p className="mt-2 text-sm text-slate-300">Review Process</p>
                </div>
                <div className="rounded-2xl border border-slate-200/10 bg-[#09122C] p-5 text-center text-white">
                  <p className="text-3xl font-black text-[#D4AF37]">Experts</p>
                  <p className="mt-2 text-sm text-slate-300">Luxury Travel Specialists</p>
                </div>
              </div>
            </section>

            {/* ===== FAQ ===== */}
            <section id="faq" className="bg-[#09122C] rounded-3xl p-5 sm:p-6 lg:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]">FAQ</p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-white" style={{ fontFamily: "var(--font-playfair), serif" }}>
                Frequently Asked Questions
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {expandedFaq.map(([question, answer]) => (
                  <div key={question} className="rounded-2xl border border-white/10 bg-[#0d1630]/80 p-5 text-left">
                    <h3 className="text-sm sm:text-base font-bold text-white">{question}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== CTA ===== */}
            <section className="relative overflow-hidden rounded-3xl bg-[#09122C] p-8 sm:p-12 lg:p-16 text-center shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14),transparent_35%)]" />
              <div className="relative">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] text-white" style={{ fontFamily: "var(--font-playfair), serif" }}>
                  Ready To Plan The Proposal Of Your Dreams?
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  Discover the perfect destination, design your luxury experience, and step into a proposal that feels curated, cinematic, and unforgettable.
                </p>
                <Link href="/travel/proposal-destinations" className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#D4AF37] px-8 py-3 text-sm font-semibold text-[#09122C] shadow-[0_24px_90px_rgba(212,175,55,0.3)] transition hover:bg-[#e0c96d]">
                  Explore All Guides →
                </Link>
              </div>
            </section>

            {/* ===== FOOTER ===== */}
            <section className="rounded-3xl bg-[#09122C] p-6 sm:p-8 text-center">
              <div className="flex flex-col items-center justify-center gap-3 text-xs text-slate-400 sm:flex-row sm:gap-6">
                <span className="uppercase tracking-[0.3em] text-[#D4AF37]">LoveVerse Editorial</span>
                <span>Updated June 2026</span>
                <span>24 min read</span>
                <span>50+ destinations researched</span>
              </div>
            </section>

          </div>
        </div>
      </section>

      <script dangerouslySetInnerHTML={{
        __html: `
          (function() {
            const progress = document.getElementById('reading-progress');
            if (!progress) return;
            const update = () => {
              const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
              const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
              const progressRatio = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;
              progress.style.transform = 'scaleX(' + progressRatio + ')';
            };
            document.addEventListener('scroll', update, { passive: true });
            update();
          })();
        `,
      }} />
    </main>
  );
}