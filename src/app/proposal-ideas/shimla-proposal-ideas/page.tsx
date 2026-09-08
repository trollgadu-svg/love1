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
  Snowflake,
  Mountain,
  Coffee,
  Cloud,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "shimla-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-maahidphotos-3881092_www5ho.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 16;

// ── Viewport ────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ec4899",
};

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Best Shimla Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
  description:
    "Discover 25 unforgettable Shimla proposal ideas with colonial heritage settings, snow-covered Mall Road, heritage luxury hotels, scenic viewpoints, budgets, best seasons, photographer tips, and complete planning advice for the perfect proposal.",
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
    title: "Best Shimla Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
    description:
      "Discover 25 unforgettable Shimla proposal ideas with colonial heritage settings, snow-covered Mall Road, heritage luxury hotels, scenic viewpoints, budgets, best seasons, photographer tips, and complete planning advice for the perfect proposal.",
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
        alt: "Shimla Ridge with colonial architecture and snow-covered Himalayan peaks — dream proposal destination in Himachal Pradesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Shimla Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
    description:
      "Discover 25 unforgettable Shimla proposal ideas with colonial heritage settings, snow-covered Mall Road, heritage luxury hotels, scenic viewpoints, budgets, best seasons, photographer tips, and planning advice.",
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
  planningDetails: string[];
  photoOps: string;
  altitude: string;
  nearbyCelebration: string;
  nearbyHotel: string;
  editorsPick?: boolean;
}

// ── FAQ Data ─────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "What is the most romantic place to propose in Shimla?",
    answer:
      "The Ridge is the most iconic proposal spot in Shimla — the expansive open space flanked by colonial architecture with panoramic Himalayan views creates a stunning backdrop. For a more intimate setting, the trails of Glen Forest or the quiet pathways of Summer Hill offer natural seclusion. The Oberoi Cecil's garden terrace provides a luxury option with heritage charm. Your choice depends on your partner's style — Ridge for grand gestures, Glen Forest for nature lovers, Oberoi Cecil for timeless elegance.",
  },
  {
    question: "Which luxury hotel in Shimla offers the best proposal experience?",
    answer:
      "Wildflower Hall by Oberoi offers the ultimate luxury proposal with panoramic Himalayan views, a heated outdoor pool, and personalised proposal packages starting at ₹75,000. The Oberoi Cecil provides colonial-era grandeur with manicured gardens and a dedicated events team. Clarke's Hotel offers heritage charm at more accessible prices with proposal setups in their garden restaurant. Radisson Jass Shimla and Hotel Combermere also offer dedicated proposal coordination with valley-facing rooms and private dinner arrangements.",
  },
  {
    question: "What is the best time of year to propose in Shimla?",
    answer:
      "December to February is the best time for a snow proposal in Shimla — the Ridge, Mall Road, and The Glen are covered in snow creating a winter wonderland. March to June offers pleasant weather, blooming rhododendrons, and clear skies ideal for outdoor viewpoint proposals. July to September brings monsoon with lush greenery, misty mornings, and fewer crowds — perfect for cosy cafe proposals. October to November offers crisp autumn air, golden foliage on the Mall Road, and spectacular Himalayan visibility.",
  },
  {
    question: "Can I propose on a budget in Shimla?",
    answer:
      "Absolutely. The Ridge and Annandale Ground are completely free with stunning Himalayan backdrops. The Mall Road during less crowded hours offers free romantic strolls with colonial-era lighting. Local photographers in Shimla charge ₹2,000-6,000 for a proposal shoot. Budget hotels start at ₹1,200-2,000 per night. A picnic at Glen Forest with packed snacks and flowers costs under ₹500. Shimla's cafe culture offers affordable cosy proposal settings at places like Cafe Sol or Hide Out Cafe for under ₹1,500.",
  },
  {
    question: "Do I need to hire a proposal planner in Shimla?",
    answer:
      "Not mandatory, but a local planner helps coordinate logistics for elaborate proposals especially at luxury hotels or remote locations. They handle flower arrangements, photographer coordination, and surprise elements. Luxury hotels like Wildflower Hall and Oberoi Cecil offer in-house proposal packages with dedicated coordinators. Independent planners charge ₹5,000-15,000. For simple proposals at The Ridge, Glen Forest, or a cafe, you can manage everything yourself with some advance planning.",
  },
  {
    question: "What are the best snow proposal spots in Shimla?",
    answer:
      "The Ridge offers the most accessible snow proposal — the iconic open square turns pristine white with the Gothic church and snow-capped peaks as your backdrop. Kufri at 2,500 metres provides a snowy hilltop experience with horse rides and panoramic views. Naldehra Golf Course becomes a beautiful snow-covered expanse perfect for a private moment. The Glen forest trails in snow create a magical winter wonderland setting. For a unique experience, the Shimla Ice Skating Rink — Asia's only natural open-air rink — offers a playful frozen proposal.",
  },
  {
    question: "Is Shimla safe for a surprise proposal?",
    answer:
      "Shimla is one of India's safest hill stations for a surprise proposal. It is a well-developed tourist destination with excellent infrastructure, reliable transport, and English-speaking hospitality staff. Heritage luxury hotels have high security standards. Public places like The Ridge and Mall Road are safe but busy during peak hours. For remote locations like Hatu Peak or Tattapani, carry a charged phone and inform your hotel about your plans. Keep the ring secure in the hotel safe when not in use.",
  },
  {
    question: "What budget do I need for a Shimla proposal?",
    answer:
      "A budget Shimla proposal costs under ₹1,500 — a Ridge proposal or Glen Forest picnic with flowers. A mid-range proposal costs ₹5,000-15,000 including a nice dinner at Cafe Sol with decorations and a photographer. A luxury heritage hotel proposal at Oberoi Cecil or Wildflower Hall with a private dinner setup costs ₹20,000-60,000. Premium proposal packages at Wildflower Hall can cost ₹75,000-2,00,000. These exclude the ring, travel to Shimla, and accommodation for the trip. Off-season visits can cut costs by 30-50%.",
  },
  {
    question: "How do I find a good proposal photographer in Shimla?",
    answer:
      "Search Instagram using hashtags like #ShimlaWeddingPhotographer and #ShimlaProposal for local photographers. Many Chandigarh and Delhi photographers also travel to Shimla for shoots. Ask for sample proposal galleries to see their candid shot style in mountain settings. A good Shimla proposal photographer charges ₹4,000-15,000. Ensure they have experience with surprise shoots in outdoor conditions — cold weather affects camera battery life and they should know the best spots for golden hour light.",
  },
  {
    question: "Can I propose at The Ridge without crowds?",
    answer:
      "Yes, visit The Ridge at sunrise (6-7 AM in summer, 7-8 AM in winter) when it is nearly empty. The morning light on the snow peaks behind the Christ Church creates a spectacular backdrop with only a few joggers and early walkers around. Weekday mornings are significantly quieter than weekends. Early December or January weekdays during snowfall offer the Ridge with minimal crowds. Avoid proposing at the Ridge during summer weekends, peak holiday periods (Christmas, New Year, Diwali), and the summer vacation months of May-June.",
  },
  {
    question: "Which Shimla cafe offers the best proposal setting?",
    answer:
      "Cafe Sol on The Ridge offers the best combination of heritage views and cosy interiors with large windows overlooking the Christ Church and mountain ranges. Hide Out Cafe in Lower Bazaar provides a quirky, art-filled intimate space with just 6-7 tables. The Brew Estate on Mall Road offers a sophisticated microbrewery setting with live music and a warm ambience. Cafe Simla Times near The Ridge offers rooftop views with a relaxed vibe. Indian Coffee House on Mall Road provides heritage charm at budget-friendly prices.",
  },
  {
    question: "What is the best way to propose on Mall Road?",
    answer:
      "The best way to propose on Mall Road is during the evening when the colonial street lamps light up and the Ridge glows against the twilight sky. Walk from the Scandal Point end towards the Christ Church, find a quieter section near the church railings, and propose with the illuminated church behind you. Weekday evenings (6-7 PM) offer the best balance of atmospheric lighting and manageable crowds. After proposing, celebrate at one of the nearby restaurants or cafes for dinner.",
  },
  {
    question: "Is December a good month for a Shimla proposal?",
    answer:
      "December is magical for a Shimla proposal. The Mall Road and Ridge are beautifully decorated with Christmas lights, and the first snowfall typically arrives by mid-December. The colonial architecture against fresh snow creates a postcard-perfect setting. Christmas and New Year festivities add celebratory energy to the town. However, December is peak tourist season — book hotels at least 6-8 weeks in advance. Temperatures drop to -4°C at night. Pack heavy woollens, gloves, and thermal layers.",
  },
  {
    question: "What are some unique proposal ideas in Shimla?",
    answer:
      "A toy train proposal on the Shimla-Kalka Railway — book a first-class compartment and propose as the train winds through 102 tunnels with Himalayan views. An ice skating proposal at Shimla's natural open-air rink — hold hands on the ice and drop to one knee in your skates. A horse-drawn carriage ride through the snow-covered streets of Shimla ending at a hidden viewpoint. A golf course proposal at Naldehra — the oldest golf course in India with a 360-degree mountain panorama. A forest glade proposal at Glen Forest with a picnic setup among towering deodars.",
  },
  {
    question: "Which Shimla location offers the most privacy for a proposal?",
    answer:
      "Hatu Peak near Narkanda (8,650 ft) offers the highest privacy with panoramic views and virtually no tourists. Mashobra — Shimla's quieter cousin — offers pine forest trails and secluded spots overlooking the valley. The trails of Glen Forest branch off into private clearings away from the main path. Tattapani hot springs (45 km from Shimla) offer private natural pools by the Sutlej River. The garden of a heritage cottage at Chapslee or a private balcony at Wildflower Hall provides exclusive, intimate settings.",
  },
  {
    question: "Can I combine a Shimla proposal with a honeymoon trip?",
    answer:
      "Yes, Shimla is perfect for a combined proposal and honeymoon. The town offers everything — heritage walks, luxury hotels, scenic drives, toy train rides, and nearby romantic getaways. Propose early in your trip (by day 2). Spend the remaining days celebrating as an engaged couple — enjoy couple spa treatments at Wildflower Hall, dinner at Oberoi Cecil, a toy train ride to Kalka, and day trips to Kufri, Naldehra, and Mashobra. Shimla's proximity to Chandigarh, Manali, and Dharamshala makes it easy to extend your celebration.",
  },
  {
    question: "What should I wear for a Shimla proposal?",
    answer:
      "For a snow proposal on The Ridge or Mall Road, wear colour-coordinated winter outfits — think matching sweaters, long wool coats, scarves, and stylish boots. Deep colours like maroon, navy, forest green, or charcoal photograph beautifully against white snow. For heritage hotel proposals at Oberoi Cecil or Wildflower Hall, semi-formal Indian wear or smart Western formal wear suits the elegant setting. For cafe proposals, smart casual works well. Always carry an extra layer — mountain evenings get chilly unexpectedly.",
  },
  {
    question: "How early should I plan a Shimla proposal?",
    answer:
      "Start planning 4-6 weeks in advance. Luxury heritage hotel proposals at Oberoi Cecil or Wildflower Hall require 3-4 weeks advance booking. Snow season proposals (Dec-Feb) require 4-6 weeks advance for preferred hotels. Photographers should be booked 2-3 weeks ahead during peak season. The toy train proposal requires booking first-class tickets at least 2-3 weeks in advance, especially for the Kalka-Shimla heritage route. For Ridge or Glen Forest proposals, just a few days of planning with a photographer is sufficient.",
  },
  {
    question: "What is the cheapest way to propose in Shimla?",
    answer:
      "Propose at The Ridge or Annandale Ground — both are free with stunning Himalayan backdrops. Bring flowers and a ring, and ask a fellow tourist to take photos. For a minimal cost cafe proposal, Indian Coffee House on Mall Road offers heritage interiors and great coffee for under ₹500 for two. A picnic at Glen Forest with packed snacks and a blanket costs just the effort of walking there. The ring remains the major cost regardless of your budget level.",
  },
  {
    question: "Which Shimla hotels offer proposal packages?",
    answer:
      "Wildflower Hall by Oberoi offers a comprehensive proposal package with private dinner, flower decorations, photographer, and couple spa treatment starting at ₹75,000. The Oberoi Cecil provides heritage romance packages with garden dinner setups and butler service. Clarke's Hotel offers mid-range romantic dinner packages in their garden restaurant. Radisson Jass Shimla and Hotel Combermere offer affordable proposal coordination. The Chalets in Naldehra offer private cottage stays with in-room proposal setups at accessible prices.",
  },
  {
    question: "Is altitude sickness a concern for Shimla proposals?",
    answer:
      "Shimla town is at 2,205 metres — altitude sickness is rare but possible for those arriving directly from sea level. Most visitors adjust without issues. Hatu Peak at 2,640 metres and Kufri at 2,500 metres are slightly higher but generally safe. Stay hydrated, avoid heavy alcohol on arrival, and take it easy on your first day. If you plan to propose at Hatu Peak or after trekking, acclimatise in Shimla for a day first. Portable oxygen is available at medical stores in Shimla if needed. Altitude is generally not a concern for Shimla compared to high-altitude destinations like Rohtang Pass.",
  },
  {
    question: "What is the best time of day for a Shimla proposal?",
    answer:
      "Sunset at 5-6 PM in winter and 6:30-7:30 PM in summer is the most magical time at The Ridge and Mall Road. The golden light on the colonial architecture and snow peaks creates a breathtaking backdrop. For forest proposals at Glen Forest or Summer Hill, morning light (8-10 AM) filtering through the deodar trees creates the best atmosphere. For snow proposals, late morning (10 AM-12 PM) offers the best light and pleasant temperatures. Avoid harsh midday sun (12-3 PM) which creates unflattering shadows in photos.",
  },
  {
    question: "How do I reach Shimla for a proposal trip?",
    answer:
      "The nearest airport is Chandigarh Airport (115 km, 3-3.5 hours by road). Flights connect from Delhi, Mumbai, Bangalore, and other major cities. The nearest railway station is Shimla Railway Station itself, served by the UNESCO-listed Kalka-Shimla Toy Train (5-6 hours from Kalka) and the Himalayan Queen from Delhi via Kalka. Volvo buses from Delhi ISBT Kashmiri Gate to Shimla are comfortable and reliable (9-10 hours via Chandigarh). Self-drive from Delhi via Chandigarh and Solan takes 7-8 hours. The highway is well-maintained and drivable year-round.",
  },
  {
    question: "Which viewpoint offers the best sunset proposal in Shimla?",
    answer:
      "Scandal Point at the beginning of Mall Road offers the best sunset proposal with panoramic views of the Himalayan range turning gold. The Ridge in front of Christ Church provides the most iconic sunset backdrop with the Gothic church spire silhouetted against orange skies. For a quieter option, the viewing deck at Summer Hill offers sunset views over the Shivalik range with fewer people. Prospect Hill near the Himalayan Bird Park provides a short walk followed by stunning sunset views with complete privacy.",
  },
  {
    question: "Can I propose during snowfall in Shimla?",
    answer:
      "Proposing during snowfall on The Ridge is one of the most romantic experiences possible. Snow covering the colonial architecture, the Christ Church, and the Mall Road creates a magical Christmas-card setting. The best months for reliable snowfall are January and February, with occasional snow in late December. Keep the ring protected in an inner pocket — cold metal against warm skin is a shock. Have a backup indoor plan at a nearby cafe or hotel in case of heavy snowfall. The winter fog and snow combine to create an intimate, private atmosphere even in public spaces.",
  },
];

// ── 25 Shimla Proposal Locations ───────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── HERITAGE & COLONIAL ──
  {
    title: "The Ridge Heritage Proposal",
    location: "The Ridge, Shimla town centre",
    category: "Heritage & Colonial",
    bestTime: "5-7 PM",
    budget: "Free (public space); setup under ₹500",
    budgetLabel: "Low",
    privacy: "Low — iconic public square",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,205 m",
    whyItWorks: "The Ridge is the heart of Shimla — a vast open space in the centre of town flanked by the neo-Gothic Christ Church, the neo-Tudor library building, and the colonial-era statue of Mahatma Gandhi. The uninterrupted views of the snow-capped Himalayan range to the north create a backdrop that needs no decoration. The Ridge captures the essence of Shimla — colonial charm, mountain grandeur, and timeless romance. Proposing here is a grand gesture against one of India's most recognisable urban landscapes.",
    planningDetails: [
      "Visit at sunrise (6-7 AM) or weekday evenings for fewer crowds",
      "The section directly in front of Christ Church offers the best photo backdrop",
      "Winter proposals during snowfall are magical — January and February are best",
      "Avoid summer weekends and holiday periods when crowds peak",
    ],
    photoOps: "Christ Church Gothic architecture, panoramic Himalayan range behind, colonial buildings framing the square, snow-covered Ridge in winter",
    nearbyCelebration: "Dinner at Cafe Sol on The Ridge or The Brew Estate on Mall Road",
    nearbyHotel: "The Oberoi Cecil / Clarke's Hotel",
    editorsPick: true,
  },
  {
    title: "Christ Church Evening Proposal",
    location: "Christ Church, The Ridge, Shimla",
    category: "Heritage & Colonial",
    bestTime: "5-6:30 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — church grounds, fewer visitors in evening",
    crowd: "Weekdays: Low-Medium | Weekends: Medium",
    altitude: "2,205 m",
    whyItWorks: "Christ Church is Shimla's most photographed landmark — the second-oldest church in North India with stunning neo-Gothic architecture, stained-glass windows depicting faith, hope, charity, and fortitude, and a commanding position on The Ridge. The church gardens offer a quieter alternative to the busy Ridge while still providing the same majestic Himalayan backdrop. The evening light through the stained-glass windows and the illuminated church facade create a reverent, romantic atmosphere perfect for a heartfelt proposal.",
    planningDetails: [
      "Visit during evening prayer time (5:30 PM) for the organ music inside",
      "The church gardens on the Ridge side offer the best photo angles",
      "Weekday evenings are significantly less crowded",
      "The church interior with stained-glass windows is available for photography",
    ],
    photoOps: "Neo-Gothic church architecture, stained-glass windows, church gardens with mountain backdrop, illuminated facade at dusk",
    nearbyCelebration: "Dinner at Cafe Sol or walk to Mall Road restaurants",
    nearbyHotel: "The Oberoi Cecil / Hotel Combermere",
  },
  {
    title: "Scandal Point Sunset View",
    location: "Scandal Point, Mall Road entrance, Shimla",
    category: "Heritage & Colonial",
    bestTime: "4:30-6 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Low — popular meeting point",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,200 m",
    whyItWorks: "Scandal Point marks the beginning of Mall Road and offers one of the most famous sunset views in Shimla. Named after a legendary royal scandal, this spot has been where couples have met and romanced for over a century. The panoramic view of the valley below and the distant Himalayan peaks turning golden during sunset creates a spectacular setting. Proposing at Scandal Point connects you to Shimla's romantic colonial history and its tradition as a lovers' destination.",
    planningDetails: [
      "Visit on a weekday for the best experience",
      "Sunset (5-6 PM in winter, 6-7 PM in summer) offers the most dramatic light",
      "The railing area offers the best unobstructed valley views",
      "After proposing, walk the full length of Mall Road to celebrate",
    ],
    photoOps: "Sunset over Himalayan range, valley views from the point, colonial-era buildings, golden hour light on faces",
    nearbyCelebration: "Ice cream at the famous Devicos on Mall Road or dinner at Café Simla Times",
    nearbyHotel: "Hotel Combermere / The Oberoi Cecil",
  },
  {
    title: "Mall Road Evening Stroll Proposal",
    location: "Mall Road, Shimla",
    category: "Heritage & Colonial",
    bestTime: "6-8 PM",
    budget: "Free (walk); dinner extra",
    budgetLabel: "Low",
    privacy: "Low — busy pedestrian street",
    crowd: "Weekdays: High | Weekends: Very High",
    altitude: "2,200 m",
    whyItWorks: "Mall Road is the vibrant spine of Shimla — a pedestrian-only stretch lined with colonial-era buildings, cafes, bakeries, bookshops, and stunning viewpoints at every turn. The horse-drawn carriages, the colonial street lamps, the scent of freshly baked goods, and the buzz of happy travellers create an atmosphere that is both lively and romantic. The quieter sections between Scandal Point and the Christ Church offer benches with valley views where you can create a private moment within the public energy of Shimla.",
    planningDetails: [
      "Visit on a weekday evening for the best balance of atmosphere and crowd",
      "The quieter sections are near the Christ Church end of Mall Road",
      "The horse-drawn carriages add a romantic touch for photos",
      "Propose before 7 PM to capture the twilight light",
    ],
    photoOps: "Colonial street lamps, horse-drawn carriages, valley views from Mall Road, heritage building facades, mountain backdrop at end of street",
    nearbyCelebration: "Dinner at The Brew Estate or Eighteen71 Cook House",
    nearbyHotel: "Clarke's Hotel / Hotel Combermere",
  },
  {
    title: "Gaiety Theatre Cultural Proposal",
    location: "Gaiety Heritage Cultural Complex, Mall Road, Shimla",
    category: "Heritage & Colonial",
    bestTime: "11 AM - 5 PM",
    budget: "₹100-200 entry; show ₹500-1,000",
    budgetLabel: "Low-Medium",
    privacy: "Moderate — cultural venue",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,205 m",
    whyItWorks: "The Gaiety Theatre is a magnificent Victorian Gothic building that once hosted performances by legendary figures like Rudyard Kipling and Princess Bamba Sutherland. The beautifully restored theatre with its horseshoe-shaped gallery, crystal chandeliers, and ornate ceilings transports you to Shimla's glamorous colonial past. Attending a cultural performance here followed by a proposal in the historic lobby or the terrace overlooking the mountains creates a proposal rich in cultural significance and timeless elegance.",
    planningDetails: [
      "Check the schedule for cultural performances — evening shows are most romantic",
      "The terrace offers a stunning view of the surrounding mountains",
      "Weekday visits offer a quieter, more intimate experience",
      "Combine with a visit to the adjacent Himachal State Museum",
    ],
    photoOps: "Victorian theatre interior, horseshoe gallery with chandeliers, heritage architecture, terrace with mountain views",
    nearbyCelebration: "Dinner at a Mall Road restaurant followed by a walk on The Ridge",
    nearbyHotel: "The Oberoi Cecil / Hotel Combermere",
  },

  // ── NATURE & VIEWS ──
  {
    title: "Jakhoo Temple Hilltop Proposal",
    location: "Jakhoo Temple, Jakhoo Hill, Shimla",
    category: "Nature & Views",
    bestTime: "6-8 AM or 4-6 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — temple and hilltop",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,455 m",
    whyItWorks: "Jakhoo Hill is Shimla's highest point at 2,455 metres, offering a 360-degree panoramic view of the entire Himalayan range from the Dhauladhar to the Kinnaur peaks. The hill is crowned by the ancient Jakhoo Temple dedicated to Lord Hanuman, with a 108-foot statue visible from across Shimla. The short but steep 20-minute trek through deodar forests from The Ridge builds anticipation, and the reward at the top is one of the most spectacular views in Himachal. The monkeys add a playful, lively energy to the setting.",
    planningDetails: [
      "Start early morning to catch the sunrise and avoid crowds",
      "The trek from The Ridge takes 20-30 minutes — wear comfortable shoes",
      "The viewpoint near the giant Hanuman statue offers the best photo backdrop",
      "Carry water and be mindful of the monkeys — keep snacks hidden",
    ],
    photoOps: "360-degree Himalayan panorama, 108-foot Hanuman statue, deodar forest trail, Shimla town views from above",
    nearbyCelebration: "Descend to Mall Road for breakfast at Indian Coffee House",
    nearbyHotel: "The Oberoi Cecil / Clarke's Hotel",
  },
  {
    title: "Annandale Ground Green Proposal",
    location: "Annandale Ground, 2 km from The Ridge, Shimla",
    category: "Nature & Views",
    bestTime: "9-11 AM or 4-5 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — public ground, fewer tourists",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,170 m",
    whyItWorks: "Annandale is a beautiful flat green expanse surrounded by deodar and pine forests — a former racecourse and golf course from the British era that now serves as a public ground. The openness of the ground with the forest boundary and mountain views creates a peaceful, pastoral setting that feels worlds away from the bustle of Mall Road despite being just 2 kilometres away. The Kabuli Church on the grounds adds heritage charm. Proposing here is like stepping into a colonial-era painting set against the Himalayas.",
    planningDetails: [
      "Visit on a weekday for near-complete privacy",
      "The Army Heritage Museum next door is worth a visit",
      "Morning light through the deodars creates beautiful photo opportunities",
      "The area is flat and easily walkable — no trekking needed",
    ],
    photoOps: "Open green ground framed by deodar forest, colonial Kabuli Church, mountain backdrop, morning light through trees",
    nearbyCelebration: "Lunch at the Army Heritage Museum cafe or return to Mall Road",
    nearbyHotel: "The Oberoi Cecil / Hotel Combermere",
  },
  {
    title: "Summer Hill Quiet Retreat",
    location: "Summer Hill, 5 km from The Ridge, Shimla",
    category: "Nature & Views",
    bestTime: "10 AM - 3 PM",
    budget: "Free; taxi ₹300-500 one way",
    budgetLabel: "Low",
    privacy: "High — quieter neighbourhood, fewer tourists",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,300 m",
    whyItWorks: "Summer Hill is a peaceful residential area on the outskirts of Shimla, offering a completely different experience from the tourist-filled Ridge. The quiet tree-lined roads, the historic Summer Hill Railway Station on the Kalka-Shimla toy train route, and the breathtaking views of the surrounding valleys create a serene atmosphere perfect for an intimate proposal. The area's name comes from the British Viceroy's summer residence — it was once the most exclusive neighbourhood in British India. The silence, broken only by birdsong and the distant train whistle, is profoundly romantic.",
    planningDetails: [
      "Walk from the Summer Hill railway station through the quiet lanes",
      "The viewing deck near the railway station offers the best valley panoramas",
      "Visit on a weekday for complete solitude",
      "The toy train passing through adds a magical touch to the experience",
    ],
    photoOps: "Quiet tree-lined lanes, valley views from the railway station, toy train on the heritage track, peaceful mountain village atmosphere",
    nearbyCelebration: "Lunch at a local dhaba in Summer Hill or return to Shimla town",
    nearbyHotel: "The Oberoi Cecil / Wildflower Hall",
  },
  {
    title: "Prospect Hill Panorama",
    location: "Prospect Hill, near Himalayan Bird Park, Shimla",
    category: "Nature & Views",
    bestTime: "7-9 AM or 4-5:30 PM",
    budget: "Free; Himalayan Bird Park entry ₹50",
    budgetLabel: "Low",
    privacy: "High — less visited viewpoint",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,350 m",
    whyItWorks: "Prospect Hill is one of Shimla's best-hidden viewpoints, located near the Himalayan Bird Park on the outskirts of town. A short 10-minute walk from the bird park through pine forest leads to an open viewpoint with a stunning 180-degree panorama of the Shivalik range and the valleys below. The location is significantly less visited than Jakhoo Hill or The Ridge, offering near-complete privacy. The sense of discovery and the intimate forest setting create a proposal that feels personal and unscripted.",
    planningDetails: [
      "Visit the Himalayan Bird Park first, then walk to the viewpoint",
      "The best view is from the rock platform at the end of the trail",
      "Early morning offers the best light and bird-watching opportunities",
      "The trail is easy — suitable for all fitness levels",
    ],
    photoOps: "180-degree Shivalik panorama, pine forest trail to viewpoint, morning mist over valleys, bird park surroundings",
    nearbyCelebration: "Lunch at a nearby cafe in Summer Hill or return to Shimla town",
    nearbyHotel: "Wildflower Hall / The Oberoi Cecil",
  },

  // ── SNOW & MOUNTAINS ──
  {
    title: "Kufri Snow Point Proposal",
    location: "Kufri, 13 km from Shimla",
    category: "Snow & Mountains",
    bestTime: "10 AM - 2 PM (Dec-Mar)",
    budget: "Free; taxi ₹1,000-1,500 round trip",
    budgetLabel: "Low",
    privacy: "Moderate — popular day trip destination",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,500 m",
    whyItWorks: "Kufri is Shimla's most popular snow destination, offering a beautiful hilltop covered in snow during winter months. The Mahasu Peak at the top provides a panoramic view of the Himalayan range that is simply breathtaking. The snow-covered hill with horse rides, the little Himalayan Zoo, and the small amusement park create a playful, joyful atmosphere. Proposing at Kufri combines the thrill of snow play with the romance of mountain views — a perfect setting for couples who want a mix of adventure and sentiment.",
    planningDetails: [
      "Visit on a weekday to avoid weekend crowds from Shimla",
      "The snow is best in January and February",
      "Hire a horse or pony to reach the Mahasu Peak viewpoint",
      "Carry warm clothes — Kufri is significantly colder than Shimla town",
    ],
    photoOps: "Snow-covered hilltop, panoramic Himalayan views, Mahasu Peak viewpoint, horse rides in snow, snow-laden pine forests",
    nearbyCelebration: "Lunch at a Kufri restaurant or return to Shimla for hot meal",
    nearbyHotel: "Wildflower Hall / Radisson Jass Shimla",
    editorsPick: true,
  },
  {
    title: "Naldehra Golf Course Proposal",
    location: "Naldehra Golf Course, 22 km from Shimla",
    category: "Snow & Mountains",
    bestTime: "9 AM - 3 PM",
    budget: "Free (viewing); golf ₹2,000-5,000",
    budgetLabel: "Low-Medium",
    privacy: "High — golf course, fewer visitors",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,100 m",
    whyItWorks: "Naldehra is home to the oldest golf course in India (1905), a stunning 9-hole course set in a valley surrounded by pine-covered hills. The course was a favourite of Lord Curzon, who had the course built during his viceroyalty. The manicured green fairways set against the dark pine forests and mountain backdrop create a visual masterpiece. In winter, the course transforms into a pristine white snowfield. Proposing at Naldehra — especially on the elevated 5th tee which offers the best view — feels like a scene from a classic romance novel set in the hills.",
    planningDetails: [
      "Visit on a weekday for near-complete privacy",
      "The 5th hole offers the best panoramic view of the valley",
      "Combine with lunch at the Naldehra Golf Club restaurant",
      "The Chalets nearby offer romantic accommodation for an overnight proposal trip",
    ],
    photoOps: "Historic golf course set in a valley, pine-covered hills around, manicured greens against dark forest, mountain panorama from 5th hole",
    nearbyCelebration: "Lunch at Naldehra Golf Club restaurant or stay at The Chalets",
    nearbyHotel: "The Chalets Naldehra / Wildflower Hall",
    editorsPick: true,
  },
  {
    title: "Hatu Peak Panoramic View",
    location: "Hatu Peak, Narkanda, 60 km from Shimla",
    category: "Snow & Mountains",
    bestTime: "6-8 AM or 4-5:30 PM",
    budget: "Free; taxi ₹2,000-3,000 round trip from Shimla",
    budgetLabel: "Medium",
    privacy: "Very High — remote peak, few tourists",
    crowd: "Almost empty year-round",
    altitude: "2,640 m",
    whyItWorks: "Hatu Peak is the highest point near Narkanda, offering what many consider the most spectacular panoramic view in the entire Shimla region. The 360-degree vista encompasses the endless Himalayan range, the Sutlej River valley, and the Hatu Temple at the summit dedicated to the goddess Kali. The short 2-kilometre trek through dense pine and spruce forest from the base to the peak is an adventure in itself. The sense of achievement, the breathtaking views, and the complete isolation make this an unforgettable proposal setting for adventurous couples who value privacy above all.",
    planningDetails: [
      "Start early to reach the peak for sunrise — the most magical time",
      "The 2 km trek takes 40-60 minutes — moderate fitness required",
      "Carry warm clothes — the peak is significantly colder and windier",
      "Best visited May-October as snow can close the trail in winter",
    ],
    photoOps: "360-degree Himalayan panorama, Sutlej River valley below, Hatu Temple at summit, pine forest trail, sunrise over endless peaks",
    nearbyCelebration: "Lunch at a Narkanda restaurant or a picnic at the peak before descending",
    nearbyHotel: "The Narkanda / Hatu Orchard Resort",
    editorsPick: true,
  },
  {
    title: "Mashobra Silent Forest",
    location: "Mashobra, 12 km from Shimla",
    category: "Snow & Mountains",
    bestTime: "10 AM - 4 PM",
    budget: "Free; taxi ₹500-800 round trip",
    budgetLabel: "Low",
    privacy: "Very High — quiet village, very few tourists",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    altitude: "2,260 m",
    whyItWorks: "Mashobra is Shimla's best-kept secret — a tranquil village just 12 kilometres from the chaos of Mall Road, yet feeling like another world entirely. Dense pine and deodar forests, quiet country lanes, traditional Himachali architecture, and stunning valley views define this hidden gem. The famous Wildflower Hall resort is located here, but the village itself and the surrounding forest trails offer free, untouched natural beauty. Proposing on a quiet forest trail in Mashobra, with only the pine-scented wind as your witness, is the essence of intimate romance.",
    planningDetails: [
      "Walk the forest trails near Wildflower Hall for the best secluded spots",
      "Visit on a weekday for complete solitude on the trails",
      "The village apple orchards in autumn offer beautiful photo backdrops",
      "Combine with high tea at Wildflower Hall for a touch of luxury",
    ],
    photoOps: "Dense pine and deodar forests, quiet village lanes with mountain views, apple orchards, forest trail light through trees",
    nearbyCelebration: "High tea at Wildflower Hall or lunch at a Mashobra village restaurant",
    nearbyHotel: "Wildflower Hall / The Chalets Naldehra",
  },

  // ── WATERFALLS & FORESTS ──
  {
    title: "Chadwick Falls Forest Setting",
    location: "Chadwick Falls, Glen Forest, Shimla",
    category: "Waterfalls & Forests",
    bestTime: "9 AM - 12 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — popular trek, fewer tourists than main spots",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,150 m",
    whyItWorks: "Chadwick Falls is a beautiful 86-foot waterfall hidden in the Glen Forest, a short walk from the heart of Shimla. The trail winds through a dense deodar forest with a stream running alongside, culminating in the dramatic reveal of the cascading waterfall surrounded by moss-covered rocks. The sound of the water, the cool mist, and the forest canopy create a completely natural and intimate proposal setting. The waterfall is at its most powerful during monsoon (July-September) but flows beautifully year-round.",
    planningDetails: [
      "Start from the Glen Forest entrance near the Himachal State Museum",
      "The trail to the falls takes 20-25 minutes — wear sturdy walking shoes",
      "Visit after monsoon for the most dramatic waterfall flow",
      "The forest is cool and shaded — pleasant even in summer",
    ],
    photoOps: "86-foot waterfall in forest setting, moss-covered rocks, deodar forest trail, stream with dappled light, waterfall mist creating rainbows",
    nearbyCelebration: "Picnic at Glen Forest or return to town for lunch",
    nearbyHotel: "The Oberoi Cecil / Hotel Combermere",
  },
  {
    title: "Glen Forest Riverside Glade",
    location: "Glen Forest, near Himachal State Museum, Shimla",
    category: "Waterfalls & Forests",
    bestTime: "8-11 AM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "High — forest clearings offer complete privacy",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,150 m",
    whyItWorks: "The Glen is a beautiful forested area on the outskirts of Shimla, featuring a stream that flows through the valley with numerous small glades and clearings along its banks. Tall deodar and pine trees create a canopy that filters the sunlight, while the sound of the flowing stream provides a natural soundtrack. The forest floor is carpeted with pine needles, creating a soft, natural setting. Finding a quiet glade by the stream, setting up a small picnic, and proposing amidst the sounds of nature creates an intimate, heartfelt moment that feels entirely private.",
    planningDetails: [
      "Enter from the gate near the Himachal State Museum",
      "Walk along the stream to find secluded clearings away from the main path",
      "Visit on a weekday morning for the most privacy",
      "Carry a blanket and a small picnic to create a natural setting",
    ],
    photoOps: "Stream with dappled forest light, deodar and pine canopy, forest glades with sunbeams, pine needle carpet, wildflowers in spring",
    nearbyCelebration: "Lunch at Cafe Simla Times or a picnic in the forest",
    nearbyHotel: "The Oberoi Cecil / Wildflower Hall",
  },
  {
    title: "Himachal State Museum Gardens",
    location: "Himachal State Museum, Shimla",
    category: "Waterfalls & Forests",
    bestTime: "10 AM - 4 PM (Museum closed on Mondays)",
    budget: "₹50 entry per person",
    budgetLabel: "Low",
    privacy: "Moderate — museum gardens, fewer visitors",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,200 m",
    whyItWorks: "The Himachal State Museum is housed in a beautiful colonial building surrounded by well-maintained gardens with stunning views of the valley. The museum's collection of Himachali artefacts, traditional paintings, and sculptures provides cultural context, but it's the gardens that offer the romantic setting — manicured lawns, flowering shrubs, and benches overlooking the mountains. The museum's relatively lower visitor numbers compared to The Ridge mean you can find a quiet corner in the gardens for an intimate proposal surrounded by culture and natural beauty.",
    planningDetails: [
      "Visit on a weekday for the quietest experience",
      "The garden benches along the perimeter offer the best valley views",
      "The museum is closed on Mondays and public holidays",
      "Combine with a visit to Glen Forest across the road",
    ],
    photoOps: "Colonial museum building with gardens, manicured lawns with mountain views, flowering shrubs, cultural artefact exhibits",
    nearbyCelebration: "Visit Glen Forest or head to Mall Road for lunch",
    nearbyHotel: "The Oberoi Cecil / Clarke's Hotel",
  },

  // ── LUXURY RESORTS ──
  {
    title: "Wildflower Hall Mountain Panorama",
    location: "Wildflower Hall by Oberoi, Mashobra",
    category: "Luxury Resort",
    bestTime: "4-6 PM",
    budget: "₹75,000-2,00,000 for proposal package",
    budgetLabel: "Ultra Luxury",
    privacy: "Very High — exclusive luxury resort",
    crowd: "Private — resort guests only",
    altitude: "2,500 m",
    whyItWorks: "Wildflower Hall is the most luxurious property in the Shimla region — a magnificent resort set at 2,500 metres in the middle of a cedar forest, with panoramic views of the Himalayan range that stretch for hundreds of kilometres. Originally the residence of Lord Kitchener, the resort combines colonial heritage with Oberoi's legendary service. The heated outdoor infinity pool, the award-winning spa, and the fine-dining restaurant with mountain views create an unparalleled luxury experience. The proposal package includes a private candlelit dinner on the terrace overlooking the Himalayas, flower arrangements, a dedicated photographer, and a couple's spa treatment.",
    planningDetails: [
      "Book the proposal package 3-4 weeks in advance — limited availability",
      "The terrace dinner at sunset offers the most spectacular Himalayan views",
      "The heated infinity pool is a unique winter proposal spot",
      "Combine with the Oberoi's Himalayan spa treatment",
    ],
    photoOps: "Infinity pool with Himalayan panorama, cedar forest surroundings, luxurious terrace dining, sunset over snow peaks, colonial-resort architecture",
    nearbyCelebration: "Private dinner at the resort's fine-dining restaurant",
    nearbyHotel: "Wildflower Hall (on-site)",
    editorsPick: true,
  },
  {
    title: "The Oberoi Cecil Garden Proposal",
    location: "The Oberoi Cecil, Mall Road, Shimla",
    category: "Luxury Resort",
    bestTime: "5-7 PM",
    budget: "₹35,000-80,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High — heritage luxury hotel",
    crowd: "Low — hotel guests only",
    altitude: "2,205 m",
    whyItWorks: "The Oberoi Cecil is a Shimla institution — a stunning heritage hotel built in 1870 that epitomises colonial-era luxury. The property features beautifully landscaped gardens, a heated outdoor pool, and the famous Cecil Restaurant with its grand colonial interiors. The hotel's garden, with manicured lawns, flowering shrubs, and uninterrupted mountain views, provides an elegant outdoor proposal setting. The butler service, the heritage architecture, and the impeccable Oberoi hospitality create an atmosphere of timeless romance and sophistication.",
    planningDetails: [
      "Book the garden dinner setup 2-3 weeks in advance",
      "The sunset hour offers the best light for garden photos",
      "The hotel's afternoon tea in the lounge is a classic Shimla experience",
      "Combine with a stay in one of the Cecil's heritage suites",
    ],
    photoOps: "Colonial-era hotel architecture, manicured gardens with mountain views, heritage interiors, grand lobby with chandeliers, garden dining setup",
    nearbyCelebration: "Dinner at the Cecil Restaurant or Eighteen71 Cook House",
    nearbyHotel: "The Oberoi Cecil (on-site)",
    editorsPick: true,
  },
  {
    title: "Clarke's Hotel Heritage Garden",
    location: "Clarke's Hotel, The Ridge, Shimla",
    category: "Luxury Resort",
    bestTime: "6-8 PM",
    budget: "₹15,000-40,000 for dinner and setup",
    budgetLabel: "Medium-High",
    privacy: "High — heritage hotel setting",
    crowd: "Low — hotel guests",
    altitude: "2,205 m",
    whyItWorks: "Clarke's Hotel is one of Shimla's oldest and most charming heritage hotels, located right on The Ridge. The hotel's garden restaurant offers a beautiful outdoor dining setting with views of the mountains and the Christ Church. The colonial-era building, antique furnishings, and warm hospitality create a cosy yet elegant atmosphere. The hotel's central location means you can propose in the garden and immediately step out onto The Ridge to celebrate. Clarke's offers proposal packages that include dinner, decorations, and cake at accessible prices.",
    planningDetails: [
      "Request the garden table with the best Ridge view",
      "The hotel's proposal package includes personalised cake and flowers",
      "The Ridge is literally steps away for post-proposal photos",
      "Book 2-3 weeks in advance during peak season",
    ],
    photoOps: "Heritage hotel garden, Ridge and mountain views from restaurant, colonial architecture, antique interiors",
    nearbyCelebration: "Dinner at the hotel's garden restaurant or walk to Mall Road",
    nearbyHotel: "Clarke's Hotel (on-site)",
  },
  {
    title: "Radisson Jass Valley View",
    location: "Radisson Jass Shimla, near Shimla",
    category: "Luxury Resort",
    bestTime: "5-7 PM",
    budget: "₹12,000-30,000 for dinner and setup",
    budgetLabel: "Medium-High",
    privacy: "High — resort setting",
    crowd: "Low — resort guests",
    altitude: "2,200 m",
    whyItWorks: "Radisson Jass Shimla is a modern luxury resort offering contemporary comfort with stunning valley views. The heated pool, multi-cuisine restaurant, and spacious rooms with floor-to-ceiling windows make it a popular choice for couples. The resort's terrace and lawn areas provide beautiful settings for a proposal, with the valley and mountains as your backdrop. The dedicated events team can arrange a private dinner setup on the lawn with flowers, candles, and music. The combination of modern luxury, good service, and accessible pricing makes this a solid choice for a memorable proposal.",
    planningDetails: [
      "Request the lawn-facing dinner setup 1-2 weeks ahead",
      "The sunset slot offers the best valley views",
      "The heated pool is a bonus winter proposal option",
      "The resort is close to the Shimla-Chandigarh highway — easy access",
    ],
    photoOps: "Modern resort with valley views, heated pool with mountain backdrop, terrace dining with sunset view, spacious rooms with panoramas",
    nearbyCelebration: "Dinner at the resort's multi-cuisine restaurant",
    nearbyHotel: "Radisson Jass Shimla (on-site)",
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Kalka-Shimla Toy Train Romance",
    location: "Kalka-Shimla Railway (various stations)",
    category: "Unique Experiences",
    bestTime: "9 AM - 5 PM (train timings vary)",
    budget: "₹1,000-3,000 first-class ticket per person",
    budgetLabel: "Low-Medium",
    privacy: "Moderate — train compartments",
    crowd: "Weekdays: Low | Weekends: Medium-High",
    altitude: "656 m (Kalka) to 2,205 m (Shimla)",
    whyItWorks: "The Kalka-Shimla Toy Train is a UNESCO World Heritage-listed railway journey that is among the most romantic train rides in the world. The 96-kilometre journey through 102 tunnels, 864 bridges, and countless breathtaking vistas of mountains, valleys, and villages is an experience that builds intimacy and anticipation. Booking a first-class compartment gives you a private space with large windows framing the changing landscape. Proposing on the toy train as it winds through the mountains — perhaps at the iconic Barog tunnel or the panoramic Taradevi viewpoint — is a proposal your partner will never forget.",
    planningDetails: [
      "Book first-class tickets at least 2-3 weeks in advance — very limited seats",
      "The Kalka-Shimla route (5-6 hours) offers the full experience",
      "The most scenic sections are between Barog and Solan",
      "The train's heritage status makes photography inside the compartment special",
    ],
    photoOps: "UNESCO heritage train winding through mountains, tunnels and bridges, valley views from train windows, vintage train interiors, mountain panoramas from train",
    nearbyCelebration: "Arrive at Shimla Railway Station and walk to Mall Road for dinner",
    nearbyHotel: "The Oberoi Cecil / Clarke's Hotel",
    editorsPick: true,
  },
  {
    title: "Shimla Ice Skating Rink Proposal",
    location: "Ice Skating Rink, near The Ridge, Shimla",
    category: "Unique Experiences",
    bestTime: "10 AM - 5 PM (Dec-Feb season)",
    budget: "₹200-500 per person per session",
    budgetLabel: "Low",
    privacy: "Moderate — public ice skating rink",
    crowd: "Weekdays: Low | Weekends: Medium-High",
    altitude: "2,205 m",
    whyItWorks: "The Shimla Ice Skating Rink is Asia's only natural open-air ice skating rink — a unique attraction that operates only during the winter months when temperatures drop enough to freeze the surface. The rink, located just below The Ridge, has been a Shimla institution since 1920. Proposing on ice skates — gliding hand in hand and then dropping to one knee on the ice — is playful, unexpected, and incredibly romantic. The rink's vintage charm, the mountain views, and the joyful atmosphere create a proposal that is equal parts fun and heartfelt.",
    planningDetails: [
      "The rink operates only from mid-December to February — check ice conditions",
      "Weekday mornings offer the best balance of good ice and fewer people",
      "Skates are available for rent at the rink",
      "Consider hiring a local photographer to capture the moment from the stands",
    ],
    photoOps: "Natural ice skating rink with snow-covered Ridge backdrop, vintage rink setting, ice skates and winter gear, mountain views from the rink",
    nearbyCelebration: "Hot chocolate at Cafe Sol or dinner at a Mall Road restaurant",
    nearbyHotel: "Hotel Combermere / Clarke's Hotel",
  },
  {
    title: "Lakkar Bazaar Wooden Romance",
    location: "Lakkar Bazaar, below The Ridge, Shimla",
    category: "Unique Experiences",
    bestTime: "11 AM - 6 PM",
    budget: "Free (window shopping); gift items ₹200-5,000",
    budgetLabel: "Low",
    privacy: "Low — popular market street",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,180 m",
    whyItWorks: "Lakkar Bazaar is Shimla's famous wooden crafts market, a narrow lane below The Ridge lined with shops selling handcrafted wooden items — walking sticks, toys, home decor, jewellery boxes, and personalised gifts. The aroma of fresh wood, the sight of craftsmen carving at their workbenches, and the colourful displays create a vibrant, authentic atmosphere. Proposing in Lakkar Bazaar works beautifully when combined with a handmade wooden gift — customise a wooden jewellery box or a carved keepsake with your proposal message hidden inside. The market's old-world charm adds depth to your love story.",
    planningDetails: [
      "Visit on a weekday for a more relaxed shopping experience",
      "Commission a wooden gift with a hidden message compartment",
      "The craftsmen can personalise items while you wait",
      "Combine with a walk down the lane to The Ridge for the proposal",
    ],
    photoOps: "Wooden crafts market lane, craftsmen carving at workbenches, colourful wooden toy displays, heritage lane with mountain glimpses",
    nearbyCelebration: "Walk to The Ridge or Mall Road for dinner",
    nearbyHotel: "Hotel Combermere / The Oberoi Cecil",
  },
  {
    title: "Tattapani Hot Springs Escape",
    location: "Tattapani, 45 km from Shimla",
    category: "Unique Experiences",
    bestTime: "3-6 PM",
    budget: "Free (public springs); private ₹500-1,000",
    budgetLabel: "Low",
    privacy: "Moderate — natural hot springs",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "1,200 m",
    whyItWorks: "Tattapani is a serene riverside village 45 kilometres from Shimla, famous for its natural hot springs that emerge along the banks of the Sutlej River. The warm, mineral-rich waters against the cool mountain air create a relaxing, almost meditative atmosphere. Private bathing chambers are available for couples, offering a secluded setting with the sound of the river as your soundtrack. Proposing after a relaxing soak in the hot springs — when you're both completely at ease and connected — creates a natural, unforced, and deeply meaningful moment.",
    planningDetails: [
      "Private chambers offer more privacy than the public pools",
      "The drive from Shimla takes 1.5-2 hours through scenic countryside",
      "Combine with a riverside picnic along the Sutlej",
      "The best time is late afternoon for pleasant temperatures",
    ],
    photoOps: "Natural hot springs by Sutlej River, steam rising in cool air, riverside setting with mountain views, private bathing chambers",
    nearbyCelebration: "Riverfront picnic at Tattapani or dinner at a local restaurant",
    nearbyHotel: "Tattapani riverside camps / Wildflower Hall",
  },

  // ── SHIMLA TOWN ──
  {
    title: "Himachal High Court Viewpoint",
    location: "Himachal Pradesh High Court, Shimla",
    category: "Shimla Town",
    bestTime: "4-6 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — public area with viewpoint",
    crowd: "Weekdays: Low | Weekends: Low",
    altitude: "2,190 m",
    whyItWorks: "The area around the Himachal High Court, a magnificent neo-Gothic building perched on a hill overlooking the valley, offers one of the most underrated views in Shimla. The lawn in front of the building provides a panoramic view of the Shivalik range and the town below. The colonial architecture of the court building, the manicured lawns, and the relatively low visitor numbers make this a surprisingly romantic and private spot. The building's grandeur adds a sense of importance and permanence to your proposal.",
    planningDetails: [
      "Visit on a weekday when the court is in session for the full experience",
      "The lawns in front of the building offer the best valley views",
      "Security is present — be respectful and avoid restricted areas",
      "Combine with a walk through the nearby neighbourhoods",
    ],
    photoOps: "Neo-Gothic high court building, manicured lawns with valley views, colonial architecture, mountain panoramas from the hilltop",
    nearbyCelebration: "Walk to The Ridge (10 mins) for dinner",
    nearbyHotel: "The Oberoi Cecil / Clarke's Hotel",
  },
  {
    title: "Viceregal Lodge Heritage Proposal",
    location: "Indian Institute of Advanced Study (Viceregal Lodge), Shimla",
    category: "Shimla Town",
    bestTime: "10 AM - 4 PM",
    budget: "₹100-200 entry per person",
    budgetLabel: "Low",
    privacy: "Moderate — heritage monument",
    crowd: "Weekdays: Low-Medium | Weekends: Medium",
    altitude: "2,250 m",
    whyItWorks: "The Viceregal Lodge (now the Indian Institute of Advanced Study) is the most magnificent building in Shimla — a stunning Jacobethan-style structure built in 1888 as the residence of the British Viceroy. The building sits on Observatory Hill surrounded by beautifully maintained gardens, with panoramic views of the Himalayan range. The historic library, the grand ballroom, and the council chamber where the Simla Agreement was signed add layers of historical significance. Proposing in the gardens of this grand estate — where history was made and where the fate of nations was decided — lends your personal moment an epic, timeless quality.",
    planningDetails: [
      "Guided tours of the interior are available — book in advance",
      "The gardens offer the most romantic setting, especially the rear lawns",
      "Photography inside the building requires permission",
      "The sunset view from the gardens is spectacular",
    ],
    photoOps: "Grand Jacobethan architecture, manicured gardens with Himalayan backdrop, historic interiors with wood panelling, ballroom with chandeliers",
    nearbyCelebration: "Tea at the institute's cafe or walk to Summer Hill nearby",
    nearbyHotel: "Wildflower Hall / The Oberoi Cecil",
    editorsPick: true,
  },
  {
    title: "Annandale Army Museum Walk",
    location: "Annandale & Army Heritage Museum, Shimla",
    category: "Shimla Town",
    bestTime: "9 AM - 12 PM",
    budget: "Free (grounds); museum ₹50 entry",
    budgetLabel: "Low",
    privacy: "Moderate — museum and grounds",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,170 m",
    whyItWorks: "The Army Heritage Museum at Annandale houses a fascinating collection of military memorabilia, uniforms, weapons, and historical artefacts that tell the story of the Indian Army. The museum is surrounded by the beautiful Annandale grounds, with the Kabuli Church and deodar-framed mountain views. A walk through the museum followed by a stroll on the Annandale grounds creates a relaxed, intellectually engaging date that builds intimacy naturally. The quiet, open setting is perfect for a heartfelt proposal away from the town's tourist crowds.",
    planningDetails: [
      "Visit on a weekday for the most peaceful experience",
      "The museum is well-maintained and takes 1-2 hours to explore",
      "The Annandale grounds are perfect for a post-museum stroll",
      "Combine with a visit to the nearby historic church",
    ],
    photoOps: "Army memorabilia and vintage aircraft displays, Annandale green grounds with deodar forest, Kabuli Church, mountain views",
    nearbyCelebration: "Lunch at the museum cafe or return to Mall Road",
    nearbyHotel: "Hotel Combermere / The Oberoi Cecil",
  },

  // ── HIDDEN GEMS ──
  {
    title: "Mohan Shakti Heritage Park",
    location: "Mohan Shakti Heritage Park, near Shimla",
    category: "Hidden Gem",
    bestTime: "10 AM - 3 PM",
    budget: "Free; donation welcome",
    budgetLabel: "Low",
    privacy: "Very High — offbeat attraction, very few tourists",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    altitude: "2,100 m",
    whyItWorks: "Mohan Shakti Heritage Park is a hidden gem near Shimla — a sprawling park dedicated to Indian spirituality and culture, featuring impressive sculptures, temples, a massive yagna kund, and beautifully landscaped gardens. The park is virtually unknown to mainstream tourists, offering near-complete privacy even on weekends. The 108-foot statue of Hanuman, the detailed dioramas depicting scenes from the Ramayana and Mahabharata, and the peaceful meditation areas create a unique, culturally rich proposal setting. The sheer scale and detail of the park inspire awe and create a memorable backdrop.",
    planningDetails: [
      "The park is off the Shimla-Delhi highway — take a taxi from Shimla",
      "Allow 2-3 hours to explore the park fully",
      "Weekday visits offer near-complete solitude",
      "The park is entirely donation-based — carry some cash",
    ],
    photoOps: "108-foot Hanuman statue, temple architecture, detailed mythological dioramas, landscaped gardens with mountain backdrop, meditation areas",
    nearbyCelebration: "Lunch at a local dhaba near the park or return to Shimla",
    nearbyHotel: "Wildflower Hall / Radisson Jass Shimla",
  },
  {
    title: "Carignano Heritage Cottage",
    location: "Carignano, near Shimla-Rampur Highway",
    category: "Hidden Gem",
    bestTime: "4-6 PM",
    budget: "₹500-1,000 for afternoon tea",
    budgetLabel: "Low",
    privacy: "Very High — private heritage property",
    crowd: "Almost empty year-round",
    altitude: "2,150 m",
    whyItWorks: "Carignano is a stunning 140-year-old Scottish cottage-style mansion tucked away in the forests near Shimla, accessible via a quiet country road off the Shimla-Rampur highway. The property has been lovingly restored and offers a glimpse into Shimla's colonial past with its original wooden floors, stone fireplaces, and sprawling lawns surrounded by deodar forest. The caretaker can arrange a private afternoon tea on the lawn with a view of the valley. Proposing at Carignano feels like stepping back in time — private, exclusive, and utterly romantic.",
    planningDetails: [
      "Call ahead to arrange access and afternoon tea",
      "The property is not a hotel — it's a private heritage home",
      "The lawns offer the most beautiful setting with forest and mountain views",
      "The drive to Carignano passes through beautiful countryside",
    ],
    photoOps: "Scottish-style heritage cottage, stone fireplaces and wooden floors, sprawling lawns with deodar forest, valley views from garden",
    nearbyCelebration: "Return to Shimla for dinner at a Mall Road restaurant",
    nearbyHotel: "Wildflower Hall / The Oberoi Cecil",
    editorsPick: true,
  },
  {
    title: "Naldehra Forest Trail Surprise",
    location: "Naldehra, near Shimla (22 km)",
    category: "Hidden Gem",
    bestTime: "8-11 AM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Very High — forest trails, few visitors",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    altitude: "2,100 m",
    whyItWorks: "The forest trails around Naldehra are some of the most beautiful in the Shimla region — winding through dense pine and spruce forests with occasional clearings that reveal breathtaking valley and mountain views. These trails are largely unknown to mainstream tourists, who stick to the golf course and the main village. Walking hand in hand through these silent forests, where the only sounds are birdsong and the wind in the pines, creates an intimate natural experience. Find a clearing with a view, stop for water, and drop to one knee — it's simple, authentic, and deeply romantic.",
    planningDetails: [
      "Ask at Naldehra Golf Club for directions to the best forest trails",
      "Carry water and a small snack for a picnic at a clearing",
      "Wear comfortable walking shoes — some trails can be uneven",
      "The autumn colours (October-November) are spectacular",
    ],
    photoOps: "Pine and spruce forest trail, valley views from clearings, mountain panoramas through trees, autumn colours, forest light",
    nearbyCelebration: "Lunch at Naldehra Golf Club or The Chalets restaurant",
    nearbyHotel: "The Chalets Naldehra / Wildflower Hall",
  },
  {
    title: "Sipurla Village Meadow Proposal",
    location: "Sipurla Village, near Shimla",
    category: "Hidden Gem",
    bestTime: "9 AM - 2 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Very High — remote village, no tourists",
    crowd: "Almost empty year-round",
    altitude: "2,300 m",
    whyItWorks: "Sipurla is a tiny, remote village in the hills above Shimla that sees almost no tourists. The village sits on a ridge with stunning views of the surrounding mountains, and the meadows around it are covered in wildflowers during spring and summer. The traditional Himachali village life continues unchanged — farmers working terraced fields, apple orchards, children walking to school on mountain trails. Proposing in a Sipurla meadow, with only the mountains and the sky as witnesses, is the ultimate private proposal. The authenticity and simplicity of the setting make the moment purely about the two of you.",
    planningDetails: [
      "Hire a local guide from Shimla to find the village — trails are not marked",
      "The best time is April-October when the weather is pleasant",
      "Carry everything you need — there are no shops in the village",
      "Be respectful of the villagers and their privacy",
    ],
    photoOps: "Remote mountain meadow with wildflowers, traditional Himachali village life, terraced fields, panoramic mountain views, apple orchards",
    nearbyCelebration: "Picnic lunch in the meadow before returning to Shimla",
    nearbyHotel: "Wildflower Hall / The Oberoi Cecil",
  },
];

// ── Editor's Top Picks ──────────────────────────────────────────────────────

const editorPicks: ProposalLocation[] = proposalLocations.filter((loc) => loc.editorsPick);

// ── Internal Links ──────────────────────────────────────────────────────────

const internalLinks = [
  { label: "Proposal Ideas Hub", href: "/proposal-ideas" },
  { label: "Proposal Ideas in India", href: "/proposal-ideas/india" },
  { label: "Manali Proposal Ideas", href: "/proposal-ideas/manali-proposal-ideas" },
  { label: "Goa Proposal Ideas", href: "/proposal-ideas/goa-proposal-ideas" },
  { label: "Udaipur Proposal Ideas", href: "/proposal-ideas/udaipur-proposal-ideas" },
  { label: "Kochi Proposal Ideas", href: "/proposal-ideas/kochi-proposal-ideas" },
  { label: "Low Budget Proposal Ideas", href: "/proposal-ideas/low-budget-proposal-ideas" },
  { label: "Marriage Proposal Ideas at Home", href: "/proposal-ideas/marriage-proposal-ideas-at-home" },
  { label: "Simple Proposal Ideas", href: "/proposal-ideas/simple-proposal-ideas" },
  { label: "Proposal Gifts", href: "/gifts/proposal-gifts" },
  { label: "Romantic Destinations", href: "/travel/romantic-destinations" },
  { label: "Date Ideas", href: "/love-tools/couple-bucket-list-generator" },
  { label: "Love Letters", href: "/love-letters" },
  { label: "Relationship Advice", href: "/relationship-advisor" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "editors-picks", label: "Editor's Top 5 Picks" },
  { id: "luxury-vs-budget", label: "Luxury vs Budget" },
  { id: "comparison-table", label: "Location Comparison" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "weather-guide", label: "Weather Guide" },
  { id: "sunrise-vs-sunset", label: "Sunrise vs Sunset" },
  { id: "budget-guide", label: "Budget Guide" },
  { id: "proposal-packages", label: "Proposal Packages" },
  { id: "photography-guide", label: "Photography Guide" },
  { id: "proposal-ideas", label: "25 Best Shimla Proposal Ideas" },
  { id: "weekend-itinerary", label: "Weekend Itinerary" },
  { id: "proposal-checklist", label: "Proposal Checklist" },
  { id: "common-mistakes", label: "Mistakes to Avoid" },
  { id: "nearby-experiences", label: "Nearby Experiences" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "heritage-colonial", label: "Heritage & Colonial" },
  { id: "nature-views", label: "Nature & Views" },
  { id: "snow-mountains", label: "Snow & Mountains" },
  { id: "waterfalls-forests", label: "Waterfalls & Forests" },
  { id: "luxury-resort", label: "Luxury Resorts" },
  { id: "unique-experience", label: "Unique Experiences" },
  { id: "shimla-town", label: "Shimla Town" },
  { id: "hidden-gem", label: "Hidden Gems" },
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
      caption: "Shimla Ridge with colonial architecture and snow-covered Himalayan peaks — romantic proposal destination in Himachal Pradesh",
      description: "Shimla's colonial-era Ridge with Christ Church and panoramic Himalayan mountain views — a dream proposal backdrop in Himachal Pradesh",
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
      name: "Best Shimla Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
      description:
        "Discover 25 unforgettable Shimla proposal ideas with colonial heritage settings, snow-covered Mall Road, heritage luxury hotels, scenic viewpoints, budgets, best seasons, photographer tips, and complete planning advice for the perfect proposal.",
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
        { "@type": "ListItem", position: 3, name: "Shimla Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "Best Shimla Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
      description:
        "Discover 25 unforgettable Shimla proposal ideas with colonial heritage settings, snow-covered Mall Road, heritage luxury hotels, scenic viewpoints, budgets, best seasons, photographer tips, and complete planning advice for the perfect proposal.",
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
      name: "Best Shimla Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
      description:
        "Discover 25 unforgettable Shimla proposal ideas with colonial heritage settings, snow-covered Mall Road, heritage luxury hotels, scenic viewpoints, budgets, best seasons, photographer tips, and complete planning advice.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in Shimla",
      description: "A comprehensive guide to planning the perfect Shimla proposal from choosing locations to budgeting and photography.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose the Season", text: "Pick December-February for snow or October-November for clear skies and pleasant weather." },
        { "@type": "HowToStep", position: 2, name: "Set a Budget", text: "Determine your budget from free Ridge proposals to luxury Wildflower Hall packages up to ₹2,00,000." },
        { "@type": "HowToStep", position: 3, name: "Select a Location", text: "Choose from 25 options — heritage colonial spots, snow peaks, luxury resorts, waterfalls, or hidden gems." },
        { "@type": "HowToStep", position: 4, name: "Book in Advance", text: "Reserve hotels 3-4 weeks ahead, toy train tickets 2-3 weeks ahead, photographers 2-3 weeks ahead." },
        { "@type": "HowToStep", position: 5, name: "Plan the Moment", text: "Coordinate with your photographer, plan the surprise, and arrange post-proposal celebrations." },
      ],
    },
    {
      "@type": "Place",
      name: "Shimla",
      description: "Shimla is one of India's most romantic hill stations in Himachal Pradesh, known for its colonial architecture, snow-covered Ridge, Mall Road, heritage hotels, and panoramic Himalayan views.",
      address: { "@type": "PostalAddress", addressLocality: "Shimla", addressRegion: "Himachal Pradesh", addressCountry: "IN" },
      containedInPlace: { "@type": "City", name: "Shimla" },
    },
    {
      "@type": "TouristDestination",
      name: "Shimla Romantic Destinations",
      description: "The most romantic proposal spots and destinations in Shimla including The Ridge, Mall Road, Kufri, Naldehra, Wildflower Hall, and Glen Forest.",
      touristType: "Couples",
      includesAttraction: [
        { "@type": "TouristAttraction", name: "The Ridge", description: "Iconic open square with colonial architecture and Himalayan views" },
        { "@type": "TouristAttraction", name: "Mall Road", description: "Pedestrian-only colonial-era street with shops, cafes, and mountain views" },
        { "@type": "TouristAttraction", name: "Kufri", description: "Snow-covered hilltop with panoramic Himalayan views" },
        { "@type": "TouristAttraction", name: "Wildflower Hall", description: "Luxury Oberoi resort with infinity pool and Himalayan panorama" },
      ],
    },
  ],
};

// ── Helper: get locations by category ─────────────────────────────────────

function getLocationsByCategory(categoryIds: string[]): ProposalLocation[] {
  const categoryMap: Record<string, string[]> = {
    "heritage-colonial": ["Heritage & Colonial"],
    "nature-views": ["Nature & Views"],
    "snow-mountains": ["Snow & Mountains"],
    "waterfalls-forests": ["Waterfalls & Forests"],
    "luxury-resort": ["Luxury Resort"],
    "unique-experience": ["Unique Experiences"],
    "shimla-town": ["Shimla Town"],
    "hidden-gem": ["Hidden Gem"],
  };
  const matching: string[] = [];
  categoryIds.forEach((id) => {
    const cats = categoryMap[id];
    if (cats) matching.push(...cats);
  });
  return proposalLocations.filter((loc) => matching.includes(loc.category));
}

// ── Component ──────────────────────────────────────────────────────────────

export default function ShimlaProposalIdeasPage() {
  return (
    <>
      <Script id="shimla-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="min-h-screen bg-white" aria-label="Shimla Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage
            src={HERO_IMAGE}
            alt="Shimla Ridge with colonial architecture and snow-covered Himalayan peaks — romantic proposal destination in Himachal Pradesh"
            fill
            className="object-cover"
            priority
            variant="hero"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          />
          <span className="sr-only" role="img" aria-label="Shimla Ridge with Christ Church and snow-capped Himalayan mountains — dream proposal backdrop in Himachal Pradesh"></span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-1">
              <p className="text-[10px] text-white/40 text-right">The Ridge, Shimla — colonial architecture meets Himalayan grandeur</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span>Shimla</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  {READING_TIME} min read
                </span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                Best Shimla Proposal Ideas (2026)
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From the iconic Ridge with colonial architecture and snow-covered Mall Road to heritage luxury hotels, scenic viewpoints, and hidden forest glades — your dream Shimla proposal starts here.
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
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-500/20 px-2.5 py-0.5 text-[11px] font-medium text-green-300">
                    Last Reviewed: July 24, 2026
                  </span>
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
                  What Are the Best Shimla Proposal Ideas?
                </h2>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Shimla proposal ideas</strong> combine the Queen of Hills' colonial heritage with its stunning Himalayan setting. For a <strong>snow proposal</strong>, The Ridge with the neo-Gothic Christ Church and snow-capped peaks as your backdrop is unmatched. Kufri at 2,500 metres offers a snowy hilltop experience with panoramic views. For <strong>luxury proposals</strong>, Wildflower Hall by Oberoi offers an infinity pool overlooking the Himalayas — the ultimate in romantic grandeur. <strong>Heritage proposals</strong> at The Oberoi Cecil's manicured gardens or the Viceregal Lodge grounds offer colonial-era elegance. Hidden gems like Carignano Heritage Cottage and Sipurla Village meadows offer complete seclusion. The best time is December to February for snow or October to November for clear skies and autumn colours.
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
                    <span className="text-[12px] text-green-600 font-medium">Budget ₹0–₹2,00,000</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Snow Proposals", "Heritage Guide", "Mountain Tips", "Free Checklist", "Budget Planner", "Local Secrets"].map((tag) => (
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
                  Shimla Proposal at a Glance
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Shimla proposal quick facts">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Heritage</td><td className="py-3 pr-4 font-medium text-[#171717]">The Ridge</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Luxury</td><td className="py-3 pr-4 font-medium text-[#171717]">Wildflower Hall by Oberoi</td><td className="py-3 pr-4 text-[#4a4a4a]">₹75,000-2,00,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Snow</td><td className="py-3 pr-4 font-medium text-[#171717]">Kufri</td><td className="py-3 pr-4 text-[#4a4a4a]">Free – ₹1,500</td><td className="py-3 pr-4 text-[#4a4a4a]">10 AM – 2 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Unique</td><td className="py-3 pr-4 font-medium text-[#171717]">Kalka-Shimla Toy Train</td><td className="py-3 pr-4 text-[#4a4a4a]">₹1,000-3,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Train timings</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Viewpoint</td><td className="py-3 pr-4 font-medium text-[#171717]">Hatu Peak, Narkanda</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunrise</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Hidden</td><td className="py-3 pr-4 font-medium text-[#171717]">Carignano Heritage Cottage</td><td className="py-3 pr-4 text-[#4a4a4a]">₹500-1,000</td><td className="py-3 pr-4 text-[#4a4a4a]">4-6 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Nature</td><td className="py-3 pr-4 font-medium text-[#171717]">Glen Forest</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">8-11 AM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Season</td><td className="py-3 pr-4 font-medium text-[#171717]">Dec-Feb (Snow)</td><td className="py-3 pr-4 text-[#4a4a4a]">-4°C to 12°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak rates</td></tr>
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
                  Top 5 Shimla Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's handpicked selections for the most romantic, memorable, and magical proposal spots in Shimla — each chosen for its unique combination of beauty, atmosphere, and proposal potential.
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
                        <span className="rounded-full bg-[#B76E79]/10 px-3 py-1 text-[11px] font-medium text-[#B76E79]">{pick.altitude}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== EDITOR'S AWARDS ===== */}
              <section id="editors-awards" className="mt-16 scroll-mt-24" aria-labelledby="awards-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Editor's Awards
                </p>
                <h2 id="awards-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Shimla Proposal Awards 2026
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's top picks across key categories to help you make the best choice for your proposal style.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <p className="text-[24px] mb-2">🏆</p>
                    <h3 className="text-[15px] font-bold text-amber-800">Best Overall</h3>
                    <p className="mt-1 text-[13px] font-medium text-amber-700">The Ridge</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Iconic colonial square with Christ Church and Himalayan panorama — the most recognisable proposal backdrop in Shimla.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <p className="text-[24px] mb-2">❄️</p>
                    <h3 className="text-[15px] font-bold text-blue-800">Best Snow Proposal</h3>
                    <p className="mt-1 text-[13px] font-medium text-blue-700">Kufri</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Snow-covered hilltop with horse rides and panoramic Himalayan views — playful and romantic.</p>
                  </div>
                  <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">
                    <p className="text-[24px] mb-2">💎</p>
                    <h3 className="text-[15px] font-bold text-purple-800">Best Luxury</h3>
                    <p className="mt-1 text-[13px] font-medium text-purple-700">Wildflower Hall by Oberoi</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-purple-600">Infinity pool with Himalayan panorama, private butler service, and world-class Oberoi hospitality.</p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
                    <p className="text-[24px] mb-2">🚂</p>
                    <h3 className="text-[15px] font-bold text-rose-800">Most Unique</h3>
                    <p className="mt-1 text-[13px] font-medium text-rose-700">Kalka-Shimla Toy Train</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-rose-600">UNESCO World Heritage train journey through 102 tunnels — propose on one of the world's most romantic train rides.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <p className="text-[24px] mb-2">🌅</p>
                    <h3 className="text-[15px] font-bold text-orange-800">Best Sunrise</h3>
                    <p className="mt-1 text-[13px] font-medium text-orange-700">Hatu Peak, Narkanda</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">360-degree Himalayan sunrise with the Sutlej River valley below — the most spectacular morning view.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <p className="text-[24px] mb-2">🌿</p>
                    <h3 className="text-[15px] font-bold text-green-800">Best Hidden Gem</h3>
                    <p className="mt-1 text-[13px] font-medium text-green-700">Carignano Heritage Cottage</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">A 140-year-old Scottish cottage in the forest — private, exclusive, and utterly romantic.</p>
                  </div>
                </div>
              </section>

              {/* ===== LUXURY VS BUDGET TABLE ===== */}
              <section id="luxury-vs-budget" className="mt-16 scroll-mt-24" aria-labelledby="luxury-budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Comparison
                </p>
                <h2 id="luxury-budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Luxury vs Budget Proposal in Shimla
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Shimla caters to every budget. Here's how luxury and budget options compare across key factors.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Luxury vs budget proposal comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Factor</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Luxury</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Cost</td><td className="py-3 pr-4 text-[#4a4a4a]">₹35,000 – ₹2,00,000</td><td className="py-3 pr-4 text-[#4a4a4a]">₹0 – ₹5,000</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Location</td><td className="py-3 pr-4 text-[#4a4a4a]">Wildflower Hall, Oberoi Cecil, Clarke's</td><td className="py-3 pr-4 text-[#4a4a4a]">The Ridge, Glen Forest, Annandale, cafe</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Accommodation</td><td className="py-3 pr-4 text-[#4a4a4a]">5-star heritage luxury resort with spa</td><td className="py-3 pr-4 text-[#4a4a4a]">Budget hotel or homestay</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Photography</td><td className="py-3 pr-4 text-[#4a4a4a]">Professional photographer ₹10,000-20,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Local photographer ₹2,000-6,000 or selfie</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Dinner</td><td className="py-3 pr-4 text-[#4a4a4a]">Private chef, multi-course, wine pairing</td><td className="py-3 pr-4 text-[#4a4a4a]">Cafe dinner ₹1,000-2,500</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Decorations</td><td className="py-3 pr-4 text-[#4a4a4a]">Flower petals, candles, special lighting</td><td className="py-3 pr-4 text-[#4a4a4a]">Simple flowers, natural setting</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Privacy</td><td className="py-3 pr-4 text-[#4a4a4a]">Complete — private resort setting</td><td className="py-3 pr-4 text-[#4a4a4a]">Moderate to high (choose wisely)</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Planning Support</td><td className="py-3 pr-4 text-[#4a4a4a]">Dedicated proposal planner included</td><td className="py-3 pr-4 text-[#4a4a4a]">Self-planned or cafe assistance</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Best For</td><td className="py-3 pr-4 text-[#4a4a4a]">Milestone proposals, luxury seekers</td><td className="py-3 pr-4 text-[#4a4a4a]">Budget-conscious, nature-loving couples</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== COMPARISON TABLE ===== */}
              <section id="comparison-table" className="mt-16 scroll-mt-24" aria-labelledby="comparison-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Compare Locations
                </p>
                <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Shimla Proposal Locations Compared
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Compare the top Shimla proposal spots across key factors to find your perfect match.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]" role="table" aria-label="Shimla proposal location comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Location</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Privacy</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Scenery</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Snow</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Crowd</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">The Ridge</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Heritage proposals, grand gestures</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Kufri</td><td className="py-3 pr-3 text-[#4a4a4a]">Free – ₹1,500</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium-High</td><td className="py-3 pr-3 text-[#4a4a4a]">Snow proposals, adventure couples</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Naldehra Golf Course</td><td className="py-3 pr-3 text-[#4a4a4a]">Free – ₹5,000</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Very Low</td><td className="py-3 pr-3 text-[#4a4a4a]">Golf lovers, private moments</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Wildflower Hall</td><td className="py-3 pr-3 text-[#4a4a4a]">₹75,000+</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Luxury, milestone proposals</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Toy Train</td><td className="py-3 pr-3 text-[#4a4a4a]">₹1,000-3,000</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">Unique, UNESCO heritage experience</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Glen Forest</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Very Low</td><td className="py-3 pr-3 text-[#4a4a4a]">Nature lovers, forest setting</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Hatu Peak</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Almost empty</td><td className="py-3 pr-3 text-[#4a4a4a]">Sunrise panorama, solitude</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Viceregal Lodge</td><td className="py-3 pr-3 text-[#4a4a4a]">₹100-200</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Low-Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">History lovers, heritage charm</td></tr>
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
                  Best Time to Propose in Shimla
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <Snowflake size={20} className="text-blue-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-blue-800">Winter (Dec-Mar)</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-blue-700">Heavy snowfall, snow-covered Ridge</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Temperature: -4°C to 12°C. Best for snow proposals at The Ridge, Kufri, and Naldehra. Peak tourist season — book 4-6 weeks ahead. Christmas lights on Mall Road add extra magic.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <Mountain size={20} className="text-green-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-green-800">Spring (Apr-Jun)</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Pleasant weather, blooming flowers</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">Temperature: 15°C to 30°C. Best for Glen Forest proposals, Jakhoo Hill treks, and outdoor viewpoint visits. Clear skies, fewer crowds. Great value hotel rates.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <Coffee size={20} className="text-amber-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-amber-800">Autumn (Sep-Nov)</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-amber-700">Crisp air, golden foliage, clear skies</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Temperature: 10°C to 25°C. Best for Mall Road proposals, cafe dinners, and photography. Spectacular Himalayan visibility. Apple harvest season in nearby orchards.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <Cloud size={20} className="text-orange-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-orange-800">Monsoon (Jul-Aug)</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-orange-700">Lush green, misty mountains</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">Temperature: 15°C to 25°C. Lush landscapes, fewer tourists, great hotel deals. Chadwick Falls at its most powerful. Occasional rain — have backup indoor plan.</p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Pro Tip:</strong> For snow proposals, plan between mid-December and February for reliable snowfall. The best snow at The Ridge and Kufri is in January. For clear mountain views without snow, October and November offer the clearest skies with <strong>Himalayan peaks</strong> visible in all their glory. Weekday visits to all locations — especially The Ridge, Mall Road, and Kufri — are significantly less crowded than weekends and public holidays.
                  </p>
                </div>
              </section>

              {/* ===== WEATHER GUIDE ===== */}
              <section id="weather-guide" className="mt-16 scroll-mt-24" aria-labelledby="weather-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Weather Guide
                </p>
                <h2 id="weather-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Shimla Weather & Altitude Guide
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Shimla weather and altitude guide">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Month</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Avg Temp</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Snowfall</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Crowd</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Hotel Rates</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">January</td><td className="py-3 pr-4 text-[#4a4a4a]">-4°C to 8°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Heavy</td><td className="py-3 pr-4 text-[#4a4a4a]">High</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak</td><td className="py-3 pr-4 text-[#4a4a4a]">Snow proposals, New Year celebration</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">February</td><td className="py-3 pr-4 text-[#4a4a4a]">-2°C to 10°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Heavy</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">High</td><td className="py-3 pr-4 text-[#4a4a4a]">Best snow quality, quieter than Jan</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">March</td><td className="py-3 pr-4 text-[#4a4a4a]">2°C to 14°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Late snow, Holi celebrations</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">April-June</td><td className="py-3 pr-4 text-[#4a4a4a]">10°C to 30°C</td><td className="py-3 pr-4 text-[#4a4a4a]">None</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Low-Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Trekking, forest walks, flower bloom</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">July-Aug</td><td className="py-3 pr-4 text-[#4a4a4a]">15°C to 25°C</td><td className="py-3 pr-4 text-[#4a4a4a]">None</td><td className="py-3 pr-4 text-[#4a4a4a]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">Monsoon romance, budget travel</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">September</td><td className="py-3 pr-4 text-[#4a4a4a]">12°C to 22°C</td><td className="py-3 pr-4 text-[#4a4a4a]">None</td><td className="py-3 pr-4 text-[#4a4a4a]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">Best value, fewer tourists</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">October-November</td><td className="py-3 pr-4 text-[#4a4a4a]">5°C to 20°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Light</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Clear skies, autumn colours, apple harvest</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">December</td><td className="py-3 pr-4 text-[#4a4a4a]">-3°C to 8°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Heavy</td><td className="py-3 pr-4 text-[#4a4a4a]">Very High</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak</td><td className="py-3 pr-4 text-[#4a4a4a]">Christmas, New Year, winter magic</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
                  <p className="text-[13px] leading-[1.8] text-amber-800">
                    <strong>Altitude Note:</strong> Shimla town is at 2,205 metres. Most visitors adjust without issues. Hatu Peak at 2,640 metres is higher but the short trek is manageable. Stay hydrated and avoid heavy alcohol on your first day. Portable oxygen is available at medical stores in Shimla if needed.
                  </p>
                </div>
              </section>

              {/* ===== SUNRISE VS SUNSET ===== */}
              <section id="sunrise-vs-sunset" className="mt-16 scroll-mt-24" aria-labelledby="sun-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Timing
                </p>
                <h2 id="sun-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Sunrise vs Sunset Proposals in Shimla
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Sunrise vs sunset proposal comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Factor</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Sunrise (6-8 AM)</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Sunset (4:30-6 PM)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Light Quality</td><td className="py-3 pr-4 text-[#4a4a4a]">Soft golden alpenglow on peaks</td><td className="py-3 pr-4 text-[#4a4a4a]">Warm golden hour, dramatic shadows</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Crowds</td><td className="py-3 pr-4 text-[#4a4a4a]">Minimal — almost empty everywhere</td><td className="py-3 pr-4 text-[#4a4a4a]">Moderate to high at popular spots</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Temperature</td><td className="py-3 pr-4 text-[#4a4a4a]">Coldest part of the day</td><td className="py-3 pr-4 text-[#4a4a4a]">Cooling down, pleasant</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Best Locations</td><td className="py-3 pr-4 text-[#4a4a4a]">Hatu Peak, Jakhoo Hill, Prospect Hill</td><td className="py-3 pr-4 text-[#4a4a4a]">The Ridge, Scandal Point, Wildflower Hall</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Photography</td><td className="py-3 pr-4 text-[#4a4a4a]">Alpenglow — peaks turn pink/orange</td><td className="py-3 pr-4 text-[#4a4a4a]">Golden light on faces, warm tones</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Atmosphere</td><td className="py-3 pr-4 text-[#4a4a4a]">Peaceful, fresh, meditative</td><td className="py-3 pr-4 text-[#4a4a4a]">Romantic, celebratory, vibrant</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Recommendation</td><td className="py-3 pr-4 text-[#4a4a4a]">Best for nature lovers and private proposals</td><td className="py-3 pr-4 text-[#4a4a4a]">Best for Ridge and luxury hotel proposals</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== BUDGET GUIDE ===== */}
              <section id="budget-guide" className="mt-16 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget Guide
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Shimla Proposal Budget Guide
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Shimla offers proposal options from completely free to ultra-luxury. Here's what to expect at each budget level.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Shimla proposal budget guide">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget Level</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Cost Range</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">What's Included</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">₹0</td><td className="py-3 pr-4 text-[#4a4a4a]">Public spots — The Ridge, Annandale, Glen Forest</td><td className="py-3 pr-4 text-[#4a4a4a]">The Ridge, Annandale, Prospect Hill</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Budget</td><td className="py-3 pr-4 text-[#4a4a4a]">Under ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Cafe meal, flowers, local photographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Cafe Sol, Indian Coffee House, Glen Forest picnic</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">₹2,000-5,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Fine dining dinner, cake, decorations</td><td className="py-3 pr-4 text-[#4a4a4a]">The Brew Estate, Cafe Simla Times, Mall Road dinner</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">₹5,000-15,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Heritage hotel dinner, photographer, setup</td><td className="py-3 pr-4 text-[#4a4a4a]">Clarke's Hotel, Radisson Jass, The Chalets</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">High</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Luxury hotel dinner, setup, videographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Oberoi Cecil, Clarke's premium package</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Ultra Luxury</td><td className="py-3 pr-4 text-[#4a4a4a]">₹75,000+</td><td className="py-3 pr-4 text-[#4a4a4a]">Full proposal package, private events, spa</td><td className="py-3 pr-4 text-[#4a4a4a]">Wildflower Hall by Oberoi</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="text-[15px] font-bold text-green-800 mb-3">Money-Saving Tips</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Visit in September or April-May for 30-50% lower hotel rates
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        The Ridge and Annandale are free — spend on flowers and photos
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Indian Coffee House on Mall Road offers heritage charm for under ₹500
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
                    <h3 className="text-[15px] font-bold text-amber-800 mb-3">What Costs What</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Volvo bus from Delhi to Shimla: ₹600-1,500 per person
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Mid-range hotel: ₹2,500-5,000 per night
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Proposal photographer: ₹4,000-15,000
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Taxi to Kufri: ₹1,000-1,500 round trip
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== PROPOSAL PACKAGES ===== */}
              <section id="proposal-packages" className="mt-16 scroll-mt-24" aria-labelledby="packages-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Packages
                </p>
                <h2 id="packages-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Shimla Proposal Packages
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Several luxury hotels in Shimla offer dedicated proposal packages. Here's a comparison to help you choose.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Shimla proposal packages comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Hotel</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Package Name</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Price Range</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Key Features</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Wildflower Hall</td><td className="py-3 pr-4 text-[#4a4a4a]">Himalayan Romance</td><td className="py-3 pr-4 text-[#4a4a4a]">₹75,000-2,00,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Terrace dinner, flower setup, photographer, spa, butler service</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Oberoi Cecil</td><td className="py-3 pr-4 text-[#4a4a4a]">Heritage Romance</td><td className="py-3 pr-4 text-[#4a4a4a]">₹35,000-80,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Garden dinner, flowers, photographer, butler service</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Clarke's Hotel</td><td className="py-3 pr-4 text-[#4a4a4a]">Ridge Romance</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-40,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Garden dinner, cake, decorations, photographer</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Radisson Jass</td><td className="py-3 pr-4 text-[#4a4a4a]">Valley Romance</td><td className="py-3 pr-4 text-[#4a4a4a]">₹12,000-30,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Lawn dinner, flowers, candles, music setup</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY GUIDE ===== */}
              <section id="photography-guide" className="mt-16 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Shimla Proposal Photography Guide
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Times for Photos</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Golden hour in Shimla — the first hour after sunrise and the last hour before sunset — provides the most flattering natural light for proposal photos. At The Ridge, the sunset light hitting the Christ Church facade and the Himalayan range creates a warm, golden glow. For snow proposals at Kufri, late morning (10-11 AM) offers the best balance of light and temperature. For forest proposals at Glen Forest, morning light (8-10 AM) filtering through the deodar canopy creates magical dappled light. Always face the light source for the best skin tones.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Hiring a Photographer in Shimla</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Hire a Shimla-based photographer who knows the heritage locations and lighting conditions. Many Chandigarh and Delhi photographers also travel to Shimla for shoots. A hidden photographer with a telephoto lens (70-200mm) can capture the candid surprise moment from a distance. Budget ₹4,000-15,000 for a professional proposal shoot. In snow, ensure the photographer has weather-sealed gear — cold drains batteries fast. Ask for sample heritage proposal galleries before booking.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Photo Locations</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      The Ridge offers the most iconic proposal backdrop — the Christ Church with the Himalayan range creates a stunning contrast. Scandal Point at sunset provides dramatic golden hour light over the valley. Wildflower Hall's infinity pool merging with the mountains creates a luxury lifestyle image. For candid forest shots, Glen Forest with sunlight filtering through deodar trees is magical. The Viceregal Lodge gardens offer grand heritage architecture with mountain views. Naldehra Golf Course provides a unique green-and-mountain panorama.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Snow Photography Tips</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Snow reflects light — adjust camera exposure by +1 to +1.7 stops to avoid grey-looking snow. Use a polarizing filter to reduce glare and enhance the blue sky. Keep spare batteries in an inner pocket — cold drains them fast. For snowfall proposals, use a fast shutter speed (1/250+) to freeze snowflakes. Wear contrasting colours against snow — deep red, navy, or forest green pop beautifully. A telephoto lens (85mm or 135mm) creates beautiful compression with the mountains as backdrop.
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Photography Tip:</strong> For The Ridge proposals, the best light is during the last hour before sunset (4:30-5:30 PM in winter, 6-7 PM in summer). Position yourselves with the Christ Church behind you and the mountains in the background for the classic Shimla proposal shot. For snow proposals at Kufri, avoid shooting in direct afternoon sunlight (12-3 PM) when the overhead light creates harsh shadows. Always ask your photographer to scout the location at the same time of day beforehand to plan the best angles.
                  </p>
                </div>
              </section>

              {/* ===== 25 PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete List
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Shimla Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Explore our curated selection of 25 Shimla proposal locations, organised by category. Each includes planning tips, budget information, and photography advice.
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
                  const locations = getLocationsByCategory([cat.id]);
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
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.altitude}</span>
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.privacy}</span>
                            </div>
                            <p className="mt-4 text-[13px] leading-[1.8] text-[#4a4a4a]">{loc.whyItWorks}</p>
                            <div className="mt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-2">Planning Tips</p>
                              <ul className="space-y-1.5">
                                {loc.planningDetails.map((tip, tipIdx) => (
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
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Nearby Hotel</p>
                              <p className="text-[12px] leading-[1.6] text-[#4a4a4a]">{loc.nearbyHotel}</p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </section>

              {/* ===== WEEKEND ITINERARY ===== */}
              <section id="weekend-itinerary" className="mt-24 scroll-mt-24" aria-labelledby="itinerary-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Itinerary
                </p>
                <h2 id="itinerary-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Shimla Proposal Weekend Itinerary
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A perfectly planned 3-day Shimla proposal weekend combining heritage, snow, and celebration.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 1</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-3">Arrival & Mall Road</h3>
                    <ul className="space-y-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Check into your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Evening walk on Mall Road</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Sunset at Scandal Point</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Dinner at The Brew Estate</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 2</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-3">The Proposal Day</h3>
                    <ul className="space-y-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Sunrise at The Ridge or Jakhoo Hill</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Breakfast at Indian Coffee House</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" /><strong>THE PROPOSAL</strong> — planned spot</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Celebration dinner at Oberoi Cecil</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 3</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-3">Celebration & Departure</h3>
                    <ul className="space-y-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Late breakfast at your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Visit Viceregal Lodge or Glen Forest</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Shopping at Lakkar Bazaar for souvenirs</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Depart with memories to last a lifetime</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== PROPOSAL CHECKLIST ===== */}
              <section id="proposal-checklist" className="mt-24 scroll-mt-24" aria-labelledby="checklist-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Checklist
                </p>
                <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Shimla Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A practical checklist to ensure nothing is missed in your Shimla proposal planning.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { item: "Choose proposal location and book 3-4 weeks ahead", done: true },
                    { item: "Book transport to Shimla (bus, flight to Chandigarh, or self-drive)", done: true },
                    { item: "Reserve hotel for the proposal weekend", done: true },
                    { item: "Hire proposal photographer and confirm timing", done: true },
                    { item: "Arrange the ring — keep it in hotel safe till the moment", done: false },
                    { item: "Book post-proposal celebration dinner", done: false },
                    { item: "Plan backup option in case of snow or weather", done: false },
                    { item: "Coordinate surprise elements with hotel or cafe", done: false },
                    { item: "Book toy train tickets if proposing on the UNESCO route", done: false },
                    { item: "Pack winter clothes — heavy woollens, gloves, thermals", done: false },
                    { item: "Check Kufri road conditions for snow proposals", done: false },
                    { item: "Write down your proposal words if you're nervous", done: false },
                  ].map((check, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-lg border border-[#171717]/10 p-4">
                      <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        check.done ? "border-green-500 bg-green-50" : "border-[#B76E79]/30"
                      }`}>
                        {check.done && <CheckCircle size={14} className="text-green-500" />}
                      </div>
                      <p className={`text-[13px] leading-[1.6] ${check.done ? "text-[#4a4a4a] line-through opacity-50" : "text-[#171717]"}`}>
                        {check.item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== COMMON MISTAKES ===== */}
              <section id="common-mistakes" className="mt-24 scroll-mt-24" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Mistakes to Avoid
                </p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Common Shimla Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at The Ridge on a weekend afternoon", fix: "The Ridge gets extremely crowded on weekends and holidays. Go on a weekday morning (6-8 AM) or evening (5-6 PM) for a near-private experience with better photo opportunities." },
                    { mistake: "Not booking the toy train first-class tickets in advance", fix: "The Kalka-Shimla Toy Train has very limited first-class seats. Book at least 2-3 weeks in advance, especially during peak season. The first-class compartment offers privacy and large windows for the scenic journey." },
                    { mistake: "Forgetting that Shimla gets crowded during holidays", fix: "Shimla is packed during Christmas, New Year, Diwali, and summer vacations (May-June). Book hotels 6-8 weeks ahead and avoid proposing at The Ridge during these periods. Choose quieter alternatives like Glen Forest or Summer Hill." },
                    { mistake: "Underestimating cold weather for proposal outfits", fix: "Winter temperatures drop to -4°C. Wear thermal layers under your proposal outfit. Keep the ring in an inner pocket — cold metal can be a shock when slipped on a finger. Choose dark colours that contrast beautifully with snow." },
                    { mistake: "Not having a backup plan for snow proposals", fix: "Snowfall can limit access to Kufri and Naldehra. Always have an indoor backup — a cosy cafe proposal at Cafe Sol or a heritage hotel setup at Clarke's — in case of heavy snow or road closures." },
                    { mistake: "Skipping the Viceregal Lodge gardens", fix: "Many visitors miss the Viceregal Lodge gardens, which offer one of the most beautiful heritage proposal settings in Shimla. The manicured lawns with Himalayan backdrop and the grand Jacobethan architecture create an unforgettable setting." },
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

              {/* ===== NEARBY ROMANTIC EXPERIENCES ===== */}
              <section id="nearby-experiences" className="mt-24 scroll-mt-24" aria-labelledby="nearby-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Nearby Experiences
                </p>
                <h2 id="nearby-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Romantic Experiences Near Shimla
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Extend your proposal celebration with these romantic experiences in and around Shimla.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Kalka-Shimla Toy Train Ride</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      The UNESCO World Heritage toy train journey through 102 tunnels and 864 bridges is one of the most romantic train rides in the world. Book a first-class compartment for a private experience with panoramic mountain views.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Naldehra Golf & Stay</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Spend a night at The Chalets in Naldehra, the oldest golf course in India. Enjoy a round of golf, a romantic dinner at the clubhouse, and a starlit evening in the valley surrounded by pine forests.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Tattapani Hot Springs</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      A 45-kilometre drive from Shimla leads to the natural hot springs of Tattapani on the banks of the Sutlej River. Private bathing chambers offer a relaxing, intimate experience with the sound of the river as your soundtrack.
                    </p>
                  </div>
                </div>
              </section>

              {/* ===== FAQ ===== */}
              <section id="faq" className="mt-24 scroll-mt-24" aria-labelledby="faq-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Frequently Asked Questions
                </p>
                <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Everything About Shimla Proposal Ideas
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
                    Planning a proposal involves more than choosing a location. Find the perfect words, gifts, and ideas to complement your Shimla proposal.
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

              {/* ===== EXPLORE MORE DESTINATIONS ===== */}
              <section className="mt-16 scroll-mt-24" aria-labelledby="destinations-heading">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                    More Destinations
                  </p>
                  <h2 id="destinations-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                    Explore More Proposal Destinations
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                    Planning a proposal in another Indian city? Explore our destination-specific guides.
                  </p>
                </div>
                <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { label: "Manali", href: "/proposal-ideas/manali-proposal-ideas" },
                    { label: "Goa", href: "/proposal-ideas/goa-proposal-ideas" },
                    { label: "Udaipur", href: "/proposal-ideas/udaipur-proposal-ideas" },
                    { label: "Kochi", href: "/proposal-ideas/kochi-proposal-ideas" },
                    { label: "Chennai", href: "/proposal-ideas/chennai-proposal-ideas" },
                    { label: "Kolkata", href: "/proposal-ideas/kolkata-proposal-ideas" },
                    { label: "Mumbai", href: "/proposal-ideas/mumbai-proposal-ideas" },
                    { label: "Hyderabad", href: "/proposal-ideas/hyderabad-proposal-ideas" },
                    { label: "Visakhapatnam", href: "/proposal-ideas/visakhapatnam-proposal-ideas" },
                    { label: "Bangalore", href: "/proposal-ideas/bangalore-proposal-ideas" },
                    { label: "Pune", href: "/proposal-ideas/pune-proposal-ideas" },
                    { label: "Delhi", href: "/proposal-ideas/delhi-proposal-ideas" },
                    { label: "India Proposal Ideas", href: "/proposal-ideas/india" },
                  ].map((dest) => (
                    <Link
                      key={dest.label}
                      href={dest.href}
                      className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-5 py-4 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                    >
                      <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                        {dest.label}
                      </span>
                      <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" />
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
                      Our editorial team researches each Shimla proposal location using official Himachal Pradesh Tourism Board information, verified hotel resources, and local community knowledge.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Locally Informed</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Location details are compiled from official sources, Himachal Tourism Development Corporation, and verified traveller experiences. We update our information as venues and prices change.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Shield size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Genuinely Helpful</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Every tip, budget estimate, and planning suggestion is designed to help you plan a successful, stress-free proposal. We focus on practical, actionable advice you can use immediately.
                    </p>
                  </div>
                </div>
                <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Our editorial process:</strong> Every guide on LoveVerse is researched, written and fact-checked by our editorial team. We use official tourism information, local resources, and community knowledge to ensure accuracy. Budget figures are estimates and may vary. All location information was verified as of July 2026. <strong>Who this guide is for:</strong> Couples planning a proposal in Shimla who want detailed, location-specific advice on where to propose, how much it costs, and how to plan the perfect moment.
                  </p>
                </div>
                <div className="mt-4 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Sources reviewed:</strong> Himachal Pradesh Tourism Board (official website), hotel booking platforms (Booking.com, Expedia), verified guest reviews, Shimla wedding photographer portfolios, and local hospitality industry contacts. Prices and availability verified as of July 2026.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                  <Shield size={12} aria-hidden="true" />
                  <span>Updated by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 24, 2026</span>
                  <span className="mx-2">|</span>
                  <span>Sources: Himachal Tourism Board, hotel booking platforms, local hospitality resources</span>
                </div>
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <p className="text-[12px] leading-[1.7] text-amber-800">
                    <strong>Disclaimer:</strong> Proposal ideas and suggestions on LoveVerse are for informational and inspirational purposes only. Every relationship is unique, and we recommend adapting any idea to suit your partner's personality and preferences. Budget figures are estimates and may vary. Always verify current prices and availability directly with venues and service providers. Road conditions and snow levels vary seasonally — check local updates before travelling.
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
              Ready to Pop the Question in
              <span className="block italic text-[#B76E79]">Shimla?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From the iconic Ridge with colonial architecture and snow-covered Mall Road to heritage luxury hotels at Wildflower Hall, scenic viewpoints at Hatu Peak, and hidden forest glades at Carignano — choose your perfect Shimla spot and create a proposal they'll treasure forever.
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
