import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  ArrowRight,
  Clock,
  CheckCircle,
  Star,
  Shield,
  User,
  DollarSign,
  MapPin,
  Camera,
  Sun,
  UtensilsCrossed,
  Building,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "pune-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const BASE_URL = "https://www.myloveverse.com";
const SITE_NAME = "LoveVerse";
const LOGO_URL = "https://www.myloveverse.com/logo.png";
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-akhil-dasari-2160057282-36817688_rbr4zr.webp";
const PUBLISHED_DATE = "2026-07-23";
const MODIFIED_DATE = "2026-07-23";
const READING_TIME = 25;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "25 Best Pune Proposal Ideas (2026) ❤️ Romantic Places to Propose + Hidden Spots",
  description:
    "Planning to propose in Pune? Discover 25 beautiful proposal spots, romantic restaurants, lakes, forts, gardens, luxury hotels, budget ideas, real planning tips, best timings, and hidden places for an unforgettable proposal.",
  keywords: [
    "Pune proposal ideas",
    "best places to propose in Pune",
    "romantic places in Pune",
    "proposal places Pune",
    "luxury proposal Pune",
    "budget proposal Pune",
    "rooftop proposal Pune",
    "private proposal Pune",
    "sunset proposal Pune",
    "garden proposal Pune",
    "proposal ideas for girlfriend Pune",
    "Shaniwar Wada proposal",
    "Sinhagad Fort proposal",
    "Mulshi Lake proposal",
    "Lavasa proposal",
    "Pune-Okayama Friendship Garden proposal",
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
    title: "25 Best Pune Proposal Ideas (2026) | LoveVerse",
    description:
      "Discover 25 romantic Pune proposal ideas with real locations, planning tips, budgets, and photo-worthy spots for an unforgettable proposal in Pune.",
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
        alt: "Best Pune proposal ideas — romantic places to propose in Pune with Sinhagad Fort sunset view",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Pune Proposal Ideas (2026)",
    description:
      "Discover 25 romantic Pune proposal ideas with real locations, planning tips, budgets, and photo-worthy spots for an unforgettable proposal in Pune.",
    images: [HERO_IMAGE],
  },
  other: { "theme-color": "#ec4899" },
};

// ── Types ───────────────────────────────────────────────────────────────────

interface FAQItem {
  question: string;
  answer: string;
}

interface TOCItem {
  id: string;
  label: string;
}

interface ProposalLocation {
  title: string;
  location: string;
  category: string;
  bestTime: string;
  budget: string;
  budgetLabel: string;
  privacy: string;
  crowd: string;
  whyItWorks: string;
  planningTips: string[];
  photoOps: string;
  difficulty: string;
  nearbyCelebration: string;
  editorsPick?: boolean;
}

// ── FAQ Data ────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "What is the best place to propose in Pune?",
    answer:
      "The Pune-Okayama Friendship Garden (Pu La Deshpande Garden) is widely considered the most beautiful proposal spot in Pune — 10 acres of Japanese-style landscaped gardens with a central lake, cascading waterfalls, and over 1,500 species of plants. For a heritage setting, Shaniwar Wada with its 18th-century Maratha architecture and the iconic fountain offers a grand historical backdrop. Sinhagad Fort provides a dramatic hilltop setting with panoramic views of the Sahyadri ranges and the Khadakwasla Lake. For luxury, Paasha at JW Marriott offers the city's most spectacular rooftop dining with 360-degree views of Pune. For a lakeside proposal, Mulshi Lake with its serene waters and surrounding hills creates a peaceful, natural setting that feels far removed from the city.",
  },
  {
    question: "Where can I propose in Pune on a budget?",
    answer:
      "Pune has several free and low-cost romantic spots. Saras Baug is completely free — a historic garden with a Ganesh temple and a central pond, best visited early morning. Bund Garden is free and offers a beautiful lakeside setting with walking paths and flowering trees. Kamala Nehru Park on the hillside offers panoramic city views at no cost. Parvati Hill with its historic temple complex costs nothing to visit and offers stunning 360-degree views of Pune. Vetal Tekdi is a free hilltop with sunrise and sunset views over the city. Empress Garden costs only ₹20-30 entry and offers 39 acres of heritage botanical gardens. Your biggest expense will be the ring. Budget ₹500-2,000 for a simple setup with flowers and a cake at a public spot.",
  },
  {
    question: "Is Sinhagad Fort good for proposals?",
    answer:
      "Sinhagad Fort is an excellent proposal spot for adventurous couples who enjoy trekking and history. The fort, perched at 1,312 metres above sea level, offers breathtaking panoramic views of the Sahyadri mountain ranges, the Khadakwasla Lake, and the surrounding valleys. The best approach is a sunrise proposal — start the trek early (5:00 AM from the base village), reach the top by sunrise, and propose as the golden light floods the valley. The fort's historic walls, the Tanaji Malusare memorial, and the ancient gates add a sense of history and grandeur. The monsoon season (June-September) transforms the surrounding hills into lush green landscapes with waterfalls cascading down the cliffs. Weekday mornings are much quieter than weekends. The trek is moderate and takes about 45-60 minutes from the base.",
  },
  {
    question: "What is the best sunset proposal spot in Pune?",
    answer:
      "Vetal Tekdi (Vetal Hill) offers the most spectacular sunset views in Pune. The hilltop, one of the highest points in the city, provides a 360-degree panorama of Pune's skyline with the Sahyadri mountains forming the backdrop. The sunset here is breathtaking — the city lights begin to twinkle as the sky turns shades of orange and pink. Parvati Hill is another excellent sunset spot — the historic temple complex with its 103 steps leads to a viewpoint that overlooks the entire city. For a lakeside sunset, Bund Garden offers beautiful reflections of the setting sun on the water. For a rooftop sunset, Paasha at JW Marriott offers the most luxurious sunset dining experience with panoramic city views. Sunset timing is 5:30-6:00 PM in winter and 6:30-7:15 PM in summer.",
  },
  {
    question: "What is the best luxury proposal in Pune?",
    answer:
      "JW Marriott Pune offers the ultimate luxury proposal experience — book the Presidential Suite and arrange a private dinner on the suite's terrace with views of the Pune skyline. The hotel's Paasha rooftop restaurant is the city's most celebrated fine-dining destination, offering 360-degree views and a degustation menu. The Westin Pune in Koregaon Park offers a serene, wellness-focused luxury experience with its Heavenly Spa and seasonal dining. Conrad Pune in the heart of the business district offers contemporary luxury with its Zeera restaurant serving modern Indian cuisine. Hyatt Pune in Viman Nagar offers a sophisticated setting with its La Terrazza rooftop restaurant. Budget ₹50,000-2,50,000 for a luxury proposal depending on the hotel and arrangements. The hotel can arrange flower petals, a hidden photographer, and butler service.",
  },
  {
    question: "What is the best free proposal spot in Pune?",
    answer:
      "Bund Garden is the best free proposal spot in Pune — a beautiful lakeside garden with walking paths, flowering trees, and benches overlooking the water. The garden is well-maintained and offers a peaceful atmosphere, especially on weekday mornings. Saras Baug is another excellent free option — a historic garden with a central pond and the iconic Saras Baug Ganesh Temple. Kamala Nehru Park on the hillside offers panoramic city views at no cost. Vetal Tekdi is completely free and offers stunning sunrise and sunset views. Parvati Hill is free to visit and offers 360-degree views of the city from its temple complex. All these spots are at their best on weekday mornings when crowds are minimal.",
  },
  {
    question: "What is the best rooftop proposal in Pune?",
    answer:
      "Paasha at JW Marriott Pune is the city's most spectacular rooftop proposal venue. The open-air rooftop offers 360-degree panoramic views of the Pune skyline, the Sahyadri mountains in the distance, and the city lights twinkling below. The degustation menu with wine pairings creates a world-class dining experience. High Spirits in Koregaon Park offers a vibrant rooftop with a lively atmosphere and creative cocktails. The Mills in Kalyani Nagar offers a chic, industrial-chic rooftop with city views and European cuisine. Swig in Baner offers a trendy rooftop with panoramic views of the Baner hills. Budget ₹3,000-8,000 per person for a rooftop dinner proposal. Always book in advance and inform the restaurant about your proposal plans.",
  },
  {
    question: "How much does a Pune proposal cost?",
    answer:
      "A basic Pune proposal at a public spot like Bund Garden or Saras Baug costs under ₹2,000 — just the ring, flowers, and maybe a cake. A mid-range proposal at a restaurant with prior arrangement costs ₹5,000-25,000 including dinner. A rooftop dinner proposal at Paasha or High Spirits costs ₹15,000-40,000. A private garden proposal at the Pune-Okayama Friendship Garden with setup costs ₹10,000-20,000. A full luxury proposal at JW Marriott or The Westin with a suite, private dinner, and photographer could cost ₹50,000-2,50,000. The ring is additional in all cases. For budget-friendly options, see our low budget proposal ideas guide.",
  },
  {
    question: "Which restaurant in Pune is best for a proposal?",
    answer:
      "Paasha at JW Marriott offers the most spectacular proposal dining with 360-degree city views and a degustation menu. The Mills in Kalyani Nagar offers European cuisine in a chic, industrial-chic setting with city views. High Spirits in Koregaon Park offers a vibrant rooftop with creative cocktails and global cuisine. Swig in Baner offers a trendy rooftop with panoramic views of the Baner hills. Malaka Spice in Koregaon Park offers Southeast Asian cuisine in a beautiful garden setting with bamboo and water features. Arthur's Theme in Koregaon Park offers a cosy, European-style setting with a fireplace. Always inform the restaurant in advance — most will help with dessert surprises and table arrangements.",
  },
  {
    question: "What is the best winter proposal spot in Pune?",
    answer:
      "Pune's winter months (November-February) are perfect for outdoor proposals with temperatures between 15-28°C and clear skies. The Pune-Okayama Friendship Garden looks stunning in the cool winter morning light with the Japanese maples turning red and the central lake reflecting the clear blue sky. Sinhagad Fort is at its best in winter — the clear air offers spectacular views of the Sahyadri ranges stretching to the horizon. Mulshi Lake is beautiful in winter with the surrounding hills covered in green and the water calm and reflective. Bund Garden in the winter evening is pleasant with cool breezes and comfortable temperatures. Lavasa, the planned hill city, is especially romantic during winter with its European-style architecture and pleasant climate. Winter proposals in Pune are ideal because of the pleasant weather and clear skies.",
  },
  {
    question: "What is the best monsoon proposal in Pune?",
    answer:
      "Pune's monsoon (June-September) transforms the city and its surroundings into a lush green paradise. Sinhagad Fort is at its most dramatic during the rains — the fort's walls emerging from the mist, waterfalls cascading down the cliffs, and the surrounding valleys covered in a blanket of green. Mulshi Lake is stunning in the monsoon with the surrounding hills covered in waterfalls and the lake at its fullest. The Pune-Okayama Friendship Garden is lush and vibrant during the rains with the Japanese garden elements looking their best. For indoor monsoon options, Paasha's covered section offers rooftop views with protection from rain. The restaurants at JW Marriott or The Westin offer beautiful indoor settings with large windows. Always have a backup indoor plan during the monsoon season.",
  },
  {
    question: "What is the best private proposal in Pune?",
    answer:
      "For maximum privacy in Pune, book the Presidential Suite at JW Marriott with a private dinner setup on the terrace. The hotel can arrange everything discreetly with candlelight, flowers, and a private chef. Another option is Mulshi Lake on a weekday morning — the lake area is rarely crowded on weekdays, and the quiet shores with the surrounding hills offer complete privacy. The Pune-Okayama Friendship Garden on a weekday morning is also surprisingly private — the garden is large enough to find quiet corners away from other visitors. For a unique private experience, book a private dinner at one of the Lavasa resorts like Ekaant or The Orchid. The secluded coves near Mulshi offer natural privacy with stunning lake views.",
  },
  {
    question: "Can I propose at Shaniwar Wada?",
    answer:
      "Yes, Shaniwar Wada is one of Pune's most iconic proposal backdrops. The 18th-century Maratha fort-palace with its massive stone walls, the iconic fountain (the Hazari Karanje), and the grand Dilli Darwaza gate create a stunning historical setting. The best time is early morning (7:00-9:00 AM) when the monument opens and the area is relatively quiet. The garden area near the fountain is the most photogenic spot. The light and sound show in the evening (7:00-8:00 PM) tells the story of the Peshwas and creates a dramatic, atmospheric backdrop. Maintain respectful behaviour as this is a protected heritage site. Photography is allowed throughout the complex. After the proposal, explore the Shaniwar Peth neighbourhood's traditional eateries and enjoy a classic Maharashtrian meal.",
  },
  {
    question: "What are the best garden proposal spots in Pune?",
    answer:
      "The Pune-Okayama Friendship Garden (Pu La Deshpande Garden) is the best garden proposal spot in Pune — 10 acres of Japanese-style landscaped gardens with a central lake, cascading waterfalls, a bamboo grove, and over 1,500 species of plants. Empress Garden offers 39 acres of heritage botanical gardens with a beautiful rose garden, a glasshouse, and century-old trees. Saras Baug is a historic garden with a central pond and the iconic Saras Baug Ganesh Temple. Bund Garden offers a lakeside garden setting with walking paths and flowering trees. Kamala Nehru Park on the hillside offers panoramic city views with landscaped gardens. For more ideas, check our romantic proposal ideas guide.",
  },
  {
    question: "What photography tips work best for Pune proposals?",
    answer:
      "Golden hour (just after sunrise or before sunset) provides the best natural light for Pune proposal photos. Sinhagad Fort at sunrise with the golden light over the Sahyadri ranges and the mist in the valleys creates stunning photos. The Pune-Okayama Friendship Garden offers beautiful Japanese garden backdrops with good morning light — the central lake with the waterfall creates perfect reflections. Shaniwar Wada looks best in the early morning light when the stone walls glow golden. Vetal Tekdi at sunset with the city skyline in the background creates beautiful backlit silhouettes. A hidden photographer with a zoom lens works best for maintaining the element of surprise. For fort proposals, remember that the terrain can be uneven — bring appropriate footwear and protective gear for camera equipment.",
  },
  {
    question: "What is the best time of year for an outdoor proposal in Pune?",
    answer:
      "The winter months from November to February are perfect for outdoor proposals in Pune, with temperatures between 15-28°C and clear skies. December and January are the most pleasant months with cool mornings and evenings. October and March are transitional months with slightly warmer temperatures. The monsoon season (June-September) brings moderate to heavy rainfall but transforms the surrounding hills into lush green landscapes — Sinhagad Fort and Mulshi Lake are at their most beautiful during this period. Summer (March-June) is warm with temperatures reaching 35-38°C — choose shaded spots like the Pune-Okayama Friendship Garden early in the morning or plan for evening proposals at rooftop venues or hilltop viewpoints.",
  },
];

// ── 25 Pune Proposal Locations ────────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── GARDENS & PARKS ──
  {
    title: "Pune-Okayama Friendship Garden Japanese Romance",
    location: "Pu La Deshpande Garden, Sinhagad Road, Pune",
    category: "Gardens",
    bestTime: "7:00-9:30 AM or 4:00-5:30 PM",
    budget: "₹30-50 entry; flowers under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular Pune garden",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Pune-Okayama Friendship Garden, also known as Pu La Deshpande Garden, is a 10-acre Japanese-style landscaped garden that is widely considered Pune's most beautiful public garden. The garden features a central lake with a cascading waterfall, a traditional Japanese bridge, a bamboo grove, a zen rock garden, and over 1,500 species of plants including cherry blossom trees, Japanese maples, and bonsai specimens. The garden was designed with input from Japanese landscape architects, giving it an authentic Japanese aesthetic that is unique in Pune. The central lake with the waterfall creates a soothing soundscape, and the koi fish swimming in the clear water add to the serene atmosphere. The zen rock garden with its raked gravel patterns offers a minimalist, contemplative setting. The morning light filtering through the bamboo grove creates a magical, dappled effect perfect for photography.",
    planningTips: [
      "The best spot is the Japanese bridge over the central lake — iconic and photogenic",
      "Visit on a weekday morning for the most peaceful experience",
      "The garden opens at 7:00 AM — arrive early for the best light",
      "Carry a camera — the Japanese garden elements offer incredible photo variety",
      "Park at the Sinhagad Road entrance",
    ],
    photoOps: "Japanese bridge over lake, cascading waterfall, zen rock garden, bamboo grove light, koi pond reflections",
    difficulty: "Easy",
    nearbyCelebration: "Sinhagad Road restaurants or drive to Swargate for dining options",
    editorsPick: true,
  },
  {
    title: "Empress Garden Heritage Botanical Proposal",
    location: "Empress Garden, Ghorpadi, Pune",
    category: "Gardens",
    bestTime: "7:00-9:00 AM or 4:30-6:00 PM",
    budget: "₹20-30 entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "High — spacious garden with quiet corners",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Empress Garden, established in 1830 during the British Raj, is a 39-acre heritage botanical garden that is one of Pune's best-kept secrets. The garden features a stunning rose garden with over 200 varieties of roses, a Victorian-era glasshouse, a beautiful fern house, and century-old banyan and peepal trees that create a cathedral-like canopy. The garden's heritage — it was originally the private garden of the British Governor — adds historical significance. The rose garden is at its most beautiful from November to February when the roses are in full bloom. The glasshouse with its wrought-iron framework and climbing bougainvillea creates a romantic, colonial-era setting. The garden is remarkably quiet on weekday mornings, offering near-complete privacy. The combination of heritage architecture, botanical diversity, and peaceful atmosphere makes it ideal for a thoughtful, meaningful proposal.",
    planningTips: [
      "The best spot is the rose garden near the glasshouse — stunning floral backdrop",
      "Visit on a weekday morning for the most peaceful experience",
      "The garden is at its most beautiful during the rose bloom season (Nov-Feb)",
      "Carry a picnic blanket — the lawns near the glasshouse are well-maintained",
      "Combine with a visit to the nearby Ghorpadi village for a rural experience",
    ],
    photoOps: "Rose garden with 200 varieties, Victorian glasshouse, century-old banyan trees, fern house greenery",
    difficulty: "Easy",
    nearbyCelebration: "Ghorpadi or Camp area restaurants — Dario's or Cafe Goodluck nearby",
    editorsPick: true,
  },
  {
    title: "Saras Baug Historic Garden Temple Proposal",
    location: "Saras Baug, Parvati, Pune",
    category: "Gardens",
    bestTime: "6:30-8:30 AM or 5:00-6:30 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular local garden",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Saras Baug is one of Pune's most historic gardens, built in the 18th century by the Peshwas. The garden features a large central pond with the iconic Saras Baug Ganesh Temple at its centre, connected by a bridge. The garden's design incorporates traditional Maratha landscape elements with flowering trees, manicured lawns, and walking paths. The early morning atmosphere with local residents walking and exercising creates a warm, community vibe. The temple's spire reflected in the pond water creates one of Pune's most photographed scenes. For couples who appreciate history, culture, and simple beauty, a proposal here is genuine and heartfelt — the combination of heritage, spirituality, and natural beauty creates a uniquely Pune experience.",
    planningTips: [
      "The best spot is the bridge leading to the temple — stunning reflection shots",
      "Visit on a weekday morning for a quieter experience",
      "The garden is at its most beautiful during the flowering season (Oct-Feb)",
      "Carry a camera — the temple reflections in the pond are iconic",
      "After the proposal, visit the nearby Parvati Hill temple complex",
    ],
    photoOps: "Ganesh Temple reflected in pond, historic bridge, traditional Maratha garden design, morning light on water",
    difficulty: "Easy",
    nearbyCelebration: "Parvati area restaurants or drive to Swargate for traditional Maharashtrian meals",
  },
  {
    title: "Bund Garden Lakeside Serenade",
    location: "Bund Garden, Bund Garden Road, Pune",
    category: "Gardens",
    bestTime: "6:30-8:30 AM or 4:30-6:00 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular lakeside garden",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Bund Garden is a beautiful lakeside garden in the heart of Pune, built around a historic bund (dam) constructed by the British. The garden features a large lake with walking paths, flowering trees including gulmohar and jacaranda, and benches overlooking the water. The lake attracts a variety of birds, making it a popular spot for birdwatchers. The early morning atmosphere with the mist rising from the lake and the birds active creates a peaceful, natural setting. The sunset views over the lake with the city skyline in the background are beautiful. The garden is well-maintained and offers a relaxed, community atmosphere. For couples who appreciate simple, natural beauty, a lakeside proposal here is romantic without being over-the-top.",
    planningTips: [
      "The best spot is the lakeside bench area near the bund — beautiful water views",
      "Visit on a weekday morning for a quieter experience",
      "Carry bird-watching binoculars for a pre-proposal activity",
      "The garden is at its most beautiful during the flowering season (March-June for gulmohar)",
      "Combine with a walk through the nearby Koregaon Park area",
    ],
    photoOps: "Lake reflections at sunset, flowering gulmohar trees, bird sightings, lakeside walking paths",
    difficulty: "Easy",
    nearbyCelebration: "Koregaon Park restaurants — Malaka Spice or Arthur's Theme nearby",
  },
  {
    title: "Kamala Nehru Park Hilltop Garden",
    location: "Kamala Nehru Park, Bhamburda, Pune",
    category: "Gardens",
    bestTime: "6:30-8:30 AM or 5:00-6:30 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular hilltop park",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Kamala Nehru Park is a beautifully landscaped hilltop garden that offers panoramic views of Pune city. The park features manicured lawns, flowering shrubs, a children's play area, and several viewpoints that overlook the city. The hilltop location provides a unique perspective of Pune — you can see the entire city spread out below with the Sahyadri mountains forming the backdrop. The sunset views from here are spectacular — the city lights begin to twinkle as the sky turns orange and pink. The park is well-maintained and popular with morning walkers and families. For couples who want a city-view proposal without the cost of a rooftop restaurant, this is an excellent free alternative. The combination of garden beauty and panoramic views creates a memorable proposal setting.",
    planningTips: [
      "The best spot is the main viewpoint overlooking the city — stunning panorama",
      "Visit at sunset for the most beautiful light and city views",
      "Carry a camera — the city panorama is incredible",
      "The park is popular with families on weekends — choose a weekday",
      "Combine with a visit to the nearby Vetal Tekdi for more views",
    ],
    photoOps: "Panoramic city views, sunset over Pune skyline, Sahyadri mountain backdrop, landscaped hilltop gardens",
    difficulty: "Easy",
    nearbyCelebration: "Shivajinagar or Deccan restaurants — Vaishali or Goodluck Cafe nearby",
  },

  // ── HERITAGE ──
  {
    title: "Shaniwar Wada Maratha Fort Palace",
    location: "Shaniwar Wada, Shaniwar Peth, Pune",
    category: "Heritage",
    bestTime: "7:00-9:00 AM or 6:30-8:00 PM (light & sound show)",
    budget: "₹25-50 entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Low — popular heritage monument",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Shaniwar Wada is Pune's most iconic historical monument — an 18th-century Maratha fort-palace built by the Peshwa rulers. The massive stone walls, the grand Dilli Darwaza gate with its arched entrance and iron spikes, the iconic Hazari Karanje (fountain) in the central courtyard, and the remains of the original palace structures create a grand, historical setting. The light and sound show in the evening (7:00-8:00 PM) tells the dramatic story of the Peshwas and the fort's history, with the illuminated walls and fountains creating a magical atmosphere. The early morning light on the stone walls gives them a golden glow. Proposing here connects your love story to over 280 years of Maratha history and Pune's cultural heritage. The fort's central location in the old city makes it easily accessible.",
    planningTips: [
      "The best spot is the central courtyard near the Hazari Karanje fountain",
      "Visit early morning (7:00 AM) for the most beautiful light and fewer crowds",
      "The evening light and sound show (7:00 PM) creates a dramatic, romantic atmosphere",
      "Hire a guide (₹200-300) for the full historical experience",
      "Combine with a walk through the Shaniwar Peth neighbourhood's traditional streets",
    ],
    photoOps: "Dilli Darwaza gate, Hazari Karanje fountain, stone walls at golden hour, light and sound show illumination",
    difficulty: "Easy",
    nearbyCelebration: "Shaniwar Peth restaurants — Shabree or Durvankur for traditional Maharashtrian meals",
    editorsPick: true,
  },
  {
    title: "Aga Khan Palace Heritage Monument",
    location: "Aga Khan Palace, Kalyani Nagar, Pune",
    category: "Heritage",
    bestTime: "8:00-10:00 AM or 4:00-5:30 PM",
    budget: "₹25-50 entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular heritage site",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Aga Khan Palace is a stunning heritage monument built in 1892 by Sultan Muhammed Shah Aga Khan. The palace's Italianate architecture with arched verandahs, sprawling lawns, and the central dome creates a grand, elegant setting. The palace is set in 19 acres of beautifully maintained gardens with century-old trees, flowering shrubs, and manicured lawns. The palace's historical significance — it served as a prison for Mahatma Gandhi and his wife Kasturba during the Quit India Movement — adds profound meaning. The Samadhi of Kasturba Gandhi and Mahadev Desai within the grounds creates a solemn, respectful atmosphere. The palace's architecture with its arched windows, terracotta tiles, and Italian marble is stunning. For couples who appreciate history, architecture, and social significance, a proposal here is deeply meaningful.",
    planningTips: [
      "The best spot is the garden area facing the palace — stunning architectural backdrop",
      "Visit on a weekday morning for the most peaceful experience",
      "The palace museum is worth visiting — Gandhi memorabilia and historical photographs",
      "Photography is allowed in the gardens — the palace architecture is stunning",
      "Combine with a visit to the nearby Kalyani Nagar area for dining",
    ],
    photoOps: "Italianate palace architecture, sprawling lawns with century-old trees, arched verandahs, Gandhi memorial samadhi",
    difficulty: "Easy",
    nearbyCelebration: "Kalyani Nagar restaurants — The Mills or Polka Dots nearby",
    editorsPick: true,
  },
  {
    title: "Sinhagad Fort Hilltop Adventure",
    location: "Sinhagad Fort, Sinhagad Valley, Pune (30 km from city)",
    category: "Heritage",
    bestTime: "5:30-8:00 AM or 4:00-6:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular trekking destination",
    crowd: "Weekdays: Low | Weekends: High",
    whyItWorks: "Sinhagad Fort, perched at 1,312 metres above sea level, is one of the most dramatic proposal settings in Maharashtra. The fort's history dates back to 2000 years, but it is most famous for the 1670 battle where Tanaji Malusare, a Maratha commander, recaptured the fort from the Mughals. The fort offers breathtaking panoramic views of the Sahyadri mountain ranges, the Khadakwasla Lake, and the surrounding valleys. The sunrise from the fort is legendary — the golden light flooding the valley, the mist rising from the hills, and the fort's ancient walls silhouetted against the sky create a scene of epic romance. The trek to the top is moderate and takes about 45-60 minutes, making the proposal feel like a shared adventure. The monsoon season transforms the fort into a lush green paradise with waterfalls cascading down the cliffs.",
    planningTips: [
      "The best spot is the Tanaji Malusare memorial area — panoramic valley views",
      "Start the trek by 5:00 AM to reach the top for sunrise",
      "Wear comfortable trekking shoes and carry water",
      "The monsoon season (June-Sept) offers the most dramatic landscapes",
      "Combine with a visit to the nearby Khadakwasla Dam and lake",
    ],
    photoOps: "Sunrise over Sahyadri ranges, Khadakwasla Lake from above, fort walls at golden hour, monsoon mist and waterfalls",
    difficulty: "Moderate",
    nearbyCelebration: "Sinhagad base village restaurants or drive to Khadakwasla for lakeside dining",
    editorsPick: true,
  },
  {
    title: "Raja Dinkar Kelkar Museum Cultural Gem",
    location: "Raja Dinkar Kelkar Museum, Shukrawar Peth, Pune",
    category: "Heritage",
    bestTime: "9:00 AM - 12:00 PM or 3:00-5:00 PM",
    budget: "₹50-100 entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular museum",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Raja Dinkar Kelkar Museum is a treasure trove of Indian art and culture, housing over 20,000 artefacts collected by Dr. Dinkar Kelkar over a lifetime. The museum's three-storey building with its traditional Maharashtrian architectural elements, the stunning collection of musical instruments, the intricate ivory and sandalwood carvings, and the famous Mastani Mahal replica create a culturally rich, visually stunning setting. The museum's Mastani Mahal section, a recreation of the 18th-century palace of Mastani (the wife of Peshwa Bajirao I), is particularly romantic — the intricate mirror work, the painted ceilings, and the traditional architecture create a regal, romantic atmosphere. For couples who appreciate art, culture, and history, a proposal here is thoughtful and unique. The museum's peaceful atmosphere and fascinating displays make for a relaxed, engaging proposal experience.",
    planningTips: [
      "The best spot is the Mastani Mahal section — stunning mirror work and architecture",
      "Visit on a weekday for the most relaxed experience",
      "Hire an audio guide (₹100) for the full cultural experience",
      "Photography is allowed in most sections — the artefacts are incredible",
      "Combine with a walk through the Shukrawar Peth area's traditional markets",
    ],
    photoOps: "Mastani Mahal mirror work, musical instrument collection, traditional Maharashtrian architecture, intricate carvings",
    difficulty: "Easy",
    nearbyCelebration: "Shukrawar Peth or Deccan restaurants — Vaishali or Cafe Goodluck nearby",
  },
  {
    title: "Lal Mahal Historic Palace Grounds",
    location: "Lal Mahal, Shaniwar Peth, Pune",
    category: "Heritage",
    bestTime: "7:00-9:00 AM or 5:00-6:30 PM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — historic site in old city",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Lal Mahal (Red Palace) is one of Pune's most significant historical sites — the palace where Chhatrapati Shivaji Maharaj spent his childhood. The reconstructed palace with its red stone walls, traditional Maratha architectural elements, and the statue of young Shivaji in the courtyard creates a historically rich setting. The palace's location in the heart of Shaniwar Peth, surrounded by the narrow lanes of old Pune, adds to the authentic, traditional atmosphere. The palace grounds with their manicured lawns and flowering trees provide a peaceful setting in the midst of the bustling old city. For couples who appreciate Maratha history and culture, proposing here connects your love story to the legacy of one of India's greatest warriors. The nearby Shaniwar Wada and the traditional markets of Shaniwar Peth make this area a cultural treasure trove.",
    planningTips: [
      "The best spot is the courtyard with the Shivaji statue — historically significant",
      "Visit early morning (7:00 AM) for the most peaceful experience",
      "Combine with a visit to the nearby Shaniwar Wada (5 min walk)",
      "Explore the Shaniwar Peth markets for traditional jewellery and crafts",
      "Dress in traditional Maharashtrian attire for authentic photos",
    ],
    photoOps: "Red stone palace walls, Shivaji statue in courtyard, traditional Maratha architecture, old Pune neighbourhood streets",
    difficulty: "Easy",
    nearbyCelebration: "Shaniwar Peth restaurants — Shabree or Durvankur for traditional meals",
  },
  {
    title: "Parvati Hill Temple Complex Viewpoint",
    location: "Parvati Hill, Parvati, Pune",
    category: "Heritage",
    bestTime: "6:00-8:30 AM or 5:00-6:30 PM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular temple and viewpoint",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Parvati Hill is one of Pune's most iconic landmarks — a hilltop temple complex that offers 360-degree panoramic views of the entire city. The 103-step climb to the top is a ritual in itself, with the Devdeveshwar Temple, the Peshwa-era museum, and the small lake at the base creating a complete spiritual and cultural experience. The temple complex, built by the Peshwas in the 18th century, features traditional Maratha architecture with carved stone pillars, a central shrine, and a peaceful courtyard. The views from the top are breathtaking — you can see the entire Pune skyline, the Sahyadri mountains in the distance, and the Mula-Mutha river winding through the city. The sunrise and sunset views are spectacular. For couples who appreciate spirituality, history, and panoramic views, a proposal here is deeply meaningful and visually stunning.",
    planningTips: [
      "The best spot is the temple courtyard facing the city — stunning panoramic views",
      "Visit at sunrise (6:00 AM) for the most beautiful light and fewer crowds",
      "The 103-step climb is manageable — wear comfortable shoes",
      "The Peshwa museum on the hill is worth visiting",
      "Combine with a visit to the nearby Saras Baug garden",
    ],
    photoOps: "360-degree city panorama, Devdeveshwar Temple architecture, sunrise over Pune, Sahyadri mountain backdrop",
    difficulty: "Easy",
    nearbyCelebration: "Parvati or Swargate restaurants — traditional Maharashtrian eateries nearby",
  },

  // ── ROOFTOPS ──
  {
    title: "Paasha JW Marriott 360-Degree Panorama",
    location: "Paasha, JW Marriott, Koregaon Park, Pune",
    category: "Rooftop",
    bestTime: "6:00-8:30 PM",
    budget: "₹4,000-8,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate — popular rooftop restaurant",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Paasha at JW Marriott Pune is the city's most celebrated rooftop dining experience, offering breathtaking 360-degree panoramic views of the Pune skyline, the Sahyadri mountains in the distance, and the city lights twinkling below. The open-air terrace with its ambient lighting, elegant decor, and sophisticated design creates a glamorous, romantic atmosphere. The degustation menu with wine pairings is one of Pune's finest culinary experiences — each course is a work of art. The sunset views here are spectacular — watch as the sky transforms through shades of orange, pink, and purple while the city comes alive with lights. The staff are experienced with proposal arrangements and can help create a magical evening with a special dessert and the ring. The 360-degree views of Pune from this height are unmatched by any other venue in the city.",
    planningTips: [
      "Book a table on the city-facing side 2-3 weeks in advance",
      "Request a corner table for more privacy",
      "The best time is 6:00 PM — just before sunset",
      "Call ahead to arrange a special dessert with the ring",
      "The restaurant is popular on weekends — book early",
    ],
    photoOps: "360-degree Pune skyline at sunset, city lights panorama, Sahyadri mountain backdrop, sophisticated rooftop ambiance",
    difficulty: "Easy",
    nearbyCelebration: "Already at JW Marriott — explore the hotel's other dining options",
    editorsPick: true,
  },
  {
    title: "High Spirits Koregaon Park Rooftop",
    location: "High Spirits, Koregaon Park, Pune",
    category: "Rooftop",
    bestTime: "6:30-9:00 PM",
    budget: "₹2,500-5,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate — popular rooftop bar",
    crowd: "Weekdays: Low | Weekends: High",
    whyItWorks: "High Spirits in Koregaon Park is one of Pune's most beloved rooftop venues, offering a vibrant, energetic atmosphere with panoramic views of the Koregaon Park area and the distant hills. The rooftop's design with its wooden deck, string lights, and comfortable seating creates a relaxed, party-like atmosphere that's perfect for a modern, fun proposal. The cocktail menu is one of Pune's best, with creative concoctions that are as beautiful as they are delicious. The global cuisine menu offers everything from wood-fired pizzas to Asian wok specialties. The lively atmosphere makes it ideal for couples who enjoy vibrant, contemporary settings. The proposal will be part of a fun, celebratory evening that your partner will remember for all the right reasons. The sunset to night transition here is beautiful — the sky changes colours while the neighbourhood below comes alive.",
    planningTips: [
      "Book a table with city views 1-2 weeks in advance",
      "Request a quieter corner for the proposal moment",
      "The best time is 6:30 PM — watch the sunset and the city lights come on",
      "Call ahead to coordinate a dessert surprise with the ring",
      "Combine with a walk through Koregaon Park's famous nightlife scene",
    ],
    photoOps: "Koregaon Park skyline, creative cocktail presentations, string-lit rooftop ambiance, sunset-to-night transition",
    difficulty: "Easy",
    nearbyCelebration: "Already in Koregaon Park — explore the area's bars and restaurants after dinner",
  },
  {
    title: "The Mills Industrial-Chic Rooftop",
    location: "The Mills, Kalyani Nagar, Pune",
    category: "Rooftop",
    bestTime: "7:00-10:00 PM",
    budget: "₹2,000-4,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "High — intimate rooftop setting",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Mills in Kalyani Nagar is a chic, industrial-chic rooftop restaurant that offers a more intimate alternative to Pune's larger rooftop venues. The rooftop's design with exposed brick walls, wrought-iron furniture, potted plants, and warm string lighting creates a cosy, romantic atmosphere that feels like a European courtyard. The menu focuses on European cuisine with Mediterranean influences, and the wine selection is carefully curated. The restaurant is smaller and more intimate than Paasha or High Spirits, offering more privacy for your proposal. The staff are known for their warm, personalised service and are happy to help with proposal arrangements. For couples who value intimacy and style over spectacle, The Mills is the ideal rooftop choice. The Kalyani Nagar neighbourhood with its tree-lined streets adds to the area's charm.",
    planningTips: [
      "Book a table in the quieter corner of the rooftop",
      "Request the chef's tasting menu for a special evening",
      "Call ahead to arrange a dessert with the ring",
      "The restaurant is popular on weekends — book in advance",
      "Ask for a table with a view of the Kalyani Nagar skyline",
    ],
    photoOps: "Industrial-chic rooftop ambiance, exposed brick and string lights, European courtyard atmosphere, Kalyani Nagar skyline",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Mills — explore Kalyani Nagar's nightlife after dinner",
  },
  {
    title: "Swig Baner Hillside Rooftop",
    location: "Swig, Baner, Pune",
    category: "Rooftop",
    bestTime: "6:30-9:00 PM",
    budget: "₹2,000-4,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate — popular Baner rooftop",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Swig in Baner is a trendy rooftop restaurant that offers stunning panoramic views of the Baner hills and the surrounding area. The rooftop's design with its modern decor, ambient lighting, and comfortable seating creates a sophisticated, contemporary atmosphere. The menu focuses on global cuisine with Indian influences, and the cocktail menu is creative and well-executed. The views of the Baner hills, especially at sunset when the hills are silhouetted against the orange sky, are beautiful. The Baner area's vibrant energy — with its mix of IT professionals, young couples, and families — adds to the lively atmosphere. For couples who want a modern, stylish proposal setting with great views and excellent food, Swig is an excellent choice. The restaurant's popularity means the atmosphere is always energetic and celebratory.",
    planningTips: [
      "Book a table with hill views 1-2 weeks in advance",
      "The best time is 6:30 PM — sunset over the Baner hills",
      "Call ahead to arrange a special dessert with the ring",
      "The restaurant has both indoor and outdoor seating — request outdoor for the best views",
      "Combine with a walk through the Baner hills area after dinner",
    ],
    photoOps: "Baner hills at sunset, modern rooftop decor, city skyline views, creative cocktail presentations",
    difficulty: "Easy",
    nearbyCelebration: "Already in Baner — explore the area's restaurants and cafes after dinner",
  },

  // ── LUXURY ──
  {
    title: "JW Marriott Pune Presidential Suite",
    location: "JW Marriott, Koregaon Park, Pune",
    category: "Luxury",
    bestTime: "5:00-8:00 PM",
    budget: "₹60,000-2,50,000 (suite + private dinner)",
    budgetLabel: "High",
    privacy: "Very High — private suite with butler service",
    crowd: "Private — no crowds",
    whyItWorks: "JW Marriott Pune is the city's premier luxury hotel, offering a blend of contemporary elegance and warm Indian hospitality. The Presidential Suite on the top floor offers panoramic views of the Pune skyline and can be set up for a private dinner with rose petals, candlelight, and butler service. The hotel's Paasha rooftop restaurant is already Pune's best rooftop dining, but combining it with a suite creates a complete luxury experience. The hotel's spa offers a range of treatments for pre-proposal relaxation. The JW Marriott experience — from the moment you step into the grand lobby with its marble floors and crystal chandeliers — is pure luxury. Every detail, from the welcome drink to the turndown service, reflects the hotel's commitment to excellence. The Koregaon Park location puts you in the heart of Pune's most upscale neighbourhood.",
    planningTips: [
      "Book the Presidential Suite at least 1 month in advance",
      "Request sunset timing for the terrace proposal",
      "The hotel can arrange a hidden photographer and floral setup",
      "Use the concierge to coordinate every detail",
      "Paasha rooftop is perfect for a celebration dinner after the proposal",
    ],
    photoOps: "Grand lobby with marble and chandeliers, Presidential Suite panoramic views, pool and garden setting, Paasha rooftop",
    difficulty: "Easy",
    nearbyCelebration: "Already at JW Marriott — Paasha, spa, or in-suite celebration",
    editorsPick: true,
  },
  {
    title: "The Westin Pune Heavenly Spa Romance",
    location: "The Westin Pune, Koregaon Park, Pune",
    category: "Luxury",
    bestTime: "5:30-7:30 PM",
    budget: "₹50,000-2,00,000 (suite + private dinner)",
    budgetLabel: "High",
    privacy: "Very High — private suite with spa access",
    crowd: "Private — no crowds",
    whyItWorks: "The Westin Pune in Koregaon Park offers a serene, wellness-focused luxury experience that is perfect for couples who value relaxation and rejuvenation. The hotel's Heavenly Spa is one of Pune's best, offering a range of couple treatments including aromatherapy massages, hydrotherapy, and Ayurvedic therapies. The hotel's seasonal dining restaurant offers farm-to-table cuisine in a beautiful garden setting. The suites are spacious and luxurious with Westin's signature Heavenly Beds and spa-like bathrooms. The hotel's location in Koregaon Park, surrounded by greenery and walking paths, creates a resort-like atmosphere within the city. Proposing here combines luxury with wellness — you can spend the day at the spa, propose in the evening, and celebrate with a farm-to-table dinner. The Westin's focus on well-being makes the proposal experience feel holistic and meaningful.",
    planningTips: [
      "Book the Heavenly Spa couple treatment for pre-proposal relaxation",
      "Request a private dinner setup in the garden or suite",
      "The hotel can arrange a photographer and floral decorations",
      "The seasonal menu is excellent — request the chef's special tasting menu",
      "Combine with a walk through the Koregaon Park area",
    ],
    photoOps: "Heavenly Spa interiors, garden dining setting, luxury suite with spa bathroom, Koregaon Park greenery",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Westin — spa, garden dinner, or in-suite celebration",
  },
  {
    title: "Conrad Pune Contemporary Luxury",
    location: "Conrad Pune, Kalyani Nagar, Pune",
    category: "Luxury",
    bestTime: "7:30-10:00 PM",
    budget: "₹40,000-1,50,000 (suite + Zeera dinner)",
    budgetLabel: "High",
    privacy: "Very High",
    crowd: "Private — no crowds",
    whyItWorks: "Conrad Pune in Kalyani Nagar is one of Pune's most sophisticated luxury hotels, known for its contemporary design, impeccable service, and world-class dining. The hotel's Zeera restaurant offers modern Indian cuisine in a stunning setting with traditional Indian artwork and contemporary design elements. The suites are spacious and luxurious with floor-to-ceiling windows offering views of the Kalyani Nagar skyline. The hotel's location in the upscale Kalyani Nagar neighbourhood, surrounded by restaurants, bars, and shopping, makes it convenient for a full evening of celebration. The Conrad's legendary service means every detail is taken care of — from the welcome to the farewell. Proposing at Conrad Pune feels modern, sophisticated, and timeless. The hotel's contemporary design with Indian influences creates a uniquely Pune luxury experience.",
    planningTips: [
      "Book Zeera at least 2 weeks in advance",
      "Request the chef's special tasting menu for the evening",
      "The hotel can arrange a private dining experience in the suite",
      "Conrad's butler service can help coordinate every proposal detail",
      "Combine with a walk through Kalyani Nagar's restaurant scene",
    ],
    photoOps: "Zeera restaurant contemporary Indian design, luxury suite city views, Conrad's modern lobby, Kalyani Nagar skyline",
    difficulty: "Easy",
    nearbyCelebration: "Already at Conrad — Zeera, or explore Kalyani Nagar's nightlife",
  },
  {
    title: "Hyatt Pune Viman Nagar Sophistication",
    location: "Hyatt Pune, Viman Nagar, Pune",
    category: "Luxury",
    bestTime: "6:00-8:00 PM",
    budget: "₹35,000-1,20,000 (suite + La Terrazza dinner)",
    budgetLabel: "High",
    privacy: "Very High",
    crowd: "Private — no crowds",
    whyItWorks: "Hyatt Pune in Viman Nagar offers a sophisticated, contemporary luxury experience with excellent dining and service. The hotel's La Terrazza rooftop restaurant offers panoramic views of the Viman Nagar area and the surrounding hills, with a menu focusing on Italian cuisine. The hotel's Club Lounge offers exclusive access with complimentary cocktails and canapés — perfect for a pre-proposal toast. The suites are spacious and modern with Hyatt's signature Grand Beds and luxurious bathrooms. The hotel's location near the Pune airport and the Phoenix Marketcity mall makes it convenient for out-of-town guests. The Hyatt's warm, attentive service creates a welcoming atmosphere that makes every guest feel special. Proposing here combines the reliability of the Hyatt brand with the unique charm of Pune.",
    planningTips: [
      "Book La Terrazza at least 2 weeks in advance",
      "Request a table with a view of the hills",
      "The Club Lounge is perfect for a pre-proposal drink",
      "The hotel can arrange a private dinner in the suite",
      "Combine with shopping at Phoenix Marketcity nearby",
    ],
    photoOps: "La Terrazza rooftop views, modern Hyatt design, Club Lounge ambiance, Viman Nagar skyline",
    difficulty: "Easy",
    nearbyCelebration: "Already at Hyatt — La Terrazza, or explore Phoenix Marketcity nearby",
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Mulshi Lake Lakeside Paradise",
    location: "Mulshi Lake, Mulshi, Pune (40 km from city)",
    category: "Unique",
    bestTime: "6:00-8:30 AM or 4:30-6:00 PM",
    budget: "Free to visit; picnic setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Very High — quiet lakeside with few visitors",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Mulshi Lake, about 40 km from Pune, is a stunning reservoir surrounded by the Sahyadri hills, offering one of the most peaceful and beautiful natural settings near Pune. The lake's calm waters reflect the surrounding hills, creating a mirror-like surface that is breathtaking at sunrise and sunset. The area is relatively undeveloped, offering a pristine natural experience that feels far removed from the city. The monsoon season transforms the area into a lush green paradise with waterfalls cascading down the hillsides. The lakeside has several quiet spots where you can set up a picnic and propose in complete privacy. The drive from Pune to Mulshi through the countryside is itself romantic — winding roads through green hills and small villages. For couples who love nature and solitude, a Mulshi Lake proposal is the perfect escape from the city.",
    planningTips: [
      "The best spot is the eastern shore of the lake — quieter and more scenic",
      "Visit on a weekday for near-complete privacy",
      "Carry a picnic blanket, snacks, and water",
      "The monsoon season (June-Sept) offers the most dramatic landscapes",
      "Drive carefully — the roads can be narrow and winding",
    ],
    photoOps: "Lake reflections at sunrise, Sahyadri hill backdrop, monsoon waterfalls, peaceful lakeside setting",
    difficulty: "Easy",
    nearbyCelebration: "Mulshi area resorts — Ekaant or The Orchid for lakeside dining",
    editorsPick: true,
  },
  {
    title: "Lavasa Hill City European Romance",
    location: "Lavasa, Pune (50 km from city)",
    category: "Unique",
    bestTime: "9:00 AM - 12:00 PM or 4:00-6:00 PM",
    budget: "Free to visit; resort setup under ₹2,000",
    budgetLabel: "Medium",
    privacy: "High — planned city with quiet spots",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Lavasa is India's first planned hill city, built around a beautiful lake with European-style architecture that feels like a Mediterranean village. The city's colourful buildings with terracotta roofs, the lakeside promenade, the Italian-style piazzas, and the surrounding green hills create a setting that is completely unique in India. The Lakeside Promenade with its cafes, restaurants, and walking paths is perfect for a romantic stroll. The Dasve area with its colourful buildings and the lake views is the most photogenic part of Lavasa. The city's resorts — Ekaant, The Orchid, and Mercure — offer beautiful settings for a proposal. For couples who want a European-style romantic getaway without leaving India, Lavasa is the perfect choice. The drive from Pune through the Western Ghats is beautiful, especially during the monsoon season.",
    planningTips: [
      "The best spot is the Lakeside Promenade in Dasve — stunning European-style backdrop",
      "Visit on a weekday for a quieter experience",
      "Book a resort for a complete weekend getaway experience",
      "Carry a camera — the architecture and lake views are incredibly photogenic",
      "Combine with a visit to the nearby Temghar Dam and Mulshi Lake",
    ],
    photoOps: "European-style architecture with lake backdrop, colourful Dasve buildings, Lakeside Promenade, hill city panorama",
    difficulty: "Easy",
    nearbyCelebration: "Lavasa resorts — Ekaant, The Orchid, or Mercure for lakeside dining",
    editorsPick: true,
  },
  {
    title: "Khadakwasla Dam Waterfront Views",
    location: "Khadakwasla Dam, Khadakwasla, Pune (20 km from city)",
    category: "Unique",
    bestTime: "6:00-8:30 AM or 4:30-6:00 PM",
    budget: "Free to visit; picnic setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular weekend spot",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Khadakwasla Dam is one of Pune's most popular weekend getaways, offering beautiful views of the dam, the reservoir, and the surrounding hills. The dam's location at the foothills of Sinhagad Fort creates a stunning backdrop — the fort visible in the distance, the vast expanse of water, and the green hills create a picture-perfect setting. The area near the dam has several quiet spots where you can sit and enjoy the views. The sunset here is beautiful — the sun setting behind the hills, the water reflecting the orange sky, and the cool breeze from the lake create a naturally romantic atmosphere. The drive from Pune to Khadakwasla through the countryside is pleasant and takes about 30-40 minutes. For couples who want a quick escape from the city for a lakeside proposal, Khadakwasla is the most accessible option.",
    planningTips: [
      "The best spot is the area near the dam wall — stunning views of the reservoir",
      "Visit on a weekday for a less crowded experience",
      "Carry a picnic blanket and snacks",
      "Combine with a visit to Sinhagad Fort (nearby)",
      "Check the dam's water release schedule — avoid times when water is being released",
    ],
    photoOps: "Dam wall with reservoir views, Sinhagad Fort in the distance, sunset over the lake, hillside panorama",
    difficulty: "Easy",
    nearbyCelebration: "Khadakwasla area restaurants or drive to Sinhagad base for local food",
  },
  {
    title: "Vetal Tekdi Hilltop Sunrise",
    location: "Vetal Tekdi, Model Colony, Pune",
    category: "Unique",
    bestTime: "5:30-7:00 AM or 5:00-6:30 PM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular hilltop",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Vetal Tekdi (Vetal Hill) is one of the highest points in Pune, offering a 360-degree panoramic view of the entire city. The hilltop is a popular spot for morning walkers, joggers, and sunrise viewers. The sunrise from Vetal Tekdi is spectacular — the city below slowly emerges from the darkness as the sun rises over the Sahyadri mountains, casting a golden glow over Pune. The sunset views are equally beautiful — the city lights begin to twinkle as the sky turns shades of orange and pink. The hilltop has several flat areas that are perfect for a picnic-style proposal. For couples who want a free, natural, and stunningly beautiful proposal setting with panoramic city views, Vetal Tekdi is the perfect choice. The hill is easily accessible from most parts of the city and requires a short, easy climb.",
    planningTips: [
      "The best spot is the main viewpoint at the top — 360-degree city panorama",
      "Visit at sunrise (5:30 AM) for the most beautiful light",
      "Carry a camera — the city panorama is incredible",
      "Wear comfortable walking shoes — the climb is short but steep in places",
      "Combine with breakfast at a nearby Model Colony cafe",
    ],
    photoOps: "360-degree Pune panorama at sunrise, city skyline at sunset, Sahyadri mountain backdrop, morning mist over the city",
    difficulty: "Easy",
    nearbyCelebration: "Model Colony or Deccan restaurants — Vaishali or Cafe Goodluck nearby",
  },
  {
    title: "Osho Teerth Park Meditation Garden",
    location: "Osho Teerth Park, Koregaon Park, Pune",
    category: "Unique",
    bestTime: "7:00-9:00 AM or 4:30-6:00 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — peaceful meditation garden",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Osho Teerth Park in Koregaon Park is a beautifully designed meditation garden that offers a serene, contemplative atmosphere unlike any other place in Pune. The park features a large central lake with lotus flowers, walking paths through bamboo groves, meditation pavilions, and beautifully landscaped gardens inspired by Japanese and Balinese garden design. The park's design encourages quiet reflection — the sound of water features, the rustling of bamboo leaves, and the birdsong create a natural soundscape that promotes peace and mindfulness. The park is remarkably quiet even on weekends, offering near-complete privacy. For couples who value spirituality, mindfulness, and quiet contemplation, a proposal here is deeply meaningful. The park's connection to the Osho International Meditation Resort adds a spiritual dimension that makes the proposal feel like a sacred moment.",
    planningTips: [
      "The best spot is the lakeside meditation pavilion — serene and beautiful",
      "Visit on a weekday morning for the most peaceful experience",
      "Maintain quiet and respectful behaviour — this is a meditation space",
      "Photography is allowed — the garden design is stunning",
      "Combine with a visit to the Koregaon Park area's cafes and restaurants",
    ],
    photoOps: "Lotus lake with meditation pavilion, bamboo grove paths, Japanese garden elements, water feature reflections",
    difficulty: "Easy",
    nearbyCelebration: "Koregaon Park restaurants — Malaka Spice or Arthur's Theme nearby",
  },
  {
    title: "Katraj Snake Park & Zoo Unique Adventure",
    location: "Katraj Snake Park, Katraj, Pune",
    category: "Unique",
    bestTime: "9:00 AM - 12:00 PM or 3:00-5:00 PM",
    budget: "₹50-100 entry; setup under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular family destination",
    crowd: "Weekdays: Low | Weekends: High",
    whyItWorks: "The Katraj Snake Park and Zoo offers a completely unique proposal setting for couples who love wildlife and adventure. The park features a large collection of snakes, including pythons, cobras, and vipers, as well as a zoo with deer, monkeys, birds, and a beautiful butterfly garden. The park's location in the Katraj hills, surrounded by greenery, creates a natural setting. The butterfly garden with its colourful butterflies and flowering plants is the most romantic spot in the park. The park's educational value — learning about snake conservation and wildlife — adds a meaningful dimension to the proposal. For couples who are adventurous and unconventional, a proposal at the snake park is memorable and unique — no one else will have a proposal story quite like yours. The park's peaceful atmosphere on weekday mornings makes it a surprisingly romantic setting.",
    planningTips: [
      "The best spot is the butterfly garden — colourful and romantic",
      "Visit on a weekday for the most relaxed experience",
      "The park has a small restaurant for post-proposal snacks",
      "Carry a camera — the butterfly garden is incredibly photogenic",
      "Combine with a visit to the nearby Rajiv Gandhi Zoological Park",
    ],
    photoOps: "Butterfly garden with colourful butterflies, zoo animals, Katraj hills backdrop, snake park exhibits",
    difficulty: "Easy",
    nearbyCelebration: "Katraj area restaurants or drive to Swargate for dining options",
  },
  {
    title: "Pashan Lake Birdwatcher's Paradise",
    location: "Pashan Lake, Pashan, Pune",
    category: "Unique",
    bestTime: "6:00-8:30 AM or 4:30-6:00 PM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "High — quiet lakeside with few visitors",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Pashan Lake is a beautiful freshwater lake on the outskirts of Pune, surrounded by hills and greenery. The lake is a popular spot for birdwatchers, with over 100 species of birds including flamingos, herons, egrets, and kingfishers. The lake's calm waters reflect the surrounding hills, creating a peaceful, natural setting. The early morning atmosphere with the mist rising from the lake and the birds active is magical. The lake has several quiet spots along its banks where you can sit and enjoy the views. For couples who love nature and birdwatching, a proposal here connects your love story to the natural world. The lake is less developed than other Pune lakes, offering a more pristine, natural experience. The sunset views over the lake with the hills in the background are beautiful and romantic.",
    planningTips: [
      "The best spot is the eastern bank of the lake — quieter and better views",
      "Visit early morning (6:00 AM) for the best bird activity",
      "Carry binoculars for bird watching before or after the proposal",
      "Wear comfortable walking shoes — the lake area has walking paths",
      "Combine with a visit to the nearby Baner hills area",
    ],
    photoOps: "Lake reflections at sunrise, flamingos and other birds, hill backdrop, peaceful lakeside setting",
    difficulty: "Easy",
    nearbyCelebration: "Pashan or Baner restaurants — several options nearby",
  },
  {
    title: "Temghar Dam Scenic Reservoir",
    location: "Temghar Dam, Temghar, Pune (45 km from city)",
    category: "Unique",
    bestTime: "6:00-8:30 AM or 4:00-5:30 PM",
    budget: "Free to visit; picnic setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — remote dam with few visitors",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Temghar Dam, about 45 km from Pune, is a hidden gem that offers one of the most peaceful and beautiful natural settings near the city. The dam's reservoir is surrounded by the Sahyadri hills, with the water creating a stunning blue expanse against the green hills. The area is relatively undeveloped and remote, offering complete privacy for a proposal. The drive from Pune to Temghar through the countryside is beautiful, with winding roads through green hills and small villages. The monsoon season transforms the area into a lush green paradise with waterfalls cascading down the hillsides. For couples who want to escape the city completely and propose in a pristine natural setting, Temghar Dam is the perfect choice. The sense of adventure and discovery — finding this hidden gem together — adds to the romance of the moment.",
    planningTips: [
      "The best spot is the area near the dam wall — stunning reservoir views",
      "Visit on a weekday for near-complete privacy",
      "Carry a picnic blanket, snacks, and plenty of water",
      "The roads can be rough — drive a vehicle with good ground clearance",
      "Combine with a visit to the nearby Lavasa or Mulshi Lake",
    ],
    photoOps: "Reservoir with Sahyadri hill backdrop, dam wall views, monsoon waterfalls, remote natural setting",
    difficulty: "Moderate",
    nearbyCelebration: "Drive to Lavasa or Mulshi for resort dining",
  },
  {
    title: "Bhimashankar Wildlife Sanctuary Forest Romance",
    location: "Bhimashankar Wildlife Sanctuary, Pune (110 km from city)",
    category: "Unique",
    bestTime: "6:00-9:00 AM or 4:00-5:30 PM",
    budget: "₹100-200 entry; setup under ₹1,000",
    budgetLabel: "Medium",
    privacy: "Very High — forest sanctuary with few visitors",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Bhimashankar Wildlife Sanctuary, about 110 km from Pune, is a pristine forest sanctuary in the Sahyadri hills that offers a completely unique proposal setting for nature-loving couples. The sanctuary is home to the rare Malabar giant squirrel, leopards, deer, and over 200 species of birds. The ancient forest with its towering trees, moss-covered rocks, and the Bhimashankar River flowing through creates a magical, primeval atmosphere. The Bhimashankar Temple, one of the 12 Jyotirlingas, adds a spiritual dimension. The sanctuary's trekking trails lead to stunning viewpoints overlooking the valley. For couples who love adventure, wildlife, and spirituality, a proposal here is an unforgettable experience. The drive from Pune through the Western Ghats is one of the most scenic drives in Maharashtra.",
    planningTips: [
      "The best spot is the Gupt Bhimashankar waterfall area — stunning natural setting",
      "Visit on a weekday for the most peaceful experience",
      "Hire a local guide (₹500-700) for the best trekking experience",
      "Carry water, snacks, and insect repellent",
      "Combine with a visit to the Bhimashankar Temple for a spiritual experience",
    ],
    photoOps: "Ancient forest with towering trees, Gupt Bhimashankar waterfall, wildlife sightings, Sahyadri valley viewpoints",
    difficulty: "Moderate",
    nearbyCelebration: "Bhimashankar area restaurants or drive back to Pune for dinner",
  },
  {
    title: "Mula-Mutha Riverfront Evening Stroll",
    location: "Mula-Mutha Riverfront, Sangamwadi, Pune",
    category: "Unique",
    bestTime: "5:30-7:30 PM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular riverfront area",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Mula-Mutha Riverfront in Sangamwadi is one of Pune's most beautiful urban spaces, with well-maintained walking paths, gardens, and seating areas along the river. The riverfront development project has transformed this area into a beautiful public space with flowering trees, fountains, and pedestrian-friendly paths. The sunset views over the river with the city skyline in the background are beautiful. The area near the Sangamwadi bridge offers the best views of the river and the surrounding greenery. The riverfront is popular with joggers, walkers, and couples in the evening, creating a warm, community atmosphere. For couples who want a simple, urban proposal in a beautiful public space, the Mula-Mutha Riverfront is an excellent choice. The nearby cafes and restaurants in Sangamwadi make it easy to celebrate after the proposal.",
    planningTips: [
      "The best spot is the area near the Sangamwadi bridge — beautiful river views",
      "Visit at sunset (5:30-6:30 PM) for the most beautiful light",
      "Carry a camera — the river and city skyline create beautiful photos",
      "The riverfront is well-lit in the evening for a safe, romantic walk",
      "Combine with dinner at a nearby Sangamwadi restaurant",
    ],
    photoOps: "River reflections at sunset, city skyline backdrop, flowering trees along the riverfront, evening lights on the water",
    difficulty: "Easy",
    nearbyCelebration: "Sangamwadi or Koregaon Park restaurants nearby",
  },
];

// ── Editor's Top Picks ──────────────────────────────────────────────────

const editorPicks: ProposalLocation[] = proposalLocations.filter((loc) => loc.editorsPick);

// ── Internal Links ─────────────────────────────────────────────────────────

const internalLinks = [
  { label: "Proposal Ideas Hub", href: "/proposal-ideas" },
  { label: "Low Budget Proposal Ideas", href: "/proposal-ideas/low-budget-proposal-ideas" },
  { label: "Proposal Ideas at Home", href: "/proposal-ideas/marriage-proposal-ideas-at-home" },
  { label: "Proposal Ideas for Girlfriend", href: "/proposal-ideas/proposal-ideas-for-girlfriend" },
  { label: "Romantic Proposal Ideas", href: "/proposal-ideas/romantic-proposals" },
  { label: "Proposal Gifts", href: "/gifts/proposal-gifts" },
  { label: "Proposal Quotes", href: "/quotes" },
  { label: "Proposal Messages", href: "/messages" },
  { label: "Date Ideas", href: "/date-ideas" },
  { label: "Love Letters", href: "/love-letters" },
  { label: "Love Calculator", href: "/love-games/love-calculator" },
  { label: "Relationship Compatibility Test", href: "/love-tools/relationship-compatibility-test" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "editors-picks", label: "Editor's Top Picks" },
  { id: "comparison-table", label: "Comparison Table" },
  { id: "why-pune", label: "Why Pune" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "proposal-ideas", label: "25 Best Pune Proposal Ideas" },
  { id: "luxury-proposals", label: "Luxury Proposals" },
  { id: "budget-proposals", label: "Budget Proposals" },
  { id: "garden-proposals", label: "Garden Proposals" },
  { id: "rooftop-proposals", label: "Rooftop Proposals" },
  { id: "photography-tips", label: "Photography Tips" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "checklist", label: "Proposal Planning Checklist" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "gardens", label: "Gardens & Parks" },
  { id: "heritage", label: "Heritage & Culture" },
  { id: "rooftop", label: "Rooftops" },
  { id: "luxury", label: "Luxury & Hotels" },
  { id: "unique", label: "Unique Experiences" },
];

// ── JSON-LD Schema ─────────────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
      logo: "https://www.myloveverse.com/logo.png",
      sameAs: ["https://instagram.com/myloveverseofficial", "https://pinterest.com/myloveverseofficial", "https://facebook.com/myloveverse"],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.myloveverse.com/#website",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}" },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${CANONICAL_URL}#primaryimage`,
      url: HERO_IMAGE,
      width: 1200,
      height: 630,
      caption: "Best Pune proposal ideas — romantic places to propose in Pune with Sinhagad Fort sunset view",
      description: "Pune Sinhagad Fort at sunset with panoramic valley views — romantic proposal backdrop",
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading", "#time-heading"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "25 Best Pune Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Pune proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
      isPartOf: { "@id": "https://www.myloveverse.com/#website" },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      breadcrumb: { "@id": `${CANONICAL_URL}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
        { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
        { "@type": "ListItem", position: 3, name: "Pune Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "25 Best Pune Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Pune proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
      publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL_URL },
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
      itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: loc.title,
        description: loc.whyItWorks,
        url: `${CANONICAL_URL}#${loc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
      })),
    },
    {
      "@type": "CollectionPage",
      "@id": `${CANONICAL_URL}#collection`,
      url: CANONICAL_URL,
      name: "25 Best Pune Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Pune proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
    {
      "@type": "TouristDestination",
      name: "Pune",
      description: "Pune is a vibrant cultural and educational hub known for its historic forts, beautiful gardens, scenic lakes, and hill stations — an ideal city for proposals.",
      touristType: "Romantic Couples",
      includesAttraction: proposalLocations.slice(0, 5).map((loc) => ({
        "@type": "TouristAttraction",
        name: loc.title,
        description: loc.whyItWorks,
      })),
    },
    {
      "@type": "HowTo",
      name: "Pune Proposal Planning Checklist",
      description: "A step-by-step guide to planning your perfect Pune proposal.",
      estimatedCost: { "@type": "MonetaryAmount", currency: "INR", value: "500-250000" },
      totalTime: "P6W",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose location and backup", text: "Select your primary proposal spot and have a backup for weather or crowding issues." },
        { "@type": "HowToStep", position: 2, name: "Get the ring ready", text: "Check ring size discreetly and have the ring ready well in advance." },
        { "@type": "HowToStep", position: 3, name: "Book venues", text: "Book restaurants, hotels, or photographers at least 2-4 weeks ahead." },
        { "@type": "HowToStep", position: 4, name: "Plan the details", text: "Arrange flowers, photographer, and post-proposal celebration plans." },
        { "@type": "HowToStep", position: 5, name: "Confirm everything", text: "Confirm all bookings, check weather, and review your plan the day before." },
      ],
    },
  ],
};

// ── Helper: slugify a title string ────────────────────────────────────────

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

// ── Helper: get locations by category ─────────────────────────────────────

function getLocationsByCategory(categoryId: string): ProposalLocation[] {
  const categoryMap: Record<string, string> = {
    gardens: "Gardens",
    heritage: "Heritage",
    rooftop: "Rooftop",
    luxury: "Luxury",
    unique: "Unique",
  };
  return proposalLocations.filter((loc) => loc.category === categoryMap[categoryId]);
}

// ── Page Component ─────────────────────────────────────────────────────────

export default function PuneProposalIdeasPage() {
  return (
    <>
      {/* JSON-LD Script */}
      <Script
        id="schema-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 0) }}
      />

      <section className="min-h-screen bg-white" aria-label="Pune Proposal Ideas">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">

          {/* ===== HERO ===== */}
          <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7] rounded-2xl sm:rounded-3xl mb-10" aria-labelledby="hero-heading">
            <SmartImage
              src={HERO_IMAGE}
              alt="Pune Sinhagad Fort at sunset with panoramic valley views — romantic proposal backdrop"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-14">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-white/70">
                  LoveVerse Guide
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm">
                  <Clock size={12} aria-hidden="true" />
                  {READING_TIME} min read
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B76E79]/20 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm">
                  <CheckCircle size={12} aria-hidden="true" />
                  Updated July 2026
                </span>
              </div>
              <h1
                id="hero-heading"
                className="font-['Playfair_Display'] mt-3 text-[30px] sm:text-[42px] lg:text-[56px] font-bold leading-[1.05] tracking-[-0.02em] text-white max-w-[800px]"
              >
                25 Best Pune Proposal Ideas (2026)
                <span className="block mt-2 text-[20px] sm:text-[24px] lg:text-[28px] font-normal italic text-white/70">
                  Romantic Places to Propose in Pune — Budget to Luxury
                </span>
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1 text-[13px] text-yellow-300">
                  <span aria-hidden="true">★★★★★</span>
                  <span className="text-white/60 text-[11px]">Rated by Couples</span>
                </span>
                <span className="h-3 w-px bg-white/20" aria-hidden="true" />
                <span className="text-[12px] text-white/70">25 Verified Places</span>
                <span className="h-3 w-px bg-white/20" aria-hidden="true" />
                <span className="text-[12px] text-white/70">₹0 – ₹2,50,000</span>
              </div>
              <div className="mt-5">
                <Link
                  href="#quick-answer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B76E79] px-6 py-3 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#a55d67] hover:shadow-lg hover:shadow-[#B76E79]/30"
                >
                  Find My Perfect Proposal Spot
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-12">

            {/* ===== SIDEBAR TOC ===== */}
            <aside className="hidden lg:block" aria-label="Table of Contents">
              <nav className="border-l-2 border-[#B76E79]/20 pl-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60 mb-5">
                  On This Page
                </p>
                <ul className="space-y-3">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-[13px] leading-[1.4] text-[#4a4a4a] transition-colors duration-200 hover:text-[#B76E79]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* ===== MAIN CONTENT ===== */}
            <div className="min-w-0">

              {/* ===== QUICK ANSWER ===== */}
              <section id="quick-answer" className="scroll-mt-24" aria-labelledby="qa-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Answer
                </p>
                <h2 id="qa-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Where is the best place to propose in Pune?
                </h2>
                <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
                  The best <strong>Pune proposal ideas</strong> span the city's stunning gardens, historic forts, scenic lakes, and luxury venues. For a beautiful garden setting, the <strong>Pune-Okayama Friendship Garden</strong> with its Japanese-style landscaping, central lake, and cascading waterfall is the top choice. <strong>Shaniwar Wada</strong> offers a grand historical backdrop with its 18th-century Maratha architecture. For adventure, <strong>Sinhagad Fort</strong> provides a dramatic hilltop setting with panoramic Sahyadri views. For luxury, propose at <strong>JW Marriott Pune</strong> with a private dinner or at <strong>Paasha</strong> rooftop with 360-degree city views. For a lakeside escape, <strong>Mulshi Lake</strong> or <strong>Lavasa</strong> offers peaceful natural beauty. The city's diverse <strong>proposal places in Pune</strong> range from free public gardens to five-star private experiences — there's a perfect spot for every couple's style and budget. For more inspiration, explore our <Link href="/proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">full proposal ideas hub</Link>.
                </p>
              </section>

              {/* ===== QUICK FACTS ===== */}
              <section id="quick-facts" className="mt-16 scroll-mt-24" aria-labelledby="facts-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Facts
                </p>
                <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Pune Proposals at a Glance
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { icon: <Sun size={20} aria-hidden="true" />, label: "Best Season", value: "Nov-Feb (15-28°C)" },
                    { icon: <Clock size={20} aria-hidden="true" />, label: "Proposal Timing", value: "Sunrise (5:30-7 AM)" },
                    { icon: <DollarSign size={20} aria-hidden="true" />, label: "Budget Range", value: "Free to ₹2,50,000" },
                    { icon: <MapPin size={20} aria-hidden="true" />, label: "Best Gardens", value: "Pu La Garden, Empress Garden" },
                    { icon: <Building size={20} aria-hidden="true" />, label: "Best Luxury", value: "JW Marriott, The Westin" },
                    { icon: <UtensilsCrossed size={20} aria-hidden="true" />, label: "Best Rooftop", value: "Paasha, High Spirits" },
                  ].map((fact) => (
                    <div key={fact.label} className="flex items-start gap-3 rounded-xl border border-[#171717]/10 p-4">
                      <span className="mt-0.5 shrink-0 text-[#B76E79]">{fact.icon}</span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">{fact.label}</p>
                        <p className="mt-1 text-[14px] font-medium text-[#171717]">{fact.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== EDITOR'S TOP PICKS ===== */}
              <section id="editors-picks" className="mt-20 scroll-mt-24" aria-labelledby="picks-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Editor's Choice
                </p>
                <h2 id="picks-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Top 8 Pune Proposal Spots
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {editorPicks.map((pick) => {
                    const pickSlug = slugify(pick.title);
                    return (
                      <a
                        key={pickSlug}
                        href={`#${pickSlug}`}
                        className="group relative overflow-hidden rounded-xl border border-[#B76E79]/20 bg-gradient-to-br from-[#FFF9F5] to-white p-5 transition-all duration-300 hover:border-[#B76E79]/40 hover:shadow-lg hover:shadow-[#B76E79]/5"
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B76E79] text-[10px] font-bold text-white">
                            <Star size={12} />
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]">
                            Editor's Pick
                          </span>
                        </div>
                        <h3 className="font-['Playfair_Display'] text-[17px] font-bold leading-[1.2] text-[#171717] group-hover:text-[#B76E79] transition-colors">
                          {pick.title}
                        </h3>
                        <p className="mt-1.5 text-[12px] text-[#4a4a4a]/60">
                          {pick.location.split(",")[0]}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          <span className="rounded-full bg-[#B76E79]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#B76E79]">
                            {pick.budgetLabel}
                          </span>
                          <span className="rounded-full bg-[#B76E79]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#B76E79]">
                            {pick.difficulty}
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </section>

              {/* ===== COMPARISON TABLE ===== */}
              <section id="comparison-table" className="mt-20 scroll-mt-24" aria-labelledby="comparison-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Compare
                </p>
                <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Pune Proposal Spots at a Glance
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Compare the top locations by budget, privacy, and best time to visit. Scroll down for detailed guides on each spot.
                </p>
                <div className="mt-8 overflow-x-auto rounded-xl border border-[#171717]/10">
                  <table className="w-full text-left text-[13px]">
                    <thead className="bg-[#FFF9F5] border-b border-[#171717]/10">
                      <tr>
                        <th className="px-4 py-3 font-semibold text-[#171717]">Place</th>
                        <th className="px-4 py-3 font-semibold text-[#171717]">Budget</th>
                        <th className="px-4 py-3 font-semibold text-[#171717]">Privacy</th>
                        <th className="px-4 py-3 font-semibold text-[#171717]">Best Time</th>
                        <th className="px-4 py-3 font-semibold text-[#171717]">Category</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/10">
                      {[
                        { place: "Pu La Deshpande Garden", budget: "Low", privacy: "Medium", time: "Morning", category: "Gardens" },
                        { place: "Empress Garden", budget: "Low", privacy: "High", time: "Morning", category: "Gardens" },
                        { place: "Shaniwar Wada", budget: "Free", privacy: "Low", time: "Sunrise", category: "Heritage" },
                        { place: "Aga Khan Palace", budget: "Free", privacy: "Medium", time: "Morning", category: "Heritage" },
                        { place: "Paasha JW Marriott", budget: "Medium", privacy: "Medium", time: "Sunset", category: "Rooftop" },
                        { place: "JW Marriott Suite", budget: "High", privacy: "High", time: "Sunset", category: "Luxury" },
                        { place: "Sinhagad Fort", budget: "Free", privacy: "Medium", time: "Sunrise", category: "Heritage" },
                        { place: "Mulshi Lake", budget: "Free", privacy: "High", time: "Sunset", category: "Unique" },
                        { place: "Lavasa", budget: "Low", privacy: "High", time: "Sunset", category: "Unique" },
                        { place: "Vetal Tekdi", budget: "Free", privacy: "Medium", time: "Sunrise", category: "Unique" },
                      ].map((row) => (
                        <tr key={row.place} className="hover:bg-[#FFF9F5]/50 transition-colors">
                          <td className="px-4 py-3 font-medium text-[#171717]">{row.place}</td>
                          <td className="px-4 py-3 text-[#4a4a4a]">{row.budget}</td>
                          <td className="px-4 py-3 text-[#4a4a4a]">{row.privacy}</td>
                          <td className="px-4 py-3 text-[#4a4a4a]">{row.time}</td>
                          <td className="px-4 py-3">
                            <span className="inline-block rounded-full bg-[#B76E79]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#B76E79]">
                              {row.category}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== WHY PUNE ===== */}
              <section id="why-pune" className="mt-20 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Pune
                </p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Pune is Perfect for Proposals
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Pune offers a proposal landscape that blends the grandeur of Maratha history, the serenity of Japanese gardens, the adventure of Sahyadri forts, and the luxury of world-class hotels — all within a city known for its vibrant culture and pleasant climate. The 10-acre Pune-Okayama Friendship Garden with its authentic Japanese landscaping, the 18th-century Shaniwar Wada with its iconic fountain and stone walls, and the dramatic Sinhagad Fort perched at 1,312 metres create backdrops that are uniquely Pune and deeply romantic. The city's winter magic — cool mornings, clear skies, and comfortable temperatures between 15-28°C — adds a special quality to any outdoor proposal. For more <Link href="/proposal-ideas/romantic-proposals" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">romantic proposal ideas</Link>, explore our dedicated guides.
                  </p>
                  <p>
                    What sets Pune apart is the incredible variety of proposal experiences within a 50 km radius. You can propose among the cherry blossom trees of the Japanese garden in the morning, trek to Sinhagad Fort for a dramatic hilltop proposal at sunset, and celebrate with dinner at Paasha rooftop — all in one day. The city's garden culture means you have world-class green spaces like Empress Garden, Saras Baug, and Bund Garden that offer stunning backdrops at minimal cost. The winter months (November to February) offer perfect proposal weather — cool mornings, clear skies, and comfortable temperatures. The monsoon season (June to September) transforms the surrounding hills into lush green landscapes with waterfalls and misty valleys.
                  </p>
                  <p>
                    Budget flexibility is another advantage. You can propose for free at Bund Garden or Saras Baug with just flowers and heartfelt words, or invest in a five-star experience at JW Marriott or The Westin. For <Link href="/proposal-ideas/low-budget-proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">low budget proposal ideas</Link>, the city's public gardens and historic sites offer stunning backdrops at zero cost. Cultural sites like Shaniwar Wada and Aga Khan Palace are affordable to visit. And for luxury, Pune's five-star hotels offer proposal experiences that rival any global destination. All of this is backed by excellent proposal infrastructure — photographers who specialise in Pune's landscapes, florists who can deliver to any location, and restaurants that regularly host proposals. For <strong>proposal places Pune</strong> planning, the city has everything you need. Browse our <Link href="/gifts/proposal-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal gifts</Link> section for ring and gift ideas that complement your plan.
                  </p>
                </div>
              </section>

              {/* ===== BEST TIME ===== */}
              <section id="best-time" className="mt-20 scroll-mt-24" aria-labelledby="time-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Best Time to Propose
                </p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  When to Plan Your Pune Proposal
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Season:</strong> November through February is the sweet spot for outdoor proposals in Pune. Daytime temperatures hover between 22-28°C, mornings are cool at 15-18°C, and the skies are clear. December and January are the most pleasant months with cool mornings and evenings. October and March are transitional months with slightly warmer temperatures. March to June is warm with temperatures reaching 35-38°C — avoid outdoor daytime proposals during this period. June to September brings the southwest monsoon — moderate to heavy rainfall but the surrounding hills and gardens are at their most lush and beautiful. The monsoon transforms Sinhagad Fort and Mulshi Lake into stunning green landscapes with waterfalls.
                  </p>
                  <p>
                    <strong>Time of Day:</strong> Sunrise and sunset are the golden hours for Pune proposals. The sunrise from Sinhagad Fort, with the golden light flooding the valley and the mist rising from the hills, is magical. Sunset from Vetal Tekdi or Parvati Hill offers spectacular panoramic views of the city. Sunrise timing varies — 5:30-6:00 AM in summer (March-October) and 6:00-6:30 AM in winter (November-February). Sunset timing is 5:30-6:00 PM in winter and 6:30-7:15 PM in summer. For garden proposals, aim for early morning to avoid the heat and crowds. For rooftop proposals, sunset timing offers the most dramatic views.
                  </p>
                  <p>
                    <strong>Day of the Week:</strong> Propose on a Tuesday, Wednesday, or Thursday for the least crowded experience at public locations. Saturdays and Sundays at the Pune-Okayama Friendship Garden, Shaniwar Wada, and Sinhagad Fort are packed with visitors. For restaurant proposals, Monday-Wednesday evenings are the quietest. For the Pune-Okayama Friendship Garden specifically, avoid weekends — the garden is very popular. For luxury hotel proposals, weekdays are easier to book and often offer better rates. For rooftop proposals at Paasha or High Spirits, weekday evenings offer a more intimate experience.
                  </p>
                </div>
              </section>

              {/* ===== 25 BEST PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-20 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete Guide
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Pune Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Every location below has been chosen because it offers something unique — not just a pretty backdrop, but a genuine experience that makes the proposal memorable. Use the quick-reference badges to filter by your priorities.
                </p>

                {/* Category Navigation */}
                <div className="mt-8 flex flex-wrap gap-2 border-b border-[#171717]/10 pb-4">
                  {groupedCategories.map((cat) => (
                    <a
                      key={cat.id}
                      href={`#category-${cat.id}`}
                      className="inline-block rounded-full border border-[#B76E79]/30 px-4 py-1.5 text-[12px] font-medium text-[#B76E79] transition-colors hover:bg-[#B76E79] hover:text-white"
                    >
                      {cat.label}
                    </a>
                  ))}
                </div>

                {/* Rendered by category groups */}
                {groupedCategories.map((group) => {
                  const locations = getLocationsByCategory(group.id);
                  if (locations.length === 0) return null;
                  return (
                    <div key={group.id} id={`category-${group.id}`} className="mt-16 scroll-mt-28">
                      <h3 className="font-['Playfair_Display'] text-[24px] font-bold text-[#171717] mb-6 flex items-center gap-3">
                        <span className="h-px flex-1 bg-[#B76E79]/20" aria-hidden="true" />
                        <span className="text-[#B76E79]">{group.label}</span>
                        <span className="h-px flex-1 bg-[#B76E79]/20" aria-hidden="true" />
                      </h3>
                      <div className="space-y-12">
                        {locations.map((loc, idx) => (
                          <article
                            key={slugify(loc.title)}
                            id={slugify(loc.title)}
                            className="scroll-mt-28 border-t border-[#171717]/10 pt-10 first:border-t-0 first:pt-0"
                            aria-label={`Proposal idea: ${loc.title}`}
                          >
                            <div className="flex items-start gap-4 mb-3">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B76E79] text-[13px] font-bold text-white">
                                {proposalLocations.indexOf(loc) + 1}
                              </span>
                              <div>
                                <h4 className="font-['Playfair_Display'] text-[22px] sm:text-[26px] font-bold leading-[1.15] text-[#171717]">
                                  {loc.title}
                                </h4>
                                <p className="mt-1 text-[13px] text-[#B76E79]/70">{loc.location}</p>
                              </div>
                            </div>

                            {/* Quick Reference Badges */}
                            <div className="mt-4 flex flex-wrap gap-2">
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#B76E79]/20 px-3 py-1 text-[11px] font-medium text-[#B76E79] bg-[#FFF9F5]">
                                <Clock size={12} aria-hidden="true" /> {loc.bestTime}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#B76E79]/20 px-3 py-1 text-[11px] font-medium text-[#B76E79] bg-[#FFF9F5]">
                                <DollarSign size={12} aria-hidden="true" /> {loc.budget}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#B76E79]/20 px-3 py-1 text-[11px] font-medium text-[#B76E79] bg-[#FFF9F5]">
                                <Shield size={12} aria-hidden="true" /> {loc.privacy}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#B76E79]/20 px-3 py-1 text-[11px] font-medium text-[#B76E79] bg-[#FFF9F5]">
                                <User size={12} aria-hidden="true" /> {loc.crowd}
                              </span>
                            </div>

                            <div className="mt-5 text-[15px] leading-[1.8] text-[#4a4a4a]">
                              <p>{loc.whyItWorks}</p>
                            </div>

                            {/* Planning Tips */}
                            <div className="mt-5 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                              <h5 className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]">
                                <CheckCircle size={14} aria-hidden="true" /> Planning Tips
                              </h5>
                              <ul className="mt-3 space-y-2">
                                {loc.planningTips.map((tip, tIdx) => (
                                  <li key={tIdx} className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]">
                                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B76E79]" aria-hidden="true" />
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Photo Tips */}
                            <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#B76E79]/10 p-4">
                              <Camera size={14} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                              <p className="text-[12px] leading-[1.6] text-[#4a4a4a]">
                                <strong className="text-[#171717]">Photo Tip:</strong> {loc.photoOps}
                              </p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </section>

              {/* ===== LUXURY PROPOSALS ===== */}
              <section id="luxury-proposals" className="mt-24 scroll-mt-24" aria-labelledby="luxury-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Luxury
                </p>
                <h2 id="luxury-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Luxury Proposals in Pune
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Pune's luxury proposal scene is among the finest in Maharashtra. <strong>JW Marriott Pune</strong> offers the ultimate luxury experience — book the Presidential Suite with a private terrace, and the hotel can arrange a private dinner with candlelight, flower petals, and a hidden photographer. The contemporary elegance with warm Indian hospitality creates a sophisticated atmosphere. Budget ₹60,000-2,50,000 for the full experience. <strong>The Westin Pune</strong> offers a serene, wellness-focused alternative with its Heavenly Spa and garden dining.
                  </p>
                  <p>
                    <strong>Conrad Pune</strong> offers contemporary luxury with its Zeera restaurant serving modern Indian cuisine in a stunning setting. <strong>Hyatt Pune</strong> in Viman Nagar offers sophisticated comfort with its La Terrazza rooftop restaurant. For something truly exclusive, a proposal at <strong>Paasha</strong> in JW Marriott — with its 360-degree views and degustation menu — adds culinary excellence to your special moment. For more luxury inspiration, browse our <Link href="/gifts/luxury-romantic-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">luxury romantic gifts</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== BUDGET PROPOSALS ===== */}
              <section id="budget-proposals" className="mt-20 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Budget Proposals in Pune
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Pune has more free and low-cost romantic spots than most people realise. <strong>Bund Garden</strong> is completely free — a beautiful lakeside garden with walking paths and flowering trees. <strong>Saras Baug</strong> is free and offers a historic garden with a central pond and Ganesh temple. <strong>Kamala Nehru Park</strong> on the hillside offers panoramic city views at no cost. <strong>Vetal Tekdi</strong> is free and offers stunning sunrise and sunset views over the city.
                  </p>
                  <p>
                    <strong>Empress Garden</strong> costs only ₹20-30 entry and offers 39 acres of heritage botanical gardens. <strong>Pune-Okayama Friendship Garden</strong> costs ₹30-50 entry and offers world-class Japanese landscaping. Your biggest expense will be the ring. Budget ₹500-2,000 for a simple setup with flowers, a cake, and maybe a picnic at a public spot. Pune's efficient public transport and auto-rickshaws make getting to most of these spots easy and affordable. For more ideas, check our <Link href="/proposal-ideas/low-budget-proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">low budget proposal ideas</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== GARDEN PROPOSALS ===== */}
              <section id="garden-proposals" className="mt-20 scroll-mt-24" aria-labelledby="garden-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Garden
                </p>
                <h2 id="garden-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Garden Proposals in Pune
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Pune-Okayama Friendship Garden</strong> is Pune's premiere garden proposal spot — 10 acres of Japanese-style landscaped gardens with a central lake, cascading waterfall, bamboo grove, and zen rock garden. The best spot is the Japanese bridge over the central lake. Visit on a weekday morning for the most peaceful experience. <strong>Empress Garden</strong> offers a heritage botanical garden experience with 200 varieties of roses and a Victorian glasshouse.
                  </p>
                  <p>
                    <strong>Saras Baug</strong> offers a historic garden with a central pond and Ganesh temple. <strong>Bund Garden</strong> offers a lakeside garden setting with walking paths and birdwatching. <strong>Kamala Nehru Park</strong> on the hillside offers panoramic city views with landscaped gardens. For more garden proposal inspiration, see our <Link href="/proposal-ideas/romantic-proposals" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">romantic proposal ideas</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== ROOFTOP PROPOSALS ===== */}
              <section id="rooftop-proposals" className="mt-20 scroll-mt-24" aria-labelledby="rooftop-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Rooftop
                </p>
                <h2 id="rooftop-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Rooftop Proposals in Pune
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Paasha</strong> at JW Marriott Pune offers the city's most spectacular rooftop proposal venue — 360-degree panoramic views of the Pune skyline, the Sahyadri mountains in the distance, and the city lights twinkling below. The degustation menu with wine pairings creates a world-class dining experience. Budget ₹4,000-8,000 per person for dinner.
                  </p>
                  <p>
                    <strong>High Spirits</strong> in Koregaon Park offers a vibrant rooftop with creative cocktails and global cuisine. <strong>The Mills</strong> in Kalyani Nagar offers a chic, industrial-chic rooftop with European cuisine. <strong>Swig</strong> in Baner offers a trendy rooftop with panoramic views of the Baner hills. For a mid-range option, book at High Spirits on a weekday for a quieter, more intimate experience. Budget ₹2,000-5,000 per person depending on the venue. Always book in advance and inform the restaurant about your proposal — most will help with seating and dessert surprises.
                  </p>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY TIPS ===== */}
              <section id="photography-tips" className="mt-24 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Proposal Photography Tips for Pune
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    The key to great Pune proposal photos is <strong>natural light and diverse backdrops</strong>. Golden hour in Pune — just after sunrise and before sunset — gives you warm, soft light that flatters everyone. Sinhagad Fort at sunrise offers spectacular golden light with the Sahyadri ranges and the mist in the valleys creating a dramatic backdrop. Position yourselves with the fort walls behind you for a silhouette effect with the sunrise in the background.
                  </p>
                  <p>
                    <strong>Pune-Okayama Friendship Garden</strong> offers beautiful Japanese garden backdrops with good morning light. The Japanese bridge over the central lake with the waterfall creates stunning, serene photos. For <strong>Shaniwar Wada</strong> proposals, early morning light (7:00-9:00 AM) brings out the golden tones of the stone walls. For <strong>rooftop proposals</strong> at Paasha or High Spirits, the city lights twinkling below create a magical backdrop — use portrait mode with night settings for the best results.
                  </p>
                  <p>
                    <strong>Hire a photographer who knows Pune.</strong> Local photographers know the best angles, the least crowded times, and the hidden spots that tourists miss. Budget ₹5,000-15,000 for a professional proposal photographer — this is worth every rupee because you can't redo the moment. Photography students from the Film and Television Institute of India (FTII) in Pune charge ₹1,500-3,000 and are exceptionally skilled. If you're going the DIY route, use a smartphone tripod with Bluetooth remote or a hidden camera setup. Planning to say the perfect words? Browse our <Link href="/quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal quotes</Link> and <Link href="/messages" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal messages</Link> for inspiration.
                  </p>
                </div>
              </section>

              {/* ===== MISTAKES ===== */}
              <section id="mistakes" className="mt-24 scroll-mt-24" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Mistakes to Avoid
                </p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Common Pune Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at the Pune-Okayama Friendship Garden on a weekend", fix: "The garden is packed on weekends. Go on a weekday at opening time (7:00 AM) for a peaceful experience with better privacy." },
                    { mistake: "Not accounting for Pune's summer heat", fix: "Pune summers (March-June) can reach 38°C. Choose early morning or evening timings, carry water, and pick shaded spots whenever possible." },
                    { mistake: "Ignoring the monsoon at Sinhagad Fort", fix: "June-September brings heavy rainfall. The fort trails can be slippery — wear proper trekking shoes and carry rain gear." },
                    { mistake: "Forgetting to check Sinhagad Fort trek difficulty", fix: "The trek is moderate and takes 45-60 minutes. If your partner isn't fit for the climb, choose the Pune-Okayama Friendship Garden or a rooftop venue instead." },
                    { mistake: "Skipping the ring size check", fix: "Pune's jewellery shops in Camp and Laxmi Road can resize rings, but it's better to get it right. Borrow a ring they wear or ask friends." },
                    { mistake: "Not scouting the location beforehand", fix: "Visit your chosen spot at the same time of day at least a week before. Check for construction, crowds, and lighting conditions." },
                    { mistake: "Proposing during summer afternoons", fix: "Avoid outdoor proposals between 11:00 AM and 3:00 PM from March to June. Early morning or evening proposals are much more comfortable." },
                    { mistake: "Not having post-proposal plans", fix: "Plan where you'll go after — a celebratory dinner, a lakeside walk, or a call to family. The moment shouldn't end awkwardly." },
                    { mistake: "Underestimating travel time to Mulshi or Lavasa", fix: "The roads to Mulshi and Lavasa can be narrow and winding. Add 30-60 minutes buffer to your travel time, especially on weekends." },
                    { mistake: "Forgetting to charge devices", fix: "Carry a power bank. Proposal videos drain batteries fast, especially in 4K on a bright day at the fort or garden." },
                  ].map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-[#B76E79]/10 p-5">
                      <p className="text-[13px] font-bold text-[#171717] mb-1">
                        <span className="text-[#B76E79]">Mistake {idx + 1}:</span> {item.mistake}
                      </p>
                      <p className="text-[13px] leading-[1.6] text-[#4a4a4a]">
                        <strong>Fix:</strong> {item.fix}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="text-[15px] font-bold text-green-800 mb-3 flex items-center gap-2">
                      <CheckCircle size={16} aria-hidden="true" /> DO
                    </h3>
                    <ul className="space-y-2">
                      {[
                        "Scout your location at the same time and day beforehand",
                        "Carry water, sunscreen, and an umbrella for outdoor spots",
                        "Have a backup indoor location for monsoon months",
                        "Hire a local photographer who knows Pune spots",
                        "Call restaurants in advance to arrange proposal support",
                        "Check the weather forecast — especially during monsoon season",
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                          <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                    <h3 className="text-[15px] font-bold text-red-800 mb-3 flex items-center gap-2">
                      <span className="text-[16px]" aria-hidden="true">&#10005;</span> DON'T
                    </h3>
                    <ul className="space-y-2">
                      {[
                        "Propose at Pu La Garden or Shaniwar Wada on a Sunday",
                        "Plan outdoor proposals between 11 AM and 3 PM in summer",
                        "Visit new locations for the first time on proposal day",
                        "Ignore the monsoon forecast during June-September",
                        "Forget to carry a power bank for your phone",
                        "Rely on finding parking easily at popular weekend spots",
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-red-700">
                          <span className="mt-0.5 text-[13px]" aria-hidden="true">&#10005;</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== CHECKLIST ===== */}
              <section id="checklist" className="mt-24 scroll-mt-24" aria-labelledby="checklist-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Planning Checklist
                </p>
                <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Pune Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Use this checklist to plan your Pune proposal step by step. Tick off each item as you go.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { phase: "4-6 Weeks Before", items: ["Choose your location and backup location", "Check the ring size discreetly", "Book the ring or have it ready", "Book restaurant or hotel if applicable", "Research photographers in Pune"] },
                    { phase: "2-3 Weeks Before", items: ["Scout the location at the same time of day", "Book the photographer", "Call the restaurant to arrange proposal support", "Check the weather forecast for the week", "Plan your post-proposal celebration"] },
                    { phase: "1 Week Before", items: ["Confirm all bookings", "Write down what you'll say (practice it)", "Charge all devices and pack power bank", "Buy flowers or arrange floral setup", "Inform close friends or family if needed"] },
                    { phase: "1 Day Before", items: ["Check the weather forecast one final time", "Pack the ring in a secure place", "Confirm timing with photographer", "Get a good night's sleep", "Review your route and traffic conditions"] },
                  ].map((phase) => (
                    <div key={phase.phase} className="rounded-xl border border-[#B76E79]/10 p-5">
                      <h3 className="text-[13px] font-bold text-[#B76E79] mb-3">{phase.phase}</h3>
                      <ul className="space-y-2">
                        {phase.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B76E79]" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== FAQ ===== */}
              <section id="faq" className="mt-24 scroll-mt-24" aria-labelledby="faq-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Frequently Asked Questions
                </p>
                <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Everything About <strong>Pune Proposal Ideas</strong>
                </h2>
                <div className="mt-10 space-y-4">
                  {faqItems.map((faq) => (
                    <details key={faq.question} className="group border-b border-[#171717]/10 pb-4">
                      <summary className="flex cursor-pointer items-center justify-between py-3 text-[15px] font-medium text-[#171717] marker:hidden">
                        {faq.question}
                        <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                      </summary>
                      <div className="mt-2 text-[14px] leading-[1.9] text-[#4a4a4a]">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>

              {/* ===== RELATED GUIDES ===== */}
              <section id="related" className="mt-24 scroll-mt-24" aria-labelledby="related-heading">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                    Related Guides
                  </p>
                  <h2 id="related-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                    More LoveVerse Guides for Your Proposal
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                    Planning a proposal involves more than just choosing a location. Find the perfect words, gifts, and ideas to complement your Pune proposal plan.
                  </p>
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

              {/* ===== EEAT / TRUST SECTION ===== */}
              <section className="mt-24" aria-labelledby="trust-heading">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                    How We Research
                  </p>
                  <h2 id="trust-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                    Our Approach to Quality Content
                  </h2>
                </div>
                <div className="mt-10 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Star size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Thorough Research</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Our editorial team researches each Pune proposal location using official tourism information, local travel resources, and verified user experiences to provide accurate, helpful recommendations.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Locally Informed</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Location details are compiled from official sources, local tourism boards, and community knowledge. We continuously update our information as venues and prices change.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Shield size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Genuinely Helpful</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Every tip, budget estimate, and planning suggestion on LoveVerse is designed to help you plan a successful proposal. We focus on practical, actionable advice you can use immediately.
                    </p>
                  </div>
                </div>
                <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Our editorial process:</strong> Every guide on LoveVerse is researched, written and fact-checked by our editorial team. We use official tourism information, local resources, and community knowledge to ensure our advice is accurate and helpful. Our content is reviewed regularly and updated as venues, prices, and best practices evolve. Budget figures are estimates and may vary. All location information was verified as of July 2026.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                  <Shield size={12} aria-hidden="true" />
                  <span>Updated by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 23, 2026</span>
                  <span className="mx-2">|</span>
                  <span>Sources: Maharashtra Tourism Development Corporation, local travel resources, community insights</span>
                </div>
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <p className="text-[12px] leading-[1.7] text-amber-800">
                    <strong>Disclaimer:</strong> Proposal ideas and suggestions on LoveVerse are for informational and inspirational purposes only. Every relationship is unique, and we recommend adapting any idea to suit your partner's personality and preferences. Budget figures are estimates and may vary based on location, availability, and personal circumstances. Always prioritise open communication when planning your proposal.
                  </p>
                </div>
              </section>

            </div>
          </div>
        </div>

        {/* ===== FINAL CTA ===== */}
        <section className="mt-40 relative overflow-hidden bg-[#171717] -mx-0 px-4 sm:px-6 lg:px-8 py-24 sm:py-32" aria-labelledby="footer-cta-heading">
          <div className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/10 via-transparent to-[#5D2333]/20" />
          <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[#B76E79]/5 blur-[120px]" />
          <div className="absolute bottom-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-[#5D2333]/10 blur-[120px]" />

          <div className="relative z-10 text-center max-w-[700px] mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Your Love Story Starts Here
            </p>
            <h2 id="footer-cta-heading" className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              Ready to Plan Your
              <span className="block italic text-[#B76E79]">Pune Proposal?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From Japanese gardens to Sinhagad Fort sunrises — choose your perfect spot, plan the details, and create a Pune proposal they'll remember forever.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/proposal-ideas"
                className="inline-flex items-center gap-3 border-b-2 border-[#B76E79] pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:text-[#B76E79]"
              >
                Explore All Proposal Ideas
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/quotes"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Proposal Quotes
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/gifts/proposal-gifts"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Proposal Gifts
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}
