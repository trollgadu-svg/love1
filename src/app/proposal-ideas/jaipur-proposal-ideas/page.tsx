import type { Metadata, Viewport } from "next";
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
  Heart,
  Cloud,
  Sun,
  Landmark,
  Thermometer,
  Crown,
  Gem,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "jaipur-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-ansh-yati-875278361-34669534_xg7s1w.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 16;

// ── Viewport ────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E2725B",
};

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Best Jaipur Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
  description:
    "Plan the perfect Jaipur proposal with royal Amber Fort sunsets, Nahargarh panoramic views, luxury hotels like Rambagh Palace and The Oberoi Rajvilas, proposal photography tips, budgets, best seasons, and a complete Pink City guide.",
  authors: [{ name: "LoveVerse Editorial Team" }],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  applicationName: "LoveVerse",
  category: "Relationship Advice",
  keywords: [
    "Jaipur proposal ideas",
    "best places to propose in Jaipur",
    "romantic places in Jaipur",
    "marriage proposal Jaipur",
    "luxury proposal Jaipur",
    "royal proposal Jaipur",
    "palace proposal Jaipur",
    "sunset proposal Jaipur",
    "Jaipur honeymoon proposal",
    "Pink City proposal ideas",
  ],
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
    title: "Best Jaipur Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
    description:
      "Plan the perfect Jaipur proposal with royal Amber Fort sunsets, Nahargarh panoramic views, luxury hotels like Rambagh Palace and The Oberoi Rajvilas, proposal photography tips, budgets, best seasons, and a complete Pink City guide.",
    url: CANONICAL_URL,
    siteName: "LoveVerse",
    locale: "en_IN",
    type: "article",
    publishedTime: PUBLISHED_DATE,
    modifiedTime: MODIFIED_DATE,
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Amber Fort and Jaipur skyline at sunset with pink city hues and royal Rajasthani architecture — dream proposal destination in Rajasthan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Jaipur Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
    description:
      "Plan the perfect Jaipur proposal with royal Amber Fort sunsets, Nahargarh panoramic views, luxury hotels like Rambagh Palace and The Oberoi Rajvilas, proposal photography tips, and complete Pink City guide.",
    images: [HERO_IMAGE],
  },
  other: { "theme-color": "#E2725B" },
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
  altitude: string;
  whyItWorks: string;
  planningDetails: string[];
  photoOps: string;
  nearbyCelebration: string;
  nearbyHotel: string;
  editorsPick?: boolean;
}

// ── FAQ Data ─────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "What is the most romantic place to propose in Jaipur?",
    answer:
      "Amber Fort at sunset offers the most iconic Jaipur proposal backdrop — the honey-hued sandstone fort glowing golden against the Aravalli hills, with the Maota Lake reflecting the structure like a mirror. Nahargarh Fort provides panoramic sunset views over the entire Pink City, making it a dramatic and private alternative. For luxury proposals, the Rambagh Palace gardens or The Oberoi Rajvilas with its lily ponds and private pavilions create world-class romantic settings. Your choice depends on whether your partner dreams of royal palaces, hilltop sunsets, or luxurious heritage.",
  },
  {
    question: "Which luxury hotel in Jaipur offers the best proposal experience?",
    answer:
      "Rambagh Palace, the former residence of the Maharaja of Jaipur, offers the ultimate luxury proposal with its sprawling Mughal gardens, crystal chandeliers, and personalised proposal packages starting at ₹75,000. The Oberoi Rajvilas provides unmatched luxury with private pool villas, lily pond pavilions, and dedicated proposal coordination. Fairmont Jaipur offers modern luxury with Aravalli views and grand ballroom settings. Jai Mahal Palace, an IHCL SeleQtions property, provides heritage elegance with manicured gardens and a private dinner setup in the courtyard. Each property can arrange flower decorations, photographer coordination, private dinners, and Rajasthani cultural performances.",
  },
  {
    question: "What is the best time of year to propose in Jaipur?",
    answer:
      "October to March is the best period for a Jaipur proposal. October to November offers pleasant weather (20-32°C), clear skies for sunset proposals at Amber Fort and Nahargarh, and the beginning of the tourist season. December to February is cool and pleasant (8-25°C) — ideal for luxury hotel garden proposals, rooftop dinners, and daytime exploration without the heat. March to April gets warmer (25-38°C) but early morning or sunset proposals are still comfortable. April to June is very hot (35-45°C) — only suitable for early morning or air-conditioned indoor proposals. July to September brings monsoon with occasional rain and lush greenery — romantic for hotel courtyard proposals.",
  },
  {
    question: "Can I propose on a budget in Jaipur?",
    answer:
      "Absolutely. Central Park in the heart of Jaipur is completely free and offers beautiful gardens, fountains, and walking paths perfect for a simple proposal. Hawa Mahal from the exterior viewpoint costs nothing yet provides the iconic Pink City backdrop. Patrika Gate entrance is free (₹200 for camera) and offers one of the most colourful, Instagrammable settings in Jaipur. Nahargarh Fort entry is just ₹50 for Indians with spectacular sunset views. Jhalana Leopard Reserve offers an adventurous proposal for ₹450-700 per person. Local photographers charge ₹2,000-5,000 for a proposal shoot. Budget hotels in Jaipur start at ₹1,500-2,500 per night. A rooftop cafe dinner costs under ₹1,500 for two.",
  },
  {
    question: "Do I need to hire a proposal planner in Jaipur?",
    answer:
      "Not mandatory but helpful for elaborate palace proposals. Luxury hotels like Rambagh Palace, The Oberoi Rajvilas, and Fairmont Jaipur offer in-house proposal coordination with dedicated teams. Independent planners in Jaipur charge ₹10,000-25,000 for full coordination including decorations, photographer, and surprise logistics. For Amber Fort, Nahargarh, Patrika Gate, or Central Park proposals, you can manage everything yourself. The key advance preparations are venue permissions, photographer booking, and transport arrangements. Many photographers also offer proposal planning as part of their package.",
  },
  {
    question: "What are the best sunset proposal spots in Jaipur?",
    answer:
      "Nahargarh Fort offers the best sunset views in Jaipur — the entire Pink City sprawls below as the sun sets over the Aravalli hills, painting the sky in shades of orange and pink. The fort's rooftop and the Madhavendra Bhawan palace provide multiple photogenic angles. The Nahargarh Biological Park side offers quieter spots away from the main fort crowds. Amber Fort's Maota Lake side offers a spectacular sunset with the fort reflected in the water. The rooftop at Patrika Gate provides colourful sunset frames. For a luxury sunset, the bar at The Oberoi Rajvilas or the Fairmont Jaipur lawn offer private sunset experiences.",
  },
  {
    question: "Is Jaipur safe for a surprise proposal?",
    answer:
      "Jaipur is one of India's safest cities for a surprise proposal. It is a well-developed tourist destination with excellent connectivity (international airport, railway station, highways), reliable transport (Uber, Ola, auto-rickshaws), and English-speaking hospitality staff. Luxury hotels have high security. Public places like Amber Fort and City Palace are safe but busy during peak season. For remote locations like Jhalana Leopard Reserve or Galta Ji, carry a charged phone and inform your hotel. Keep the ring secure in the hotel safe. The local population is warm and accustomed to tourism. Avoid proposing in isolated areas after dark.",
  },
  {
    question: "What budget do I need for a Jaipur proposal?",
    answer:
      "A budget Jaipur proposal costs under ₹1,000 — a Central Park picnic proposal or Patrika Gate shoot with flowers. A mid-range proposal costs ₹5,000-15,000 including a nice rooftop dinner with decorations and a photographer. A luxury heritage hotel proposal at Rambagh Palace or Jai Mahal Palace with a private dinner setup costs ₹25,000-75,000. Premium proposal packages at The Oberoi Rajvilas cost ₹75,000-2,00,000. These exclude the ring, travel to Jaipur, and accommodation for the trip. Off-season visits (July-September, April) can cut costs by 30-40%. Jaipur International Airport is well connected domestically and internationally.",
  },
  {
    question: "How do I find a good proposal photographer in Jaipur?",
    answer:
      "Search Instagram using hashtags like #JaipurWeddingPhotographer and #JaipurProposal for local photographers. Many Delhi and Mumbai photographers also travel to Jaipur for shoots. Ask for sample proposal galleries to see their style with Rajasthani architecture and pink city backdrops. A good Jaipur proposal photographer charges ₹5,000-15,000. Ensure they have experience shooting at heritage locations — lighting conditions at Amber Fort, City Palace, and Nahargarh differ significantly. Golden hour (4-6 PM) at Amber Fort offers the best conditions with warm light on the sandstone. For palace shoots, confirm that the photographer has prior permission arranged.",
  },
  {
    question: "Can I propose at Amber Fort without crowds?",
    answer:
      "Yes, visit Amber Fort at opening time (8 AM) on a weekday. The fort opens at 8 AM daily and the first hour is significantly less crowded, especially Tuesday to Thursday. The Sheesh Mahal, Diwan-e-Khas, and the Maota Lake side are nearly empty during early morning hours. Avoid weekends, public holidays, and the peak season months of October-February when the fort is packed. Alternatively, visit late afternoon (4 PM) on a weekday — most tour groups leave by 4:30 PM, and you can catch the sunset light before the fort closes at 5:30 PM. The fort's less-visited sections like the Zenana quarters offer more privacy.",
  },
  {
    question: "Which Jaipur restaurant offers the best proposal dinner setting?",
    answer:
      "Suwana and The Forrest Kitchen & Bar both have stunning interiors and private dining areas perfect for a post-proposal celebration. Copper Chimney offers an elegant dining experience with North Indian cuisine. 1135 AD at Amber Fort provides a regal dining experience inside the fort itself — the closest you can get to a royal dinner. Bar Palladio serves exquisite Italian cuisine in a stunning blue-and-white courtyard setting. The Verandah at Rambagh Palace offers the ultimate luxury celebratory dinner with silver service. Three Sixty One at Jaipur Marriott provides panoramic city views. For rooftop proposals, Dragon House and Tattoo Cafe offer beautiful Pink City skyline views.",
  },
  {
    question: "What is the best way to propose at Patrika Gate?",
    answer:
      "The best way to propose at Patrika Gate is during the golden hour (4-5:30 PM) when the low sun illuminates the colourful gate from the west, creating a warm glow on the pink sandstone. The gate's corridors with intricate Rajasthani paintings provide stunning photo backdrops at every step. Propose in the central corridor where the ceiling artwork is most spectacular, with your partner facing the western arch for the best light. After the proposal, take photos in the nine pavilions, each dedicated to a different form of Durga. The gate is less crowded on weekday mornings — visit at 9-10 AM for near-empty corridors. Entry is free; camera fee ₹200 is well worth it.",
  },
  {
    question: "Is December a good month for a Jaipur proposal?",
    answer:
      "December is an excellent month for a Jaipur proposal. The weather is perfect — cool, pleasant days (10-24°C) with clear blue skies ideal for outdoor palace and fort proposals. The Jaipur winter festivals, including the Jaipur Literature Festival in January, add cultural richness to your visit. December also brings festive decorations to luxury hotels, creating a magical atmosphere. However, December is peak tourist season — book hotels, photographers, and fine-dining restaurants at least 3-4 weeks in advance. Amber Fort and City Palace are very crowded, so plan for early morning visits. Pack light woollens for cool evenings.",
  },
  {
    question: "What are some unique proposal ideas in Jaipur?",
    answer:
      "An Amber Fort elephant ride proposal — book the first ride of the day (8 AM) and propose at the top of the fort before the crowds arrive. A hot air balloon proposal over Jaipur — experience the Pink City from above with a champagne toast at landing (₹25,000-45,000 per person). A private courtyard dinner at Rambagh Palace with a Rajasthani folk music performance. A Jhalana Leopard Reserve proposal — spot leopards in the wild and pop the question against the Aravalli backdrop. A Nahargarh sunset proposal followed by a candlelit dinner at Padao restaurant with the city lights below. A Patrika Gate photoshoot proposal — the colourful gate provides naturally stunning frames.",
  },
  {
    question: "Which Jaipur location offers the most privacy for a proposal?",
    answer:
      "The private dining pavilion at The Oberoi Rajvilas offers ultimate privacy with its lily pond setting and dedicated butler service. Sisodia Rani Garden and Palace, 6 km from Jaipur, is a beautifully landscaped Mughal garden with pavilions, fountains, and painted galleries — far less crowded than Amber Fort. Kanak Vrindavan Garden near Amer offers serene terraced gardens with mountain views and very few tourists on weekdays. Galta Ji (the Monkey Temple) has a secluded upper tank area away from the main temple crowds. The Samode Palace, 42 km from Jaipur, offers a completely private heritage experience. Hidden heritage havelis in the Pink City like the one at Bissau Palace offer private courtyard proposals.",
  },
  {
    question: "Can I combine a Jaipur proposal with a honeymoon trip?",
    answer:
      "Yes, Jaipur is ideal for a combined proposal and honeymoon. The Pink City offers everything — royal palaces, heritage hotels, luxury spas, world-class restaurants, and nearby romantic getaways like Samode and Nahargarh. Propose early in your trip (by day 2), then spend the remaining days celebrating as an engaged couple — enjoy spa treatments at Rambagh Palace, a private dinner at The Oberoi Rajvilas, day trips to Amber Fort and Nahargarh, luxury shopping at Johari Bazaar, and sundowners at your hotel's rooftop. Jaipur is part of the Golden Triangle with Delhi and Agra, making it easy to extend your celebration.",
  },
  {
    question: "What should I wear for a Jaipur proposal?",
    answer:
      "For a palace proposal at Amber Fort or City Palace, wear semi-formal or formal attire — flowy dresses for women and linen suits for men look regal against the sandstone architecture. For rooftop or sunset proposals, elegant smart casuals work well. Light colours — cream, blush, mint, powder blue, and white — photograph beautifully against Jaipur's pink and sandstone buildings. Avoid heavy dark colours that might clash with the warm Rajasthani palette. For luxury hotel proposals at Rambagh Palace or The Oberoi Rajvilas, wear semi-formal evening wear. Pack a light shawl for December-February proposals when evenings are cool (10-15°C). Traditional Rajasthani attire adds a magical touch for heritage location proposals.",
  },
  {
    question: "How early should I plan a Jaipur proposal?",
    answer:
      "Start planning 3-4 weeks in advance for most proposals. Luxury hotel proposals at Rambagh Palace or The Oberoi Rajvilas require 2-3 weeks advance booking. Peak season proposals (October-March) require 4-6 weeks advance for preferred venues and photographers. Hot air balloon proposals need 3-4 weeks advance booking due to limited availability. Amber Fort photography permissions require contacting the archaeological department 1-2 weeks ahead. Jhalana Leopard Reserve safaris should be booked 1-2 weeks in advance online. For Patrika Gate, Central Park, or Hawa Mahal viewpoint proposals, just a few days of planning with a photographer is sufficient.",
  },
  {
    question: "What is the cheapest way to propose in Jaipur?",
    answer:
      "Propose at Central Park — the 85-acre park is free, offers beautiful landscaped gardens, fountains, and walking paths with the Jal Mahal visible in the distance. Hawa Mahal from the exterior viewpoint on Hawa Mahal Road is completely free and provides the iconic pink facade backdrop. Patrika Gate is free to enter (₹200 for camera). The Albert Hall Museum lawns are free to access. Bring flowers and a ring, and ask a fellow tourist to take photos. For a minimal cost cafe proposal, sit at a rooftop cafe like Tattoo Cafe or Dragon House for under ₹2,000 for two. The ring remains the major cost regardless of your budget.",
  },
  {
    question: "Which Jaipur hotels offer proposal packages?",
    answer:
      "Rambagh Palace offers a comprehensive proposal package with private courtyard dinner, flower decorations, photographer, and cultural performance starting at ₹75,000. The Oberoi Rajvilas provides lily pond pavilion proposals with private dining from ₹1,00,000. Fairmont Jaipur offers modern luxury proposals with Aravalli view dinner setups from ₹35,000. Jai Mahal Palace by IHCL offers heritage garden proposals from ₹30,000. Samode Palace offers a completely private heritage palace experience from ₹40,000 including accommodation. Chokhi Dhani Resort offers a unique Rajasthani village-themed proposal from ₹15,000. Most packages include room decoration, cake, and a dedicated coordinator.",
  },
  {
    question: "Is altitude a concern for Jaipur proposals?",
    answer:
      "Jaipur is at 431 metres above sea level — altitude is never a concern. The city is easily accessible at this elevation, and none of the romantic spots including Nahargarh Fort (584 metres) or Amber Fort (488 metres) pose any altitude-related issues. The gentle climb to Nahargarh Fort involves a short drive followed by a walk on even terrain. Galta Ji involves some steps but the elevation is negligible. Altitude is completely irrelevant for Jaipur proposals — unlike Himalayan destinations.",
  },
  {
    question: "What is the best time of day for a Jaipur proposal?",
    answer:
      "Sunset (4-6 PM) at Amber Fort or Nahargarh Fort is the absolute best time — the golden light on the sandstone architecture creates a warm, romantic glow that is unmatched anywhere in India. Sunrise (6-7:30 AM) at Amber Fort offers fewer crowds and soft morning light. For Patrika Gate proposals, late afternoon (3:30-5 PM) provides the best light for photographs. For luxury hotel proposals, sunset dining at 5:30-7 PM creates the most romantic atmosphere. Avoid midday (11 AM-3 PM) year-round — the overhead sun creates harsh shadows in photos, and in summer months the heat is unbearable.",
  },
  {
    question: "How do I reach Jaipur for a proposal trip?",
    answer:
      "Jaipur International Airport (JAI) is well connected with direct flights from Delhi (50 mins), Mumbai (1.5 hours), Bangalore, Chennai, Hyderabad, Kolkata, Ahmedabad, and international connections from Dubai, Abu Dhabi, Sharjah, and Bangkok. The airport is 13 km from the city centre. Jaipur Railway Station is connected by the Shatabdi Express from Delhi (5 hours), and numerous trains from all major Indian cities. The city is also well connected by highways — NH48 from Delhi (280 km, 5 hours), and NH21 from Agra (240 km, 4 hours). Luxury Volvo buses from Delhi operate regularly.",
  },
  {
    question: "Which viewpoint offers the best sunset proposal in Jaipur?",
    answer:
      "Nahargarh Fort offers the best sunset proposal — the panoramic view of the entire Pink City stretching below as the sun sets over the Aravalli hills is breathtaking. The rooftop of the Madhavendra Bhawan palace within the fort complex provides a stunning foreground of heritage architecture against the sunset. Amber Fort's ramparts facing west offer spectacular sunset views with the Maota Lake reflecting the golden light. The Nahargarh Biological Park side, slightly away from the main fort, offers quieter sunset spots. For a luxury sunset, the bar terrace at The Oberoi Rajvilas or the lawn at Fairmont Jaipur provide private sunset experiences.",
  },
  {
    question: "Can I propose during summer in Jaipur?",
    answer:
      "Summer (April-June) in Jaipur is very hot (35-45°C) but not impossible for a proposal. Plan for early morning (6-8 AM) proposals at Amber Fort before the heat sets in — the morning light is beautiful and the fort is near-empty. Hotel courtyard proposals with air-conditioned indoor backup work well — most luxury hotels have excellent indoor dining with heritage views. Rooftop proposals in summer should be avoided unless they start after 7 PM when temperatures drop. Carry water, hats, and sunscreen. Summer offers the advantage of off-season hotel rates — up to 50% lower than peak season.",
  },
  {
    question: "What are the best sunrise proposal spots in Jaipur?",
    answer:
      "Amber Fort at sunrise is the best morning proposal spot — the fort opens at 8 AM, and early arrival offers near-empty courtyards with soft morning light hitting the sandstone. Nahargarh Fort's sunrise view is magnificent — the sun rising behind the Pink City with the Aravalli hills in the background. Jal Mahal viewed from the road at sunrise is stunning — the water palace seems to float on the pink-tinged waters of Man Sagar Lake. Central Park at sunrise (6-7 AM) offers a peaceful, green setting with morning joggers and the Jal Mahal visible in the distance. The morning light during October-March is particularly clear and golden.",
  },
];

// ── 25 Jaipur Proposal Locations ─────────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── PALACES & FORTS ──
  {
    title: "Amber Fort Sunset Ramparts",
    location: "Amber Fort, 11 km from Jaipur city centre",
    category: "Palaces & Forts",
    bestTime: "4-5:30 PM",
    budget: "₹500 entry (foreigners ₹550); guide ₹500-800",
    budgetLabel: "Low-Medium",
    privacy: "Moderate — popular heritage site",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "488 m",
    whyItWorks: "Amber Fort is Jaipur's most iconic landmark — a sprawling hilltop fort built from pale yellow and pink sandstone that glows at sunset like honey in the Aravalli hills. The Diwan-e-Khas hall with its intricate mirror work, the Sheesh Mahal with thousands of tiny mirrors, and the Maota Lake reflecting the fort create a fairy-tale setting. Proposing on the lake-facing ramparts as the sun sets and the fort's lights begin to glow is a quintessential Jaipur moment. The elephant ride to the top adds a royal touch — you can propose at the fort summit before the crowds arrive.",
    planningDetails: [
      "Visit at 4 PM — morning is less crowded but sunset light is magical",
      "The Elephant Village nearby offers elephant rides (₹900-1,100 per couple)",
      "Photography permit (₹50-100) is required for professional cameras",
      "Sheesh Mahal and Diwan-e-Khas are closed on public holidays — check ahead",
    ],
    photoOps: "Sunset-lit sandstone ramparts, Maota Lake reflection, Sheesh Mahal mirror work, Diwan-e-Khas floral arches, elephant ride approach, Aravalli mountain backdrop",
    nearbyCelebration: "Dinner at 1135 AD restaurant inside the fort or Suwana restaurant nearby",
    nearbyHotel: "Rambagh Palace / The Oberoi Rajvilas / Fairmont Jaipur",
    editorsPick: true,
  },
  {
    title: "Nahargarh Fort Sunset Panorama",
    location: "Nahargarh Fort, 6 km from Jaipur city centre",
    category: "Palaces & Forts",
    bestTime: "4:30-6 PM",
    budget: "₹50 entry per person",
    budgetLabel: "Low",
    privacy: "Moderate — popular sunset spot",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "584 m",
    whyItWorks: "Nahargarh Fort offers the most spectacular panoramic view of Jaipur — the entire Pink City sprawls below like a pink carpet, with the Jal Mahal floating on Man Sagar Lake to one side and the Aravalli hills stretching to the horizon. The Madhavendra Bhawan palace within the fort features intricate frescoes, a stepped pool, and a beautiful courtyard. The sunset from the fort's rooftop, with the city lights beginning to twinkle below, creates an intensely romantic atmosphere. Proposing at Nahargarh with the Pink City as your backdrop is a magical Jaipur experience.",
    planningDetails: [
      "Visit on a weekday for a quieter sunset experience",
      "The fort closes at 5:30 PM — reach by 4 PM to explore and find your spot",
      "Padao restaurant at the fort offers snacks with a view",
      "The drive up the winding road is scenic — allow 15-20 minutes from the base",
    ],
    photoOps: "Panoramic Pink City view, Madhavendra Bhawan palace courtyard, sunset over Aravalli hills, stepped pool with heritage arches, city lights at dusk, Jal Mahal in distance",
    nearbyCelebration: "Dinner at Padao restaurant at the fort or head to Dragon House rooftop in the city",
    nearbyHotel: "Fairmont Jaipur / Jai Mahal Palace / Rambagh Palace",
    editorsPick: true,
  },
  {
    title: "City Palace Royal Courtyard",
    location: "City Palace, Jaipur city centre",
    category: "Palaces & Forts",
    bestTime: "10 AM - 12 PM or 3-4:30 PM",
    budget: "₹500 entry per person",
    budgetLabel: "Medium",
    privacy: "Moderate — palace museum with courtyard areas",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "431 m",
    whyItWorks: "City Palace is a magnificent blend of Rajasthani and Mughal architecture, still home to the Jaipur royal family. The Chandra Mahal, Mubarak Mahal, and the Diwan-e-Khas with its two massive silver urns offer a royal setting unmatched by any other Indian city palace. The private courtyard areas, peacock gates, and the huge silver urns create a sense of regal grandeur. Proposing here, surrounded by centuries of Rajput royalty, connects your love story to the royal history of the Pink City. The palace's galleries and halls provide a majestic, timeless backdrop.",
    planningDetails: [
      "Visit on a weekday morning for the lowest crowds",
      "The royal family still lives in part of the palace — some areas are restricted",
      "Photography permit is included in the entry ticket",
      "Guided tours (₹500) provide fascinating royal history context",
    ],
    photoOps: "Chandra Mahal's four peacock gates, Diwan-e-Khas silver urns, Mubarak Mahal courtyard, Rajput and Mughal architectural fusion, royal gallery interiors, palace textile collection",
    nearbyCelebration: "Lunch at Bar Palladio or dinner at The Verandah at Rambagh Palace",
    nearbyHotel: "Rambagh Palace / Jai Mahal Palace / The Oberoi Rajvilas",
  },
  {
    title: "Jal Mahal Water Palace View",
    location: "Jal Mahal, Man Sagar Lake, 4 km from city centre",
    category: "Palaces & Forts",
    bestTime: "5:30-7 AM or 4:30-6 PM",
    budget: "Free (view from road); boat rides not available",
    budgetLabel: "Low",
    privacy: "Low — roadside viewpoint, public area",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "431 m",
    whyItWorks: "Jal Mahal is the iconic 'Water Palace' of Jaipur — a five-storey palace that appears to float on the serene waters of Man Sagar Lake, with the Nahargarh hills forming a dramatic backdrop. The palace was built in 1699 as a hunting lodge for the Maharaja and is one of the most photographed landmarks in India. The view from the roadside at sunrise or sunset is breathtaking — the palace and its reflection in the water create a perfect symmetrical image. Proposing with the floating palace as your backdrop creates a romantic, cinematic moment.",
    planningDetails: [
      "Visit at sunrise or sunset for the most spectacular views",
      "The palace cannot be entered — enjoy from the lakeside viewpoint",
      "Weekday mornings at 6:30-7 AM offer near-empty viewpoints",
      "The best photos are from the road opposite the palace",
    ],
    photoOps: "Palace floating on Man Sagar Lake, perfect reflection in water, Nahargarh hill backdrop, sunrise mist over the lake, evening lights reflecting on water",
    nearbyCelebration: "Breakfast at a nearby cafe or visit Central Park across the road",
    nearbyHotel: "Fairmont Jaipur / Jai Mahal Palace / Rambagh Palace",
  },
  {
    title: "Hawa Mahal Rooftop Viewpoint",
    location: "Hawa Mahal, Jaipur city centre (Badi Chaupar)",
    category: "Palaces & Forts",
    bestTime: "7-9 AM or 4-5:30 PM",
    budget: "₹50 entry per person",
    budgetLabel: "Low",
    privacy: "Moderate — heritage structure with rooftop access",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "431 m",
    whyItWorks: "Hawa Mahal, the 'Palace of Winds,' is Jaipur's most recognisable icon — a five-storey pink sandstone structure with 953 small windows (jharokhas) that resemble a honeycomb. The rooftop offers a stunning view of the City Palace and Jantar Mantar, and the facade itself is best viewed from the street. Proposing in the small chambers or on the rooftop with the honeycomb facade as your backdrop connects your proposal to Jaipur's architectural soul. The intricate lattice work creates beautiful patterns of light and shadow, perfect for intimate photographs.",
    planningDetails: [
      "Visit at 7 AM when the palace opens to avoid crowds",
      "The rooftop offers great views of City Palace and Jantar Mantar",
      "The facade is best photographed from the street opposite",
      "Window chambers inside the palace offer intimate, shaded proposal spots",
    ],
    photoOps: "953-window honeycomb facade, intricate jharokha lattice work, rooftop City Palace view, pink sandstone architectural details, patterned light and shadow play",
    nearbyCelebration: "Breakfast at a nearby cafe or visit City Palace next door",
    nearbyHotel: "Jai Mahal Palace / Rambagh Palace / Fairmont Jaipur",
  },
  {
    title: "Jaigarh Fort Cannon View",
    location: "Jaigarh Fort, 15 km from Jaipur city centre (above Amber)",
    category: "Palaces & Forts",
    bestTime: "9-11 AM",
    budget: "₹200 entry per person",
    budgetLabel: "Low",
    privacy: "Moderate — less crowded than Amber",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "500 m",
    whyItWorks: "Jaigarh Fort, the 'Fort of Victory,' sits above Amber Fort and offers commanding views of the entire Amber complex, the Maota Lake, and the Aravalli hills. The fort houses the world's largest cannon on wheels — Jaivana — and has extensive underground chambers, a granary, and a palace complex. The fort is less visited than Amber, making it a quieter, more private alternative. Proposing from the fort's ramparts with the Amber Fort and the valley below as your backdrop offers a unique perspective that most tourists miss.",
    planningDetails: [
      "Visit on a weekday for near-empty corridors",
      "Combine with Amber Fort — the two are connected by a path",
      "The cannon platform offers the best photo backdrop",
      "The underground granary and water storage are fascinating to explore",
    ],
    photoOps: "World's largest cannon Jaivana, Amber Fort view from above, Aravalli valley panorama, fort ramparts with valley drop, underground granary architecture",
    nearbyCelebration: "Lunch at Amber Fort area or return to Jaipur for afternoon exploration",
    nearbyHotel: "Rambagh Palace / Fairmont Jaipur",
  },

  // ── GARDENS & PAVILIONS ──
  {
    title: "Sisodia Rani Garden Romance",
    location: "Sisodia Rani Garden and Palace, 6 km from Jaipur city centre",
    category: "Gardens & Pavilions",
    bestTime: "9-11 AM or 3-5 PM",
    budget: "₹50 entry per person",
    budgetLabel: "Low",
    privacy: "High — less visited Mughal garden",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "450 m",
    whyItWorks: "Sisodia Rani Garden is a hidden gem — a beautifully landscaped Mughal-style garden built by Maharaja Sawai Jai Singh II for his Sisodia queen. The garden features terraced lawns, fountains, water channels, painted pavilions, and murals depicting the love story of Radha and Krishna. The garden's intimate scale, romantic theme, and serene atmosphere make it one of the most romantic proposal locations in Jaipur. The painted galleries within the pavilions tell love stories through art — a beautiful metaphor for your own love story.",
    planningDetails: [
      "Visit on a weekday for near-complete privacy",
      "The garden is just 6 km from the city — easy to reach by auto or taxi",
      "The painted pavilions offer shaded spots for intimate proposals",
      "Carry a picnic — the garden grounds are perfect for a romantic lunch",
    ],
    photoOps: "Mughal terraced gardens with fountains, painted pavilion galleries, Radha-Krishna love story murals, water channels with lotus flowers, mountain backdrop gardens",
    nearbyCelebration: "Picnic lunch in the garden or return to Jaipur for afternoon exploration",
    nearbyHotel: "Jai Mahal Palace / Fairmont Jaipur",
    editorsPick: true,
  },
  {
    title: "Kanak Vrindavan Garden Serenity",
    location: "Kanak Vrindavan Garden, near Amber, 12 km from Jaipur",
    category: "Gardens & Pavilions",
    bestTime: "8-10 AM or 4-5:30 PM",
    budget: "₹50 entry per person",
    budgetLabel: "Low",
    privacy: "High — peaceful garden, few tourists",
    crowd: "Weekdays: Very Low | Weekends: Low-Medium",
    altitude: "470 m",
    whyItWorks: "Kanak Vrindavan Garden is a serene terraced garden complex near Amber, built by Maharaja Sawai Jai Singh II. The garden features a temple dedicated to Govind Dev Ji, water channels, fountains, and beautiful mountain views. The garden's peaceful atmosphere, lush greenery, and panoramic views of the surrounding hills create a tranquil proposal setting away from the city's bustle. The temple's spiritual significance adds a meaningful layer to your proposal — many couples seek blessings here after engagement.",
    planningDetails: [
      "Visit on a weekday morning for the most peaceful experience",
      "The Govind Dev Ji temple is open for darshan from 5:30 AM",
      "Carry water — the garden involves some walking and steps",
      "Combine with Amber Fort (1 km away) for a full day",
    ],
    photoOps: "Terraced gardens with Aravalli backdrop, Govind Dev Ji temple architecture, water channels and fountains, panoramic mountain views, lush green garden terraces",
    nearbyCelebration: "Visit Amber Fort or return to Jaipur for lunch",
    nearbyHotel: "Rambagh Palace / Fairmont Jaipur",
  },
  {
    title: "Central Park Green Escape",
    location: "Central Park, near Mansingh Stadium, Jaipur",
    category: "Gardens & Pavilions",
    bestTime: "6-8 AM or 5-7 PM",
    budget: "Free",
    budgetLabel: "Free",
    privacy: "Moderate — public park, quieter in early morning",
    crowd: "Weekdays: Low (morning) | Weekends: Medium",
    altitude: "431 m",
    whyItWorks: "Central Park is Jaipur's largest green space — 85 acres of landscaped gardens, fountains, walking paths, and open lawns with the Jal Mahal visible in the distance. The park is a favourite among locals for morning walks and evening relaxation, but the large expanse means you can easily find a quiet corner. Proposing here is relaxed, authentic, and deeply connected to Jaipur's everyday life. The park's fountains, flower gardens, and the distant view of the water palace create a beautiful natural setting.",
    planningDetails: [
      "Visit at 6-7 AM for the quietest experience",
      "The Jal Mahal view from the park is best at sunrise",
      "Weekday mornings are significantly less crowded",
      "The park has a musical fountain that operates in the evening (check timings)",
    ],
    photoOps: "85-acre landscaped gardens, fountains and water features, Jal Mahal view in distance, walking paths through flower gardens, open green lawns with city views",
    nearbyCelebration: "Breakfast at a nearby cafe or walk to Jal Mahal viewpoint",
    nearbyHotel: "Fairmont Jaipur / Jai Mahal Palace",
  },

  // ── VIEWPOINTS & GATES ──
  {
    title: "Patrika Gate Colourful Corridors",
    location: "Patrika Gate, near Jawahar Circle, Jaipur",
    category: "Viewpoints & Gates",
    bestTime: "7-9 AM or 3:30-5 PM",
    budget: "Free entry; ₹200 for camera",
    budgetLabel: "Low",
    privacy: "Moderate — popular photo spot",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "431 m",
    whyItWorks: "Patrika Gate is one of the most Instagrammable locations in Jaipur — a stunning pink sandstone gate with nine pavilions, each featuring intricate Rajasthani paintings depicting local culture, festivals, and rural life. The gate's vibrant colours — deep pinks, oranges, blues, and greens — create a magical, storybook setting for a proposal. The corridors provide naturally framed photo opportunities at every turn. Proposing at Patrika Gate, surrounded by the vibrant art and culture of Rajasthan, creates colourful, unforgettable memories that will shine in your photographs.",
    planningDetails: [
      "Visit on a weekday morning (7-9 AM) for near-empty corridors",
      "The golden hour at 4-5 PM provides the best light for photos",
      "Free entry — camera fee ₹200 is optional but recommended",
      "The gate is 15 minutes from the airport — perfect for arrival day",
    ],
    photoOps: "Nine pavilions with Rajasthani paintings, vibrant pink sandstone architecture, colourful folk art murals, arched corridors with natural framing, festival and rural life paintings",
    nearbyCelebration: "Breakfast or lunch at a nearby cafe in the Jawahar Circle area",
    nearbyHotel: "Fairmont Jaipur / The Oberoi Rajvilas",
    editorsPick: true,
  },
  {
    title: "Nargarh Biological Park Side",
    location: "Nahargarh Biological Park, near Nahargarh Fort",
    category: "Viewpoints & Gates",
    bestTime: "8-11 AM",
    budget: "₹450-700 per person (safari)",
    budgetLabel: "Medium",
    privacy: "High — controlled entry, fewer visitors",
    crowd: "Weekdays: Low | Weekends: Low-Medium",
    altitude: "550 m",
    whyItWorks: "The Nahargarh Biological Park side of the hill offers a quieter, more natural alternative to the fort's main viewpoint. The park features a lion and tiger safari, a deer park, and nature trails through the Aravalli forest. The viewpoints from the park offer spectacular panoramic views without the crowds of the main fort. The forest setting adds a unique, adventurous element to your proposal — surrounded by nature and wildlife rather than tourist crowds.",
    planningDetails: [
      "Book safari tickets online 1-2 days in advance",
      "Weekday mornings offer the most private experience",
      "Combine with the fort visit for a full day",
      "Carry water and snacks — facilities inside are limited",
    ],
    photoOps: "Panoramic Jaipur views from forest side, Aravalli forest landscape, lion and tiger safari experience, deer park natural setting, quieter fort viewpoints",
    nearbyCelebration: "Return to Jaipur for lunch at a city restaurant",
    nearbyHotel: "Fairmont Jaipur / Jai Mahal Palace",
  },

  // ── LUXURY HOTELS ──
  {
    title: "Rambagh Palace Mughal Gardens",
    location: "Rambagh Palace, Bhawani Singh Road, Jaipur",
    category: "Luxury Hotels",
    bestTime: "4-6 PM",
    budget: "₹75,000-2,00,000 for proposal package",
    budgetLabel: "Ultra Luxury",
    privacy: "Very High — exclusive heritage hotel",
    crowd: "Private — hotel guests only",
    altitude: "431 m",
    whyItWorks: "Rambagh Palace, the former residence of the Maharaja of Jaipur, is consistently ranked among the world's best heritage hotels. The palace's sprawling Mughal gardens, marble fountains, crystal chandeliers, and regal architecture create the most luxurious proposal setting in Rajasthan. The proposal package includes a private courtyard dinner with classical Rajasthani folk music and dance, a dedicated photographer, flower decorations, and a couple's spa treatment. The palace's history as a royal residence and its collection of Rolls Royces, crystal, and art add unparalleled prestige to your proposal.",
    planningDetails: [
      "Book the proposal package 3-4 weeks in advance",
      "The Mughal Garden dinner at sunset is the most romantic option",
      "The Swans restaurant offers fine dining for post-proposal celebration",
      "The Palace Spa offers royal couple treatments",
    ],
    photoOps: "Mughal gardens with marble fountains, crystal chandelier interiors, ornate palace architecture, Rolls Royce and classic car collection, private courtyard dining, palace suite interiors",
    nearbyCelebration: "Private dinner at the palace's fine-dining restaurant",
    nearbyHotel: "Rambagh Palace (on-site)",
    editorsPick: true,
  },
  {
    title: "The Oberoi Rajvilas Lily Pond",
    location: "The Oberoi Rajvilas, Goner Road, Jaipur",
    category: "Luxury Hotels",
    bestTime: "5-7 PM",
    budget: "₹1,00,000-2,50,000 for proposal package",
    budgetLabel: "Ultra Luxury",
    privacy: "Very High — exclusive resort",
    crowd: "Private — hotel guests only",
    altitude: "431 m",
    whyItWorks: "The Oberoi Rajvilas is one of India's most awarded luxury resorts, set in 32 acres of landscaped gardens with private pool villas, a lily pond pavilion, and a world-class spa. The lily pond pavilion, surrounded by water lilies and soft candlelight, is one of the most romantic proposal settings in the world. The resort's exceptional service, private dining experiences, and beautiful Rajasthani architecture create an unforgettable experience. The proposal package includes a private dinner at the lily pond, flower decorations, photographer, and a couple's spa treatment.",
    planningDetails: [
      "Book 3-4 weeks in advance — the resort has limited capacity",
      "The lily pond pavilion at sunset is the most sought-after setting",
      "The resort can arrange a hot air balloon surprise proposal",
      "Combine with a stay in a luxury tent or a pool villa",
    ],
    photoOps: "Lily pond pavilion with water lilies, Rajasthani architecture with modern luxury, private pool villa settings, landscaped gardens with fountains, luxury tent interiors, spa pavilion",
    nearbyCelebration: "Private dinner at the lily pond or the resort's fine-dining restaurant",
    nearbyHotel: "The Oberoi Rajvilas (on-site)",
  },
  {
    title: "Fairmont Jaipur Grand Lawn",
    location: "Fairmont Jaipur, 8 km from Jaipur city centre",
    category: "Luxury Hotels",
    bestTime: "4:30-6:30 PM",
    budget: "₹35,000-80,000 for dinner and setup",
    budgetLabel: "Ultra Luxury",
    privacy: "Very High — resort setting",
    crowd: "Low — resort guests",
    altitude: "431 m",
    whyItWorks: "Fairmont Jaipur is a modern luxury resort set against the Aravalli hills, featuring grand architecture inspired by Rajasthani forts and palaces. The resort's large lawn, infinity pool, and Aravalli-facing terraces provide stunning proposal settings. The Zinq restaurant and the outdoor lawn area offer private dinner setups with the hills as your backdrop. The Fairmont's international standard of service combined with Rajasthani hospitality creates a seamless, elegant proposal experience.",
    planningDetails: [
      "Request the lawn-facing dinner setup 1-2 weeks ahead",
      "The sunset slot (5-6:30 PM) offers the best Aravalli views",
      "The resort's Willow Stream Spa offers couple treatments",
      "The hotel can arrange a buggy ride through the property",
    ],
    photoOps: "Grand resort architecture inspired by forts, Aravalli hill backdrop, infinity pool with valley views, sprawling lawn dinner setups, Rajasthani-inspired interiors, luxury suite views",
    nearbyCelebration: "Dinner at the resort's Zinq or The Verandah restaurant",
    nearbyHotel: "Fairmont Jaipur (on-site)",
  },
  {
    title: "Jai Mahal Palace Courtyard",
    location: "Jai Mahal Palace, Civil Lines, Jaipur",
    category: "Luxury Hotels",
    bestTime: "5:30-7 PM",
    budget: "₹30,000-75,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High — heritage hotel",
    crowd: "Low — hotel guests",
    altitude: "431 m",
    whyItWorks: "Jai Mahal Palace, an IHCL SeleQtions property, is a beautiful heritage hotel set in 18 acres of sprawling Mughal gardens. The palace was originally built in 1745 as the residence of the Prime Minister of Jaipur. The courtyard with its fountains, the Mughal gardens, and the Cinnamon restaurant provide elegant proposal settings. The hotel still maintains the old-world charm with modern luxury — the manicured gardens, the lily pond, and the palace architecture create a romantic heritage backdrop.",
    planningDetails: [
      "Book 2-3 weeks in advance for the courtyard dinner",
      "The Mughal Garden view from the restaurant is beautiful at sunset",
      "The hotel offers heritage walks within the property",
      "Combine with a stay in a palace suite for the full experience",
    ],
    photoOps: "Heritage palace architecture, Mughal gardens with fountains, courtyard dining setup, lily pond with palace reflection, Rajasthani interiors with chandeliers, manicured lawns",
    nearbyCelebration: "Dinner at Cinnamon restaurant within the hotel",
    nearbyHotel: "Jai Mahal Palace (on-site)",
  },
  {
    title: "Samode Palace Royal Terrace",
    location: "Samode Palace, Samode, 42 km from Jaipur",
    category: "Luxury Hotels",
    bestTime: "4-6 PM",
    budget: "₹40,000-1,00,000 for complete experience",
    budgetLabel: "Ultra Luxury",
    privacy: "Very High — private palace, few rooms",
    crowd: "Very Low — boutique palace hotel",
    altitude: "500 m",
    whyItWorks: "Samode Palace is a stunning heritage palace turned hotel, 42 km from Jaipur, offering complete privacy and royal exclusivity. The palace features intricate frescoes, mirror work halls, a beautiful courtyard, and a pool with mountain views. With only a few suites, the palace feels like your private royal residence. The palace's Sheesh Mahal (mirror hall) with its thousands of mirror pieces creates a magical, intimate proposal setting. The drive from Jaipur through villages and fields adds to the sense of arriving at a hidden royal treasure.",
    planningDetails: [
      "Book directly with the palace for the best rates",
      "The Sheesh Mahal mirror hall is perfect for an indoor proposal",
      "The palace can arrange a private dinner in the courtyard",
      "Combine with an overnight stay for the full royal experience",
    ],
    photoOps: "Intricate frescoes and mirror work, Sheesh Mahal mirror hall, courtyard with arched verandahs, pool with mountain views, Rajasthani palace architecture, village drive landscape",
    nearbyCelebration: "Private dinner in the palace courtyard",
    nearbyHotel: "Samode Palace (on-site)",
    editorsPick: true,
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Jhalana Leopard Reserve Safari",
    location: "Jhalana Leopard Reserve, 8 km from Jaipur city centre",
    category: "Unique Experiences",
    bestTime: "6:30-9 AM or 3:30-5:30 PM",
    budget: "₹450-700 per person (safari)",
    budgetLabel: "Medium",
    privacy: "High — controlled safari access",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "450 m",
    whyItWorks: "Jhalana Leopard Reserve is one of the most successful urban leopard reserves in India, with a high leopard sighting rate (over 90%). The safari takes you through the Aravalli forest in an open jeep, with the chance to spot leopards, hyenas, deer, and over 200 species of birds. Proposing during a leopard safari is an adventurous, unexpected choice — the thrill of the wild combined with the romantic moment creates a unique story you'll tell forever. The forest department offers private jeep safaris for couples.",
    planningDetails: [
      "Book safari tickets online 1-2 weeks in advance",
      "The morning safari (6:30-9 AM) offers the best wildlife activity",
      "Wear comfortable clothing in earthy colours",
      "Combine the safari with a visit to Nahargarh Fort nearby",
    ],
    photoOps: "Aravalli forest landscape, leopard sightings in the wild, open jeep safari experience, deer and bird encounters, sunrise over the forest from viewing platforms",
    nearbyCelebration: "Return to Jaipur for lunch or visit Nahargarh Fort on the way back",
    nearbyHotel: "Fairmont Jaipur / The Oberoi Rajvilas",
    editorsPick: true,
  },
  {
    title: "Galta Ji Secluded Tank",
    location: "Galta Ji (Monkey Temple), 10 km from Jaipur",
    category: "Unique Experiences",
    bestTime: "7-10 AM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — pilgrimage site, upper areas quieter",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "460 m",
    whyItWorks: "Galta Ji is a ancient Hindu pilgrimage site set in a narrow gorge in the Aravalli hills, featuring natural springs, sacred water tanks (kunds), and beautifully carved temples. The site is known as the Monkey Temple for the large troop of resident langurs and macaques. While the main temple area can be busy, the upper pools and the walk up the gorge offer peaceful, secluded spots with stunning views of the temples below. The natural springs, the ancient temple architecture, and the gorge setting create a mystical, spiritual proposal atmosphere.",
    planningDetails: [
      "Visit on a weekday morning for the quietest experience",
      "The upper tanks (pools) are much quieter than the main temple area",
      "Be careful with loose items — monkeys are curious and can snatch things",
      "Wear comfortable walking shoes — the climb to the upper pools involves steps",
    ],
    photoOps: "Ancient temple architecture in a gorge setting, sacred water tanks with mountain backdrop, natural springs and waterfalls, panoramic gorge views from above, temple carvings",
    nearbyCelebration: "Breakfast at a nearby local eatery or return to Jaipur",
    nearbyHotel: "Jai Mahal Palace / Fairmont Jaipur",
  },
  {
    title: "Albert Hall Museum Garden",
    location: "Albert Hall Museum, Ram Niwas Garden, Jaipur",
    category: "Unique Experiences",
    bestTime: "3-5 PM",
    budget: "₹100 entry per person (museum)",
    budgetLabel: "Low",
    privacy: "Moderate — museum grounds",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "431 m",
    whyItWorks: "The Albert Hall Museum, located in the Ram Niwas Garden, is Jaipur's oldest museum — a beautiful Indo-Saracenic building with a central fountain, arched corridors, and a stunning facade that glows warm in the afternoon light. The museum's gardens and the central lawn area provide a beautiful setting for a proposal, with the museum's impressive architecture as your backdrop. The museum houses an extensive collection of Rajasthani artefacts, miniature paintings, and sculptures that you can explore after your proposal.",
    planningDetails: [
      "Visit on a weekday afternoon for fewer crowds",
      "The museum grounds and gardens are free to access",
      "The museum closes at 5 PM — plan your proposal for 3-4 PM",
      "The museum cafe offers a quiet spot for post-proposal refreshments",
    ],
    photoOps: "Indo-Saracenic museum architecture, central fountain with arched corridors, Rajasthani artefact collections, museum garden lawns, evening-lit facade",
    nearbyCelebration: "Dinner at a nearby restaurant in the MI Road area",
    nearbyHotel: "Jai Mahal Palace / Rambagh Palace",
  },

  // ── HIDDEN GEMS ──
  {
    title: "Pink City Rooftop Sunset",
    location: "Rooftop cafe in Johari Bazaar area, Jaipur",
    category: "Hidden Gems",
    bestTime: "5-7 PM",
    budget: "₹1,500-3,000 for two with dinner",
    budgetLabel: "Low-Medium",
    privacy: "Moderate — cafe rooftop, quieter on weekdays",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "431 m",
    whyItWorks: "The Pink City's rooftop cafes offer intimate, cosy settings with mesmerising views of the city's pink architecture, Hawa Mahal, and the Aravalli hills in the distance. Dragon House, Tattoo Cafe, and O|3 Cafe all have beautiful rooftop terraces perfect for a sunset proposal. The setting is unpretentious, authentic, and romantic — the city's everyday life unfolds below as you share your special moment above. Rooftop proposals work beautifully for couples who prefer intimate, urban settings over grand palaces.",
    planningDetails: [
      "Book a table at sunset on a weekday evening",
      "Request a corner table with the best view",
      "Inform the cafe in advance if you want a special arrangement",
      "The best views are from Dragon House and Tattoo Cafe rooftops",
    ],
    photoOps: "Pink City skyline view, Hawa Mahal view from above, sunset over Aravalli hills, colourful rooftop cafe setting, city lights at dusk",
    nearbyCelebration: "Continue with dinner at the same rooftop cafe",
    nearbyHotel: "Jai Mahal Palace / Rambagh Palace",
    editorsPick: true,
  },
  {
    title: "Hidden Heritage Haveli Courtyard",
    location: "Bissau Palace, near Chandpol Gate, Jaipur",
    category: "Hidden Gems",
    bestTime: "4-6 PM",
    budget: "Free (hotel guests); ₹1,500-3,000 for dinner",
    budgetLabel: "Low-Medium",
    privacy: "Very High — private haveli, few visitors",
    crowd: "Very Low — boutique heritage hotel",
    altitude: "431 m",
    whyItWorks: "Bissau Palace is a hidden heritage haveli in the walled Pink City, home to the former rulers of Bissau. The palace features a beautiful courtyard with fountains, painted ceilings, and a rooftop with panoramic city views. Being less known than the major palace hotels, Bissau Palace offers an intimate, private experience in a genuine heritage setting. The courtyard with its lush garden, fountains, and traditional Rajasthani architecture creates a secret garden atmosphere perfect for an intimate proposal.",
    planningDetails: [
      "Book a dinner at the palace's courtyard restaurant 1-2 days ahead",
      "The rooftop offers beautiful sunset views over the walled city",
      "The palace has a small museum worth exploring before or after",
      "Weekday visits offer the most private experience",
    ],
    photoOps: "Heritage haveli courtyard with fountains, painted Rajasthani ceilings, rooftop Pink City views, traditional architecture details, intimate garden setting",
    nearbyCelebration: "Dinner at the palace's courtyard restaurant",
    nearbyHotel: "Bissau Palace (on-site) / Jai Mahal Palace",
  },
  {
    title: "Private Garden at Chokhi Dhani",
    location: "Chokhi Dhani Resort, 12 km from Jaipur city centre",
    category: "Hidden Gems",
    bestTime: "6-8 PM",
    budget: "₹15,000-35,000 for proposal setup with dinner",
    budgetLabel: "Medium",
    privacy: "High — resort setting, dedicated proposal areas",
    crowd: "Low-Medium — resort guests",
    altitude: "431 m",
    whyItWorks: "Chokhi Dhani is a unique Rajasthani village-themed resort that offers a colourful, cultural proposal experience. The resort's private garden areas, away from the main village complex, provide intimate settings surrounded by traditional Rajasthani decor, camel rides, puppet shows, and folk performances. Proposing here offers a uniquely Rajasthani experience — you can combine the proposal with cultural entertainment, traditional Rajasthani dinner, and a festive atmosphere. The resort's dedicated proposal team can arrange flower decorations, a private dinner pavilion, and cultural performances.",
    planningDetails: [
      "Book the private garden setup 1-2 weeks in advance",
      "The evening experience (7-10 PM) includes cultural performances",
      "The resort can arrange a camel ride surprise entrance",
      "Traditional Rajasthani dinner is included in most packages",
    ],
    photoOps: "Rajasthani village decor with traditional huts, camel and puppet show settings, private garden pavilion, colourful folk art and murals, traditional dining setup",
    nearbyCelebration: "Rajasthani thali dinner with folk music and dance performance",
    nearbyHotel: "Chokhi Dhani Resort (on-site) / Fairmont Jaipur",
  },
  {
    title: "Secret Royal Terrace Nahargarh",
    location: "Nahargarh Fort, Madhavendra Bhawan side terrace",
    category: "Hidden Gems",
    bestTime: "4:30-5:30 PM",
    budget: "₹50 entry per person",
    budgetLabel: "Low",
    privacy: "High — less visited terrace, few discover it",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "584 m",
    whyItWorks: "The Madhavendra Bhawan palace within Nahargarh Fort has a lesser-known side terrace that most tourists miss. While everyone crowds at the main viewpoint, this side terrace offers an equally spectacular view with significantly fewer people. The terrace features beautiful stepped architecture, arches, and a direct view of the sunset over the Aravalli hills without the selfie-stick chaos of the main viewpoint. Discovering this secret terrace feels like finding your own private palace — the intimacy and solitude make the proposal feel exclusive and personal.",
    planningDetails: [
      "Ask the fort staff for directions to the Madhavendra Bhawan side terrace",
      "Visit on a weekday when the fort is least crowded",
      "Reach the fort by 4 PM to explore and find the terrace before sunset",
      "Carry a small torch — the terrace area isn't well-lit after sunset",
    ],
    photoOps: "Arched terrace with stepped architecture, panoramic sunset view without crowds, Madhavendra Bhawan palace walls, Aravalli hill panorama, private heritage setting",
    nearbyCelebration: "Sunset dinner at Padao restaurant at the fort",
    nearbyHotel: "Fairmont Jaipur / Jai Mahal Palace",
  },
  {
    title: "Panna Meena Ka Kund Stepwell",
    location: "Panna Meena Ka Kund, near Amber Fort, 11 km from Jaipur",
    category: "Hidden Gems",
    bestTime: "8-10 AM or 4-5 PM",
    budget: "Free",
    budgetLabel: "Free",
    privacy: "Moderate — heritage stepwell, not heavily visited",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "480 m",
    whyItWorks: "Panna Meena Ka Kund is a beautiful 16th-century stepwell near Amber Fort, featuring a unique geometric pattern of symmetrical steps descending into the water. The stepwell is one of the most photogenic locations in Jaipur but sees far fewer visitors than the nearby fort. The symmetrical steps, arched niches, and the geometric precision of the architecture create stunning visual patterns. The stepwell's peaceful atmosphere and hidden location make it a perfect, intimate proposal spot — the symmetry of the steps surrounding you as you pop the question.",
    planningDetails: [
      "Visit on a weekday morning for near-complete solitude",
      "The stepwell is just 500 metres from Amber Fort — combine both",
      "The best photos are from the top looking down at the geometric patterns",
      "Carry a small offering — locals believe the stepwell has sacred significance",
    ],
    photoOps: "Geometric stepwell with symmetrical steps, carved arched niches, water reflection at base, 16th-century architectural patterns, Amber Fort visible in background",
    nearbyCelebration: "Visit Amber Fort or return to Jaipur for lunch",
    nearbyHotel: "Rambagh Palace / Fairmont Jaipur",
    editorsPick: true,
  },
];

// ── Editor's Top Picks ──────────────────────────────────────────────────────

const editorPicks: ProposalLocation[] = proposalLocations.filter((loc) => loc.editorsPick);

// ── Internal Links ──────────────────────────────────────────────────────────

const internalLinks = [
  { label: "Proposal Ideas Hub", href: "/proposal-ideas" },
  { label: "Proposal Ideas in India", href: "/proposal-ideas/india" },
  { label: "Goa Proposal Ideas", href: "/proposal-ideas/goa-proposal-ideas" },
  { label: "Udaipur Proposal Ideas", href: "/proposal-ideas/udaipur-proposal-ideas" },
  { label: "Manali Proposal Ideas", href: "/proposal-ideas/manali-proposal-ideas" },
  { label: "Shimla Proposal Ideas", href: "/proposal-ideas/shimla-proposal-ideas" },
  { label: "Ooty Proposal Ideas", href: "/proposal-ideas/ooty-proposal-ideas" },
  { label: "Kochi Proposal Ideas", href: "/proposal-ideas/kochi-proposal-ideas" },
  { label: "Chennai Proposal Ideas", href: "/proposal-ideas/chennai-proposal-ideas" },
  { label: "Low Budget Proposal Ideas", href: "/proposal-ideas/low-budget-proposal-ideas" },
  { label: "Marriage Proposal Ideas at Home", href: "/proposal-ideas/marriage-proposal-ideas-at-home" },
  { label: "Simple Proposal Ideas", href: "/proposal-ideas/simple-proposal-ideas" },
  { label: "Proposal Gifts", href: "/gifts/proposal-gifts" },
  { label: "Date Ideas", href: "/date-ideas" },
  { label: "Love Letters", href: "/love-letters" },
  { label: "Gifts", href: "/gifts" },
  { label: "Relationship Advisor", href: "/relationship-advisor" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "editors-picks", label: "Editor's Top Picks" },
  { id: "editors-awards", label: "Jaipur Proposal Awards" },
  { id: "luxury-vs-budget", label: "Luxury vs Budget" },
  { id: "comparison-table", label: "Location Comparison" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "weather-guide", label: "Weather Guide" },
  { id: "sunrise-vs-sunset", label: "Sunrise vs Sunset" },
  { id: "budget-guide", label: "Budget Guide" },
  { id: "proposal-packages", label: "Proposal Packages" },
  { id: "photography-guide", label: "Photography Guide" },
  { id: "proposal-ideas", label: "25 Best Jaipur Proposal Ideas" },
  { id: "weekend-itinerary", label: "Weekend Itinerary" },
  { id: "proposal-checklist", label: "Proposal Checklist" },
  { id: "common-mistakes", label: "Mistakes to Avoid" },
  { id: "nearby-experiences", label: "Nearby Experiences" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "palaces-forts", label: "Palaces & Forts" },
  { id: "gardens-pavilions", label: "Gardens & Pavilions" },
  { id: "viewpoints-gates", label: "Viewpoints & Gates" },
  { id: "luxury-hotels", label: "Luxury Hotels" },
  { id: "unique-experiences", label: "Unique Experiences" },
  { id: "hidden-gems", label: "Hidden Gems" },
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
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading", "#time-heading", "#budget-heading"],
      xpath: ["//*[@id='qa-heading']", "//*[@id='quick-answer']//p", "//*[@id='facts-heading']", "//*[@id='time-heading']", "//*[@id='budget-heading']"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "Best Jaipur Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
      description: "Discover 25 unforgettable Jaipur proposal ideas with Amber Fort sunsets, Nahargarh panoramic views, luxury hotels like Rambagh Palace and The Oberoi Rajvilas, budgets, best seasons, photographer tips, and complete Pink City planning advice.",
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
        { "@type": "ListItem", position: 3, name: "Jaipur Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "Best Jaipur Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
      description: "Discover 25 unforgettable Jaipur proposal ideas with Amber Fort sunsets, Nahargarh panoramic views, luxury hotels like Rambagh Palace and The Oberoi Rajvilas, budgets, best seasons, photographer tips, and complete Pink City planning advice.",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
      publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      lastReviewed: REVIEWED_DATE,
      wordCount: 4800,
      inLanguage: "en-IN",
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
      name: "Best Jaipur Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: proposalLocations.map((loc, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
        })),
      },
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in Jaipur",
      description: "A comprehensive guide to planning the perfect Jaipur proposal.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose the Season", text: "Pick October-March for pleasant weather or April-September for off-season value." },
        { "@type": "HowToStep", position: 2, name: "Set a Budget", text: "Determine your budget from free Patrika Gate proposals to luxury Rambagh Palace packages." },
        { "@type": "HowToStep", position: 3, name: "Select a Location", text: "Choose from 25 options — palaces, forts, gardens, luxury hotels, or hidden gems." },
        { "@type": "HowToStep", position: 4, name: "Book in Advance", text: "Reserve hotels 3-4 weeks ahead, photographers 2-3 weeks ahead, and luxury packages 3-4 weeks ahead." },
        { "@type": "HowToStep", position: 5, name: "Plan the Moment", text: "Coordinate with your photographer, plan the surprise, and arrange post-proposal celebrations at a rooftop or palace restaurant." },
      ],
    },
    {
      "@type": "Place",
      name: "Jaipur",
      description: "Jaipur, the Pink City of India, is one of the most romantic destinations in Rajasthan with its royal palaces, hill forts, and rich cultural heritage.",
      address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
    },
    {
      "@type": "TouristDestination",
      name: "Jaipur Romantic Destinations",
      description: "The most romantic proposal spots in Jaipur including Amber Fort, Nahargarh Fort, Rambagh Palace, The Oberoi Rajvilas, Patrika Gate, and Sisodia Rani Garden.",
      touristType: "Couples",
    },
  ],
};

// ── Helper ────────────────────────────────────────────────────────────────

function getLocationsByCategory(categoryIds: string[]): ProposalLocation[] {
  const categoryMap: Record<string, string[]> = {
    "palaces-forts": ["Palaces & Forts"],
    "gardens-pavilions": ["Gardens & Pavilions"],
    "viewpoints-gates": ["Viewpoints & Gates"],
    "luxury-hotels": ["Luxury Hotels"],
    "unique-experiences": ["Unique Experiences"],
    "hidden-gems": ["Hidden Gems"],
  };
  const matching: string[] = [];
  categoryIds.forEach((id) => {
    const cats = categoryMap[id];
    if (cats) matching.push(...cats);
  });
  return proposalLocations.filter((loc) => matching.includes(loc.category));
}

// ── Component ──────────────────────────────────────────────────────────────

export default function JaipurProposalIdeasPage() {
  return (
    <>
      <Script id="jaipur-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="min-h-screen bg-white" aria-label="Jaipur Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage src={HERO_IMAGE} alt="Amber Fort and Jaipur pink city skyline at sunset with royal Rajasthani architecture, a dream proposal destination" fill className="object-cover" priority variant="hero" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30">/</span>
                <span>Jaipur</span>
                <span className="text-white/30">/</span>
                <span className="flex items-center gap-1.5"><Clock size={12} />{READING_TIME} min read</span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                Best Jaipur Proposal Ideas (2026)
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From regal Amber Fort sunsets and Nahargarh panoramic views to the Oberoi Rajvilas lily pond luxury, hidden Patrika Gate colour, and royal Rambagh Palace gardens — your dream Pink City proposal starts here.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-[12px] text-white/50">
                <span className="flex items-center gap-1.5"><User size={12} />LoveVerse Editorial Team</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} />Published July 24, 2026</span>
                <span className="flex items-center gap-1.5"><Shield size={12} /><span className="inline-flex items-center gap-1 rounded-full bg-green-500/20 px-2.5 py-0.5 text-[11px] font-medium text-green-300">Last Reviewed: July 24, 2026</span></span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-12">
            {/* SIDEBAR */}
            <aside className="hidden lg:block pt-16" aria-label="Table of Contents">
              <div className="sticky top-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E2725B] mb-4">On This Page</p>
                <nav className="space-y-2" aria-label="Section navigation">
                  {tocItems.map((item) => (
                    <a key={item.id} href={`#${item.id}`} className="block text-[13px] leading-[1.5] text-[#4a4a4a] transition-colors duration-200 hover:text-[#E2725B]">{item.label}</a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className="min-w-0 pt-12 pb-24">

              {/* Quick Answer */}
              <section id="quick-answer" className="scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Quick Answer</p>
                <h2 id="qa-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">What Are the Best Jaipur Proposal Ideas?</h2>
                <div className="mt-6 rounded-xl border border-[#E2725B]/10 bg-[#FFF8F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Jaipur proposal ideas</strong> combine the Pink City's royal palaces with its hill forts and luxury heritage hotels. For a <strong>palace proposal at sunset</strong>, Amber Fort with its honey-hued sandstone glowing golden against the Aravalli hills is unmatched — the Maota Lake reflection creates a fairy-tale setting. Nahargarh Fort offers the best panoramic city views at sunset with fewer crowds. For <strong>luxury proposals</strong>, Rambagh Palace's Mughal Gardens or The Oberoi Rajvilas lily pond pavilion provide world-class romantic settings. <strong>Hidden gems</strong> like Patrika Gate's colourful corridors, Panna Meena Ka Kund's geometric stepwell, and Sisodia Rani Garden's painted pavilions offer unique, intimate alternatives. The best time is October to March for pleasant weather and crystal-clear skies.
                  </p>
                </div>
              </section>

              {/* Trust Bar */}
              <section className="mt-16" aria-label="Quick overview">
                <div className="rounded-xl border border-[#E2725B]/10 bg-gradient-to-br from-[#FFF8F5] to-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="flex items-center gap-1 text-[13px] text-amber-500">{"★".repeat(5)}</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">Updated 2026</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">25 Handpicked Places</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-green-600 font-medium">Budget ₹0–₹2,50,000</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Palace Proposals", "Pink City Guide", "Fort Sunsets", "Free Checklist", "Budget Planner", "Local Secrets"].map((tag) => (
                      <span key={tag} className="rounded-full border border-[#E2725B]/20 bg-white px-4 py-1.5 text-[11px] font-medium text-[#E2725B]">{tag}</span>
                    ))}
                  </div>
                </div>
              </section>

              {/* Quick Facts */}
              <section id="quick-facts" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Quick Facts</p>
                <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Jaipur Proposal at a Glance</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#E2725B]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4">Best Palace</td><td className="py-3 pr-4 font-medium">Amber Fort Sunset</td><td className="py-3 pr-4">₹500 – ₹1,500</td><td className="py-3 pr-4">4-5:30 PM</td></tr>
                      <tr><td className="py-3 pr-4">Best Luxury</td><td className="py-3 pr-4 font-medium">Rambagh Palace</td><td className="py-3 pr-4">₹75,000-2,00,000</td><td className="py-3 pr-4">Sunset</td></tr>
                      <tr><td className="py-3 pr-4">Best Sunset</td><td className="py-3 pr-4 font-medium">Nahargarh Fort</td><td className="py-3 pr-4">₹50</td><td className="py-3 pr-4">4:30-6 PM</td></tr>
                      <tr><td className="py-3 pr-4">Best Unique</td><td className="py-3 pr-4 font-medium">Jhalana Leopard Safari</td><td className="py-3 pr-4">₹450-700</td><td className="py-3 pr-4">6:30-9 AM</td></tr>
                      <tr><td className="py-3 pr-4">Best Hidden</td><td className="py-3 pr-4 font-medium">Panna Meena Ka Kund</td><td className="py-3 pr-4">Free</td><td className="py-3 pr-4">8-10 AM</td></tr>
                      <tr><td className="py-3 pr-4">Best Photo Spot</td><td className="py-3 pr-4 font-medium">Patrika Gate</td><td className="py-3 pr-4">Free – ₹200</td><td className="py-3 pr-4">3:30-5 PM</td></tr>
                      <tr><td className="py-3 pr-4">Best Garden</td><td className="py-3 pr-4 font-medium">Sisodia Rani Garden</td><td className="py-3 pr-4">₹50</td><td className="py-3 pr-4">9-11 AM</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Editor's Picks */}
              <section id="editors-picks" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Editor's Choice</p>
                <h2 id="picks-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Top Jaipur Proposal Ideas</h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">Our editorial team's handpicked selections for the most romantic proposal spots in the Pink City.</p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {editorPicks.map((pick, idx) => (
                    <div key={idx} className="group relative rounded-xl border border-[#E2725B]/20 bg-white p-6 transition-all duration-300 hover:border-[#E2725B]/40 hover:shadow-lg">
                      <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#E2725B] text-[11px] font-bold text-white shadow-md">{idx + 1}</div>
                      <Star size={18} className="text-[#E2725B] mb-3" />
                      <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{pick.title}</h3>
                      <p className="mt-2 text-[12px] text-[#E2725B]/70 font-medium">{pick.location}</p>
                      <p className="mt-3 text-[13px] leading-[1.7] text-[#4a4a4a]">{pick.whyItWorks}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#E2725B]/10 px-3 py-1 text-[11px] font-medium text-[#E2725B]">{pick.budgetLabel}</span>
                        <span className="rounded-full bg-[#E2725B]/10 px-3 py-1 text-[11px] font-medium text-[#E2725B]">{pick.altitude} m</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Editor's Awards */}
              <section id="editors-awards" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Editor's Awards</p>
                <h2 id="awards-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Jaipur Proposal Awards 2026</h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">Our editorial team's top picks across key categories for Jaipur proposals.</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <p className="text-[24px] mb-2">🏆</p>
                    <h3 className="text-[15px] font-bold text-amber-800">Best Overall</h3>
                    <p className="mt-1 text-[13px] font-medium text-amber-700">Amber Fort Sunset</p>
                    <p className="mt-1 text-[12px] text-amber-600">Honey-hued sandstone glowing golden at sunset on Maota Lake.</p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
                    <p className="text-[24px] mb-2">👑</p>
                    <h3 className="text-[15px] font-bold text-rose-800">Best Royal</h3>
                    <p className="mt-1 text-[13px] font-medium text-rose-700">Rambagh Palace</p>
                    <p className="mt-1 text-[12px] text-rose-600">Mughal gardens with the grandeur of a Maharaja's residence.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <p className="text-[24px] mb-2">🌅</p>
                    <h3 className="text-[15px] font-bold text-orange-800">Best Sunset</h3>
                    <p className="mt-1 text-[13px] font-medium text-orange-700">Nahargarh Fort</p>
                    <p className="mt-1 text-[12px] text-orange-600">Panoramic Pink City views as the sun sets over the Aravalli hills.</p>
                  </div>
                  <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">
                    <p className="text-[24px] mb-2">💎</p>
                    <h3 className="text-[15px] font-bold text-purple-800">Best Luxury</h3>
                    <p className="mt-1 text-[13px] font-medium text-purple-700">The Oberoi Rajvilas</p>
                    <p className="mt-1 text-[12px] text-purple-600">Lily pond pavilion with world-class Oberoi hospitality.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <p className="text-[24px] mb-2">📸</p>
                    <h3 className="text-[15px] font-bold text-blue-800">Best Photography</h3>
                    <p className="mt-1 text-[13px] font-medium text-blue-700">Patrika Gate</p>
                    <p className="mt-1 text-[12px] text-blue-600">Nine colourful pavilions with intricate Rajasthani paintings.</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                    <p className="text-[24px] mb-2">🤍</p>
                    <h3 className="text-[15px] font-bold text-slate-800">Most Private</h3>
                    <p className="mt-1 text-[13px] font-medium text-slate-700">Samode Palace</p>
                    <p className="mt-1 text-[12px] text-slate-600">Completely private palace hotel 42 km from Jaipur.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <p className="text-[24px] mb-2">💰</p>
                    <h3 className="text-[15px] font-bold text-green-800">Best Budget</h3>
                    <p className="mt-1 text-[13px] font-medium text-green-700">Panna Meena Ka Kund</p>
                    <p className="mt-1 text-[12px] text-green-600">Free stepwell proposal with stunning geometric architecture.</p>
                  </div>
                </div>
              </section>

              {/* Luxury vs Budget */}
              <section id="luxury-vs-budget" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Comparison</p>
                <h2 id="luxury-budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Luxury vs Budget Proposal in Jaipur</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#E2725B]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]">Factor</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Luxury</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Budget</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium">Cost</td><td className="py-3 pr-4">₹30,000 – ₹2,50,000</td><td className="py-3 pr-4">₹0 – ₹5,000</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Location</td><td className="py-3 pr-4">Rambagh Palace, Oberoi Rajvilas</td><td className="py-3 pr-4">Patrika Gate, Central Park</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Accommodation</td><td className="py-3 pr-4">5-star palace heritage hotel</td><td className="py-3 pr-4">Budget hotel or homestay</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Photography</td><td className="py-3 pr-4">Professional ₹10,000-20,000</td><td className="py-3 pr-4">Local ₹2,000-5,000 or selfie</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Dinner</td><td className="py-3 pr-4">Private palace dinner, wine pairing</td><td className="py-3 pr-4">Rooftop cafe ₹1,500-3,000</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Privacy</td><td className="py-3 pr-4">Complete — private palace resort</td><td className="py-3 pr-4">Moderate to high</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Comparison Table */}
              <section id="comparison-table" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Compare Locations</p>
                <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Jaipur Proposal Locations Compared</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]">
                    <thead>
                      <tr className="border-b-2 border-[#E2725B]/20">
                        <th className="py-3 pr-3 font-bold text-[#171717]">Location</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]">Privacy</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]">Luxury</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]">Budget</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]">Crowd</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]">Best Season</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]">Photography</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-3 font-medium">Amber Fort</td><td className="py-3 pr-3">Moderate</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">₹500-1,500</td><td className="py-3 pr-3">High</td><td className="py-3 pr-3">Oct-Mar</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Nahargarh Fort</td><td className="py-3 pr-3">Moderate</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">₹50</td><td className="py-3 pr-3">Medium</td><td className="py-3 pr-3">Oct-Mar</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Patrika Gate</td><td className="py-3 pr-3">Moderate</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">Free-₹200</td><td className="py-3 pr-3">Low-Med</td><td className="py-3 pr-3">Oct-Apr</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Sisodia Garden</td><td className="py-3 pr-3">High</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">₹50</td><td className="py-3 pr-3">Very Low</td><td className="py-3 pr-3">Oct-Apr</td><td className="py-3 pr-3">★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Rambagh Palace</td><td className="py-3 pr-3">Very High</td><td className="py-3 pr-3">Ultra</td><td className="py-3 pr-3">₹75,000+</td><td className="py-3 pr-3">Private</td><td className="py-3 pr-3">Year-round</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Samode Palace</td><td className="py-3 pr-3">Very High</td><td className="py-3 pr-3">Ultra</td><td className="py-3 pr-3">₹40,000+</td><td className="py-3 pr-3">Very Low</td><td className="py-3 pr-3">Oct-May</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Panna Meena Kund</td><td className="py-3 pr-3">Moderate</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">Free</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">Oct-May</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Jhalana Safari</td><td className="py-3 pr-3">High</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">₹450-700</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">Oct-May</td><td className="py-3 pr-3">★★★★</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Best Time */}
              <section id="best-time" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Best Time</p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Best Time to Propose in Jaipur</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <Landmark size={20} className="text-green-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-green-800">Peak Season (Oct-Nov)</h3>
                    <p className="mt-2 text-[13px] text-green-700">Pleasant, clear skies, festivals</p>
                    <p className="mt-1 text-[12px] text-green-600">20-32°C. Best for sunset fort proposals, garden walks, and rooftop dinners. Book well ahead.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <Thermometer size={20} className="text-blue-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-blue-800">Winter (Dec-Feb)</h3>
                    <p className="mt-2 text-[13px] text-blue-700">Cool, pleasant, festive</p>
                    <p className="mt-1 text-[12px] text-blue-600">8-25°C. Best for luxury hotel proposals, daytime exploration, and cultural events. Peak tourist season.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <Sun size={20} className="text-amber-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-amber-800">Spring-Summer (Mar-Jun)</h3>
                    <p className="mt-2 text-[13px] text-amber-700">Hot but value-driven</p>
                    <p className="mt-1 text-[12px] text-amber-600">25-45°C. Early morning or indoor proposals only. Hotel rates drop 30-50%. Good for luxury deals.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <Cloud size={20} className="text-orange-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-orange-800">Monsoon (Jul-Sep)</h3>
                    <p className="mt-2 text-[13px] text-orange-700">Lush, fewer crowds</p>
                    <p className="mt-1 text-[12px] text-orange-600">25-35°C. Lush Aravalli hills, budget rates, romantic hotel courtyard proposals. Occasional rain.</p>
                  </div>
                </div>
              </section>

              {/* Weather Guide */}
              <section id="weather-guide" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Weather Guide</p>
                <h2 id="weather-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Jaipur Weather Guide</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#E2725B]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]">Month</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Avg Temp</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Rainfall</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Crowd</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Hotel Rates</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium">January</td><td className="py-3 pr-4">8-22°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Very High</td><td className="py-3 pr-4">Peak</td><td className="py-3 pr-4">Cool weather, festivals</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">February</td><td className="py-3 pr-4">10-25°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">High</td><td className="py-3 pr-4">Peak</td><td className="py-3 pr-4">Clear skies, forts</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">March-April</td><td className="py-3 pr-4">15-38°C</td><td className="py-3 pr-4">Low-Med</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Early morning proposals</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">May-June</td><td className="py-3 pr-4">25-45°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Budget, indoor luxury</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">July-September</td><td className="py-3 pr-4">24-35°C</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Monsoon greenery, deals</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">October</td><td className="py-3 pr-4">20-32°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Best weather, festivals</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">November</td><td className="py-3 pr-4">12-28°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">High</td><td className="py-3 pr-4">High</td><td className="py-3 pr-4">Perfect for everything</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">December</td><td className="py-3 pr-4">8-24°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Very High</td><td className="py-3 pr-4">Peak</td><td className="py-3 pr-4">Christmas, festive romance</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
                  <p className="text-[13px] text-amber-800"><strong>Jaipur Note:</strong> Jaipur is at 431 metres — no altitude concerns. The temperature difference between day and night can be significant in winter (8-25°C). Summer afternoons (April-June) can reach 45°C — always plan outdoor proposals for early morning or sunset. Carry water and a hat for summer visits.</p>
                </div>
              </section>

              {/* Sunrise vs Sunset */}
              <section id="sunrise-vs-sunset" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Timing</p>
                <h2 id="sun-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Sunrise vs Sunset Proposals in Jaipur</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#E2725B]/20">
                        <th className="py-3 pr-4 font-bold">Factor</th>
                        <th className="py-3 pr-4 font-bold">Sunrise (6-7:30 AM)</th>
                        <th className="py-3 pr-4 font-bold">Sunset (4:30-6 PM)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium">Light</td><td className="py-3 pr-4">Soft golden on pink sandstone</td><td className="py-3 pr-4">Warm orange glow on palaces</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Crowds</td><td className="py-3 pr-4">Minimal — near empty</td><td className="py-3 pr-4">Moderate-high at popular spots</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Temperature</td><td className="py-3 pr-4">Coolest (8-15°C in winter)</td><td className="py-3 pr-4">Cooling, pleasant (20-25°C)</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Best Locations</td><td className="py-3 pr-4">Amber Fort, Central Park, Jal Mahal</td><td className="py-3 pr-4">Nahargarh Fort, Amber Fort, Patrika Gate</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 rounded-xl border border-[#E2725B]/10 bg-[#FFF8F5] p-5">
                  <p className="text-[13px] text-[#4a4a4a]"><strong>Timing Tip:</strong> For Amber Fort sunset, the fort closes at 5:30 PM — reach by 4 PM to explore. For Nahargarh sunset, reach by 4:30 PM — the gates close at 5:30 PM but the view changes dramatically from 4:30-5:30 PM. For Patrika Gate, the golden hour at 4-5 PM in winter and 5-6 PM in summer provides the most vibrant colours.</p>
                </div>
              </section>

              {/* Budget Guide */}
              <section id="budget-guide" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Budget Guide</p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Jaipur Proposal Budget Guide</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#E2725B]/20">
                        <th className="py-3 pr-4 font-bold">Budget Level</th>
                        <th className="py-3 pr-4 font-bold">Cost Range</th>
                        <th className="py-3 pr-4 font-bold">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium">Free</td><td className="py-3 pr-4">₹0</td><td className="py-3 pr-4">Central Park, Jal Mahal viewpoint, Hawa Mahal exterior</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Budget</td><td className="py-3 pr-4">Under ₹2,000</td><td className="py-3 pr-4">Patrika Gate, Nahargarh Fort, local cafe dinner</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Medium</td><td className="py-3 pr-4">₹5,000-20,000</td><td className="py-3 pr-4">Jhalana Safari, Amber Fort with photographer, rooftop dinner</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">High</td><td className="py-3 pr-4">₹20,000-75,000</td><td className="py-3 pr-4">Jai Mahal Palace, Fairmont Jaipur dinner, Chokhi Dhani</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Ultra Luxury</td><td className="py-3 pr-4">₹75,000+</td><td className="py-3 pr-4">Rambagh Palace, The Oberoi Rajvilas, Samode Palace</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="text-[15px] font-bold text-green-800 mb-3">Money-Saving Tips</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Visit in July-September for 30-50% lower hotel rates</li>
                      <li className="flex items-start gap-2 text-[12px] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Central Park and Panna Meena Ka Kund are completely free</li>
                      <li className="flex items-start gap-2 text-[12px] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Nahargarh Fort entry just ₹50 — best sunset value in Jaipur</li>
                      <li className="flex items-start gap-2 text-[12px] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Weekday visits to Amber Fort = near-empty corridors</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
                    <h3 className="text-[15px] font-bold text-amber-800 mb-3">What Costs What</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" />Flight from Delhi: ₹3,000-6,000 per person</li>
                      <li className="flex items-start gap-2 text-[12px] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" />Mid-range hotel: ₹2,500-5,000 per night</li>
                      <li className="flex items-start gap-2 text-[12px] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" />Proposal photographer: ₹3,000-15,000</li>
                      <li className="flex items-start gap-2 text-[12px] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" />Amber Fort entry: ₹500 per person (Indians)</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Proposal Packages */}
              <section id="proposal-packages" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Luxury Packages</p>
                <h2 id="packages-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Luxury Proposal Packages in Jaipur</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#E2725B]/20">
                        <th className="py-3 pr-4 font-bold">Hotel</th>
                        <th className="py-3 pr-4 font-bold">Cost</th>
                        <th className="py-3 pr-4 font-bold">Inclusions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium">Rambagh Palace</td><td className="py-3 pr-4">₹75,000-2,00,000</td><td className="py-3 pr-4">Private courtyard dinner, Mughal garden setup, photographer, folk music, spa</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">The Oberoi Rajvilas</td><td className="py-3 pr-4">₹1,00,000-2,50,000</td><td className="py-3 pr-4">Lily pond pavilion dinner, flower decorations, photographer, couple spa, butler</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Fairmont Jaipur</td><td className="py-3 pr-4">₹35,000-80,000</td><td className="py-3 pr-4">Aravalli view lawn dinner, photographer, cake, room decoration</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Jai Mahal Palace</td><td className="py-3 pr-4">₹30,000-75,000</td><td className="py-3 pr-4">Mughal garden dinner, photographer, coordinator, heritage suite upgrade</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Samode Palace</td><td className="py-3 pr-4">₹40,000-1,00,000</td><td className="py-3 pr-4">Private palace stay, courtyard dinner, traditional performance, photographer</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Chokhi Dhani</td><td className="py-3 pr-4">₹15,000-35,000</td><td className="py-3 pr-4">Private garden setup, Rajasthani dinner, cultural show, camel ride</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Photography Guide */}
              <section id="photography-guide" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Photography</p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Jaipur Proposal Photography Guide</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Best Times for Photos</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Golden hour in Jaipur — the hour before sunset — provides the most spectacular light for photographs. The pink sandstone of Amber Fort, Hawa Mahal, and City Palace glows warm during this time. For Amber Fort, 4-5:30 PM offers golden light on the ramparts. For Patrika Gate, 3:30-5 PM provides the best light filtering through the colourful corridors. Avoid midday (11 AM-3 PM) when harsh sun creates deep shadows on the sandstone and washes out the pink tones.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Hiring a Photographer</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Hire a Jaipur-based photographer who specialises in heritage location shoots. Many Delhi photographers also travel to Jaipur regularly for shoots. Budget ₹3,000-15,000 for a local photographer. For Amber Fort and City Palace shoots, ensure the photographer has prior permission arranged — professional photography permits are required at heritage sites. Ask for sample galleries shot at the specific palace or garden you've chosen.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Best Photo Locations</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Amber Fort's Maota Lake side offers the iconic fort-reflection shot at sunset. Patrika Gate's nine pavilions provide colourful, framed backdrops. Nahargarh Fort's panoramic city view creates dramatic, wide-angle shots. Rambagh Palace's Mughal Gardens offer luxury heritage settings. Panna Meena Ka Kund's geometric stepwell creates stunning symmetrical compositions. Sisodia Rani Garden's painted pavilions provide intimate, romantic frames.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">What to Wear for Photos</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Light colours work best against Jaipur's pink and sandstone architecture — cream, blush, mint, powder blue, and white. For Amber Fort, flowing fabrics that catch the breeze photograph beautifully on the ramparts. For palace proposals at Rambagh or Samode, elegant semi-formal attire suits the royal setting. Avoid heavy dark colours that might clash with the warm Rajasthani palette. Traditional Rajasthani attire adds a magical touch for heritage location proposals.</p>
                  </div>
                </div>
              </section>

              {/* 25 Proposal Ideas */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">The Complete List</p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">25 Best Jaipur Proposal Ideas</h2>
                <p className="mt-4 text-[15px] text-[#4a4a4a]">Explore our curated selection of 25 Jaipur proposal locations, organised by category.</p>

                <nav className="mt-8 flex flex-wrap gap-2" aria-label="Proposal categories">
                  {groupedCategories.map((cat) => (
                    <a key={cat.id} href={`#cat-${cat.id}`} className="rounded-full border border-[#E2725B]/20 px-4 py-2 text-[12px] font-medium text-[#4a4a4a] transition-all hover:border-[#E2725B]/40 hover:bg-[#E2725B]/5 hover:text-[#E2725B]">{cat.label}</a>
                  ))}
                </nav>

                {groupedCategories.map((cat) => {
                  const locations = getLocationsByCategory([cat.id]);
                  if (locations.length === 0) return null;
                  return (
                    <section key={cat.id} id={`cat-${cat.id}`} className="mt-16 scroll-mt-24">
                      <h3 id={`cat-${cat.id}-heading`} className="font-['Playfair_Display'] text-[24px] sm:text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171717] border-b border-[#E2725B]/20 pb-4">{cat.label}</h3>
                      <div className="mt-8 grid gap-8 sm:grid-cols-2">
                        {locations.map((loc, idx) => (
                          <article key={idx} className="group rounded-xl border border-[#171717]/10 p-6 transition-all hover:border-[#E2725B]/30 hover:shadow-md">
                            <div className="flex items-start justify-between gap-4">
                              <h4 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] group-hover:text-[#E2725B]">{loc.title}</h4>
                              {loc.editorsPick && <span className="shrink-0 rounded-full bg-[#E2725B]/10 px-3 py-1 text-[10px] font-semibold text-[#E2725B]">Editor's Pick</span>}
                            </div>
                            <p className="mt-2 text-[12px] text-[#E2725B]/70 font-medium flex items-center gap-1.5"><MapPin size={12} />{loc.location}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.budgetLabel}</span>
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.altitude} m</span>
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.privacy}</span>
                            </div>
                            <p className="mt-4 text-[13px] leading-[1.8] text-[#4a4a4a]">{loc.whyItWorks}</p>
                            <div className="mt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E2725B]/60 mb-2">Planning Tips</p>
                              <ul className="space-y-1.5">
                                {loc.planningDetails.map((tip, tipIdx) => (
                                  <li key={tipIdx} className="flex items-start gap-2 text-[12px] text-[#4a4a4a]"><CheckCircle size={12} className="mt-0.5 shrink-0 text-[#E2725B]" />{tip}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E2725B]/60 mb-1">Photo Ops</p>
                              <p className="text-[12px] text-[#4a4a4a]">{loc.photoOps}</p>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E2725B]/60 mb-1">Celebrate After</p>
                              <p className="text-[12px] text-[#4a4a4a]">{loc.nearbyCelebration}</p>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E2725B]/60 mb-1">Nearby Hotel</p>
                              <p className="text-[12px] text-[#4a4a4a]">{loc.nearbyHotel}</p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </section>

              {/* Weekend Itinerary */}
              <section id="weekend-itinerary" className="mt-24 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Itinerary</p>
                <h2 id="itinerary-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Jaipur Proposal Weekend Itinerary</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#E2725B]/10 bg-[#FFF8F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2725B] mb-2">Day 1</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold mb-3">Arrival & Pink City</h3>
                    <ul className="space-y-2 text-[13px]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Arrive at Jaipur International Airport</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Check into Rambagh Palace or Fairmont Jaipur</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Evening visit to Patrika Gate for sunset photos</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Dinner at Bar Palladio or Copper Chimney</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#E2725B]/10 bg-[#FFF8F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2725B] mb-2">Day 2</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold mb-3">The Proposal Day</h3>
                    <ul className="space-y-2 text-[13px]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Early morning at Amber Fort (8 AM opening)</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Breakfast at your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" /><strong>THE PROPOSAL</strong> at your chosen location</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Celebration dinner at hotel or 1135 AD</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#E2725B]/10 bg-[#FFF8F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2725B] mb-2">Day 3</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold mb-3">Celebration & Explore</h3>
                    <ul className="space-y-2 text-[13px]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Late breakfast at your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Visit City Palace and Jantar Mantar</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Lunch at The Verandah or Dragon House rooftop</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Depart with memories to last a lifetime</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Checklist */}
              <section id="proposal-checklist" className="mt-24 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Checklist</p>
                <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Jaipur Proposal Planning Checklist</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { item: "Choose proposal location and book 3-4 weeks ahead", done: true },
                    { item: "Book transport to Jaipur (flight or Shatabdi from Delhi)", done: true },
                    { item: "Reserve hotel for the proposal weekend", done: true },
                    { item: "Hire proposal photographer and confirm timing", done: true },
                    { item: "Arrange the ring — keep in hotel safe till the moment", done: false },
                    { item: "Book post-proposal celebration dinner", done: false },
                    { item: "Plan backup option in case of summer heat or rain", done: false },
                    { item: "Get photography permits for heritage locations (Amber, City Palace)", done: false },
                    { item: "Check fort closing times — Amber closes 5:30 PM, Nahargarh 5:30 PM", done: false },
                    { item: "Pack light summer clothes for day, woollens for winter evenings", done: false },
                    { item: "Book Jhalana leopard safari 1-2 weeks ahead if applicable", done: false },
                    { item: "Samode Palace transfers: confirm taxi or car rental 2 days ahead", done: false },
                  ].map((check, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-lg border border-[#171717]/10 p-4">
                      <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${check.done ? "border-green-500 bg-green-50" : "border-[#E2725B]/30"}`}>
                        {check.done && <CheckCircle size={14} className="text-green-500" />}
                      </div>
                      <p className={`text-[13px] ${check.done ? "text-[#4a4a4a] line-through opacity-50" : "text-[#171717]"}`}>{check.item}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Common Mistakes */}
              <section id="common-mistakes" className="mt-24 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Mistakes to Avoid</p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Common Jaipur Proposal Mistakes</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Amber Fort during peak hours (11 AM-3 PM)", fix: "Go at 8 AM opening or 4 PM before sunset. These are the least crowded and most photogenic times." },
                    { mistake: "Not checking fort closing times before your visit", fix: "Amber Fort closes at 5:30 PM, Nahargarh at 5:30 PM. Arrive 1.5 hours before closing for sunset proposals." },
                    { mistake: "Forgetting photography permits for heritage sites", fix: "Amber Fort and City Palace require permits for professional cameras. Arrange through the Rajasthan Tourism office or your photographer." },
                    { mistake: "Proposing at Nahargarh on a weekend sunset", fix: "Weekend sunsets at Nahargarh are packed. Visit on a weekday or use the quieter Nahargarh Biological Park side." },
                    { mistake: "Underestimating Jaipur summer heat (April-June)", fix: "Temperatures reach 45°C. Plan outdoor proposals before 9 AM or after 5 PM. Have an air-conditioned indoor backup." },
                  ].map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-[#E2725B]/10 p-5">
                      <p className="text-[13px] font-bold text-[#171717] mb-1"><span className="text-[#E2725B]">Mistake {idx + 1}:</span> {item.mistake}</p>
                      <p className="text-[13px] text-[#4a4a4a]"><strong>Fix:</strong> {item.fix}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Nearby Experiences */}
              <section id="nearby-experiences" className="mt-24 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Nearby Experiences</p>
                <h2 id="nearby-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Romantic Experiences Near Jaipur</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#E2725B]/10 bg-[#FFF8F5] p-6">
                    <Heart size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Samode Palace Stay</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">A 42-km drive through Rajasthan villages leads to this hidden heritage palace hotel with frescoed halls, mirror-work rooms, and complete privacy.</p>
                  </div>
                  <div className="rounded-xl border border-[#E2725B]/10 bg-[#FFF8F5] p-6">
                    <Heart size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Chand Baori Stepwell</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">One of India's deepest and most spectacular stepwells in Abhaneri, 95 km from Jaipur — a dramatic, unique backdrop for adventurous couples.</p>
                  </div>
                  <div className="rounded-xl border border-[#E2725B]/10 bg-[#FFF8F5] p-6">
                    <Heart size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Jaipur Night Bazaar</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Explore Johari Bazaar and Bapu Bazaar at night for traditional Rajasthani jewellery, textiles, and handicrafts — a perfect post-proposal celebration.</p>
                  </div>
                </div>
              </section>

              {/* FAQ */}
              <section id="faq" className="mt-24 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Frequently Asked Questions</p>
                <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Everything About Jaipur Proposal Ideas</h2>
                <div className="mt-10 space-y-4">
                  {faqItems.map((faq) => (
                    <details key={faq.question} className="group border-b border-[#171717]/10 pb-4">
                      <summary className="flex cursor-pointer items-center justify-between py-3 text-[15px] font-medium text-[#171717] marker:hidden">
                        {faq.question}
                        <span className="text-[20px] text-[#E2725B]/40 transition-transform duration-300 group-open:rotate-45">+</span>
                      </summary>
                      <div className="mt-2 text-[14px] leading-[1.9] text-[#4a4a4a]">{faq.answer}</div>
                    </details>
                  ))}
                </div>
              </section>

              {/* Related Guides */}
              <section id="related" className="mt-24 scroll-mt-24">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Related Guides</p>
                  <h2 id="related-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">More LoveVerse Guides for Your Proposal</h2>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {internalLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all hover:border-[#E2725B]/30 hover:bg-[#E2725B]/5">
                      <span className="text-[14px] font-medium text-[#171717] transition-colors group-hover:text-[#E2725B]">{link.label}</span>
                      <ArrowRight size={14} className="text-[#E2725B]/40 transition-all group-hover:text-[#E2725B] group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </section>

              {/* More Destinations */}
              <section className="mt-16 scroll-mt-24">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">More Destinations</p>
                  <h2 id="destinations-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Explore More Proposal Destinations</h2>
                </div>
                <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { label: "Shimla", href: "/proposal-ideas/shimla-proposal-ideas" },
                    { label: "Manali", href: "/proposal-ideas/manali-proposal-ideas" },
                    { label: "Goa", href: "/proposal-ideas/goa-proposal-ideas" },
                    { label: "Udaipur", href: "/proposal-ideas/udaipur-proposal-ideas" },
                    { label: "Ooty", href: "/proposal-ideas/ooty-proposal-ideas" },
                    { label: "Kochi", href: "/proposal-ideas/kochi-proposal-ideas" },
                    { label: "Chennai", href: "/proposal-ideas/chennai-proposal-ideas" },
                    { label: "Kolkata", href: "/proposal-ideas/kolkata-proposal-ideas" },
                    { label: "Mumbai", href: "/proposal-ideas/mumbai-proposal-ideas" },
                    { label: "Hyderabad", href: "/proposal-ideas/hyderabad-proposal-ideas" },
                    { label: "Bangalore", href: "/proposal-ideas/bangalore-proposal-ideas" },
                    { label: "Pune", href: "/proposal-ideas/pune-proposal-ideas" },
                    { label: "Delhi", href: "/proposal-ideas/delhi-proposal-ideas" },
                    { label: "India Proposal Ideas", href: "/proposal-ideas/india" },
                  ].map((dest) => (
                    <Link key={dest.label} href={dest.href} className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-5 py-4 transition-all hover:border-[#E2725B]/30 hover:bg-[#E2725B]/5">
                      <span className="text-[14px] font-medium text-[#171717] transition-colors group-hover:text-[#E2725B]">{dest.label}</span>
                      <ArrowRight size={14} className="text-[#E2725B]/40 transition-all group-hover:text-[#E2725B] group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </section>

              {/* EEAT */}
              <section className="mt-24">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">How We Research</p>
                  <h2 id="trust-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Our Approach to Quality Content</h2>
                </div>
                <div className="mt-10 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Star size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Thorough Research</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Our team researches each Jaipur proposal location using official Rajasthan Tourism Board information, luxury hotel sources, and verified local guidance to ensure accuracy.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Locally Informed</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Location details come from official sources and verified traveller experiences. We update information as venues change their policies, timings, and pricing.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Shield size={24} className="text-[#E2725B]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Genuinely Helpful</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Every tip, budget estimate, and planning detail is designed to help you successfully plan a Jaipur proposal with practical, actionable advice you can trust.</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                  <Shield size={12} />
                  <span>Updated by <Link href="/authors/loveverse-editorial-team" className="text-[#E2725B] hover:underline">LoveVerse Editorial Team</Link> — July 24, 2026</span>
                </div>
              </section>

            </div>
          </div>
        </div>

        {/* Final CTA */}
        <section className="mt-40 relative overflow-hidden bg-[#171717] px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="relative z-10 text-center max-w-[700px] mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#E2725B]/60">Your Love Story Starts Here</p>
            <h2 className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              Ready to Pop the Question in <span className="block italic text-[#E2725B]">Jaipur?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From the Amber Fort's honey-hued ramparts at sunset and Nahargarh's panoramic Pink City views to the Oberoi Rajvilas lily pond luxury and Patrika Gate's vibrant corridors — choose your perfect Jaipur moment.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/proposal-ideas" className="inline-flex items-center gap-3 border-b-2 border-[#E2725B] pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors hover:text-[#E2725B]">
                Explore All Proposal Ideas <ArrowRight size={14} />
              </Link>
              <Link href="/proposal-ideas/india" className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors hover:text-[#E2725B] hover:border-[#E2725B]">
                India Proposal Guide <ArrowRight size={14} />
              </Link>
              <Link href="/gifts/proposal-gifts" className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors hover:text-[#E2725B] hover:border-[#E2725B]">
                Proposal Gifts <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}