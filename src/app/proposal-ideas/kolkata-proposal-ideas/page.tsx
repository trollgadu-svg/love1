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

const SLUG = "kolkata-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-dilip-bhalerao-1283065-33526008_mwdmu8.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 14;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "25 Best Kolkata Proposal Ideas (2026) — Romantic Places, Hotels & Hidden Gems",
  description:
    "Planning to propose in Kolkata? Discover 25 romantic proposal places including Victoria Memorial, Prinsep Ghat, luxury hotels, hidden gems, budgets, sunset tips and planning advice.",
  keywords: [
    "Kolkata proposal ideas",
    "best places to propose in Kolkata",
    "romantic places in Kolkata",
    "proposal places Kolkata",
    "luxury proposal Kolkata",
    "budget proposal Kolkata",
    "private proposal Kolkata",
    "rooftop proposal Kolkata",
    "garden proposal Kolkata",
    "proposal ideas for girlfriend Kolkata",
    "proposal planner Kolkata",
    "engagement proposal Kolkata",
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
    title: "25 Best Kolkata Proposal Ideas (2026) — Romantic Places, Hotels & Hidden Gems",
    description:
      "Planning to propose in Kolkata? Discover 25 romantic proposal places including Victoria Memorial, Prinsep Ghat, luxury hotels, hidden gems, budgets, sunset tips and planning advice.",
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
        alt: "Kolkata proposal ideas — romantic sunset at Victoria Memorial with gardens in bloom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Kolkata Proposal Ideas (2026) — Romantic Places, Hotels & Hidden Gems",
    description:
      "Planning to propose in Kolkata? Discover 25 romantic proposal places including Victoria Memorial, Prinsep Ghat, luxury hotels, hidden gems, budgets, sunset tips and planning advice.",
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
    question: "What is the most romantic place to propose in Kolkata?",
    answer:
      "Prinsep Ghat at sunset is widely considered the most romantic spot in Kolkata, with the Hooghly River shimmering in golden light and the iconic Vidyasagar Setu bridge as a backdrop. Victoria Memorial Hall gardens offer a close second with manicured lawns and stunning white marble architecture. For a luxury proposal, the rooftop at The Oberoi Grand or the river-view suite at ITC Sonar are exceptional choices.",
  },
  {
    question: "Which place in Kolkata offers the most privacy for a proposal?",
    answer:
      "The Japanese Garden at Eco Park in New Town offers quiet corners with minimal foot traffic on weekdays. The Rabindra Sarobar lakeside path at dawn is nearly empty and deeply peaceful. For complete privacy, book a private dinner cruise on the Hooghly River or reserve a secluded table at a luxury hotel rooftop like The Glenburn Penthouse or Raajkutir's private dining room.",
  },
  {
    question: "What is the best time of year to propose in Kolkata?",
    answer:
      "November to February is the ideal season with pleasant temperatures (15-25°C), clear skies, and low humidity. December offers festive Christmas lights across Park Street and New Market. October and March are shoulder months with comfortable weather. Avoid April to June when temperatures exceed 35°C with high humidity. Monsoon (July-September) brings heavy rain but transforms the city's gardens into lush green spaces.",
  },
  {
    question: "Can I propose on a budget in Kolkata?",
    answer:
      "Absolutely. A proposal at Prinsep Ghat or along the Hooghly riverfront costs nothing — just the ring and a heartfelt moment. Budget ₹500-2,000 for flowers and a cake at a riverside spot. Many Park Street restaurants will arrange a special table at no extra cost if you inform them in advance. Budget hotels near Sudder Street start at ₹1,500-3,000 per night. The city's public gardens and heritage sites offer free or minimal entry fees.",
  },
  {
    question: "Which Kolkata hotel offers the best proposal experience?",
    answer:
      "The Oberoi Grand on Chowringhee Road offers timeless luxury with its rooftop pool and colonial-era charm. ITC Sonar Bangla provides a sprawling luxury resort experience within the city. The Glenburn Penthouse offers boutique luxury with stunning river views. Raajkutir by Hyatt Regency offers heritage-inspired luxury in a restored mansion. Always contact the hotel's concierge in advance to arrange proposal-specific services like flower decorations, cake, and photography.",
  },
  {
    question: "What are the best sunset proposal spots in Kolkata?",
    answer:
      "Prinsep Ghat is the undisputed king of Kolkata sunsets, with the sun setting behind Vidyasagar Setu. Millennium Park along Strand Road offers a beautiful riverside sunset walk. The rooftop at The Oberoi Grand provides a stunning city sunset view. Eco Park's lake area offers a serene sunset over the water. For a unique perspective, book a sunset cruise on the Hooghly River departing from Millennium Park jetty.",
  },
  {
    question: "Is North Kolkata or South Kolkata better for a proposal?",
    answer:
      "South Kolkata offers more modern luxury options with upscale hotels, fine dining restaurants on Southern Avenue, and well-maintained parks like Rabindra Sarobar. North Kolkata offers heritage charm with colonial-era buildings, narrow lanes, and authentic Bengali culture. For the proposal itself, South Kolkata generally offers more privacy and comfort. For post-proposal celebrations, Park Street in central Kolkata has the best dining and nightlife options.",
  },
  {
    question: "What budget do I need for a Kolkata proposal?",
    answer:
      "A basic proposal at a public garden or riverfront costs under ₹1,000. A mid-range proposal at a Park Street restaurant with a special dinner costs ₹3,000-8,000. A luxury hotel proposal with a private dinner costs ₹10,000-40,000. A private river cruise costs ₹5,000-20,000. A full destination proposal with 3-4 days at a luxury hotel could cost ₹40,000-1,50,000. The ring is additional in all cases.",
  },
  {
    question: "What are the best garden proposal spots in Kolkata?",
    answer:
      "Victoria Memorial Gardens offer the most iconic garden setting with 64 acres of manicured lawns and the white marble monument as a backdrop. Eco Park in New Town has themed gardens including a Japanese Garden and a rose garden. Rabindra Sarobar provides a peaceful lakeside garden setting. The Agri-Horticultural Society of India garden on Alipore Road is a hidden gem with rare plants and quiet corners. Maidan, the city's largest park, offers vast open spaces near the race course.",
  },
  {
    question: "Is a rooftop proposal possible in Kolkata?",
    answer:
      "Yes, several venues offer stunning rooftop settings. The Oberoi Grand's rooftop pool area provides a luxurious setting with city views. The Sky Lounge at The Park Hotel offers a trendy rooftop bar with live music. The Glenburn Penthouse has a private rooftop terrace with panoramic river views. Some restaurants on Park Street offer rooftop seating. For a unique experience, the rooftop at the Indian Museum building offers heritage views of the city skyline.",
  },
  {
    question: "What are some unique proposal ideas in Kolkata?",
    answer:
      "A heritage tram ride through the city streets ending with a proposal at a pre-arranged spot is uniquely Kolkata. A private boat ride on the Hooghly River at sunset offers a romantic waterborne proposal. A proposal at the Marble Palace amid priceless art and antiques is unforgettable. A picnic at the Agri-Horticultural Garden surrounded by rare flowers is intimate. A proposal during a heritage walk through North Kolkata's colonial architecture combines culture with romance.",
  },
  {
    question: "How do I plan a proposal at Prinsep Ghat?",
    answer:
      "Visit on a weekday evening around 4:30-5:00 PM to secure a good spot before the sunset crowd arrives. The best proposal location is on the steps near the water's edge with Vidyasagar Setu in the background. Bring a small picnic setup with flowers and a cake. Hire a hidden photographer positioned on the upper walkway. After the proposal, walk along the riverfront or head to a nearby restaurant on Strand Road for a celebratory dinner.",
  },
  {
    question: "What is the best time of day to propose in Kolkata?",
    answer:
      "Sunset (4:30-5:30 PM in winter, 5:30-6:30 PM in summer) offers the most beautiful natural light and romantic atmosphere. Early morning (6:00-7:00 AM) at Rabindra Sarobar or the Maidan offers peace and solitude. Late evening (8:00-10:00 PM) at a rooftop restaurant or river cruise offers a sophisticated, city-lit ambiance. Avoid midday (11:00 AM-3:00 PM) when the sun is harsh and temperatures are highest.",
  },
  {
    question: "Are there any hidden gem proposal spots in Kolkata?",
    answer:
      "The Belgian Glass House at the Agri-Horticultural Society garden is a stunning Victorian glasshouse surrounded by rare plants. The Dutch Cemetery at Chinsurah offers a hauntingly beautiful heritage setting. The Cooch Behar Palace grounds, a short train ride from Kolkata, offer a royal setting. The Shyam Ray Temple at Bishnupur with its terracotta architecture is a unique cultural backdrop. The Belur Math gardens on the Hooghly River offer spiritual serenity.",
  },
  {
    question: "What should I consider when proposing during Kolkata's monsoon?",
    answer:
      "Monsoon (July-September) brings heavy rainfall, so always have a solid indoor backup plan. Luxury hotels with grand lobbies and indoor restaurants are ideal. The rain transforms the city's gardens into lush green spaces, and the Victoria Memorial looks stunning against dramatic monsoon clouds. Carry an umbrella and choose venues with covered walkways. The advantage is significantly fewer crowds and lower hotel rates — up to 40% off peak season prices.",
  },
  {
    question: "Can I arrange a photographer for a Kolkata proposal?",
    answer:
      "Yes, many professional photographers in Kolkata specialise in proposal and engagement photography. Hire a photographer who knows the city's best spots and lighting conditions. A hidden photographer with a zoom lens (70-200mm) can capture the surprise moment without being noticed. Budget ₹5,000-15,000 for a professional proposal photography package. Many photographers offer ring-holding services and can help coordinate the perfect moment. Book at least two weeks in advance.",
  },
  {
    question: "What are the best post-proposal celebration options in Kolkata?",
    answer:
      "Park Street offers the best concentration of celebratory dining options — from fine dining at Mocambo and Peter Cat to casual elegance at Flurys. The rooftop at The Park Hotel is perfect for post-proposal drinks. For a Bengali-themed celebration, book a table at Bhojohori Manna or 6 Ballygunge Place. The Oberoi Grand's Champagne Bar offers luxury celebration. For a quiet end to the evening, a late-night walk along the Hooghly River is deeply romantic.",
  },
  {
    question: "Is Kolkata safe for a surprise proposal?",
    answer:
      "Kolkata is generally safe for couples, especially at popular tourist spots and upscale venues. Stick to well-lit, populated areas for evening proposals. Prinsep Ghat, Park Street, and luxury hotels have good security. For garden proposals, visit during daylight hours or early evening. Avoid isolated areas after dark. Always keep your ring secure — use a zippered pocket or a dedicated ring box. Inform hotel or restaurant staff about your plan — they can help ensure everything goes smoothly.",
  },
];

// ── 25 Kolkata Proposal Locations ──────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── HERITAGE & ICONIC ──
  {
    title: "Victoria Memorial Gardens Sunset Proposal",
    location: "Victoria Memorial Hall, Queen's Way, Central Kolkata",
    category: "Heritage",
    bestTime: "4:00-5:30 PM (Oct-Feb) / 5:00-6:30 PM (Mar-Sep)",
    budget: "₹50 entry per person; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular with visitors",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "The Victoria Memorial is Kolkata's most iconic landmark, and its 64 acres of manicured gardens provide a stunning proposal setting. The white marble monument glows golden during sunset, creating a naturally romantic backdrop. The lush green lawns, fountains, and seasonal flower beds add colour and elegance. Proposing here feels timeless — the grandeur of the monument and the serenity of the gardens combine to create a moment that honours the city's romantic soul.",
    planningTips: [
      "Visit on a weekday for fewer crowds and more privacy",
      "The best spot is on the lawn facing the monument's main dome",
      "Arrive 30 minutes before sunset for the perfect golden hour light",
      "The gardens close at 5:30 PM in winter and 6:30 PM in summer — plan accordingly",
    ],
    photoOps: "White marble monument at golden hour, manicured gardens, fountains, seasonal flowers",
    difficulty: "Easy",
    nearbyCelebration: "Walk to Park Street for dinner at Mocambo or Peter Cat",
    editorsPick: true,
  },
  {
    title: "Prinsep Ghat Riverfront Romance",
    location: "Prinsep Ghat, Strand Road, Central Kolkata",
    category: "Heritage",
    bestTime: "4:30-6:00 PM",
    budget: "Free to visit; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Moderate — popular at sunset",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Prinsep Ghat is Kolkata's most romantic riverside destination. The Palladian-style monument, the wide steps leading to the Hooghly River, and the majestic Vidyasagar Setu bridge create a postcard-perfect setting. The sunset here is legendary — the sky turns shades of orange and pink, reflected in the river below. The gentle river breeze, the sound of water, and the distant city lights make this an unforgettable proposal location.",
    planningTips: [
      "Visit on a weekday for a quieter experience",
      "The steps near the water's edge offer the best photo backdrop with the bridge",
      "Arrive by 4:30 PM to secure a good spot before the sunset crowd",
      "Bring a small picnic blanket and flowers for a complete setup",
    ],
    photoOps: "Hooghly River sunset, Vidyasagar Setu bridge, Palladian monument, river reflections",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a Strand Road restaurant or head to Park Street",
    editorsPick: true,
  },
  {
    title: "Howrah Bridge Sunset Walk",
    location: "Howrah Bridge (Rabindra Setu), Hooghly River",
    category: "Heritage",
    bestTime: "5:00-6:30 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Low — very busy",
    crowd: "Weekdays: High | Weekends: Very High",
    whyItWorks: "Proposing on or near the iconic Howrah Bridge is a bold, unforgettable choice. The bridge is the soul of Kolkata — a cantilever masterpiece that has connected the city for over 80 years. The best approach is to propose from the Millennium Park side, where you get a panoramic view of the bridge against the sunset sky. The energy of the city flowing around you adds a unique vibrancy to the moment.",
    planningTips: [
      "Do not propose on the bridge itself — it's too crowded and noisy",
      "Use Millennium Park on Strand Road for the best view of the bridge",
      "Visit at sunset for the most dramatic lighting",
      "The bridge is beautifully lit at night — consider an evening proposal",
    ],
    photoOps: "Howrah Bridge at sunset, river view with boats, city skyline, evening bridge lights",
    difficulty: "Easy",
    nearbyCelebration: "Walk to Princep Ghat or take a taxi to Park Street for dinner",
  },
  {
    title: "St. Paul's Cathedral Garden Proposal",
    location: "St. Paul's Cathedral, Cathedral Road, Central Kolkata",
    category: "Heritage",
    bestTime: "3:00-5:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — quiet garden setting",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "St. Paul's Cathedral is one of Kolkata's most beautiful Gothic-style churches, set in peaceful gardens away from the city's chaos. The cathedral's towering spire, stained glass windows, and manicured lawns create a serene, almost European atmosphere. The garden benches under ancient trees offer quiet corners perfect for an intimate proposal. The late afternoon light filtering through the trees creates a magical, dappled effect.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The garden benches on the southern side offer the quietest spots",
      "Combine with a visit to the nearby Victoria Memorial for a full afternoon",
      "The cathedral interior is also stunning — consider a quiet moment inside",
    ],
    photoOps: "Gothic cathedral spire, manicured gardens, stained glass windows, tree-filtered light",
    difficulty: "Easy",
    nearbyCelebration: "Walk to Park Street for dinner or tea at Flurys",
  },

  // ── LUXURY HOTELS ──
  {
    title: "The Oberoi Grand Rooftop Proposal",
    location: "The Oberoi Grand, Chowringhee Road, Central Kolkata",
    category: "Luxury Hotel",
    bestTime: "5:30-7:00 PM",
    budget: "₹12,000-35,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (hotel setting)",
    crowd: "Low on weekdays",
    whyItWorks: "The Oberoi Grand is Kolkata's grand dame of luxury hotels, a colonial-era masterpiece on Chowringhee Road. The rooftop pool area offers stunning views of the city skyline, and the hotel's 'Romantic Rendezvous' package includes a private dinner with flower decorations, a photographer, and a celebratory cake. The blend of old-world charm and modern luxury creates an atmosphere of timeless elegance perfect for a proposal.",
    planningTips: [
      "Book the 'Romantic Rendezvous' package at least 2 weeks in advance",
      "The rooftop pool area at sunset is the most photogenic spot",
      "Consider staying overnight for a complete luxury experience",
      "The hotel's Champagne Bar is perfect for pre-proposal drinks",
    ],
    photoOps: "Rooftop pool with city views, colonial architecture, elegant dining setup",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Oberoi Grand — Threesixty° restaurant or the Champagne Bar",
    editorsPick: true,
  },
  {
    title: "ITC Sonar Bangla River View Proposal",
    location: "ITC Sonar Bangla, JBS Haldane Avenue, South Kolkata",
    category: "Luxury Hotel",
    bestTime: "5:30-7:00 PM",
    budget: "₹10,000-30,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (resort setting)",
    crowd: "Low on weekdays",
    whyItWorks: "ITC Sonar Bangla is Kolkata's premier luxury resort, set on 10 acres of landscaped gardens along the Hooghly River. The hotel's stunning architecture blends Bengali heritage with contemporary luxury. The river-view suites offer private balconies overlooking the water, and the 'Celebration of Love' package includes a private dinner by the river, flower decorations, and a dedicated butler. The spa offers pre-proposal relaxation with traditional Bengali treatments.",
    planningTips: [
      "Book the 'Celebration of Love' package at least 2 weeks in advance",
      "The river-view terrace at sunset is the best spot",
      "The spa offers couple treatments for pre-proposal relaxation",
      "The hotel's Bengali restaurant, Bhojohori Manna, offers authentic local cuisine",
    ],
    photoOps: "River-view terrace, landscaped gardens, Bengali heritage architecture, sunset over the Hooghly",
    difficulty: "Easy",
    nearbyCelebration: "Already at ITC Sonar Bangla — The Riverside or the spa",
  },
  {
    title: "The Glenburn Penthouse River Suite",
    location: "The Glenburn Penthouse, BBD Bagh, Central Kolkata",
    category: "Luxury Hotel",
    bestTime: "5:00-7:00 PM",
    budget: "₹15,000-40,000 for suite and setup",
    budgetLabel: "High",
    privacy: "Very High — private penthouse",
    crowd: "Private — just the two of you",
    whyItWorks: "The Glenburn Penthouse is Kolkata's most exclusive boutique accommodation, offering a private penthouse with panoramic views of the Hooghly River and the Howrah Bridge. The private terrace is perfect for an intimate proposal with the entire city as your backdrop. The colonial-era building has been restored to its former glory, with antique furniture, four-poster beds, and a private butler. This is the ultimate private luxury proposal in Kolkata.",
    planningTips: [
      "Book well in advance — the penthouse has only one suite",
      "The private terrace at sunset offers the best views",
      "The butler can arrange flowers, champagne, and a private dinner",
      "Combine with a heritage walk through BBD Bagh for a full experience",
    ],
    photoOps: "Panoramic river view from private terrace, Howrah Bridge vista, colonial architecture",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Glenburn — private dinner on the terrace",
  },
  {
    title: "Raajkutir Heritage Mansion Proposal",
    location: "Raajkutir by Hyatt Regency, Jessore Road, North Kolkata",
    category: "Luxury Hotel",
    bestTime: "5:00-7:00 PM",
    budget: "₹8,000-25,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (heritage property)",
    crowd: "Low on weekdays",
    whyItWorks: "Raajkutir is a restored 19th-century Bengali zamindar mansion transformed into a luxury boutique hotel. The property's stunning architecture — with ornate verandas, courtyards, and a grand staircase — transports you to Kolkata's royal past. The garden area with its ancient banyan tree and fairy lights creates a magical evening setting. Proposing here feels like stepping into a period romance film.",
    planningTips: [
      "Book a private dinner in the courtyard garden",
      "The veranda area with fairy lights is the most romantic spot",
      "Explore the property's heritage architecture before the proposal",
      "The hotel can arrange a traditional Bengali music performance",
    ],
    photoOps: "Heritage mansion architecture, courtyard with fairy lights, ornate verandas, banyan tree garden",
    difficulty: "Easy",
    nearbyCelebration: "Already at Raajkutir — the mansion's fine dining restaurant",
  },

  // ── GARDENS & PARKS ──
  {
    title: "Eco Park Japanese Garden Proposal",
    location: "Eco Park, New Town, Rajarhat, North-East Kolkata",
    category: "Garden",
    bestTime: "3:00-5:30 PM",
    budget: "₹50 entry per person; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "High — quiet corners available",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Eco Park is Kolkata's largest urban park, spread over 480 acres with themed gardens, a lake, and walking trails. The Japanese Garden section is particularly romantic, with a traditional wooden bridge, koi pond, and carefully pruned bonsai trees. The peace and tranquillity here feel worlds away from the city. The lake offers paddle boating, and the sunset over the water is beautiful. The sheer variety of settings means you can find a private corner that feels like your own secret garden.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The Japanese Garden near the lake is the most romantic spot",
      "The park has several photogenic bridges and water features",
      "Combine with a visit to the nearby Eco Urban Village for dinner",
    ],
    photoOps: "Japanese garden with wooden bridge, koi pond, lake sunset, themed gardens",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at Eco Urban Village or a New Town restaurant",
    editorsPick: true,
  },
  {
    title: "Rabindra Sarobar Lakeside Proposal",
    location: "Rabindra Sarobar, Southern Avenue, South Kolkata",
    category: "Garden",
    bestTime: "6:00-7:00 AM or 4:00-5:30 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — early morning or weekday",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Rabindra Sarobar is Kolkata's most beloved urban lake, surrounded by lush greenery and walking paths. The early morning mist over the lake, the sound of birds, and the peaceful atmosphere create a deeply romantic setting. The lake's walking trail offers several secluded benches with beautiful water views. The late afternoon light filtering through the trees creates a golden glow that's perfect for photos. This is Kolkata's answer to a natural escape within the city.",
    planningTips: [
      "Visit at dawn (6:00-7:00 AM) for the most peaceful experience",
      "The benches on the eastern side offer the best lake views",
      "Weekday mornings are nearly empty",
      "Combine with breakfast at a nearby Southern Avenue café",
    ],
    photoOps: "Lake reflections at dawn, tree-lined walking paths, golden hour light through foliage",
    difficulty: "Easy",
    nearbyCelebration: "Breakfast at Flurys on Southern Avenue or a nearby café",
  },
  {
    title: "Agri-Horticultural Garden Glasshouse Proposal",
    location: "Agri-Horticultural Society of India, Alipore Road, South Kolkata",
    category: "Garden",
    bestTime: "3:00-5:00 PM",
    budget: "₹50 entry per person; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — hidden gem",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "The Agri-Horticultural Society of India garden is one of Kolkata's best-kept secrets — a 19th-century botanical garden with rare plants, a stunning Victorian glasshouse, and quiet corners that feel untouched by time. The Belgian Glass House, a beautiful wrought-iron and glass structure, is a unique proposal backdrop. The garden's peaceful atmosphere, with only birdsong and rustling leaves, creates an intimate setting that feels like a private estate.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The Belgian Glass House is the most photogenic spot",
      "The garden has several secluded benches under ancient trees",
      "Combine with a visit to the nearby Alipore Zoo or National Library",
    ],
    photoOps: "Victorian glasshouse, rare plants and flowers, secluded garden benches, wrought-iron architecture",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a restaurant on Alipore Road or head to Park Street",
  },
  {
    title: "Maidan Picnic Proposal",
    location: "Maidan, Central Kolkata (near Race Course)",
    category: "Garden",
    bestTime: "4:00-6:00 PM",
    budget: "Free; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Moderate — open space",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Maidan is Kolkata's vast urban park, stretching from the Victoria Memorial to the Hooghly River. The open green spaces, ancient trees, and views of the city's iconic buildings create a unique urban-nature blend. A picnic proposal here — with a basket of your partner's favourite foods, a blanket, and flowers — is simple, heartfelt, and deeply personal. The freedom of the open space and the city's energy in the background make this a proposal that feels both intimate and connected to Kolkata's soul.",
    planningTips: [
      "Choose a spot near the Race Course for the best views of the skyline",
      "Bring a picnic basket with your partner's favourite foods",
      "Visit on a weekday for more privacy",
      "The late afternoon light is perfect for photos",
    ],
    photoOps: "Open green space with city skyline, picnic setup, ancient trees, golden hour light",
    difficulty: "Easy",
    nearbyCelebration: "Walk to Park Street for dinner or tea at Flurys",
  },

  // ── RIVERSIDE ──
  {
    title: "Millennium Park Riverfront Walk",
    location: "Millennium Park, Strand Road, Central Kolkata",
    category: "Riverfront",
    bestTime: "4:30-6:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular walkway",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Millennium Park is a beautifully maintained riverfront promenade along the Hooghly River, offering stunning views of the Howrah Bridge and the Vidyasagar Setu. The wide walkway, fountains, and landscaped gardens create a romantic setting for an evening stroll that culminates in a proposal. The park's location offers the best panoramic view of both bridges, and the sunset reflected on the river is spectacular. The sound of the water and the gentle breeze make this a naturally romantic spot.",
    planningTips: [
      "Visit on a weekday for a quieter experience",
      "The central fountain area offers the best photo backdrop",
      "Arrive by 4:30 PM to enjoy the full sunset experience",
      "Combine with a visit to Prinsep Ghat, a short walk away",
    ],
    photoOps: "Howrah Bridge view, Vidyasagar Setu, riverfront fountains, sunset over the Hooghly",
    difficulty: "Easy",
    nearbyCelebration: "Walk to Prinsep Ghat or take a taxi to Park Street for dinner",
  },
  {
    title: "Hooghly River Sunset Cruise",
    location: "Departing from Millennium Park Jetty, Strand Road",
    category: "Riverfront",
    bestTime: "4:30-6:30 PM",
    budget: "₹5,000-20,000 for private charter",
    budgetLabel: "Medium-High",
    privacy: "High (private charter)",
    crowd: "Private — just the two of you",
    whyItWorks: "A private sunset cruise on the Hooghly River is one of the most romantic experiences Kolkata offers. The gentle rocking of the boat, the cool river breeze, and the golden sunset reflecting on the water create an atmosphere of pure romance. From the river, you see Kolkata from a completely different perspective — the Howrah Bridge, the ghats, the city skyline. A private charter means no crowds, just the two of you and the open river.",
    planningTips: [
      "Book a private charter for maximum romance and privacy",
      "The best time is 4:30-6:30 PM to catch the full sunset",
      "Ask the operator to arrange flowers, cake, and a photographer",
      "Some cruises offer dinner packages — book in advance",
    ],
    photoOps: "Sunset over the Hooghly, Howrah Bridge from the river, city skyline, private boat with decorations",
    difficulty: "Easy",
    nearbyCelebration: "Already on the cruise — celebrate with dinner on board",
    editorsPick: true,
  },
  {
    title: "Belur Math Riverside Serenity",
    location: "Belur Math, Belur, Howrah District (30 min from Kolkata)",
    category: "Riverfront",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — spiritual setting",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Belur Math, the headquarters of the Ramakrishna Mission, sits on the western bank of the Hooghly River. The temple's unique architecture — blending Hindu, Christian, and Islamic styles — is set in peaceful gardens overlooking the river. The riverside promenade offers stunning sunset views, and the spiritual atmosphere adds a sense of depth and meaning to the proposal. The calm, meditative environment is perfect for a thoughtful, heartfelt moment.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The riverside promenade offers the best sunset views",
      "Dress modestly — this is a religious site",
      "Combine with a visit to the nearby Dakshineswar Temple",
    ],
    photoOps: "Temple architecture by the river, Hooghly River sunset, peaceful garden setting",
    difficulty: "Easy",
    nearbyCelebration: "Drive back to Kolkata for dinner at a Park Street restaurant",
  },

  // ── ROOFTOPS & DINING ──
  {
    title: "Sky Lounge Rooftop Proposal",
    location: "The Park Hotel, 17 Park Street, Central Kolkata",
    category: "Rooftop",
    bestTime: "6:00-8:00 PM",
    budget: "₹3,000-8,000 per person",
    budgetLabel: "Medium-High",
    privacy: "Moderate — popular rooftop bar",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "The Sky Lounge at The Park Hotel is Kolkata's most iconic rooftop bar, offering panoramic views of the city skyline. The open-air setting with comfortable seating, ambient lighting, and live music creates a sophisticated atmosphere. Proposing here as the city lights begin to twinkle below is pure magic. The mix of cool evening breeze, good music, and the energy of Park Street below makes this a vibrant, memorable proposal setting.",
    planningTips: [
      "Book a table at least a week in advance — especially for weekend evenings",
      "Request a table on the edge for the best city views",
      "Inform the staff about your proposal — they can arrange a special dessert",
      "Visit on a weekday for a quieter experience",
    ],
    photoOps: "Panoramic city skyline, rooftop bar with ambient lighting, Park Street views at night",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Park Hotel — dinner at the hotel or walk along Park Street",
  },
  {
    title: "Mocambo Fine Dining Proposal",
    location: "Mocambo Restaurant, 25B Park Street, Central Kolkata",
    category: "Dining",
    bestTime: "7:00-9:00 PM",
    budget: "₹2,500-6,000 per person",
    budgetLabel: "Medium",
    privacy: "Moderate — popular restaurant",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Mocambo is a Park Street institution, serving classic Continental and Indian cuisine since 1956. The restaurant's old-world charm — with its wood-panelled walls, soft lighting, and attentive service — creates a timeless romantic atmosphere. The signature dishes like Devilled Crab and Chicken a la Kiev are legendary. Proposing here feels like stepping into a classic romance film, with the warmth of Kolkata's most beloved restaurant wrapping around you.",
    planningTips: [
      "Book a table at least a week in advance",
      "Request a quiet corner table for more privacy",
      "Inform the restaurant about your proposal — they can arrange a special dessert",
      "The Chicken a la Kiev is a must-try for a celebratory dinner",
    ],
    photoOps: "Wood-panelled interior, classic restaurant ambiance, candlelit table setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Mocambo — enjoy the full dining experience",
  },
  {
    title: "Peter Cat Candlelight Dinner",
    location: "Peter Cat Restaurant, 18B Park Street, Central Kolkata",
    category: "Dining",
    bestTime: "7:00-9:00 PM",
    budget: "₹2,000-5,000 per person",
    budgetLabel: "Medium",
    privacy: "Moderate — popular restaurant",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Peter Cat is another Park Street legend, famous for its Chelo Kebabs and romantic ambiance. The restaurant's warm, dimly lit interior with stained glass and wood accents creates an intimate setting. The sizzling platters add a theatrical element to the dining experience. Proposing here, surrounded by the buzz of happy diners and the aroma of sizzling kebabs, is a celebration of Kolkata's vibrant food culture.",
    planningTips: [
      "Book a table at least a week in advance",
      "Request a booth for more privacy",
      "The Chelo Kebab is the signature dish — perfect for a celebratory meal",
      "Inform the restaurant about your proposal for a special touch",
    ],
    photoOps: "Warm restaurant interior, stained glass details, sizzling platter presentation",
    difficulty: "Easy",
    nearbyCelebration: "Already at Peter Cat — enjoy the full dining experience",
  },
  {
    title: "Flurys Tea Room Proposal",
    location: "Flurys, 18 Park Street, Central Kolkata",
    category: "Dining",
    bestTime: "4:00-6:00 PM",
    budget: "₹1,500-4,000 per person",
    budgetLabel: "Medium",
    privacy: "Moderate — popular tea room",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Flurys is a Kolkata institution — a Swiss-style tea room that has been serving pastries, chocolates, and afternoon tea since 1927. The art deco interior with its marble floors, chandeliers, and glass display cases creates an elegant, old-world atmosphere. Proposing over afternoon tea — with delicate pastries, fine tea, and the timeless elegance of Flurys — is sophisticated, romantic, and uniquely Kolkata.",
    planningTips: [
      "Visit on a weekday afternoon for a quieter experience",
      "The afternoon tea set is perfect for a proposal setting",
      "Request a table in the main room for the full Flurys experience",
      "The chocolate éclairs are legendary — order them for the celebration",
    ],
    photoOps: "Art deco interior, elegant tea setting, pastry display, classic Kolkata ambiance",
    difficulty: "Easy",
    nearbyCelebration: "Already at Flurys — enjoy afternoon tea and pastries",
  },

  // ── HIDDEN GEMS ──
  {
    title: "Marble Palace Art & Antiques Proposal",
    location: "Marble Palace, 46 Muktaram Babu Street, North Kolkata",
    category: "Hidden Gem",
    bestTime: "10:00 AM - 2:00 PM (closed Mon & Thu)",
    budget: "Free entry (permit required); setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — limited visitors",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Marble Palace is one of Kolkata's most extraordinary hidden treasures — a 19th-century mansion filled with priceless art, marble sculptures, and antiques. The palace's grand halls, marble floors, and stunning collection of paintings by Rubens and Reynolds create a setting of unparalleled elegance. The garden courtyard with its fountains and statues is a beautiful spot for a proposal. This is a proposal for art lovers and history enthusiasts who appreciate beauty and rarity.",
    planningTips: [
      "Obtain a free permit from the West Bengal Tourism office in advance",
      "Visit on a weekday for the most private experience",
      "The garden courtyard is the best spot for a proposal",
      "Photography inside the palace is restricted — check with the guide",
    ],
    photoOps: "Marble sculptures, grand halls, garden courtyard with fountains, antique collections",
    difficulty: "Easy (permit required)",
    nearbyCelebration: "Explore North Kolkata's street food or head to a nearby restaurant",
  },
  {
    title: "College Street Coffee House Proposal",
    location: "Indian Coffee House, College Street, North Kolkata",
    category: "Hidden Gem",
    bestTime: "4:00-6:00 PM",
    budget: "Under ₹500",
    budgetLabel: "Low",
    privacy: "Low — bustling café",
    crowd: "Weekdays: High | Weekends: Very High",
    whyItWorks: "The Indian Coffee House on College Street is a Kolkata icon — a heritage café where intellectuals, artists, and students have gathered for decades. The high ceilings, ceiling fans, and worn wooden furniture create a nostalgic, bohemian atmosphere. Proposing here is unconventional and charming — a nod to Kolkata's intellectual soul. The simplicity and authenticity of the setting make the proposal feel genuine and heartfelt, stripped of all pretence.",
    planningTips: [
      "Visit on a weekday afternoon for slightly fewer crowds",
      "The upstairs section is quieter than the ground floor",
      "Keep it simple — the charm is in the authenticity",
      "Combine with a walk through College Street's book markets",
    ],
    photoOps: "Heritage café interior, high ceilings with fans, vintage ambiance, College Street bustle",
    difficulty: "Easy",
    nearbyCelebration: "Walk through College Street book market or head to a nearby restaurant",
  },
  {
    title: "Dakshineswar Temple Riverside Garden",
    location: "Dakshineswar Kali Temple, Dakshineswar, North 24 Parganas",
    category: "Hidden Gem",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — spiritual site",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Dakshineswar Temple, located on the eastern bank of the Hooghly River, is one of Kolkata's most revered spiritual sites. The temple complex includes twelve Shiva temples, a large courtyard, and beautiful gardens overlooking the river. The riverside ghat offers stunning sunset views, and the spiritual atmosphere adds depth and meaning to the proposal. The temple's connection to Ramakrishna and Vivekananda gives the location a profound cultural significance.",
    planningTips: [
      "Visit on a weekday for fewer crowds",
      "The riverside ghat area offers the best sunset views",
      "Dress modestly — this is an active religious site",
      "Combine with a visit to Belur Math across the river",
    ],
    photoOps: "Temple architecture by the river, Hooghly River sunset, traditional Bengali temple design",
    difficulty: "Easy",
    nearbyCelebration: "Drive back to Kolkata for dinner or visit a local restaurant",
  },
  {
    title: "Bishnupur Terracotta Temple Proposal",
    location: "Bishnupur, Bankura District (3 hours from Kolkata)",
    category: "Hidden Gem",
    bestTime: "8:00 AM - 4:00 PM (Oct-Feb)",
    budget: "₹2,000-5,000 for travel and entry",
    budgetLabel: "Medium",
    privacy: "Very High — off the beaten path",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Bishnupur is a heritage town famous for its stunning terracotta temples built by the Malla kings in the 17th-18th centuries. The intricate terracotta panels depicting scenes from the Ramayana and Mahabharata are breathtaking. The Jorbangla Temple and Rasmancha are particularly beautiful. Proposing here, surrounded by centuries of art and history, is a deeply meaningful experience for couples who appreciate culture, history, and off-the-beaten-path adventures.",
    planningTips: [
      "Take the early morning train from Howrah to Bishnupur (2.5 hours)",
      "Visit on a weekday for near-complete privacy",
      "The Jorbangla Temple is the most photogenic spot",
      "Hire a local guide to learn about the temple's history",
    ],
    photoOps: "Terracotta temple architecture, intricate carvings, heritage temple complex, rural Bengal landscape",
    difficulty: "Moderate (day trip required)",
    nearbyCelebration: "Lunch at a local Bengali restaurant in Bishnupur",
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Heritage Tram Ride Proposal",
    location: "Tram route from Esplanade to Shyambazar, Central/North Kolkata",
    category: "Unique Experience",
    bestTime: "4:00-6:00 PM",
    budget: "₹50-100 for tram tickets; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Low — public transport",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Kolkata is the only city in India with a functioning tram network, and a heritage tram ride is a uniquely romantic Kolkata experience. The slow, rhythmic clatter of the tram, the breeze through the open windows, and the passing views of colonial-era buildings create a nostalgic, cinematic atmosphere. Propose at a pre-arranged stop where a friend or photographer is waiting to capture the moment as you step off the tram, or simply propose during the ride for an intimate, spontaneous feel.",
    planningTips: [
      "Take the heritage tram from Esplanade to Shyambazar for the most scenic route",
      "Choose a less crowded time — weekday afternoons are best",
      "Arrange a photographer at a pre-planned stop",
      "The tram windows offer beautiful photo opportunities of passing architecture",
    ],
    photoOps: "Heritage tram interior, passing colonial architecture, candid tram ride moments",
    difficulty: "Easy",
    nearbyCelebration: "Explore Shyambazar's street food or head to a nearby restaurant",
    editorsPick: true,
  },
  {
    title: "Science City Planetarium Proposal",
    location: "Science City, JBS Haldane Avenue, East Kolkata",
    category: "Unique Experience",
    bestTime: "6:00-8:00 PM (evening show)",
    budget: "₹500-2,000 for tickets and setup",
    budgetLabel: "Low",
    privacy: "High — dark planetarium",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Science City planetarium offers a unique and dramatic proposal setting. During a star show, when the dome is filled with projected constellations and the narrator speaks of the infinite universe, you can quietly take out the ring. The cosmic backdrop — stars, galaxies, and nebulae — creates a setting that's both intimate and grand. Proposing under a sky full of stars, even an artificial one, is deeply romantic and symbolic.",
    planningTips: [
      "Book tickets for the evening star show in advance",
      "Choose a show about constellations or the cosmos for the best atmosphere",
      "Propose during the show when the dome is dark and the stars are projected",
      "The element of surprise is high — your partner won't expect it",
    ],
    photoOps: "Planetarium dome exterior, cosmic projections (if permitted), Science City architecture",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a restaurant in East Kolkata or head to Park Street",
  },
  {
    title: "Nicco Park Amusement Proposal",
    location: "Nicco Park, Jheel Meel, Sector IV, Salt Lake, North-East Kolkata",
    category: "Unique Experience",
    bestTime: "3:00-7:00 PM",
    budget: "₹1,000-3,000 for entry and rides",
    budgetLabel: "Low-Medium",
    privacy: "Low — public amusement park",
    crowd: "Weekdays: Low | Weekends: High",
    whyItWorks: "Nicco Park, Kolkata's premier amusement park, offers a fun, lighthearted proposal setting. The joy and excitement of the rides create a natural high that makes the proposal moment even more emotional. Propose after a fun ride when you're both laughing and feeling carefree. The park's lake area with paddle boats offers a quieter, more romantic alternative. This is perfect for couples who share a playful, adventurous spirit.",
    planningTips: [
      "Visit on a weekday for shorter queues and fewer crowds",
      "Propose after a fun ride for maximum emotional impact",
      "The lake area with paddle boats offers a quieter alternative",
      "Keep the ring secure — avoid water rides after the proposal",
    ],
    photoOps: "Amusement park atmosphere, lake with paddle boats, candid fun moments on rides",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a Salt Lake restaurant or head to New Town",
  },
  {
    title: "South City Mall Rooftop Cinema Proposal",
    location: "South City Mall, Prince Anwar Shah Road, South Kolkata",
    category: "Unique Experience",
    bestTime: "7:00-9:00 PM",
    budget: "₹2,000-5,000 for tickets and dinner",
    budgetLabel: "Medium",
    privacy: "Moderate — mall setting",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "South City Mall's rooftop area offers a unique urban proposal setting. The open-air food court with city views, combined with the multiplex cinema, creates a modern date-night experience. Propose after a movie — the emotional connection from the film adds to the moment. The rooftop area at night, with city lights twinkling below, provides a surprisingly romantic backdrop for a proposal that feels contemporary and city-savvy.",
    planningTips: [
      "Book movie tickets in advance for a show that ends around sunset",
      "The rooftop food court area offers the best city views",
      "Propose after the movie when emotions are heightened",
      "Combine with dinner at one of the mall's restaurants",
    ],
    photoOps: "Rooftop city views, modern mall architecture, evening city lights",
    difficulty: "Easy",
    nearbyCelebration: "Already at South City Mall — dinner at the rooftop food court",
  },

  // ── PRIVATE RESORTS ──
  {
    title: "The Rajbari Bawali Heritage Resort",
    location: "The Rajbari Bawali, Bawali, South 24 Parganas (1 hour from Kolkata)",
    category: "Private Resort",
    bestTime: "4:00-7:00 PM",
    budget: "₹8,000-20,000 per night",
    budgetLabel: "Medium-High",
    privacy: "Very High — heritage resort",
    crowd: "Low on weekdays",
    whyItWorks: "The Rajbari Bawali is a restored 18th-century zamindar's palace turned heritage resort, located just outside Kolkata. The property's stunning architecture — with ornate pillars, courtyards, and a grand Durbar Hall — transports you to Bengal's royal past. The pool area surrounded by palm trees and the lush gardens create a resort-like atmosphere. Proposing here feels like a private royal affair, with the staff catering to your every need.",
    planningTips: [
      "Book a weekend stay for the full experience",
      "The Durbar Hall or the pool area at sunset are the best spots",
      "The resort can arrange a private Bengali dinner under the stars",
      "Explore the surrounding village for a complete cultural experience",
    ],
    photoOps: "Heritage palace architecture, pool with palm trees, Durbar Hall, sunset over the gardens",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Rajbari — private dinner in the courtyard",
  },
  {
    title: "The Bengal Pavilion Riverside Resort",
    location: "The Bengal Pavilion, Raichak, South 24 Parganas (1.5 hours from Kolkata)",
    category: "Private Resort",
    bestTime: "4:00-6:30 PM",
    budget: "₹6,000-15,000 per night",
    budgetLabel: "Medium-High",
    privacy: "Very High — riverside resort",
    crowd: "Low on weekdays",
    whyItWorks: "The Bengal Pavilion is a boutique riverside resort on the banks of the Hooghly River, offering a peaceful escape from the city. The resort's colonial-style bungalows, lush gardens, and river-facing deck create a romantic setting. The sunset over the river from the deck is spectacular, and the resort's private dining options allow for an intimate proposal dinner. The sound of the river and the rustling of palm leaves create a natural soundtrack for your special moment.",
    planningTips: [
      "Book a river-view cottage for the best experience",
      "The river-facing deck at sunset is the best proposal spot",
      "The resort can arrange a private dinner by the river",
      "Combine with a boat ride on the Hooghly for a full experience",
    ],
    photoOps: "River-facing deck, colonial-style bungalows, Hooghly River sunset, lush gardens",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Bengal Pavilion — private dinner by the river",
  },
];

// ── Editor's Top Picks ──────────────────────────────────────────────────────

const editorPicks: ProposalLocation[] = proposalLocations.filter((loc) => loc.editorsPick);

// ── Internal Links ──────────────────────────────────────────────────────────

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
  { label: "Love Letters", href: "/love-letters" },
  { label: "Date Ideas", href: "/love-tools/couple-bucket-list-generator" },
  { label: "Love Calculator", href: "/love-games/love-calculator" },
  { label: "Relationship Compatibility Test", href: "/love-tools/relationship-compatibility-test" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "why-kolkata", label: "Why Kolkata" },
  { id: "editors-picks", label: "Editor's Top 5 Picks" },
  { id: "comparison-table", label: "Comparison Table" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "proposal-ideas", label: "25 Best Kolkata Proposal Ideas" },
  { id: "luxury-ideas", label: "Luxury Proposal Ideas" },
  { id: "budget-ideas", label: "Budget Proposal Ideas" },
  { id: "garden-ideas", label: "Garden Proposal Ideas" },
  { id: "riverfront-ideas", label: "Riverfront Proposal Ideas" },
  { id: "photography-tips", label: "Photography Tips" },
  { id: "planning-checklist", label: "Proposal Planning Checklist" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "heritage", label: "Heritage & Iconic" },
  { id: "luxury", label: "Luxury Hotels" },
  { id: "garden", label: "Gardens & Parks" },
  { id: "riverfront", label: "Riverfront" },
  { id: "rooftop", label: "Rooftops & Dining" },
  { id: "hidden", label: "Hidden Gems" },
  { id: "unique", label: "Unique Experiences" },
  { id: "resort", label: "Private Resorts" },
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
      caption: "Kolkata proposal ideas — romantic sunset at Victoria Memorial with gardens in bloom",
      description: "Victoria Memorial Hall at sunset with manicured gardens and golden light — romantic proposal backdrop in Kolkata",
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading", "#time-heading"],
      xpath: ["//*[@id='qa-heading']", "//*[@id='quick-answer']//p", "//*[@id='facts-heading']", "//*[@id='time-heading']"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "25 Best Kolkata Proposal Ideas (2026) — Romantic Places, Hotels & Hidden Gems",
      description:
        "Planning to propose in Kolkata? Discover 25 romantic proposal places including Victoria Memorial, Prinsep Ghat, luxury hotels, hidden gems, budgets, sunset tips and planning advice.",
      isPartOf: { "@id": "https://www.myloveverse.com/#website" },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      lastReviewed: REVIEWED_DATE,
      breadcrumb: { "@id": `${CANONICAL_URL}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
        { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
        { "@type": "ListItem", position: 3, name: "Kolkata Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "25 Best Kolkata Proposal Ideas (2026) — Romantic Places, Hotels & Hidden Gems",
      description:
        "Planning to propose in Kolkata? Discover 25 romantic proposal places including Victoria Memorial, Prinsep Ghat, luxury hotels, hidden gems, budgets, sunset tips and planning advice.",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
      publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      wordCount: "4350",
      inLanguage: "en-IN",
      mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL_URL },
      about: [
        { "@type": "Place", name: "Kolkata" },
        { "@type": "Thing", name: "Marriage Proposal" },
      ],
      mentions: [
        { "@type": "Place", name: "Victoria Memorial" },
        { "@type": "Place", name: "Prinsep Ghat" },
        { "@type": "Place", name: "Eco Park" },
      ],
      audience: { "@type": "Audience", audienceType: "Couples" },
    },
    {
      "@type": "FAQPage",
      dateModified: MODIFIED_DATE,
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
      name: "25 Best Kolkata Proposal Ideas (2026) — Romantic Places, Hotels & Hidden Gems",
      description:
        "Planning to propose in Kolkata? Discover 25 romantic proposal places including Victoria Memorial, Prinsep Ghat, luxury hotels, hidden gems, budgets, sunset tips and planning advice.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in Kolkata",
      description: "A step-by-step guide to planning the perfect proposal in Kolkata.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose the Ring", text: "Select a ring that matches your partner's style. Allow 2-4 weeks for custom rings." },
        { "@type": "HowToStep", position: 2, name: "Select the Location", text: "Choose from 25 Kolkata proposal locations based on your budget, privacy needs, and your partner's preferences." },
        { "@type": "HowToStep", position: 3, name: "Arrange Flowers", text: "Order flowers from a local florist. Roses, orchids, or marigolds — choose your partner's favourite." },
        { "@type": "HowToStep", position: 4, name: "Book the Restaurant", text: "Reserve a table at a Park Street restaurant or luxury hotel. Inform them about your proposal." },
        { "@type": "HowToStep", position: 5, name: "Check the Weather", text: "Kolkata weather can be unpredictable. Have a backup indoor plan, especially during monsoon." },
        { "@type": "HowToStep", position: 6, name: "Arrange Transportation", text: "Book a taxi or private car for the day. Kolkata traffic can be heavy — plan extra time." },
        { "@type": "HowToStep", position: 7, name: "Time the Sunset", text: "Check sunset timings for your proposal date. Arrive 30 minutes early for the best light." },
        { "@type": "HowToStep", position: 8, name: "Plan the Music", text: "Create a playlist of your songs. A portable speaker can set the mood." },
        { "@type": "HowToStep", position: 9, name: "Hire a Photographer", text: "Book a hidden photographer to capture the surprise moment. Budget ₹5,000-15,000." },
        { "@type": "HowToStep", position: 10, name: "Prepare a Backup Plan", text: "Have an alternative indoor location ready in case of rain or unexpected closures." },
      ],
    },
    {
      "@type": "Place",
      name: "Kolkata",
      geo: { "@type": "GeoCoordinates", latitude: "22.5726", longitude: "88.3639" },
    },
    {
      "@type": "TouristDestination",
      name: "Kolkata",
      description: "Kolkata, the cultural capital of India, offers a unique blend of colonial heritage, riverfront romance, and modern luxury for marriage proposals.",
      touristType: "Romantic Couples",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
    },
  ],
};

// ── Helper: get locations by category ─────────────────────────────────────

function getLocationsByCategory(categoryId: string): ProposalLocation[] {
  const categoryMap: Record<string, string[]> = {
    heritage: ["Heritage"],
    luxury: ["Luxury Hotel"],
    garden: ["Garden"],
    riverfront: ["Riverfront"],
    rooftop: ["Rooftop", "Dining"],
    hidden: ["Hidden Gem"],
    unique: ["Unique Experience"],
    resort: ["Private Resort"],
  };
  const categories = categoryMap[categoryId] || [];
  return proposalLocations.filter((loc) => categories.includes(loc.category));
}

// ── Component ──────────────────────────────────────────────────────────────

export default function KolkataProposalIdeasPage() {
  return (
    <>
      <Script id="kolkata-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 0) }} />

      <section className="min-h-screen bg-white" aria-label="Kolkata Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage
            src={HERO_IMAGE}
            alt="Victoria Memorial Hall at sunset with manicured gardens and golden light — romantic proposal destination in Kolkata"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          />
          <span className="sr-only" role="img" aria-label="Victoria Memorial Hall at sunset with manicured gardens and golden light — romantic proposal backdrop in Kolkata"></span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-1">
              <p className="text-[10px] text-white/40 text-right">Victoria Memorial Hall at sunset — romantic proposal backdrop in Kolkata</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span>Kolkata</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  {READING_TIME} min read
                </span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                25 Best Kolkata Proposal Ideas (2026)
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From Victoria Memorial gardens and Prinsep Ghat sunsets to luxury hotels and hidden gems — your perfect Kolkata proposal starts here.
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
                  What Are the Best Kolkata Proposal Ideas?
                </h2>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Kolkata proposal ideas</strong> combine the city's heritage charm with thoughtful planning. For a <strong>romantic heritage proposal</strong>, Victoria Memorial gardens at sunset or Prinsep Ghat with the Hooghly River backdrop are top choices. <strong>Luxury proposals</strong> shine at The Oberoi Grand's rooftop or ITC Sonar Bangla's river-view terrace. <strong>Unique proposals</strong> include a heritage tram ride or a private Hooghly River sunset cruise. Budget-friendly options include Rabindra Sarobar at dawn or a picnic at the Maidan. The best time is November to February for pleasant weather, but the city's gardens are beautiful year-round. Every location in this guide includes budget information, planning tips, and photography advice to help you create the perfect moment.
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
                    <span className="text-[12px] text-[#4a4a4a]/60">25 Handpicked Places</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-green-600 font-medium">Budget ₹0–₹40,000+</span>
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
                  Kolkata Proposal at a Glance
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Kolkata proposal quick facts">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Heritage</td><td className="py-3 pr-4 font-medium text-[#171717]">Victoria Memorial</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50 - ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Luxury</td><td className="py-3 pr-4 font-medium text-[#171717]">The Oberoi Grand</td><td className="py-3 pr-4 text-[#4a4a4a]">₹12,000-35,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Riverfront</td><td className="py-3 pr-4 font-medium text-[#171717]">Prinsep Ghat</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">4:30-6:00 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Garden</td><td className="py-3 pr-4 font-medium text-[#171717]">Eco Park</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50 - ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Late afternoon</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Hidden</td><td className="py-3 pr-4 font-medium text-[#171717]">Marble Palace</td><td className="py-3 pr-4 text-[#4a4a4a]">Free (permit)</td><td className="py-3 pr-4 text-[#4a4a4a]">Morning</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Unique</td><td className="py-3 pr-4 font-medium text-[#171717]">Heritage Tram Ride</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50-100</td><td className="py-3 pr-4 text-[#4a4a4a]">Late afternoon</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Dining</td><td className="py-3 pr-4 font-medium text-[#171717]">Mocambo / Peter Cat</td><td className="py-3 pr-4 text-[#4a4a4a]">₹2,000-6,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Evening</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Season</td><td className="py-3 pr-4 font-medium text-[#171717]">Nov-Feb</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak rates</td><td className="py-3 pr-4 text-[#4a4a4a]">15-25°C</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== WHY KOLKATA ===== */}
              <section id="why-kolkata" className="mt-16 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Kolkata
                </p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Kolkata is Perfect for a Proposal
                </h2>
                <div className="mt-8 space-y-6 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Kolkata is India's cultural capital — a city of colonial grandeur, riverfront romance, and intellectual energy. The city's 300-year history has left it with a remarkable architectural heritage: the white marble Victoria Memorial, the Gothic spires of St. Paul's Cathedral, the Palladian elegance of Prinsep Ghat, and the engineering marvel of the Howrah Bridge. These iconic landmarks provide stunning backdrops for a proposal that feels both grand and intimate.
                  </p>
                  <p>
                    Beyond the landmarks, Kolkata offers a unique romantic atmosphere that no other Indian city can match. The gentle flow of the Hooghly River, the lush green expanses of the Maidan and Rabindra Sarobar, the tree-lined avenues of South Kolkata, and the charming chaos of North Kolkata's heritage lanes create a city of endless romantic possibilities. The city's literary and artistic heritage — from Tagore to Satyajit Ray — infuses the air with a sense of poetry and romance. And the food — from Park Street's legendary restaurants to the city's famous street food — adds a delicious dimension to any proposal celebration.
                  </p>
                  <p>
                    Kolkata is also surprisingly accessible. Netaji Subhas Chandra Bose International Airport connects to major Indian and international cities. The city's metro system and ubiquitous yellow taxis make getting around easy. Accommodation ranges from heritage hotels like The Oberoi Grand to modern luxury at ITC Sonar Bangla, with options for every budget. The city's famous hospitality — the legendary Bengali warmth and courtesy — means everyone from hotel staff to park gardeners will go out of their way to make your proposal special.
                  </p>
                </div>
              </section>

              {/* ===== EDITOR'S PICKS ===== */}
              <section id="editors-picks" className="mt-16 scroll-mt-24" aria-labelledby="picks-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Editor's Choice
                </p>
                <h2 id="picks-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Top 5 Kolkata Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's handpicked selections for the most romantic, memorable, and photogenic proposal spots in Kolkata.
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
                  Kolkata Proposal Locations Compared
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Compare the top Kolkata proposal spots across key factors to find your perfect match.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]" role="table" aria-label="Kolkata proposal location comparison">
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
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Victoria Memorial</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Prinsep Ghat</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">The Oberoi Grand</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Year-round</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Eco Park</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Hooghly Cruise</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Med-High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-May</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Heritage Tram</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Year-round</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Sky Lounge</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Med-High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Bishnupur Temples</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Empty</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== BEST TIME ===== */}
              <section id="best-time" className="mt-16 scroll-mt-24" aria-labelledby="time-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Best Time
                </p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Best Time to Propose in Kolkata
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <h3 className="text-[15px] font-bold text-green-800">Peak Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">November to February</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">Perfect weather (15-25°C), clear skies, low humidity. Best for garden and outdoor proposals. Book 4-6 weeks ahead.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <h3 className="text-[15px] font-bold text-amber-800">Shoulder Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-amber-700">October & March</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Comfortable weather, fewer crowds, better hotel deals. Ideal for good conditions without peak prices.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <h3 className="text-[15px] font-bold text-orange-800">Summer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-orange-700">April to June</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">Hot and humid (30-40°C). Best for indoor or evening proposals at air-conditioned venues. Great hotel deals.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <h3 className="text-[15px] font-bold text-blue-800">Monsoon</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-blue-700">July to September</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Lush gardens, dramatic skies, up to 40% off rates. Perfect for indoor or covered venue proposals. Always have a backup plan.</p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Pro Tip:</strong> Sunset in Kolkata is around 4:45-5:15 PM in winter and 5:45-6:15 PM in summer. Plan your moment 20-30 minutes before actual sunset for the best light. Weekdays are significantly less crowded at all popular spots. December offers the added magic of Park Street's Christmas lights.
                  </p>
                </div>
              </section>

              {/* ===== 25 PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete List
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Kolkata Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Explore our curated selection of 25 Kolkata proposal locations, organised by category. Each includes planning tips, budget information, and photography advice.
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

              {/* ===== LUXURY PROPOSAL IDEAS ===== */}
              <section id="luxury-ideas" className="mt-24 scroll-mt-24" aria-labelledby="luxury-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Luxury
                </p>
                <h2 id="luxury-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Luxury Proposal Ideas in Kolkata
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  For those seeking an unforgettable luxury proposal experience, Kolkata offers world-class hotels and exclusive venues that combine heritage elegance with modern sophistication.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">The Oberoi Grand Rooftop</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Kolkata's grand dame of luxury hotels offers a rooftop proposal with panoramic city views. The 'Romantic Rendezvous' package includes a private dinner, flower decorations, and a photographer. Budget ₹12,000-35,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">ITC Sonar Bangla River View</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A luxury resort on the Hooghly River with landscaped gardens and river-view suites. The 'Celebration of Love' package includes a private dinner by the river. Budget ₹10,000-30,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">The Glenburn Penthouse</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Kolkata's most exclusive boutique accommodation with a private penthouse and panoramic river views. The private terrace offers the ultimate intimate luxury proposal. Budget ₹15,000-40,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">Raajkutir Heritage Mansion</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A restored 19th-century zamindar mansion turned luxury boutique hotel. The courtyard garden with fairy lights creates a magical evening setting. Budget ₹8,000-25,000.</p>
                  </div>
                </div>
              </section>

              {/* ===== BUDGET PROPOSAL IDEAS ===== */}
              <section id="budget-ideas" className="mt-24 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Budget Proposal Ideas in Kolkata
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A memorable proposal in Kolkata doesn't require a large budget. The city's public spaces, gardens, and heritage sites offer beautiful settings at minimal cost.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Prinsep Ghat Sunset</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Free to visit. Bring flowers and a heartfelt speech. The Hooghly River sunset with Vidyasagar Setu as a backdrop is priceless. Budget: Under ₹1,000.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Rabindra Sarobar Dawn</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Free to visit. The early morning mist over the lake creates a magical atmosphere. Combine with breakfast at a nearby café. Budget: Under ₹500.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Maidan Picnic</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Free to use. Pack a picnic basket with your partner's favourite foods. The open green space with city skyline views is romantic and personal. Budget: Under ₹1,500.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Heritage Tram Ride</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Tram tickets cost ₹50-100. The nostalgic charm of Kolkata's iconic trams creates a unique, affordable proposal experience. Budget: Under ₹500.</p>
                  </div>
                </div>
              </section>

              {/* ===== GARDEN PROPOSAL IDEAS ===== */}
              <section id="garden-ideas" className="mt-24 scroll-mt-24" aria-labelledby="garden-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Gardens
                </p>
                <h2 id="garden-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Garden Proposal Ideas in Kolkata
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Kolkata is known as the City of Gardens, and its green spaces offer some of the most romantic proposal settings. From the grandeur of Victoria Memorial's lawns to the hidden corners of the Agri-Horticultural Society, these gardens provide natural beauty and tranquillity.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Victoria Memorial Gardens</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">64 acres of manicured lawns with the white marble monument as a backdrop. The gardens are beautifully maintained with seasonal flowers, fountains, and ancient trees. Best at sunset when the marble glows golden.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Eco Park Japanese Garden</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A themed Japanese garden with a traditional wooden bridge, koi pond, and bonsai trees. Quiet corners offer privacy. The lake nearby adds to the serene atmosphere.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Agri-Horticultural Garden</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A hidden gem with rare plants, a Victorian glasshouse, and secluded benches. Almost empty on weekdays. The Belgian Glass House is a unique proposal backdrop.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">St. Paul's Cathedral Garden</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Peaceful garden setting around a Gothic cathedral. Quiet benches under ancient trees offer intimate corners. The late afternoon light filtering through the trees is magical.</p>
                  </div>
                </div>
              </section>

              {/* ===== RIVERFRONT PROPOSAL IDEAS ===== */}
              <section id="riverfront-ideas" className="mt-24 scroll-mt-24" aria-labelledby="riverfront-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Riverfront
                </p>
                <h2 id="riverfront-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Riverfront Proposal Ideas in Kolkata
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  The Hooghly River is the lifeblood of Kolkata, and its banks offer some of the city's most romantic settings. From the iconic Prinsep Ghat to private sunset cruises, the riverfront provides a timeless backdrop for your proposal.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Prinsep Ghat</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">The most iconic riverfront spot. The Palladian monument, wide steps, and Vidyasagar Setu create a postcard-perfect setting. Sunset is spectacular here.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Millennium Park</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A beautifully maintained riverfront promenade with fountains and gardens. Offers the best panoramic view of both the Howrah Bridge and Vidyasagar Setu.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Hooghly Sunset Cruise</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A private charter offers the ultimate riverfront experience. Watch the sunset from the water with the city skyline as your backdrop. Budget ₹5,000-20,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Belur Math Riverside</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A spiritual riverside setting with stunning temple architecture. The riverside promenade offers peaceful sunset views away from the city crowds.</p>
                  </div>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY TIPS ===== */}
              <section id="photography-tips" className="mt-24 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography Tips
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kolkata Proposal Photography Guide
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Times for Photos</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Golden hour in Kolkata is 4:00-5:30 PM in winter and 5:00-6:30 PM in summer. The soft, warm light creates a natural glow and eliminates harsh shadows. For Victoria Memorial proposals, position yourselves with the monument behind you for a stunning marble backdrop. At Prinsep Ghat, the sunset light reflecting off the river creates beautiful rim lighting.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Hiring a Photographer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Hire a local Kolkata photographer who knows the best spots and lighting conditions. A hidden photographer with a zoom lens (70-200mm) can capture the surprise moment without being noticed. Budget ₹5,000-15,000 for a professional proposal photography package. Many offer ring-holding services and can help coordinate the perfect moment. Book at least two weeks in advance.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Rain Backup Photography</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Kolkata's monsoon can be unpredictable. If rain threatens, choose indoor venues with large windows for natural light — The Oberoi Grand's lobby, the Indian Coffee House, or a Park Street restaurant. Rain can also create beautiful moody photos — umbrellas, wet streets reflecting city lights, and dramatic monsoon clouds can add artistic value to your proposal photos.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Camera Angles & Composition</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      For Victoria Memorial, shoot from a low angle to capture both the monument and the couple. At Prinsep Ghat, use the river and bridge as a leading line. For the Howrah Bridge, shoot from Millennium Park with the bridge as a dramatic backdrop. For garden proposals, use the natural framing of trees and arches. Drone photography is restricted near heritage monuments — check permissions in advance.
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Photography Tip:</strong> For the most dramatic Kolkata proposal photos, position yourselves at Victoria Memorial or Prinsep Ghat 30 minutes before sunset. The golden light combined with the heritage architecture creates magazine-worthy images. Always have your photographer scout the location at the same time of day beforehand. Drone photography requires permission from the Kolkata Police and is restricted near the Victoria Memorial and Howrah Bridge.
                  </p>
                </div>
              </section>

              {/* ===== PROPOSAL PLANNING CHECKLIST ===== */}
              <section id="planning-checklist" className="mt-24 scroll-mt-24" aria-labelledby="checklist-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Checklist
                </p>
                <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kolkata Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Use this checklist to ensure every detail of your Kolkata proposal is perfectly planned.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { item: "Choose the ring — allow 2-4 weeks for custom designs", icon: "💍" },
                    { item: "Select your proposal location from this guide", icon: "📍" },
                    { item: "Order flowers — roses, orchids, or your partner's favourite", icon: "💐" },
                    { item: "Book the restaurant — Park Street or luxury hotel", icon: "🍽️" },
                    { item: "Check the weather forecast — have a backup plan", icon: "🌤️" },
                    { item: "Arrange transportation — book a taxi or private car", icon: "🚕" },
                    { item: "Time the sunset — arrive 30 minutes early", icon: "⏰" },
                    { item: "Plan the music — create a playlist with a portable speaker", icon: "🎵" },
                    { item: "Hire a photographer — book 2 weeks in advance", icon: "📸" },
                    { item: "Make the reservation — inform the venue about your proposal", icon: "📋" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-xl border border-[#B76E79]/10 p-4">
                      <span className="text-[18px]" aria-hidden="true">{item.icon}</span>
                      <p className="text-[13px] leading-[1.6] text-[#4a4a4a]">{item.item}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== MISTAKES ===== */}
              <section id="mistakes" className="mt-24 scroll-mt-24" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Mistakes to Avoid
                </p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Common Kolkata Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Victoria Memorial on a weekend", fix: "The gardens get packed on weekends, especially during peak season. Go on a Tuesday or Wednesday for a peaceful, crowd-free experience." },
                    { mistake: "Not checking garden closing times", fix: "Victoria Memorial gardens close at 5:30 PM in winter and 6:30 PM in summer. Check timings and plan your proposal at least 45 minutes before closing." },
                    { mistake: "Choosing a restaurant without advance notice", fix: "Always call 3-5 days ahead. The staff can arrange special seating, dessert surprises, and hide a photographer." },
                    { mistake: "Forgetting about Kolkata's humidity", fix: "Even in winter, Kolkata can be humid. Choose breathable fabrics and avoid heavy suits. Have water handy." },
                    { mistake: "Ignoring the sunset timing", fix: "Kolkata sunset varies from 4:45 PM (winter) to 6:15 PM (summer). Check exact timings and arrive 30-45 minutes early." },
                    { mistake: "Not having a monsoon backup plan", fix: "June-September brings heavy rain. Always have an indoor backup venue and check the weekly forecast." },
                    { mistake: "Proposing during Durga Puja without planning", fix: "Durga Puja (September-October) brings massive crowds to the city. Avoid popular spots during this time or embrace the festive atmosphere at a luxury hotel." },
                    { mistake: "Forgetting about traffic", fix: "Kolkata traffic can be unpredictable. Plan extra travel time, especially during rush hour (5:00-8:00 PM)." },
                    { mistake: "Not checking if the location requires permits", fix: "The Marble Palace requires a free permit from the West Bengal Tourism office. Some heritage sites have photography restrictions." },
                    { mistake: "Skipping the post-proposal plan", fix: "Plan where you'll go after — a celebratory dinner at Park Street, a walk along the river, or a call to family. The moment shouldn't end awkwardly." },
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
                  Everything About <strong>Kolkata Proposal Ideas</strong>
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
                    Planning a proposal involves more than just choosing a location. Find the perfect words, gifts, and ideas to complement your Kolkata proposal plan.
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
                      Our editorial team researched each Kolkata proposal location using official tourism information from West Bengal Tourism, local travel resources, and verified visitor guidance to create these recommendations.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Locally Informed</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Location details are compiled from official sources, West Bengal Tourism Board, and community knowledge. We continuously update our information as venues and prices change.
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
                  <span>Sources: West Bengal Tourism Board, local travel resources, community insights</span>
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
              <span className="block italic text-[#B76E79]">Kolkata Proposal?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From Victoria Memorial gardens to Prinsep Ghat sunsets, The Oberoi Grand luxury to heritage tram rides — choose your perfect spot, plan the details, and create a Kolkata proposal they'll remember forever.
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