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

const SLUG = "visakhapatnam-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-pradeep-rvs-880793-12338329_qk3vwi.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 14;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Best Visakhapatnam Proposal Ideas: 25 Romantic Places (2026)",
  description:
    "Looking for the perfect place to propose in Visakhapatnam? Discover 25 romantic beaches, hilltops, luxury resorts, hidden gems, budgets, sunset tips and local planning advice.",
  keywords: [
    "Visakhapatnam proposal ideas",
    "best places to propose in Visakhapatnam",
    "romantic places in Visakhapatnam",
    "proposal places Visakhapatnam",
    "luxury proposal Visakhapatnam",
    "budget proposal Visakhapatnam",
    "private proposal Visakhapatnam",
    "beach proposal Visakhapatnam",
    "hilltop proposal Visakhapatnam",
    "proposal ideas for girlfriend Visakhapatnam",
    "proposal planner Visakhapatnam",
    "engagement proposal Visakhapatnam",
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
    title: "Best Visakhapatnam Proposal Ideas: 25 Romantic Places (2026)",
    description:
      "Looking for the perfect place to propose in Visakhapatnam? Discover 25 romantic beaches, hilltops, luxury resorts, hidden gems, budgets, sunset tips and local planning advice.",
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
        alt: "Visakhapatnam proposal ideas — romantic sunset at Rushikonda Beach with golden sand and blue waters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Visakhapatnam Proposal Ideas: 25 Romantic Places (2026)",
    description:
      "Looking for the perfect place to propose in Visakhapatnam? Discover 25 romantic beaches, hilltops, luxury resorts, hidden gems, budgets, sunset tips and local planning advice.",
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
    question: "What is the most romantic place to propose in Visakhapatnam?",
    answer:
      "Rushikonda Beach at sunset is widely considered the most romantic spot in Visakhapatnam, with golden sand, gentle waves, and the sun setting over the Bay of Bengal. Kailasagiri Hilltop offers panoramic coastal views that are equally breathtaking. For a luxury proposal, The Park Visakhapatnam's rooftop or Novotel's beachfront terrace are exceptional choices. Yarada Beach provides a more secluded, intimate setting with its pristine shoreline and surrounding hills.",
  },
  {
    question: "Which place in Visakhapatnam offers the most privacy for a proposal?",
    answer:
      "Yarada Beach is the most private option — it's less frequented than Rushikonda and offers quiet coves surrounded by hills. Mangamaripeta Beach is another secluded gem with minimal crowds on weekdays. For complete privacy, book a private dinner at The Park Visakhapatnam's rooftop or arrange a sunset cruise along the coast. Thotlakonda Buddhist Monastery offers a unique, peaceful setting with almost no visitors on weekdays.",
  },
  {
    question: "What is the best time of year to propose in Visakhapatnam?",
    answer:
      "October to March is the ideal season with pleasant temperatures (20-30°C), low humidity, and clear skies. December and January are the coolest months, perfect for beach and hilltop proposals. April to June is hot and humid (30-38°C) — best for early morning or evening proposals at air-conditioned venues. July to September brings monsoon rains but transforms the surrounding hills into lush green landscapes with dramatic cloudy skies.",
  },
  {
    question: "Can I propose on a budget in Visakhapatnam?",
    answer:
      "Absolutely. A proposal at RK Beach promenade or Tenneti Park costs nothing — just the ring and a heartfelt moment. Budget ₹500-2,000 for flowers and a small celebration at a beachside spot. Many beachfront restaurants will arrange a special table at no extra cost if you inform them in advance. Budget hotels near the beach start at ₹1,500-3,000 per night. The city's public beaches, parks, and hilltop viewpoints offer free or minimal entry fees.",
  },
  {
    question: "Which Visakhapatnam hotel offers the best proposal experience?",
    answer:
      "The Park Visakhapatnam offers the best luxury proposal experience with its stunning rooftop restaurant, beachfront location, and dedicated romance packages. Novotel Visakhapatnam Varun Beach provides modern luxury with direct beach access and a beautiful pool area. The Dolphin Hotel offers classic comfort with panoramic bay views. Welcomhotel Devee Rayala provides heritage-inspired luxury. Always contact the hotel's concierge in advance to arrange proposal-specific services like flower decorations, cake, and photography.",
  },
  {
    question: "What are the best sunset proposal spots in Visakhapatnam?",
    answer:
      "Rushikonda Beach is the undisputed king of Visakhapatnam sunsets, with the sun setting directly over the Bay of Bengal. Kailasagiri Hilltop offers a panoramic sunset view over the entire coastline. Dolphin's Nose viewpoint provides a dramatic sunset over the sea and the lighthouse. Yarada Beach offers a quieter sunset experience with fewer crowds. For a unique perspective, book a sunset cruise from the Visakhapatnam Port or Beach Road jetty.",
  },
  {
    question: "Is Visakhapatnam or Goa better for a beach proposal?",
    answer:
      "Visakhapatnam offers a more peaceful, less commercialised beach experience compared to Goa. The beaches here are cleaner, less crowded, and surrounded by hills that add dramatic scenery. Goa has more party atmosphere and nightlife options for post-proposal celebrations. Visakhapatnam is better for couples seeking a quiet, intimate beach proposal with natural beauty. Goa is better for those who want a vibrant celebration scene. Both are excellent — it depends on your preferred atmosphere.",
  },
  {
    question: "What budget do I need for a Visakhapatnam proposal?",
    answer:
      "A basic proposal at a public beach or park costs under ₹1,000. A mid-range proposal at a beachfront restaurant with a special dinner costs ₹2,500-7,000. A luxury hotel proposal with a private dinner costs ₹8,000-30,000. A private sunset cruise costs ₹4,000-15,000. A full destination proposal with 3-4 days at a luxury hotel could cost ₹30,000-1,20,000. The ring is additional in all cases. Visakhapatnam is generally more affordable than metros like Mumbai or Bangalore.",
  },
  {
    question: "What are the best beach proposal spots in Visakhapatnam?",
    answer:
      "Rushikonda Beach is the most popular with golden sand and water sports facilities. Yarada Beach offers seclusion and pristine natural beauty surrounded by hills. RK Beach is the city's main beach with a lively promenade and the iconic INS Kursura submarine museum nearby. Bheemunipatnam Beach offers a quieter experience with a historic Dutch cemetery nearby. Mangamaripeta Beach is a hidden gem with crystal-clear waters and minimal crowds — perfect for an intimate proposal.",
  },
  {
    question: "Is a hilltop proposal possible in Visakhapatnam?",
    answer:
      "Yes, Visakhapatnam is famous for its hilltop viewpoints. Kailasagiri is the most accessible with a ropeway, landscaped gardens, and panoramic views of the coastline. Dolphin's Nose offers a dramatic cliffside viewpoint with a lighthouse. Ross Hill Church provides a peaceful hilltop setting with colonial-era architecture. Yarada Hills viewpoint offers a stunning vantage point overlooking Yarada Beach. All are accessible by road and offer spectacular sunset views.",
  },
  {
    question: "What are some unique proposal ideas in Visakhapatnam?",
    answer:
      "A proposal inside the INS Kursura submarine museum is uniquely Visakhapatnam — the historic submarine setting is unforgettable. A train journey through the Araku Valley with its tunnels and waterfalls ending with a proposal at the tribal museum is deeply romantic. A sunset cruise along the coast offers a private, waterborne proposal. A proposal at the Borra Caves with natural rock formations as your backdrop is adventurous and unique. A picnic at Thotlakonda Buddhist Monastery combines history with tranquillity.",
  },
  {
    question: "How do I plan a proposal at Rushikonda Beach?",
    answer:
      "Visit on a weekday evening around 4:00-4:30 PM to secure a good spot before the sunset crowd arrives. The best proposal location is on the southern end of the beach where the hills meet the sand. Bring a small picnic setup with flowers and a cake. Hire a hidden photographer positioned on the nearby rocks or hill slope. After the proposal, head to a nearby beachfront restaurant like The Beach House or Waves for a celebratory dinner. Avoid weekends when the beach is most crowded.",
  },
  {
    question: "What is the best time of day to propose in Visakhapatnam?",
    answer:
      "Sunset (5:00-6:00 PM in winter, 5:30-6:30 PM in summer) offers the most beautiful natural light and romantic atmosphere. Early morning (5:30-6:30 AM) at Yarada Beach or Kailasagiri offers peace and solitude with stunning sunrise views. Late evening (7:00-9:00 PM) at a rooftop restaurant or beachfront café offers a sophisticated, city-lit ambiance. Avoid midday (11:00 AM-3:00 PM) when the sun is harsh and temperatures are highest, especially on the beach.",
  },
  {
    question: "Are there any hidden gem proposal spots in Visakhapatnam?",
    answer:
      "Thotlakonda Buddhist Monastery is a hidden archaeological gem on a hilltop overlooking the sea — peaceful and almost empty on weekdays. Mangamaripeta Beach is a secluded cove with crystal-clear waters accessible via a short trek. Katiki Waterfalls near Araku Valley offers a stunning natural setting surrounded by lush forest. Gambheeram Beach is a quiet fishing village beach with authentic coastal charm. The Dutch Cemetery at Bheemunipatnam offers a hauntingly beautiful heritage setting by the sea.",
  },
  {
    question: "What should I consider when proposing during Visakhapatnam's monsoon?",
    answer:
      "Monsoon (July-September) brings moderate to heavy rainfall, so always have a solid indoor backup plan. Luxury hotels with sea-view rooms and indoor restaurants are ideal. The rain transforms the surrounding hills into lush green landscapes, and the beaches are nearly empty — offering rare privacy. Carry an umbrella and choose venues with covered walkways. The advantage is significantly fewer crowds and lower hotel rates — up to 50% off peak season prices. The Araku Valley is especially beautiful during monsoon with active waterfalls.",
  },
  {
    question: "Can I arrange a photographer for a Visakhapatnam proposal?",
    answer:
      "Yes, many professional photographers in Visakhapatnam specialise in proposal and engagement photography. Hire a photographer who knows the best beach and hilltop spots and lighting conditions. A hidden photographer with a zoom lens (70-200mm) can capture the surprise moment without being noticed. Budget ₹4,000-12,000 for a professional proposal photography package. Many photographers offer ring-holding services and can help coordinate the perfect moment. Book at least two weeks in advance, especially during peak season.",
  },
  {
    question: "What are the best post-proposal celebration options in Visakhapatnam?",
    answer:
      "Beach Road offers the best concentration of celebratory dining options — from fine dining at The Park's rooftop to casual elegance at Waves Restaurant. For a seafood celebration, book a table at Coastal Kitchen or Nautilus. The Dolphin Hotel's Bay View restaurant offers stunning sea views. For a unique experience, book a private dinner at a beachfront shack on Rushikonda Beach. For a quiet end to the evening, a late-night walk along RK Beach promenade is deeply romantic.",
  },
  {
    question: "Is Visakhapatnam safe for a surprise proposal?",
    answer:
      "Visakhapatnam is very safe for couples, especially at popular tourist spots and upscale venues. The city has a relaxed, friendly atmosphere compared to larger metros. Stick to well-lit, populated areas for evening proposals. Rushikonda Beach, RK Beach, and Kailasagiri have good security and are safe until late evening. For beach proposals, visit during daylight hours or early evening. Always keep your ring secure — use a zippered pocket or a dedicated ring box. Inform hotel or restaurant staff about your plan — they can help ensure everything goes smoothly.",
  },
];

// ── 25 Visakhapatnam Proposal Locations ────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── BEACHES & COASTLINE ──
  {
    title: "Rushikonda Beach Sunset Proposal",
    location: "Rushikonda Beach, Beach Road, Visakhapatnam",
    category: "Beach",
    bestTime: "4:00-5:30 PM (Oct-Mar) / 5:00-6:30 PM (Apr-Sep)",
    budget: "Free entry; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular beach",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Rushikonda Beach is Visakhapatnam's crown jewel — a crescent of golden sand framed by gentle hills and the vast Bay of Bengal. The beach's Blue Flag certification speaks to its pristine condition and world-class facilities. The sunset here is spectacular, with the sun painting the sky in shades of orange and pink as it dips into the sea. The gentle waves, soft sand, and cool sea breeze create a naturally romantic atmosphere. The southern end of the beach, where the hills meet the sand, offers a quieter spot with stunning photo opportunities.",
    planningTips: [
      "Visit on a weekday for fewer crowds and more privacy",
      "The southern end near the hill slope is the most photogenic spot",
      "Arrive 30 minutes before sunset for the perfect golden hour light",
      "Avoid weekends when the beach is most crowded with locals and tourists",
    ],
    photoOps: "Golden sand at sunset, Bay of Bengal horizon, hill-framed coastline, golden hour beach portraits",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at The Beach House or Waves Restaurant on Beach Road",
    editorsPick: true,
  },
  {
    title: "Yarada Beach Private Cove Proposal",
    location: "Yarada Beach, Yarada Village, 15 km from Visakhapatnam",
    category: "Beach",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Very High — secluded beach",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Yarada Beach is Visakhapatnam's best-kept secret — a pristine stretch of sand surrounded by hills on three sides and the sea on the fourth. The beach is less frequented than Rushikonda, offering a sense of discovery and privacy. The natural cove formation creates a sheltered, intimate setting perfect for a proposal. The hills covered in lush vegetation frame the beach beautifully, and the water here is crystal clear. The journey to Yarada through winding hill roads adds to the sense of adventure.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The best spot is in the centre of the cove where the hills frame the beach",
      "Bring your own water and snacks — facilities are limited",
      "The road to Yarada is narrow and winding — drive carefully",
    ],
    photoOps: "Secluded cove with hill backdrop, crystal-clear waters, pristine sand, dramatic cliff views",
    difficulty: "Easy",
    nearbyCelebration: "Drive back to Visakhapatnam for dinner at a Beach Road restaurant",
    editorsPick: true,
  },
  {
    title: "RK Beach Promenade Proposal",
    location: "Ramakrishna Beach, Beach Road, Visakhapatnam",
    category: "Beach",
    bestTime: "5:00-7:00 PM",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Low — popular promenade",
    crowd: "Weekdays: High | Weekends: Very High",
    whyItWorks: "RK Beach is the heart of Visakhapatnam's beachfront — a lively promenade with the iconic INS Kursura submarine museum, the War Memorial, and the TU 142 aircraft museum as landmarks. The wide walkway, sea-facing benches, and landscaped gardens create a vibrant urban beach setting. Proposing here, with the submarine as an unexpected backdrop, is uniquely Visakhapatnam. The evening atmosphere with families, couples, and street food vendors creates a joyful, celebratory mood.",
    planningTips: [
      "Visit on a weekday evening for a slightly quieter experience",
      "The area near the submarine museum offers the most unique photo backdrop",
      "Propose during sunset for the best natural light",
      "Combine with a visit to the nearby Matsyadarshini Aquarium",
    ],
    photoOps: "INS Kursura submarine backdrop, Bay of Bengal sunset, War Memorial, lively promenade atmosphere",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a Beach Road restaurant or street food along the promenade",
  },
  {
    title: "Bheemunipatnam Beach Heritage Proposal",
    location: "Bheemunipatnam Beach, Bheemunipatnam, 30 km from Visakhapatnam",
    category: "Beach",
    bestTime: "3:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — quiet beach town",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Bheemunipatnam is a historic beach town at the confluence of the Gosthani River and the Bay of Bengal. The beach here is wide, clean, and remarkably quiet compared to Visakhapatnam's main beaches. The nearby Dutch Cemetery, with its 17th-century tombstones, adds a layer of colonial history. The river meeting the sea creates a unique landscape of sandbars and tidal pools. The peaceful atmosphere and historic surroundings make this a deeply romantic and culturally rich proposal setting.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The best spot is where the river meets the sea — a unique natural setting",
      "Explore the Dutch Cemetery and the old church for a heritage walk",
      "Combine with a visit to the nearby Bheemunipatnam lighthouse",
    ],
    photoOps: "River-meets-sea landscape, wide sandy beach, Dutch Cemetery heritage, historic lighthouse",
    difficulty: "Easy",
    nearbyCelebration: "Lunch at a local seafood restaurant in Bheemunipatnam",
  },
  {
    title: "Mangamaripeta Beach Hidden Cove",
    location: "Mangamaripeta Beach, 20 km from Visakhapatnam",
    category: "Beach",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — hidden gem",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Mangamaripeta Beach is a hidden cove that feels like a private paradise. The beach is accessed via a short walk through casuarina trees, and the crystal-clear waters here are among the cleanest in the region. The natural rock formations at either end of the cove create a sense of enclosure and privacy. The beach is small enough to feel intimate but large enough to find your perfect spot. The lack of commercial development means you'll have the beach almost to yourself on weekdays.",
    planningTips: [
      "Visit on a weekday for complete privacy",
      "The walk through the casuarina grove adds to the sense of discovery",
      "Bring your own picnic setup — there are no facilities",
      "The water is calm and clear — perfect for a post-proposal swim",
    ],
    photoOps: "Hidden cove with crystal-clear water, casuarina grove, rock formations, pristine sand",
    difficulty: "Easy",
    nearbyCelebration: "Drive back to Visakhapatnam for dinner at a Beach Road restaurant",
  },

  // ── HILLS & VIEWPOINTS ──
  {
    title: "Kailasagiri Hilltop Panorama",
    location: "Kailasagiri, Beach Road, Visakhapatnam",
    category: "Hilltop",
    bestTime: "4:30-6:00 PM",
    budget: "₹50 ropeway per person; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular viewpoint",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Kailasagiri is Visakhapatnam's most iconic hilltop destination, offering a 360-degree panoramic view of the city, coastline, and the Bay of Bengal. The hill is accessible via a scenic ropeway that adds to the romantic experience. The landscaped gardens, the giant Shiva-Parvati statue, and the flower-clock create a beautiful setting. The sunset from the top is breathtaking — the entire coastline stretches out before you as the sun sinks into the sea. The cool hilltop breeze and the city lights beginning to twinkle below create pure magic.",
    planningTips: [
      "Visit on a weekday for fewer crowds at the ropeway",
      "The best spot is the upper viewpoint near the Shiva-Parvati statue",
      "Take the ropeway up for the full experience — it offers great aerial views",
      "Arrive by 4:30 PM to enjoy the sunset from the top",
    ],
    photoOps: "Panoramic coastline view, Shiva-Parvati statue, ropeway aerial views, sunset over the Bay of Bengal",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a restaurant on Beach Road or in the city centre",
    editorsPick: true,
  },
  {
    title: "Dolphin's Nose Lighthouse Proposal",
    location: "Dolphin's Nose, Visakhapatnam Port Area",
    category: "Hilltop",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — less crowded viewpoint",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Dolphin's Nose is a dramatic cliffside viewpoint that juts out into the Bay of Bengal, shaped like a dolphin's snout. The 35-metre lighthouse at the tip offers stunning views of the coastline, the port, and the endless sea. The cliffside path to the lighthouse is lined with wildflowers and offers several photo-worthy vantage points. The sound of waves crashing against the rocks below adds a dramatic soundtrack to your proposal. This is a spot for couples who love raw natural beauty and dramatic landscapes.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The lighthouse area offers the best panoramic views",
      "Be careful near the cliff edges — the rocks can be slippery",
      "Combine with a visit to the nearby Visakhapatnam Port",
    ],
    photoOps: "Dramatic cliffside views, lighthouse against the sky, crashing waves, panoramic coastline",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a restaurant in the port area or head to Beach Road",
  },
  {
    title: "Ross Hill Church Viewpoint",
    location: "Ross Hill, Visakhapatnam (near RK Beach)",
    category: "Hilltop",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — peaceful church setting",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Ross Hill is one of the three hillocks of Visakhapatnam, topped by a beautiful colonial-era church dedicated to Our Lady of the Rosary. The hill offers stunning views of the city and the sea, and the church's peaceful garden provides a serene setting for a proposal. The climb up the hill through the landscaped steps is itself a romantic journey. The church's white facade against the blue sky, surrounded by green gardens, creates a picture-perfect setting that feels both spiritual and romantic.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The church garden offers the best views and photo opportunities",
      "Dress modestly — this is an active place of worship",
      "Combine with a visit to RK Beach, a short walk away",
    ],
    photoOps: "Colonial church architecture, hilltop garden views, city and sea panorama, peaceful garden setting",
    difficulty: "Easy",
    nearbyCelebration: "Walk to RK Beach or Beach Road for dinner",
  },
  {
    title: "Yarada Hills Viewpoint Proposal",
    location: "Yarada Hills, Yarada Village, 15 km from Visakhapatnam",
    category: "Hilltop",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — remote viewpoint",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "The Yarada Hills viewpoint offers one of the most spectacular views in the Visakhapatnam region — a sweeping panorama of Yarada Beach below, the surrounding hills, and the endless Bay of Bengal. The viewpoint is accessed via a winding road through the hills, and the journey itself is an adventure. The sense of being on top of the world, with the wind in your hair and the entire coastline at your feet, creates an unforgettable proposal moment. The privacy here is unmatched — you'll likely have the viewpoint to yourself.",
    planningTips: [
      "Visit on a weekday for complete privacy",
      "The best time is late afternoon for the golden light over the beach",
      "Drive carefully — the hill roads are narrow and winding",
      "Bring water and snacks — there are no facilities nearby",
    ],
    photoOps: "Panoramic view of Yarada Beach from above, rolling hills, Bay of Bengal horizon, dramatic cliff edges",
    difficulty: "Easy",
    nearbyCelebration: "Drive back to Visakhapatnam for dinner at a Beach Road restaurant",
  },

  // ── LUXURY HOTELS ──
  {
    title: "The Park Visakhapatnam Rooftop Proposal",
    location: "The Park Visakhapatnam, Beach Road, Visakhapatnam",
    category: "Luxury Hotel",
    bestTime: "5:30-7:00 PM",
    budget: "₹10,000-30,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (hotel setting)",
    crowd: "Low on weekdays",
    whyItWorks: "The Park Visakhapatnam is the city's premier luxury hotel, perched on a cliff overlooking the Bay of Bengal. The rooftop restaurant, Aqua, offers stunning panoramic views of the coastline and the city. The hotel's 'Romantic Rendezvous' package includes a private dinner with flower decorations, a photographer, and a celebratory cake. The infinity pool overlooking the sea adds to the luxurious atmosphere. The blend of modern design and coastal views creates an unforgettable proposal setting.",
    planningTips: [
      "Book the 'Romantic Rendezvous' package at least 2 weeks in advance",
      "The rooftop at sunset is the most photogenic spot",
      "Consider staying overnight for a complete luxury experience",
      "The hotel's spa offers couple treatments for pre-proposal relaxation",
    ],
    photoOps: "Rooftop with panoramic sea views, infinity pool, modern design, sunset over the Bay of Bengal",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Park — Aqua rooftop restaurant or the hotel's lounge bar",
    editorsPick: true,
  },
  {
    title: "Novotel Visakhapatnam Varun Beach",
    location: "Novotel Visakhapatnam Varun Beach, Beach Road",
    category: "Luxury Hotel",
    bestTime: "5:30-7:00 PM",
    budget: "₹8,000-25,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (hotel setting)",
    crowd: "Low on weekdays",
    whyItWorks: "Novotel Visakhapatnam Varun Beach offers modern luxury with direct access to Varun Beach. The hotel's Square Meal restaurant and the rooftop bar provide stunning sea views. The 'Celebration of Love' package includes a private beachfront dinner setup with flower decorations and a dedicated host. The hotel's pool area overlooking the sea is perfect for pre-proposal relaxation. The contemporary design and professional service ensure every detail is perfect.",
    planningTips: [
      "Book the beachfront dinner package at least 2 weeks in advance",
      "The rooftop bar at sunset offers the best views",
      "The hotel can arrange a private photographer",
      "Combine with a stay for a complete luxury experience",
    ],
    photoOps: "Beachfront dining setup, rooftop sea views, modern hotel architecture, sunset over the beach",
    difficulty: "Easy",
    nearbyCelebration: "Already at Novotel — Square Meal restaurant or the rooftop bar",
  },
  {
    title: "Dolphin Hotel Bay View Proposal",
    location: "The Dolphin Hotel, Beach Road, Visakhapatnam",
    category: "Luxury Hotel",
    bestTime: "5:30-7:00 PM",
    budget: "₹6,000-20,000 for dinner and setup",
    budgetLabel: "Medium-High",
    privacy: "High (hotel setting)",
    crowd: "Low on weekdays",
    whyItWorks: "The Dolphin Hotel is a Visakhapatnam landmark, known for its classic hospitality and stunning location on Beach Road. The Bay View restaurant offers floor-to-ceiling windows overlooking the sea, creating a romantic dining atmosphere. The hotel's heritage charm combined with modern amenities makes it a comfortable and elegant choice. The private dining options with sea views provide an intimate setting for a proposal that feels both classic and special.",
    planningTips: [
      "Book the Bay View restaurant's window table at least a week in advance",
      "Request a private dining setup with flower decorations",
      "The hotel can arrange a cake and photographer",
      "Combine with a walk on RK Beach after dinner",
    ],
    photoOps: "Bay View restaurant with sea views, classic hotel architecture, sunset through floor-to-ceiling windows",
    difficulty: "Easy",
    nearbyCelebration: "Already at Dolphin Hotel — Bay View restaurant or a walk on RK Beach",
  },
  {
    title: "Welcomhotel Devee Rayala Heritage",
    location: "Welcomhotel Devee Rayala, Waltair Main Road, Visakhapatnam",
    category: "Luxury Hotel",
    bestTime: "6:00-8:00 PM",
    budget: "₹7,000-22,000 for dinner and setup",
    budgetLabel: "Medium-High",
    privacy: "Very High (heritage property)",
    crowd: "Low on weekdays",
    whyItWorks: "Welcomhotel Devee Rayala is a heritage property that blends traditional Andhra architecture with modern luxury. The hotel's courtyard garden with its ancient trees and ambient lighting creates a magical evening setting. The Devee Bhojanam restaurant offers authentic Andhra cuisine in an elegant setting. The hotel's warm hospitality and attention to detail make it a wonderful choice for a proposal that celebrates local culture and heritage.",
    planningTips: [
      "Book a private dinner in the courtyard garden",
      "The heritage architecture provides unique photo backdrops",
      "Try the authentic Andhra cuisine for a memorable celebration meal",
      "The hotel can arrange traditional music for a special touch",
    ],
    photoOps: "Heritage courtyard with ambient lighting, traditional Andhra architecture, elegant dining setup",
    difficulty: "Easy",
    nearbyCelebration: "Already at Welcomhotel Devee Rayala — the courtyard restaurant",
  },

  // ── GARDENS & PARKS ──
  {
    title: "VUDA Park Garden Proposal",
    location: "VUDA Park, Beach Road, Visakhapatnam",
    category: "Garden",
    bestTime: "4:00-6:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — public park",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "VUDA Park is Visakhapatnam's largest and most beautiful public park, located along Beach Road with stunning sea views. The park features manicured lawns, colourful flower beds, fountains, and walking paths lined with palm trees. The sea-facing side of the park offers benches where you can sit and watch the sunset. The park's peaceful atmosphere, with the sound of the sea in the background, creates a relaxed and romantic setting for a proposal that feels natural and unforced.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The sea-facing benches near the fountain offer the best setting",
      "The park is beautifully lit in the evening",
      "Combine with a walk along Beach Road after the proposal",
    ],
    photoOps: "Manicured gardens with sea views, fountains, palm-lined paths, sunset over the bay",
    difficulty: "Easy",
    nearbyCelebration: "Walk to a Beach Road restaurant or café for dinner",
  },
  {
    title: "Tenneti Park Coastal Garden",
    location: "Tenneti Park, Beach Road, Visakhapatnam",
    category: "Garden",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular park",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Tenneti Park is a beautifully maintained coastal park named after the former Chief Minister of Andhra Pradesh. The park features a stunning rock garden, a musical fountain, and panoramic views of the Bay of Bengal. The park's elevated location on a cliff offers breathtaking sea views that few other gardens can match. The combination of landscaped gardens, sea breeze, and the sound of waves creates a sensory experience that's both relaxing and romantic.",
    planningTips: [
      "Visit on a weekday for fewer crowds",
      "The rock garden area offers the most unique photo backdrop",
      "The musical fountain operates in the evening — time your proposal around it",
      "The park closes at 8:00 PM — plan accordingly",
    ],
    photoOps: "Rock garden with sea views, musical fountain, cliffside gardens, panoramic Bay of Bengal",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a Beach Road restaurant or head to the city centre",
  },
  {
    title: "Matsyadarshini Aquarium Garden",
    location: "Matsyadarshini Aquarium, Beach Road, Visakhapatnam",
    category: "Garden",
    bestTime: "3:00-5:00 PM",
    budget: "₹50 entry per person; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — quiet garden setting",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Matsyadarshini Aquarium is not just about fish — its surrounding garden is a peaceful oasis on Beach Road. The garden features a beautiful collection of marine-themed sculptures, flowering plants, and shaded benches overlooking the sea. The aquarium itself, with its colourful marine life, can be part of a fun date before the proposal. The garden's quiet corners offer privacy that's rare in a beachfront location, making it a hidden gem for an intimate proposal.",
    planningTips: [
      "Visit on a weekday for near-complete privacy in the garden",
      "The garden benches on the sea-facing side offer the best views",
      "Combine a visit to the aquarium with the garden proposal",
      "The late afternoon light is perfect for photos",
    ],
    photoOps: "Marine-themed sculptures, garden with sea views, colourful aquarium exhibits, shaded garden benches",
    difficulty: "Easy",
    nearbyCelebration: "Walk to RK Beach or a Beach Road restaurant for dinner",
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Araku Valley Train Journey Proposal",
    location: "Araku Valley, Visakhapatnam District (3 hours by train)",
    category: "Unique Experience",
    bestTime: "6:00 AM - 12:00 PM (train journey)",
    budget: "₹500-2,000 for train tickets; setup under ₹3,000",
    budgetLabel: "Medium",
    privacy: "Moderate — scenic train",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The train journey from Visakhapatnam to Araku Valley is one of India's most scenic railway routes, passing through 58 tunnels and over 80 bridges amidst the Eastern Ghats. The journey takes about 3 hours through misty hills, coffee plantations, and waterfalls. Proposing at the Araku Valley station or at the Tribal Museum surrounded by the valley's natural beauty is deeply romantic. The journey itself builds anticipation, and arriving in the beautiful valley creates a perfect proposal moment.",
    planningTips: [
      "Book the train tickets in advance — the Araku Express is popular",
      "The best views are on the left side of the train (from Visakhapatnam)",
      "Propose at the Tribal Museum garden or at the Chaparai waterfall",
      "Combine with a visit to the coffee plantations for a full day experience",
    ],
    photoOps: "Scenic train tunnels and bridges, misty valley views, Tribal Museum, coffee plantations, waterfalls",
    difficulty: "Moderate (day trip required)",
    nearbyCelebration: "Lunch at a local Andhra restaurant in Araku Valley",
    editorsPick: true,
  },
  {
    title: "INS Kursura Submarine Museum Proposal",
    location: "INS Kursura (S20), RK Beach, Visakhapatnam",
    category: "Unique Experience",
    bestTime: "10:00 AM - 4:00 PM",
    budget: "₹100 entry per person; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Low — public museum",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Proposing inside a decommissioned submarine is one of the most unique proposal ideas in India. INS Kursura is a Soviet-built submarine that served the Indian Navy for 31 years, now preserved as a museum on RK Beach. The narrow corridors, control rooms, and torpedo bays create an unforgettable setting. The element of surprise is enormous — your partner will never expect a proposal inside a submarine. The contrast between the industrial submarine interior and the romantic moment creates a truly unique memory.",
    planningTips: [
      "Visit on a weekday for shorter queues",
      "The control room or the torpedo bay are the best spots",
      "Keep the proposal brief — the submarine interior is cramped",
      "Combine with a walk on RK Beach after the museum visit",
    ],
    photoOps: "Submarine exterior on the beach, control room interior, torpedo bay, periscope views",
    difficulty: "Easy",
    nearbyCelebration: "Walk to a Beach Road restaurant or café for a celebratory meal",
    editorsPick: true,
  },
  {
    title: "Borra Caves Adventure Proposal",
    location: "Borra Caves, Araku Valley, 90 km from Visakhapatnam",
    category: "Unique Experience",
    bestTime: "9:00 AM - 2:00 PM",
    budget: "₹200 entry per person; setup under ₹2,000",
    budgetLabel: "Medium",
    privacy: "Moderate — tourist attraction",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Borra Caves are one of India's largest natural limestone caves, featuring stunning stalactite and stalagmite formations that are over a million years old. The caves are lit with colourful lights that highlight the natural rock formations, creating a surreal, otherworldly atmosphere. Proposing in this ancient natural cathedral, surrounded by millions of years of geological history, is a deeply symbolic gesture — your love, like these formations, is timeless and enduring. The adventure of reaching the caves adds to the experience.",
    planningTips: [
      "Visit on a weekday for fewer crowds",
      "The main chamber with the naturally lit opening is the best spot",
      "The caves are cool inside — carry a light jacket",
      "Combine with a visit to Araku Valley for a full day trip",
    ],
    photoOps: "Stalactite and stalagmite formations, colourful cave lighting, natural rock cathedral, cave entrance",
    difficulty: "Moderate (day trip required)",
    nearbyCelebration: "Lunch at a restaurant in Araku Valley or on the way back",
  },
  {
    title: "Visakhapatnam Sunset Cruise",
    location: "Departing from Beach Road Jetty, Visakhapatnam",
    category: "Unique Experience",
    bestTime: "4:30-6:30 PM",
    budget: "₹4,000-15,000 for private charter",
    budgetLabel: "Medium-High",
    privacy: "High (private charter)",
    crowd: "Private — just the two of you",
    whyItWorks: "A private sunset cruise along the Visakhapatnam coast is one of the most romantic experiences the city offers. The gentle rocking of the boat, the cool sea breeze, and the golden sunset reflecting on the water create an atmosphere of pure romance. From the sea, you see Visakhapatnam from a completely different perspective — the coastline, the hills, the lighthouse, and the city skyline. A private charter means no crowds, just the two of you and the open sea.",
    planningTips: [
      "Book a private charter for maximum romance and privacy",
      "The best time is 4:30-6:30 PM to catch the full sunset",
      "Ask the operator to arrange flowers, cake, and a photographer",
      "Some cruises offer dinner packages — book in advance",
    ],
    photoOps: "Sunset over the Bay of Bengal, coastline from the sea, Dolphin's Nose view, private boat with decorations",
    difficulty: "Easy",
    nearbyCelebration: "Already on the cruise — celebrate with dinner on board",
  },
  {
    title: "Visakhapatnam Lighthouse Viewpoint",
    location: "Visakhapatnam Lighthouse, Dolphin's Nose, Port Area",
    category: "Unique Experience",
    bestTime: "4:00-5:30 PM",
    budget: "₹50 entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — tourist spot",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Visakhapatnam Lighthouse at Dolphin's Nose offers one of the most dramatic proposal settings in the city. Climbing to the top of the 35-metre lighthouse rewards you with a 360-degree panoramic view of the coastline, the port, and the endless sea. The sense of height and the vastness of the ocean create a powerful, emotional backdrop. The lighthouse itself, with its red and white stripes against the blue sky, is a photogenic landmark that adds character to your proposal photos.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The top of the lighthouse offers the best panoramic views",
      "Be prepared for a climb — the lighthouse has spiral stairs",
      "Combine with a visit to Dolphin's Nose viewpoint nearby",
    ],
    photoOps: "Lighthouse exterior, panoramic views from the top, coastline panorama, dramatic cliffside setting",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a restaurant in the port area or head to Beach Road",
  },

  // ── HIDDEN GEMS ──
  {
    title: "Thotlakonda Buddhist Monastery",
    location: "Thotlakonda, Bheemunipatnam Road, 15 km from Visakhapatnam",
    category: "Hidden Gem",
    bestTime: "8:00 AM - 12:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — archaeological site",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Thotlakonda is a 2,000-year-old Buddhist monastery complex perched on a hilltop overlooking the Bay of Bengal. The site features the remains of stupas, chaityas, and meditation halls, all set against a stunning coastal backdrop. The peace and tranquillity here are profound — the only sounds are the wind and the distant waves. Proposing at this ancient site, where monks once meditated in search of enlightenment, adds a layer of spiritual depth to your commitment. The combination of history, archaeology, and natural beauty is unmatched.",
    planningTips: [
      "Visit on a weekday for complete privacy",
      "The best spot is near the main stupa with the sea in the background",
      "Wear comfortable shoes — the site involves some walking",
      "Combine with a visit to the nearby Bavikonda Buddhist site",
    ],
    photoOps: "Ancient stupa ruins with sea views, hilltop archaeological site, panoramic coastline, meditation hall remains",
    difficulty: "Easy",
    nearbyCelebration: "Lunch at a restaurant in Bheemunipatnam or drive back to Visakhapatnam",
  },
  {
    title: "Bavikonda Buddhist Heritage Site",
    location: "Bavikonda, Bheemunipatnam Road, 16 km from Visakhapatnam",
    category: "Hidden Gem",
    bestTime: "8:00 AM - 12:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — off the beaten path",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Bavikonda is another ancient Buddhist site, less visited than Thotlakonda, offering even more privacy. The site dates back to the 3rd century BCE and features a large stupa, viharas (monasteries), and a unique apsidal chaitya. The hilltop location offers beautiful views of the surrounding countryside and the sea in the distance. The sense of stepping back in time, combined with the peaceful rural setting, creates a deeply romantic and contemplative atmosphere for a proposal.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The main stupa area offers the best setting",
      "The site is less developed — bring water and sun protection",
      "Combine with Thotlakonda for a full Buddhist heritage tour",
    ],
    photoOps: "Ancient stupa ruins, rural landscape views, archaeological remains, peaceful hilltop setting",
    difficulty: "Easy",
    nearbyCelebration: "Lunch at a local restaurant in Bheemunipatnam",
  },
  {
    title: "Katiki Waterfalls Natural Pool",
    location: "Katiki Waterfalls, near Araku Valley, 100 km from Visakhapatnam",
    category: "Hidden Gem",
    bestTime: "8:00 AM - 1:00 PM",
    budget: "₹100 entry; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Moderate — natural attraction",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Katiki Waterfalls is a stunning 50-foot waterfall surrounded by lush green forest in the Eastern Ghats. The waterfall cascades into a natural pool, creating a pristine, tropical paradise setting. The journey to the falls involves a short trek through the forest, adding a sense of adventure. The sound of the waterfall, the cool mist, and the surrounding greenery create a naturally romantic atmosphere that feels like a scene from a movie. This is perfect for couples who love nature and adventure.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The best spot is the pool area at the base of the waterfall",
      "Wear comfortable shoes for the short trek",
      "Combine with a visit to Araku Valley for a full day trip",
    ],
    photoOps: "Cascading waterfall, natural pool, lush forest setting, misty atmosphere, tropical paradise",
    difficulty: "Moderate (short trek required)",
    nearbyCelebration: "Lunch at a restaurant in Araku Valley or a picnic by the falls",
  },
  {
    title: "Gambheeram Beach Fishing Village",
    location: "Gambheeram Beach, 25 km from Visakhapatnam",
    category: "Hidden Gem",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — remote beach",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Gambheeram Beach is a quiet fishing village beach that offers an authentic coastal experience far from the tourist crowds. The beach is wide and clean, with colourful fishing boats dotting the shoreline. The local fishing community goes about their daily routines, adding a sense of real life and authenticity. The sunsets here are spectacular, with the fishing boats silhouetted against the golden sky. Proposing here feels genuine and unpretentious — a celebration of love in its simplest, most beautiful form.",
    planningTips: [
      "Visit on a weekday for complete privacy",
      "The best spot is near the fishing boats for a unique backdrop",
      "Respect the local fishing community and their space",
      "Bring your own picnic — there are no commercial facilities",
    ],
    photoOps: "Fishing boats at sunset, authentic village beach, golden sand, local fishing community scenes",
    difficulty: "Easy",
    nearbyCelebration: "Drive back to Visakhapatnam for dinner or try local seafood nearby",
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
  { id: "why-visakhapatnam", label: "Why Visakhapatnam" },
  { id: "editors-picks", label: "Editor's Top 5 Picks" },
  { id: "comparison-table", label: "Comparison Table" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "proposal-ideas", label: "25 Best Visakhapatnam Proposal Ideas" },
  { id: "luxury-ideas", label: "Luxury Proposal Ideas" },
  { id: "budget-ideas", label: "Budget Proposal Ideas" },
  { id: "beach-ideas", label: "Beach Proposal Ideas" },
  { id: "hilltop-ideas", label: "Hilltop Proposal Ideas" },
  { id: "photography-tips", label: "Photography Tips" },
  { id: "planning-checklist", label: "Proposal Planning Checklist" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "beach", label: "Beaches & Coastline" },
  { id: "hilltop", label: "Hills & Viewpoints" },
  { id: "luxury", label: "Luxury Hotels" },
  { id: "garden", label: "Gardens & Parks" },
  { id: "unique", label: "Unique Experiences" },
  { id: "hidden", label: "Hidden Gems" },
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
      caption: "Visakhapatnam proposal ideas — romantic sunset at Rushikonda Beach with golden sand and blue waters",
      description: "Rushikonda Beach at sunset with golden sand, gentle waves, and the Bay of Bengal horizon — romantic proposal backdrop in Visakhapatnam",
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
      name: "25 Best Visakhapatnam Proposal Ideas (2026) — Beaches, Hills & Hidden Gems",
      description:
        "Planning to propose in Visakhapatnam? Discover 25 romantic proposal places including Rushikonda Beach, Kailasagiri, luxury resorts, hidden gems, budgets, sunset tips and planning advice.",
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
        { "@type": "ListItem", position: 3, name: "Visakhapatnam Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "25 Best Visakhapatnam Proposal Ideas (2026) — Beaches, Hills & Hidden Gems",
      description:
        "Planning to propose in Visakhapatnam? Discover 25 romantic proposal places including Rushikonda Beach, Kailasagiri, luxury resorts, hidden gems, budgets, sunset tips and planning advice.",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
      publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      wordCount: "4350",
      inLanguage: "en-IN",
      mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL_URL },
      about: [
        { "@type": "Place", name: "Visakhapatnam" },
        { "@type": "Thing", name: "Marriage Proposal" },
      ],
      mentions: [
        { "@type": "Place", name: "Rushikonda Beach" },
        { "@type": "Place", name: "Kailasagiri" },
        { "@type": "Place", name: "Araku Valley" },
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
      name: "25 Best Visakhapatnam Proposal Ideas (2026) — Beaches, Hills & Hidden Gems",
      description:
        "Planning to propose in Visakhapatnam? Discover 25 romantic proposal places including Rushikonda Beach, Kailasagiri, luxury resorts, hidden gems, budgets, sunset tips and planning advice.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in Visakhapatnam",
      description: "A step-by-step guide to planning the perfect proposal in Visakhapatnam.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose the Ring", text: "Select a ring that matches your partner's style. Allow 2-4 weeks for custom rings." },
        { "@type": "HowToStep", position: 2, name: "Select the Location", text: "Choose from 25 Visakhapatnam proposal locations based on your budget, privacy needs, and your partner's preferences." },
        { "@type": "HowToStep", position: 3, name: "Arrange Flowers", text: "Order flowers from a local florist. Roses, orchids, or lilies — choose your partner's favourite." },
        { "@type": "HowToStep", position: 4, name: "Book the Restaurant", text: "Reserve a table at a Beach Road restaurant or luxury hotel. Inform them about your proposal." },
        { "@type": "HowToStep", position: 5, name: "Check the Weather", text: "Visakhapatnam weather can be unpredictable. Have a backup indoor plan, especially during monsoon." },
        { "@type": "HowToStep", position: 6, name: "Arrange Transportation", text: "Book a taxi or private car for the day. Visakhapatnam traffic is manageable but plan extra time." },
        { "@type": "HowToStep", position: 7, name: "Time the Sunset", text: "Check sunset timings for your proposal date. Arrive 30 minutes early for the best light." },
        { "@type": "HowToStep", position: 8, name: "Plan the Music", text: "Create a playlist of your songs. A portable speaker can set the mood on the beach." },
        { "@type": "HowToStep", position: 9, name: "Hire a Photographer", text: "Book a hidden photographer to capture the surprise moment. Budget ₹4,000-12,000." },
        { "@type": "HowToStep", position: 10, name: "Prepare a Backup Plan", text: "Have an alternative indoor location ready in case of rain or unexpected closures." },
      ],
    },
    {
      "@type": "Place",
      name: "Visakhapatnam",
      geo: { "@type": "GeoCoordinates", latitude: "17.6868", longitude: "83.2185" },
    },
    {
      "@type": "TouristDestination",
      name: "Visakhapatnam",
      description: "Visakhapatnam, the coastal gem of Andhra Pradesh, offers stunning beaches, hilltop viewpoints, and luxury resorts for unforgettable marriage proposals.",
      touristType: "Romantic Couples",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
    },
  ],
};

// ── Helper: get locations by category ─────────────────────────────────────

function getLocationsByCategory(categoryId: string): ProposalLocation[] {
  const categoryMap: Record<string, string[]> = {
    beach: ["Beach"],
    hilltop: ["Hilltop"],
    luxury: ["Luxury Hotel"],
    garden: ["Garden"],
    unique: ["Unique Experience"],
    hidden: ["Hidden Gem"],
  };
  const categories = categoryMap[categoryId] || [];
  return proposalLocations.filter((loc) => categories.includes(loc.category));
}

// ── Component ──────────────────────────────────────────────────────────────

export default function VisakhapatnamProposalIdeasPage() {
  return (
    <>
      <Script id="visakhapatnam-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 0) }} />

      <section className="min-h-screen bg-white" aria-label="Visakhapatnam Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage
            src={HERO_IMAGE}
            alt="Rushikonda Beach at sunset with golden sand and gentle waves — romantic proposal destination in Visakhapatnam"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          />
          <span className="sr-only" role="img" aria-label="Rushikonda Beach at sunset with golden sand and gentle waves — romantic proposal backdrop in Visakhapatnam"></span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-1">
              <p className="text-[10px] text-white/40 text-right">Rushikonda Beach at sunset — romantic proposal backdrop in Visakhapatnam</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span>Visakhapatnam</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  {READING_TIME} min read
                </span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                25 Best Visakhapatnam Proposal Ideas (2026)
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From Rushikonda Beach sunsets and Kailasagiri hilltop views to luxury resorts and hidden coves — your perfect Visakhapatnam proposal starts here.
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
                  <Calendar size={12} aria-hidden="true" />
                  Updated July 24, 2026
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
                  What Are the Best Visakhapatnam Proposal Ideas?
                </h2>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Visakhapatnam proposal ideas</strong> combine the city's stunning coastline with thoughtful planning. For a <strong>romantic beach proposal</strong>, Rushikonda Beach at sunset or the secluded Yarada Beach cove are top choices. <strong>Luxury proposals</strong> shine at The Park Visakhapatnam's rooftop or Novotel's beachfront terrace. <strong>Unique proposals</strong> include a proposal inside the INS Kursura submarine museum or a scenic train journey to Araku Valley. Budget-friendly options include Kailasagiri Hilltop at sunset or a picnic at VUDA Park. The best time is October to March for pleasant weather, but the beaches are beautiful year-round. Every location in this guide includes budget information, planning tips, and photography advice to help you create the perfect moment.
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
                    <span className="text-[12px] text-green-600 font-medium">Budget ₹0–₹30,000+</span>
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
                  Visakhapatnam Proposal at a Glance
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Visakhapatnam proposal quick facts">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Beach</td><td className="py-3 pr-4 font-medium text-[#171717]">Rushikonda Beach</td><td className="py-3 pr-4 text-[#4a4a4a]">Free - ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Luxury</td><td className="py-3 pr-4 font-medium text-[#171717]">The Park Visakhapatnam</td><td className="py-3 pr-4 text-[#4a4a4a]">₹10,000-30,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Hilltop</td><td className="py-3 pr-4 font-medium text-[#171717]">Kailasagiri</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50 (ropeway)</td><td className="py-3 pr-4 text-[#4a4a4a]">4:30-6:00 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Hidden</td><td className="py-3 pr-4 font-medium text-[#171717]">Yarada Beach</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">Late afternoon</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Unique</td><td className="py-3 pr-4 font-medium text-[#171717]">INS Kursura Submarine</td><td className="py-3 pr-4 text-[#4a4a4a]">₹100 entry</td><td className="py-3 pr-4 text-[#4a4a4a]">Morning</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Adventure</td><td className="py-3 pr-4 font-medium text-[#171717]">Araku Valley Train</td><td className="py-3 pr-4 text-[#4a4a4a]">₹500-2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Morning</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Dining</td><td className="py-3 pr-4 font-medium text-[#171717]">The Park Rooftop</td><td className="py-3 pr-4 text-[#4a4a4a]">₹2,000-6,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Evening</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Season</td><td className="py-3 pr-4 font-medium text-[#171717]">Oct-Mar</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak rates</td><td className="py-3 pr-4 text-[#4a4a4a]">20-30°C</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== WHY VISAKHAPATNAM ===== */}
              <section id="why-visakhapatnam" className="mt-16 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Visakhapatnam
                </p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Visakhapatnam is Perfect for a Proposal
                </h2>
                <div className="mt-8 space-y-6 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Visakhapatnam — often called Vizag — is Andhra Pradesh's coastal gem, a city where the Eastern Ghats meet the Bay of Bengal in a stunning display of natural beauty. Unlike the crowded beaches of Goa or the commercialised hill stations of the north, Visakhapatnam offers a raw, authentic coastal experience that feels both romantic and unspoiled. The city's Blue Flag-certified beaches, dramatic hilltop viewpoints, and lush green valleys create a diverse range of proposal settings that few cities can match.
                  </p>
                  <p>
                    What makes Visakhapatnam truly special for a proposal is its variety. You can propose on a pristine Blue Flag beach at sunset, on a hilltop with panoramic coastal views, inside a decommissioned submarine, or in a 2,000-year-old Buddhist monastery overlooking the sea. The city's growing tourism infrastructure means world-class hotels like The Park and Novotel sit alongside hidden coves and fishing villages that have remained unchanged for generations. This blend of luxury and authenticity gives you the freedom to create a proposal that perfectly reflects your relationship.
                  </p>
                  <p>
                    Visakhapatnam is also remarkably accessible. Visakhapatnam International Airport connects to major Indian cities and select international destinations. The city's railway station is a major hub on the Howrah-Chennai line. Accommodation ranges from luxury beachfront resorts to budget-friendly hotels near the beach. The city's relaxed pace, friendly locals, and famous Andhra cuisine — especially the seafood — add to the overall experience. And because Visakhapatnam is less commercialised than other coastal destinations, you'll find better value for money and fewer crowds at even the most beautiful spots.
                  </p>
                </div>
              </section>

              {/* ===== LOCAL TIPS ===== */}
              <section id="local-tips" className="mt-16 scroll-mt-24" aria-labelledby="local-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Local Tips
                </p>
                <h2 id="local-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Visakhapatnam Local Planning Tips
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Practical local knowledge that makes the difference between a good proposal and an unforgettable one. These insider tips come from understanding Visakhapatnam's rhythm, culture, and everyday realities.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">📅</span> Best Weekday Timings
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Visit Rushikonda Beach on Tuesday or Wednesday mornings for the least crowds. Kailasagiri ropeway queues are shortest between 10 AM-12 PM on weekdays. Yarada Beach is virtually empty on any weekday afternoon. Avoid Monday mornings at Thotlakonda — it's closed for maintenance.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">🎉</span> Public Holidays to Avoid
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Avoid Visakhapatnam beaches during Sankranti (January 14-17), Ugadi (March-April), and Diwali (October-November) when crowds triple. Beach Road gets particularly congested on Sunday evenings year-round. Plan around these dates for a peaceful proposal experience.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">🅿️</span> Parking Availability
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Rushikonda Beach has paid parking (₹50-100) with about 100 spaces — arrives early on weekends. Kailasagiri has ample parking at the base with ropeway access. RK Beach parking fills by 5 PM on weekends. Yarada Beach has limited roadside parking. Most luxury hotels offer valet parking.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">💐</span> Nearby Florists
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Flower House on Beach Road (opposite The Park) delivers fresh roses, orchids, and custom bouquets with 2-hour notice. Sai Flowers in MVP Colony specialises in proposal arrangements with ring-box integration. Most luxury hotels can arrange flowers through their in-house florist — request 48 hours in advance.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">🎂</span> Nearby Cake Shops
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Theobroma on Beach Road offers premium celebration cakes with 24-hour advance ordering. Sweet Truth in Siripuram delivers personalised proposal cakes. For last-minute needs, the bakery at Novotel Visakhapatnam and The Park's patisserie can create custom cakes with a few hours' notice.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">🌤️</span> Weather Considerations
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Visakhapatnam's weather is most stable October-March with clear skies. April-June brings heat waves — plan for early mornings or evenings. Monsoon (July-September) has brief but intense downpours — always carry an umbrella and have a backup indoor venue. November-December sometimes brings cyclone warnings — check IMD alerts before outdoor plans.
                    </p>
                  </div>
                </div>
              </section>

              {/* ===== EDITOR'S PICKS ===== */}
              <section id="editors-picks" className="mt-16 scroll-mt-24" aria-labelledby="picks-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Editor's Choice
                </p>
                <h2 id="picks-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Top 5 Visakhapatnam Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's handpicked selections for the most romantic, memorable, and photogenic proposal spots in Visakhapatnam.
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
                  Visakhapatnam Proposal Locations Compared
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Compare the top Visakhapatnam proposal spots across key factors to find your perfect match.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]" role="table" aria-label="Visakhapatnam proposal location comparison">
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
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Rushikonda Beach</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Yarada Beach</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Kailasagiri</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">The Park Vizag</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Year-round</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">INS Kursura</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Year-round</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Araku Valley</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Thotlakonda</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Empty</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Sunset Cruise</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Med-High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-May</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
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
                  Best Time to Propose in Visakhapatnam
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <h3 className="text-[15px] font-bold text-green-800">Peak Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">October to March</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">Perfect weather (20-30°C), low humidity, clear skies. Best for beach and hilltop proposals. Book 4-6 weeks ahead.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <h3 className="text-[15px] font-bold text-amber-800">Shoulder Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-amber-700">April & September</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Warm but manageable. Fewer crowds, better hotel deals. Good for early morning or evening proposals.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <h3 className="text-[15px] font-bold text-orange-800">Summer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-orange-700">May to June</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">Hot and humid (30-38°C). Best for indoor or evening proposals at air-conditioned venues. Great hotel deals.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <h3 className="text-[15px] font-bold text-blue-800">Monsoon</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-blue-700">July to September</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Lush green hills, dramatic skies, up to 50% off rates. Perfect for indoor or covered venue proposals. Always have a backup plan.</p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Pro Tip:</strong> Sunset in Visakhapatnam is around 5:00-5:30 PM in winter and 5:30-6:30 PM in summer. Plan your moment 20-30 minutes before actual sunset for the best light. Weekdays are significantly less crowded at all popular spots. December offers the added magic of pleasant weather and festive lights along Beach Road.
                  </p>
                </div>
              </section>

              {/* ===== 25 PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete List
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Visakhapatnam Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Explore our curated selection of 25 Visakhapatnam proposal locations, organised by category. Each includes planning tips, budget information, and photography advice.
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
                  Luxury Proposal Ideas in Visakhapatnam
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  For those seeking an unforgettable luxury proposal experience, Visakhapatnam offers world-class beachfront hotels and exclusive venues that combine coastal beauty with modern sophistication.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">The Park Visakhapatnam Rooftop</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Visakhapatnam's premier luxury hotel with a stunning rooftop restaurant overlooking the Bay of Bengal. The 'Romantic Rendezvous' package includes a private dinner, flower decorations, and a photographer. Budget ₹10,000-30,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">Novotel Varun Beach</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Modern luxury with direct beach access and a stunning rooftop bar. The beachfront dinner package includes a private setup with flower decorations and a dedicated host. Budget ₹8,000-25,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">Dolphin Hotel Bay View</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A Visakhapatnam landmark with floor-to-ceiling sea views from the Bay View restaurant. Classic hospitality combined with stunning coastal vistas. Budget ₹6,000-20,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">Welcomhotel Devee Rayala</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A heritage property blending traditional Andhra architecture with modern luxury. The courtyard garden with ambient lighting creates a magical evening setting. Budget ₹7,000-22,000.</p>
                  </div>
                </div>
              </section>

              {/* ===== BUDGET PROPOSAL IDEAS ===== */}
              <section id="budget-ideas" className="mt-24 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Budget Proposal Ideas in Visakhapatnam
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A memorable proposal in Visakhapatnam doesn't require a large budget. The city's public beaches, parks, and viewpoints offer beautiful settings at minimal cost.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Rushikonda Beach Sunset</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Free to visit. Bring flowers and a heartfelt speech. The golden sand and Bay of Bengal sunset are priceless. Budget: Under ₹1,000.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Kailasagiri Hilltop</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">₹50 ropeway per person. The panoramic coastal views from the top are breathtaking. Budget: Under ₹500 per person.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">VUDA Park Picnic</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Free to use. Pack a picnic basket with your partner's favourite foods. The sea-facing gardens with sunset views are romantic and personal. Budget: Under ₹1,500.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">INS Kursura Museum</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">₹100 entry per person. Proposing inside a decommissioned submarine is one of the most unique and affordable proposal ideas in India. Budget: Under ₹500.</p>
                  </div>
                </div>
              </section>

              {/* ===== BEACH PROPOSAL IDEAS ===== */}
              <section id="beach-ideas" className="mt-24 scroll-mt-24" aria-labelledby="beach-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Beaches
                </p>
                <h2 id="beach-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Beach Proposal Ideas in Visakhapatnam
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Visakhapatnam's coastline is its greatest romantic asset. From the Blue Flag-certified Rushikonda Beach to the secluded coves of Yarada and Mangamaripeta, these beaches offer stunning natural settings for a proposal by the sea.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Rushikonda Beach</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Visakhapatnam's most famous beach with Blue Flag certification. Golden sand, gentle waves, and stunning sunsets. The southern end near the hill slope offers the most photogenic spot.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Yarada Beach</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A secluded cove surrounded by hills on three sides. Crystal-clear waters and pristine sand. The most private beach option in Visakhapatnam for an intimate proposal.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">RK Beach Promenade</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">The city's main beach with the iconic INS Kursura submarine as a unique backdrop. Lively promenade with street food and evening atmosphere.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Mangamaripeta Beach</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A hidden cove accessed through a casuarina grove. Crystal-clear waters and almost no crowds on weekdays. Perfect for a private, discovery-style proposal.</p>
                  </div>
                </div>
              </section>

              {/* ===== HILLTOP PROPOSAL IDEAS ===== */}
              <section id="hilltop-ideas" className="mt-24 scroll-mt-24" aria-labelledby="hilltop-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Hilltop
                </p>
                <h2 id="hilltop-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Hilltop Proposal Ideas in Visakhapatnam
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Visakhapatnam's unique geography — where the Eastern Ghats meet the sea — creates spectacular hilltop viewpoints that offer panoramic coastal views. These elevated settings add drama and grandeur to your proposal.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Kailasagiri Hilltop</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">The most iconic viewpoint with a 360-degree panorama of the coastline. Accessible via a scenic ropeway. The Shiva-Parvati statue and landscaped gardens add to the beauty.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Dolphin's Nose</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A dramatic cliffside viewpoint shaped like a dolphin's snout. The 35-metre lighthouse offers stunning views of the coastline and the port. Waves crash against the rocks below.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Ross Hill Church</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A peaceful hilltop church with a beautiful garden overlooking the city and sea. Colonial-era architecture and serene atmosphere make it a unique proposal setting.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Yarada Hills Viewpoint</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A remote viewpoint offering a sweeping panorama of Yarada Beach below. The sense of being on top of the world with the entire coastline at your feet is unforgettable.</p>
                  </div>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY TIPS ===== */}
              <section id="photography-tips" className="mt-24 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography Tips
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Visakhapatnam Proposal Photography Guide
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Times for Photos</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Golden hour in Visakhapatnam is 4:00-5:30 PM in winter and 5:00-6:30 PM in summer. The soft, warm light creates a natural glow and eliminates harsh shadows. For beach proposals, position yourselves with the sun behind you for stunning silhouettes against the golden sea. At Kailasagiri, the panoramic light during sunset creates breathtaking wide-angle shots.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Hiring a Photographer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Hire a local Visakhapatnam photographer who knows the best beach and hilltop spots and lighting conditions. A hidden photographer with a zoom lens (70-200mm) can capture the surprise moment without being noticed. Budget ₹4,000-12,000 for a professional proposal photography package. Many offer ring-holding services and can help coordinate the perfect moment. Book at least two weeks in advance.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Rain Backup Photography</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Visakhapatnam's monsoon can be unpredictable. If rain threatens, choose indoor venues with large windows for natural light — The Park's rooftop restaurant, Novotel's lobby, or a Beach Road café. Rain can also create beautiful moody photos — umbrellas on the beach, wet sand reflecting the sky, and dramatic monsoon clouds over the sea can add artistic value to your proposal photos.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Camera Angles & Composition</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      For beach proposals, shoot from a low angle to capture both the couple and the sea horizon. At Kailasagiri, use the panoramic view as a sweeping backdrop. For the INS Kursura, the contrast between the industrial submarine and the romantic moment creates powerful images. For hilltop proposals, use the natural framing of trees and rocks. Drone photography is permitted at most beaches but check local regulations.
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Photography Tip:</strong> For the most dramatic Visakhapatnam proposal photos, position yourselves at Rushikonda Beach or Kailasagiri 30 minutes before sunset. The golden light combined with the coastal scenery creates magazine-worthy images. Always have your photographer scout the location at the same time of day beforehand. For beach proposals, check the tide timings — low tide offers more sand space and better compositions.
                  </p>
                </div>
              </section>

              {/* ===== PROPOSAL PLANNING CHECKLIST ===== */}
              <section id="planning-checklist" className="mt-24 scroll-mt-24" aria-labelledby="checklist-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Checklist
                </p>
                <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Visakhapatnam Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Use this checklist to ensure every detail of your Visakhapatnam proposal is perfectly planned.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { item: "Choose the ring — allow 2-4 weeks for custom designs", icon: "💍" },
                    { item: "Select your proposal location from this guide", icon: "📍" },
                    { item: "Order flowers — roses, orchids, or your partner's favourite", icon: "💐" },
                    { item: "Book the restaurant — Beach Road or luxury hotel", icon: "🍽️" },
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
                  Common Visakhapatnam Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Rushikonda Beach on a weekend", fix: "The beach gets packed on weekends, especially during peak season. Go on a Tuesday or Wednesday for a peaceful, crowd-free experience." },
                    { mistake: "Not checking tide timings for beach proposals", fix: "High tide can reduce available beach space significantly. Check tide timings and plan your proposal during low tide for more space and better compositions." },
                    { mistake: "Choosing a restaurant without advance notice", fix: "Always call 3-5 days ahead. The staff can arrange special seating, dessert surprises, and hide a photographer." },
                    { mistake: "Forgetting about Visakhapatnam's humidity", fix: "Even in winter, Visakhapatnam can be humid. Choose breathable fabrics like cotton or linen. Have water handy." },
                    { mistake: "Ignoring the sunset timing", fix: "Visakhapatnam sunset varies from 5:00 PM (winter) to 6:30 PM (summer). Check exact timings and arrive 30-45 minutes early." },
                    { mistake: "Not having a monsoon backup plan", fix: "July-September brings moderate to heavy rain. Always have an indoor backup venue and check the weekly forecast." },
                    { mistake: "Proposing during peak tourist season without planning", fix: "December-January sees the most tourists. Book hotels and restaurants 4-6 weeks in advance during this period." },
                    { mistake: "Forgetting about Araku Valley travel time", fix: "The train to Araku Valley takes 3 hours each way. Plan a full day for this trip and start early in the morning." },
                    { mistake: "Not checking if the location requires permits", fix: "Thotlakonda and Bavikonda Buddhist sites are archaeological sites — check visiting hours. Some areas near the port have restricted access." },
                    { mistake: "Skipping the post-proposal plan", fix: "Plan where you'll go after — a celebratory dinner at a Beach Road restaurant, a walk along the promenade, or a call to family. The moment shouldn't end awkwardly." },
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
                  Everything About <strong>Visakhapatnam Proposal Ideas</strong>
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
                    Planning a proposal involves more than just choosing a location. Find the perfect words, gifts, and ideas to complement your Visakhapatnam proposal plan.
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
                      Our editorial team researched each Visakhapatnam proposal location using official tourism information from Andhra Pradesh Tourism, local travel resources, and verified visitor guidance to create these recommendations.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Locally Informed</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Location details are compiled from official sources, Andhra Pradesh Tourism Board, and community knowledge. We continuously update our information as venues and prices change.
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
                  <span>Sources: Andhra Pradesh Tourism Board, local travel resources, community insights</span>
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
              <span className="block italic text-[#B76E79]">Visakhapatnam Proposal?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From Rushikonda Beach sunsets to Kailasagiri hilltop views, The Park luxury to submarine museum surprises — choose your perfect spot, plan the details, and create a Visakhapatnam proposal they'll remember forever.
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