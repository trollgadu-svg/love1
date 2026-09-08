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
  Flower2,
  Trees,
  Thermometer,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "ooty-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783580575/resized_gigin-krishnan-qHj0sGMZJF0-unsplash_egroy5.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 15;

// ── Viewport ────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#B76E79",
};

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Best Ooty Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
  description:
    "Plan the perfect Ooty proposal with misty tea gardens, Nilgiri mountain views, luxury resorts at The Savoy, Avalanche Lake serenity, proposal photography tips, budgets, best seasons, and a complete planning guide for the Queen of Hills.",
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
    title: "Best Ooty Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
    description:
      "Plan the perfect Ooty proposal with misty tea gardens, Nilgiri mountain views, luxury resorts at The Savoy, Avalanche Lake serenity, proposal photography tips, budgets, best seasons, and a complete planning guide for the Queen of Hills.",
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
        alt: "Ooty Nilgiri Mountains with sprawling tea gardens, morning mist, and a serene lake — dream proposal destination in Tamil Nadu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Ooty Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
    description:
      "Plan the perfect Ooty proposal with misty tea gardens, Nilgiri mountain views, luxury resorts at The Savoy, Avalanche Lake serenity, proposal photography tips, budgets, best seasons, and a complete planning guide.",
    images: [HERO_IMAGE],
  },
  other: { "theme-color": "#B76E79" },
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
    question: "What is the most romantic place to propose in Ooty?",
    answer:
      "The Nilgiri Tea Estates offer the most iconic Ooty proposal setting — endless rolling green tea bushes against the misty Nilgiri mountains create a backdrop straight out of a romance film. Avalanche Lake provides serene, secluded beauty with emerald waters surrounded by shola forests. The Government Botanical Garden with its 150-year-old flowering trees and the Italian-style garden offers a vibrant, colourful setting. For luxury proposals, The Savoy by IHCL's manicured lawns or Sterling Ooty's valley-facing terraces provide elegant settings. Your choice depends on whether your partner loves nature, luxury, or garden romance.",
  },
  {
    question: "Which luxury hotel in Ooty offers the best proposal experience?",
    answer:
      "The Savoy by IHCL offers the ultimate luxury Ooty proposal with its heritage charm, manicured gardens, and personalised proposal packages starting at ₹50,000. Sterling Ooty Fern Hill provides stunning valley views with dedicated proposal coordination and private dinner setups. Club Mahindra Derbeg offers cottage-style luxury with forest-facing decks. Destiny Farm Stay provides a unique farm-to-table luxury experience. WelcomHeritage Earl's Secret offers colonial-era charm with private garden proposals. Most luxury properties can arrange flower decorations, photographer coordination, private dinners, and cake cutting as part of the proposal package.",
  },
  {
    question: "What is the best time of year to propose in Ooty?",
    answer:
      "October to June is the best period for an Ooty proposal. March to June offers pleasant weather (15-28°C), blooming rhododendrons and roses in the Government Botanical Garden, and clear Nilgiri views — perfect for outdoor proposal locations. October to November offers crisp autumn air, misty mornings, and fewer tourists. December to February gets chilly (5-15°C) with morning frost and clear skies — ideal for cosy resort proposals with bonfires. July to September brings monsoon with lush greenery, misty landscapes, and romantic rain — perfect for tea garden proposals with an umbrella and gumboots.",
  },
  {
    question: "Can I propose on a budget in Ooty?",
    answer:
      "Absolutely. The Government Botanical Garden entry costs just ₹50 per person and offers world-class garden settings with 1,000+ plant species. Ooty Lake boating costs ₹100-300 for a paddle boat ride. Doddabetta Peak viewing platform is free with stunning 360-degree Nilgiri views. Pine Forest is completely free and offers magical forest corridors for photos. Local photographers charge ₹2,000-5,000 for a proposal shoot. Budget hotels start at ₹1,200-1,800 per night. A picnic at Avalanche Lake with packed food costs under ₹500. The Nilgiri Mountain Railway toy train ride costs ₹250-500 per person for the scenic Ooty-Coonoor stretch.",
  },
  {
    question: "Do I need to hire a proposal planner in Ooty?",
    answer:
      "Not mandatory, but a local planner helps coordinate logistics for elaborate proposals especially at tea estates or remote lake locations. They handle flower arrangements, photographer coordination, and surprise element logistics. Luxury hotels like The Savoy and Sterling Ooty offer in-house proposal packages with dedicated coordinators. Independent planners charge ₹5,000-12,000. For simple proposals at the Government Botanical Garden, Ooty Lake, or Pine Forest, you can manage everything yourself. The key is advance coordination with the venue and a reliable photographer.",
  },
  {
    question: "What are the best tea garden proposal spots in Ooty?",
    answer:
      "The Nilgiri Tea Estates around Ooty offer the most Instagrammable proposal backdrops in South India. The Kodanad Viewpoint provides sweeping views of tea plantations cascading down the valley. The Hidden Tea Trails near the Wenlock Downs offer private tea garden walks away from tourist crowds. The road from Ooty to Coonoor is lined with tea estates where you can stop at any scenic spot. The Tea Park at Coonoor offers a manicured tea garden setting. For the best experience, visit early morning (7-9 AM) when mist hovers over the tea bushes and workers are harvesting leaves. Most tea estates require prior permission for professional photography — contact the estate office 2-3 days in advance.",
  },
  {
    question: "Is Ooty safe for a surprise proposal?",
    answer:
      "Ooty is one of South India's safest hill stations for a surprise proposal. It is a well-developed tourist destination with excellent road connectivity from Coimbatore (87 km), reliable transport, and English-speaking hospitality staff. Luxury hotels have high security standards. Public places like the Government Botanical Garden and Boat House are safe but busy during peak season. For remote locations like Avalanche Lake or Emerald Lake, carry a charged phone and inform your hotel about your plans. Keep the ring secure in the hotel safe when not in use. The local population is warm and accustomed to tourism.",
  },
  {
    question: "What budget do I need for an Ooty proposal?",
    answer:
      "A budget Ooty proposal costs under ₹1,000 — a Government Botanical Garden proposal or Pine Forest picnic with flowers. A mid-range proposal costs ₹5,000-12,000 including a nice dinner at a restaurant with decorations and a photographer. A luxury heritage hotel proposal at The Savoy or Sterling Ooty with a private dinner setup costs ₹20,000-50,000. Premium proposal packages at luxury resorts cost ₹50,000-1,50,000. These exclude the ring, travel to Ooty, and accommodation for the trip. Off-season visits (September, February) can cut costs by 30-40%. The closest airport is Coimbatore (87 km, 3 hours by road).",
  },
  {
    question: "How do I find a good proposal photographer in Ooty?",
    answer:
      "Search Instagram using hashtags like #OotyWeddingPhotographer and #OotyProposal for local photographers. Many Coimbatore and Bangalore photographers also travel to Ooty for shoots. Ask for sample proposal galleries to see their style in misty hill station conditions. A good Ooty proposal photographer charges ₹3,000-12,000. Ensure they have experience shooting in tea garden and forest settings — the lighting in misty conditions is different from regular outdoor photography. Morning light (7-9 AM) offers the best conditions with soft mist and golden rays filtering through trees. For tea estate shoots, confirm that the photographer has prior permission arranged.",
  },
  {
    question: "Can I propose at the Government Botanical Garden without crowds?",
    answer:
      "Yes, visit the Government Botanical Garden at opening time (7 AM in summer, 8 AM in winter) on a weekday. The Italian Garden, the 150-year-old fossil tree, and the fern house are nearly empty during early morning hours. Weekday mornings from Tuesday to Thursday offer the most privacy. Avoid weekends, holidays, and the summer months of April-June when the garden is packed with tourists. February and September are the quietest months with pleasant weather. The garden is closed on Mondays (except during peak season) — always check before planning your visit.",
  },
  {
    question: "Which Ooty restaurant offers the best proposal dinner setting?",
    answer:
      "Shinkows serves excellent Chinese and Indian cuisine with a cosy dining atmosphere perfect for a post-proposal dinner. Hyderabad Biryani House offers affordable celebratory dining. The Dining Room at The Savoy provides elegant colonial-era fine dining with silver service. Earl's Secret offers a charming restaurant in a heritage bungalow setting. Nahar's Residency's rooftop restaurant provides panoramic Ooty views. The Pandhal at Sterling Ooty offers South Indian thalis with a view. Modern cafes like Thalassery Kitchen and Chai & Beyond offer relaxed, Instagram-worthy settings for a casual celebration.",
  },
  {
    question: "What is the best way to propose at Ooty Lake?",
    answer:
      "The best way to propose at Ooty Lake is during a pedal boat ride in the late afternoon (3-4 PM) when the sun filters through the surrounding eucalyptus trees and the water glows golden. Rent a two-seater pedal boat (₹100-200) and paddle to a quieter section of the lake away from the main jetty. Propose with the lake shimmering around you and the Nilgiri hills in the background. After the proposal, walk along the lakeside promenade, enjoy some horse boating, and celebrate with roasted corn or chai from the lakeside vendors. Weekday afternoons are significantly less crowded than weekends.",
  },
  {
    question: "Is December a good month for an Ooty proposal?",
    answer:
      "December is an excellent month for an Ooty proposal. The weather is cool (8-20°C), the skies are clear, and the Nilgiri views are spectacular. Christmas decorations in Ooty town, especially near the Ooty Lake and St Stephen's Church, add a festive, romantic atmosphere. The Government Botanical Garden has winter blooms. However, December is peak tourist season — book hotels at least 3-4 weeks in advance. The Nilgiri Mountain Railway toy train tickets also sell out quickly. Pack light woollens — evenings get chilly. The Christmas mood in Ooty with misty mornings and cosy cafes creates a uniquely romantic ambiance.",
  },
  {
    question: "What are some unique proposal ideas in Ooty?",
    answer:
      "A Nilgiri Mountain Railway toy train proposal on the Ooty-Coonoor stretch — book the first-class observation car and propose as the train climbs through tea gardens and tunnels. A tea plantation walk proposal at Kodanad or Hidden Tea Trails with the scent of fresh tea leaves in the air. A shola forest proposal at Avalanche Lake with the emerald waters and prehistoric-looking forest as your backdrop. A heritage hotel proposal at The Savoy with a horse-drawn carriage entrance. A bonfire proposal at a resort like Sterling Ooty with the cool mountain air and starlit sky above. A rose garden proposal at the Government Rose Garden with 20,000 varieties of roses in bloom.",
  },
  {
    question: "Which Ooty location offers the most privacy for a proposal?",
    answer:
      "Avalanche Lake offers the highest privacy with its remote location 28 km from Ooty town — the lake is surrounded by shola forests and sees very few tourists. Emerald Lake near Avalanche is even quieter. The Hidden Tea Trails near Wenlock Downs offer complete seclusion among the tea bushes. Upper Bhavani Lake, 30 km from Ooty, is a restricted area requiring permission but offers pristine, untouched beauty. Pine Forest on the way to Pykara has secluded corridors away from the main path. A private resort balcony at Club Mahindra Derbeg or a cottage garden at Destiny Farm Stay offers exclusive, intimate settings.",
  },
  {
    question: "Can I combine an Ooty proposal with a honeymoon trip?",
    answer:
      "Yes, Ooty is ideal for a combined proposal and honeymoon. The Queen of Hills offers everything — tea garden walks, lake boating, heritage hotels, toy train rides, and nearby romantic getaways like Coonoor and Kotagiri. Propose early in your trip (by day 2). Spend the remaining days celebrating as an engaged couple — enjoy spa treatments at The Savoy, a candlelit dinner at Sterling Ooty, a Nilgiri Mountain Railway ride to Coonoor, and day trips to Pykara Falls, Doddabetta Peak, and the tea estates. Ooty's proximity to Coimbatore (87 km), Mysore (120 km), and Bangalore (270 km) makes it easy to extend your celebration.",
  },
  {
    question: "What should I wear for an Ooty proposal?",
    answer:
      "For a tea garden proposal, wear light pastels or whites that contrast beautifully with the green tea bushes. A white linen shirt or a flowing floral dress photographs beautifully against the Nilgiri landscape. For Ooty Lake or Government Botanical Garden proposals, smart casuals work well. For luxury hotel proposals at The Savoy or Sterling Ooty, semi-formal wear suits the elegant setting. Pack a light jacket or shawl — Ooty evenings get cool (10-15°C) even in summer. For monsoons (July-September), carry an umbrella and wear waterproof footwear. Pastel colours, neutrals, and soft florals work best against Ooty's lush green backdrop.",
  },
  {
    question: "How early should I plan an Ooty proposal?",
    answer:
      "Start planning 3-4 weeks in advance. Luxury heritage hotel proposals at The Savoy require 2-3 weeks advance booking. Peak season proposals (December-January, April-June) require 4-6 weeks advance for preferred hotels. Photographers should be booked 2-3 weeks ahead during peak season. The Nilgiri Mountain Railway toy train requires booking observation car tickets at least 2-3 weeks in advance — book online via IRCTC. For Government Botanical Garden, Pine Forest, or Doddabetta Peak proposals, just a few days of planning with a photographer is sufficient. Avalanche Lake and Emerald Lake day trips need no advance booking.",
  },
  {
    question: "What is the cheapest way to propose in Ooty?",
    answer:
      "Propose at Doddabetta Peak viewing platform — it is free with stunning 360-degree views of the Nilgiri range. Pine Forest is completely free and offers magical photo opportunities with its tall pine trees and forest floor carpeted with pine needles. The roads around Wenlock Downs are free for scenic walks with cows grazing on rolling meadows. Bring flowers and a ring, and ask a fellow tourist to take photos. For a minimal cost cafe proposal, try a local cafe in Ooty town for under ₹500 for two. The ring remains the major cost regardless of your budget level.",
  },
  {
    question: "Which Ooty hotels offer proposal packages?",
    answer:
      "The Savoy by IHCL offers a comprehensive proposal package with private dinner, flower decorations, photographer, and cake starting at ₹50,000. Sterling Ooty Fern Hill provides valley-view dinner setups with proposal coordination from ₹25,000. Club Mahindra Derbeg offers cottage proposal packages with private deck dinners from ₹20,000. Destiny Farm Stay provides farm-to-table romantic dinners with proposal setup from ₹15,000. WelcomHeritage Earl's Secret offers heritage garden proposals from ₹18,000. Most packages include room decoration, cake, and a dedicated coordinator.",
  },
  {
    question: "Is altitude sickness a concern for Ooty proposals?",
    answer:
      "Ooty is at 2,240 metres above sea level — altitude sickness is very rare but possible for those arriving directly from sea level. Most visitors adjust without any issues. Doddabetta Peak at 2,637 metres is the highest point in the Nilgiris but the short drive and walk to the viewpoint are manageable for all fitness levels. Stay hydrated, avoid heavy alcohol on arrival, and take it easy on your first day. If you plan to trek to any higher viewpoints, acclimatise in Ooty for a day first. Altitude is generally not a concern for Ooty compared to Himalayan destinations.",
  },
  {
    question: "What is the best time of day for an Ooty proposal?",
    answer:
      "Sunrise (6-7 AM) at Doddabetta Peak offers the most spectacular light with the sun rising over the Nilgiri range and mist filling the valleys below. Late afternoon (3-5 PM) at the Government Botanical Garden provides warm golden light filtering through the ancient trees. Sunset (5-6 PM) at Kodanad Viewpoint offers golden hour over the tea plantations. For Ooty Lake proposals, late afternoon (3-4 PM) when the sun is lower creates beautiful reflections on the water. Avoid midday (11 AM-2 PM) when the overhead sun creates harsh shadows in photos.",
  },
  {
    question: "How do I reach Ooty for a proposal trip?",
    answer:
      "The nearest airport is Coimbatore International Airport (87 km, 3 hours by road) with flights from Delhi, Mumbai, Bangalore, Chennai, Hyderabad, and other major cities. The nearest major railway station is Mettupalayam (40 km), connected to the Nilgiri Mountain Railway toy train to Ooty (5 hours). Direct trains from Chennai and Coimbatore connect to Mettupalayam. Volvo buses from Bangalore (270 km, 6-7 hours), Mysore (120 km, 3-4 hours), and Coimbatore (87 km, 3 hours) are comfortable and reliable. Self-drive from Bangalore via Mysore and Bandipur is a scenic 6-7 hour drive through wildlife sanctuaries.",
  },
  {
    question: "Which viewpoint offers the best sunset proposal in Ooty?",
    answer:
      "Kodanad Viewpoint offers the best sunset proposal with sweeping views of the tea plantations and the Nilgiri hills bathed in golden light. The viewpoint is less crowded than Doddabetta and offers a more intimate setting. Elk Hill viewpoint near the Government Botanical Garden provides a quieter alternative with panoramic views of Ooty town and the surrounding mountains. For a unique sunset experience, the Wenlock Downs offer open grasslands where the sunset creates a golden glow over the rolling meadows. The road to Pykara also has several pull-offs with spectacular sunset views over the reservoir.",
  },
  {
    question: "Can I propose during monsoon in Ooty?",
    answer:
      "Monsoon (July-September) in Ooty is incredibly romantic — the entire Nilgiri landscape turns emerald green, waterfalls are at their most powerful, and the mist creates an intimate, private atmosphere even in public spaces. Propose at a tea estate with umbrellas and gumboots for a playful, memorable moment. Avalanche Lake is at its most beautiful during monsoon with the shola forests dripping with moisture. Have a backup indoor plan at a resort or cafe in case of heavy rain. The mist and rain create moody, atmospheric photos that are uniquely beautiful. Carry waterproof bags for electronics.",
  },
  {
    question: "What are the best sunrise proposal spots in Ooty?",
    answer:
      "Doddabetta Peak is the best sunrise proposal spot in Ooty — the highest point in the Nilgiris at 2,637 metres offers a 360-degree view of the sun rising over the entire Nilgiri range with mist filling the valleys below. Reach by 5:30-6 AM for the full experience. The road to Doddabetta opens at 6 AM — check with your hotel for exact timings. Elk Hill offers a quieter sunrise option with views over Ooty town. The Wenlock Downs at sunrise offer a surreal experience with mist rolling over the grasslands and wild bison grazing in the distance.",
  },
];

// ── 25 Ooty Proposal Locations ─────────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── TEA GARDENS ──
  {
    title: "Glenmorgan Tea Estate Walk",
    location: "Glenmorgan Tea Estate, Ooty-Coonoor Road",
    category: "Tea Gardens",
    bestTime: "7-9 AM",
    budget: "Free (walk); permission ₹500-1,000 for photography",
    budgetLabel: "Low",
    privacy: "High — private tea estate, limited visitors",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,100 m",
    whyItWorks: "Glenmorgan is one of the most photogenic tea estates in the Nilgiris — endless rows of emerald tea bushes cascading down rolling hills with the misty Nilgiri mountains as your backdrop. The estate allows visitors to walk through the plantations, watch tea pluckers at work, and visit the small tea factory on site. The early morning mist hovering over the tea bushes creates a dreamlike atmosphere that is pure romance. Proposing here — surrounded by the scent of fresh tea leaves and the silence of the hills — is an intimate, nature-filled moment that feels entirely private.",
    planningDetails: [
      "Contact the estate office 2-3 days ahead for photography permission",
      "Visit at 7-9 AM when mist is low and workers are harvesting",
      "Wear light colours — white, cream, or pastels contrast beautifully with green tea",
      "The tea factory tour (₹100) is a unique post-proposal activity",
    ],
    photoOps: "Rolling tea bushes cascading down hills, mist over plantations, tea pluckers in colourful sarees, Nilgiri mountain backdrop, tea factory interiors",
    nearbyCelebration: "Breakfast at a Coonoor cafe or return to Ooty for brunch",
    nearbyHotel: "The Savoy by IHCL / Sterling Ooty Fern Hill",
    editorsPick: true,
  },
  {
    title: "Kodanad Viewpoint Tea Panorama",
    location: "Kodanad Viewpoint, 18 km from Ooty",
    category: "Tea Gardens",
    bestTime: "4-6 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — popular viewpoint",
    crowd: "Weekdays: Low-Medium | Weekends: Medium",
    altitude: "2,200 m",
    whyItWorks: "Kodanad Viewpoint offers one of the most spectacular panoramic views in the Nilgiris — a sweeping vista of tea plantations stretching across the valley, with the Catherine Falls visible in the distance and the Nilgiri mountains forming the horizon. The viewpoint is less crowded than Doddabetta and offers a more relaxed, intimate atmosphere. The late afternoon golden light transforms the tea gardens into a sea of glowing green. Proposing at Kodanad with the endless tea plantations as your witness is a quintessential Ooty experience.",
    planningDetails: [
      "Visit on a weekday for the best experience with fewer crowds",
      "Sunset (5-6 PM) offers the most dramatic golden light over the tea gardens",
      "The viewpoint has a small parking area and a short walk to the viewing platform",
      "Combine with a visit to Catherine Falls nearby (2 km)",
    ],
    photoOps: "Panoramic tea plantation valley, Catherine Falls in distance, Nilgiri mountain range, golden hour over green tea gardens, misty valley views",
    nearbyCelebration: "Visit Catherine Falls or return to Ooty for dinner",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
  },
  {
    title: "Hidden Tea Trails Wenlock Downs",
    location: "Wenlock Downs, 12 km from Ooty",
    category: "Tea Gardens",
    bestTime: "8-11 AM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Very High — remote tea trails, almost no tourists",
    crowd: "Almost empty year-round",
    altitude: "2,150 m",
    whyItWorks: "The Hidden Tea Trails near Wenlock Downs are Ooty's best-kept secret — narrow paths winding through private tea estates that see almost no tourist footfall. These trails branch off from the main Wenlock Downs road and lead through some of the most beautiful tea plantations in the Nilgiris. The silence is profound — broken only by birdsong and the rustle of tea bushes in the wind. Proposing here, with the rolling green hills stretching to the horizon and not another soul in sight, is the ultimate private proposal for couples who value solitude and natural beauty above all.",
    planningDetails: [
      "Ask at the Wenlock Downs forest checkpost for trail directions",
      "Carry water and snacks — there are no shops nearby",
      "Wear comfortable walking shoes — trails can be muddy after rain",
      "The best trails are on the left side of the road heading towards Avalanche",
    ],
    photoOps: "Private tea plantation trails, rolling green hills, misty Nilgiri landscape, wildflowers along trail edges, panoramic valley views",
    nearbyCelebration: "Picnic lunch at Wenlock Downs or drive to Avalanche Lake",
    nearbyHotel: "Sterling Ooty Fern Hill / The Savoy by IHCL",
    editorsPick: true,
  },
  {
    title: "Tea Park Coonoor Garden",
    location: "Tea Park, Coonoor, 19 km from Ooty",
    category: "Tea Gardens",
    bestTime: "9 AM - 12 PM",
    budget: "Free entry",
    budgetLabel: "Low",
    privacy: "Moderate — public park",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "1,850 m",
    whyItWorks: "The Tea Park in Coonoor is a beautifully maintained garden showcasing the tea heritage of the Nilgiris. The park features manicured tea plantations, a small museum, and stunning views of the surrounding hills. The well-laid paths through the tea bushes, the colourful flower beds, and the panoramic views make this an accessible and beautiful proposal setting. The Tea Museum on site adds cultural depth to your visit — you can learn about the tea-making process and even buy fresh Nilgiri tea as a souvenir of your proposal.",
    planningDetails: [
      "Visit on a weekday for a quieter experience",
      "The park opens at 9 AM — arrive early for the best light",
      "The Tea Museum (₹50 entry) is worth visiting before or after",
      "Combine with a visit to Sim's Park nearby",
    ],
    photoOps: "Manicured tea garden paths, flower beds with mountain backdrop, Tea Museum colonial architecture, panoramic Coonoor valley views",
    nearbyCelebration: "Lunch at a Coonoor restaurant or visit Sim's Park",
    nearbyHotel: "WelcomHeritage Earl's Secret / The Savoy by IHCL",
  },

  // ── GARDENS & PARKS ──
  {
    title: "Government Botanical Garden Heritage",
    location: "Government Botanical Garden, Ooty town",
    category: "Gardens & Parks",
    bestTime: "7-9 AM",
    budget: "₹50 entry per person",
    budgetLabel: "Low",
    privacy: "Moderate — public garden, quieter in early morning",
    crowd: "Weekdays: Low (morning) | Weekends: High",
    altitude: "2,240 m",
    whyItWorks: "The Government Botanical Garden is Ooty's most iconic garden — established in 1848, it spans 55 acres with over 1,000 species of plants, trees, and flowers. The Italian Garden with its formal layout, the 150-year-old fossil tree, the fern house with its collection of exotic ferns, and the annual flower show in May make this a vibrant, colourful proposal setting. The garden's pathways, flowering shrubs, and the backdrop of the Nilgiri hills create a romantic, old-world atmosphere. Proposing here connects you to Ooty's colonial heritage and its tradition as a romantic hill station.",
    planningDetails: [
      "Visit at opening time (7 AM) on a weekday for near-empty gardens",
      "The Italian Garden and the area near the fossil tree offer the best photo backdrops",
      "The garden is closed on Mondays — plan accordingly",
      "The annual flower show (May) is spectacular but extremely crowded",
    ],
    photoOps: "Italian Garden formal layout, 150-year-old fossil tree, fern house with exotic plants, flowering shrubs with Nilgiri backdrop, colourful flower beds",
    nearbyCelebration: "Breakfast at a nearby cafe or walk to Ooty Lake",
    nearbyHotel: "The Savoy by IHCL / Sterling Ooty Fern Hill",
    editorsPick: true,
  },
  {
    title: "Government Rose Garden Romance",
    location: "Government Rose Garden, Ooty town",
    category: "Gardens & Parks",
    bestTime: "9-11 AM or 3-5 PM",
    budget: "₹30 entry per person",
    budgetLabel: "Low",
    privacy: "Moderate — public garden",
    crowd: "Weekdays: Low-Medium | Weekends: Medium-High",
    altitude: "2,240 m",
    whyItWorks: "The Government Rose Garden is Asia's largest rose garden, spread over 10 acres with more than 20,000 varieties of roses in every colour imaginable. The garden is terraced on a slope with the Nilgiri hills as a backdrop, creating a stunning visual display. The fragrance of thousands of roses, the vibrant colours, and the well-maintained pathways make this an incredibly romantic proposal setting. Proposing surrounded by 20,000 roses — perhaps with a single perfect rose in hand — is a classic, timeless gesture that your partner will never forget.",
    planningDetails: [
      "Visit on a weekday for the most peaceful experience",
      "The best blooms are from March to June and October to December",
      "The upper terraces offer the best views and photo opportunities",
      "Carry a small bouquet or a single rose to match the setting",
    ],
    photoOps: "20,000 varieties of roses in bloom, terraced garden with Nilgiri backdrop, colourful flower beds, rose-covered arches, panoramic views from upper terraces",
    nearbyCelebration: "Lunch at a nearby restaurant or visit the Botanical Garden",
    nearbyHotel: "The Savoy by IHCL / Nahar's Residency",
  },
  {
    title: "Thread Garden Artistic Wonder",
    location: "Thread Garden, near Ooty Lake, Ooty",
    category: "Gardens & Parks",
    bestTime: "10 AM - 4 PM",
    budget: "₹100-200 entry per person",
    budgetLabel: "Low",
    privacy: "Moderate — indoor attraction",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,240 m",
    whyItWorks: "The Thread Garden is a unique attraction in Ooty — a stunning collection of over 1,500 varieties of flowers, plants, and trees created entirely from thread by skilled artisans. The intricate craftsmanship, the vibrant colours, and the sheer scale of the work (over 12 years to create) make this a one-of-a-kind proposal setting. The indoor setting means you're not dependent on weather — perfect for a monsoon or cloudy day backup plan. The garden's unique artistry and the story behind its creation add a layer of meaning to your proposal.",
    planningDetails: [
      "Visit on a weekday for the quietest experience",
      "The indoor setting makes it a perfect monsoon backup plan",
      "Allow 45-60 minutes to explore the full collection",
      "The garden is located near Ooty Lake — combine both visits",
    ],
    photoOps: "Intricate thread flowers and plants, vibrant colour displays, artisan craftsmanship, indoor garden setting, unique artistic backdrops",
    nearbyCelebration: "Ooty Lake boating or lunch at a nearby restaurant",
    nearbyHotel: "Nahar's Residency / The Savoy by IHCL",
  },

  // ── LAKES & WATERFALLS ──
  {
    title: "Avalanche Lake Serenity",
    location: "Avalanche Lake, 28 km from Ooty",
    category: "Lakes & Waterfalls",
    bestTime: "9 AM - 2 PM",
    budget: "Free; taxi ₹1,500-2,000 round trip",
    budgetLabel: "Low-Medium",
    privacy: "Very High — remote lake, very few tourists",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    altitude: "2,200 m",
    whyItWorks: "Avalanche Lake is the most beautiful and serene lake in the Nilgiris — a pristine emerald-green lake surrounded by shola forests and rolling grasslands. The lake is 28 km from Ooty town, far enough to escape the crowds, and the drive through the Wenlock Downs is spectacular in itself. The shola forests — ancient, stunted forests unique to the Western Ghats — create a prehistoric, mystical atmosphere. The complete silence, broken only by bird calls and the wind, makes this the most private and romantic proposal location in Ooty. The lake's remote beauty and untouched surroundings create a moment that feels exclusively yours.",
    planningDetails: [
      "Start early — the drive from Ooty takes 45-60 minutes",
      "Carry a picnic — there are no food options at the lake",
      "The road passes through Wenlock Downs — stop for photos along the way",
      "Weekday visits offer near-complete solitude",
    ],
    photoOps: "Emerald lake surrounded by shola forest, rolling grasslands, misty Nilgiri mountains, wild bison grazing nearby, mirror-like lake reflections",
    nearbyCelebration: "Picnic lunch by the lake or drive to Emerald Lake nearby",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
    editorsPick: true,
  },
  {
    title: "Emerald Lake Hidden Gem",
    location: "Emerald Lake, near Avalanche, 30 km from Ooty",
    category: "Lakes & Waterfalls",
    bestTime: "10 AM - 2 PM",
    budget: "Free; taxi ₹1,500-2,000 round trip",
    budgetLabel: "Low-Medium",
    privacy: "Very High — remote, almost unknown to tourists",
    crowd: "Almost empty year-round",
    altitude: "2,150 m",
    whyItWorks: "Emerald Lake is even more secluded than Avalanche — a small, pristine lake hidden in the shola forests near the Kerala-Tamil Nadu border. The lake gets its name from the emerald-green colour of the water, which reflects the surrounding forest like a mirror. The area is so remote that you're likely to have the entire lake to yourself. The silence, the untouched natural beauty, and the sense of having discovered a hidden paradise make this the ultimate private proposal location. The drive through the forests and grasslands adds to the sense of adventure and discovery.",
    planningDetails: [
      "Hire a local guide or use GPS — the lake is not well signposted",
      "Carry everything you need — no facilities available",
      "The best time is post-monsoon (October-February) when the lake is full",
      "The road can be rough — hire a vehicle with good ground clearance",
    ],
    photoOps: "Emerald-green lake reflecting shola forest, untouched natural setting, mirror-like water surface, forest-framed views, complete wilderness",
    nearbyCelebration: "Picnic at the lake or return to Ooty for late lunch",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
  },
  {
    title: "Pykara Lake & Falls Combo",
    location: "Pykara Lake & Pykara Falls, 20 km from Ooty",
    category: "Lakes & Waterfalls",
    bestTime: "10 AM - 3 PM",
    budget: "Free (lake); ₹50-100 for boating",
    budgetLabel: "Low",
    privacy: "Moderate — popular day trip destination",
    crowd: "Weekdays: Low-Medium | Weekends: Medium",
    altitude: "2,000 m",
    whyItWorks: "Pykara Lake is a beautiful natural lake surrounded by rolling hills and pine forests, with the Pykara Falls cascading nearby. The lake offers boating (motorboats and rowboats) and the surrounding area is perfect for a picnic. The Pykara Falls — a series of waterfalls cascading over rocky cliffs — provides a dramatic natural backdrop. The combination of lake, falls, and forest creates a diverse, visually stunning proposal setting. The drive from Ooty to Pykara through the Wenlock Downs is one of the most scenic drives in the Nilgiris.",
    planningDetails: [
      "Visit on a weekday for a quieter experience",
      "Combine the lake visit with the falls (2 km apart)",
      "The boating jetty is less crowded in the morning",
      "The falls are most powerful post-monsoon (October-January)",
    ],
    photoOps: "Natural lake with pine forest backdrop, Pykara Falls cascading over rocks, rolling hills around the lake, boating on the lake, Wenlock Downs drive views",
    nearbyCelebration: "Picnic at Pykara or return to Ooty for dinner",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
  },
  {
    title: "Catherine Falls Twin Cascade",
    location: "Catherine Falls, near Kodanad, 20 km from Ooty",
    category: "Lakes & Waterfalls",
    bestTime: "9 AM - 12 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — popular waterfall viewpoint",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,100 m",
    whyItWorks: "Catherine Falls is a stunning twin-tiered waterfall cascading 75 metres down the side of the Nilgiri mountains, with the tea plantations of Kodanad forming the foreground. The waterfall is named after Catherine, the wife of a British collector who first documented the falls. The viewpoint offers a spectacular panorama of the falls with the tea gardens and mountains beyond. The sound of the water, the cool mist, and the dramatic setting create a powerful, romantic atmosphere. Proposing with a waterfall as your backdrop is a grand, unforgettable gesture.",
    planningDetails: [
      "Visit on a weekday for the best experience",
      "The viewpoint is a short walk from the parking area",
      "The falls are most spectacular post-monsoon (October-January)",
      "Combine with Kodanad Viewpoint (2 km away)",
    ],
    photoOps: "Twin-tiered waterfall cascading 75 metres, tea plantations in foreground, Nilgiri mountain backdrop, mist rising from the falls, Kodanad valley views",
    nearbyCelebration: "Visit Kodanad Viewpoint or return to Ooty for lunch",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
  },

  // ── PEAKS & VIEWPOINTS ──
  {
    title: "Doddabetta Peak Sunrise",
    location: "Doddabetta Peak, 10 km from Ooty",
    category: "Peaks & Viewpoints",
    bestTime: "6-8 AM",
    budget: "Free (viewing); parking ₹50",
    budgetLabel: "Low",
    privacy: "Moderate — popular sunrise spot",
    crowd: "Weekdays: Low (early morning) | Weekends: Medium",
    altitude: "2,637 m",
    whyItWorks: "Doddabetta Peak is the highest point in the Nilgiris at 2,637 metres, offering a breathtaking 360-degree panoramic view of the entire Nilgiri mountain range. On a clear morning, you can see as far as the plains of Coimbatore to the east and the mountains of Kerala to the west. The sunrise from Doddabetta is spectacular — the sky turns shades of orange and pink as the sun rises over the mountains, with mist filling the valleys below. The viewing platform at the top provides a safe, accessible spot for a proposal with one of the most dramatic natural backdrops in South India.",
    planningDetails: [
      "Reach by 5:30-6 AM for sunrise — the gate opens at 6 AM",
      "Check sunrise visibility the night before — fog can obscure the view",
      "Carry a jacket — it's significantly colder at the peak (5-10°C cooler)",
      "Weekday mornings offer the best balance of good weather and fewer crowds",
    ],
    photoOps: "360-degree Nilgiri panorama, sunrise over the mountains, mist-filled valleys, Coimbatore plains in distance, Kerala mountain views",
    nearbyCelebration: "Breakfast at a local restaurant on the way back to Ooty",
    nearbyHotel: "The Savoy by IHCL / Sterling Ooty Fern Hill",
    editorsPick: true,
  },
  {
    title: "Elk Hill Quiet Viewpoint",
    location: "Elk Hill, near Government Botanical Garden, Ooty",
    category: "Peaks & Viewpoints",
    bestTime: "6-8 AM or 4-6 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "High — less visited viewpoint",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,300 m",
    whyItWorks: "Elk Hill is a quiet, lesser-known viewpoint near the Government Botanical Garden that offers panoramic views of Ooty town, the surrounding mountains, and the valley below. The short walk to the top through a forested path builds anticipation, and the reward is a stunning vista that few tourists bother to discover. The viewpoint is named after the elk that once roamed these hills. The relative obscurity of Elk Hill means you can enjoy the view in near-privacy, making it perfect for an intimate, unscripted proposal away from the crowds.",
    planningDetails: [
      "The trail starts near the Botanical Garden — ask locals for directions",
      "The walk takes 10-15 minutes — easy for all fitness levels",
      "Sunrise offers the best light and the fewest people",
      "Combine with a visit to the Botanical Garden",
    ],
    photoOps: "Panoramic Ooty town view, Nilgiri mountain range, valley views, forest trail to the top, sunrise over the town",
    nearbyCelebration: "Breakfast at a nearby cafe or visit the Botanical Garden",
    nearbyHotel: "Nahar's Residency / The Savoy by IHCL",
  },
  {
    title: "Needle Rock Viewpoint",
    location: "Needle Rock, near Coonoor, 22 km from Ooty",
    category: "Peaks & Viewpoints",
    bestTime: "9-11 AM or 3-5 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — popular viewpoint",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "1,900 m",
    whyItWorks: "Needle Rock is a dramatic viewpoint near Coonoor featuring a narrow, needle-like rock formation that juts out from the mountainside, offering breathtaking views of the tea plantations and valleys below. The viewpoint is accessed via a short walk through a forested area, and the final view from the rock platform is spectacular — a sheer drop into the valley with the tea gardens stretching to the horizon. The unique rock formation adds a sense of adventure and drama to your proposal.",
    planningDetails: [
      "Visit on a weekday for the best experience",
      "The walk from the parking area takes 10-15 minutes",
      "Wear sturdy shoes — the path can be uneven",
      "Combine with a visit to Sim's Park and Coonoor town",
    ],
    photoOps: "Needle rock formation with valley drop, tea plantation panorama, Coonoor valley views, forest trail approach, dramatic cliff-edge setting",
    nearbyCelebration: "Lunch in Coonoor or visit Sim's Park",
    nearbyHotel: "WelcomHeritage Earl's Secret / The Savoy by IHCL",
  },

  // ── FORESTS & MEADOWS ──
  {
    title: "Pine Forest Enchanted Corridor",
    location: "Pine Forest, Ooty-Pykara Road, 8 km from Ooty",
    category: "Forests & Meadows",
    bestTime: "8-11 AM or 3-5 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — popular photo spot",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,200 m",
    whyItWorks: "The Pine Forest on the Ooty-Pykara road is one of the most photographed locations in the Nilgiris — a dense plantation of tall pine trees with a forest floor carpeted in soft pine needles. The straight, tall trunks create natural corridors that are incredibly photogenic, with shafts of sunlight filtering through the canopy. The forest has an enchanted, almost fairy-tale quality that is perfect for a romantic proposal. The pine-scented air, the soft ground underfoot, and the dappled light create a magical atmosphere that feels worlds away from the tourist crowds.",
    planningDetails: [
      "Visit on a weekday for near-complete privacy",
      "The best light is in the early morning when sunbeams filter through the trees",
      "The forest is on the way to Pykara — combine both visits",
      "Carry a blanket to sit on — the pine needles can be prickly",
    ],
    photoOps: "Tall pine tree corridors, sunbeams filtering through canopy, pine needle carpet, dappled forest light, misty forest atmosphere",
    nearbyCelebration: "Drive to Pykara Lake or return to Ooty for lunch",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
    editorsPick: true,
  },
  {
    title: "Wenlock Downs Rolling Meadows",
    location: "Wenlock Downs, 12 km from Ooty",
    category: "Forests & Meadows",
    bestTime: "7-10 AM or 3-5 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "High — open grasslands, few tourists",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,150 m",
    whyItWorks: "Wenlock Downs is a vast expanse of rolling grasslands that looks like a scene from a European countryside — green hills stretching to the horizon, wild bison grazing in the distance, and the Nilgiri mountains forming the backdrop. The open, windswept landscape has a raw, natural beauty that is completely different from the manicured gardens of Ooty town. Proposing in the middle of this vast, open landscape — with nothing but the sky and the hills as witnesses — is a powerful, authentic moment.",
    planningDetails: [
      "Visit on a weekday for near-complete solitude",
      "The best spots are along the road to Avalanche Lake",
      "Wild bison are common — maintain a safe distance",
      "Carry water and sun protection — there is no shade",
    ],
    photoOps: "Rolling green grasslands, wild bison grazing, Nilgiri mountain backdrop, windswept meadow landscape, dramatic cloud formations",
    nearbyCelebration: "Drive to Avalanche Lake or picnic at the downs",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
  },
  {
    title: "Upper Bhavani Pristine Wilderness",
    location: "Upper Bhavani Lake, 30 km from Ooty",
    category: "Forests & Meadows",
    bestTime: "8 AM - 1 PM",
    budget: "Free; permit required from forest department",
    budgetLabel: "Low",
    privacy: "Very High — restricted area, almost no visitors",
    crowd: "Almost empty year-round",
    altitude: "2,300 m",
    whyItWorks: "Upper Bhavani is a restricted area that requires a permit from the Tamil Nadu Forest Department, which means it sees almost no tourist traffic. The lake is pristine and untouched, surrounded by shola forests and grasslands that have remained unchanged for centuries. The sense of exclusivity and discovery is unparalleled — you and your partner will feel like you've discovered a hidden paradise. This is for couples who want the most private, exclusive proposal possible in the Nilgiris.",
    planningDetails: [
      "Apply for a forest department permit 1-2 weeks in advance",
      "Hire a local guide who knows the area and the permit process",
      "Carry all supplies — there are absolutely no facilities",
      "The best time is October to May when the weather is dry",
    ],
    photoOps: "Pristine lake surrounded by shola forest, untouched wilderness, endemic flora and fauna, mirror-like water surface, exclusive natural setting",
    nearbyCelebration: "Picnic at the lake before returning to Ooty",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
  },

  // ── LUXURY RESORTS ──
  {
    title: "The Savoy Heritage Garden",
    location: "The Savoy by IHCL, Ooty town",
    category: "Luxury Resort",
    bestTime: "4-6 PM",
    budget: "₹50,000-1,50,000 for proposal package",
    budgetLabel: "Ultra Luxury",
    privacy: "Very High — exclusive heritage hotel",
    crowd: "Private — hotel guests only",
    altitude: "2,240 m",
    whyItWorks: "The Savoy by IHCL is Ooty's most prestigious heritage hotel — a stunning colonial-era property built in 1830 with sprawling manicured lawns, a beautiful garden, and panoramic views of the Nilgiri mountains. The hotel's proposal package includes a private candlelit dinner on the lawn, flower decorations, a dedicated photographer, and a couple's spa treatment. The Savoy's history as a retreat for British officials and Indian royalty adds a layer of prestige to your proposal.",
    planningDetails: [
      "Book the proposal package 3-4 weeks in advance",
      "The garden dinner at sunset offers the most romantic setting",
      "The hotel can arrange horse-drawn carriage entrance for the proposal",
      "Combine with a stay in one of the heritage suites",
    ],
    photoOps: "Colonial-era hotel architecture, manicured lawns with mountain views, heritage interiors with chandeliers, garden dining setup, horse-drawn carriage",
    nearbyCelebration: "Private dinner at the hotel's fine-dining restaurant",
    nearbyHotel: "The Savoy by IHCL (on-site)",
    editorsPick: true,
  },
  {
    title: "Sterling Ooty Valley View",
    location: "Sterling Ooty Fern Hill, near Ooty",
    category: "Luxury Resort",
    bestTime: "5-7 PM",
    budget: "₹25,000-60,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High — resort setting",
    crowd: "Low — resort guests",
    altitude: "2,200 m",
    whyItWorks: "Sterling Ooty Fern Hill is a modern luxury resort perched on a hillside with stunning valley views. The resort's terrace and lawn areas provide beautiful settings for a proposal, with the valley and mountains as your backdrop. The dedicated events team can arrange a private dinner setup on the lawn with flowers, candles, and music.",
    planningDetails: [
      "Request the lawn-facing dinner setup 1-2 weeks ahead",
      "The sunset slot offers the best valley views",
      "The resort's spa offers couple treatments for post-proposal relaxation",
      "The property has multiple dining options for the celebration dinner",
    ],
    photoOps: "Modern resort with valley views, terrace dining with sunset view, manicured lawns with mountain backdrop, spacious rooms with panoramas",
    nearbyCelebration: "Dinner at the resort's multi-cuisine restaurant",
    nearbyHotel: "Sterling Ooty Fern Hill (on-site)",
  },
  {
    title: "Club Mahindra Derbeg Cottage",
    location: "Club Mahindra Derbeg, near Ooty",
    category: "Luxury Resort",
    bestTime: "4-6 PM",
    budget: "₹20,000-50,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High — cottage resort",
    crowd: "Low — resort guests",
    altitude: "2,150 m",
    whyItWorks: "Club Mahindra Derbeg offers a unique cottage-style luxury experience with individual cottages set in a forested property. Each cottage has a private deck overlooking the forest, creating an intimate, secluded atmosphere. The staff can arrange a private dinner on your cottage deck with flower decorations and candlelight.",
    planningDetails: [
      "Request a cottage with the best forest view",
      "The private deck dinner is the most romantic option",
      "Book 2-3 weeks in advance during peak season",
      "The resort offers nature walks and bird-watching activities",
    ],
    photoOps: "Individual cottages in forest setting, private deck with forest view, forest trail surroundings, cosy cottage interiors with fireplace",
    nearbyCelebration: "Private dinner on your cottage deck",
    nearbyHotel: "Club Mahindra Derbeg (on-site)",
  },
  {
    title: "Destiny Farm Stay Rustic Luxury",
    location: "Destiny Farm Stay, near Coonoor, 25 km from Ooty",
    category: "Luxury Resort",
    bestTime: "5-7 PM",
    budget: "₹15,000-40,000 for dinner and setup",
    budgetLabel: "Medium-High",
    privacy: "Very High — farm stay, few guests",
    crowd: "Very Low — boutique property",
    altitude: "1,900 m",
    whyItWorks: "Destiny Farm Stay is a unique farm-to-table luxury experience set on a working farm near Coonoor. The property features comfortable cottages, a vegetable garden, and a restaurant that serves food grown on the farm. The staff can arrange a private dinner in the garden or a picnic by the stream on the property.",
    planningDetails: [
      "Book directly with the property for the best rates",
      "Request the garden dinner setup with farm-fresh ingredients",
      "The property is popular on weekends — book weekdays for privacy",
      "Combine with a visit to Coonoor's tea estates",
    ],
    photoOps: "Working farm with vegetable gardens, rustic cottage architecture, farm-to-table dining setup, streamside picnic setting, Coonoor valley views",
    nearbyCelebration: "Farm-to-table dinner at the property's restaurant",
    nearbyHotel: "Destiny Farm Stay (on-site)",
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Nilgiri Mountain Railway Toy Train",
    location: "Ooty to Coonoor (or Mettupalayam), Nilgiri Mountain Railway",
    category: "Unique Experiences",
    bestTime: "Train timings vary (check IRCTC)",
    budget: "₹250-500 per person (Ooty-Coonoor); ₹1,000-2,000 (Ooty-Mettupalayam)",
    budgetLabel: "Low-Medium",
    privacy: "Moderate — train compartments",
    crowd: "Weekdays: Low | Weekends: Medium-High",
    altitude: "2,240 m (Ooty) to 1,850 m (Coonoor)",
    whyItWorks: "The Nilgiri Mountain Railway is a UNESCO World Heritage-listed railway journey that is one of the most romantic train rides in the world. The journey passes through tea gardens, tunnels, and forests with breathtaking views of the Nilgiri mountains. The first-class observation car offers large windows and a private compartment. Proposing on the toy train as it winds through the tea plantations — perhaps at tunnel 27 or Hillgrove station — is a unique, unforgettable proposal.",
    planningDetails: [
      "Book observation car tickets 2-3 weeks in advance via IRCTC",
      "The Ooty-Coonoor stretch (1 hour) is the most scenic section",
      "The first-class compartment offers the most privacy",
      "Weekday morning trains are the least crowded",
    ],
    photoOps: "UNESCO heritage train winding through tea gardens, tunnels and bridges, valley views from train windows, vintage train interiors, Nilgiri mountain panoramas",
    nearbyCelebration: "Explore Coonoor town and have lunch there before returning",
    nearbyHotel: "The Savoy by IHCL / WelcomHeritage Earl's Secret",
    editorsPick: true,
  },
  {
    title: "St Stephen's Church Heritage",
    location: "St Stephen's Church, Ooty town",
    category: "Unique Experiences",
    bestTime: "9 AM - 4 PM (check service times)",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — church and grounds",
    crowd: "Weekdays: Low | Weekends: Low-Medium",
    altitude: "2,240 m",
    whyItWorks: "St Stephen's Church is one of the oldest churches in the Nilgiris, built in 1829 with beautiful colonial architecture, stained-glass windows, and a peaceful churchyard. Proposing in the church gardens or on the church steps with the mountain backdrop is a classic, timeless choice for couples who appreciate heritage and tradition.",
    planningDetails: [
      "Visit on a weekday for the quietest experience",
      "The church gardens offer the best photo opportunities",
      "Check service times — avoid Sunday mornings when services are held",
      "The church is a short walk from the Ooty town centre",
    ],
    photoOps: "Colonial church architecture, stained-glass windows, churchyard with mountain views, Gothic arches and wooden pews, hilltop location overlooking Ooty",
    nearbyCelebration: "Lunch at a nearby restaurant or walk to the Botanical Garden",
    nearbyHotel: "The Savoy by IHCL / Nahar's Residency",
  },
  {
    title: "Toda Hamlet Cultural Proposal",
    location: "Toda Hamlet, near Wenlock Downs, 15 km from Ooty",
    category: "Unique Experiences",
    bestTime: "9 AM - 12 PM",
    budget: "Free; donation to the community appreciated",
    budgetLabel: "Low",
    privacy: "Moderate — indigenous village",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,150 m",
    whyItWorks: "The Toda hamlets near Wenlock Downs offer a unique cultural proposal setting. The Toda people are one of the oldest indigenous communities in the Nilgiris, known for their distinctive barrel-shaped houses and intricate embroidery. This is a proposal that honours the land and its original inhabitants.",
    planningDetails: [
      "Be respectful — ask permission before taking photographs",
      "The Toda women sell beautiful embroidered shawls — buy one as a gift",
      "Visit on a weekday for a more authentic, less touristy experience",
      "Combine with a visit to Wenlock Downs nearby",
    ],
    photoOps: "Traditional Toda barrel-shaped houses, Toda women in embroidered shawls, Nilgiri grassland backdrop, cultural artefacts, authentic village setting",
    nearbyCelebration: "Picnic at Wenlock Downs or return to Ooty for lunch",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
  },
  {
    title: "Tea Museum & Tasting Experience",
    location: "Tea Museum, Coonoor, 19 km from Ooty",
    category: "Unique Experiences",
    bestTime: "10 AM - 3 PM",
    budget: "₹50-100 entry per person",
    budgetLabel: "Low",
    privacy: "Moderate — museum",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "1,850 m",
    whyItWorks: "The Tea Museum in Coonoor tells the story of tea cultivation in the Nilgiris with vintage tea-processing machinery, colonial-era photographs, and tea-tasting sessions. Proposing after a tea-tasting session — with a cup of the finest Nilgiri tea in hand — is a unique, culturally rich proposal.",
    planningDetails: [
      "Visit on a weekday for a quieter experience",
      "The tea-tasting session is included in the entry fee",
      "Buy fresh Nilgiri tea as a souvenir of your proposal",
      "Combine with a visit to the Tea Park and Sim's Park",
    ],
    photoOps: "Vintage tea-processing machinery, colonial-era photographs, tea-tasting setup, working tea estate surroundings, Coonoor valley views",
    nearbyCelebration: "Lunch in Coonoor or visit Sim's Park",
    nearbyHotel: "WelcomHeritage Earl's Secret / The Savoy by IHCL",
  },

  // ── HIDDEN GEMS ──
  {
    title: "Hidden Picnic Meadow Avalanche",
    location: "Avalanche area, 28 km from Ooty",
    category: "Hidden Gem",
    bestTime: "10 AM - 2 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Very High — remote meadow, no tourists",
    crowd: "Almost empty year-round",
    altitude: "2,200 m",
    whyItWorks: "Hidden in the shola forests near Avalanche Lake is a secret meadow that few tourists know about — a flat, grassy clearing surrounded by ancient shola trees with a small stream running through it. The entrance is easy to miss, which keeps it virtually empty. Setting up a small picnic, sitting by the stream, and proposing in this hidden paradise is the ultimate private, nature-filled proposal.",
    planningDetails: [
      "Hire a local guide to find the meadow — it's not marked on maps",
      "Carry a picnic blanket, food, and water",
      "The best time is October to May when the weather is dry",
      "Leave no trace — carry back all your waste",
    ],
    photoOps: "Hidden meadow surrounded by shola forest, stream running through the clearing, dappled forest light, wildflowers in season, complete wilderness",
    nearbyCelebration: "Picnic lunch in the meadow before returning",
    nearbyHotel: "Sterling Ooty Fern Hill / Club Mahindra Derbeg",
    editorsPick: true,
  },
  {
    title: "Secret Tea Plantation Viewpoint",
    location: "Off the Ooty-Coonoor Road, near Hillgrove",
    category: "Hidden Gem",
    bestTime: "7-9 AM or 4-5:30 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Very High — secret viewpoint, no tourists",
    crowd: "Almost empty year-round",
    altitude: "2,050 m",
    whyItWorks: "Tucked away off the main Ooty-Coonoor road is a secret viewpoint offering a panoramic vista of tea plantations cascading down the valley with the toy train track winding through them. The secrecy and the effort to find it make the proposal feel like a shared adventure.",
    planningDetails: [
      "Ask locals near Hillgrove station for directions to the viewpoint",
      "The path is narrow and can be overgrown — wear appropriate shoes",
      "The best light is early morning when mist hovers over the tea gardens",
      "The toy train passes through this area — time your visit with the train schedule",
    ],
    photoOps: "Panoramic tea plantation valley, toy train track through tea gardens, Nilgiri mountain backdrop, misty morning views, golden hour over tea bushes",
    nearbyCelebration: "Lunch in Coonoor or return to Ooty",
    nearbyHotel: "WelcomHeritage Earl's Secret / The Savoy by IHCL",
  },
  {
    title: "Stone House Heritage Proposal",
    location: "Stone House, Ooty town (Tamil Nadu Tourism)",
    category: "Hidden Gem",
    bestTime: "10 AM - 4 PM",
    budget: "Free (exterior); interior by appointment",
    budgetLabel: "Low",
    privacy: "Moderate — heritage building",
    crowd: "Weekdays: Low | Weekends: Low-Medium",
    altitude: "2,240 m",
    whyItWorks: "The Stone House is Ooty's oldest building, built in 1822 by John Sullivan, the founder of Ooty. This charming stone cottage with its blue-grey stone walls, sloping roof, and beautiful garden is a hidden gem in the heart of Ooty town. The Stone House represents the beginning of Ooty's journey as a hill station — a fitting metaphor for the beginning of your journey together.",
    planningDetails: [
      "Visit on a weekday for the quietest experience",
      "The garden is the best spot for photos",
      "The interior is not always open to the public — check with the tourism office",
      "Combine with a walk through the nearby Ooty town market",
    ],
    photoOps: "Historic stone cottage architecture, blue-grey stone walls, charming garden setting, colonial-era building details, Ooty town backdrop",
    nearbyCelebration: "Lunch at a nearby restaurant or explore Ooty market",
    nearbyHotel: "The Savoy by IHCL / Nahar's Residency",
  },
];

// ── Editor's Top Picks ──────────────────────────────────────────────────────

const editorPicks: ProposalLocation[] = proposalLocations.filter((loc) => loc.editorsPick);

// ── Internal Links ──────────────────────────────────────────────────────────

const internalLinks = [
  { label: "Proposal Ideas Hub", href: "/proposal-ideas" },
  { label: "Proposal Ideas in India", href: "/proposal-ideas/india" },
  { label: "Shimla Proposal Ideas", href: "/proposal-ideas/shimla-proposal-ideas" },
  { label: "Manali Proposal Ideas", href: "/proposal-ideas/manali-proposal-ideas" },
  { label: "Goa Proposal Ideas", href: "/proposal-ideas/goa-proposal-ideas" },
  { label: "Udaipur Proposal Ideas", href: "/proposal-ideas/udaipur-proposal-ideas" },
  { label: "Kochi Proposal Ideas", href: "/proposal-ideas/kochi-proposal-ideas" },
  { label: "Chennai Proposal Ideas", href: "/proposal-ideas/chennai-proposal-ideas" },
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
  { id: "editors-picks", label: "Editor's Top Picks" },
  { id: "editors-awards", label: "Ooty Proposal Awards" },
  { id: "luxury-vs-budget", label: "Luxury vs Budget" },
  { id: "comparison-table", label: "Location Comparison" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "weather-guide", label: "Weather Guide" },
  { id: "sunrise-vs-sunset", label: "Sunrise vs Sunset" },
  { id: "budget-guide", label: "Budget Guide" },
  { id: "proposal-packages", label: "Proposal Packages" },
  { id: "photography-guide", label: "Photography Guide" },
  { id: "proposal-ideas", label: "25 Best Ooty Proposal Ideas" },
  { id: "weekend-itinerary", label: "Weekend Itinerary" },
  { id: "proposal-checklist", label: "Proposal Checklist" },
  { id: "common-mistakes", label: "Mistakes to Avoid" },
  { id: "nearby-experiences", label: "Nearby Experiences" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "tea-gardens", label: "Tea Gardens" },
  { id: "gardens-parks", label: "Gardens & Parks" },
  { id: "lakes-waterfalls", label: "Lakes & Waterfalls" },
  { id: "peaks-viewpoints", label: "Peaks & Viewpoints" },
  { id: "forests-meadows", label: "Forests & Meadows" },
  { id: "luxury-resort", label: "Luxury Resorts" },
  { id: "unique-experience", label: "Unique Experiences" },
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
      name: "Best Ooty Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
      description: "Discover 25 unforgettable Ooty proposal ideas with misty Nilgiri tea gardens, Botanical Garden blooms, Avalanche Lake serenity, luxury resorts, budgets, best seasons, photographer tips, and complete planning advice for the perfect Queen of Hills proposal.",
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
        { "@type": "ListItem", position: 3, name: "Ooty Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "Best Ooty Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
      description: "Discover 25 unforgettable Ooty proposal ideas with misty Nilgiri tea gardens, Botanical Garden blooms, Avalanche Lake serenity, luxury resorts, budgets, best seasons, photographer tips, and complete planning advice.",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
      publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      lastReviewed: REVIEWED_DATE,
      wordCount: 4600,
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
      name: "Best Ooty Proposal Ideas (2026): 25 Romantic Places & Complete Planning Guide",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in Ooty",
      description: "A comprehensive guide to planning the perfect Ooty proposal.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose the Season", text: "Pick October-June for pleasant weather or July-September for monsoon romance." },
        { "@type": "HowToStep", position: 2, name: "Set a Budget", text: "Determine your budget from free Botanical Garden proposals to luxury Savoy packages." },
        { "@type": "HowToStep", position: 3, name: "Select a Location", text: "Choose from 25 options — tea gardens, lakes, peaks, luxury resorts, or hidden gems." },
        { "@type": "HowToStep", position: 4, name: "Book in Advance", text: "Reserve hotels 3-4 weeks ahead, toy train tickets 2-3 weeks ahead, photographers 2-3 weeks ahead." },
        { "@type": "HowToStep", position: 5, name: "Plan the Moment", text: "Coordinate with your photographer, plan the surprise, and arrange post-proposal celebrations." },
      ],
    },
    {
      "@type": "Place",
      name: "Ooty",
      description: "Ooty (Udhagamandalam) is one of South India's most romantic hill stations in the Nilgiri Hills of Tamil Nadu.",
      address: { "@type": "PostalAddress", addressLocality: "Ooty", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    },
    {
      "@type": "TouristDestination",
      name: "Ooty Romantic Destinations",
      description: "The most romantic proposal spots in Ooty including the Government Botanical Garden, Avalanche Lake, Doddabetta Peak, and The Savoy by IHCL.",
      touristType: "Couples",
    },
  ],
};

// ── Helper ────────────────────────────────────────────────────────────────

function getLocationsByCategory(categoryIds: string[]): ProposalLocation[] {
  const categoryMap: Record<string, string[]> = {
    "tea-gardens": ["Tea Gardens"],
    "gardens-parks": ["Gardens & Parks"],
    "lakes-waterfalls": ["Lakes & Waterfalls"],
    "peaks-viewpoints": ["Peaks & Viewpoints"],
    "forests-meadows": ["Forests & Meadows"],
    "luxury-resort": ["Luxury Resort"],
    "unique-experience": ["Unique Experiences"],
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

export default function OotyProposalIdeasPage() {
  return (
    <>
      <Script id="ooty-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="min-h-screen bg-white" aria-label="Ooty Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage src={HERO_IMAGE} alt="Ooty Nilgiri Mountains with sprawling tea gardens, morning mist, and a serene lake" fill className="object-cover" priority variant="hero" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30">/</span>
                <span>Ooty</span>
                <span className="text-white/30">/</span>
                <span className="flex items-center gap-1.5"><Clock size={12} />{READING_TIME} min read</span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                Best Ooty Proposal Ideas (2026)
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From misty Nilgiri tea gardens and the blooming Government Botanical Garden to serene Avalanche Lake, luxury heritage resorts at The Savoy, and hidden meadows in the shola forests — your dream Ooty proposal starts here.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-[12px] text-white/50">
                <span className="flex items-center gap-1.5"><User size={12} />LoveVerse Editorial Team</span>
                <span className="flex items-center gap-1.5"><Calendar size={12} />Published July 24, 2026</span>
                <span className="flex items-center gap-1.5"><Shield size={12} /><span className="inline-flex items-center gap-1 rounded-full bg-green-500/20 px-2.5 py-0.5 text-[11px] font-medium text-green-300">Last Reviewed: July 24, 2026</span></span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-12">
            {/* SIDEBAR */}
            <aside className="hidden lg:block pt-16" aria-label="Table of Contents">
              <div className="sticky top-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B76E79] mb-4">On This Page</p>
                <nav className="space-y-2" aria-label="Section navigation">
                  {tocItems.map((item) => (
                    <a key={item.id} href={`#${item.id}`} className="block text-[13px] leading-[1.5] text-[#4a4a4a] transition-colors duration-200 hover:text-[#B76E79]">{item.label}</a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className="min-w-0 pt-12 pb-24">

              {/* Quick Answer */}
              <section id="quick-answer" className="scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Quick Answer</p>
                <h2 id="qa-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">What Are the Best Ooty Proposal Ideas?</h2>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Ooty proposal ideas</strong> combine the Queen of Hills' misty Nilgiri tea gardens with its colonial-era charm and natural beauty. For a <strong>tea garden proposal</strong>, Glenmorgan Tea Estate with rolling green tea bushes and misty mountain views is unmatched. Kodanad Viewpoint offers sweeping tea plantation panoramas at sunset. For <strong>luxury proposals</strong>, The Savoy by IHCL offers heritage elegance with manicured gardens and personalised proposal packages. <strong>Nature proposals</strong> at Avalanche Lake with its emerald waters and shola forests provide complete seclusion. The best time is October to June for pleasant weather or July to September for monsoon romance with lush greenery.
                  </p>
                </div>
              </section>

              {/* Trust Bar */}
              <section className="mt-16" aria-label="Quick overview">
                <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="flex items-center gap-1 text-[13px] text-amber-500">{"★".repeat(5)}</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">Updated 2026</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">25 Handpicked Places</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-green-600 font-medium">Budget ₹0–₹1,50,000</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Tea Garden Proposals", "Nilgiri Guide", "Lake Romance", "Free Checklist", "Budget Planner", "Local Secrets"].map((tag) => (
                      <span key={tag} className="rounded-full border border-[#B76E79]/20 bg-white px-4 py-1.5 text-[11px] font-medium text-[#B76E79]">{tag}</span>
                    ))}
                  </div>
                </div>
              </section>

              {/* Quick Facts */}
              <section id="quick-facts" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Quick Facts</p>
                <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Ooty Proposal at a Glance</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4">Best Tea Garden</td><td className="py-3 pr-4 font-medium">Glenmorgan Tea Estate</td><td className="py-3 pr-4">Free – ₹1,000</td><td className="py-3 pr-4">7-9 AM</td></tr>
                      <tr><td className="py-3 pr-4">Best Luxury</td><td className="py-3 pr-4 font-medium">The Savoy by IHCL</td><td className="py-3 pr-4">₹50,000-1,50,000</td><td className="py-3 pr-4">Sunset</td></tr>
                      <tr><td className="py-3 pr-4">Best Lake</td><td className="py-3 pr-4 font-medium">Avalanche Lake</td><td className="py-3 pr-4">Free – ₹2,000</td><td className="py-3 pr-4">9 AM – 2 PM</td></tr>
                      <tr><td className="py-3 pr-4">Best Unique</td><td className="py-3 pr-4 font-medium">Nilgiri Mountain Railway</td><td className="py-3 pr-4">₹250-2,000</td><td className="py-3 pr-4">Train timings</td></tr>
                      <tr><td className="py-3 pr-4">Best Viewpoint</td><td className="py-3 pr-4 font-medium">Doddabetta Peak</td><td className="py-3 pr-4">Free</td><td className="py-3 pr-4">Sunrise</td></tr>
                      <tr><td className="py-3 pr-4">Best Hidden</td><td className="py-3 pr-4 font-medium">Hidden Picnic Meadow</td><td className="py-3 pr-4">Free</td><td className="py-3 pr-4">10 AM – 2 PM</td></tr>
                      <tr><td className="py-3 pr-4">Best Garden</td><td className="py-3 pr-4 font-medium">Government Botanical Garden</td><td className="py-3 pr-4">₹50</td><td className="py-3 pr-4">7-9 AM</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Editor's Picks */}
              <section id="editors-picks" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Editor's Choice</p>
                <h2 id="picks-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Top 5 Ooty Proposal Ideas</h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">Our editorial team's handpicked selections for the most romantic proposal spots in Ooty.</p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {editorPicks.map((pick, idx) => (
                    <div key={idx} className="group relative rounded-xl border border-[#B76E79]/20 bg-white p-6 transition-all duration-300 hover:border-[#B76E79]/40 hover:shadow-lg">
                      <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#B76E79] text-[11px] font-bold text-white shadow-md">{idx + 1}</div>
                      <Star size={18} className="text-[#B76E79] mb-3" />
                      <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{pick.title}</h3>
                      <p className="mt-2 text-[12px] text-[#B76E79]/70 font-medium">{pick.location}</p>
                      <p className="mt-3 text-[13px] leading-[1.7] text-[#4a4a4a]">{pick.whyItWorks}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#B76E79]/10 px-3 py-1 text-[11px] font-medium text-[#B76E79]">{pick.budgetLabel}</span>
                        <span className="rounded-full bg-[#B76E79]/10 px-3 py-1 text-[11px] font-medium text-[#B76E79]">{pick.altitude}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Editor's Awards */}
              <section id="editors-awards" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Editor's Awards</p>
                <h2 id="awards-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Ooty Proposal Awards 2026</h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">Our editorial team's top picks across key categories.</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <p className="text-[24px] mb-2">🏆</p>
                    <h3 className="text-[15px] font-bold text-amber-800">Best Overall</h3>
                    <p className="mt-1 text-[13px] font-medium text-amber-700">Doddabetta Peak</p>
                    <p className="mt-1 text-[12px] text-amber-600">Highest point in the Nilgiris with 360-degree sunrise views.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <p className="text-[24px] mb-2">🌿</p>
                    <h3 className="text-[15px] font-bold text-green-800">Best Tea Garden</h3>
                    <p className="mt-1 text-[13px] font-medium text-green-700">Glenmorgan Tea Estate</p>
                    <p className="mt-1 text-[12px] text-green-600">Rolling emerald tea bushes with misty Nilgiri mountains.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <p className="text-[24px] mb-2">🚂</p>
                    <h3 className="text-[15px] font-bold text-blue-800">Most Unique</h3>
                    <p className="mt-1 text-[13px] font-medium text-blue-700">Nilgiri Mountain Railway</p>
                    <p className="mt-1 text-[12px] text-blue-600">UNESCO toy train through tea gardens — a romantic journey.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <p className="text-[24px] mb-2">🌅</p>
                    <h3 className="text-[15px] font-bold text-orange-800">Best Sunrise</h3>
                    <p className="mt-1 text-[13px] font-medium text-orange-700">Doddabetta Peak</p>
                    <p className="mt-1 text-[12px] text-orange-600">360-degree Nilgiri sunrise with mist-filled valleys.</p>
                  </div>
                  <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">
                    <p className="text-[24px] mb-2">💎</p>
                    <h3 className="text-[15px] font-bold text-purple-800">Best Luxury</h3>
                    <p className="mt-1 text-[13px] font-medium text-purple-700">The Savoy by IHCL</p>
                    <p className="mt-1 text-[12px] text-purple-600">Heritage luxury with manicured gardens and IHCL hospitality.</p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
                    <p className="text-[24px] mb-2">🤍</p>
                    <h3 className="text-[15px] font-bold text-rose-800">Most Private</h3>
                    <p className="mt-1 text-[13px] font-medium text-rose-700">Avalanche Lake</p>
                    <p className="mt-1 text-[12px] text-rose-600">Emerald lake surrounded by shola forests — complete seclusion.</p>
                  </div>
                </div>
              </section>

              {/* Luxury vs Budget */}
              <section id="luxury-vs-budget" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Comparison</p>
                <h2 id="luxury-budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Luxury vs Budget Proposal in Ooty</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]">Factor</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Luxury</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Budget</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium">Cost</td><td className="py-3 pr-4">₹25,000 – ₹1,50,000</td><td className="py-3 pr-4">₹0 – ₹5,000</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Location</td><td className="py-3 pr-4">The Savoy, Sterling Ooty</td><td className="py-3 pr-4">Botanical Garden, Pine Forest</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Accommodation</td><td className="py-3 pr-4">5-star heritage luxury resort</td><td className="py-3 pr-4">Budget hotel or homestay</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Photography</td><td className="py-3 pr-4">Professional ₹8,000-15,000</td><td className="py-3 pr-4">Local ₹2,000-5,000 or selfie</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Dinner</td><td className="py-3 pr-4">Private chef, wine pairing</td><td className="py-3 pr-4">Cafe dinner ₹1,000-2,500</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Privacy</td><td className="py-3 pr-4">Complete — private resort</td><td className="py-3 pr-4">Moderate to high</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Comparison Table */}
              <section id="comparison-table" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Compare Locations</p>
                <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Ooty Proposal Locations Compared</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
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
                      <tr><td className="py-3 pr-3 font-medium">Glenmorgan Tea Estate</td><td className="py-3 pr-3">High</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">Free-₹1,000</td><td className="py-3 pr-3">Very Low</td><td className="py-3 pr-3">Oct-Jun</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Botanical Garden</td><td className="py-3 pr-3">Moderate</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">₹50</td><td className="py-3 pr-3">Medium</td><td className="py-3 pr-3">Mar-Jun</td><td className="py-3 pr-3">★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Avalanche Lake</td><td className="py-3 pr-3">Very High</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">Free-₹2,000</td><td className="py-3 pr-3">Almost empty</td><td className="py-3 pr-3">Oct-May</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Doddabetta Peak</td><td className="py-3 pr-3">Moderate</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">Free</td><td className="py-3 pr-3">Medium</td><td className="py-3 pr-3">Oct-Jun</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">The Savoy by IHCL</td><td className="py-3 pr-3">Very High</td><td className="py-3 pr-3">Ultra</td><td className="py-3 pr-3">₹50,000+</td><td className="py-3 pr-3">Private</td><td className="py-3 pr-3">Year-round</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Toy Train</td><td className="py-3 pr-3">Moderate</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">₹250-2,000</td><td className="py-3 pr-3">Medium</td><td className="py-3 pr-3">Oct-Jun</td><td className="py-3 pr-3">★★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Pine Forest</td><td className="py-3 pr-3">Moderate</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">Free</td><td className="py-3 pr-3">Low-Medium</td><td className="py-3 pr-3">Year-round</td><td className="py-3 pr-3">★★★★</td></tr>
                      <tr><td className="py-3 pr-3 font-medium">Hidden Tea Trails</td><td className="py-3 pr-3">Very High</td><td className="py-3 pr-3">Low</td><td className="py-3 pr-3">Free</td><td className="py-3 pr-3">Almost empty</td><td className="py-3 pr-3">Oct-May</td><td className="py-3 pr-3">★★★★★</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Best Time */}
              <section id="best-time" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Best Time</p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Best Time to Propose in Ooty</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <Flower2 size={20} className="text-green-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-green-800">Spring-Summer (Mar-Jun)</h3>
                    <p className="mt-2 text-[13px] text-green-700">Pleasant weather, blooming gardens</p>
                    <p className="mt-1 text-[12px] text-green-600">15-28°C. Best for garden proposals, tea walks, and viewpoints. Peak season — book ahead.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <Sun size={20} className="text-amber-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-amber-800">Autumn (Sep-Nov)</h3>
                    <p className="mt-2 text-[13px] text-amber-700">Crisp air, misty mornings</p>
                    <p className="mt-1 text-[12px] text-amber-600">10-22°C. Best for lakes, photography. Spectacular views. Fewer tourists. Great value.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <Thermometer size={20} className="text-blue-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-blue-800">Winter (Dec-Feb)</h3>
                    <p className="mt-2 text-[13px] text-blue-700">Cool weather, morning frost</p>
                    <p className="mt-1 text-[12px] text-blue-600">5-20°C. Best for cosy resort proposals, bonfires. Christmas magic. Pack woollens.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <Cloud size={20} className="text-orange-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-orange-800">Monsoon (Jul-Aug)</h3>
                    <p className="mt-2 text-[13px] text-orange-700">Lush green, misty landscapes</p>
                    <p className="mt-1 text-[12px] text-orange-600">12-22°C. Lush greenery, waterfalls at peak. Budget rates. Have backup indoor plan.</p>
                  </div>
                </div>
              </section>

              {/* Weather Guide */}
              <section id="weather-guide" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Weather Guide</p>
                <h2 id="weather-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Ooty Weather & Altitude Guide</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]">Month</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Avg Temp</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Rainfall</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Crowd</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Hotel Rates</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium">January</td><td className="py-3 pr-4">5-18°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">High</td><td className="py-3 pr-4">Peak</td><td className="py-3 pr-4">New Year, cosy resorts</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">February</td><td className="py-3 pr-4">6-20°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Clear skies, fewer crowds</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">March-May</td><td className="py-3 pr-4">12-28°C</td><td className="py-3 pr-4">Low-Med</td><td className="py-3 pr-4">High</td><td className="py-3 pr-4">Peak</td><td className="py-3 pr-4">Flower show, garden proposals</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">June</td><td className="py-3 pr-4">14-24°C</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Pre-monsoon greenery</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">July-Aug</td><td className="py-3 pr-4">12-22°C</td><td className="py-3 pr-4">Heavy</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Monsoon romance, budget</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">September</td><td className="py-3 pr-4">11-21°C</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Best value, lush landscapes</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Oct-Nov</td><td className="py-3 pr-4">8-20°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Medium</td><td className="py-3 pr-4">Best photography, clear skies</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">December</td><td className="py-3 pr-4">5-17°C</td><td className="py-3 pr-4">Low</td><td className="py-3 pr-4">Very High</td><td className="py-3 pr-4">Peak</td><td className="py-3 pr-4">Christmas, festive romance</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
                  <p className="text-[13px] text-amber-800"><strong>Altitude Note:</strong> Ooty is at 2,240 metres. Doddabetta Peak at 2,637 metres is the highest point in the Nilgiris. The temperature drops 5-10°C from Ooty town to Doddabetta — carry an extra layer. Fog is common November-February mornings, reducing visibility at viewpoints until 9-10 AM.</p>
                </div>
              </section>

              {/* Sunrise vs Sunset */}
              <section id="sunrise-vs-sunset" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Timing</p>
                <h2 id="sun-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Sunrise vs Sunset Proposals in Ooty</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold">Factor</th>
                        <th className="py-3 pr-4 font-bold">Sunrise (6-7:30 AM)</th>
                        <th className="py-3 pr-4 font-bold">Sunset (5-6:30 PM)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium">Light</td><td className="py-3 pr-4">Soft golden alpenglow</td><td className="py-3 pr-4">Warm golden hour</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Crowds</td><td className="py-3 pr-4">Minimal — almost empty</td><td className="py-3 pr-4">Moderate at popular spots</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Temperature</td><td className="py-3 pr-4">Coldest (5-10°C)</td><td className="py-3 pr-4">Cooling, pleasant (15-20°C)</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Best Locations</td><td className="py-3 pr-4">Doddabetta, Elk Hill, Wenlock Downs</td><td className="py-3 pr-4">Kodanad, The Savoy, Ooty Lake</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] text-[#4a4a4a]"><strong>Timing Tip:</strong> For Doddabetta sunrise, the gate opens at 6 AM — reach by 5:30-6 AM. Check visibility the night before as fog can obscure the view. For Kodanad sunset, arrive by 4:30 PM to watch the light change over the tea gardens.</p>
                </div>
              </section>

              {/* Budget Guide */}
              <section id="budget-guide" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Budget Guide</p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Ooty Proposal Budget Guide</h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold">Budget Level</th>
                        <th className="py-3 pr-4 font-bold">Cost Range</th>
                        <th className="py-3 pr-4 font-bold">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium">Free</td><td className="py-3 pr-4">₹0</td><td className="py-3 pr-4">Doddabetta Peak, Pine Forest, Wenlock Downs</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Budget</td><td className="py-3 pr-4">Under ₹2,000</td><td className="py-3 pr-4">Botanical Garden, Ooty Lake, local cafe</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Medium</td><td className="py-3 pr-4">₹5,000-15,000</td><td className="py-3 pr-4">Destiny Farm Stay, Club Mahindra dinner</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">High</td><td className="py-3 pr-4">₹15,000-50,000</td><td className="py-3 pr-4">Sterling Ooty, Club Mahindra premium</td></tr>
                      <tr><td className="py-3 pr-4 font-medium">Ultra Luxury</td><td className="py-3 pr-4">₹50,000+</td><td className="py-3 pr-4">The Savoy by IHCL</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="text-[15px] font-bold text-green-800 mb-3">Money-Saving Tips</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Visit in September or February for 30-50% lower rates</li>
                      <li className="flex items-start gap-2 text-[12px] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Doddabetta Peak and Pine Forest are free</li>
                      <li className="flex items-start gap-2 text-[12px] text-green-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Botanical Garden entry just ₹50 — best value in Ooty</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
                    <h3 className="text-[15px] font-bold text-amber-800 mb-3">What Costs What</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" />Volvo bus from Bangalore: ₹800-1,500 per person</li>
                      <li className="flex items-start gap-2 text-[12px] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" />Mid-range hotel: ₹2,000-4,000 per night</li>
                      <li className="flex items-start gap-2 text-[12px] text-amber-700"><CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" />Proposal photographer: ₹3,000-12,000</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Photography Guide */}
              <section id="photography-guide" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Photography</p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Ooty Proposal Photography Guide</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Best Times for Photos</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Golden hour in Ooty — the first hour after sunrise and the last hour before sunset — provides the most flattering natural light. At Doddabetta Peak, sunrise light turning the mountains pink creates a spectacular backdrop. For tea garden proposals, early morning (7-9 AM) mist combined with soft golden light creates magical images. Avoid harsh midday sun (11 AM-2 PM).</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Hiring a Photographer</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Hire an Ooty-based photographer who knows tea garden locations and lighting in misty conditions. Many Coimbatore and Bangalore photographers travel to Ooty for shoots. Budget ₹3,000-12,000. For tea estate shoots, confirm the photographer has prior permission arranged. Ask for sample tea garden proposal galleries before booking.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Best Photo Locations</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Doddabetta Peak offers dramatic 360-degree Nilgiri views. Glenmorgan Tea Estate provides iconic tea garden settings. Avalanche Lake creates stunning natural reflections. The Botanical Garden's Italian Garden offers formal elegance. Pine Forest provides enchanted corridors with dappled light. The Savoy's lawns create a luxury heritage setting.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Misty Conditions Tips</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Ooty's mist acts as a natural diffuser. Use wider apertures (f/1.8-f/2.8) for separation. Morning mist clears by 9-10 AM. Carry lens wipes. Use a polarizing filter to reduce glare. The mist hovering over tea bushes creates dreamlike atmospheres perfect for romantic portraits.</p>
                  </div>
                </div>
              </section>

              {/* 25 Proposal Ideas */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">The Complete List</p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">25 Best Ooty Proposal Ideas</h2>
                <p className="mt-4 text-[15px] text-[#4a4a4a]">Explore our curated selection of 25 Ooty proposal locations, organised by category.</p>

                <nav className="mt-8 flex flex-wrap gap-2" aria-label="Proposal categories">
                  {groupedCategories.map((cat) => (
                    <a key={cat.id} href={`#cat-${cat.id}`} className="rounded-full border border-[#B76E79]/20 px-4 py-2 text-[12px] font-medium text-[#4a4a4a] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5 hover:text-[#B76E79]">{cat.label}</a>
                  ))}
                </nav>

                {groupedCategories.map((cat) => {
                  const locations = getLocationsByCategory([cat.id]);
                  if (locations.length === 0) return null;
                  return (
                    <section key={cat.id} id={`cat-${cat.id}`} className="mt-16 scroll-mt-24">
                      <h3 id={`cat-${cat.id}-heading`} className="font-['Playfair_Display'] text-[24px] sm:text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171717] border-b border-[#B76E79]/20 pb-4">{cat.label}</h3>
                      <div className="mt-8 grid gap-8 sm:grid-cols-2">
                        {locations.map((loc, idx) => (
                          <article key={idx} className="group rounded-xl border border-[#171717]/10 p-6 transition-all hover:border-[#B76E79]/30 hover:shadow-md">
                            <div className="flex items-start justify-between gap-4">
                              <h4 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] group-hover:text-[#B76E79]">{loc.title}</h4>
                              {loc.editorsPick && <span className="shrink-0 rounded-full bg-[#B76E79]/10 px-3 py-1 text-[10px] font-semibold text-[#B76E79]">Editor's Pick</span>}
                            </div>
                            <p className="mt-2 text-[12px] text-[#B76E79]/70 font-medium flex items-center gap-1.5"><MapPin size={12} />{loc.location}</p>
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
                                  <li key={tipIdx} className="flex items-start gap-2 text-[12px] text-[#4a4a4a]"><CheckCircle size={12} className="mt-0.5 shrink-0 text-[#B76E79]" />{tip}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Photo Ops</p>
                              <p className="text-[12px] text-[#4a4a4a]">{loc.photoOps}</p>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Celebrate After</p>
                              <p className="text-[12px] text-[#4a4a4a]">{loc.nearbyCelebration}</p>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Nearby Hotel</p>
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
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Itinerary</p>
                <h2 id="itinerary-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Ooty Proposal Weekend Itinerary</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 1</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold mb-3">Arrival & Garden Walk</h3>
                    <ul className="space-y-2 text-[13px]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Arrive in Ooty via Coimbatore airport</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Check into The Savoy or Sterling Ooty</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Evening walk at Botanical Garden</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Dinner at Shinkows or Nahar's rooftop</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 2</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold mb-3">The Proposal Day</h3>
                    <ul className="space-y-2 text-[13px]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Sunrise at Doddabetta Peak</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Breakfast at your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" /><strong>THE PROPOSAL</strong></li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Celebration dinner at The Savoy</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 3</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold mb-3">Celebration & Departure</h3>
                    <ul className="space-y-2 text-[13px]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Late breakfast at your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Toy train ride to Coonoor</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Explore Coonoor tea estates & lunch</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Depart with memories to last a lifetime</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Checklist */}
              <section id="proposal-checklist" className="mt-24 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Checklist</p>
                <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Ooty Proposal Planning Checklist</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { item: "Choose proposal location and book 3-4 weeks ahead", done: true },
                    { item: "Book transport to Ooty (flight to Coimbatore or bus)", done: true },
                    { item: "Reserve hotel for the proposal weekend", done: true },
                    { item: "Hire proposal photographer and confirm timing", done: true },
                    { item: "Arrange the ring — keep in hotel safe till the moment", done: false },
                    { item: "Book post-proposal celebration dinner", done: false },
                    { item: "Plan backup option in case of rain or fog", done: false },
                    { item: "Book toy train tickets if proposing on the NMR", done: false },
                    { item: "Contact tea estate for photography permission", done: false },
                    { item: "Pack light woollens — evenings get cool year-round", done: false },
                  ].map((check, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-lg border border-[#171717]/10 p-4">
                      <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${check.done ? "border-green-500 bg-green-50" : "border-[#B76E79]/30"}`}>
                        {check.done && <CheckCircle size={14} className="text-green-500" />}
                      </div>
                      <p className={`text-[13px] ${check.done ? "text-[#4a4a4a] line-through opacity-50" : "text-[#171717]"}`}>{check.item}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Common Mistakes */}
              <section id="common-mistakes" className="mt-24 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Mistakes to Avoid</p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Common Ooty Proposal Mistakes</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at the Botanical Garden on a weekend or Monday", fix: "The garden is closed on Mondays and crowded on weekends. Go on a weekday morning (Tuesday-Thursday, 7 AM) for the best experience." },
                    { mistake: "Not booking the Nilgiri Mountain Railway tickets in advance", fix: "Book observation car tickets 2-3 weeks in advance via IRCTC. The Ooty-Coonoor stretch is the most scenic." },
                    { mistake: "Not checking weather and fog conditions", fix: "Ooty fog can obscure views at Doddabetta and Kodanad, especially November-February. Check visibility the night before." },
                    { mistake: "Skipping tea estate photography permission", fix: "Contact the estate office 2-3 days in advance. Some charge ₹500-1,000 for a photography permit." },
                    { mistake: "Underestimating weekend traffic", fix: "Start early (before 8 AM) to beat traffic. Pre-book taxis the night before. Drive to Avalanche takes 45-60 mins." },
                  ].map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-[#B76E79]/10 p-5">
                      <p className="text-[13px] font-bold text-[#171717] mb-1"><span className="text-[#B76E79]">Mistake {idx + 1}:</span> {item.mistake}</p>
                      <p className="text-[13px] text-[#4a4a4a]"><strong>Fix:</strong> {item.fix}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Nearby Experiences */}
              <section id="nearby-experiences" className="mt-24 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Nearby Experiences</p>
                <h2 id="nearby-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Romantic Experiences Near Ooty</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <Heart size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Nilgiri Mountain Railway</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">UNESCO World Heritage toy train from Ooty to Coonoor through tea gardens and tunnels — one of the most romantic train rides in the world.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <Heart size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Coonoor Day Trip</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Explore charming Coonoor with its tea estates, Sim's Park, Needle Rock viewpoint, and the Tea Museum. Just 19 km from Ooty.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <Heart size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Pykara Lake & Falls</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">A scenic drive through Wenlock Downs to Pykara Lake and spectacular Pykara Falls. Perfect for a romantic day out in nature.</p>
                  </div>
                </div>
              </section>

              {/* FAQ */}
              <section id="faq" className="mt-24 scroll-mt-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Frequently Asked Questions</p>
                <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Everything About Ooty Proposal Ideas</h2>
                <div className="mt-10 space-y-4">
                  {faqItems.map((faq) => (
                    <details key={faq.question} className="group border-b border-[#171717]/10 pb-4">
                      <summary className="flex cursor-pointer items-center justify-between py-3 text-[15px] font-medium text-[#171717] marker:hidden">
                        {faq.question}
                        <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45">+</span>
                      </summary>
                      <div className="mt-2 text-[14px] leading-[1.9] text-[#4a4a4a]">{faq.answer}</div>
                    </details>
                  ))}
                </div>
              </section>

              {/* Related Guides */}
              <section id="related" className="mt-24 scroll-mt-24">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Related Guides</p>
                  <h2 id="related-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">More LoveVerse Guides for Your Proposal</h2>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {internalLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5">
                      <span className="text-[14px] font-medium text-[#171717] transition-colors group-hover:text-[#B76E79]">{link.label}</span>
                      <ArrowRight size={14} className="text-[#B76E79]/40 transition-all group-hover:text-[#B76E79] group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </section>

              {/* More Destinations */}
              <section className="mt-16 scroll-mt-24">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">More Destinations</p>
                  <h2 id="destinations-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Explore More Proposal Destinations</h2>
                </div>
                <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { label: "Shimla", href: "/proposal-ideas/shimla-proposal-ideas" },
                    { label: "Manali", href: "/proposal-ideas/manali-proposal-ideas" },
                    { label: "Goa", href: "/proposal-ideas/goa-proposal-ideas" },
                    { label: "Udaipur", href: "/proposal-ideas/udaipur-proposal-ideas" },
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
                    <Link key={dest.label} href={dest.href} className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-5 py-4 transition-all hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5">
                      <span className="text-[14px] font-medium text-[#171717] transition-colors group-hover:text-[#B76E79]">{dest.label}</span>
                      <ArrowRight size={14} className="text-[#B76E79]/40 transition-all group-hover:text-[#B76E79] group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </section>

              {/* EEAT */}
              <section className="mt-24">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">How We Research</p>
                  <h2 id="trust-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">Our Approach to Quality Content</h2>
                </div>
                <div className="mt-10 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Star size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Thorough Research</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Our team researches each Ooty proposal location using official Tamil Nadu Tourism Board information and verified local resources.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Locally Informed</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Location details come from official sources and verified traveller experiences. We update information as venues change.</p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Shield size={24} className="text-[#B76E79]" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold">Genuinely Helpful</h3>
                    <p className="mt-2 text-[13px] text-[#4a4a4a]">Every tip and budget estimate is designed to help you plan a successful proposal with practical, actionable advice.</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                  <Shield size={12} />
                  <span>Updated by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 24, 2026</span>
                </div>
              </section>

            </div>
          </div>
        </div>

        {/* Final CTA */}
        <section className="mt-40 relative overflow-hidden bg-[#171717] px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="relative z-10 text-center max-w-[700px] mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">Your Love Story Starts Here</p>
            <h2 className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              Ready to Pop the Question in <span className="block italic text-[#B76E79]">Ooty?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From misty Nilgiri tea gardens at Glenmorgan and serene Avalanche Lake to the heritage luxury of The Savoy by IHCL and panoramic sunrise at Doddabetta Peak — choose your perfect Ooty spot.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/proposal-ideas" className="inline-flex items-center gap-3 border-b-2 border-[#B76E79] pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors hover:text-[#B76E79]">
                Explore All Proposal Ideas <ArrowRight size={14} />
              </Link>
              <Link href="/quotes" className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors hover:text-[#B76E79] hover:border-[#B76E79]">
                Proposal Quotes <ArrowRight size={14} />
              </Link>
              <Link href="/gifts/proposal-gifts" className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors hover:text-[#B76E79] hover:border-[#B76E79]">
                Proposal Gifts <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}