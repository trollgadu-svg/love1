import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle,
  Star,
  Shield,
  User,
  MapPin,
  Camera,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "goa-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004413/resized_pexels-j-singh-166004985-10898929_n1glrk.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 12;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "35 Best Goa Proposal Ideas (2026) | Romantic Beaches & Luxury Spots",
  description:
    "Discover 35 romantic Goa proposal ideas — from Anjuna Beach sunsets and Chapora Fort views to luxury resorts and hidden coves. Complete planning guide with budgets and tips.",
  keywords: [
    "Goa proposal ideas",
    "romantic proposal ideas in Goa",
    "best places to propose in Goa",
    "Goa beach proposal",
    "Goa sunset proposal",
    "Goa luxury proposal",
    "where to propose in Goa",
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
    title: "35 Best Goa Proposal Ideas (2026) | Romantic Beaches & Luxury Spots",
    description:
      "Discover 35 romantic Goa proposal ideas — from Anjuna Beach sunsets and Chapora Fort views to luxury resorts and hidden coves. Complete planning guide with budgets and tips.",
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
        alt: "Goa proposal ideas — romantic beach sunset proposal in Goa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "35 Best Goa Proposal Ideas (2026) | Romantic Beaches & Luxury Spots",
    description:
      "Discover 35 romantic Goa proposal ideas — from Anjuna Beach sunsets and Chapora Fort views to luxury resorts and hidden coves.",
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

// ── FAQ Data (condensed) ────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "What is the most romantic place to propose in Goa?",
    answer:
      "Anjuna Beach at sunset is widely considered the most romantic spot, with golden sand, dramatic red cliffs, and the sun dipping into the Arabian Sea. For luxury, the private beach at W Goa or the infinity pool at Taj Fort Aguada offer stunning settings. Palolem Beach in South Goa provides a crescent-shaped bay with calm waters that feel intimate and secluded.",
  },
  {
    question: "Which Goa beach offers the most privacy for a proposal?",
    answer:
      "Butterfly Beach in South Goa, accessible only by boat from Palolem, is the most secluded option. Kakolem Beach (Tiger Beach) is another hidden gem via a steep forest staircase. Galgibaga Beach, a turtle nesting site, is protected and uncrowded. For a completely private experience, book a private beach dinner at a luxury resort like The Leela or W Goa.",
  },
  {
    question: "What is the best time of year to propose in Goa?",
    answer:
      "November to February is peak season with pleasant temperatures (22-32°C) and clear skies. December offers the most festive atmosphere. October and March are shoulder months with fewer crowds. April to May is hot but offers great hotel deals. Monsoon (June-September) transforms Goa into a lush green paradise — perfect for a cozy resort proposal.",
  },
  {
    question: "Can I propose on a budget in Goa?",
    answer:
      "Absolutely. A beach proposal at a public beach like Anjuna, Palolem, or Ashwem costs nothing — just the ring and maybe a picnic. Budget ₹500-2,000 for a simple setup with flowers and a cake at a beach shack. Many shacks will arrange a special table for free if you're dining there. Budget guesthouses start at ₹1,500-3,000 per night.",
  },
  {
    question: "Which Goa resort offers the best proposal experience?",
    answer:
      "W Goa in Vagator offers the ultimate luxury experience with its infinity pool overlooking the Arabian Sea and world-class dining. Taj Fort Aguada Resort & Spa offers a historic fort setting with breathtaking ocean views. The Leela Goa provides a sprawling 75-acre property with a private beach. Always contact the resort's concierge in advance to arrange proposal-specific services.",
  },
  {
    question: "What are the best sunset proposal spots in Goa?",
    answer:
      "Chapora Fort offers the most iconic sunset view in North Goa. Anjuna Beach's red cliffs provide a dramatic foreground. Palolem Beach's southern end offers stunning sunset views over the bay. For a unique perspective, book a sunset cruise on the Mandovi River or a private catamaran from the Dona Paula jetty.",
  },
  {
    question: "Is North Goa or South Goa better for a proposal?",
    answer:
      "North Goa is better for a vibrant atmosphere with iconic spots like Anjuna Beach and Chapora Fort. South Goa is better for privacy, luxury, and tranquillity — Palolem, Agonda, and Butterfly Beach offer a more relaxed setting. For the proposal itself, South Goa generally offers more privacy. For post-proposal celebrations, North Goa has more nightlife and dining options.",
  },
  {
    question: "What budget do I need for a Goa proposal?",
    answer:
      "A basic beach proposal costs under ₹2,000. A mid-range proposal at a beach shack with a special dinner costs ₹3,000-8,000. A luxury resort proposal with a private beach dinner costs ₹15,000-50,000. A sunset cruise costs ₹5,000-25,000. A full destination proposal with 3-4 days at a luxury resort could cost ₹50,000-2,00,000. The ring is additional in all cases.",
  },
];

// ── 35 Goa Proposal Locations (condensed descriptions) ─────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── BEACHES ──
  {
    title: "Anjuna Beach Sunset Proposal",
    location: "Anjuna Beach, North Goa",
    category: "Beach",
    bestTime: "5:00-6:30 PM (Oct-Mar) / 4:00-6:00 PM (Apr-Sep)",
    budget: "Free to visit; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular with tourists",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Anjuna Beach is Goa's most iconic beach, famous for its red cliffs, golden sand, and legendary sunset views. The best proposal spot is on the rocks at the southern end, where you get a panoramic view of the coastline. The sunset paints the sky in shades of orange, pink, and purple, reflecting off the Arabian Sea.",
    planningTips: [
      "The rocky outcrop at the southern end is quieter and more photogenic",
      "Visit on a weekday for fewer crowds",
      "Sunset is around 5:45-6:15 PM — arrive 30 minutes early",
    ],
    photoOps: "Red cliffs at sunset, golden sand with waves, dramatic sky colours",
    difficulty: "Easy",
    nearbyCelebration: "Curlies or Shiva Valley beach shack for post-proposal drinks",
    editorsPick: true,
  },
  {
    title: "Palolem Beach Crescent Bay",
    location: "Palolem Beach, South Goa",
    category: "Beach",
    bestTime: "5:00-6:30 PM",
    budget: "Free to visit; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular but spacious",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Palolem Beach is a stunning crescent-shaped bay lined with palm trees and colourful beach shacks. The calm, clear waters and gentle curve of the beach create a naturally romantic setting. The southern end is quieter and offers beautiful views of the headland. Kayaking in the bay adds adventure to the proposal day.",
    planningTips: [
      "The southern end near the headland offers quieter sunset views",
      "Book a kayak and propose on the water for a unique twist",
      "Combine with a boat trip to Butterfly Beach for a full day of adventure",
    ],
    photoOps: "Crescent bay panorama, palm tree silhouettes, calm water reflections",
    difficulty: "Easy",
    nearbyCelebration: "Cozy Bean or Magic Italy beach shack for dinner",
    editorsPick: true,
  },
  {
    title: "Ashwem Beach Quiet Romance",
    location: "Ashwem Beach, North Goa",
    category: "Beach",
    bestTime: "5:00-6:30 PM",
    budget: "Free to visit; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "High — quieter than Anjuna and Baga",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Ashwem Beach is North Goa's best-kept secret — a wide, clean stretch of sand with a fraction of the crowds of nearby beaches. The sunset is spectacular, with the sun setting directly over the water. The lack of loud shacks and water sports means a peaceful, uninterrupted experience perfect for a romantic proposal.",
    planningTips: [
      "The central stretch is widest and least crowded",
      "Visit on a weekday for near-complete privacy",
      "Carry a picnic setup — the casuarina grove offers natural shade",
    ],
    photoOps: "Wide sandy beach, casuarina tree silhouettes, sunset over water",
    difficulty: "Easy",
    nearbyCelebration: "Sublime or La Plage in Morjim for dinner",
  },
  {
    title: "Butterfly Beach Secluded Cove",
    location: "Butterfly Beach, Canacona, South Goa",
    category: "Beach",
    bestTime: "4:00-6:00 PM",
    budget: "₹500-1,500 for boat transfer",
    budgetLabel: "Low",
    privacy: "Very High — secluded cove",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Butterfly Beach is a hidden paradise accessible only by boat from Palolem or Agonda. This small, pristine cove surrounded by forest-covered cliffs offers crystal-clear water and golden sand. The sense of discovery and exclusivity makes this one of the most romantic spots in Goa — you'll likely have the entire beach to yourselves.",
    planningTips: [
      "Hire a boat from Palolem Beach (₹500-1,500 round trip)",
      "Visit in the late afternoon for the best light and fewer boats",
      "Carry water and snacks — there are no facilities on the beach",
    ],
    photoOps: "Secluded cove with crystal water, forest cliffs, pristine untouched beach",
    difficulty: "Moderate (boat access only)",
    nearbyCelebration: "Return to Palolem for dinner at a beach shack",
  },
  {
    title: "Agonda Beach Serene Escape",
    location: "Agonda Beach, South Goa",
    category: "Beach",
    bestTime: "5:00-6:30 PM",
    budget: "Free to visit; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "High — peaceful and uncrowded",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Agonda Beach is a long, pristine stretch of sand that remains wonderfully uncrowded. As a designated turtle nesting site, development is limited and natural beauty is preserved. The gentle waves, palm-fringed shoreline, and quiet atmosphere create a serene setting for a proposal.",
    planningTips: [
      "The southern end near Agonda Resort is quieter and more scenic",
      "Visit on a weekday for near-complete privacy",
      "Combine with a stay at a beachfront cottage for a romantic weekend",
    ],
    photoOps: "Long pristine beach, palm tree silhouettes, gentle waves",
    difficulty: "Easy",
    nearbyCelebration: "Agonda Silver Sand or Sunset Beach Shack for dinner",
  },
  {
    title: "Galgibaga Beach Turtle Sanctuary",
    location: "Galgibaga Beach, Canacona, South Goa",
    category: "Beach",
    bestTime: "4:00-6:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — protected beach",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Galgibaga Beach is one of Goa's most pristine beaches, serving as a nesting site for Olive Ridley turtles. The beach is virtually untouched by development — no shacks, no water sports, very few visitors. Proposing here feels intimate and meaningful, surrounded by nature at its purest.",
    planningTips: [
      "Visit during non-nesting season (March-October) for unrestricted access",
      "Carry everything you need — there are no facilities nearby",
      "Respect the conservation area and avoid disturbing marked nesting sites",
    ],
    photoOps: "Pristine untouched beach, clear turquoise water, forest backdrop",
    difficulty: "Easy",
    nearbyCelebration: "Drive to Palolem or Agonda for dinner",
  },
  {
    title: "Kakolem Beach Hidden Tiger Beach",
    location: "Kakolem Beach (Tiger Beach), Canacona, South Goa",
    category: "Beach",
    bestTime: "4:00-6:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — hidden and difficult to access",
    crowd: "Weekdays: Almost empty | Weekends: Very Low",
    whyItWorks: "Kakolem Beach is one of Goa's most secluded beaches, requiring a steep staircase descent through the forest. The effort makes the reward even sweeter — a pristine, near-empty beach with golden sand and clear water surrounded by forest-covered cliffs.",
    planningTips: [
      "The staircase descent takes 10-15 minutes — wear sturdy footwear",
      "Carry water and snacks — there are no facilities",
      "The climb back up is steep — factor in rest time",
    ],
    photoOps: "Secluded beach framed by forest cliffs, golden sand, hidden cove atmosphere",
    difficulty: "Moderate (steep access)",
    nearbyCelebration: "Drive to Palolem or Agonda for a celebratory dinner",
  },

  // ── FORTS ──
  {
    title: "Chapora Fort Panoramic Proposal",
    location: "Chapora Fort, Vagator, North Goa",
    category: "Fort",
    bestTime: "5:00-6:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular at sunset",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Chapora Fort offers the most iconic panoramic view in North Goa. From the top, you can see the entire Vagator coastline, the Chapora River, and the Arabian Sea. The sunset from here is legendary — the sky turns shades of orange and pink, and proposing with the entire Goan coastline as your backdrop is unforgettable.",
    planningTips: [
      "Visit on a weekday for fewer crowds",
      "The highest point of the fort walls offers the best panoramic views",
      "Arrive 45 minutes before sunset to find the perfect spot",
    ],
    photoOps: "Panoramic coastline view, Vagator beach below, sunset sky, fort ruins",
    difficulty: "Moderate (climb to top)",
    nearbyCelebration: "Thalassa or W Goa for a celebratory dinner",
    editorsPick: true,
  },
  {
    title: "Aguada Fort Lighthouse Proposal",
    location: "Aguada Fort, Sinquerim, North Goa",
    category: "Fort",
    bestTime: "4:00-6:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Aguada Fort is one of Goa's best-preserved Portuguese forts, with an iconic lighthouse offering sweeping views of the Arabian Sea. The late afternoon light casts a golden glow on the fort's yellow walls, creating beautiful photo opportunities. The fort's proximity to Taj Fort Aguada resort means you can combine the proposal with a luxury celebration.",
    planningTips: [
      "The lighthouse area is the highest point with the best views",
      "Visit in the late afternoon for the best light",
      "Combine with a stay or dinner at Taj Fort Aguada for a complete experience",
    ],
    photoOps: "Historic lighthouse, fort ramparts with cannons, panoramic sea view",
    difficulty: "Easy",
    nearbyCelebration: "Taj Fort Aguada or Sinquerim Beach shacks",
  },
  {
    title: "Cabo de Rama Fort Cliffside Romance",
    location: "Cabo de Rama Fort, Canacona, South Goa",
    category: "Fort",
    bestTime: "4:00-6:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — far fewer tourists than Chapora",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Cabo de Rama Fort is the largest fort in Goa, perched on a dramatic cliff overlooking the Arabian Sea. Unlike Chapora, this fort sees very few visitors, giving you a sense of discovery and privacy. The cliff-edge views are breathtaking, and the sunset from here is spectacular with the sun sinking into the sea.",
    planningTips: [
      "The cliff-edge near the church offers the most dramatic view",
      "Visit in the late afternoon for the best light and cooler temperatures",
      "Carry water and snacks — there are no facilities nearby",
    ],
    photoOps: "Cliff-edge fort walls, panoramic sea views, historic church, sunset over the Arabian Sea",
    difficulty: "Easy",
    nearbyCelebration: "Drive to Palolem or Agonda for dinner",
  },
  {
    title: "Reis Magos Fort Riverside Proposal",
    location: "Reis Magos Fort, Reis Magos, North Goa",
    category: "Fort",
    bestTime: "4:00-6:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — less visited than Aguada",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Reis Magos Fort is a beautifully restored fort overlooking the Mandovi River, offering a riverside setting with views of Panjim city. The white-washed walls, chapel, and river views create a serene atmosphere. The fort is less crowded than Aguada and Chapora, giving you more privacy for the proposal.",
    planningTips: [
      "The upper terrace with views of the Mandovi River is the best spot",
      "Visit in the late afternoon for the best light",
      "Combine with a walk through the nearby Reis Magos village",
    ],
    photoOps: "White-washed fort walls, Mandovi River views, Panjim skyline",
    difficulty: "Easy",
    nearbyCelebration: "Panjim city restaurants — Mum's Kitchen or Viva Panjim",
  },

  // ── LUXURY RESORTS ──
  {
    title: "W Goa Infinity Pool Proposal",
    location: "W Goa, Vagator, North Goa",
    category: "Luxury Resort",
    bestTime: "5:30-7:00 PM",
    budget: "₹15,000-50,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (resort setting)",
    crowd: "Low on weekdays",
    whyItWorks: "W Goa is the ultimate luxury proposal destination in North Goa. The stunning infinity pool overlooking the Arabian Sea is one of the most photographed spots in Goa. The 'Say I Do' package includes a private beach dinner, flower decorations, a photographer, and a celebratory cake — creating a moment that feels straight out of a dream.",
    planningTips: [
      "Book the 'Say I Do' package at least 2 weeks in advance",
      "The infinity pool area at sunset is the most photogenic spot",
      "Consider staying overnight for a complete luxury experience",
    ],
    photoOps: "Infinity pool with sea views, contemporary luxury design, private beach dinner setup",
    difficulty: "Easy",
    nearbyCelebration: "Already at W Goa — AWAY Spa or the WET pool bar",
    editorsPick: true,
  },
  {
    title: "Taj Fort Aguada Heritage Luxury",
    location: "Taj Fort Aguada Resort & Spa, Sinquerim, North Goa",
    category: "Luxury Resort",
    bestTime: "5:30-7:00 PM",
    budget: "₹15,000-40,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (resort setting)",
    crowd: "Low on weekdays",
    whyItWorks: "Taj Fort Aguada Resort & Spa is set within a 17th-century Portuguese fort, offering breathtaking views of the Arabian Sea. The fort walls, lighthouse, and private beach create a setting that's both historic and luxurious. The 'Romantic Rendezvous' package includes a private dinner on the fort ramparts.",
    planningTips: [
      "Book the 'Romantic Rendezvous' package at least 2 weeks in advance",
      "The waterfront deck at sunset is the best spot",
      "Explore the fort and lighthouse before the proposal",
    ],
    photoOps: "Historic fort walls with sea, lighthouse views, waterfront dining",
    difficulty: "Easy",
    nearbyCelebration: "Already at Taj — Jiva Spa or the private beach",
  },
  {
    title: "The Leela Goa Lagoon Romance",
    location: "The Leela Goa, Mobor, South Goa",
    category: "Luxury Resort",
    bestTime: "5:00-7:00 PM",
    budget: "₹12,000-35,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (resort setting)",
    crowd: "Low on weekdays",
    whyItWorks: "The Leela Goa is a sprawling 75-acre luxury resort on a private beach in South Goa. The stunning lagoon-style pools, lush tropical gardens, and private beach create a paradise-like setting. The 'Beach Romance' package includes a private beach dinner, flower decorations, and a dedicated butler.",
    planningTips: [
      "Book the 'Beach Romance' package at least 2 weeks in advance",
      "The private beach at sunset is the best spot",
      "The lagoon pool area is also stunning for a daytime proposal",
    ],
    photoOps: "Lagoon-style pools, private beach, tropical gardens, Goan-Portuguese architecture",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Leela — The Riverside or Jamavar restaurant",
  },
  {
    title: "Alila Diwa Goa Serene Luxury",
    location: "Alila Diwa Goa, Majorda, South Goa",
    category: "Luxury Resort",
    bestTime: "5:00-7:00 PM",
    budget: "₹10,000-30,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (resort setting)",
    crowd: "Low on weekdays",
    whyItWorks: "Alila Diwa Goa offers a contemporary, design-forward luxury experience. The infinity pool overlooking paddy fields is unique in Goa. The resort's serene, sophisticated atmosphere is perfect for couples who appreciate design and tranquillity. Vivo restaurant offers farm-to-table dining with ingredients from the resort's own garden.",
    planningTips: [
      "Book a private dinner at Vivo restaurant with paddy field views",
      "The infinity pool at sunset is the most photogenic spot",
      "Consider the Alila Spa for pre-proposal relaxation",
    ],
    photoOps: "Infinity pool with paddy field views, modern architecture, sunset over the fields",
    difficulty: "Easy",
    nearbyCelebration: "Already at Alila — Vivo restaurant or Alila Spa",
  },
  {
    title: "Ahilya by the Sea Boutique Romance",
    location: "Ahilya by the Sea, Nerul, North Goa",
    category: "Luxury Boutique",
    bestTime: "5:00-7:00 PM",
    budget: "₹8,000-25,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (only 5 rooms)",
    crowd: "Almost empty — exclusive boutique hotel",
    whyItWorks: "Ahilya by the Sea is an intimate boutique hotel with just five rooms, offering the ultimate private proposal experience. The beautifully restored Goan villa features stunning architecture, lush gardens, and a private beach. The personalised service means every detail can be tailored to your preferences.",
    planningTips: [
      "Book well in advance — the hotel has only 5 rooms",
      "The private beach at sunset is the best spot",
      "The staff can arrange a private dinner on the beach",
    ],
    photoOps: "Goan-Portuguese villa architecture, private beach, tropical garden",
    difficulty: "Easy",
    nearbyCelebration: "Already at Ahilya — private dinner on the beach",
  },

  // ── SUNSET CRUISE ──
  {
    title: "Mandovi River Sunset Cruise",
    location: "Mandovi River, Panjim, North Goa",
    category: "Cruise",
    bestTime: "4:30-6:30 PM",
    budget: "₹5,000-25,000 for private charter",
    budgetLabel: "Medium-High",
    privacy: "High (private charter)",
    crowd: "Private — just the two of you",
    whyItWorks: "A sunset cruise on the Mandovi River offers a unique proposal experience. The gentle rocking of the boat, cool sea breeze, and golden sunset reflecting on the water create an incredibly romantic atmosphere. A private charter means no crowds — just the two of you and the open water.",
    planningTips: [
      "Book a private charter for maximum romance and privacy",
      "The best time is 4:30-6:30 PM to catch the full sunset",
      "Ask the operator to arrange flowers, cake, and a photographer",
    ],
    photoOps: "Sunset over the Mandovi River, Panjim skyline, private boat with decorations",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a Panjim restaurant — Mum's Kitchen or Viva Panjim",
    editorsPick: true,
  },
  {
    title: "Private Catamaran Ocean Proposal",
    location: "Dona Paula Jetty or Marriott Hotel, Panjim",
    category: "Cruise",
    bestTime: "4:00-6:30 PM",
    budget: "₹10,000-35,000 for private catamaran",
    budgetLabel: "High",
    privacy: "Very High — private vessel",
    crowd: "Private — just the two of you",
    whyItWorks: "A private catamaran charter takes the cruise experience further out into the Arabian Sea, away from river traffic. The feeling of being alone on the open ocean with your partner, watching the sunset from the deck, is pure magic. The 360-degree horizon views are spectacular.",
    planningTips: [
      "Book a private catamaran charter at least a week in advance",
      "The best time is 4:00-6:30 PM for the full sunset experience",
      "Ask about catering options — many charters offer dinner packages",
    ],
    photoOps: "Open ocean sunset, private catamaran deck, 360-degree horizon views",
    difficulty: "Easy",
    nearbyCelebration: "Already on the catamaran — celebrate with dinner on board",
  },

  // ── WATERFALL ──
  {
    title: "Dudhsagar Waterfall Adventure Proposal",
    location: "Dudhsagar Waterfall, Bhagwan Mahavir Wildlife Sanctuary",
    category: "Adventure",
    bestTime: "8:00 AM - 12:00 PM (Oct-May)",
    budget: "₹2,000-5,000 for jeep safari and guide",
    budgetLabel: "Medium",
    privacy: "Moderate — popular attraction",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Dudhsagar Waterfall is one of India's tallest waterfalls, cascading 310 metres down a sheer cliff face. The journey — a jeep safari through the wildlife sanctuary followed by a short trek — builds anticipation. Proposing at the base with the thunderous cascade as your backdrop is dramatic and unforgettable.",
    planningTips: [
      "Visit between October and May — the waterfall is most powerful post-monsoon",
      "Book a jeep safari from the sanctuary entrance (₹2,000-3,000)",
      "Carry swimwear for a post-proposal dip in the natural pool",
    ],
    photoOps: "310-metre waterfall cascade, natural pool at the base, jeep safari through forest",
    difficulty: "Moderate (jeep + short trek)",
    nearbyCelebration: "Pack a picnic or drive to a nearby resort for lunch",
  },

  // ── ADVENTURE ──
  {
    title: "Scuba Diving Underwater Proposal",
    location: "Grande Island or Bat Island, off Vasco da Gama",
    category: "Adventure",
    bestTime: "8:00 AM - 2:00 PM (Oct-May)",
    budget: "₹3,000-6,000 per person for diving",
    budgetLabel: "Medium-High",
    privacy: "Very High — underwater",
    crowd: "Low on weekdays",
    whyItWorks: "An underwater proposal during a scuba dive is the ultimate adventure proposal. Goa's dive sites offer clear waters, vibrant coral reefs, and abundant marine life. Proposing with a waterproof sign surrounded by colourful fish is unique, dramatic, and unforgettable.",
    planningTips: [
      "Book with a reputable dive operator (Goa Diving, Aqua Adventures)",
      "Ensure your partner is comfortable with scuba diving",
      "Coordinate with the dive instructor for the perfect moment",
    ],
    photoOps: "Underwater coral reef, marine life, waterproof sign proposal",
    difficulty: "Challenging (requires diving certification or discovery dive)",
    nearbyCelebration: "Lunch at a beach shack in Bogmalo or Vasco",
  },
  {
    title: "Hot Air Balloon Proposal",
    location: "Various locations in North Goa",
    category: "Adventure",
    bestTime: "6:00-8:00 AM",
    budget: "₹15,000-25,000 per person",
    budgetLabel: "High",
    privacy: "Very High — in the sky",
    crowd: "Private — just the balloon basket",
    whyItWorks: "A hot air balloon proposal is the ultimate grand gesture. Floating above Goa's landscape as the sun rises is magical. The balloon basket offers complete privacy, giving you a private moment in the sky. Proposing at 1,000 feet above Goa is a moment of pure romance and adventure.",
    planningTips: [
      "Book at least 2-4 weeks in advance — balloon rides are limited",
      "The best time is sunrise (6:00-8:00 AM) for calm winds and beautiful light",
      "Check weather conditions — balloon rides require calm winds",
    ],
    photoOps: "Sunrise from 1,000 feet, Goa landscape from above, balloon basket with champagne",
    difficulty: "Easy (just show up)",
    nearbyCelebration: "Champagne breakfast after landing — often included in the package",
  },
  {
    title: "Water Sports Adventure Proposal",
    location: "Baga or Calangute Beach, North Goa",
    category: "Adventure",
    bestTime: "10:00 AM - 3:00 PM",
    budget: "₹2,000-5,000 for water sports package",
    budgetLabel: "Medium",
    privacy: "Low — public beach",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "For adventurous couples, a water sports proposal is fun and unexpected. The adrenaline from parasailing or jet-skiing creates a natural high that makes the proposal moment even more emotional. Proposing after a parasailing ride adds a layer of excitement your partner won't forget.",
    planningTips: [
      "Visit on a weekday for shorter queues and fewer crowds",
      "Propose after a parasailing or jet-ski ride for maximum impact",
      "Keep the ring in a waterproof container",
    ],
    photoOps: "Parasailing with ocean backdrop, jet-ski fun shots, candid adrenaline moments",
    difficulty: "Easy",
    nearbyCelebration: "Beach shack at Baga or Calangute for lunch",
  },

  // ── CANDLELIGHT DINING ──
  {
    title: "Thalassa Cliffside Candlelight Dinner",
    location: "Thalassa, Vagator, North Goa",
    category: "Dining",
    bestTime: "6:00-8:00 PM",
    budget: "₹3,000-8,000 per person",
    budgetLabel: "Medium-High",
    privacy: "Moderate — popular restaurant",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Thalassa is Goa's most iconic sunset restaurant, perched on a cliff overlooking the Vagator coastline. The Greek-inspired white architecture and panoramic sea views create a Mediterranean romance. Proposing here as the sun sets over the Arabian Sea, with a glass of wine and the sea breeze, is a classic Goa moment.",
    planningTips: [
      "Book a table at least a week in advance — especially for sunset slots",
      "Request a table on the edge of the cliff for the best views",
      "Inform the restaurant about your proposal — they can arrange a special dessert",
    ],
    photoOps: "Cliffside sunset views, Greek-inspired white architecture, candlelit dinner setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Thalassa — stay for dinner and drinks",
    editorsPick: true,
  },
  {
    title: "Sublime Garden Restaurant Proposal",
    location: "Sublime, Morjim, North Goa",
    category: "Dining",
    bestTime: "7:00-9:00 PM",
    budget: "₹2,500-6,000 per person",
    budgetLabel: "Medium",
    privacy: "High — intimate garden setting",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Sublime is a hidden gem in Morjim, offering a romantic garden dining experience that feels like a secret oasis. The restaurant is set in a lush tropical garden with fairy lights and candlelit tables. The fusion of Portuguese and Goan cuisine, combined with the serene garden setting, creates an intimate ambiance.",
    planningTips: [
      "Book a table in the garden area — the most romantic setting",
      "Inform the restaurant about your proposal in advance",
      "The tasting menu is excellent for a special occasion",
    ],
    photoOps: "Fairy-lit garden setting, candlelit table, tropical foliage",
    difficulty: "Easy",
    nearbyCelebration: "Already at Sublime — enjoy the full tasting menu",
  },
  {
    title: "Fisherman's Wharf Riverside Romance",
    location: "Fisherman's Wharf, Cavelossim, South Goa",
    category: "Dining",
    bestTime: "7:00-9:00 PM",
    budget: "₹2,000-5,000 per person",
    budgetLabel: "Medium",
    privacy: "Moderate — popular restaurant",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Fisherman's Wharf offers a stunning riverside setting with views of the Sal River. The rustic Goan architecture with thatched roof, wooden deck, and fairy lights creates a warm atmosphere. Live music — Goan folk or soft jazz — adds to the romantic ambiance.",
    planningTips: [
      "Book a table on the riverside deck for the best setting",
      "Inform the restaurant about your proposal for a special dessert",
      "Visit on a weekday for a quieter experience",
    ],
    photoOps: "Riverside deck with fairy lights, rustic Goan architecture, live music setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Fisherman's Wharf — enjoy the live music and dinner",
  },
  {
    title: "The Cape Goa Cliffside Dining",
    location: "The Cape Goa, Canacona, South Goa",
    category: "Dining",
    bestTime: "5:30-7:30 PM",
    budget: "₹3,000-7,000 per person",
    budgetLabel: "Medium-High",
    privacy: "High — exclusive cliffside location",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Cape Goa is a stunning clifftop restaurant in Canacona with panoramic views of the Arabian Sea. The contemporary design with floor-to-ceiling windows frames the ocean views perfectly. The sunset from here is spectacular, and the fresh seafood and Goan-Portuguese fusion cuisine complete the experience.",
    planningTips: [
      "Book a table at least a week in advance for sunset slots",
      "Request a table by the window for the best ocean views",
      "Arrive by 5:30 PM to enjoy the full sunset experience",
    ],
    photoOps: "Cliffside ocean views, contemporary elegant design, sunset panorama",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Cape Goa — enjoy the full sunset dinner experience",
  },

  // ── HIDDEN ROMANTIC PLACES ──
  {
    title: "Fontainhas Latin Quarter Stroll",
    location: "Fontainhas, Panjim, North Goa",
    category: "Hidden Gem",
    bestTime: "4:00-6:00 PM",
    budget: "Free to explore; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular with photographers",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Fontainhas is Panjim's Latin Quarter, with narrow streets lined with colourful Portuguese-era houses. The pastel-coloured buildings, red-tiled roofs, and cobblestone streets create a setting that feels like a European romance novel. Proposing in a quiet square here feels intimate and artistic.",
    planningTips: [
      "The Chapel of St. Sebastian square is quiet and beautiful",
      "Visit on a weekday for fewer tourists",
      "The late afternoon light is perfect for photos",
    ],
    photoOps: "Colourful Portuguese-era houses, cobblestone streets, historic chapel square",
    difficulty: "Easy",
    nearbyCelebration: "Viva Panjim or Mum's Kitchen for a Goan dinner",
  },
  {
    title: "Salim Ali Bird Sanctuary Nature Proposal",
    location: "Salim Ali Bird Sanctuary, Chorao Island, North Goa",
    category: "Hidden Gem",
    bestTime: "7:00-10:00 AM",
    budget: "₹500-1,500 for boat and guide",
    budgetLabel: "Low",
    privacy: "Very High — natural setting",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Salim Ali Bird Sanctuary on Chorao Island offers a unique nature-filled proposal setting. Accessible only by boat, the mangrove forest is teeming with birdlife. The boat ride through serene mangrove channels, with only birdsong and gentle water sounds, creates a deeply romantic atmosphere.",
    planningTips: [
      "Visit early morning (7:00-9:00 AM) for the best bird activity",
      "Hire a boat and guide from the sanctuary entrance",
      "Wear comfortable clothing and insect repellent",
    ],
    photoOps: "Mangrove forest channels, birdlife in natural habitat, boat ride through greenery",
    difficulty: "Easy",
    nearbyCelebration: "Return to Panjim for lunch at a riverside restaurant",
  },
  {
    title: "Chapora River Mangrove Tour",
    location: "Chapora River, North Goa",
    category: "Hidden Gem",
    bestTime: "4:00-6:00 PM",
    budget: "₹1,500-3,000 for private boat tour",
    budgetLabel: "Low-Medium",
    privacy: "Very High — private boat",
    crowd: "Private — just the two of you",
    whyItWorks: "A private boat tour through the Chapora River mangroves offers a serene, off-the-beaten-path proposal. The narrow channels wind through dense greenery, and the late afternoon light filtering through the mangroves creates a magical, dappled effect. It's a unique and deeply romantic experience.",
    planningTips: [
      "Book a private boat tour from the Chapora River jetty",
      "The best time is late afternoon for the best light",
      "Combine with a visit to Chapora Fort for a full day of adventure",
    ],
    photoOps: "Mangrove forest channels, dappled light through trees, serene river views",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at Thalassa or a Vagator beach shack",
  },
  {
    title: "Palolem Backwaters Dawn Serenity",
    location: "Palolem Backwaters, Canacona, South Goa",
    category: "Hidden Gem",
    bestTime: "6:00-8:00 AM",
    budget: "₹500-1,500 for kayak rental",
    budgetLabel: "Low",
    privacy: "Very High — early morning",
    crowd: "Almost empty at dawn",
    whyItWorks: "The Palolem backwaters at dawn are pure magic. The still water acts like a mirror, reflecting the surrounding palm trees and morning sky. Kayaking through the calm backwaters as the sun rises is a serene, meditative experience. Proposing here with mirror-like water reflecting golden morning light is pure poetry.",
    planningTips: [
      "Rent a kayak from Palolem Beach early in the morning",
      "The best time is 6:00-8:00 AM for the calmest water and best light",
      "The mirror effect is most pronounced on windless mornings",
    ],
    photoOps: "Mirror-like water reflections, palm tree silhouettes at dawn, kayaking through calm backwaters",
    difficulty: "Easy",
    nearbyCelebration: "Breakfast at a Palolem beach shack after the kayak",
  },

  // ── PRIVATE VILLAS ──
  {
    title: "Private Villa Poolside Proposal",
    location: "Various locations — Assagao, Siolim, or Candolim",
    category: "Private Villa",
    bestTime: "5:00-7:00 PM",
    budget: "₹8,000-25,000 per night for villa rental",
    budgetLabel: "Medium-High",
    privacy: "Very High — private property",
    crowd: "Private — just the two of you",
    whyItWorks: "A private villa proposal offers the ultimate in privacy and personalisation. Goa has hundreds of beautiful villas for rent, many with private pools and tropical gardens. The pool area at sunset with fairy lights and flower petals creates a magical setting. A private chef can prepare a romantic dinner for after.",
    planningTips: [
      "Book a villa with a private pool and garden for the best setting",
      "Hire a private chef for a romantic dinner after the proposal",
      "Decorate the pool area with fairy lights, candles, and flower petals",
    ],
    photoOps: "Private pool with fairy lights, tropical garden setting, villa architecture",
    difficulty: "Easy",
    nearbyCelebration: "Already at the villa — private dinner by the pool",
  },
  {
    title: "Assagao Valley Boutique Villa",
    location: "Assagao, North Goa",
    category: "Private Villa",
    bestTime: "5:00-7:00 PM",
    budget: "₹6,000-20,000 per night",
    budgetLabel: "Medium-High",
    privacy: "Very High — valley setting",
    crowd: "Private — just the two of you",
    whyItWorks: "Assagao is Goa's most sought-after village for boutique villas, known for its lush green valley and paddy fields. The sunset over the valley is beautiful — golden light spreads across the fields. Proposing here offers a completely different Goa experience of tranquillity, nature, and understated luxury.",
    planningTips: [
      "Book a villa with valley views for the best setting",
      "Many villas offer private chef services — arrange a special dinner",
      "Assagao is close to Anjuna and Vagator beaches for daytime outings",
    ],
    photoOps: "Valley views with paddy fields, villa architecture, sunset over the valley",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a nearby Assagao restaurant — Bomras or Prana",
  },

  // ── PROPOSAL PICNIC ──
  {
    title: "Grande Island Beach Picnic Proposal",
    location: "Grande Island, off Vasco da Gama, South Goa",
    category: "Picnic",
    bestTime: "9:00 AM - 3:00 PM",
    budget: "₹2,000-5,000 for boat and picnic supplies",
    budgetLabel: "Medium",
    privacy: "Very High — island setting",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Grande Island is a small, uninhabited island with a pristine beach and clear turquoise water. The boat ride offers dolphin spotting opportunities. Pack a gourmet picnic, bring a blanket, and create your own private paradise for the day. The sense of isolation is perfect for a romantic proposal.",
    planningTips: [
      "Hire a private boat from Vasco or Bogmalo Beach",
      "Pack a gourmet picnic with your partner's favourite foods",
      "Combine with snorkelling or swimming for a full day of fun",
    ],
    photoOps: "Uninhabited island beach, turquoise water, picnic setup on the sand",
    difficulty: "Moderate (boat access)",
    nearbyCelebration: "Return to Bogmalo for dinner at a beach shack",
  },
  {
    title: "Cotigao Wildlife Sanctuary Picnic",
    location: "Cotigao Wildlife Sanctuary, Canacona, South Goa",
    category: "Picnic",
    bestTime: "8:00 AM - 12:00 PM",
    budget: "₹500-1,500 for entry and picnic",
    budgetLabel: "Low",
    privacy: "Very High — natural setting",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Cotigao Wildlife Sanctuary offers a unique nature-filled proposal away from the beaches. The treetop watchtower offers panoramic views of the forest canopy. Proposing in the heart of the forest, perhaps on the watchtower with the forest stretching below, is a meaningful experience for nature-loving couples.",
    planningTips: [
      "Visit early morning for the best wildlife sightings",
      "The treetop watchtower is the best spot for a proposal",
      "Combine with a visit to nearby Palolem or Agonda beach",
    ],
    photoOps: "Forest canopy from treetop watchtower, wildlife in natural habitat, lush green trails",
    difficulty: "Easy",
    nearbyCelebration: "Drive to Palolem or Agonda for lunch",
  },

  // ── RAINY SEASON ──
  {
    title: "Monsoon Resort Cozy Proposal",
    location: "Any luxury resort in South Goa",
    category: "Rainy Season",
    bestTime: "Anytime during the day",
    budget: "₹5,000-20,000 per night",
    budgetLabel: "Medium-High",
    privacy: "Very High — resort setting",
    crowd: "Low — monsoon is off-season",
    whyItWorks: "Monsoon transforms Goa into a lush green paradise. The rain creates a cozy, intimate atmosphere perfect for a heartfelt proposal. Resorts are less crowded with better rates and more personalised service. The sound of rain, fresh earthy smell, and dramatic clouds create a romantic ambiance hard to replicate.",
    planningTips: [
      "Book a resort with a room that has a great view — balcony or window facing the sea or garden",
      "The monsoon offers great deals — up to 50% off peak season rates",
      "Have a backup indoor plan — outdoor spots may be affected by rain",
    ],
    photoOps: "Rain-soaked tropical garden, dramatic monsoon clouds, cozy room with rain on windows",
    difficulty: "Easy",
    nearbyCelebration: "Resort restaurant or in-room dining for a cozy evening",
  },
];

// ── Editor's Top Picks ──────────────────────────────────────────────────────

const editorPicks: ProposalLocation[] = proposalLocations.filter((loc) => loc.editorsPick);

// ── Internal Links (reduced) ────────────────────────────────────────────────

const internalLinks = [
  { label: "Proposal Ideas Hub", href: "/proposal-ideas" },
  { label: "Low Budget Proposal Ideas", href: "/proposal-ideas/low-budget-proposal-ideas" },
  { label: "Marriage Proposal Ideas at Home", href: "/proposal-ideas/marriage-proposal-ideas-at-home" },
  { label: "Simple Proposal Ideas", href: "/proposal-ideas/simple-proposal-ideas" },
  { label: "Proposal Gifts", href: "/gifts/proposal-gifts" },
  { label: "Luxury Romantic Gifts", href: "/gifts/luxury-romantic-gifts" },
  { label: "Proposal Quotes", href: "/quotes/love-proposal-quotes" },
  { label: "Proposal Messages", href: "/messages/proposal-messages" },
  { label: "Romantic Destinations", href: "/travel/romantic-destinations" },
  { label: "Couple Bucket List", href: "/love-tools/couple-bucket-list-generator" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "editors-picks", label: "Editor's Top 5 Picks" },
  { id: "comparison-table", label: "Comparison Table" },
  { id: "why-goa", label: "Why Goa" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "proposal-ideas", label: "35 Best Goa Proposal Ideas" },
  { id: "budget-guide", label: "Budget Guide" },
  { id: "photography-tips", label: "Photography Tips" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "beach", label: "Beaches" },
  { id: "fort", label: "Forts" },
  { id: "luxury", label: "Luxury Resorts" },
  { id: "cruise", label: "Sunset Cruises" },
  { id: "adventure", label: "Adventure" },
  { id: "dining", label: "Candlelight Dining" },
  { id: "hidden", label: "Hidden Gems" },
  { id: "villa", label: "Private Villas" },
  { id: "picnic", label: "Picnic Spots" },
  { id: "rainy", label: "Rainy Season" },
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
      caption: "Goa proposal ideas — romantic beach sunset proposal in Goa",
      description: "Goa beach at sunset with palm trees and golden sand — romantic proposal backdrop",
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading", "#time-heading"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "35 Best Goa Proposal Ideas (2026) | Romantic Beaches & Luxury Spots",
      description:
        "Discover 35 romantic Goa proposal ideas — from Anjuna Beach sunsets and Chapora Fort views to luxury resorts and hidden coves. Complete planning guide with budgets and tips.",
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
        { "@type": "ListItem", position: 3, name: "Goa Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "35 Best Goa Proposal Ideas (2026) | Romantic Beaches & Luxury Spots",
      description:
        "Discover 35 romantic Goa proposal ideas — from Anjuna Beach sunsets and Chapora Fort views to luxury resorts and hidden coves. Complete planning guide with budgets and tips.",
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
      name: "35 Best Goa Proposal Ideas (2026) | Romantic Beaches & Luxury Spots",
      description:
        "Discover 35 romantic Goa proposal ideas — from Anjuna Beach sunsets and Chapora Fort views to luxury resorts and hidden coves.",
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
  const categoryMap: Record<string, string[]> = {
    beach: ["Beach"],
    fort: ["Fort"],
    luxury: ["Luxury Resort", "Luxury Boutique"],
    cruise: ["Cruise"],
    adventure: ["Adventure"],
    dining: ["Dining"],
    hidden: ["Hidden Gem"],
    villa: ["Private Villa"],
    picnic: ["Picnic"],
    rainy: ["Rainy Season"],
  };
  const categories = categoryMap[categoryId] || [];
  return proposalLocations.filter((loc) => categories.includes(loc.category));
}

// ── Component ──────────────────────────────────────────────────────────────

export default function GoaProposalIdeasPage() {
  return (
    <>
      <Script id="goa-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="min-h-screen bg-white" aria-label="Goa Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage
            src={HERO_IMAGE}
            alt="Goa beach at sunset with palm trees — romantic proposal destination"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          />
          <span className="sr-only" role="img" aria-label="Goa beach at sunset with palm trees and golden sand — romantic proposal backdrop"></span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-1">
              <p className="text-[10px] text-white/40 text-right">Goa beach at sunset — romantic proposal backdrop</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span>Goa</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  {READING_TIME} min read
                </span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                35 Best Goa Proposal Ideas (2026)
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From sun-kissed beaches to historic forts, luxury resorts to hidden coves — your perfect Goa proposal starts here.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-[12px] text-white/50">
                <span className="flex items-center gap-1.5">
                  <User size={12} aria-hidden="true" />
                  LoveVerse Editorial Team
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} aria-hidden="true" />
                  Published July 24, 2026
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield size={12} aria-hidden="true" />
                  Reviewed July 24, 2026
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-12">
            {/* ===== SIDEBAR / TOC ===== */}
            <aside className="hidden lg:block pt-16" aria-label="Table of Contents">
              <div className="sticky top-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B76E79] mb-4">
                  On This Page
                </p>
                <nav className="space-y-2" aria-label="Section navigation">
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-[13px] leading-[1.5] text-[#4a4a4a] transition-colors duration-200 hover:text-[#B76E79]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* ===== MAIN CONTENT ===== */}
            <div className="min-w-0 pt-12 pb-24">
              {/* ===== QUICK ANSWER ===== */}
              <section id="quick-answer" className="scroll-mt-24" aria-labelledby="qa-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Answer
                </p>
                <h2 id="qa-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  What Are the Best Goa Proposal Ideas?
                </h2>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Goa proposal ideas</strong> combine stunning locations with thoughtful planning. For a <strong>romantic beach proposal</strong>, Anjuna Beach at sunset or secluded Butterfly Beach are top choices. <strong>Luxury proposals</strong> shine at W Goa's infinity pool or Taj Fort Aguada's historic ramparts. <strong>Adventure proposals</strong> include scuba diving at Grande Island or a hot air balloon ride. <strong>Sunset proposals</strong> are spectacular at Chapora Fort or on a private Mandovi River cruise. Budget-friendly options include Palolem Beach at dawn or a picnic at Cotigao Wildlife Sanctuary. The best time is November to February for perfect weather, but monsoon offers lush landscapes and great deals.
                  </p>
                </div>
              </section>

              {/* ===== CTR / TRUST BAR ===== */}
              <section className="mt-16" aria-label="Quick overview">
                <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="flex items-center gap-1 text-[13px] text-amber-500" aria-label="5 out of 5 stars">
                      {"★".repeat(5)}
                    </span>
                    <span className="text-[12px] text-[#4a4a4a]/60">Updated 2026</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">35 Handpicked Places</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-green-600 font-medium">Budget ₹0–₹50,000+</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Planning Guide", "Photo Tips", "Local Secrets", "Free Checklist", "Proposal Planner"].map((tag) => (
                      <span key={tag} className="rounded-full border border-[#B76E79]/20 bg-white px-4 py-1.5 text-[11px] font-medium text-[#B76E79]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-[12px] text-[#4a4a4a]/70 border-t border-[#B76E79]/10 pt-4">
                    <span className="flex items-center gap-1">✓ 100+ Proposal Guides</span>
                    <span className="flex items-center gap-1">✓ 50+ Destinations</span>
                    <span className="flex items-center gap-1">Editorially reviewed</span>
                    <span className="flex items-center gap-1">✓ Updated Monthly</span>
                    <span className="flex items-center gap-1">✓ Fact Checked</span>
                  </div>
                </div>
              </section>

              {/* ===== QUICK FACTS TABLE ===== */}
              <section id="quick-facts" className="mt-16 scroll-mt-24" aria-labelledby="facts-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Facts
                </p>
                <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Goa Proposal at a Glance
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Goa proposal quick facts">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Beach</td><td className="py-3 pr-4 font-medium text-[#171717]">Anjuna Beach</td><td className="py-3 pr-4 text-[#4a4a4a]">Free - ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Luxury</td><td className="py-3 pr-4 font-medium text-[#171717]">W Goa</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Fort</td><td className="py-3 pr-4 font-medium text-[#171717]">Chapora Fort</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">5:00-6:30 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Cruise</td><td className="py-3 pr-4 font-medium text-[#171717]">Mandovi River</td><td className="py-3 pr-4 text-[#4a4a4a]">₹5,000-25,000</td><td className="py-3 pr-4 text-[#4a4a4a]">4:30-6:30 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Hidden</td><td className="py-3 pr-4 font-medium text-[#171717]">Butterfly Beach</td><td className="py-3 pr-4 text-[#4a4a4a]">₹500-1,500</td><td className="py-3 pr-4 text-[#4a4a4a]">Late afternoon</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Adventure</td><td className="py-3 pr-4 font-medium text-[#171717]">Scuba Diving</td><td className="py-3 pr-4 text-[#4a4a4a]">₹3,000-6,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Oct-May</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Dining</td><td className="py-3 pr-4 font-medium text-[#171717]">Thalassa</td><td className="py-3 pr-4 text-[#4a4a4a]">₹3,000-8,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Season</td><td className="py-3 pr-4 font-medium text-[#171717]">Nov-Feb</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak rates</td><td className="py-3 pr-4 text-[#4a4a4a]">22-32°C</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== EDITOR'S PICKS ===== */}
              <section id="editors-picks" className="mt-16 scroll-mt-24" aria-labelledby="picks-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Editor's Choice
                </p>
                <h2 id="picks-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Top 5 Goa Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's handpicked selections for the most romantic, memorable, and photogenic proposal spots in Goa.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {editorPicks.map((pick, idx) => (
                    <div key={idx} className="group relative rounded-xl border border-[#B76E79]/20 bg-white p-6 transition-all duration-300 hover:border-[#B76E79]/40 hover:shadow-lg">
                      <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#B76E79] text-[11px] font-bold text-white shadow-md">
                        {idx + 1}
                      </div>
                      <Star size={18} className="text-[#B76E79] mb-3" aria-hidden="true" />
                      <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{pick.title}</h3>
                      <p className="mt-2 text-[12px] text-[#B76E79]/70 font-medium">{pick.location}</p>
                      <p className="mt-3 text-[13px] leading-[1.7] text-[#4a4a4a] line-clamp-3">{pick.whyItWorks}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#B76E79]/10 px-3 py-1 text-[11px] font-medium text-[#B76E79]">{pick.budgetLabel}</span>
                        <span className="rounded-full bg-[#B76E79]/10 px-3 py-1 text-[11px] font-medium text-[#B76E79]">{pick.difficulty}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== COMPARISON TABLE ===== */}
              <section id="comparison-table" className="mt-16 scroll-mt-24" aria-labelledby="comparison-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Comparison
                </p>
                <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Goa Proposal Locations Compared
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Compare the top Goa proposal spots across key factors to find your perfect match.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]" role="table" aria-label="Goa proposal location comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Location</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Privacy</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Crowd</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Sunset</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Photo Score</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Best Season</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Difficulty</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Anjuna Beach</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Chapora Fort</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">W Goa</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Year-round</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Butterfly Beach</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Empty</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-May</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Palolem Beach</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Mandovi Cruise</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Med-High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-May</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Thalassa</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Med-High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Dudhsagar Falls</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-May</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== WHY GOA ===== */}
              <section id="why-goa" className="mt-16 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Goa
                </p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Goa is Perfect for a Proposal
                </h2>
                <div className="mt-8 space-y-6 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Goa is India's ultimate romantic destination, with 100+ kilometres of coastline, historic Portuguese forts, luxury resorts, and a vibrant culture. Whether you're looking for a <strong>romantic beach proposal</strong> at sunset, a <strong>luxury resort proposal</strong> with world-class service, or an <strong>adventure proposal</strong> scuba diving in the Arabian Sea, Goa has it all. The diversity of experiences — from sunset at a 400-year-old fort to sailing on a private catamaran — creates the perfect backdrop for one of the most important moments of your life.
                  </p>
                  <p>
                    Goa is also incredibly accessible. Dabolim Airport connects to major Indian cities and international destinations. Accommodation options range from ₹1,500 guesthouses to ₹50,000-per-night luxury suites. The local cuisine — fresh seafood, Goan curries, and Portuguese-inspired dishes — adds a delicious dimension to your proposal celebration. And the Goan spirit of celebration means everyone from beach shack owners to five-star hotel managers will go out of their way to make your proposal special.
                  </p>
                </div>
              </section>

              {/* ===== BEST TIME ===== */}
              <section id="best-time" className="mt-16 scroll-mt-24" aria-labelledby="time-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Best Time
                </p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Best Time to Propose in Goa
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <h3 className="text-[15px] font-bold text-green-800">Peak Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">November to February</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">Perfect weather (22-32°C), clear skies. Best for beach and outdoor proposals. Book 4-6 weeks ahead.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <h3 className="text-[15px] font-bold text-amber-800">Shoulder Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-amber-700">October & March</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Good weather, fewer crowds, better deals. Ideal for good conditions without peak prices.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <h3 className="text-[15px] font-bold text-orange-800">Off Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-orange-700">April to May</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">Hot (30-38°C). Great hotel deals. Best for resort proposals with AC comfort.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <h3 className="text-[15px] font-bold text-blue-800">Monsoon</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-blue-700">June to September</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Lush landscapes, up to 50% off rates. Perfect for cozy resort proposals. Have a backup indoor plan.</p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Pro Tip:</strong> Sunset in Goa is around 5:45-6:15 PM in winter and 6:15-6:45 PM in summer. Plan your moment 20-30 minutes before actual sunset for the best light. Weekdays are significantly less crowded at all popular spots.
                  </p>
                </div>
              </section>

              {/* ===== 35 PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete List
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  35 Best Goa Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Explore our curated selection of 35 Goa proposal locations, organised by category. Each includes planning tips, budget information, and photography advice.
                </p>

                {/* Category Navigation */}
                <nav className="mt-8 flex flex-wrap gap-2" aria-label="Proposal categories">
                  {groupedCategories.map((cat) => (
                    <a
                      key={cat.id}
                      href={`#cat-${cat.id}`}
                      className="rounded-full border border-[#B76E79]/20 px-4 py-2 text-[12px] font-medium text-[#4a4a4a] transition-all duration-200 hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5 hover:text-[#B76E79]"
                    >
                      {cat.label}
                    </a>
                  ))}
                </nav>

                {/* Category Sections */}
                {groupedCategories.map((cat) => {
                  const locations = getLocationsByCategory(cat.id);
                  if (locations.length === 0) return null;
                  return (
                    <section key={cat.id} id={`cat-${cat.id}`} className="mt-16 scroll-mt-24" aria-labelledby={`cat-${cat.id}-heading`}>
                      <h3 id={`cat-${cat.id}-heading`} className="font-['Playfair_Display'] text-[24px] sm:text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171717] border-b border-[#B76E79]/20 pb-4">
                        {cat.label}
                      </h3>
                      <div className="mt-8 grid gap-8 sm:grid-cols-2">
                        {locations.map((loc, idx) => (
                          <article key={idx} className="group rounded-xl border border-[#171717]/10 p-6 transition-all duration-300 hover:border-[#B76E79]/30 hover:shadow-md" aria-label={loc.title}>
                            <div className="flex items-start justify-between gap-4">
                              <h4 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] group-hover:text-[#B76E79] transition-colors duration-300">
                                {loc.title}
                              </h4>
                              {loc.editorsPick && (
                                <span className="shrink-0 rounded-full bg-[#B76E79]/10 px-3 py-1 text-[10px] font-semibold text-[#B76E79]">
                                  Editor's Pick
                                </span>
                              )}
                            </div>
                            <p className="mt-2 text-[12px] text-[#B76E79]/70 font-medium flex items-center gap-1.5">
                              <MapPin size={12} aria-hidden="true" />
                              {loc.location}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.budgetLabel}</span>
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.difficulty}</span>
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.privacy}</span>
                            </div>
                            <p className="mt-4 text-[13px] leading-[1.8] text-[#4a4a4a]">{loc.whyItWorks}</p>
                            <div className="mt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-2">Planning Tips</p>
                              <ul className="space-y-1.5">
                                {loc.planningTips.map((tip, tipIdx) => (
                                  <li key={tipIdx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                    <CheckCircle size={12} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Photo Ops</p>
                              <p className="text-[12px] leading-[1.6] text-[#4a4a4a]">{loc.photoOps}</p>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Celebrate After</p>
                              <p className="text-[12px] leading-[1.6] text-[#4a4a4a]">{loc.nearbyCelebration}</p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </section>

              {/* ===== BUDGET GUIDE ===== */}
              <section id="budget-guide" className="mt-24 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget Guide
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Goa Proposal Budget Guide
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Goa offers proposal options for every budget. Here's what you can expect to spend.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Goa proposal budget guide">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget Level</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Cost Range</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">What's Included</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Budget</td><td className="py-3 pr-4 text-[#4a4a4a]">Under ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Public beach, ring, flowers, picnic</td><td className="py-3 pr-4 text-[#4a4a4a]">Anjuna, Palolem, Ashwem</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">₹2,000-5,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Beach shack dinner, cake, basic setup</td><td className="py-3 pr-4 text-[#4a4a4a]">Beach shacks, picnic spots</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">₹5,000-15,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Restaurant dinner, decorations, photographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Thalassa, Sublime, cruise</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">High</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Private beach dinner, resort package, videographer</td><td className="py-3 pr-4 text-[#4a4a4a]">W Goa, Taj, The Leela</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Luxury</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50,000+</td><td className="py-3 pr-4 text-[#4a4a4a]">Full destination proposal, flights, 3-4 day stay</td><td className="py-3 pr-4 text-[#4a4a4a]">Complete Goa experience</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="text-[15px] font-bold text-green-800 mb-3">Budget Tips</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Visit in shoulder season (Oct or Mar) for lower rates
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Public beaches are free — spend on flowers and a cake
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Beach shacks will arrange special tables at no extra cost
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
                    <h3 className="text-[15px] font-bold text-amber-800 mb-3">Luxury Budget</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        W Goa 'Say I Do' package: ₹25,000-50,000
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Taj Fort Aguada 'Romantic Rendezvous': ₹20,000-40,000
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Private catamaran charter: ₹10,000-35,000
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY TIPS ===== */}
              <section id="photography-tips" className="mt-24 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography Tips
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Goa Proposal Photography Guide
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Times for Photos</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Golden hour (just after sunrise and before sunset) provides the most flattering natural light. In Goa, sunset golden hour is 5:00-6:30 PM. The soft, warm light creates a natural glow and eliminates harsh shadows. For beach proposals, position yourselves with the sun behind you for a beautiful rim light effect.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Hiring a Photographer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Hire a local Goa photographer who knows the best spots and lighting conditions. A hidden photographer with a zoom lens (70-200mm) can capture the surprise moment without being noticed. Budget ₹5,000-15,000 for a professional proposal photography package. Many offer ring-holding services and can help coordinate the perfect moment.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Smartphone Tips</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Modern smartphones with portrait mode can capture beautiful proposal photos in well-lit settings. Use burst mode to capture the exact moment. Clean your lens beforehand — beach air can leave a residue. Carry a portable tripod for stable video. Consider using a friend as a 'tourist taking photos' to capture the moment naturally.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Videography Tips</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      A proposal video captures the emotion and reaction that photos can't. Hire a videographer (₹8,000-20,000) or set up a hidden camera. For beach proposals, capture the sound of the waves. For fort proposals, use an external microphone as wind can affect audio. Drone footage adds a spectacular dimension but requires permission in some areas.
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Photography Tip:</strong> For the most dramatic Goa proposal photos, position yourselves at Chapora Fort or Anjuna Beach 30 minutes before sunset. The golden light combined with the Goan coastline creates magazine-worthy images. Always have your photographer scout the location at the same time of day beforehand.
                  </p>
                </div>
              </section>

              {/* ===== MISTAKES ===== */}
              <section id="mistakes" className="mt-24 scroll-mt-24" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Mistakes to Avoid
                </p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Common Goa Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Chapora Fort on a weekend", fix: "The fort gets packed at sunset on weekends. Go on a Tuesday or Wednesday for a peaceful, crowd-free experience." },
                    { mistake: "Not checking tide timings for beach proposals", fix: "High tide can erase sand art and reduce beach space. Check tide charts and plan during low or mid tide." },
                    { mistake: "Choosing a restaurant without advance notice", fix: "Always call 3-5 days ahead. The staff can arrange special seating, dessert surprises, and hide a photographer." },
                    { mistake: "Forgetting about monsoon season", fix: "June-September brings heavy rain. Always have a backup indoor plan and check the weekly forecast." },
                    { mistake: "Ignoring the sunset timing", fix: "Goa sunset varies from 5:45 PM (winter) to 6:45 PM (summer). Check exact timings and arrive 30-45 minutes early." },
                    { mistake: "Not having post-proposal plans", fix: "Plan where you'll go after — a celebratory dinner, a beach walk, or a call to family. The moment shouldn't end awkwardly." },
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
              </section>

              {/* ===== FAQ ===== */}
              <section id="faq" className="mt-24 scroll-mt-24" aria-labelledby="faq-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Frequently Asked Questions
                </p>
                <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Everything About <strong>Goa Proposal Ideas</strong>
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
                    Planning a proposal involves more than just choosing a location. Find the perfect words, gifts, and ideas to complement your Goa proposal plan.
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
                      Our editorial team researches each Goa proposal location using official tourism information from Goa Tourism, local travel resources, and verified user experiences.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Locally Informed</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Location details are compiled from official sources, Goa Tourism Board, and community knowledge. We continuously update our information as venues and prices change.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Shield size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Genuinely Helpful</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Every tip, budget estimate, and planning suggestion is designed to help you plan a successful proposal. We focus on practical, actionable advice you can use immediately.
                    </p>
                  </div>
                </div>
                <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Our editorial process:</strong> Every guide on LoveVerse is researched, written and fact-checked by our editorial team. We use official tourism information, local resources, and community knowledge to ensure our advice is accurate and helpful. Budget figures are estimates and may vary. All location information was verified as of July 2026.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                  <Shield size={12} aria-hidden="true" />
                  <span>Updated by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 24, 2026</span>
                  <span className="mx-2">|</span>
                  <span>Sources: Goa Tourism Board, local travel resources, community insights</span>
                </div>
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <p className="text-[12px] leading-[1.7] text-amber-800">
                    <strong>Disclaimer:</strong> Proposal ideas and suggestions on LoveVerse are for informational and inspirational purposes only. Every relationship is unique, and we recommend adapting any idea to suit your partner's personality and preferences. Budget figures are estimates and may vary.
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
              <span className="block italic text-[#B76E79]">Goa Proposal?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From Anjuna Beach sunsets to Chapora Fort panoramas, W Goa luxury to Butterfly Beach seclusion — choose your perfect spot, plan the details, and create a Goa proposal they'll remember forever.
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