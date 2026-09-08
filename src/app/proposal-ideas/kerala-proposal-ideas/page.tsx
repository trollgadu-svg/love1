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
  Sun,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "kerala-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022189/resized_resized_tom-6XN5VS2U0Os-unsplash_aimiqa.webp";
const PUBLISHED_DATE = "2026-07-25";
const MODIFIED_DATE = "2026-07-25";
const REVIEWED_DATE = "2026-07-25";
const READING_TIME = 18;

// ── Viewport ────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ec4899",
};

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "35 Best Kerala Proposal Ideas (2026): Houseboats, Beaches & Romantic Places",
  description:
    "Discover the best Kerala proposal ideas with romantic beaches, houseboats, hill stations, waterfalls, luxury resorts, planning tips, budgets, photographers, FAQs, and unforgettable places to propose.",
  keywords: [
    "Kerala proposal ideas",
    "best places to propose in Kerala",
    "romantic proposal ideas Kerala",
    "marriage proposal Kerala",
    "proposal places Kerala",
    "beach proposal Kerala",
    "houseboat proposal Kerala",
    "Munnar proposal",
    "Alleppey proposal",
    "Kochi proposal ideas",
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
    title: "35 Best Kerala Proposal Ideas (2026): Houseboats, Beaches & Romantic Places",
    description:
      "Discover the best Kerala proposal ideas with romantic beaches, houseboats, hill stations, waterfalls, luxury resorts, planning tips, budgets, photographers, FAQs, and unforgettable places to propose.",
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
        alt: "Kerala proposal ideas — romantic houseboat on backwaters at sunset in Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "35 Best Kerala Proposal Ideas (2026): Houseboats, Beaches & Romantic Places",
    description:
      "Discover the best Kerala proposal ideas with romantic beaches, houseboats, hill stations, waterfalls, luxury resorts, planning tips, budgets, and FAQs.",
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
  bestSeason: string;
  bestTime: string;
  privacy: string;
  crowd: string;
  photography: string;
  budget: string;
  budgetLabel: string;
  luxuryScore: number;
  proposalDifficulty: string;
  whyChoose: string;
  planningTips: string[];
  nearbyCelebration: string;
  editorsPick?: boolean;
}

// ── FAQ Data ────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "What is the most romantic place to propose in Kerala?",
    answer:
      "Munnar's tea plantations and Alleppey's houseboats are widely considered the most romantic proposal settings in Kerala. For a hill station proposal, Munnar offers misty mountains and endless tea gardens. For a backwater proposal, a private houseboat cruise on Alleppey's canals at sunset is unforgettable. Varkala Cliff offers dramatic ocean views, while Kumarakom provides serene lakefront luxury.",
  },
  {
    question: "Which Kerala destination offers the most privacy for a proposal?",
    answer:
      "Poovar Island, accessible only by boat, offers complete seclusion with its pristine beach and backwater confluence. Marari Beach is quieter than Kovalam with fewer tourists. A private houseboat on the Alleppey or Kumarakom backwaters gives you complete privacy. Munroe Island and Kakkathuruthu (the 'Island of Crows') are off-the-beaten-path gems with very few visitors.",
  },
  {
    question: "What is the best time of year to propose in Kerala?",
    answer:
      "September to March is the best time with pleasant temperatures (22-32°C) and clear skies. December and January are peak season with the most comfortable weather. April to May is hot but offers great hotel deals. Monsoon (June-August) transforms Kerala into a lush green paradise — perfect for a cozy resort proposal with dramatic waterfall views.",
  },
  {
    question: "Can I propose on a budget in Kerala?",
    answer:
      "Absolutely. A beach proposal at Kovalam or Varkala costs nothing — just the ring. Budget ₹1,000-3,000 for a simple setup with flowers at a beachfront café. A day houseboat ride on Alleppey backwaters costs ₹2,000-5,000. Budget homestays start at ₹1,000-2,500 per night. Munnar's tea garden walks are free and incredibly romantic.",
  },
  {
    question: "Which Kerala resort offers the best proposal experience?",
    answer:
      "Kumarakom Lake Resort offers the ultimate backwater luxury with private pool villas. The Zuri Kumarakom provides stunning lake views and world-class dining. Spice Village in Thekkady offers a unique eco-luxury experience. For hill station luxury, the Windermere Estate in Munnar or the Wildflower Hall in Wayanad are exceptional. Always contact the resort's concierge in advance to arrange proposal-specific services.",
  },
  {
    question: "What are the best sunset proposal spots in Kerala?",
    answer:
      "Varkala Cliff offers the most dramatic sunset views over the Arabian Sea. Kovalam Lighthouse Beach provides stunning sunset panoramas. Fort Kochi's Chinese fishing nets create a magical silhouette at sunset. A houseboat on the Alleppey backwaters at sunset is pure poetry. Bekal Fort's seaside setting offers a historic sunset backdrop. Poovar Island's beach at sunset is spectacular.",
  },
  {
    question: "Is a houseboat proposal in Alleppey worth it?",
    answer:
      "Absolutely. A houseboat proposal in Alleppey is one of the most unique and romantic experiences in India. The gentle glide through palm-fringed canals, the sunset over the backwaters, and the privacy of your own floating villa create an unforgettable setting. Premium houseboats come with a private chef, bedroom, and open deck. Budget ₹6,000-15,000 for an overnight luxury houseboat.",
  },
  {
    question: "What budget do I need for a Kerala proposal?",
    answer:
      "A basic beach proposal costs under ₹2,000. A mid-range proposal at a resort with a special dinner costs ₹5,000-15,000. A luxury houseboat proposal with overnight stay costs ₹8,000-25,000. A luxury resort proposal with a private dinner costs ₹15,000-50,000. A full destination proposal with 3-4 days at a luxury resort could cost ₹50,000-2,00,000. The ring is additional in all cases.",
  },
  {
    question: "Which is better for a proposal — Munnar or Alleppey?",
    answer:
      "Choose Munnar if your partner loves mountains, tea gardens, misty mornings, and cool weather. Choose Alleppey if they prefer water, sunsets, and the unique experience of a houseboat. For the ultimate experience, combine both — propose in Munnar's tea gardens and celebrate on an Alleppey houseboat. Many couples do a 4-5 day Kerala trip covering both destinations.",
  },
  {
    question: "What are the best hill station proposal spots in Kerala?",
    answer:
      "Munnar is the top choice with its rolling tea plantations, misty valleys, and scenic viewpoints like Echo Point and Mattupetty Dam. Wayanad offers Chembra Peak's heart-shaped lake and lush forests. Ponmudi provides a quieter hill station experience. Kolukkumalai, the highest tea plantation in the world, offers breathtaking sunrise views above the clouds.",
  },
  {
    question: "Can I propose at a waterfall in Kerala?",
    answer:
      "Yes, Kerala has several stunning waterfalls perfect for a proposal. Athirapally Falls, known as the 'Niagara of India,' is the most dramatic with an 80-foot cascade. Thommankuthu Falls offers a multi-step waterfall in a forest setting. Proposing at the base of a waterfall with the thunderous cascade as your backdrop is dramatic and unforgettable. Visit post-monsoon (October-February) for the fullest flow.",
  },
  {
    question: "What is the best beach for a proposal in Kerala?",
    answer:
      "Varkala Beach with its dramatic red cliffs is the most photogenic. Kovalam's Lighthouse Beach offers a crescent-shaped bay with iconic lighthouse views. Marari Beach is quieter and more intimate. Cherai Beach near Kochi offers a peaceful setting with Chinese fishing nets. Poovar Island's beach is the most secluded, accessible only by boat.",
  },
  {
    question: "How do I plan a surprise proposal in Kerala?",
    answer:
      "Start by choosing the location based on your partner's preferences. Book accommodation in advance — peak season fills up quickly. Coordinate with the hotel or houseboat operator for special arrangements. Hire a local photographer to capture the moment. Have a backup plan for weather, especially in hill stations. Pack the ring in your carry-on luggage. Inform at least one staff member at your chosen venue.",
  },
  {
    question: "What should I wear for a Kerala proposal?",
    answer:
      "For beach proposals, light cotton or linen in neutral colours works well. For hill stations like Munnar, carry a light jacket or sweater — mornings and evenings can be cool (15-20°C). For a houseboat proposal, smart casual is perfect. Avoid dark colours that don't photograph well. White, cream, pastels, and light blues photograph beautifully against Kerala's green landscapes.",
  },
  {
    question: "Which Kerala destination is best for a monsoon proposal?",
    answer:
      "Kumarakom and Alleppey are magical in the monsoon — the backwaters are full, the greenery is lush, and the rain creates a cozy atmosphere. Luxury resorts offer great monsoon deals (up to 40% off). Thekkady's Periyar Lake is stunning in the rain with misty hills. Athirapally Falls is at its most powerful during monsoon. Always have a backup indoor plan.",
  },
  {
    question: "How do I reach Kerala for a proposal trip?",
    answer:
      "Kerala has three international airports: Cochin International Airport (COK), Trivandrum International Airport (TRV), and Calicut International Airport (CCJ). Cochin is the most convenient for central Kerala destinations. Trivandrum is best for Kovalam, Varkala, and Poovar. Calicut serves Wayanad and North Kerala. All major Indian cities have direct flights to Kerala.",
  },
  {
    question: "What are the best luxury resorts for a proposal in Kerala?",
    answer:
      "Kumarakom Lake Resort (backwater luxury), The Zuri Kumarakom (lake views), Spice Village Thekkady (eco-luxury), Windermere Estate Munnar (plantation luxury), Vythiri Village Wayanad (treehouse luxury), Taj Bekal (beachfront luxury), and Poovar Island Resort (secluded island luxury) are among the top choices for a proposal.",
  },
  {
    question: "Can I propose at a tea plantation in Munnar?",
    answer:
      "Yes, Munnar's tea plantations are one of the most romantic proposal settings in India. The rolling green hills, neat tea bushes, and misty mountains create a stunning backdrop. Many tea estates like Kolukkumalai, Lockhart, and Kannan Devan offer guided walks. The best time is early morning when the mist lifts to reveal the valleys. Some plantations allow private access with prior arrangement.",
  },
  {
    question: "What photography tips do you recommend for a Kerala proposal?",
    answer:
      "Hire a local photographer who knows the best spots and lighting conditions. Golden hour (just after sunrise and before sunset) provides the most flattering light. For houseboat proposals, capture the sunset reflection on the water. For Munnar proposals, the early morning mist creates a dreamy effect. A hidden photographer with a zoom lens can capture the surprise moment naturally. Budget ₹5,000-15,000 for professional photography.",
  },
  {
    question: "Is it safe to propose at a remote location in Kerala?",
    answer:
      "Kerala is one of India's safest states for tourism. Remote locations like Poovar Island, Munroe Island, and Kolukkumalai are safe but require planning. Always inform your hotel about your itinerary. Carry a charged phone with local SIM. Most tourist destinations have good mobile coverage. For houseboat proposals, ensure the operator is registered with Kerala Tourism.",
  },
  {
    question: "What are the best restaurants for a post-proposal celebration in Kerala?",
    answer:
      "In Fort Kochi, Kashi Art Cafe and Dal Roti offer romantic settings. In Munnar, the Tea Museum Café and Silver Spoon provide great ambiance. In Alleppey, the Palm Grove Lake Resort restaurant offers lake views. In Kovalam, the German Bakery and Curry Leaf are excellent. In Varkala, the Cliff-top restaurants like Cafe del Mar and Abba Restaurant offer stunning sunset views.",
  },
  {
    question: "How many days do I need for a Kerala proposal trip?",
    answer:
      "A minimum of 3-4 days is recommended. A popular itinerary is 2 days in Munnar (proposal at tea gardens) followed by 2 days in Alleppey/Kumarakom (houseboat celebration). Alternatively, 3 days in Kovalam/Varkala (beach proposal) with a day trip to Poovar Island. For a comprehensive trip, 5-7 days allows you to explore multiple destinations without rushing.",
  },
  {
    question: "What is the best way to propose on a houseboat?",
    answer:
      "The best time is sunset when the backwaters are bathed in golden light. Arrange with the houseboat crew to have the deck decorated with flowers. Plan the proposal as the boat glides through a scenic stretch of the backwaters. Have a photographer on a separate boat to capture the moment. After she says yes, celebrate with a candlelit dinner on the deck under the stars.",
  },
  {
    question: "Are there any drone restrictions for proposal photography in Kerala?",
    answer:
      "Yes, drone use in Kerala requires permission from the Directorate General of Civil Aviation (DGCA). Flying drones near airports, wildlife sanctuaries, and military installations is prohibited. Most tourist destinations require prior approval. Many professional photographers in Kerala have the necessary permits. Always check current regulations before planning drone photography.",
  },
  {
    question: "What are some unique proposal ideas in Kerala?",
    answer:
      "1) Propose at sunrise from Kolukkumalai, the world's highest tea plantation. 2) Arrange a private Kathakali performance followed by a proposal. 3) Propose on a bamboo raft at Periyar Lake. 4) Plan a sunset proposal at Bekal Fort with the Arabian Sea backdrop. 5) Propose at the Neelakurinji viewpoint (blooms once every 12 years). 6) Arrange a private dinner at a treehouse in Wayanad. 7) Propose during a shikara ride on the backwaters.",
  },
  {
    question: "What should I pack for a Kerala proposal trip?",
    answer:
      "Light cotton clothes for daytime, a light jacket for hill station evenings, comfortable walking shoes, insect repellent, sunscreen, a hat, swimwear (for beach resorts), an umbrella (especially in monsoon), a camera with extra batteries, and most importantly — the ring! For houseboat trips, pack a light sweater for the evening as it can get cool on the water.",
  },
  {
    question: "Can I combine a Kerala proposal with a honeymoon?",
    answer:
      "Absolutely. Many couples propose in Kerala and continue their honeymoon in the same destination. Popular combinations include proposing in Munnar and honeymooning in Alleppey and Kumarakom, or proposing in Kovalam and exploring the rest of South Kerala. Kerala's diverse landscapes — hills, backwaters, beaches, and wildlife — make it perfect for an extended romantic trip.",
  },
  {
    question: "What is the best way to get around Kerala for a proposal trip?",
    answer:
      "Hiring a private car with a driver is the most convenient and comfortable option for a proposal trip. It costs approximately ₹2,000-3,500 per day plus fuel. For shorter distances, Uber and Ola operate in major cities. Kerala's road network is excellent, and a private driver allows you to stop at scenic spots along the way. For the Kochi-Alleppey-Munnar route, a private car is ideal.",
  },
  {
    question: "Are there any cultural considerations for proposing in Kerala?",
    answer:
      "Kerala is culturally conservative in many areas. Public displays of affection are generally acceptable in tourist areas but should be modest. When visiting temples, dress modestly and follow local customs. If you plan to propose near a temple, maintain respectful distance. Kerala is very welcoming to tourists, and a proposal is seen as a beautiful moment. Most locals will be happy to help make it special.",
  },
  {
    question: "What emergency backup plans should I have for a Kerala proposal?",
    answer:
      "Always have a backup indoor location in case of rain, especially in hill stations. Keep the ring in a secure, waterproof container. Have a backup plan if the houseboat is cancelled due to weather. Carry a portable phone charger. Save emergency contacts including your hotel and a local taxi service. Inform someone at your hotel about your proposal plans so they can help if anything goes wrong.",
  },
];

// ── 35 Kerala Proposal Locations ────────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── HILL STATIONS ──
  {
    title: "Munnar Tea Garden Sunrise Proposal",
    location: "Munnar, Idukki District",
    category: "Hill Station",
    bestSeason: "September to March",
    bestTime: "6:00-7:30 AM (sunrise)",
    privacy: "Moderate — popular with tourists",
    crowd: "Weekdays: Medium | Weekends: High",
    photography: "★★★★★ — misty tea gardens, rolling hills, golden sunrise light",
    budget: "Free to visit; guided walk ₹500-1,000",
    budgetLabel: "Low",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Munnar is Kerala's most iconic hill station, with endless rolling tea plantations, misty valleys, and cool mountain air. The early morning light filtering through the mist creates a dreamlike atmosphere. Proposing amidst the neatly manicured tea bushes with the Western Ghats as your backdrop is pure magic. The Kannan Devan Tea Plantation and Kolukkumalai offer the most photogenic settings.",
    planningTips: [
      "Arrive before sunrise (5:30 AM) for the best misty morning light",
      "The tea garden walk at Lockhart Estate is quieter and more private",
      "Combine with a stay at a plantation resort for a complete experience",
    ],
    nearbyCelebration: "Breakfast at the Tea Museum Café or Silver Spoon restaurant",
    editorsPick: true,
  },
  {
    title: "Kolukkumalai Sunrise Above the Clouds",
    location: "Kolukkumalai, Munnar (38 km from Munnar town)",
    category: "Hill Station",
    bestSeason: "October to March",
    bestTime: "5:30-7:00 AM (sunrise)",
    privacy: "High — remote location",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★★ — sunrise above clouds, world's highest tea plantation, panoramic views",
    budget: "₹1,500-2,500 for jeep safari",
    budgetLabel: "Low-Medium",
    luxuryScore: 4,
    proposalDifficulty: "Moderate (jeep ride required)",
    whyChoose: "Kolukkumalai is the highest tea plantation in the world at 7,900 feet. The sunrise view from here is breathtaking — you stand above the clouds watching the sun paint the sky in shades of orange and gold. The 100-year-old tea factory adds a touch of history. Proposing here feels like being on top of the world, literally.",
    planningTips: [
      "Book a jeep safari from Munnar (₹1,500-2,500) — the road is rough",
      "Start at 4:30 AM to reach before sunrise",
      "Carry a warm jacket — temperatures can drop to 10°C at dawn",
    ],
    nearbyCelebration: "Return to Munnar for a hearty breakfast at a plantation resort",
    editorsPick: true,
  },
  {
    title: "Echo Point Misty Valley Proposal",
    location: "Echo Point, Munnar",
    category: "Hill Station",
    bestSeason: "September to March",
    bestTime: "8:00-10:00 AM",
    privacy: "Moderate — popular tourist spot",
    crowd: "Weekdays: Medium | Weekends: High",
    photography: "★★★★ — misty valley views, rolling hills, echo phenomenon",
    budget: "Free entry",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Echo Point is a scenic viewpoint where the surrounding hills create a natural echo. The misty valley, cool breeze, and panoramic views of the Western Ghats make it a romantic spot. The echo adds a playful element — shout your proposal and hear it echo back through the valley.",
    planningTips: [
      "Visit early morning (8:00-9:00 AM) for the best misty views",
      "Weekdays are significantly less crowded",
      "The echo is strongest in the early morning when the air is still",
    ],
    nearbyCelebration: "Drive to a nearby tea estate for breakfast with valley views",
  },
  {
    title: "Mattupetty Dam Lake Proposal",
    location: "Mattupetty Dam, Munnar",
    category: "Hill Station",
    bestSeason: "October to March",
    bestTime: "9:00-11:00 AM",
    privacy: "Moderate",
    crowd: "Weekdays: Medium | Weekends: High",
    photography: "★★★★ — lake surrounded by hills, boating, lush green landscape",
    budget: "Free entry; boating ₹500-1,000",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Mattupetty Dam offers a stunning reservoir surrounded by rolling hills and tea plantations. The calm blue water reflecting the surrounding greenery creates a serene setting. A shikara ride on the lake adds a romantic touch.",
    planningTips: [
      "Take a shikara ride on the lake for a romantic experience",
      "Visit on a weekday for fewer crowds",
      "Combine with a visit to Echo Point and Top Station for a full day",
    ],
    nearbyCelebration: "Lunch at a Munnar restaurant with valley views",
  },
  {
    title: "Ponmudi Hill Station Escape",
    location: "Ponmudi, Thiruvananthapuram District",
    category: "Hill Station",
    bestSeason: "September to March",
    bestTime: "8:00-11:00 AM",
    privacy: "High — less crowded than Munnar",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — winding mountain roads, misty peaks, lush valleys",
    budget: "Free entry; minimal costs",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Ponmudi is a hidden gem among Kerala's hill stations, offering a quieter alternative to Munnar. The winding mountain roads, misty peaks, and lush green valleys create a romantic drive. The Golden Valley with its stream and natural pool is a beautiful spot for a picnic proposal.",
    planningTips: [
      "The drive from Trivandrum takes about 2 hours — scenic and romantic",
      "Pack a picnic for a proposal at Golden Valley",
      "Visit on a weekday for near-complete privacy",
    ],
    nearbyCelebration: "Lunch at a local restaurant in Ponmudi or drive back to Trivandrum",
  },
  {
    title: "Chembra Peak Heart-Shaped Lake Proposal",
    location: "Chembra Peak, Wayanad",
    category: "Hill Station",
    bestSeason: "October to February",
    bestTime: "7:00-10:00 AM",
    privacy: "Moderate — popular trekking destination",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★★ — heart-shaped lake, panoramic valley views, trek through tea plantations",
    budget: "₹500-1,000 for guide and entry",
    budgetLabel: "Low",
    luxuryScore: 4,
    proposalDifficulty: "Moderate (requires trekking)",
    whyChoose: "Chembra Peak is famous for its natural heart-shaped lake, one of the most romantic natural formations in India. The trek to the lake takes about 2 hours through tea plantations and lush forests. Proposing at the heart-shaped lake is incredibly symbolic and romantic.",
    planningTips: [
      "Start the trek early (6:00-7:00 AM) to avoid the heat",
      "Hire a guide from the forest department (mandatory)",
      "Carry water and snacks — there are no facilities on the trek",
    ],
    nearbyCelebration: "Lunch at a Wayanad resort or the Windflower Resort",
    editorsPick: true,
  },
  {
    title: "Illikkal Kallu Rock Peak Proposal",
    location: "Illikkal Kallu, Kottayam District",
    category: "Hill Station",
    bestSeason: "October to March",
    bestTime: "6:00-9:00 AM",
    privacy: "High — off the beaten path",
    crowd: "Weekdays: Very Low | Weekends: Low",
    photography: "★★★★★ — dramatic rock formations, panoramic views, misty valleys",
    budget: "Free entry; minimal costs",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Moderate (steep climb)",
    whyChoose: "Illikkal Kallu is a dramatic rock peak offering 360-degree views of the surrounding valleys and hills. The unique rock formations and the 'half-rock' that seems to hang in mid-air create a stunning backdrop. The sense of adventure makes this a memorable proposal spot.",
    planningTips: [
      "Visit early morning for the best views and coolest temperatures",
      "The climb is steep — wear sturdy footwear",
      "The mist clears by 8:00-9:00 AM for the clearest views",
    ],
    nearbyCelebration: "Drive to a nearby resort or Kottayam for a celebratory meal",
  },
  {
    title: "Valparai Border View Point",
    location: "Valparai Border, near Athirapally, Thrissur District",
    category: "Hill Station",
    bestSeason: "October to March",
    bestTime: "6:00-8:00 AM",
    privacy: "High — lesser-known viewpoint",
    crowd: "Weekdays: Very Low | Weekends: Low",
    photography: "★★★★ — panoramic valley views, winding ghat roads, misty mountains",
    budget: "Free entry",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "The Valparai Border View Point offers spectacular views of the Anamalai Hills and the winding ghat roads. The viewpoint is less crowded than Munnar's popular spots, giving you more privacy. The early morning mist rolling through the valleys creates a magical atmosphere.",
    planningTips: [
      "Combine with a visit to Athirapally Falls for a full day trip",
      "Visit early morning for the best misty views",
      "The drive through the ghat roads is scenic and romantic",
    ],
    nearbyCelebration: "Lunch at a resort near Athirapally or drive to Thrissur",
  },

  // ── BACKWATERS & HOUSEBOATS ──
  {
    title: "Alleppey Houseboat Sunset Proposal",
    location: "Alleppey (Alappuzha) Backwaters",
    category: "Backwater",
    bestSeason: "September to March",
    bestTime: "4:30-6:30 PM (sunset)",
    privacy: "Very High — private houseboat",
    crowd: "Private — just the two of you",
    photography: "★★★★★ — sunset over backwaters, palm-fringed canals, houseboat deck",
    budget: "₹6,000-15,000 for overnight luxury houseboat",
    budgetLabel: "Medium-High",
    luxuryScore: 5,
    proposalDifficulty: "Easy",
    whyChoose: "An Alleppey houseboat proposal is the quintessential Kerala romantic experience. The gentle glide through palm-fringed canals, the golden sunset reflecting on the water, and the complete privacy of your own floating villa create an unforgettable setting. Premium houseboats come with a private chef, air-conditioned bedroom, and an open deck perfect for a sunset proposal.",
    planningTips: [
      "Book a premium houseboat with an open deck for the best proposal setting",
      "Request flower decorations on the deck from the operator",
      "Plan the proposal for sunset (4:30-6:30 PM) for the best light",
    ],
    nearbyCelebration: "Candlelit dinner on the houseboat deck under the stars",
    editorsPick: true,
  },
  {
    title: "Kumarakom Lake Resort Proposal",
    location: "Kumarakom, Kottayam District",
    category: "Backwater",
    bestSeason: "September to March",
    bestTime: "5:00-6:30 PM (sunset)",
    privacy: "Very High — resort setting",
    crowd: "Low on weekdays",
    photography: "★★★★★ — lake views, infinity pool, traditional Kerala architecture",
    budget: "₹15,000-40,000 for dinner and setup",
    budgetLabel: "High",
    luxuryScore: 5,
    proposalDifficulty: "Easy",
    whyChoose: "Kumarakom Lake Resort is one of India's most romantic resorts, set on the shores of Vembanad Lake. The traditional Kerala architecture, private pool villas, and stunning lake views create a paradise-like setting. The 'Romantic Getaway' package includes a private dinner by the lake, flower decorations, and a dedicated butler.",
    planningTips: [
      "Book the 'Romantic Getaway' package at least 2 weeks in advance",
      "The lakefront deck at sunset is the best spot",
      "Consider a shikara ride on the lake before the proposal",
    ],
    nearbyCelebration: "Already at the resort — enjoy the lakefront dinner and spa",
    editorsPick: true,
  },
  {
    title: "Ashtamudi Lake Shikara Proposal",
    location: "Ashtamudi Lake, Kollam District",
    category: "Backwater",
    bestSeason: "September to March",
    bestTime: "4:00-6:00 PM",
    privacy: "High — private shikara",
    crowd: "Low on weekdays",
    photography: "★★★★ — lake with eight arms, coconut groves, sunset reflections",
    budget: "₹2,000-5,000 for private shikara ride",
    budgetLabel: "Medium",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Ashtamudi Lake, with its eight 'arms' or channels, is the second-largest lake in Kerala. A private shikara ride through the calm waters surrounded by coconut groves is incredibly romantic. The lake is less touristy than Alleppey, offering a more authentic backwater experience.",
    planningTips: [
      "Book a private shikara for maximum romance and privacy",
      "The best time is late afternoon for the sunset",
      "Combine with a stay at a lakefront resort for a complete experience",
    ],
    nearbyCelebration: "Dinner at a lakefront restaurant in Kollam",
  },
  {
    title: "Munroe Island Backwater Proposal",
    location: "Munroe Island, Kollam District",
    category: "Backwater",
    bestSeason: "October to March",
    bestTime: "4:00-6:00 PM",
    privacy: "Very High — off the beaten path",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    photography: "★★★★ — narrow canals, village life, coconut groves, sunset",
    budget: "₹1,500-3,000 for canoe tour",
    budgetLabel: "Low-Medium",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Munroe Island is a hidden gem where narrow canals wind through small villages and coconut groves. A canoe tour through these canals offers an intimate glimpse of rural Kerala life. The island sees very few tourists, giving you a sense of discovery and privacy.",
    planningTips: [
      "Book a guided canoe tour from the island jetty",
      "Visit on a weekday for near-complete privacy",
      "The late afternoon light is perfect for photos",
    ],
    nearbyCelebration: "Dinner at a local homestay or drive to Kollam for a restaurant meal",
  },
  {
    title: "Kakkathuruthu Island of Crows",
    location: "Kakkathuruthu, Kuttanad, Alappuzha District",
    category: "Backwater",
    bestSeason: "October to March",
    bestTime: "5:00-6:30 PM",
    privacy: "Very High — remote island",
    crowd: "Weekdays: Almost empty | Weekends: Very Low",
    photography: "★★★★★ — island surrounded by backwaters, traditional village, sunset panorama",
    budget: "₹1,000-2,000 for boat transfer",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Kakkathuruthu, featured in National Geographic's 'Most Beautiful Places' list, is a tiny island in the Kuttanad backwaters. The island offers 360-degree views of the surrounding backwaters, paddy fields, and coconut groves. The sunset from here is one of the most beautiful in Kerala.",
    planningTips: [
      "Hire a boat from the mainland for the short transfer",
      "Visit in the late afternoon for the sunset",
      "Carry water and snacks — there are no facilities on the island",
    ],
    nearbyCelebration: "Return to Alleppey or Kumarakom for a celebratory dinner",
  },

  // ── BEACHES ──
  {
    title: "Varkala Cliff Sunset Proposal",
    location: "Varkala, Thiruvananthapuram District",
    category: "Beach",
    bestSeason: "September to March",
    bestTime: "5:00-6:30 PM (sunset)",
    privacy: "Moderate — popular with tourists",
    crowd: "Weekdays: Medium | Weekends: High",
    photography: "★★★★★ — dramatic red cliffs, Arabian Sea, sunset panorama",
    budget: "Free to visit; setup under ₹2,000",
    budgetLabel: "Low",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Varkala Cliff is one of India's most dramatic coastal settings — a 30-metre high cliff overlooking the Arabian Sea. The cliff-top path is lined with cafés, shops, and viewpoints. The sunset from here is legendary, with the sun sinking into the sea while the cliff catches golden light.",
    planningTips: [
      "The northern end of the cliff is quieter and more private",
      "Visit on a weekday for fewer crowds",
      "Sunset is around 5:45-6:15 PM — arrive 30 minutes early",
    ],
    nearbyCelebration: "Dinner at a cliff-top restaurant like Cafe del Mar or Abba Restaurant",
    editorsPick: true,
  },
  {
    title: "Kovalam Lighthouse Beach Proposal",
    location: "Kovalam, Thiruvananthapuram District",
    category: "Beach",
    bestSeason: "September to March",
    bestTime: "5:00-6:30 PM",
    privacy: "Moderate — popular beach",
    crowd: "Weekdays: Medium | Weekends: High",
    photography: "★★★★★ — crescent bay, lighthouse, sunset, palm trees",
    budget: "Free to visit; setup under ₹2,000",
    budgetLabel: "Low",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Kovalam's Lighthouse Beach is Kerala's most famous beach, with a crescent-shaped bay, iconic red-and-white lighthouse, and stunning sunset views. Proposing at sunset with the lighthouse in the background is a classic Kerala moment.",
    planningTips: [
      "The southern end of the beach near the rocks is quieter",
      "Climb the lighthouse for a panoramic view before proposing",
      "Visit on a weekday for a less crowded experience",
    ],
    nearbyCelebration: "Dinner at the German Bakery or Curry Leaf restaurant",
  },
  {
    title: "Marari Beach Quiet Romance",
    location: "Marari Beach, Alappuzha District",
    category: "Beach",
    bestSeason: "September to March",
    bestTime: "5:00-6:30 PM",
    privacy: "High — quieter than Kovalam",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — pristine beach, palm trees, fishing boats, sunset",
    budget: "Free to visit; setup under ₹1,500",
    budgetLabel: "Low",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Marari Beach is a pristine stretch of golden sand lined with coconut palms. Unlike Kovalam, Marari remains relatively uncrowded, offering a peaceful and intimate setting. The beach is dotted with colourful fishing boats that add character to photos.",
    planningTips: [
      "The stretch near Marari Beach Resort is well-maintained and clean",
      "Visit on a weekday for near-complete privacy",
      "Combine with a stay at Marari Beach Resort for a romantic weekend",
    ],
    nearbyCelebration: "Dinner at Marari Beach Resort or a local beach shack",
  },
  {
    title: "Cherai Beach Chinese Fishing Nets",
    location: "Cherai Beach, Kochi, Ernakulam District",
    category: "Beach",
    bestSeason: "September to March",
    bestTime: "4:30-6:00 PM",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — Chinese fishing nets, sunset, backwaters meeting the sea",
    budget: "Free to visit; setup under ₹1,500",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Cherai Beach is unique because it combines beach and backwater experiences. The iconic Chinese fishing nets create a stunning silhouette at sunset. The beach is less crowded than Kovalam and offers a peaceful setting.",
    planningTips: [
      "The best spot is near the Chinese fishing nets at sunset",
      "Visit on a weekday for fewer crowds",
      "Combine with a visit to Fort Kochi for a full day of romance",
    ],
    nearbyCelebration: "Dinner at a seafood restaurant in Fort Kochi",
  },
  {
    title: "Poovar Island Beach Proposal",
    location: "Poovar Island, Thiruvananthapuram District",
    category: "Beach",
    bestSeason: "September to March",
    bestTime: "4:00-6:00 PM",
    privacy: "Very High — island accessible only by boat",
    crowd: "Weekdays: Very Low | Weekends: Low",
    photography: "★★★★★ — island beach, backwater confluence, golden sand, coconut groves",
    budget: "₹2,000-5,000 for boat transfer and resort access",
    budgetLabel: "Medium",
    luxuryScore: 5,
    proposalDifficulty: "Easy",
    whyChoose: "Poovar Island is a secluded paradise where the backwaters meet the Arabian Sea. Accessible only by boat, the island offers pristine beaches, coconut groves, and complete privacy. The sense of isolation and natural beauty makes this one of the most romantic spots in Kerala.",
    planningTips: [
      "Book a stay at Poovar Island Resort for the full experience",
      "The boat transfer itself is scenic and romantic",
      "The best time is late afternoon for the sunset",
    ],
    nearbyCelebration: "Dinner at Poovar Island Resort's waterfront restaurant",
    editorsPick: true,
  },
  {
    title: "Kappad Beach Historic Proposal",
    location: "Kappad Beach, Kozhikode District",
    category: "Beach",
    bestSeason: "September to March",
    bestTime: "4:30-6:00 PM",
    privacy: "High — less touristy",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — historic beach, rocky outcrops, sunset, coconut palms",
    budget: "Free to visit; setup under ₹1,000",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Kappad Beach is where Vasco da Gama first landed in India in 1498, giving it historical significance. The beach is relatively undeveloped and uncrowded, with golden sand and rocky outcrops. It's a great choice for couples who appreciate history and quiet beaches.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The rocky outcrops at the southern end offer good photo opportunities",
      "Combine with a visit to Kozhikode city for a cultural experience",
    ],
    nearbyCelebration: "Dinner at a Kozhikode restaurant — try the famous Kozhikode biryani",
  },

  // ── WATERFALLS ──
  {
    title: "Athirapally Falls Grand Cascade",
    location: "Athirapally, Thrissur District",
    category: "Waterfall",
    bestSeason: "October to February (post-monsoon)",
    bestTime: "8:00-11:00 AM",
    privacy: "Moderate — popular tourist attraction",
    crowd: "Weekdays: Medium | Weekends: High",
    photography: "★★★★★ — 80-foot waterfall, lush forest, rainbow in the mist",
    budget: "₹500-1,000 for entry and parking",
    budgetLabel: "Low",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Athirapally Falls, known as the 'Niagara of India,' is a spectacular 80-foot waterfall surrounded by lush tropical forest. The thunderous cascade, misty spray, and rainbows in the sunlight create a dramatic and romantic setting. Proposing here with the roar of the falls as your soundtrack is unforgettable.",
    planningTips: [
      "Visit post-monsoon (October-February) for the fullest water flow",
      "The viewing platform offers the best photo opportunities",
      "Combine with a visit to the nearby Vazhachal Falls for a double waterfall experience",
    ],
    nearbyCelebration: "Lunch at a resort near Athirapally or drive to Thrissur for a meal",
    editorsPick: true,
  },
  {
    title: "Thommankuthu Waterfall Trek Proposal",
    location: "Thommankuthu, Idukki District",
    category: "Waterfall",
    bestSeason: "October to February",
    bestTime: "8:00 AM - 12:00 PM",
    privacy: "High — off the beaten path",
    crowd: "Weekdays: Very Low | Weekends: Low",
    photography: "★★★★ — multi-step waterfall, forest setting, natural pools",
    budget: "₹500-1,000 for entry and guide",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Moderate (requires trekking)",
    whyChoose: "Thommankuthu is a beautiful multi-step waterfall with seven cascades, each with its own natural pool. The trek through the forest to reach the upper falls is an adventure in itself. The waterfall is less crowded than Athirapally, offering more privacy.",
    planningTips: [
      "Hire a guide from the entrance for the trek",
      "Carry swimwear for a dip in the natural pools",
      "Visit on a weekday for near-complete privacy",
    ],
    nearbyCelebration: "Pack a picnic or drive to a nearby resort for lunch",
  },

  // ── FORTS & HISTORIC ──
  {
    title: "Bekal Fort Seaside Proposal",
    location: "Bekal Fort, Kasaragod District",
    category: "Historic",
    bestSeason: "October to March",
    bestTime: "4:30-6:00 PM (sunset)",
    privacy: "Moderate — popular tourist attraction",
    crowd: "Weekdays: Medium | Weekends: High",
    photography: "★★★★★ — historic fort on the Arabian Sea, sunset, panoramic views",
    budget: "₹500-1,000 for entry",
    budgetLabel: "Low",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Bekal Fort is the largest fort in Kerala, perched on a headland overlooking the Arabian Sea. The fort's keyhole-shaped structure, observation towers, and sea-facing walls create a dramatic setting. The sunset from the fort is spectacular, with the sun sinking into the sea.",
    planningTips: [
      "Visit in the late afternoon for the best light and sunset views",
      "The observation tower offers the best panoramic views",
      "Combine with a stay at Taj Bekal Resort for a luxury experience",
    ],
    nearbyCelebration: "Dinner at Taj Bekal Resort or a local seafood restaurant",
    editorsPick: true,
  },
  {
    title: "Fort Kochi Heritage Proposal",
    location: "Fort Kochi, Ernakulam District",
    category: "Historic",
    bestSeason: "October to March",
    bestTime: "4:00-6:00 PM",
    privacy: "Moderate — popular tourist area",
    crowd: "Weekdays: Medium | Weekends: High",
    photography: "★★★★★ — Chinese fishing nets, colonial architecture, street art, sunset",
    budget: "Free to explore; setup under ₹2,000",
    budgetLabel: "Low",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Fort Kochi is a charming colonial town with Dutch, Portuguese, and British influences. The iconic Chinese fishing nets, St. Francis Church, and colourful colonial buildings create a unique backdrop. The sunset at the Chinese fishing nets is one of Kerala's most photographed scenes.",
    planningTips: [
      "The best proposal spot is near the Chinese fishing nets at sunset",
      "Explore the colonial streets for unique photo opportunities",
      "Book a table at a rooftop restaurant for the post-proposal celebration",
    ],
    nearbyCelebration: "Dinner at Kashi Art Cafe, Dal Roti, or a rooftop restaurant in Fort Kochi",
  },
  {
    title: "Bolgatty Palace Island Proposal",
    location: "Bolgatty Palace, Kochi, Ernakulam District",
    category: "Historic",
    bestSeason: "October to March",
    bestTime: "4:00-6:00 PM",
    privacy: "High — island setting",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — Dutch palace, island setting, backwater views, sunset",
    budget: "Free to visit; resort packages from ₹8,000",
    budgetLabel: "Medium-High",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Bolgatty Palace is a historic Dutch palace located on a scenic island in Kochi's backwaters. The palace has been converted into a luxury hotel, offering a unique blend of history and romance. The palace gardens are perfect for a romantic stroll before the proposal.",
    planningTips: [
      "Book a stay at the Bolgatty Palace hotel for the full experience",
      "The palace gardens at sunset are the best proposal spot",
      "Combine with a shikara ride around the island",
    ],
    nearbyCelebration: "Dinner at the Bolgatty Palace restaurant with backwater views",
  },

  // ── WILDLIFE & NATURE ──
  {
    title: "Periyar Lake Bamboo Raft Proposal",
    location: "Periyar Lake, Thekkady, Idukki District",
    category: "Nature",
    bestSeason: "October to March",
    bestTime: "7:00-10:00 AM",
    privacy: "Very High — private bamboo raft",
    crowd: "Weekdays: Very Low | Weekends: Low",
    photography: "★★★★★ — lake surrounded by forest, wildlife, misty hills, bamboo raft",
    budget: "₹1,500-3,000 for bamboo rafting",
    budgetLabel: "Medium",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "A bamboo raft proposal on Periyar Lake is one of the most unique experiences in Kerala. The lake is surrounded by dense forest, and the early morning mist creates a magical atmosphere. You might spot elephants, deer, and exotic birds from the raft.",
    planningTips: [
      "Book the bamboo rafting experience through the forest department",
      "The best time is early morning (7:00-9:00 AM) for wildlife sightings",
      "Carry binoculars and a camera with a zoom lens",
    ],
    nearbyCelebration: "Lunch at Spice Village Thekkady or a local restaurant",
    editorsPick: true,
  },
  {
    title: "Thekkady Spice Plantation Walk",
    location: "Thekkady, Idukki District",
    category: "Nature",
    bestSeason: "September to March",
    bestTime: "8:00-11:00 AM",
    privacy: "High — private plantation walks available",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — spice gardens, cardamom, pepper, coffee plants, green canopy",
    budget: "₹500-1,000 for guided plantation walk",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Thekkady's spice plantations offer a sensory experience — the aroma of cardamom, pepper, cinnamon, and coffee fills the air. A guided walk through a spice plantation is educational and romantic. The lush green canopy and fragrance of spices create a unique proposal setting.",
    planningTips: [
      "Book a private guided walk at a spice plantation",
      "Visit in the morning when the air is fresh and fragrant",
      "Combine with a visit to Periyar Wildlife Sanctuary",
    ],
    nearbyCelebration: "Lunch at Spice Village or a plantation resort restaurant",
  },
  {
    title: "Silent Valley National Park Proposal",
    location: "Silent Valley National Park, Palakkad District",
    category: "Nature",
    bestSeason: "September to March",
    bestTime: "6:00-10:00 AM",
    privacy: "Very High — protected reserve",
    crowd: "Weekdays: Very Low | Weekends: Low",
    photography: "★★★★★ — pristine rainforest, rare wildlife, waterfalls, misty mountains",
    budget: "₹1,000-2,000 for entry and guide",
    budgetLabel: "Low-Medium",
    luxuryScore: 3,
    proposalDifficulty: "Moderate (requires trekking)",
    whyChoose: "Silent Valley is one of India's last undisturbed tropical rainforests, a biodiversity hotspot with rare flora and fauna. The park's pristine beauty, with its gurgling streams, waterfalls, and ancient trees, creates a deeply romantic natural setting.",
    planningTips: [
      "Book permits in advance through the forest department",
      "Hire a guide for the trek through the forest",
      "Carry water, snacks, and insect repellent",
    ],
    nearbyCelebration: "Drive to a nearby resort or Palakkad for a meal",
  },
  {
    title: "Pookode Lake Freshwater Proposal",
    location: "Pookode Lake, Wayanad District",
    category: "Nature",
    bestSeason: "October to March",
    bestTime: "8:00-11:00 AM",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — freshwater lake surrounded by forest, boating, hills",
    budget: "Free entry; boating ₹500-1,000",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Pookode Lake is a beautiful freshwater lake surrounded by evergreen forests and hills. The lake is shaped like India, adding a unique geographical touch. A pedal boat ride on the calm waters is romantic and fun.",
    planningTips: [
      "Take a pedal boat ride for a romantic experience on the lake",
      "Visit on a weekday for fewer crowds",
      "Combine with a visit to nearby Wayanad attractions",
    ],
    nearbyCelebration: "Lunch at a Wayanad resort or local restaurant",
  },

  // ── LUXURY RESORTS ──
  {
    title: "Kumarakom Lake Resort Private Villa",
    location: "Kumarakom Lake Resort, Kottayam District",
    category: "Luxury Resort",
    bestSeason: "September to March",
    bestTime: "5:00-7:00 PM",
    privacy: "Very High — private pool villa",
    crowd: "Low on weekdays",
    photography: "★★★★★ — private pool, traditional Kerala architecture, lake views",
    budget: "₹20,000-50,000 for villa and proposal package",
    budgetLabel: "High",
    luxuryScore: 5,
    proposalDifficulty: "Easy",
    whyChoose: "Kumarakom Lake Resort offers the ultimate backwater luxury experience. The private pool villas with traditional Kerala architecture, the stunning infinity pool overlooking Vembanad Lake, and the world-class service create a perfect proposal setting.",
    planningTips: [
      "Book the 'Romantic Rendezvous' package at least 2 weeks in advance",
      "The private pool villa offers the most intimate setting",
      "The resort's Ayurvedic spa is perfect for pre-proposal relaxation",
    ],
    nearbyCelebration: "Already at the resort — lakefront dinner and spa",
  },
  {
    title: "Taj Bekal Resort Beachfront Luxury",
    location: "Taj Bekal Resort & Spa, Kasaragod District",
    category: "Luxury Resort",
    bestSeason: "October to March",
    bestTime: "5:00-7:00 PM",
    privacy: "Very High — resort setting",
    crowd: "Low on weekdays",
    photography: "★★★★★ — beachfront infinity pool, Kerala architecture, Arabian Sea views",
    budget: "₹18,000-45,000 for dinner and setup",
    budgetLabel: "High",
    luxuryScore: 5,
    proposalDifficulty: "Easy",
    whyChoose: "Taj Bekal Resort & Spa is a stunning beachfront property with views of the Arabian Sea and the historic Bekal Fort. The beachfront infinity pool is one of the most photographed in India. The 'Romantic Escape' package includes a private beach dinner and fort views.",
    planningTips: [
      "Book the 'Romantic Escape' package at least 2 weeks in advance",
      "The beachfront deck at sunset is the best proposal spot",
      "Combine with a visit to Bekal Fort for a complete experience",
    ],
    nearbyCelebration: "Already at Taj Bekal — beachfront dinner and Jiva Spa",
  },
  {
    title: "Spice Village Thekkady Eco-Luxury",
    location: "Spice Village, Thekkady, Idukki District",
    category: "Luxury Resort",
    bestSeason: "September to March",
    bestTime: "5:00-7:00 PM",
    privacy: "Very High — eco-resort setting",
    crowd: "Low on weekdays",
    photography: "★★★★ — eco-luxury cottages, spice garden, forest views",
    budget: "₹12,000-30,000 for dinner and setup",
    budgetLabel: "High",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "Spice Village is a unique eco-luxury resort set in a working spice plantation. The cottages are designed like traditional Kerala tribal homes, surrounded by cardamom, pepper, and vanilla plants. The spice-scented air and forest sounds make it a sensory romantic experience.",
    planningTips: [
      "Book a cottage with a private garden for the most intimate setting",
      "The resort can arrange a private dinner in the spice garden",
      "Combine with a Periyar Wildlife Sanctuary visit",
    ],
    nearbyCelebration: "Already at Spice Village — enjoy the spice garden dinner",
  },
  {
    title: "Windermere Estate Munnar Plantation",
    location: "Windermere Estate, Munnar, Idukki District",
    category: "Luxury Resort",
    bestSeason: "September to March",
    bestTime: "5:00-7:00 PM",
    privacy: "Very High — private plantation estate",
    crowd: "Very Low — exclusive property",
    photography: "★★★★★ — tea plantation views, colonial bungalow, misty mountains",
    budget: "₹10,000-25,000 per night",
    budgetLabel: "High",
    luxuryScore: 5,
    proposalDifficulty: "Easy",
    whyChoose: "Windermere Estate is a charming colonial-style plantation resort set in a working cardamom and tea estate. The property has just a few cottages, ensuring exclusivity and privacy. The views of the surrounding hills and tea plantations are breathtaking.",
    planningTips: [
      "Book well in advance — the property has limited cottages",
      "The sunset view from the estate is spectacular",
      "The staff can arrange a private dinner on the lawn with valley views",
    ],
    nearbyCelebration: "Already at Windermere — private dinner with valley views",
  },
  {
    title: "Vythiri Village Wayanad Treehouse",
    location: "Vythiri Village Resort, Wayanad District",
    category: "Luxury Resort",
    bestSeason: "October to March",
    bestTime: "5:00-7:00 PM",
    privacy: "Very High — treehouse setting",
    crowd: "Very Low — exclusive treehouses",
    photography: "★★★★★ — treehouse in rainforest, canopy views, waterfall pool",
    budget: "₹12,000-30,000 per night",
    budgetLabel: "High",
    luxuryScore: 5,
    proposalDifficulty: "Easy",
    whyChoose: "Vythiri Village Resort offers the unique experience of staying in a treehouse in the middle of a rainforest. The treehouses are perched 30-40 feet above the ground, offering canopy views and complete privacy. Proposing in a treehouse surrounded by rainforest sounds is incredibly romantic and unique.",
    planningTips: [
      "Book the treehouse at least 3-4 weeks in advance",
      "The treehouse balcony at sunset offers the best setting",
      "The resort can arrange a private dinner in the treehouse",
    ],
    nearbyCelebration: "Already at Vythiri — treehouse dinner and spa",
    editorsPick: true,
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Neelakurinji Viewpoint Bloom Proposal",
    location: "Neelakurinji Viewpoint, Munnar, Idukki District",
    category: "Unique",
    bestSeason: "August-October (bloom year)",
    bestTime: "8:00-11:00 AM",
    privacy: "Moderate",
    crowd: "Weekdays: Medium | Weekends: High (during bloom)",
    photography: "★★★★★ — purple flower carpet covering hills, misty mountains",
    budget: "Free to visit",
    budgetLabel: "Low",
    luxuryScore: 4,
    proposalDifficulty: "Easy",
    whyChoose: "The Neelakurinji flower blooms only once every 12 years, covering the hills of Munnar in a stunning purple carpet. Proposing here during the bloom is a once-in-a-lifetime experience. Even without the bloom, the panoramic views of the Western Ghats are spectacular.",
    planningTips: [
      "Check the bloom schedule — the next mass bloom is expected in 2030",
      "Even without the bloom, the viewpoint offers stunning valley views",
      "Visit early morning for the best light and fewer crowds",
    ],
    nearbyCelebration: "Drive to a Munnar restaurant for a celebratory meal",
  },
  {
    title: "Tea Museum Heritage Proposal",
    location: "Tea Museum, Munnar, Idukki District",
    category: "Unique",
    bestSeason: "September to March",
    bestTime: "10:00 AM - 12:00 PM",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — vintage tea machinery, tea tasting, plantation views",
    budget: "₹500-1,000 for entry and tea tasting",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "The Tea Museum in Munnar offers a unique blend of history and romance. The museum showcases the history of tea cultivation in Munnar with vintage machinery and photographs. The tea tasting session is a fun, interactive experience.",
    planningTips: [
      "Combine with a tea plantation walk for a complete experience",
      "The tea tasting session is a great pre-proposal activity",
      "Visit on a weekday for a quieter experience",
    ],
    nearbyCelebration: "Lunch at the Tea Museum Café with plantation views",
  },
  {
    title: "Edakkal Caves Ancient Rock Art",
    location: "Edakkal Caves, Wayanad District",
    category: "Unique",
    bestSeason: "October to March",
    bestTime: "8:00-11:00 AM",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — ancient rock art, cave formations, panoramic valley views",
    budget: "₹500-1,000 for entry and guide",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Moderate (requires climbing)",
    whyChoose: "Edakkal Caves are not actually caves but a natural rock shelter with ancient petroglyphs dating back 6,000 years. The climb to the caves offers stunning views of the Wayanad valley. The sense of history creates a unique proposal setting.",
    planningTips: [
      "The climb takes about 30-45 minutes — wear sturdy footwear",
      "Visit early morning to avoid the heat and crowds",
      "Hire a guide to learn about the ancient rock art",
    ],
    nearbyCelebration: "Lunch at a Wayanad resort or local restaurant",
  },
  {
    title: "Parunthumpara Eagle View Point",
    location: "Parunthumpara, Idukki District",
    category: "Unique",
    bestSeason: "October to March",
    bestTime: "6:00-8:00 AM (sunrise)",
    privacy: "High — lesser-known viewpoint",
    crowd: "Weekdays: Very Low | Weekends: Low",
    photography: "★★★★★ — eagle-shaped rock, panoramic valley views, sunrise, mist",
    budget: "Free entry",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Parunthumpara, meaning 'Eagle Rock,' is a stunning viewpoint shaped like an eagle in flight. The panoramic views of the Idukki valley, the misty mornings, and the sunrise create a breathtaking setting. Proposing here feels like a secret shared between the two of you.",
    planningTips: [
      "Visit at sunrise for the most spectacular views",
      "The viewpoint is off the main tourist trail — use GPS or a local guide",
      "Carry a picnic breakfast to enjoy after the proposal",
    ],
    nearbyCelebration: "Drive to a nearby resort or Idukki town for breakfast",
  },
  {
    title: "Banasura Sagar Dam Sunset Proposal",
    location: "Banasura Sagar Dam, Wayanad District",
    category: "Unique",
    bestSeason: "October to March",
    bestTime: "4:30-6:00 PM",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    photography: "★★★★ — largest earthen dam in India, hills, sunset reflections",
    budget: "Free entry; boating ₹500-1,000",
    budgetLabel: "Low",
    luxuryScore: 3,
    proposalDifficulty: "Easy",
    whyChoose: "Banasura Sagar Dam is the largest earthen dam in India, set against the backdrop of the Banasura Hills. The reservoir offers stunning sunset views with the hills reflected in the calm water. A speedboat ride on the reservoir adds adventure to the proposal day.",
    planningTips: [
      "Visit in the late afternoon for the sunset",
      "Take a speedboat ride for a unique perspective",
      "Combine with a visit to nearby Wayanad attractions",
    ],
    nearbyCelebration: "Dinner at a Wayanad resort or local restaurant",
  },
  {
    title: "Luxury Resort Private Garden Proposal",
    location: "Any luxury resort in Kerala (Kumarakom, Munnar, Wayanad, or Kovalam)",
    category: "Unique",
    bestSeason: "Year-round",
    bestTime: "5:00-7:00 PM",
    privacy: "Very High — private garden setting",
    crowd: "Private — just the two of you",
    photography: "★★★★★ — manicured gardens, tropical flowers, private dinner setup",
    budget: "₹15,000-50,000 for resort proposal package",
    budgetLabel: "High",
    luxuryScore: 5,
    proposalDifficulty: "Easy",
    whyChoose: "A private garden proposal at a luxury resort offers the ultimate in personalisation and romance. The resort's event team can arrange everything — flower decorations, candlelit dinner, photographer, and even a live musician. You can customise every detail to your partner's preferences.",
    planningTips: [
      "Contact the resort's concierge at least 2-3 weeks in advance",
      "Choose a resort that matches your partner's style — beach, backwater, or hill station",
      "Request a specific flower or colour theme for the decorations",
    ],
    nearbyCelebration: "Already at the resort — private dinner in the garden",
  },
];

// ── Editor's Top Picks ──────────────────────────────────────────────────────

const editorPicks: ProposalLocation[] = proposalLocations.filter((loc) => loc.editorsPick);

// ── Internal Links ──────────────────────────────────────────────────────────

const internalLinks = [
  { label: "Proposal Ideas Hub", href: "/proposal-ideas" },
  { label: "India Proposal Ideas", href: "/proposal-ideas/india" },
  { label: "Goa Proposal Ideas", href: "/proposal-ideas/goa-proposal-ideas" },
  { label: "Kochi Proposal Ideas", href: "/proposal-ideas/kochi-proposal-ideas" },
  { label: "Ooty Proposal Ideas", href: "/proposal-ideas/ooty-proposal-ideas" },
  { label: "Manali Proposal Ideas", href: "/proposal-ideas/manali-proposal-ideas" },
  { label: "Shimla Proposal Ideas", href: "/proposal-ideas/shimla-proposal-ideas" },
  { label: "Jaipur Proposal Ideas", href: "/proposal-ideas/jaipur-proposal-ideas" },
  { label: "Date Ideas", href: "/date-ideas" },
  { label: "Proposal Gifts", href: "/gifts/proposal-gifts" },
  { label: "Love Quotes", href: "/quotes/romantic-love-quotes" },
  { label: "Love Letters", href: "/love-letters" },
  { label: "Relationship Advice", href: "/relationship-advice" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "editors-picks", label: "Editor's Top Picks" },
  { id: "comparison-table", label: "Comparison Table" },
  { id: "why-kerala", label: "Why Kerala" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "budget-guide", label: "Budget Guide" },
  { id: "proposal-ideas", label: "35 Best Kerala Proposal Ideas" },
  { id: "photography-tips", label: "Photography Tips" },
  { id: "proposal-planner", label: "Proposal Planner" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "safety-tips", label: "Safety Tips" },
  { id: "weekend-itinerary", label: "Weekend Itinerary" },
  { id: "transportation", label: "Transportation Guide" },
  { id: "where-to-stay", label: "Where to Stay" },
  { id: "faq", label: "FAQs" },
];

// ── Pro & Cons Data ────────────────────────────────────────────────────────

const prosConsData = {
  title: "Kerala Proposal Pros & Cons",
  pros: [
    "Incredible diversity — hills, backwaters, beaches, and wildlife in one state",
    "Year-round proposal destinations (different seasons suit different places)",
    "World-class luxury resorts with dedicated proposal packages",
    "Excellent food — Kerala cuisine is among India's best",
    "Safe and tourist-friendly with English-speaking locals",
    "Good infrastructure with three international airports",
    "Unique experiences like houseboats, tea plantations, and spice gardens",
    "Excellent Ayurvedic spas for pre/post-proposal relaxation",
  ],
  cons: [
    "Peak season (Dec-Feb) can be crowded at popular spots",
    "Monsoon (Jun-Aug) limits outdoor proposals",
    "Houseboats and premium resorts book out weeks in advance during peak season",
    "Some remote locations require long drives (4+ hours from airport)",
    "Hill stations can be misty/rainy with limited visibility",
    "Prices are higher during December and January",
  ],
};

// ── Decision Table Data ───────────────────────────────────────────────────

const decisionTable = [
  { preference: "Your partner loves...", recommendation: "Best Proposal Location", reason: "" },
  { preference: "Mountains & misty mornings", recommendation: "Munnar Tea Gardens", reason: "Rolling hills, cool climate, endless photo opportunities" },
  { preference: "Water & unique experiences", recommendation: "Alleppey Houseboat", reason: "Unmatched privacy, sunset backwaters, floating dinner" },
  { preference: "Beach & dramatic views", recommendation: "Varkala Cliff", reason: "Red cliffs, Arabian Sea, bohemian atmosphere" },
  { preference: "Luxury & pampering", recommendation: "Kumarakom Lake Resort", reason: "Private pool villas, world-class service, lake views" },
  { preference: "Adventure & nature", recommendation: "Chembra Peak / Thekkady", reason: "Heart-shaped lake trek, wildlife, bamboo rafting" },
  { preference: "History & culture", recommendation: "Fort Kochi / Bekal Fort", reason: "Colonial architecture, Chinese fishing nets, historic forts" },
  { preference: "Budget-friendly", recommendation: "Kovalam Beach / Ponmudi", reason: "Free beaches, affordable stays, natural beauty" },
  { preference: "Seclusion & privacy", recommendation: "Poovar Island / Munroe Island", reason: "Boat-access only, very few tourists, complete privacy" },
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
      sameAs: [
        "https://instagram.com/myloveverseofficial",
        "https://pinterest.com/myloveverseofficial",
        "https://facebook.com/myloveverse",
      ],
    },
    {
      "@type": "WebSite",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${CANONICAL_URL}#primaryimage`,
      url: HERO_IMAGE,
      width: 1200,
      height: 630,
      caption: "Kerala proposal ideas — romantic houseboat on backwaters at sunset in Kerala",
      description: "Kerala backwaters at sunset with a traditional houseboat — romantic proposal backdrop",
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading", "#time-heading"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "35 Best Kerala Proposal Ideas (2026): Houseboats, Beaches & Romantic Places",
      description:
        "Discover the best Kerala proposal ideas with romantic beaches, houseboats, hill stations, waterfalls, luxury resorts, planning tips, budgets, photographers, FAQs, and unforgettable places to propose.",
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
        { "@type": "ListItem", position: 3, name: "Kerala Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "35 Best Kerala Proposal Ideas (2026): Houseboats, Beaches & Romantic Places",
      description:
        "Discover the best Kerala proposal ideas with romantic beaches, houseboats, hill stations, waterfalls, luxury resorts, planning tips, budgets, photographers, FAQs, and unforgettable places to propose.",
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
        description: loc.whyChoose,
        url: `${CANONICAL_URL}#${loc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
      })),
    },
    {
      "@type": "CollectionPage",
      "@id": `${CANONICAL_URL}#collection`,
      url: CANONICAL_URL,
      name: "35 Best Kerala Proposal Ideas (2026): Houseboats, Beaches & Romantic Places",
      description:
        "Discover the best Kerala proposal ideas with romantic beaches, houseboats, hill stations, waterfalls, luxury resorts, planning tips, budgets, photographers, FAQs, and unforgettable places to propose.",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: proposalLocations.map((loc, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@type": "CreativeWork", name: loc.title, description: loc.whyChoose },
        })),
      },
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in Kerala",
      description: "A step-by-step guide to planning the perfect proposal in Kerala, from choosing the location to celebrating afterwards.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose Your Location", text: "Select from Kerala's diverse proposal settings — hill stations like Munnar, backwaters of Alleppey, beaches of Varkala, or luxury resorts in Kumarakom." },
        { "@type": "HowToStep", position: 2, name: "Pick the Best Time", text: "September to March offers the best weather. Plan for sunset (5:00-6:30 PM) for the most romantic light." },
        { "@type": "HowToStep", position: 3, name: "Book Accommodation", text: "Reserve your stay 4-6 weeks in advance during peak season. Choose a resort that offers proposal packages." },
        { "@type": "HowToStep", position: 4, name: "Arrange Special Touches", text: "Coordinate with the hotel or houseboat operator for flower decorations, a photographer, and a celebratory dinner." },
        { "@type": "HowToStep", position: 5, name: "Plan the Moment", text: "Choose the exact spot and time. Have a backup plan for weather. Keep the ring secure." },
        { "@type": "HowToStep", position: 6, name: "Celebrate", text: "Plan a post-proposal celebration — a romantic dinner, a boat ride, or a quiet evening at your resort." },
      ],
    },
    {
      "@type": "TouristDestination",
      name: "Kerala",
      description: "Kerala, known as 'God's Own Country,' is one of India's most romantic destinations with hill stations, backwaters, beaches, and luxury resorts perfect for proposals.",
      touristType: "Romantic Couples",
      includesAttraction: [
        { "@type": "TouristAttraction", name: "Munnar Tea Plantations" },
        { "@type": "TouristAttraction", name: "Alleppey Backwaters" },
        { "@type": "TouristAttraction", name: "Varkala Beach" },
        { "@type": "TouristAttraction", name: "Kovalam Beach" },
        { "@type": "TouristAttraction", name: "Fort Kochi" },
        { "@type": "TouristAttraction", name: "Athirapally Falls" },
        { "@type": "TouristAttraction", name: "Thekkady" },
        { "@type": "TouristAttraction", name: "Wayanad" },
        { "@type": "TouristAttraction", name: "Bekal Fort" },
        { "@type": "TouristAttraction", name: "Kumarakom" },
      ],
    },
  ],
};

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "hill-station", label: "Hill Stations" },
  { id: "backwater", label: "Backwaters & Houseboats" },
  { id: "beach", label: "Beaches" },
  { id: "waterfall", label: "Waterfalls" },
  { id: "historic", label: "Forts & Historic" },
  { id: "nature", label: "Wildlife & Nature" },
  { id: "luxury", label: "Luxury Resorts" },
  { id: "unique", label: "Unique Experiences" },
];

// ── Helper: get locations by category ─────────────────────────────────────

function getLocationsByCategory(categoryId: string): ProposalLocation[] {
  const categoryMap: Record<string, string[]> = {
    "hill-station": ["Hill Station"],
    backwater: ["Backwater"],
    beach: ["Beach"],
    waterfall: ["Waterfall"],
    historic: ["Historic"],
    nature: ["Nature"],
    luxury: ["Luxury Resort"],
    unique: ["Unique"],
  };
  const categories = categoryMap[categoryId] || [];
  return proposalLocations.filter((loc) => categories.includes(loc.category));
}

// ── Component ──────────────────────────────────────────────────────────────

export default function KeralaProposalIdeasPage() {
  return (
    <>
      <Script id="kerala-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="min-h-screen bg-white" aria-label="Kerala Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage
            src={HERO_IMAGE}
            alt="Kerala backwaters at sunset with traditional houseboat — romantic proposal destination"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          />
          <span className="sr-only" role="img" aria-label="Kerala backwaters at sunset with houseboat and palm trees — romantic proposal backdrop" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-1">
              <p className="text-[10px] text-white/40 text-right">Kerala backwaters at sunset — romantic proposal backdrop</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span>Kerala</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  {READING_TIME} min read
                </span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                Best Kerala Proposal Ideas
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From misty tea plantations and serene backwaters to dramatic cliffs and luxury houseboats — your perfect Kerala proposal starts here.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-[12px] text-white/50">
                <span className="flex items-center gap-1.5">
                  <User size={12} aria-hidden="true" />
                  LoveVerse Editorial Team
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} aria-hidden="true" />
                  Published July 25, 2026
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield size={12} aria-hidden="true" />
                  Reviewed July 25, 2026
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
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B76E79] mb-4">On This Page</p>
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
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Quick Answer</p>
                <h2 id="qa-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  What Are the Best Kerala Proposal Ideas?
                </h2>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Kerala proposal ideas</strong> combine stunning natural beauty with thoughtful planning. For a <strong>romantic hill station proposal</strong>, Munnar's tea plantations at sunrise or Kolukkumalai above the clouds are unforgettable. <strong>Backwater proposals</strong> on an Alleppey houseboat at sunset offer complete privacy and romance. <strong>Beach proposals</strong> at Varkala Cliff or Poovar Island provide dramatic ocean views. <strong>Luxury proposals</strong> shine at Kumarakom Lake Resort or Taj Bekal. <strong>Adventure proposals</strong> include a bamboo raft on Periyar Lake or a trek to Chembra Peak's heart-shaped lake. The best time is September to March for perfect weather, but monsoon offers lush landscapes and great deals.
                  </p>
                </div>
              </section>

              {/* ===== CTR / TRUST BAR ===== */}
              <section className="mt-16" aria-label="Quick overview">
                <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="flex items-center gap-1 text-[13px] text-amber-500" aria-label="5 out of 5 stars">{'\u2605'.repeat(5)}</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">Updated 2026</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">35 Handpicked Places</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-green-600 font-medium">Budget ₹0–₹50,000+</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Planning Guide", "Photo Tips", "Local Secrets", "Free Checklist", "Proposal Planner"].map((tag) => (
                      <span key={tag} className="rounded-full border border-[#B76E79]/20 bg-white px-4 py-1.5 text-[11px] font-medium text-[#B76E79]">{tag}</span>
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
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Quick Facts</p>
                <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kerala Proposal at a Glance
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Kerala proposal quick facts">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Hill Station</td><td className="py-3 pr-4 font-medium text-[#171717]">Munnar Tea Gardens</td><td className="py-3 pr-4 text-[#4a4a4a]">Free - ₹1,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunrise</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Backwater</td><td className="py-3 pr-4 font-medium text-[#171717]">Alleppey Houseboat</td><td className="py-3 pr-4 text-[#4a4a4a]">₹6,000-15,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Beach</td><td className="py-3 pr-4 font-medium text-[#171717]">Varkala Cliff</td><td className="py-3 pr-4 text-[#4a4a4a]">Free - ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">5:00-6:30 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Luxury</td><td className="py-3 pr-4 font-medium text-[#171717]">Kumarakom Lake Resort</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Waterfall</td><td className="py-3 pr-4 font-medium text-[#171717]">Athirapally Falls</td><td className="py-3 pr-4 text-[#4a4a4a]">₹500-1,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Oct-Feb</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Unique</td><td className="py-3 pr-4 font-medium text-[#171717]">Chembra Peak Lake</td><td className="py-3 pr-4 text-[#4a4a4a]">₹500-1,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Oct-Feb</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Historic</td><td className="py-3 pr-4 font-medium text-[#171717]">Bekal Fort</td><td className="py-3 pr-4 text-[#4a4a4a]">₹500-1,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Season</td><td className="py-3 pr-4 font-medium text-[#171717]">Sep-Mar</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak rates</td><td className="py-3 pr-4 text-[#4a4a4a]">22-32°C</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== EDITOR'S PICKS ===== */}
              <section id="editors-picks" className="mt-16 scroll-mt-24" aria-labelledby="picks-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Editor's Choice</p>
                <h2 id="picks-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Top Kerala Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's handpicked selections for the most romantic, memorable, and photogenic proposal spots in Kerala.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {editorPicks.map((pick, idx) => (
                    <div key={idx} className="group relative rounded-xl border border-[#B76E79]/20 bg-white p-6 transition-all duration-300 hover:border-[#B76E79]/40 hover:shadow-lg">
                      <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#B76E79] text-[11px] font-bold text-white shadow-md">{idx + 1}</div>
                      <Star size={18} className="text-[#B76E79] mb-3" aria-hidden="true" />
                      <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{pick.title}</h3>
                      <p className="mt-2 text-[12px] text-[#B76E79]/70 font-medium">{pick.location}</p>
                      <p className="mt-3 text-[13px] leading-[1.7] text-[#4a4a4a] line-clamp-3">{pick.whyChoose}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#B76E79]/10 px-3 py-1 text-[11px] font-medium text-[#B76E79]">{pick.budgetLabel}</span>
                        <span className="rounded-full bg-[#B76E79]/10 px-3 py-1 text-[11px] font-medium text-[#B76E79]">{pick.proposalDifficulty}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== COMPARISON TABLE ===== */}
              <section id="comparison-table" className="mt-16 scroll-mt-24" aria-labelledby="comparison-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Comparison</p>
                <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kerala Proposal Locations Compared
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">Compare the top Kerala proposal spots across key factors to find your perfect match.</p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]" role="table" aria-label="Kerala proposal location comparison">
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
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Munnar Tea Gardens</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Sep-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Alleppey Houseboat</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Med-High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Sep-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Varkala Cliff</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Sep-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Kumarakom Lake Resort</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Year-round</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Poovar Island</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Empty</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Sep-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Athirapally Falls</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Bekal Fort</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Mar</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Chembra Peak</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Oct-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== PROS & CONS ===== */}
              <section id="pros-cons" className="mt-16 scroll-mt-24" aria-labelledby="pros-cons-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Pros & Cons</p>
                <h2 id="pros-cons-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kerala Proposal: Pros & Cons
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="text-[18px] font-bold text-green-800 mb-4 flex items-center gap-2">
                      <span className="text-[22px]" aria-hidden="true">✓</span> Pros
                    </h3>
                    <ul className="space-y-2.5">
                      {prosConsData.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[13px] leading-[1.6] text-green-700">
                          <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                    <h3 className="text-[18px] font-bold text-red-800 mb-4 flex items-center gap-2">
                      <span className="text-[22px]" aria-hidden="true">✗</span> Cons
                    </h3>
                    <ul className="space-y-2.5">
                      {prosConsData.cons.map((con, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[13px] leading-[1.6] text-red-700">
                          <span className="mt-0.5 shrink-0 text-red-400 text-[14px]" aria-hidden="true">•</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== DECISION TABLE ===== */}
              <section id="decision-table" className="mt-16 scroll-mt-24" aria-labelledby="decision-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Decision Guide</p>
                <h2 id="decision-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Which Kerala Proposal Is Right for You?
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">Use this quick decision guide to find your perfect Kerala proposal location based on your partner's preferences.</p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Kerala proposal decision guide">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">If Your Partner Loves...</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Why</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      {decisionTable.slice(1).map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-3 pr-4 font-medium text-[#171717]">{row.preference}</td>
                          <td className="py-3 pr-4 text-[#B76E79] font-medium">{row.recommendation}</td>
                          <td className="py-3 pr-4 text-[#4a4a4a]">{row.reason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== WHY KERALA ===== */}
              <section id="why-kerala" className="mt-16 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Why Kerala</p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Kerala Is One of India's Most Romantic Proposal Destinations
                </h2>
                <div className="mt-8 space-y-6 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Kerala, known as "God's Own Country," is India's most diverse romantic destination. From the misty tea plantations of Munnar to the serene backwaters of Alleppey, from the dramatic cliffs of Varkala to the wildlife-rich forests of Thekkady — Kerala offers an incredible variety of proposal settings. Whether you're looking for a <strong>romantic hill station proposal</strong> surrounded by rolling tea gardens, a <strong>houseboat proposal</strong> gliding through palm-fringed canals, a <strong>beach proposal</strong> at a dramatic cliff-top, or a <strong>luxury resort proposal</strong> with world-class service, Kerala has it all.
                  </p>
                  <p>
                    What makes Kerala truly special is the combination of natural beauty, warm hospitality, and incredible food. The state's tourism infrastructure is excellent, with luxury resorts, boutique homestays, and world-class Ayurvedic spas. Kerala is also incredibly accessible — three international airports connect it to major Indian cities and international destinations. The local cuisine — fresh seafood, coconut-based curries, and traditional Kerala sadya — adds a delicious dimension to your proposal celebration. And the Kerala spirit of hospitality means everyone from houseboat captains to five-star hotel managers will go out of their way to make your proposal special.
                  </p>
                </div>
              </section>

              {/* ===== BEST TIME ===== */}
              <section id="best-time" className="mt-16 scroll-mt-24" aria-labelledby="time-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Best Time</p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Best Time to Propose in Kerala
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <h3 className="text-[15px] font-bold text-green-800">Peak Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">September to March</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">Perfect weather (22-32°C), clear skies. Best for outdoor and backwater proposals. Book 4-6 weeks ahead.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <h3 className="text-[15px] font-bold text-amber-800">Shoulder Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-amber-700">April & August</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Good weather in hill stations, fewer crowds, better deals. Ideal for good conditions without peak prices.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <h3 className="text-[15px] font-bold text-orange-800">Summer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-orange-700">April to May</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">Hot in plains (30-38°C), pleasant in hill stations. Great hotel deals. Best for Munnar and Wayanad proposals.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <h3 className="text-[15px] font-bold text-blue-800">Monsoon</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-blue-700">June to August</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Lush landscapes, powerful waterfalls, up to 40% off rates. Perfect for cozy resort proposals. Have a backup indoor plan.</p>
                  </div>
                </div>

                {/* Month by Month Guide */}
                <div className="mt-8 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                  <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717] mb-4">Month-by-Month Weather Guide</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] border-collapse text-left text-[12px]" role="table" aria-label="Kerala month-by-month weather guide">
                      <thead>
                        <tr className="border-b-2 border-[#B76E79]/20">
                          <th className="py-2 pr-3 font-bold text-[#171717]" scope="col">Month</th>
                          <th className="py-2 pr-3 font-bold text-[#171717]" scope="col">Temp (°C)</th>
                          <th className="py-2 pr-3 font-bold text-[#171717]" scope="col">Rainfall</th>
                          <th className="py-2 pr-3 font-bold text-[#171717]" scope="col">Crowds</th>
                          <th className="py-2 pr-3 font-bold text-[#171717]" scope="col">Hotel Rates</th>
                          <th className="py-2 pr-3 font-bold text-[#171717]" scope="col">Best For</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#171717]/5">
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Jan</td><td className="py-2 pr-3 text-[#4a4a4a]">22-30</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Very High</td><td className="py-2 pr-3 text-[#4a4a4a]">Peak</td><td className="py-2 pr-3 text-[#4a4a4a]">All destinations</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Feb</td><td className="py-2 pr-3 text-[#4a4a4a]">22-31</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">High</td><td className="py-2 pr-3 text-[#4a4a4a]">Peak</td><td className="py-2 pr-3 text-[#4a4a4a]">All destinations</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Mar</td><td className="py-2 pr-3 text-[#4a4a4a]">24-33</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Medium</td><td className="py-2 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-2 pr-3 text-[#4a4a4a]">Hill stations, backwaters</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Apr</td><td className="py-2 pr-3 text-[#4a4a4a]">26-35</td><td className="py-2 pr-3 text-[#4a4a4a]">Low-Medium</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Discounted</td><td className="py-2 pr-3 text-[#4a4a4a]">Munnar, Wayanad</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">May</td><td className="py-2 pr-3 text-[#4a4a4a]">26-36</td><td className="py-2 pr-3 text-[#4a4a4a]">Medium</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Discounted</td><td className="py-2 pr-3 text-[#4a4a4a]">Hill stations</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Jun</td><td className="py-2 pr-3 text-[#4a4a4a]">24-32</td><td className="py-2 pr-3 text-[#4a4a4a]">Very High</td><td className="py-2 pr-3 text-[#4a4a4a]">Very Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Resort proposals</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Jul</td><td className="py-2 pr-3 text-[#4a4a4a]">23-31</td><td className="py-2 pr-3 text-[#4a4a4a]">Very High</td><td className="py-2 pr-3 text-[#4a4a4a]">Very Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Resort proposals, waterfalls</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Aug</td><td className="py-2 pr-3 text-[#4a4a4a]">23-31</td><td className="py-2 pr-3 text-[#4a4a4a]">High</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Resort proposals, waterfalls</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Sep</td><td className="py-2 pr-3 text-[#4a4a4a]">23-32</td><td className="py-2 pr-3 text-[#4a4a4a]">Medium</td><td className="py-2 pr-3 text-[#4a4a4a]">Low-Medium</td><td className="py-2 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-2 pr-3 text-[#4a4a4a]">All destinations</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Oct</td><td className="py-2 pr-3 text-[#4a4a4a]">23-32</td><td className="py-2 pr-3 text-[#4a4a4a]">Low-Medium</td><td className="py-2 pr-3 text-[#4a4a4a]">Medium</td><td className="py-2 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-2 pr-3 text-[#4a4a4a]">All destinations</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Nov</td><td className="py-2 pr-3 text-[#4a4a4a]">22-31</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">High</td><td className="py-2 pr-3 text-[#4a4a4a]">High</td><td className="py-2 pr-3 text-[#4a4a4a]">All destinations</td></tr>
                        <tr><td className="py-2 pr-3 font-medium text-[#171717]">Dec</td><td className="py-2 pr-3 text-[#4a4a4a]">22-30</td><td className="py-2 pr-3 text-[#4a4a4a]">Low</td><td className="py-2 pr-3 text-[#4a4a4a]">Very High</td><td className="py-2 pr-3 text-[#4a4a4a]">Peak</td><td className="py-2 pr-3 text-[#4a4a4a]">All destinations</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Sunrise vs Sunset */}
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <h3 className="text-[15px] font-bold text-amber-800 flex items-center gap-2">
                      <Sun size={16} aria-hidden="true" />
                      Sunrise Proposals
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-amber-700">Best for hill stations like Munnar and Kolukkumalai. Sunrise is around 6:00-6:30 AM. The early morning mist creates a dreamy, ethereal atmosphere. Fewer crowds mean more privacy. The golden morning light is perfect for photography.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <h3 className="text-[15px] font-bold text-orange-800 flex items-center gap-2">
                      <Sun size={16} aria-hidden="true" />
                      Sunset Proposals
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-orange-700">Best for beaches, backwaters, and forts. Sunset is around 5:45-6:15 PM in winter and 6:15-6:45 PM in summer. The warm golden light creates a romantic glow. Perfect for houseboat, Varkala Cliff, and Bekal Fort proposals.</p>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Pro Tip:</strong> For the best proposal light in Kerala, plan your moment 20-30 minutes before actual sunset or 15-20 minutes after sunrise. Weekdays are significantly less crowded at all popular spots. In hill stations, the early morning mist (6:00-8:00 AM) creates the most romantic atmosphere.
                  </p>
                </div>
              </section>

              {/* ===== BUDGET GUIDE ===== */}
              <section id="budget-guide" className="mt-24 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Budget Guide</p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kerala Proposal Budget Guide
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">Kerala offers proposal options for every budget. Here's what you can expect to spend.</p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Kerala proposal budget guide">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget Level</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Cost Range</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">What's Included</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Budget</td><td className="py-3 pr-4 text-[#4a4a4a]">Under ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Public beach, ring, flowers, picnic</td><td className="py-3 pr-4 text-[#4a4a4a]">Varkala, Kovalam, Munnar walks</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">₹2,000-5,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Beach shack dinner, cake, basic setup</td><td className="py-3 pr-4 text-[#4a4a4a]">Beach shacks, day houseboat</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">₹5,000-15,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Overnight houseboat, restaurant dinner, photographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Alleppey houseboat, resort dinner</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">High</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Private dinner, resort package, videographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Kumarakom Resort, Taj Bekal</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Luxury</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50,000+</td><td className="py-3 pr-4 text-[#4a4a4a]">Full destination proposal, flights, 3-4 day stay</td><td className="py-3 pr-4 text-[#4a4a4a]">Complete Kerala experience</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="text-[15px] font-bold text-green-800 mb-3">Budget Tips</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" /> Visit in shoulder season (Apr or Aug) for lower rates</li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" /> Public beaches and tea garden walks are free</li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" /> Day houseboat rides (₹2,000-5,000) are cheaper than overnight</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
                    <h3 className="text-[15px] font-bold text-amber-800 mb-3">Luxury Budget</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" /> Kumarakom Lake Resort package: ₹20,000-50,000</li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" /> Taj Bekal 'Romantic Escape': ₹18,000-45,000</li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" /> Luxury houseboat with private chef: ₹10,000-25,000</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== 35 PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">The Complete List</p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  35 Best Kerala Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Explore our curated selection of 35 Kerala proposal locations, organised by category. Each includes planning tips, budget information, and photography advice.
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
                                <span className="shrink-0 rounded-full bg-[#B76E79]/10 px-3 py-1 text-[10px] font-semibold text-[#B76E79]">Editor's Pick</span>
                              )}
                            </div>
                            <p className="mt-2 text-[12px] text-[#B76E79]/70 font-medium flex items-center gap-1.5">
                              <MapPin size={12} aria-hidden="true" />
                              {loc.location}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.budgetLabel}</span>
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.proposalDifficulty}</span>
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.privacy}</span>
                            </div>
                            <p className="mt-4 text-[13px] leading-[1.8] text-[#4a4a4a]">{loc.whyChoose}</p>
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
                              <p className="text-[12px] leading-[1.6] text-[#4a4a4a]">{loc.photography}</p>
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

              {/* ===== PHOTOGRAPHY TIPS ===== */}
              <section id="photography-tips" className="mt-24 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Photography Tips</p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kerala Proposal Photography Guide
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">Capture your proposal perfectly with these photography tips for Kerala's unique settings.</p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Golden Hour Magic</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Golden hour (just after sunrise and before sunset) provides the most flattering natural light. In Kerala, the morning golden hour (6:00-7:30 AM) is perfect for hill station proposals, while the evening golden hour (5:00-6:30 PM) is ideal for backwaters and beaches. Position yourselves with the light behind you for a beautiful rim light effect.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Hiring a Photographer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Hire a local Kerala photographer who knows the best spots and lighting conditions. A hidden photographer with a zoom lens (70-200mm) can capture the surprise moment without being noticed. Budget ₹5,000-15,000 for a professional proposal photography package. Many offer ring-holding services and can help coordinate the perfect moment.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Smartphone Tips</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Modern smartphones with portrait mode can capture beautiful proposal photos in well-lit settings. Use burst mode to capture the exact moment. Clean your lens beforehand — humidity can leave a residue. Carry a portable tripod for stable video. Consider using a friend as a 'tourist taking photos' to capture the moment naturally.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Drone Photography</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Drone footage adds a spectacular dimension to proposal photos. Kerala's tea plantations, backwaters, and beaches look stunning from above. However, drone use requires DGCA permission. Flying near airports, wildlife sanctuaries, and military installations is prohibited. Many professional photographers in Kerala have the necessary permits. Check current regulations before planning drone photography.</p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Photography Tip:</strong> For the most dramatic Kerala proposal photos, position yourselves at Varkala Cliff or an Alleppey houseboat 30 minutes before sunset. The golden light combined with the Kerala landscape creates magazine-worthy images. Have your photographer scout the location at the same time of day beforehand.
                  </p>
                </div>
              </section>

              {/* ===== PROPOSAL PLANNER ===== */}
              <section id="proposal-planner" className="mt-24 scroll-mt-24" aria-labelledby="planner-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Proposal Planner</p>
                <h2 id="planner-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Complete Kerala Proposal Planner
                </h2>

                {/* Timeline */}
                <div className="mt-8 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                  <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717] mb-4">Proposal Timeline</h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B76E79] text-[12px] font-bold text-white">1</div>
                        <div className="mt-1 h-full w-0.5 bg-[#B76E79]/20" />
                      </div>
                      <div className="pb-6">
                        <p className="text-[14px] font-bold text-[#171717]">4-6 Weeks Before: Choose Your Location</p>
                        <p className="mt-1 text-[12px] leading-[1.6] text-[#4a4a4a]">Research and select your Kerala proposal location. Consider your partner's preferences — hills, backwaters, beaches, or luxury resorts. Book accommodation and any special arrangements.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B76E79] text-[12px] font-bold text-white">2</div>
                        <div className="mt-1 h-full w-0.5 bg-[#B76E79]/20" />
                      </div>
                      <div className="pb-6">
                        <p className="text-[14px] font-bold text-[#171717]">3-4 Weeks Before: Book Services</p>
                        <p className="mt-1 text-[12px] leading-[1.6] text-[#4a4a4a]">Book flights/trains, resort, houseboat (if applicable), and photographer. Contact the hotel concierge about proposal packages. Reserve a table at a celebratory restaurant.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B76E79] text-[12px] font-bold text-white">3</div>
                        <div className="mt-1 h-full w-0.5 bg-[#B76E79]/20" />
                      </div>
                      <div className="pb-6">
                        <p className="text-[14px] font-bold text-[#171717]">1-2 Weeks Before: Finalise Details</p>
                        <p className="mt-1 text-[12px] leading-[1.6] text-[#4a4a4a]">Confirm all bookings. Check weather forecast. Plan your proposal speech (no more than 2-3 minutes). Pack the ring in your carry-on. Inform staff at your venue about your plan.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B76E79] text-[12px] font-bold text-white">4</div>
                      </div>
                      <div className="pb-6">
                        <p className="text-[14px] font-bold text-[#171717]">The Day Of: Relax and Enjoy</p>
                        <p className="mt-1 text-[12px] leading-[1.6] text-[#4a4a4a]">Arrive at your chosen spot 30 minutes early. Take deep breaths. When the moment feels right, get down on one knee and speak from the heart. After she says yes, enjoy your celebratory dinner or houseboat cruise.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Packing Checklist */}
                <div className="mt-8 rounded-xl border border-[#171717]/10 p-6">
                  <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717] mb-4">Packing Checklist</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <ul className="space-y-2">
                      {["✓ The engagement ring (carry-on!)", "✓ Light cotton clothes for daytime", "✓ Light jacket/sweater for hill stations", "✓ Comfortable walking shoes", "✓ Insect repellent and sunscreen", "✓ Swimwear for beach resorts", "✓ Umbrella (especially in monsoon)", "✓ Camera with extra batteries"].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                          <CheckCircle size={12} className="shrink-0 text-green-500" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-2">
                      {["✓ Portable phone charger", "✓ Waterproof bag for electronics", "✓ Sunglasses and hat", "✓ Reusable water bottle", "✓ Small first-aid kit", "✓ Emergency contacts (hotel, taxi)", "✓ Reservation confirmations", "✓ Post-proposal celebration outfit"].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                          <CheckCircle size={12} className="shrink-0 text-green-500" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== MISTAKES ===== */}
              <section id="mistakes" className="mt-24 scroll-mt-24" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Mistakes to Avoid</p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Common Kerala Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Munnar's popular spots on weekends", fix: "Tea gardens and viewpoints get packed on weekends. Visit on a Tuesday or Wednesday for a peaceful, crowd-free experience with better photo opportunities." },
                    { mistake: "Not booking a houseboat in advance during peak season", fix: "Premium houseboats in Alleppey book out 2-3 weeks in advance during peak season (December-February). Book early to secure the best boat with an open deck." },
                    { mistake: "Choosing a restaurant without advance notice", fix: "Always call 3-5 days ahead. The staff can arrange special seating, dessert surprises, and coordinate with your photographer." },
                    { mistake: "Forgetting about monsoon season in hill stations", fix: "June-September brings heavy rain to Munnar and Wayanad. Always have a backup indoor plan and check the weekly forecast." },
                    { mistake: "Ignoring the sunset timing", fix: "Kerala sunset varies from 5:45 PM (winter) to 6:45 PM (summer). Check exact timings and arrive 30-45 minutes early for the best light." },
                    { mistake: "Not having post-proposal plans", fix: "Plan where you'll go after — a celebratory dinner, a houseboat cruise, or a romantic walk. The moment shouldn't end awkwardly with no plan." },
                  ].map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-[#B76E79]/10 p-5">
                      <p className="text-[13px] font-bold text-[#171717] mb-1">
                        <span className="text-[#B76E79]">Mistake {idx + 1}:</span> {item.mistake}
                      </p>
                      <p className="text-[13px] leading-[1.6] text-[#4a4a4a]"><strong>Fix:</strong> {item.fix}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== SAFETY TIPS ===== */}
              <section id="safety-tips" className="mt-24 scroll-mt-24" aria-labelledby="safety-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Safety Tips</p>
                <h2 id="safety-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Safety Tips for Your Kerala Proposal
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Weather Safety</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Check the weather forecast daily during monsoon season. Avoid trekking to Chembra Peak or Silent Valley if heavy rain is forecast. In hill stations, carry warm clothing as temperatures can drop to 10°C at dawn.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Ring Safety</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Always keep the ring in your carry-on luggage. Never pack it in checked baggage. Use a secure, waterproof container. Consider ring insurance for expensive rings. Have a backup plan if the ring is lost or damaged.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Travel Safety</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Kerala is very safe for tourists, but take standard precautions. Keep digital copies of important documents. Share your itinerary with family. Use registered taxi services. Save emergency contacts including your hotel and local police.</p>
                  </div>
                </div>
              </section>

              {/* ===== WEEKEND ITINERARY ===== */}
              <section id="weekend-itinerary" className="mt-24 scroll-mt-24" aria-labelledby="itinerary-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Weekend Itinerary</p>
                <h2 id="itinerary-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  3-Day Kerala Proposal Weekend Itinerary
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A perfect weekend combining Munnar's tea gardens and Alleppey's backwaters — the two most romantic destinations in Kerala.
                </p>
                <div className="mt-8 space-y-6">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Day 1: Arrive in Munnar</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Fly into Cochin International Airport. Private taxi to Munnar (4 hours). Check into Windermere Estate or a plantation resort. Evening walk through tea gardens. Dinner at the resort with valley views.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Day 2: Morning Proposal + Drive to Alleppey</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Sunrise proposal at Kolukkumalai or Munnar tea gardens (5:30-7:00 AM). Breakfast at the resort. Drive to Alleppey (3.5 hours). Board a luxury houseboat by 3:00 PM. Sunset proposal on the houseboat deck (5:00-6:30 PM). Candlelit dinner on the houseboat.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Day 3: Backwater Morning + Depart</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Breakfast on the houseboat. Morning cruise through narrow canals. Disembark by 10:00 AM. Visit Fort Kochi for lunch (1.5 hours from Alleppey). Explore Chinese fishing nets and colonial streets. Evening flight from Cochin International Airport.</p>
                  </div>
                </div>
              </section>

              {/* ===== TRANSPORTATION ===== */}
              <section id="transportation" className="mt-24 scroll-mt-24" aria-labelledby="transport-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Transportation</p>
                <h2 id="transport-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Getting to and Around Kerala
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Nearby Airports</h3>
                    <ul className="mt-3 space-y-2">
                      <li className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><span className="font-medium text-[#171717]">Cochin International (COK):</span> Best for Munnar, Alleppey, Kumarakom, Thekkady. 45 min from Kochi, 4 hrs from Munnar.</li>
                      <li className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><span className="font-medium text-[#171717]">Trivandrum International (TRV):</span> Best for Kovalam, Varkala, Poovar, Ponmudi. 30 min from Kovalam, 1 hr from Varkala.</li>
                      <li className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><span className="font-medium text-[#171717]">Calicut International (CCJ):</span> Best for Wayanad, Kozhikode, Bekal. 2 hrs from Wayanad, 1 hr from Kozhikode.</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Getting Around</h3>
                    <ul className="mt-3 space-y-2">
                      <li className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><span className="font-medium text-[#171717]">Private Car & Driver:</span> ₹2,000-3,500/day plus fuel. Most convenient for couples. Your driver can be your local guide too.</li>
                      <li className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><span className="font-medium text-[#171717]">Train:</span> Kerala's railway network is excellent. Major stations: Ernakulam, Alappuzha, Trivandrum, Kozhikode.</li>
                      <li className="flex items-start gap-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><span className="font-medium text-[#171717]">Uber/Ola:</span> Available in Kochi, Trivandrum, and Kozhikode. Good for shorter trips within cities.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== WHERE TO STAY ===== */}
              <section id="where-to-stay" className="mt-24 scroll-mt-24" aria-labelledby="stay-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Where to Stay</p>
                <h2 id="stay-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Where to Stay for Your Kerala Proposal
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Munnar</h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><strong>Luxury:</strong> Windermere Estate, The Tall Trees Resort<br /><strong>Mid-Range:</strong> Silver Tips, Munnar Tea Country Resort<br /><strong>Budget:</strong> Zostel Munnar, Munnar Tourist Home</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Alleppey</h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><strong>Luxury:</strong> Kumarakom Lake Resort, The Zuri Kumarakom<br /><strong>Mid-Range:</strong> Palm Grove Lake Resort, Alleppey Prince<br /><strong>Budget:</strong> Lake Palace Residency, Tharavad Heritage</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Varkala/Kovalam</h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><strong>Luxury:</strong> The Gateway Hotel Varkala, Uday Samudra<br /><strong>Mid-Range:</strong> Clafouti Beach Resort, Deshadan Cliff<br /><strong>Budget:</strong> Shiva Garden, Rock-N-Roll Beach Resort</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Wayanad</h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><strong>Luxury:</strong> Vythiri Village Resort, Windflower Resort<br /><strong>Mid-Range:</strong> Wayanad Silverwoods, Pepper Vine<br /><strong>Budget:</strong> Wayanad Resort, Greenwood Resort</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Thekkady</h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><strong>Luxury:</strong> Spice Village, Thekkady Woods<br /><strong>Mid-Range:</strong> Greenwoods Resort, Elephant Court<br /><strong>Budget:</strong> Periyar House, Lake Palace</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Kochi/Fort Kochi</h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-[#4a4a4a]"><strong>Luxury:</strong> Bolgatty Palace, Taj Malabar<br /><strong>Mid-Range:</strong> Old Lighthouse Bristow, Forte Kochi<br /><strong>Budget:</strong> Zostel Kochi, Marco Polo Hotel</p>
                  </div>
                </div>
              </section>

              {/* ===== FAQ ===== */}
              <section id="faq" className="mt-24 scroll-mt-24" aria-labelledby="faq-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Frequently Asked Questions</p>
                <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Everything About <strong>Kerala Proposal Ideas</strong>
                </h2>
                <div className="mt-10 space-y-4">
                  {faqItems.map((faq) => (
                    <details key={faq.question} className="group border-b border-[#171717]/10 pb-4">
                      <summary className="flex cursor-pointer items-center justify-between py-3 text-[15px] font-medium text-[#171717] marker:hidden">
                        {faq.question}
                        <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                      </summary>
                      <div className="mt-2 text-[14px] leading-[1.9] text-[#4a4a4a]">{faq.answer}</div>
                    </details>
                  ))}
                </div>
              </section>

              {/* ===== RELATED GUIDES ===== */}
              <section id="related" className="mt-24 scroll-mt-24" aria-labelledby="related-heading">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Related Guides</p>
                  <h2 id="related-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                    More LoveVerse Guides for Your Proposal
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                    Planning a proposal involves more than just choosing a location. Find the perfect words, gifts, and ideas to complement your Kerala proposal plan.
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
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">How We Research</p>
                  <h2 id="trust-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                    Our Approach to Quality Content
                  </h2>
                </div>
                <div className="mt-10 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Star size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Thorough Research</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Our editorial team researches each Kerala proposal location using official tourism information from Kerala Tourism, local travel resources, and verified user experiences.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Locally Informed</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Location details are compiled from official sources, Kerala Tourism Board, and community knowledge. We continuously update our information as venues and prices change.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Shield size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Genuinely Helpful</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Every tip, budget estimate, and planning suggestion is designed to help you plan a successful proposal. We focus on practical, actionable advice you can use immediately.</p>
                  </div>
                </div>
                <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Our editorial process:</strong> Every guide on LoveVerse is researched, written and fact-checked by our editorial team. We use official tourism information, local resources, and community knowledge to ensure our advice is accurate and helpful. Budget figures are estimates and may vary. All location information was verified as of July 2026.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                  <Shield size={12} aria-hidden="true" />
                  <span>Updated by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 25, 2026</span>
                  <span className="mx-2">|</span>
                  <span>Sources: Kerala Tourism Board, local travel resources, community insights</span>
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
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Your Love Story Starts Here</p>
            <h2 id="footer-cta-heading" className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              Ready to Plan Your
              <span className="block italic text-[#B76E79]">Kerala Proposal?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From Munnar tea gardens to Alleppey houseboats, Varkala cliffs to Kumarakom luxury — choose your perfect spot, plan the details, and create a Kerala proposal they'll remember forever.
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