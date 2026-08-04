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

const SLUG = "mumbai-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const BASE_URL = "https://www.myloveverse.com";
const SITE_NAME = "LoveVerse";
const LOGO_URL = "https://www.myloveverse.com/logo.png";
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004413/resized_pexels-roman-saienko-1867764487-28867944_wu9rib.webp";
const PUBLISHED_DATE = "2026-07-23";
const MODIFIED_DATE = "2026-07-23";
const READING_TIME = 22;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Best Romantic Mumbai Proposal Ideas| Hidden Places",
  description:
    "Discover 25 romantic Mumbai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots for an unforgettable proposal in Mumbai.",
  keywords: [
    "Mumbai proposal ideas",
    "proposal places in Mumbai",
    "best places to propose in Mumbai",
    "romantic places in Mumbai",
    "Marine Drive proposal",
    "Gateway of India proposal",
    "Mumbai rooftop proposal",
    "private proposal Mumbai",
    "luxury proposal Mumbai",
    "budget proposal Mumbai",
    "proposal restaurants Mumbai",
    "proposal planner Mumbai",
    "sunset proposal Mumbai",
    "beach proposal Mumbai",
    "proposal ideas for girlfriend Mumbai",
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
    title: "25 Best Mumbai Proposal Ideas (2026) | LoveVerse",
    description:
      "Discover 25 romantic Mumbai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots for an unforgettable proposal in Mumbai.",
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
        alt: "Best Mumbai proposal ideas — romantic places to propose in Mumbai with Marine Drive sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Mumbai Proposal Ideas (2026)",
    description:
      "Discover 25 romantic Mumbai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots for an unforgettable proposal in Mumbai.",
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
    question: "What is the best place to propose in Mumbai?",
    answer:
      "Marine Drive at sunset is widely considered the best place to propose in Mumbai. The 3.6 km crescent-shaped promenade along the Arabian Sea offers a stunning backdrop with the Queen's Necklace lighting up as the sun sets. For a more private option, Bandra Fort at sunset provides panoramic views of the Bandra-Worli Sea Link and the coastline. Gateway of India with the Taj Mahal Palace in the background is the city's most iconic proposal setting. For luxury, Aer Rooftop at The Four Seasons offers a 34th-floor view of the Mumbai skyline. Each location offers a different vibe — choose based on your partner's personality.",
  },
  {
    question: "Where can I propose in Mumbai on a budget?",
    answer:
      "Mumbai has several free and low-cost proposal spots. Marine Drive costs nothing — just bring flowers and pick a quiet spot between Girgaon Chowpatty and Nariman Point. Bandra Fort is free and offers stunning Sea Link views. Carter Road promenade in Bandra is free and has beautiful sunset views. Hanging Gardens on Malabar Hill costs only ₹10 entry. Juhu Beach is free but crowded — go on a weekday evening. Versova Beach's quieter northern end is free and less crowded. Your biggest expense will be the ring. Budget ₹500-2,000 for a simple setup with fairy lights, flowers, and a cake at a public spot. For more ideas, check our low budget proposal ideas guide.",
  },
  {
    question: "Is Marine Drive good for proposals?",
    answer:
      "Marine Drive is one of the most iconic proposal locations in India. The 3.6 km promenade offers uninterrupted views of the Arabian Sea, and the sunset here is spectacular. The best proposal spot is the section near Nariman Point where the curve of the promenade creates a dramatic backdrop. Visit on a weekday evening (Tuesday-Thursday) between 5:30-6:30 PM in winter or 6:15-7:15 PM in summer for the best sunset light. The area near the Girgaon Chowpatty end is quieter than the Nariman Point end. Parking is available at the Nariman Point parking lot. After the proposal, walk to the nearby InterContinental Marine Drive or Trident for a celebration dinner.",
  },
  {
    question: "What is the best sunset proposal spot in Mumbai?",
    answer:
      "Bandra Fort offers the most dramatic sunset proposal setting in Mumbai. The fort ruins on the cliff edge provide a panoramic view of the Bandra-Worli Sea Link, the Arabian Sea, and the Mumbai skyline. The sun sets directly behind the Sea Link, creating a silhouette effect that's stunning for photos. Marine Drive is the classic choice — the sun sets over the water with the Art Deco buildings behind you. Worli Sea Face offers a quieter sunset experience with views of the Haji Ali Dargah and the sea. For a rooftop sunset, Aer at The Four Seasons offers a 34th-floor perspective of the city turning gold.",
  },
  {
    question: "What is the best luxury proposal in Mumbai?",
    answer:
      "The Taj Mahal Palace in Colaba offers the ultimate luxury Mumbai proposal. Book the Sea View Suite with a private balcony overlooking the Gateway of India and the Arabian Sea. The hotel can arrange a private dinner on the balcony with flower decorations, a hidden photographer, and a dedicated butler. Alternatively, Aer Rooftop at The Four Seasons offers a 34th-floor proposal with panoramic city views, private dining pods, and a sophisticated ambiance. The St. Regis Mumbai's rooftop bar offers champagne and city views. Budget ₹50,000-2,00,000 for a luxury proposal depending on the hotel and arrangements.",
  },
  {
    question: "What is the best free proposal spot in Mumbai?",
    answer:
      "Bandra Fort is the best free proposal spot in Mumbai. The fort ruins on the Bandra Bandstand promenade offer stunning views of the Bandra-Worli Sea Link at sunset — completely free. Marine Drive is another excellent free option — the entire 3.6 km promenade is public and free. Carter Road in Bandra offers a beautiful sea-facing promenade with art installations and sunset views at no cost. Hanging Gardens on Malabar Hill costs only ₹10. The best free proposal is a sunset walk on Marine Drive that ends with you down on one knee — simple, iconic, and deeply romantic.",
  },
  {
    question: "What is the best rooftop proposal in Mumbai?",
    answer:
      "Aer Rooftop at The Four Seasons in Worli is Mumbai's most spectacular rooftop proposal venue. The 34th-floor open-air bar offers 360-degree views of the Mumbai skyline, the Arabian Sea, and the Bandra-Worli Sea Link. Dome at The InterContinental Marine Drive offers a stunning rooftop with direct views of the Queen's Necklace. Asilo at The St. Regis offers a glamorous rooftop with a pool and city views. For a more intimate option, The Bar Stock Exchange in Lower Parel has a quieter rooftop section. Budget ₹5,000-15,000 per person for a rooftop dinner proposal.",
  },
  {
    question: "How much does a Mumbai proposal cost?",
    answer:
      "A basic Mumbai proposal at a public spot like Marine Drive or Bandra Fort costs under ₹2,000 — just the ring, flowers, and maybe a cake. A mid-range proposal at a restaurant with prior arrangement costs ₹5,000-20,000 including dinner. A rooftop dinner proposal at a luxury hotel costs ₹15,000-50,000. A private beach proposal at Aksa or Madh Island with setup costs ₹10,000-30,000. A full luxury proposal at The Taj or The St. Regis with a suite, private dinner, and photographer could cost ₹50,000-2,00,000. The ring is additional in all cases. For budget-friendly options, see our low budget proposal ideas guide.",
  },
  {
    question: "Which restaurant in Mumbai is best for a proposal?",
    answer:
      "Aer at The Four Seasons offers the most spectacular proposal dining with 34th-floor views. Dome at InterContinental Marine Drive offers stunning Queen's Necklace views. Wasabi by Morimoto at The Taj Mahal Palace offers exceptional Japanese fine dining in an elegant setting. The Table in Colaba offers a chic, intimate dining experience with a private garden. Olive Bar & Kitchen in Bandra offers a Mediterranean villa vibe that's both romantic and photogenic. Suzette in Colaba offers a charming French cafe setting for a low-key proposal. Always inform the restaurant in advance about your proposal plan — most will help with dessert surprises and table arrangements.",
  },
  {
    question: "What is the best rainy season proposal in Mumbai?",
    answer:
      "Mumbai's monsoon (June-September) transforms the city into a lush green paradise. The best rainy season proposal spots include: the Kanheri Caves in Sanjay Gandhi National Park, where the waterfalls are active and the forest is emerald green; the Global Vipassana Pagoda on Gorai Island, which looks stunning in the rain with mist rolling over the lake; and the rooftop restaurants like Dome at InterContinental, where you can watch the rain over the sea from a dry, cozy setting. Always have a backup indoor plan during monsoon. The Hanging Gardens on Malabar Hill are beautiful in the rain with fewer crowds.",
  },
  {
    question: "What is the best private proposal in Mumbai?",
    answer:
      "For maximum privacy in Mumbai, book a private dinner at The Taj Mahal Palace's Sea View Suite with a balcony overlooking the Gateway of India. The hotel can arrange everything discreetly. Another option is a private yacht proposal from the Gateway of India — several companies offer 2-hour sunset cruises with dinner for ₹15,000-40,000. Madh Island's secluded beaches offer complete privacy on weekdays. The private dining room at The Table in Colaba seats just 8-10 people. For a unique private experience, book the private dining pod at Aer Rooftop. Powai Lake's quieter corners on weekday mornings offer surprising seclusion within the city.",
  },
  {
    question: "Can I propose at the Gateway of India?",
    answer:
      "Yes, the Gateway of India is one of Mumbai's most iconic proposal locations. The 26-metre arch monument with the Arabian Sea and Taj Mahal Palace in the background creates a stunning setting. The best time is early morning (6:00-8:00 AM) on a weekday when the area is relatively quiet. The area near the water's edge offers the best photo backdrop with the Gateway and the Taj together. After the proposal, celebrate at the Taj Mahal Palace's Sea Lounge or Wasabi. The Gateway area gets extremely crowded on weekends and public holidays — avoid those times. Parking is available at the Taj Mahal Palace parking lot.",
  },
  {
    question: "What are the best beach proposal spots in Mumbai?",
    answer:
      "Aksa Beach in Malad is Mumbai's cleanest and least crowded beach — perfect for a private sunset proposal. The beach has a natural, untouched feel with golden sand and palm trees. Versova Beach's northern end (near the creek) is quieter than the main beach and offers beautiful sunset views. Juhu Beach is the most famous but also the most crowded — go on a weekday evening for a manageable experience. Madh Island's beaches offer complete seclusion but require a ferry from Versova. Gorai Beach near the Global Vipassana Pagoda offers a peaceful setting with the pagoda as a unique backdrop. For more ideas, check our romantic proposal ideas guide.",
  },
  {
    question: "What photography tips work best for Mumbai proposals?",
    answer:
      "Golden hour (just after sunrise or before sunset) provides the best natural light for Mumbai proposal photos. Marine Drive at sunset offers warm golden light reflecting off the Arabian Sea — position yourselves with the sun behind you for a silhouette effect. Bandra Fort with the Sea Link in the background creates a dramatic, modern Mumbai aesthetic. For Gateway of India proposals, early morning light (6:00-8:00 AM) gives you soft, flattering light without harsh shadows. A hidden photographer with a zoom lens works best for maintaining the element of surprise. Smartphone cameras with portrait mode work well in well-lit spots like Marine Drive and Bandra Fort.",
  },
  {
    question: "What is the best time of year for an outdoor proposal in Mumbai?",
    answer:
      "The winter months from November to February are perfect for outdoor proposals in Mumbai, with temperatures between 20-30°C and clear skies. December and January offer the most pleasant weather but also attract more crowds to popular spots. October and March are transitional months — still good but slightly warmer. The monsoon season (June-September) brings heavy rainfall that can disrupt outdoor setups, but the city turns lush green and gardens look their best. Summer (April-May) is hot and humid (30-38°C) — choose shaded spots like Hanging Gardens or plan for evening timings. Always carry an umbrella and have a backup indoor plan during monsoon.",
  },
];

// ── 25 Mumbai Proposal Locations ──────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── WATERFRONT ──
  {
    title: "Marine Drive Sunset Proposal",
    location: "Marine Drive, Nariman Point to Girgaon Chowpatty",
    category: "Waterfront",
    bestTime: "5:30-7:00 PM (Oct-Mar) / 6:15-7:30 PM (Apr-Sep)",
    budget: "Free to visit; flowers under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — iconic Mumbai promenade",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Marine Drive is Mumbai's most iconic proposal location — the 3.6 km crescent-shaped promenade along the Arabian Sea is known as the Queen's Necklace for the way the streetlights curve like a string of pearls at night. The sunset here is legendary, with the sky turning shades of orange, pink, and purple over the water. The Art Deco buildings lining the promenade add a heritage charm that's uniquely Mumbai. Proposing here connects your love story to the city's most beloved landmark. The section near Nariman Point offers the most dramatic views of the coastline curving away from you.",
    planningTips: [
      "The best spot is the curve near Nariman Point — most dramatic backdrop",
      "Visit on a Tuesday-Thursday evening for manageable crowds",
      "The area near Girgaon Chowpatty end is quieter than Nariman Point",
      "Carry a small blanket to sit on the sea wall",
      "Parking available at Nariman Point parking lot — arrive 20 min early",
    ],
    photoOps: "Sunset over Arabian Sea, Queen's Necklace at dusk, Art Deco buildings, sea wall silhouettes",
    difficulty: "Easy",
    nearbyCelebration: "InterContinental Marine Drive or Trident Nariman Point",
    editorsPick: true,
  },
  {
    title: "Gateway of India Iconic Proposal",
    location: "Gateway of India, Colaba",
    category: "Waterfront",
    bestTime: "6:00-8:00 AM or 5:00-6:30 PM",
    budget: "Free to visit; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Low — iconic tourist spot",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "The Gateway of India is Mumbai's most recognisable landmark — the 26-metre basalt arch overlooking the Arabian Sea has witnessed countless love stories. The monument's grand scale and the Taj Mahal Palace hotel in the background create a regal, timeless setting. Early morning visits offer the most peaceful experience with soft light and minimal crowds. The area near the water's edge provides the best photo backdrop with the Gateway and the Taj together. Proposing here feels like stepping into a postcard — the history, the architecture, and the sea breeze combine for an unforgettable moment.",
    planningTips: [
      "Visit at 6:00 AM opening time for the most peaceful experience",
      "The best spot is the area near the water's edge facing the Gateway",
      "Avoid weekends and public holidays — the area gets extremely crowded",
      "Combine with breakfast at the Taj's Sea Lounge after the proposal",
      "Parking is available at the Taj Mahal Palace parking lot",
    ],
    photoOps: "Gateway arch with Taj Mahal Palace, morning light on the monument, sea-facing silhouette, heritage architecture",
    difficulty: "Easy",
    nearbyCelebration: "Sea Lounge at Taj Mahal Palace or The Table in Colaba",
    editorsPick: true,
  },
  {
    title: "Bandra Fort Sunset Panorama",
    location: "Bandra Fort, Bandra Bandstand",
    category: "Waterfront",
    bestTime: "5:00-6:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular sunset spot",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Bandra Fort offers the most dramatic sunset proposal setting in Mumbai. The 17th-century Portuguese fort ruins on the cliff edge provide a panoramic view of the Bandra-Worli Sea Link, the Arabian Sea, and the Mumbai skyline. The sun sets directly behind the Sea Link, creating a stunning silhouette effect. The fort's grassy area is perfect for a picnic-style proposal. The combination of history, modern architecture (the Sea Link), and natural beauty makes this a uniquely Mumbai experience. The fort is less crowded than Marine Drive, giving you more privacy for the big moment.",
    planningTips: [
      "The best spot is the cliff edge facing the Sea Link — arrive early to claim it",
      "Visit on a weekday for a nearly private experience",
      "Carry a picnic blanket and some snacks",
      "The fort area is small — scout it beforehand to choose your exact spot",
      "Combine with a walk on Bandra Bandstand promenade after the proposal",
    ],
    photoOps: "Sea Link at sunset, fort ruins silhouette, panoramic coastline, dramatic sky views",
    difficulty: "Easy",
    nearbyCelebration: "Olive Bar & Kitchen or Suzette in Bandra",
    editorsPick: true,
  },
  {
    title: "Worli Sea Face Evening Stroll",
    location: "Worli Sea Face, Worli",
    category: "Waterfront",
    bestTime: "5:30-7:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Worli Sea Face offers a quieter alternative to Marine Drive with equally stunning sea views. The promenade runs along the Worli coastline with views of the Haji Ali Dargah in the distance and the Bandra-Worli Sea Link to the north. The sunset here is beautiful, with the sky reflecting off the calm waters of the Arabian Sea. The area near the Worli Fort (a small fishing fort) offers a more secluded spot. The sea breeze, the sound of waves, and the distant city lights create a naturally romantic atmosphere that feels more intimate than Marine Drive.",
    planningTips: [
      "The best spot is near the Worli Fort — quieter and more photogenic",
      "Visit on a weekday evening for the most peaceful experience",
      "The promenade is well-lit, making evening proposals feasible",
      "Carry a small speaker for background music if you want",
      "Combine with dinner at a nearby Worli restaurant like Aer or Wasabi",
    ],
    photoOps: "Haji Ali Dargah silhouette, Sea Link in distance, sunset over Arabian Sea, Worli Fort ruins",
    difficulty: "Easy",
    nearbyCelebration: "Aer at Four Seasons or Wasabi at Taj Mahal Palace",
  },
  {
    title: "Carter Road Promenade Proposal",
    location: "Carter Road, Bandra West",
    category: "Waterfront",
    bestTime: "5:30-7:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Carter Road in Bandra is a beautiful sea-facing promenade that's become a favourite among Mumbai locals. The paved walkway with art installations, benches, and sea-facing viewpoints offers a relaxed, modern setting. The sunset views here are excellent, and the promenade's design with its curved seating areas gives you natural spots for a private moment. The area is popular with joggers and couples, creating a positive, energetic vibe. The nearby Bandra Bandstand adds to the romantic atmosphere of the neighbourhood.",
    planningTips: [
      "The best spot is the curved seating area near the middle of the promenade",
      "Visit on a weekday for a quieter experience",
      "The art installations make unique photo backdrops",
      "Carry flowers — there are several florists along the promenade",
      "Combine with dinner at a nearby Bandra restaurant like Olive or The Nutcracker",
    ],
    photoOps: "Sea-facing promenade, art installations, sunset over Arabian Sea, Bandra coastline views",
    difficulty: "Easy",
    nearbyCelebration: "Olive Bar & Kitchen or The Nutcracker in Bandra",
  },

  // ── BEACHES ──
  {
    title: "Aksa Beach Private Sunset",
    location: "Aksa Beach, Malad West",
    category: "Beach",
    bestTime: "4:30-6:30 PM",
    budget: "Free to visit; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "High — least crowded Mumbai beach",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Aksa Beach is Mumbai's best-kept secret — a clean, relatively untouched beach in Malad that sees far fewer visitors than Juhu or Versova. The golden sand, palm trees, and clear views of the Arabian Sea create a natural, peaceful setting that feels miles away from the city. The sunset here is spectacular because there are no high-rises blocking the view. The beach's natural, undeveloped charm makes it perfect for a private, intimate proposal. The sound of waves and the cool sea breeze create a naturally romantic atmosphere without any artificial setup.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The best spot is the northern end of the beach — quieter and more scenic",
      "Carry a picnic blanket and some snacks — there are limited food options",
      "The beach is clean but carry hand sanitiser and water",
      "Combine with a visit to the nearby Global Vipassana Pagoda for a full day trip",
    ],
    photoOps: "Golden sand beach, palm trees at sunset, clear sea views, natural coastline",
    difficulty: "Easy",
    nearbyCelebration: "Global Vipassana Pagoda or drive to Malad for dinner",
    editorsPick: true,
  },
  {
    title: "Versova Beach Quiet Corner",
    location: "Versova Beach, Versova / Andheri West",
    category: "Beach",
    bestTime: "5:00-6:30 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Versova Beach has undergone a remarkable transformation in recent years and is now one of Mumbai's cleaner beaches. The northern end of the beach (near the creek) is significantly quieter than the main beach area and offers beautiful sunset views. The beach's location in the heart of the western suburbs makes it easily accessible. The nearby Versova fishing village and the mangroves add a unique character to the area. The sunset here paints the sky in vibrant colours, and the sound of waves creates a peaceful backdrop for your proposal.",
    planningTips: [
      "The best spot is the northern end near the creek — quieter and more private",
      "Visit on a weekday evening for the best experience",
      "The beach is clean but carry a mat to sit on",
      "Avoid the main beach area near the steps — it's the most crowded section",
      "Combine with dinner at a nearby Versova or Andheri restaurant",
    ],
    photoOps: "Sunset over Arabian Sea, fishing boats, mangroves, quiet beach shoreline",
    difficulty: "Easy",
    nearbyCelebration: "Versova local restaurants or drive to Andheri for dining",
  },
  {
    title: "Madh Island Secluded Beach Escape",
    location: "Madh Island, off Versova (ferry from Versova)",
    category: "Beach",
    bestTime: "4:00-6:30 PM",
    budget: "₹50-100 ferry; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Very High",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Madh Island is Mumbai's most secluded beach destination — a hidden island accessible only by ferry from Versova. The beaches here are pristine, quiet, and feel completely removed from Mumbai's chaos. The ferry ride itself builds anticipation and adventure. The island's beaches offer golden sand, clear water, and palm trees — a tropical paradise just 30 minutes from the city. The sense of discovery and exclusivity makes a Madh Island proposal feel like a private destination proposal without leaving Mumbai. The sunset views over the Arabian Sea are uninterrupted and stunning.",
    planningTips: [
      "Take the ferry from Versova — it runs every 30 minutes until evening",
      "The best beach is the one near the Madh Fort — quieter and more scenic",
      "Carry everything you need — there are limited facilities on the island",
      "Check the last ferry timing back to Versova — don't get stranded",
      "Combine with a visit to the Madh Fort for a full island exploration",
    ],
    photoOps: "Secluded beach, palm trees, ferry ride views, Madh Fort ruins, sunset over sea",
    difficulty: "Moderate",
    nearbyCelebration: "Pack a picnic or return to Versova for dinner",
  },
  {
    title: "Juhu Beach Evening Proposal",
    location: "Juhu Beach, Juhu / Vile Parle West",
    category: "Beach",
    bestTime: "5:30-7:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Low — iconic Mumbai beach",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Juhu Beach is Mumbai's most famous beach, and its vibrant energy makes it a unique proposal setting. The beach is lined with food stalls, horse rides, and families enjoying the evening. Proposing here feels spontaneous and joyful — part of the city's living culture. The sunset views are beautiful, with the sun setting over the Arabian Sea and the silhouette of the Prithvi Theatre area in the background. The beach's lively atmosphere means your proposal will be celebrated by the energy of the city itself. The nearby Juhu area has excellent restaurants for a post-proposal celebration.",
    planningTips: [
      "Visit on a weekday evening for a less crowded experience",
      "The best spot is the area near the JW Marriott end — slightly quieter",
      "Avoid weekends when the beach is packed with families",
      "The sunset is best viewed from the northern end of the beach",
      "Combine with dinner at a nearby Juhu restaurant like Prithvi Cafe or Salt Water Cafe",
    ],
    photoOps: "Sunset over Arabian Sea, beach silhouettes, food stall lights, Juhu skyline",
    difficulty: "Easy",
    nearbyCelebration: "JW Marriott Juhu or Prithvi Cafe",
  },
  {
    title: "Gorai Beach Pagoda View",
    location: "Gorai Beach, Gorai (ferry from Marve)",
    category: "Beach",
    bestTime: "4:00-6:00 PM",
    budget: "Free to visit; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "High",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Gorai Beach offers a unique proposal setting with the Global Vipassana Pagoda visible in the distance. The beach is clean, relatively quiet, and offers beautiful views of the Arabian Sea. The pagoda's golden spire rising above the palm trees adds a spiritual, peaceful dimension to the setting. The beach is accessible by ferry from Marve, which adds an element of adventure. The combination of beach, pagoda, and the EsselWorld amusement park in the distance creates a diverse, interesting backdrop. The sunset here is beautiful, with the pagoda silhouetted against the orange sky.",
    planningTips: [
      "Take the ferry from Marve — it's a short, scenic ride",
      "The best spot is the beach area facing the pagoda",
      "Visit on a weekday for near-complete privacy",
      "Combine with a visit to the Global Vipassana Pagoda (free meditation centre)",
      "Carry water and snacks — food options are limited on the beach",
    ],
    photoOps: "Pagoda silhouette at sunset, beach with palm trees, ferry ride views, coastal landscape",
    difficulty: "Moderate",
    nearbyCelebration: "Global Vipassana Pagoda or return to Marve for dinner",
  },

  // ── GARDENS & PARKS ──
  {
    title: "Hanging Gardens Sunset Stroll",
    location: "Hanging Gardens (Pherozeshah Mehta Gardens), Malabar Hill",
    category: "Nature",
    bestTime: "5:00-6:30 PM",
    budget: "₹10 entry; setup under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Hanging Gardens on Malabar Hill offer one of the best sunset views in Mumbai. The terraced gardens overlook the Arabian Sea and the Marine Drive coastline, giving you a stunning elevated perspective of the city. The gardens are beautifully maintained with hedges shaped like animals, flower beds, and fountains. The sunset from the garden's viewing terrace is spectacular — you can see the sun set over the sea with the entire Marine Drive curve visible below. The gardens are less crowded than Marine Drive itself, giving you more privacy for the proposal.",
    planningTips: [
      "The best spot is the viewing terrace facing the sea",
      "Visit on a weekday for the most peaceful experience",
      "The gardens close at 6:00 PM in winter — time your visit accordingly",
      "The animal-shaped hedges make unique photo backdrops",
      "Combine with a walk to Kamala Nehru Park (adjacent) for more photo spots",
    ],
    photoOps: "Sunset over Marine Drive from above, terraced gardens, animal-shaped hedges, sea view panorama",
    difficulty: "Easy",
    nearbyCelebration: "The Oberoi Mumbai or Trident Nariman Point",
  },
  {
    title: "Sanjay Gandhi National Park Forest Proposal",
    location: "Sanjay Gandhi National Park, Borivali East",
    category: "Nature",
    bestTime: "7:00-10:00 AM",
    budget: "₹50 entry (Indians); ₹500 for safari",
    budgetLabel: "Low",
    privacy: "High — large park with quiet trails",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Sanjay Gandhi National Park is a 104 sq km forest right in the middle of Mumbai — one of the largest national parks in the world located within city limits. The park offers lush green trails, ancient Kanheri Caves, a lion and tiger safari, and a beautiful lake. Proposing here feels like escaping the city entirely. The park's natural beauty, with its towering trees, chirping birds, and peaceful lake, creates a serene, intimate setting. The Kanheri Caves within the park add a historical dimension. For nature-loving couples, this is the perfect Mumbai proposal spot.",
    planningTips: [
      "Visit early morning (7:00 AM) for the best wildlife activity and minimal crowd",
      "The best spot is the lake area near the park entrance — peaceful and photogenic",
      "The Kanheri Caves trail offers beautiful forest views and ancient rock-cut architecture",
      "Carry water, snacks, and insect repellent",
      "The park is closed on Mondays — plan accordingly",
    ],
    photoOps: "Forest trails, lake reflections, Kanheri Caves rock-cut architecture, wildlife safari views",
    difficulty: "Easy",
    nearbyCelebration: "Park cafe or drive to Borivali for lunch",
  },
  {
    title: "Powai Lake Waterfront Serenity",
    location: "Powai Lake, Powai / Hiranandani Gardens",
    category: "Nature",
    bestTime: "5:30-7:00 PM",
    budget: "Free to visit; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Powai Lake is a beautiful 210-hectare lake surrounded by the green hills of the Sanjay Gandhi National Park. The lake's walking path offers several quiet spots with stunning views of the water and the surrounding hills. The sunset here is beautiful, with the sun setting behind the hills and reflecting on the lake's surface. The area is popular with joggers and couples but never feels crowded. The nearby Hiranandani Gardens area adds a modern, upscale vibe. The lake's natural beauty combined with the city's most desirable neighbourhood creates a sophisticated proposal setting.",
    planningTips: [
      "The best spot is the walking path on the western side — best sunset views",
      "Visit on a weekday for a quieter experience",
      "The lake area is well-maintained with benches and lighting",
      "Carry bird seed — the lake attracts many bird species",
      "Combine with dinner at a nearby Powai restaurant like The Sassy Spoon or Cafe Riwa",
    ],
    photoOps: "Lake with hill backdrop, sunset reflections, walking path silhouettes, birdlife at the lake",
    difficulty: "Easy",
    nearbyCelebration: "The Sassy Spoon or Cafe Riwa in Hiranandani Gardens",
  },

  // ── HERITAGE ──
  {
    title: "Elephanta Island Temple Adventure",
    location: "Elephanta Island (ferry from Gateway of India)",
    category: "Heritage",
    bestTime: "9:00 AM - 2:00 PM (first ferry out, last ferry back)",
    budget: "₹1,000-1,500 per person (ferry + entry + guide)",
    budgetLabel: "Medium",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Elephanta Island is a UNESCO World Heritage site accessible by ferry from the Gateway of India. The island's ancient cave temples dedicated to Lord Shiva, carved between the 5th and 7th centuries, create a dramatic, historic setting. The ferry ride across Mumbai Harbour with views of the city skyline and the Gateway is an experience in itself. The island's lush greenery, the ancient caves, and the sense of stepping back in time make this a unique proposal destination. The main cave with its massive Trimurti sculpture is awe-inspiring. Proposing here connects your love story to centuries of history.",
    planningTips: [
      "Take the first ferry (9:00 AM) to avoid crowds and heat",
      "The best spot is the area near the main cave entrance — dramatic and photogenic",
      "Hire a guide (₹500) for the full historical experience",
      "Carry water, sunscreen, and comfortable walking shoes",
      "The last ferry back is around 5:00 PM — don't miss it",
    ],
    photoOps: "Ancient cave temples, Trimurti sculpture, ferry ride with city skyline, island greenery",
    difficulty: "Moderate",
    nearbyCelebration: "Return to Gateway of India and celebrate at Taj Mahal Palace",
  },
  {
    title: "Kanheri Caves Ancient Setting",
    location: "Kanheri Caves, Sanjay Gandhi National Park, Borivali",
    category: "Heritage",
    bestTime: "8:00-11:00 AM",
    budget: "₹50 entry (Indians); ₹500 for guide",
    budgetLabel: "Low",
    privacy: "High — less crowded than other heritage sites",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Kanheri Caves are a group of 109 Buddhist cave monuments carved out of volcanic rock between the 1st century BCE and the 10th century CE. Located within Sanjay Gandhi National Park, the caves are surrounded by lush forest and offer a completely unique proposal setting. The main cave with its large stupa and intricate carvings is awe-inspiring. The trek to the caves through the forest builds anticipation. The combination of ancient history, natural beauty, and the sense of discovery makes this one of Mumbai's most unique proposal spots. The caves see very few visitors, giving you near-complete privacy.",
    planningTips: [
      "Start early (8:00 AM) to avoid the heat and crowds",
      "The best spot is the main cave (Cave 3) with the large stupa",
      "Wear comfortable walking shoes — there's a 1 km walk from the road",
      "Carry water and snacks — there are no facilities near the caves",
      "Combine with a wildlife safari in the national park for a full day adventure",
    ],
    photoOps: "Ancient rock-cut caves, Buddhist stupa, forest trail, cave architecture details",
    difficulty: "Moderate",
    nearbyCelebration: "Park cafe or drive to Borivali for lunch",
  },
  {
    title: "Global Vipassana Pagoda Peaceful Proposal",
    location: "Global Vipassana Pagoda, Gorai Island",
    category: "Heritage",
    bestTime: "9:00 AM - 4:00 PM",
    budget: "Free entry; donation-based",
    budgetLabel: "Low",
    privacy: "Very High",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Global Vipassana Pagoda is a stunning golden dome structure on Gorai Island, built as a monument of peace and harmony. The pagoda's massive golden dome (the largest unsupported stone dome in the world) and its peaceful surroundings create a deeply spiritual atmosphere. The meditation hall inside can accommodate 8,000 people and has a unique energy. The pagoda is surrounded by beautiful gardens with views of the Arabian Sea. For couples who value spirituality and inner peace, proposing here adds profound meaning. The sense of calm and the beautiful architecture make every moment feel significant.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The best spot is the garden area facing the pagoda",
      "Maintain respectful behaviour — this is a meditation centre",
      "The ferry from Marve takes 15 minutes and runs regularly",
      "Combine with a visit to Gorai Beach for a full day trip",
    ],
    photoOps: "Golden pagoda dome, meditation hall, garden with sea views, peaceful landscape shots",
    difficulty: "Easy",
    nearbyCelebration: "Gorai Beach or return to Marve for dinner",
  },

  // ── ROOFTOPS & DINING ──
  {
    title: "Aer Rooftop 34th Floor Proposal",
    location: "Aer Rooftop, The Four Seasons, Worli",
    category: "Rooftop",
    bestTime: "6:30-9:00 PM",
    budget: "₹5,000-12,000 per person for dinner",
    budgetLabel: "High",
    privacy: "Moderate — popular upscale venue",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Aer Rooftop at The Four Seasons is Mumbai's most spectacular rooftop proposal venue. The 34th-floor open-air bar offers 360-degree views of the Mumbai skyline, the Arabian Sea, and the Bandra-Worli Sea Link. The sunset views from here are breathtaking — the entire city turns gold as the sun sets over the sea. The venue's sophisticated design with private dining pods, ambient lighting, and a pool creates a glamorous, romantic atmosphere. The service is impeccable, and the staff can arrange everything from flower decorations to a hidden photographer. Proposing here is the ultimate luxury Mumbai experience.",
    planningTips: [
      "Book at least 2 weeks in advance for a sunset time slot",
      "Request a private dining pod for maximum privacy",
      "The best time is 6:30 PM — just before sunset",
      "Call ahead to arrange a special dessert with the ring",
      "Dress code is smart casual — no shorts or flip-flops",
    ],
    photoOps: "360-degree Mumbai skyline, sunset over Arabian Sea, Sea Link view, poolside ambiance",
    difficulty: "Easy",
    nearbyCelebration: "Already at Four Seasons — spa, bar, or overnight stay",
    editorsPick: true,
  },
  {
    title: "Dome InterContinental Queen's Necklace View",
    location: "Dome, InterContinental Marine Drive",
    category: "Rooftop",
    bestTime: "6:30-9:00 PM",
    budget: "₹4,000-10,000 per person for dinner",
    budgetLabel: "High",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Dome at the InterContinental Marine Drive offers the most iconic rooftop view in Mumbai — the Queen's Necklace (Marine Drive) curving below you with the Arabian Sea beyond. The rooftop is open-air with comfortable seating, ambient lighting, and a sophisticated atmosphere. The view of Marine Drive's streetlights curving like a string of pearls is magical at night. The restaurant serves excellent Mediterranean and Asian cuisine. The location on Marine Drive means you can take a romantic walk along the promenade before or after dinner. The combination of the view, the food, and the service makes this a top-tier proposal venue.",
    planningTips: [
      "Book a table on the Marine Drive-facing side for the best view",
      "Request a corner table for more privacy",
      "Visit during the full moon for an even more magical setting",
      "Call 3-4 days in advance to arrange proposal support",
      "Combine with a sunset walk on Marine Drive before dinner",
    ],
    photoOps: "Queen's Necklace view, Marine Drive from above, candlelit dinner, city lights panorama",
    difficulty: "Easy",
    nearbyCelebration: "Already at InterContinental — walk on Marine Drive after dinner",
    editorsPick: true,
  },
  {
    title: "Asilo St. Regis Rooftop Glamour",
    location: "Asilo, The St. Regis Mumbai, Lower Parel",
    category: "Rooftop",
    bestTime: "7:00-10:00 PM",
    budget: "₹5,000-15,000 per person for dinner",
    budgetLabel: "High",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Asilo at The St. Regis Mumbai is a glamorous rooftop bar and restaurant on the 40th floor of the hotel. The venue offers stunning views of the Mumbai skyline, the Arabian Sea, and the Lower Parel area. The design is chic and sophisticated with a pool, cabanas, and ambient lighting. The champagne service is exceptional — perfect for a celebratory toast after the proposal. The venue's glamorous atmosphere makes every moment feel special. The staff are experienced with proposal arrangements and can help create a seamless, memorable experience.",
    planningTips: [
      "Book a cabana for the most private experience",
      "Request the champagne service for a post-proposal toast",
      "The best time is 7:00 PM — just after sunset",
      "Call ahead to arrange a special dessert presentation",
      "Dress code is smart elegant — suits or cocktail dresses recommended",
    ],
    photoOps: "Mumbai skyline at night, poolside ambiance, cabana setting, city lights panorama",
    difficulty: "Easy",
    nearbyCelebration: "Already at St. Regis — spa, bar, or overnight stay",
  },
  {
    title: "Olive Bar & Kitchen Bandra Garden",
    location: "Olive Bar & Kitchen, Bandra West",
    category: "Rooftop",
    bestTime: "7:00-10:00 PM",
    budget: "₹3,000-7,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Olive Bar & Kitchen in Bandra is one of Mumbai's most romantic restaurants, set in a beautiful Portuguese-style villa with a candlelit garden. The Mediterranean-inspired setting with fairy lights, olive trees, and a tranquil courtyard creates a magical, intimate atmosphere. The restaurant has been a favourite for proposals for years because of its inherently romantic ambiance. The food is excellent — Mediterranean and European cuisine with an emphasis on fresh ingredients. The service is warm and attentive. The Bandra location means you can explore the neighbourhood's charming streets after dinner.",
    planningTips: [
      "Request a table in the garden courtyard — the most romantic section",
      "Book at least a week in advance, especially on weekends",
      "Call ahead to arrange a special dessert with the ring",
      "The restaurant is popular — arrive 15 minutes early for your reservation",
      "Combine with a walk through Bandra's Chapel Road area after dinner",
    ],
    photoOps: "Candlelit garden courtyard, fairy lights, Portuguese villa architecture, romantic dinner setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Olive — walk through Bandra after dinner",
  },
  {
    title: "The Table Colaba Intimate Dining",
    location: "The Table, Colaba",
    category: "Rooftop",
    bestTime: "7:00-10:00 PM",
    budget: "₹3,000-6,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "High — intimate setting",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Table in Colaba is a chic, intimate restaurant that's perfect for a private proposal. The restaurant features a beautiful private garden, a cozy interior with exposed brick walls, and an open kitchen. The food is globally inspired with a focus on seasonal ingredients. The private dining room seats just 8-10 people and offers complete privacy. The restaurant's location in the heart of Colaba means you're steps away from the Gateway of India and the Taj Mahal Palace for post-proposal photos. The service is exceptional, and the staff are experienced with proposal arrangements.",
    planningTips: [
      "Book the private dining room for maximum privacy",
      "Request a table in the garden for a romantic outdoor setting",
      "Call ahead to arrange a custom dessert with the ring",
      "The restaurant is closed on Mondays — plan accordingly",
      "Combine with a walk to the Gateway of India after dinner",
    ],
    photoOps: "Private garden setting, exposed brick interior, intimate dining room, Colaba neighbourhood charm",
    difficulty: "Easy",
    nearbyCelebration: "Walk to Gateway of India or Taj Mahal Palace after dinner",
  },

  // ── LUXURY ──
  {
    title: "Taj Mahal Palace Sea View Suite",
    location: "The Taj Mahal Palace, Colaba",
    category: "Luxury",
    bestTime: "6:00-8:00 PM (sunset from the suite)",
    budget: "₹50,000-2,00,000 (suite + private dinner)",
    budgetLabel: "High",
    privacy: "Very High (private suite)",
    crowd: "Private — no crowds",
    whyItWorks: "The Taj Mahal Palace is not just a hotel — it's a Mumbai icon. The Sea View Suite offers a private balcony overlooking the Gateway of India and the Arabian Sea. Proposing here with the Gateway lit up in the background and the sea breeze around you is the ultimate Mumbai luxury experience. The hotel's history (established in 1903), its stunning architecture, and its impeccable service create a setting that's both grand and intimate. The hotel can arrange everything — flower petals on the bed, a private dinner on the balcony, a hidden photographer, and a dedicated butler. This is the gold standard for Mumbai proposals.",
    planningTips: [
      "Book the Sea View Suite at least 1 month in advance",
      "Request sunset timing for the balcony proposal",
      "The hotel can arrange a private dinner on the balcony",
      "Use the hotel's concierge to arrange a photographer",
      "The Sea Lounge is perfect for a pre-proposal afternoon tea",
    ],
    photoOps: "Gateway of India from balcony, Arabian Sea sunset, heritage hotel architecture, luxury suite setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Taj — Wasabi, Sea Lounge, or spa",
    editorsPick: true,
  },
  {
    title: "The St. Regis Mumbai Luxury Escape",
    location: "The St. Regis Mumbai, Lower Parel",
    category: "Luxury",
    bestTime: "6:00-8:00 PM",
    budget: "₹40,000-1,50,000 (suite + dinner)",
    budgetLabel: "High",
    privacy: "Very High",
    crowd: "Private — no crowds",
    whyItWorks: "The St. Regis Mumbai on the 40th floor of a Lower Parel skyscraper offers the ultimate luxury Mumbai experience. The hotel's butler service, stunning city views, and world-class amenities create a setting of pure indulgence. The Empire Suite offers panoramic views of the Mumbai skyline and the Arabian Sea. The hotel's rooftop bar, Asilo, is one of the city's most glamorous venues. The St. Regis experience — from the butler unpacking your bags to the champagne sabering ritual — makes every moment feel special. Proposing here is an experience of luxury and sophistication.",
    planningTips: [
      "Book the Empire Suite for the best city views",
      "Request the champagne sabering ritual for a post-proposal celebration",
      "The hotel can arrange a private dinner in the suite",
      "Use the butler service to coordinate all proposal arrangements",
      "The St. Regis Spa offers couple treatments for a pre-proposal relaxation",
    ],
    photoOps: "Panoramic city views, luxury suite setting, rooftop pool, glamorous hotel interiors",
    difficulty: "Easy",
    nearbyCelebration: "Already at St. Regis — Asilo, spa, or in-suite dining",
  },
  {
    title: "Private Yacht Proposal Mumbai Harbour",
    location: "Gateway of India to Mumbai Harbour",
    category: "Luxury",
    bestTime: "5:00-7:00 PM (sunset cruise)",
    budget: "₹15,000-40,000 for 2-hour private yacht",
    budgetLabel: "High",
    privacy: "Very High (private yacht)",
    crowd: "Private — just the two of you",
    whyItWorks: "A private yacht proposal in Mumbai Harbour is the ultimate romantic gesture. The yacht departs from the Gateway of India and cruises through Mumbai Harbour with views of the city skyline, the Taj Mahal Palace, the Gateway, and the coastline. The sunset from the water is spectacular — the city lights begin to twinkle as the sky turns orange and pink. The privacy of a yacht means you have the moment completely to yourselves. Many yacht companies offer packages with dinner, champagne, and a photographer. The sense of exclusivity and adventure makes this a proposal your partner will never forget.",
    planningTips: [
      "Book at least 2 weeks in advance — private yachts are popular",
      "Choose a sunset time slot (5:00-7:00 PM) for the best experience",
      "Most yachts accommodate 2-10 people — book for just the two of you",
      "Request a photographer — the harbour views are stunning for photos",
      "Carry a light jacket — it gets cooler on the water",
    ],
    photoOps: "Mumbai skyline from water, Gateway of India from sea, sunset over harbour, yacht deck silhouettes",
    difficulty: "Easy",
    nearbyCelebration: "Return to Gateway and celebrate at Taj Mahal Palace",
    editorsPick: true,
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Bandra Bandstand Walk Proposal",
    location: "Bandra Bandstand, Bandra West",
    category: "Unique",
    bestTime: "5:30-7:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Bandra Bandstand is one of Mumbai's most romantic promenades, running along the Bandra coastline with stunning views of the Bandra-Worli Sea Link. The walkway is lined with benches, flowering plants, and art installations. The area is popular with couples, joggers, and families, creating a positive, lively atmosphere. The Bandra Fort at the end of the promenade offers a dramatic viewpoint. The neighbourhood of Bandra itself — with its charming streets, cafes, and boutiques — adds to the romantic vibe. A proposal here feels natural, spontaneous, and deeply connected to Mumbai's most beloved neighbourhood.",
    planningTips: [
      "The best spot is the area near the Bandra Fort — best Sea Link views",
      "Visit on a weekday for a quieter experience",
      "The promenade is well-lit, making evening proposals feasible",
      "Carry flowers — there are several florists along the promenade",
      "Combine with dinner at a nearby Bandra restaurant",
    ],
    photoOps: "Sea Link at sunset, Bandra coastline, promenade silhouettes, neighbourhood charm",
    difficulty: "Easy",
    nearbyCelebration: "Olive Bar & Kitchen or The Nutcracker in Bandra",
  },
  {
    title: "Nariman Point Heritage Walk",
    location: "Nariman Point, South Mumbai",
    category: "Unique",
    bestTime: "6:00-8:00 AM or 5:00-7:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Nariman Point is Mumbai's business district, but its sea-facing promenade and Art Deco heritage make it a surprisingly romantic proposal spot. The area is lined with beautiful Art Deco buildings that are part of a UNESCO World Heritage site. The promenade offers stunning views of Marine Drive curving away to the north and the open Arabian Sea to the west. The early morning light on the Art Deco buildings is beautiful. Proposing here connects your love story to Mumbai's architectural and cultural heritage. The area is quieter than Marine Drive proper, giving you more privacy.",
    planningTips: [
      "The best spot is the promenade near the Air India Building",
      "Visit early morning for the best light and minimal crowd",
      "The Art Deco buildings make stunning photo backdrops",
      "Carry a camera — the architecture is worth capturing",
      "Combine with breakfast at a nearby Colaba cafe after the proposal",
    ],
    photoOps: "Art Deco architecture, Marine Drive curve, sea-facing promenade, heritage building details",
    difficulty: "Easy",
    nearbyCelebration: "Colaba restaurants or The Table",
  },
  {
    title: "Mahalaxmi Racecourse Morning Proposal",
    location: "Mahalaxmi Racecourse, Mahalaxmi",
    category: "Unique",
    bestTime: "6:00-8:00 AM",
    budget: "Free entry (morning); setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Mahalaxmi Racecourse is a 225-acre green expanse in the heart of South Mumbai. In the early morning, the racecourse is open to the public for walking and jogging. The vast green field with the Mumbai skyline in the background creates a unique urban-nature setting. The sunrise over the racecourse is beautiful, with the sun casting long shadows across the grass. The sense of space and openness is rare in Mumbai. Proposing here feels fresh, energetic, and optimistic — perfect for a new beginning. The racecourse's central location means you're minutes away from celebration restaurants.",
    planningTips: [
      "Visit at 6:00 AM opening time for the most peaceful experience",
      "The best spot is the centre of the field with the skyline in the background",
      "The racecourse is closed on race days — check the schedule",
      "Carry a picnic blanket to sit on the grass",
      "Combine with breakfast at a nearby Mahalaxmi restaurant",
    ],
    photoOps: "Vast green field, Mumbai skyline backdrop, sunrise over the racecourse, morning light silhouettes",
    difficulty: "Easy",
    nearbyCelebration: "Mahalaxmi local restaurants or drive to Colaba",
  },
  {
    title: "Film City Studio Surprise",
    location: "Film City, Goregaon East",
    category: "Unique",
    bestTime: "10:00 AM - 4:00 PM",
    budget: "₹5,000-15,000 (guided tour + setup)",
    budgetLabel: "Medium",
    privacy: "High — private guided tours available",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Film City in Goregaon is Mumbai's most famous film studio complex, where countless Bollywood movies have been shot. A guided tour takes you through elaborate film sets — from palaces to villages to gardens. Proposing on a Bollywood-style set with a dramatic backdrop is a unique, fun experience. The studio's garden areas and artificial lakes offer beautiful settings. For Bollywood-loving couples, this is the ultimate proposal spot. The element of surprise is high — your partner won't expect a proposal in the middle of a film studio tour. The staff can arrange a 'director's cut' proposal with lights, camera, and action.",
    planningTips: [
      "Book a private guided tour in advance",
      "The best spot is the garden set or the palace set — most photogenic",
      "Inform the studio staff about your proposal — they can help with setup",
      "Visit on a weekday when the studio is less busy",
      "Carry a camera — the sets make incredible photo backdrops",
    ],
    photoOps: "Bollywood film sets, palace and garden backdrops, studio architecture, creative themed photos",
    difficulty: "Easy",
    nearbyCelebration: "Goregaon restaurants or drive to Juhu for dinner",
  },
];

// ── Editor's Top 5 Picks ──────────────────────────────────────────────────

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
  { id: "editors-picks", label: "Editor's Top 5 Picks" },
  { id: "comparison-table", label: "Comparison Table" },
  { id: "why-mumbai", label: "Why Mumbai" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "proposal-ideas", label: "25 Best Mumbai Proposal Ideas" },
  { id: "luxury-proposals", label: "Luxury Proposals" },
  { id: "budget-proposals", label: "Budget Proposals" },
  { id: "beach-proposals", label: "Beach Proposals" },
  { id: "rooftop-proposals", label: "Rooftop Proposals" },
  { id: "hotel-proposals", label: "Hotel Proposals" },
  { id: "photography-tips", label: "Photography Tips" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "checklist", label: "Proposal Planning Checklist" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "waterfront", label: "Waterfront & Promenades" },
  { id: "beach", label: "Beaches" },
  { id: "nature", label: "Gardens & Parks" },
  { id: "heritage", label: "Heritage & Monuments" },
  { id: "rooftop", label: "Rooftops & Dining" },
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
      caption: "Best Mumbai proposal ideas — romantic places to propose in Mumbai with Marine Drive sunset",
      description: "Mumbai Marine Drive at sunset with Queen's Necklace — romantic proposal backdrop",
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading", "#time-heading"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "25 Best Mumbai Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Mumbai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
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
        { "@type": "ListItem", position: 3, name: "Mumbai Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "25 Best Mumbai Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Mumbai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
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
      name: "25 Best Mumbai Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Mumbai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
  ],
};

// ── Helper: get locations by category ─────────────────────────────────────

function getLocationsByCategory(categoryId: string): ProposalLocation[] {
  const categoryMap: Record<string, string> = {
    waterfront: "Waterfront",
    beach: "Beach",
    nature: "Nature",
    heritage: "Heritage",
    rooftop: "Rooftop",
    luxury: "Luxury",
    unique: "Unique",
  };
  return proposalLocations.filter((loc) => loc.category === categoryMap[categoryId]);
}

// ── Page Component ─────────────────────────────────────────────────────────

export default function MumbaiProposalIdeasPage() {
  const getSlug = (title: string) =>
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <>
      {/* JSON-LD Script */}
      <Script
        id="schema-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="min-h-screen bg-white" aria-label="Mumbai Proposal Ideas">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">

          {/* ===== HERO ===== */}
          <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7] rounded-2xl sm:rounded-3xl mb-10" aria-labelledby="hero-heading">
            <SmartImage
              src={HERO_IMAGE}
              alt="Mumbai Marine Drive at sunset with Queen's Necklace — romantic proposal backdrop"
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
                25 Best Mumbai Proposal Ideas
                <span className="block mt-2 text-[20px] sm:text-[24px] lg:text-[28px] font-normal italic text-white/70">
                  Best Places & Planning Guide (2026)
                </span>
              </h1>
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
                  Where should I propose in Mumbai?
                </h2>
                <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
                  The best <strong>Mumbai proposal ideas</strong> span the city's iconic waterfront, heritage landmarks, and glamorous rooftops. For a sunset moment that defines romance, <strong>Marine Drive</strong> with its Queen's Necklace curve and Arabian Sea views is the classic choice. <strong>Bandra Fort</strong> offers a dramatic Sea Link backdrop with fewer crowds. For pure luxury, propose at <strong>Aer Rooftop</strong> on the 34th floor of The Four Seasons or book the <strong>Taj Mahal Palace</strong> Sea View Suite with a private balcony overlooking the Gateway of India. The city's diverse <strong>proposal places in Mumbai</strong> range from free public promenades to five-star private experiences — there's a perfect spot for every couple's style and budget. For more inspiration, explore our <Link href="/proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">full proposal ideas hub</Link>.
                </p>
              </section>

              {/* ===== QUICK FACTS ===== */}
              <section id="quick-facts" className="mt-16 scroll-mt-24" aria-labelledby="facts-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Facts
                </p>
                <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Mumbai Proposals at a Glance
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { icon: <Sun size={20} aria-hidden="true" />, label: "Best Season", value: "Nov-Feb (20-30°C)" },
                    { icon: <Clock size={20} aria-hidden="true" />, label: "Proposal Timing", value: "Sunset (5:30-7 PM)" },
                    { icon: <DollarSign size={20} aria-hidden="true" />, label: "Budget Range", value: "Free to ₹2,00,000" },
                    { icon: <MapPin size={20} aria-hidden="true" />, label: "Best Waterfront", value: "Marine Drive, Bandra Fort" },
                    { icon: <Building size={20} aria-hidden="true" />, label: "Best Luxury", value: "Taj Palace, St. Regis" },
                    { icon: <UtensilsCrossed size={20} aria-hidden="true" />, label: "Best Rooftop", value: "Aer, Dome, Asilo" },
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

              {/* ===== EDITOR'S TOP 5 PICKS ===== */}
              <section id="editors-picks" className="mt-20 scroll-mt-24" aria-labelledby="picks-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Editor's Choice
                </p>
                <h2 id="picks-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Top 5 Mumbai Proposal Spots
                </h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {editorPicks.map((pick) => {
                    const pickSlug = getSlug(pick.title);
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
                  Mumbai Proposal Spots at a Glance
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
                        { place: "Marine Drive", budget: "Free", privacy: "Medium", time: "Sunset", category: "Waterfront" },
                        { place: "Gateway of India", budget: "Free", privacy: "Low", time: "Morning", category: "Waterfront" },
                        { place: "Bandra Fort", budget: "Free", privacy: "Medium", time: "Sunset", category: "Waterfront" },
                        { place: "Aer Rooftop", budget: "High", privacy: "Medium", time: "Night", category: "Rooftop" },
                        { place: "Taj Mahal Palace", budget: "High", privacy: "High", time: "Sunset", category: "Luxury" },
                        { place: "Aksa Beach", budget: "Free", privacy: "High", time: "Sunset", category: "Beach" },
                        { place: "Hanging Gardens", budget: "Low", privacy: "Medium", time: "Sunset", category: "Nature" },
                        { place: "Elephanta Island", budget: "Medium", privacy: "Medium", time: "Morning", category: "Heritage" },
                        { place: "Private Yacht", budget: "High", privacy: "High", time: "Sunset", category: "Luxury" },
                        { place: "Dome Rooftop", budget: "High", privacy: "Medium", time: "Night", category: "Rooftop" },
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

              {/* ===== WHY MUMBAI ===== */}
              <section id="why-mumbai" className="mt-20 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Mumbai
                </p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Mumbai is Perfect for Proposals
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Mumbai offers a proposal landscape unlike any other Indian city — the Arabian Sea coastline, colonial-era heritage, Bollywood glamour, and world-class luxury all within one city. The 3.6 km Marine Drive crescent, the Gateway of India standing tall against the sea, and the Bandra-Worli Sea Link stretching across the water create backdrops that are instantly recognisable and deeply romantic. The city's energy — the constant hum of life, the sea breeze, the street food aromas — adds a vibrant, alive quality to any proposal. For more <Link href="/proposal-ideas/romantic-proposals" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">romantic proposal ideas</Link>, explore our dedicated guides.
                  </p>
                  <p>
                    What sets Mumbai apart is the sheer variety of proposal experiences within a 20 km radius. You can propose on a secluded beach at Aksa in the afternoon, watch sunset from Bandra Fort, and celebrate with a rooftop dinner at Aer — all in one day. The city's waterfront culture means you're never far from the sea, and the sunset views from Marine Drive, Bandra Fort, Worli Sea Face, and Carter Road are each unique and spectacular. The winter months (November to February) offer perfect weather — cool breezes, clear skies, and golden sunsets.
                  </p>
                  <p>
                    Budget flexibility is another advantage. You can propose for free at Marine Drive or Bandra Fort with just flowers and heartfelt words, or invest in a five-star experience at The Taj Mahal Palace or The St. Regis. For <Link href="/proposal-ideas/low-budget-proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">low budget proposal ideas</Link>, the city's public spaces offer stunning backdrops at zero cost. The proximity of beaches like Aksa, Versova, and Gorai means you can plan a beach proposal without leaving the city. And for luxury, Mumbai's five-star hotels offer proposal experiences that rival any global destination.
                  </p>
                  <p>
                    The city's proposal infrastructure is excellent — there are photographers who specialise in Marine Drive and Bandra Fort shoots, florists who can deliver to any location, and restaurants that regularly host proposals. For <strong>proposal ideas Mumbai</strong> planning, the city has everything you need within reach. Browse our <Link href="/gifts/proposal-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal gifts</Link> section for ring and gift ideas that complement your plan.
                  </p>
                </div>
              </section>

              {/* ===== BEST TIME ===== */}
              <section id="best-time" className="mt-20 scroll-mt-24" aria-labelledby="time-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Best Time to Propose
                </p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  When to Plan Your Mumbai Proposal
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Season:</strong> November through February is the sweet spot for outdoor proposals in Mumbai. Daytime temperatures hover between 22-30°C with low humidity, and evenings are pleasant with a cool sea breeze. October and March are transitional months — still good but warmer and more humid. April to May is hot and humid (30-38°C) — choose shaded spots like Hanging Gardens or plan for evening timings. June to September brings the monsoon — heavy rainfall can disrupt outdoor setups, but the city turns lush green and the beaches are less crowded. Always carry an umbrella and have a backup indoor plan during monsoon months.
                  </p>
                  <p>
                    <strong>Time of Day:</strong> Sunset is the golden hour for Mumbai proposals. The sunset over the Arabian Sea is spectacular from Marine Drive, Bandra Fort, Worli Sea Face, and Carter Road. Sunset timing varies — 5:30-6:00 PM in winter (November-February) and 6:15-7:15 PM in summer (March-October). Early morning (6:00-8:00 AM) is ideal for Gateway of India, Elephanta Island, and Sanjay Gandhi National Park proposals when the light is soft and crowds are minimal. For rooftop proposals, 6:30-7:30 PM gives you the transition from sunset to city lights.
                  </p>
                  <p>
                    <strong>Day of the Week:</strong> Propose on a Tuesday, Wednesday, or Thursday for the least crowded experience at public locations. Saturdays and Sundays at Marine Drive, Gateway of India, and Juhu Beach are packed with families and tourists, making privacy difficult. For restaurant proposals, Monday-Wednesday evenings are the quietest. For Bandra Fort specifically, avoid weekends entirely — the sunset spot gets crowded. For private yacht proposals, weekdays are easier to book and often cheaper.
                  </p>
                </div>
              </section>

              {/* ===== 25 BEST PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-20 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete Guide
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Mumbai Proposal Ideas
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
                            key={getSlug(loc.title)}
                            id={getSlug(loc.title)}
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
                  Luxury Proposals in Mumbai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Mumbai's luxury proposal scene is among the best in India. The <strong>Taj Mahal Palace</strong> offers the ultimate heritage luxury experience — book the Sea View Suite with a private balcony overlooking the Gateway of India. The hotel's butler service can arrange flower petals, a private dinner, and a hidden photographer. Budget ₹50,000-2,00,000 for the full experience.
                  </p>
                  <p>
                    <strong>Aer Rooftop</strong> at The Four Seasons offers a 34th-floor proposal with 360-degree Mumbai skyline views. The private dining pods provide intimacy, and the sunset views are spectacular. Budget ₹5,000-12,000 per person for dinner. <strong>The St. Regis Mumbai</strong> offers a glamorous alternative with its 40th-floor suites and the Asilo rooftop bar. The butler service can coordinate every detail of your proposal.
                  </p>
                  <p>
                    For something truly unique, book a <strong>private yacht</strong> from the Gateway of India. A 2-hour sunset cruise with dinner and champagne costs ₹15,000-40,000. The views of the Mumbai skyline from the water are unforgettable. For more luxury inspiration, browse our <Link href="/gifts/luxury-romantic-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">luxury romantic gifts</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== BUDGET PROPOSALS ===== */}
              <section id="budget-proposals" className="mt-20 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Budget Proposals in Mumbai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Mumbai has more free and low-cost romantic spots than most people realise. <strong>Marine Drive</strong> is completely free — just bring flowers and pick a quiet spot between Girgaon Chowpatty and Nariman Point. <strong>Bandra Fort</strong> is free and offers stunning Sea Link views at sunset. <strong>Carter Road</strong> promenade is free and has beautiful sunset views with art installations.
                  </p>
                  <p>
                    <strong>Hanging Gardens</strong> on Malabar Hill costs only ₹10 entry and offers panoramic sea views. <strong>Aksa Beach</strong> is free and far less crowded than Juhu. Your biggest expense will be the ring. Budget ₹500-2,000 for a simple setup with fairy lights, flowers, and a cake at a public spot. For more ideas, check our <Link href="/proposal-ideas/low-budget-proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">low budget proposal ideas</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== BEACH PROPOSALS ===== */}
              <section id="beach-proposals" className="mt-20 scroll-mt-24" aria-labelledby="beach-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Beach
                </p>
                <h2 id="beach-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Beach Proposals in Mumbai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Aksa Beach</strong> in Malad is Mumbai's best beach for proposals — clean, quiet, and relatively untouched. The golden sand and palm trees create a natural paradise setting. Visit on a weekday for near-complete privacy. <strong>Madh Island</strong> offers the most secluded beach experience — accessible only by ferry from Versova, the beaches here feel like a private island.
                  </p>
                  <p>
                    <strong>Gorai Beach</strong> near the Global Vipassana Pagoda offers a unique setting with the golden pagoda dome visible from the shore. <strong>Versova Beach's</strong> northern end is quieter than the main beach and offers beautiful sunset views. <strong>Juhu Beach</strong> is the most famous but also the most crowded — go on a weekday evening for a manageable experience. For more beach proposal inspiration, see our <Link href="/proposal-ideas/romantic-proposals" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">romantic proposal ideas</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== ROOFTOP PROPOSALS ===== */}
              <section id="rooftop-proposals" className="mt-20 scroll-mt-24" aria-labelledby="rooftop-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Rooftop
                </p>
                <h2 id="rooftop-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Rooftop Proposals in Mumbai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Aer Rooftop</strong> at The Four Seasons in Worli is Mumbai's most spectacular rooftop proposal venue. The 34th-floor open-air bar offers 360-degree views of the Mumbai skyline, the Arabian Sea, and the Bandra-Worli Sea Link. The private dining pods provide intimacy, and the sunset views are breathtaking. Budget ₹5,000-12,000 per person.
                  </p>
                  <p>
                    <strong>Dome</strong> at The InterContinental Marine Drive offers the iconic Queen's Necklace view — Marine Drive's streetlights curving below you like a string of pearls. <strong>Asilo</strong> at The St. Regis offers a glamorous 40th-floor setting with a pool and cabanas. <strong>Olive Bar & Kitchen</strong> in Bandra offers a charming garden rooftop that's more intimate and affordable. For a mid-range option, book a table at Dome on a weekday for a quieter experience. Budget ₹3,000-15,000 per person depending on the venue.
                  </p>
                </div>
              </section>

              {/* ===== HOTEL PROPOSALS ===== */}
              <section id="hotel-proposals" className="mt-20 scroll-mt-24" aria-labelledby="hotel-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Hotels
                </p>
                <h2 id="hotel-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Hotel Proposals in Mumbai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>The Taj Mahal Palace</strong> is the gold standard for hotel proposals in Mumbai. The Sea View Suite with a private balcony overlooking the Gateway of India is unmatched. The hotel's history, architecture, and service create a setting of timeless romance. Budget ₹50,000-2,00,000 for a suite with proposal arrangements.
                  </p>
                  <p>
                    <strong>The St. Regis Mumbai</strong> offers a modern luxury alternative with its 40th-floor suites and panoramic city views. The butler service can coordinate every detail. <strong>The Four Seasons</strong> in Worli offers excellent service and the Aer rooftop for the proposal itself. <strong>The InterContinental Marine Drive</strong> offers the best location for a Marine Drive proposal — you can walk to the promenade and return to the hotel for celebration. <strong>JW Marriott Juhu</strong> is ideal for a beach-adjacent proposal. For more ideas, browse our <Link href="/date-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">date ideas</Link> guide for romantic hotel experiences.
                  </p>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY TIPS ===== */}
              <section id="photography-tips" className="mt-24 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Proposal Photography Tips for Mumbai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    The key to great Mumbai proposal photos is <strong>natural light and iconic backdrops</strong>. Golden hour (the hour after sunrise and before sunset) gives you warm, soft light that flatters everyone. Marine Drive at sunset offers warm golden light reflecting off the Arabian Sea — position yourselves with the sun behind you for a silhouette effect with the Queen's Necklace in the background.
                  </p>
                  <p>
                    <strong>Bandra Fort</strong> with the Sea Link in the background creates a dramatic, modern Mumbai aesthetic. For <strong>Gateway of India</strong> proposals, early morning light (6:00-8:00 AM) gives you soft, flattering light without harsh shadows. The Taj Mahal Palace hotel in the background adds a heritage element. For <strong>rooftop proposals</strong> at Aer or Dome, the city lights twinkling below create a magical backdrop — use portrait mode with night settings for the best results.
                  </p>
                  <p>
                    <strong>Hire a photographer who knows Mumbai.</strong> Local photographers know the best angles, the least crowded times, and the hidden spots that tourists miss. Budget ₹5,000-15,000 for a professional proposal photographer — this is worth every rupee because you can't redo the moment. Photography students from J.J. School of Arts or Sophia Polytechnic charge ₹1,500-3,000 and are surprisingly skilled. If you're going the DIY route, use a smartphone tripod with Bluetooth remote or a hidden camera setup. Planning to say the perfect words? Browse our <Link href="/quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal quotes</Link> and <Link href="/messages" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal messages</Link> for inspiration.
                  </p>
                </div>
              </section>

              {/* ===== MISTAKES ===== */}
              <section id="mistakes" className="mt-24 scroll-mt-24" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Mistakes to Avoid
                </p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Common Mumbai Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Marine Drive on a weekend evening", fix: "Marine Drive is packed on weekends. Go on a Tuesday-Thursday evening for a manageable crowd and better privacy." },
                    { mistake: "Not accounting for Mumbai traffic", fix: "Mumbai traffic is among the worst in India. Add 45-60 minutes buffer to your travel time, especially during peak hours (8-11 AM, 5-9 PM)." },
                    { mistake: "Choosing a restaurant without advance notice", fix: "Always call 3-4 days ahead. The staff can arrange seating, dessert surprises, and even hide a photographer." },
                    { mistake: "Forgetting about monsoon season", fix: "June-September brings heavy rainfall. Have a solid indoor backup plan and check the forecast for the entire week." },
                    { mistake: "Skipping the ring size check", fix: "Mumbai jewelers can resize rings, but it's better to get it right. Borrow a ring they wear or ask friends." },
                    { mistake: "Ignoring the humidity factor", fix: "Mumbai is humid year-round. If you're proposing outdoors, carry tissues and avoid heavy clothing. Choose breathable fabrics." },
                    { mistake: "Proposing during public holidays", fix: "Avoid proposing on Sundays, public holidays, or during Ganesh Chaturthi and Diwali when Mumbai spots are packed." },
                    { mistake: "Not having post-proposal plans", fix: "Plan where you'll go after — a celebratory dinner, a walk, or a call to family. The moment shouldn't end awkwardly." },
                    { mistake: "Underestimating the distance between spots", fix: "Mumbai is spread out. Bandra to Colaba can take 45-60 minutes in traffic. Plan your route carefully." },
                    { mistake: "Forgetting to charge devices", fix: "Carry a power bank. Proposal videos drain batteries fast, especially if you're recording in 4K at sunset." },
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
                        "Carry water and an umbrella for outdoor spots",
                        "Have a backup indoor location for monsoon months",
                        "Hire a local photographer who knows Mumbai spots",
                        "Call restaurants in advance to arrange proposal support",
                        "Check traffic conditions — Mumbai traffic is unpredictable",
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
                        "Propose at Marine Drive or Gateway of India on a Sunday",
                        "Visit new locations for the first time on proposal day",
                        "Ignore the weather forecast during monsoon months",
                        "Plan outdoor proposals in April-May without evening timing",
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
                  Mumbai Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Use this checklist to plan your Mumbai proposal step by step. Tick off each item as you go.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { phase: "4-6 Weeks Before", items: ["Choose your location and backup location", "Check the ring size discreetly", "Book the ring or have it ready", "Book restaurant or hotel if applicable", "Research photographers in Mumbai"] },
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
                  Everything About <strong>Mumbai Proposal Ideas</strong>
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
                    Planning a proposal involves more than just choosing a location. Find the perfect words, gifts, and ideas to complement your Mumbai proposal plan.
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
                      Our editorial team researches each Mumbai proposal location using official tourism information, local travel resources, and verified user experiences to provide accurate, helpful recommendations.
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
                  <span>Sources: Maharashtra Tourism Board, local travel resources, community insights</span>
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
              <span className="block italic text-[#B76E79]">Mumbai Proposal?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From Marine Drive sunsets to private yacht proposals — choose your perfect spot, plan the details, and create a Mumbai proposal they'll remember forever.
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