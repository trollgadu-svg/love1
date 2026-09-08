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

const SLUG = "udaipur-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004415/resized_pexels-visuals-media-2153719228-33230283_pjg8rp.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 14;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "25 Best Udaipur Proposal Ideas (2026) | Luxury & Romantic Spots",
  description:
    "Discover 25 breathtaking Udaipur proposal ideas — from Lake Palace sunsets and Oberoi Udaivilas luxury to hidden ghats and private boat proposals. Complete planning guide with budgets, photographer tips, and seasonal advice.",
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
    title: "25 Best Udaipur Proposal Ideas (2026) | Luxury & Romantic Spots",
    description:
      "Discover 25 breathtaking Udaipur proposal ideas — from Lake Palace sunsets and Oberoi Udaivilas luxury to hidden ghats and private boat proposals. Complete planning guide with budgets and tips.",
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
        alt: "Udaipur proposal ideas — Lake Pichola sunset view with City Palace and Lake Palace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Udaipur Proposal Ideas (2026) | Luxury & Romantic Spots",
    description:
      "Discover 25 breathtaking Udaipur proposal ideas — from Lake Palace sunsets and Oberoi Udaivilas luxury to hidden ghats and private boat proposals.",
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
  difficulty: string;
  nearbyCelebration: string;
  nearbyHotel: string;
  editorsPick?: boolean;
}

// ── FAQ Data ─────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "What is the most romantic place to propose in Udaipur?",
    answer:
      "The Taj Lake Palace — floating on Lake Pichola — is widely considered the most romantic proposal spot in Udaipur. The 360-degree views of the lake, City Palace, and Aravalli Hills create an unmatched setting. The Oberoi Udaivilas is the top luxury alternative with its stunning infinity pool overlooking the lake. For a more intimate experience, a private boat ride on Lake Pichola at sunset offers breathtaking views of the palace lights reflecting on the water.",
  },
  {
    question: "Which luxury hotel in Udaipur offers the best proposal experience?",
    answer:
      "The Oberoi Udaivilas offers the ultimate luxury proposal experience with its private infinity pool overlooking Lake Pichola, award-winning spa, and personalised proposal packages. Taj Lake Palace offers a unique floating palace setting that feels like a private island. The Leela Palace Udaipur and Raffles Udaipur also offer exceptional proposal packages. Most luxury hotels have dedicated wedding and proposal planners who will organise everything from flower decorations to photographers and celebratory dinners.",
  },
  {
    question: "What is the best time of year to propose in Udaipur?",
    answer:
      "October to March is the best time with pleasant temperatures (12-28°C) and clear skies. December and January are the coolest months with crisp mornings perfect for lakeside proposals. February offers pleasant weather with fewer crowds than December. April to June is hot (35-42°C) but great for swimming pool proposals at luxury resorts. July to September is monsoon season — the city turns lush green and the lakes fill up, making for incredibly romantic rain-soaked proposal moments.",
  },
  {
    question: "Can I propose on a budget in Udaipur?",
    answer:
      "Absolutely. A rooftop dinner proposal at a budget-friendly hotel with views of Lake Pichola costs under ₹2,000. Proposing at public spots like Gangaur Ghat or Ambrai Ghat is free — you only pay for flowers and maybe a small setup. Budget hotels near the lake start at ₹1,500-3,000 per night. Local photographers charge ₹3,000-8,000 for a proposal shoot. Street-side cafes with lake views offer meals for ₹500-1,500. The ring is the major cost regardless of budget.",
  },
  {
    question: "Do I need to hire a proposal planner in Udaipur?",
    answer:
      "While not mandatory, a local proposal planner can be invaluable for coordinating logistics. They handle flower arrangements, photographer coordination, restaurant bookings, and surprise elements. Many hotels offer in-house proposal planners at no extra cost. Independent planners charge ₹10,000-25,000 for complete proposal planning. For simple public proposals, you can manage everything yourself. For elaborate setups like a private boat or palace dinner, a planner saves significant stress.",
  },
  {
    question: "What are the best sunset proposal spots in Udaipur?",
    answer:
      "Sajjangarh (Monsoon Palace) offers the most iconic sunset view over Udaipur's lakes and palaces. Ambrai Ghat provides stunning sunset views with the Taj Lake Palace and Jag Mandir silhouetted against the sky. The Oberoi Udaivilas sunset boat on Lake Pichola is pure magic. Gangaur Ghat at sunset is romantic with its stepped architecture and lake views. Bahubali Hills offers a panoramic sunset view without tourist crowds.",
  },
  {
    question: "Is Udaipur safe for a surprise proposal?",
    answer:
      "Udaipur is extremely safe for proposals. It is one of India's most tourist-friendly cities with excellent infrastructure. Luxury hotels have high security and privacy standards. Public places like ghats and gardens have security personnel but are generally safe. For surprise elements like hidden photographers, coordinate with your hotel or planner in advance. Always keep your ring in a secure place — the hotel safe is recommended when not in use.",
  },
  {
    question: "What budget do I need for a Udaipur proposal?",
    answer:
      "A budget proposal costs under ₹2,000 — a rooftop dinner or ghat proposal with flowers. A mid-range proposal costs ₹5,000-15,000 including a nice dinner, decorations, and a photographer. A luxury hotel proposal with a private dinner setup costs ₹15,000-50,000. A Taj Lake Palace proposal starting with a private boat and ending with dinner costs ₹30,000-80,000. The Oberoi Udaivilas premium proposal package can cost ₹50,000-1,50,000. These exclude the ring and accommodation.",
  },
  {
    question: "How do I find a good proposal photographer in Udaipur?",
    answer:
      "Search Instagram and wedding photography directories for Udaipur-based photographers. Many Udaipur wedding photographers also offer proposal shoots. Ask for sample proposal galleries to see their candid shot style. A good proposal photographer charges ₹5,000-20,000. Ensure they have experience with surprise shoots — hiding with a long lens while capturing the moment. Some photographers offer drone footage as an add-on for ₹3,000-8,000 extra.",
  },
  {
    question: "Can I propose at Taj Lake Palace without staying there?",
    answer:
      "Yes, but it requires advance planning. Non-guests can access Taj Lake Palace for dining at their restaurants. Book a dinner reservation at Bhairo or Neel Kamal restaurants and coordinate with the hotel to arrange a proposal setup. Alternatively, book a sunset boat tour that passes by the palace and arrange a proposal on the boat with the palace as backdrop. The hotel's proposal team can assist with special arrangements even for non-guests.",
  },
  {
    question: "Which Udaipur restaurant offers the best proposal dinner?",
    answer:
      "Ambrai Restaurant at Amet Haveli offers stunning lakeside dining with the Taj Lake Palace and Jag Mandir in view — unparalleled for a proposal dinner. Upre by 1559 AD offers a rooftop setting with panoramic city and lake views. Bhairo at Taj Lake Palace offers exquisite Rajasthani cuisine in an elegant palace setting. Savage Garden offers a romantic garden setting with fairy lights and live music.",
  },
  {
    question: "What is the best way to propose on Lake Pichola?",
    answer:
      "A private sunset boat tour is the most romantic way to propose on Lake Pichola. Several operators offer private shikara or motorboat tours with flower decorations, candles, and sometimes a small cake. The boat glides past the Taj Lake Palace, Jag Mandir, and City Palace as the sun sets. Arrange with the boat operator to stop at a scenic spot where you can pop the question with the palace silhouetted against the golden sky.",
  },
  {
    question: "Is October a good month for a Udaipur proposal?",
    answer:
      "October is one of the best months. Summer heat subsides, the monsoon rains have just ended leaving the city lush green, and the lakes are full. Daytime temperatures are 28-33°C, evenings are 18-22°C — perfect for outdoor and lakeside proposals. The city is less crowded than November-December peak season. Hotel rates are reasonable. Book at least 3-4 weeks in advance for preferred spots.",
  },
  {
    question: "What are some unique proposal ideas in Udaipur?",
    answer:
      "A hot air balloon proposal over Udaipur's lakes and palaces offers a truly unique experience. A private dinner on a rooftop with live Rajasthani folk music adds cultural richness. A proposal at Sajjangarh Monsoon Palace at sunset with the entire city of Udaipur visible below is unforgettable. A horse-drawn carriage ride through the old city ending at a romantic restaurant is charming. A boat proposal on Fateh Sagar Lake with the Nehru Garden in the background offers a unique setting away from Pichola crowds.",
  },
  {
    question: "Which Udaipur location offers the most privacy for a proposal?",
    answer:
      "Bahubali Hills offers the highest privacy — a quiet hilltop with panoramic views and almost no tourists. The Oberoi Udaivilas guest rooms and private pools offer complete luxury privacy. A private boat on Fateh Sagar Lake is more secluded than Lake Pichola. Rural areas around Badi Lake offer isolated natural settings. The Leela Palace's private beach on the lake offers exclusive access for hotel guests.",
  },
  {
    question: "Can I combine a Udaipur proposal with a destination wedding planning trip?",
    answer:
      "Yes, Udaipur is one of India's top destination wedding locations. Many couples combine a proposal with venue scouting and vendor meetings. The advantage is you can visit potential wedding venues like the City Palace, Jag Mandir, or luxury hotels while the surprise proposal is fresh. Some hotels offer combined proposal-and-wedding-planning packages. This approach works best with a 4-7 day trip.",
  },
  {
    question: "What should I wear for a Udaipur proposal?",
    answer:
      "For a lakeside or boat proposal, smart casual or semi-formal works well. For luxury hotel proposals, consider ethnic wear — a lehenga or saree for her, a bandhgala or sherwani for him — which photographs beautifully against the palace architecture. Evening proposals at hotels require smart formal. For hilltop spots like Sajjangarh or Bahubali Hills, comfortable but photogenic clothing with light layers is recommended as it gets breezy.",
  },
  {
    question: "How early should I plan an Udaipur proposal?",
    answer:
      "Start planning 4-8 weeks in advance for a stress-free experience. Luxury hotel proposals require 2-3 weeks advance booking. Private boat tours can be booked 1-2 weeks ahead. Photographers should be booked 2-4 weeks in advance during peak season (Oct-Feb). For December proposals, book everything 4-6 weeks ahead. Simpler public proposals need just a few days of planning — scout the location beforehand, choose a time with good light, and have a backup plan in case of crowds.",
  },
  {
    question: "What is the cheapest way to propose in Udaipur?",
    answer:
      "Propose at Gangaur Ghat or Ambrai Ghat at sunset — free entry with stunning Lake Pichola views. Bring a small bouquet and ring, and ask a fellow tourist to take photos. Budget is just the flowers and ring. For minimal extra cost, book a table at a rooftop cafe with lake views (₹800-1,500 for two). A picnic at Saheliyon Ki Bari gardens costs just the entry fee of ₹50 and packed snacks.",
  },
  {
    question: "Which Udaipur hotels offer proposal packages?",
    answer:
      "Almost all luxury hotels in Udaipur offer proposal packages. The Oberoi Udaivilas offers the most comprehensive package including private dinner, flower bath, photographer, and spa treatment. Taj Lake Palace offers a 'Romantic Escape' with boat transfer, dinner, and private butler. The Leela Palace offers lakeside dinner setups. Raffles Udaipur offers private cabana proposals. Budget options include Trident Udaipur and Fatehgarh which offer romantic dinner setups at more accessible prices.",
  },
];

// ── 25 Udaipur Proposal Locations ───────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── LAKE PROPOSALS ──
  {
    title: "Taj Lake Palace Floating Proposal",
    location: "Taj Lake Palace, Lake Pichola",
    category: "Lake Palace",
    bestTime: "5:00-7:00 PM (Oct-Mar)",
    budget: "₹30,000-80,000 for dinner and setup",
    budgetLabel: "Luxury",
    privacy: "Very High — exclusive palace hotel",
    crowd: "Private — just guests",
    whyItWorks: "Proposing at Taj Lake Palace is the ultimate Udaipur proposal. This ethereal white marble palace appears to float on the crystal-clear waters of Lake Pichola. Surrounded by 360-degree water views with the Aravalli Hills in the distance, the setting feels like a Mughal miniature painting come to life. The palace's proposal team can arrange a private terrace dinner with flower petals, candles, and a dedicated photographer hidden behind the marble jaali screens.",
    planningDetails: [
      "Book the 'Romantic Escape' package 3-4 weeks in advance",
      "The sunset terrace near the swimming pool offers the best views",
      "Arrive by the palace boat for a dramatic entrance",
      "Coordinate the exact proposal moment with the hotel's photographer",
    ],
    photoOps: "White marble palace floating on Lake Pichola, sunset reflections, intricate Mughal architecture",
    difficulty: "Easy (hotel arranges everything)",
    nearbyCelebration: "Dinner at Bhairo or Neel Kamal within the palace",
    nearbyHotel: "Taj Lake Palace (on-site)",
    editorsPick: true,
  },
  {
    title: "Private Shikara Boat at Sunset",
    location: "Lake Pichola, near Gangaur Ghat",
    category: "Lake Proposal",
    bestTime: "4:30-6:30 PM",
    budget: "₹3,000-12,000 for private shikara",
    budgetLabel: "Medium",
    privacy: "Very High — private boat",
    crowd: "Private — just the two of you",
    whyItWorks: "A private shikara boat gliding across Lake Pichola as the sun sets behind the City Palace is pure romance. The boat ride takes you past the Taj Lake Palace, Jag Mandir, and the marble ghats — all bathed in golden light. The gentle lapping of water against the wooden hull, cool lake breeze, and 360-degree palace views create an atmosphere that makes the answer feel inevitable. Arrange flower petals on the boat cushions and a chilled bottle of sparkling wine.",
    planningDetails: [
      "Book a private shikara from Gangaur Ghat or Lal Ghat",
      "Request flower decorations on the boat in advance",
      "Best slot is 4:45-6:15 PM during peak season",
      "Hide a photographer on a nearby boat for candid shots",
    ],
    photoOps: "Shikara on Lake Pichola with Taj Lake Palace backdrop, golden sunset, City Palace silhouette",
    difficulty: "Easy",
    nearbyCelebration: "Ambrai Restaurant or Upre restaurant for dinner",
    nearbyHotel: "The Oberoi Udaivilas / Trident Udaipur",
    editorsPick: true,
  },
  {
    title: "Fateh Sagar Lake Island Proposal",
    location: "Nehru Garden, Fateh Sagar Lake",
    category: "Lake Proposal",
    bestTime: "4:00-6:30 PM",
    budget: "₹500-2,000 for entry and boat",
    budgetLabel: "Low",
    privacy: "Moderate — public garden but less crowded than Pichola",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Fateh Sagar Lake offers a more peaceful alternative to Lake Pichola. Nehru Garden, located on an island in the centre of the lake, is a lush green oasis with fountains and flowering plants. The calm waters, three hills framing the lake, and the majestic Sajjangarh Palace visible in the distance create a stunning natural amphitheatre. The island setting makes the proposal feel like a secret shared between just the two of you and the city of Udaipur watching from afar.",
    planningDetails: [
      "Take a boat from the Fateh Sagar jetty to Nehru Garden",
      "Visit on a weekday afternoon for minimal crowds",
      "The garden has a beautiful central fountain area",
      "Combine with a walk along the Fateh Sagar promenade",
    ],
    photoOps: "Garden island on blue lake, Sajjangarh Palace backdrop, sunset behind the hills",
    difficulty: "Easy",
    nearbyCelebration: "Walk along Fateh Sagar promenade for sunset ice cream",
    nearbyHotel: "The Leela Palace Udaipur / Trident Udaipur",
  },

  // ── LUXURY HOTELS ──
  {
    title: "Oberoi Udaivilas Infinity Pool Proposal",
    location: "The Oberoi Udaivilas, on Lake Pichola",
    category: "Luxury Hotel",
    bestTime: "5:30-7:00 PM",
    budget: "₹50,000-1,50,000 for proposal package",
    budgetLabel: "Ultra Luxury",
    privacy: "Very High — private resort setting",
    crowd: "Private — resort guests only",
    whyItWorks: "The Oberoi Udaivilas is consistently ranked among the world's best hotels. Its multi-tiered infinity pool appears to merge with Lake Pichola, creating an illusion of proposing on the water itself. The resort's proposal package includes a private dinner on a secluded terrace, flower-decorated pool area, dedicated proposal coordinator, professional photographer, and a couple's spa treatment. The architecture — inspired by the City Palace — provides a regal backdrop that elevates the moment into something truly extraordinary.",
    planningDetails: [
      "Book the 'Celebration of Love' package 3-4 weeks in advance",
      "The infinity pool at sunset is the most photographed spot",
      "The resort offers a private boat transfer from the City Palace jetty",
      "Consider the spa package for pre-proposal relaxation",
    ],
    photoOps: "Infinity pool merging with Lake Pichola, domed architecture, sunset over the lake and hills",
    difficulty: "Easy (resort arranges everything)",
    nearbyCelebration: "Already at Oberoi — dinner at Suryamahal restaurant",
    nearbyHotel: "The Oberoi Udaivilas (on-site)",
    editorsPick: true,
  },
  {
    title: "The Leela Palace Sunset Terrace Proposal",
    location: "The Leela Palace Udaipur, Fateh Sagar Lake",
    category: "Luxury Hotel",
    bestTime: "5:00-7:00 PM",
    budget: "₹25,000-60,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High — exclusive resort",
    crowd: "Low — resort guests only",
    whyItWorks: "The Leela Palace Udaipur sits regally on the banks of Fateh Sagar Lake with panoramic views of the Aravalli Hills. The Sunset Terrace is a sprawling deck overlooking the lake with the Sajjangarh Palace visible in the distance. The Rajasthani architecture, chhatris, and marble inlay work create an atmosphere of old-world royalty. Proposing here as the sky turns pink and orange over the lake feels like a scene from a period romance.",
    planningDetails: [
      "Book the Sunset Terrace dinner at least 2 weeks ahead",
      "Request flower decorations and a dedicated photographer",
      "The Jamuna Mahal restaurant offers a beautiful indoor dinner option",
      "Combine with a stay for the full Leela experience",
    ],
    photoOps: "Sunset terrace with lake views, Rajasthani architecture, Sajjangarh Palace in distance, chhatri silhouettes",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at Jamuna Mahal or private dinner on the terrace",
    nearbyHotel: "The Leela Palace Udaipur (on-site)",
    editorsPick: true,
  },
  {
    title: "Raffles Udaipur Private Cabana Proposal",
    location: "Raffles Udaipur, Udaisagar Lake",
    category: "Luxury Hotel",
    bestTime: "4:00-7:00 PM",
    budget: "₹20,000-50,000 for cabana and dinner",
    budgetLabel: "High",
    privacy: "Very High — exclusive resort away from city",
    crowd: "Private — resort guests only",
    whyItWorks: "Raffles Udaipur offers a secluded luxury experience on the shores of Udaisagar Lake, away from the tourist crowds. The private cabanas overlooking the lake provide an intimate cocoon for the proposal. The resort's design blends Mughal and Rajasthani architecture with contemporary luxury. The sense of being in your own private world makes the moment feel incredibly special and personal.",
    planningDetails: [
      "Book the private cabana at least 2 weeks in advance",
      "The sunset hours offer the most spectacular views",
      "Reserve a table at Writers Bar for post-proposal cocktails",
      "The resort can arrange a photographer discreetly",
    ],
    photoOps: "Private cabana with lake view, Mughal-Rajput architecture, sunset over Udaisagar, infinity water features",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at Writers Bar or The Dining Room",
    nearbyHotel: "Raffles Udaipur (on-site)",
  },
  {
    title: "Taj Aravali Resort Spa Proposal",
    location: "Taj Aravali Resort & Spa, Udaipur",
    category: "Luxury Hotel",
    bestTime: "5:00-7:00 PM",
    budget: "₹15,000-35,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High — resort set in 27 acres",
    crowd: "Low — resort guests",
    whyItWorks: "Taj Aravali Resort offers a unique luxury proposal away from the lakeside. Set in 27 acres of landscaped gardens with the Aravalli Hills as backdrop, the resort has multiple romantic spots including a heated infinity pool, the Pahadi restaurant with valley views, and the J Wellness Spa. The hilltop setting provides a different perspective of Udaipur — quieter, greener, and more intimate than the city centre.",
    planningDetails: [
      "Request the hill-facing dinner setup at Pahadi restaurant",
      "The infinity pool area at sunset is the best proposal spot",
      "Combine with a spa treatment for a full romantic experience",
      "The property is 20 minutes from the city — factor in travel time",
    ],
    photoOps: "Hilltop infinity pool, Aravalli landscape, sunset over the valley, luxury resort architecture",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at Pahadi or private dinner by the pool",
    nearbyHotel: "Taj Aravali Resort & Spa (on-site)",
  },

  // ── SUNSET / VIEWPOINTS ──
  {
    title: "Sajjangarh Monsoon Palace Sunset Proposal",
    location: "Sajjangarh (Monsoon Palace), Badi Road",
    category: "Viewpoint",
    bestTime: "4:30-6:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular sunset spot",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Perched atop a hill 944 metres above sea level, Sajjangarh Monsoon Palace offers a panoramic view of Udaipur's lakes, palaces, and the surrounding Aravalli Hills that is simply breathtaking. The late afternoon light paints the entire city in gold, and the sunset from here is legendary. Proposing with the entire City of Lakes spread out below creates a moment of pure awe. The monsoon palace itself — built by Maharana Sajjan Singh in 1884 — adds a touch of history and grandeur.",
    planningDetails: [
      "Visit on a weekday for significantly fewer crowds",
      "The upper terrace of the palace offers the widest panoramic views",
      "Arrive 45 minutes before sunset to secure the best spot",
      "Carry a light jacket — it gets breezy at this elevation",
    ],
    photoOps: "Panoramic Udaipur cityscape, three lakes visible, sunset over the Aravalli Hills, palace architecture",
    difficulty: "Moderate (steep drive up)",
    nearbyCelebration: "Sunset dinner at the palace cafeteria or return to city for dinner",
    nearbyHotel: "Taj Aravali Resort / The Oberoi Udaivilas",
    editorsPick: true,
  },
  {
    title: "Bahubali Hills Panoramic Proposal",
    location: "Bahubali Hills, near Badi Road",
    category: "Viewpoint",
    bestTime: "5:00-6:30 PM",
    budget: "Free; setup under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — relatively undiscovered",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Bahubali Hills is Udaipur's best-kept sunset secret. This hilltop offers a 270-degree view of Udaipur's lakes and palaces with virtually no tourist crowds. The quiet, natural setting — just windblown grass, rocky outcrops, and panoramic views — makes it an incredibly intimate proposal spot. The sunset from here is spectacular as the entire city of Udaipur turns golden and the lakes shimmer below. You'll likely have the entire hilltop to yourselves.",
    planningDetails: [
      "Access requires a 10-minute walk from the parking area",
      "Visit on a weekday for near-complete privacy",
      "Carry a blanket, water, and snacks",
      "The sunset view includes all three lakes of Udaipur",
    ],
    photoOps: "360-degree Udaipur panorama, three lakes in one frame, sunset over the city, natural hilltop setting",
    difficulty: "Easy (short walk from road)",
    nearbyCelebration: "Pack a sunset picnic or drive back to city for dinner",
    nearbyHotel: "Taj Aravali Resort / Trident Udaipur",
  },
  {
    title: "Neemach Mata Temple Hilltop",
    location: "Neemach Mata Temple, near Fateh Sagar Lake",
    category: "Viewpoint",
    bestTime: "5:30-7:00 PM",
    budget: "Free; setup under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — visited by locals at sunset",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Neemach Mata Temple sits on a hill overlooking Fateh Sagar Lake, offering stunning sunset views with the temple bells creating a peaceful soundtrack. The spiritual atmosphere adds a layer of meaning to the proposal. The hill offers a different perspective of the lake — framed by the Aravalli Hills and dotted with small islands. The temple lights at dusk create a magical glow that makes the moment feel blessed.",
    planningDetails: [
      "The ropeway from Deendayal Park makes access easy",
      "Visit on a weekday for a quieter experience",
      "The temple area has a small platform with the best lake views",
      "Combine with a visit to the nearby Deendayal Park",
    ],
    photoOps: "Fateh Sagar Lake panorama, temple architecture, sunset over the lake, Aravalli Hills backdrop",
    difficulty: "Easy (ropeway available)",
    nearbyCelebration: "Dinner at a lakeside restaurant near Fateh Sagar",
    nearbyHotel: "The Leela Palace Udaipur / Trident Udaipur",
  },

  // ── GHATS & WATERFRONT ──
  {
    title: "Gangaur Ghat Candlelit Evening Proposal",
    location: "Gangaur Ghat, Lake Pichola",
    category: "Ghat",
    bestTime: "6:00-8:00 PM",
    budget: "Free; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Moderate — public ghat",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Gangaur Ghat is one of the most photogenic spots in Udaipur, with its stepped stone platform leading directly into Lake Pichola. The view from here is iconic — the Taj Lake Palace floating on one side, Jag Mandir on the other, and the City Palace dominating the skyline. In the evening, the ghats are lit with diyas (oil lamps) and the palace lights reflect on the water. Proposing here with the entire Lake Pichola panorama as your backdrop is pure Udaipur magic.",
    planningDetails: [
      "Visit on a weekday evening for fewer crowds",
      "The lower steps near the water offer the best views",
      "Evening aarti adds a spiritual touch to the atmosphere",
      "Local flower sellers near the ghat can help with quick floral arrangements",
    ],
    photoOps: "Lake Pichola with Taj Lake Palace, Jag Mandir, City Palace — all in one frame, diya-lit ghat at dusk",
    difficulty: "Easy",
    nearbyCelebration: "Ambrai Restaurant or Millets of Mewar for dinner",
    nearbyHotel: "Amet Haveli / The Oberoi Udaivilas",
  },
  {
    title: "Ambrai Ghat Romantic Evening",
    location: "Ambrai Ghat, near Gangaur Ghat",
    category: "Ghat",
    bestTime: "5:30-7:30 PM",
    budget: "Free; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular with photographers",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Ambrai Ghat offers the postcard-perfect view of Udaipur — the Taj Lake Palace framed by the City Palace and the Aravalli Hills. This is the most photographed spot in the city for a reason. The evening golden hour bathes the entire scene in warm light and the palace windows begin to glow. Proposing on the ghat steps with this iconic view creates a photograph that will forever be a window into one of the most beautiful moments of your lives.",
    planningDetails: [
      "The ghat is busiest between 5-7 PM — find a quieter corner",
      "The far end away from the restaurant entrance is less crowded",
      "Sunset here is visible directly over the Taj Lake Palace",
      "Combine with dinner at Ambrai Restaurant right on the ghat",
    ],
    photoOps: "Classic Udaipur postcard view — Taj Lake Palace with City Palace behind, golden sunset reflections",
    difficulty: "Easy",
    nearbyCelebration: "Ambrai Restaurant (on the ghat) for lakeside dinner",
    nearbyHotel: "Amet Haveli / Jagat Niwas Palace",
  },
  {
    title: "Jag Mandir Island Palace Dinner",
    location: "Jag Mandir, Lake Pichola",
    category: "Ghat",
    bestTime: "5:00-9:00 PM",
    budget: "₹5,000-20,000 for dinner and boat",
    budgetLabel: "Medium-High",
    privacy: "High — island palace with limited access",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Jag Mandir — the island palace on Lake Pichola — offers a unique proposal setting that feels like a private kingdom. The palace's Darikhana restaurant serves exquisite Mughlai cuisine on a terrace overlooking the lake. The moonlight reflecting on the white marble, the gentle lapping of water against the island walls, and the distant lights of the City Palace create an atmosphere of unparalleled romance. The boat ride to the island builds anticipation for the magical moment.",
    planningDetails: [
      "Book dinner at Darikhana restaurant at least a week in advance",
      "Take a private boat from the City Palace jetty",
      "The terrace area offers the best lake views",
      "Combine with a visit to the Chhatri of Maharaja Karan Singh",
    ],
    photoOps: "Island palace terrace with Lake Pichola views, marble chhatris, moonlight on the water, Mughal architecture",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at Darikhana within Jag Mandir",
    nearbyHotel: "Taj Lake Palace / The Oberoi Udaivilas",
  },

  // ── FINE DINING ──
  {
    title: "Ambrai Restaurant Lakeside Dinner",
    location: "Ambrai Restaurant, Amet Haveli, Gangaur Ghat",
    category: "Fine Dining",
    bestTime: "6:00-8:00 PM",
    budget: "₹2,500-6,000 per person",
    budgetLabel: "Medium",
    privacy: "Moderate — popular restaurant",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Ambrai Restaurant at Amet Haveli offers the best dining view in Udaipur — the Taj Lake Palace, Jag Mandir, and the City Palace lit up against the night sky. The restaurant sits right on the ghat, just steps from the water. The view is so spectacular that every proposal here comes with a guaranteed winning backdrop. The Rajasthani and North Indian cuisine, candlelit tables, and cool lake breeze create an intimate setting that is hard to beat anywhere in the world.",
    planningDetails: [
      "Book a table at least a week in advance for sunset seating",
      "Request a table on the lower ghat-level section for the best lake views",
      "Inform the restaurant about your proposal — they can arrange a special dessert",
      "The best time is 6-7 PM as the palace lights come on",
    ],
    photoOps: "Candlelit dinner with Taj Lake Palace directly in view, City Palace lit up, lake reflections at night",
    difficulty: "Easy",
    nearbyCelebration: "Already at Ambrai — enjoy the full dinner experience",
    nearbyHotel: "Amet Haveli / Jagat Niwas Palace",
    editorsPick: true,
  },
  {
    title: "Upre Rooftop Panoramic Dinner",
    location: "Upre by 1559 AD, near Lal Ghat",
    category: "Fine Dining",
    bestTime: "6:30-8:30 PM",
    budget: "₹2,000-5,000 per person",
    budgetLabel: "Medium",
    privacy: "Moderate — popular rooftop",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Upre by 1559 AD is a stunning rooftop restaurant offering 270-degree views of Udaipur's skyline — Lake Pichola, City Palace, Jag Mandir, and the Aravalli Hills. The décor blends heritage architecture with contemporary design, featuring arched windows, fairy lights, and comfortable seating. The multilingual menu offers Indian, Continental, and Chinese options. Proposing on this rooftop under the stars with Udaipur's illuminated palaces all around you is an experience your partner will never forget.",
    planningDetails: [
      "Book at least 3-5 days in advance for a rooftop table",
      "The sunset and evening slots are the most requested",
      "Request a corner table for maximum privacy",
      "The restaurant can arrange a special cake or dessert surprise",
    ],
    photoOps: "Rooftop with 270-degree Udaipur view, City Palace at night, lake and palace lights, starry sky",
    difficulty: "Easy",
    nearbyCelebration: "Already at Upre — enjoy dinner and the panoramic view",
    nearbyHotel: "Jagat Niwas Palace / Taj Lake Palace",
  },
  {
    title: "Savage Garden Romantic Dining",
    location: "Savage Garden, near Fateh Sagar Lake",
    category: "Fine Dining",
    bestTime: "7:00-9:00 PM",
    budget: "₹2,000-4,000 per person",
    budgetLabel: "Medium",
    privacy: "High — intimate garden setting",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Savage Garden is Udaipur's hidden dining gem — a lush, romantic garden restaurant with fairy lights, candlelit tables tucked among bougainvillea, and soft live music. Unlike the lakeside restaurants, this garden setting offers a different kind of romance — intimate, quiet, and surrounded by nature. The European-Indian fusion menu, the sound of the garden fountain, and the starry sky visible through the trees create an atmosphere that makes the proposal feel deeply personal.",
    planningDetails: [
      "Book a garden table for the most romantic setting",
      "Evenings with live music are the most atmospheric",
      "Inform the restaurant about your proposal for a special dessert arrangement",
      "The garden is beautifully lit after sunset",
    ],
    photoOps: "Fairy-lit garden setting, candlelit dinner table, bougainvillea and tropical foliage",
    difficulty: "Easy",
    nearbyCelebration: "Already at Savage Garden — enjoy the garden ambiance",
    nearbyHotel: "Trident Udaipur / The Oberoi Udaivilas",
  },
  {
    title: "Millets of Mewar Heritage Dining",
    location: "Millets of Mewar, Gangaur Ghat",
    category: "Fine Dining",
    bestTime: "6:00-8:00 PM",
    budget: "₹1,500-3,500 per person",
    budgetLabel: "Medium",
    privacy: "Moderate — popular rooftop",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Millets of Mewar offers a unique rooftop dining experience with stunning Lake Pichola views and a focus on healthy, organic Mewari cuisine. The rooftop has a relaxed, artistic vibe with colourful cushions, low seating, and heritage décor. The view of the Taj Lake Palace from here is unobstructed and breathtaking. The unique selling point is the food — authentic Mewari dishes made from millets and organic ingredients that provide a genuine taste of the region.",
    planningDetails: [
      "Book a rooftop table 2-3 days in advance",
      "The sunset slot offers the best views and light",
      "Try the traditional Mewari thali for the full experience",
      "The relaxed atmosphere makes it less formal — good for casual couples",
    ],
    photoOps: "Rooftop lake view, colourful Rajasthani cushions and décor, Taj Lake Palace backdrop, artistic setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Millets of Mewar — enjoy the organic Mewari dinner",
    nearbyHotel: "Amet Haveli / Jagat Niwas Palace",
  },

  // ── HIDDEN GEMS ──
  {
    title: "Badi Lake Secluded Proposal",
    location: "Badi Lake (Jaisamand Road), 12 km from Udaipur",
    category: "Hidden Gem",
    bestTime: "4:00-6:00 PM",
    budget: "Free; setup under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — far from city crowds",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Badi Lake is a serene, man-made lake surrounded by hills and forest, located about 12 kilometres from the city centre. The lake is virtually unknown to most tourists — you'll likely have the entire lakeside to yourself. The setting is wild and natural with rocky hills, wildflowers in season, and birds. The calm water reflects the surrounding hills and sky like a mirror. Proposing here offers complete privacy with the entire landscape as your witness.",
    planningDetails: [
      "Drive or hire a taxi from Udaipur (40 minutes)",
      "Carry a picnic blanket, snacks, and water",
      "The best spot is the far end of the lake away from the small temple",
      "Visit in the late afternoon for the best light on the hills",
    ],
    photoOps: "Mirror-like lake reflecting hills, wild natural landscape, secluded rocky shoreline, golden hour light",
    difficulty: "Moderate (requires transport)",
    nearbyCelebration: "Pack a lakeside picnic or drive back to Udaipur for dinner",
    nearbyHotel: "Taj Aravali Resort (closest luxury option)",
  },
  {
    title: "Saheliyon Ki Bari Garden Proposal",
    location: "Saheliyon Ki Bari, near Fateh Sagar Lake",
    category: "Hidden Gem",
    bestTime: "9:00-11:00 AM or 4:00-5:30 PM",
    budget: "Free (₹50 entry); setup under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — public garden",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Saheliyon Ki Bari (Garden of Maidens) is a beautiful 18th-century garden built for the royal maidens. The garden features marble fountains, lotus pools, lush green lawns, and marble elephant statues. The sound of fountains and birds creates a peaceful atmosphere. The marble pavilion at the centre of the garden, surrounded by水池 and flowering plants, is a stunning proposal spot. The historical significance adds depth — this garden was designed for leisure and romance.",
    planningDetails: [
      "Visit in the morning for the freshest garden atmosphere",
      "The marble pavilion in the centre is the best proposal spot",
      "The garden closes at 6 PM — plan accordingly",
      "Combine with a visit to the nearby Fateh Sagar Lake",
    ],
    photoOps: "Marble fountains, lotus pools, lush Mughal garden, marble elephant statues, heritage pavilion",
    difficulty: "Easy",
    nearbyCelebration: "Walk to Fateh Sagar Lake promenade for sunset",
    nearbyHotel: "Trident Udaipur / The Leela Palace Udaipur",
  },
  {
    title: "Shilpgram Rural Arts Village",
    location: "Shilpgram, near Fateh Sagar Lake",
    category: "Hidden Gem",
    bestTime: "10:00 AM - 1:00 PM",
    budget: "₹100 entry; setup under ₹500",
    budgetLabel: "Low",
    privacy: "High — large campus, many quiet corners",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Shilpgram is a rural arts complex showcasing traditional Rajasthani architecture and crafts. The sprawling campus has recreations of traditional huts, courtyards, and village squares surrounded by hills. The authentic rural setting — mud walls, thatched roofs, and colourful folk art — provides a unique, earthy proposal backdrop that is completely different from the palace-and-lake aesthetic. For couples who love culture and authenticity, this is a wonderfully unique spot.",
    planningDetails: [
      "Visit during the annual Shilpgram fair (Dec-Jan) for maximum vibrancy",
      "The hilltop viewpoint within the complex offers great photos",
      "The traditional huts have beautiful courtyards — find an empty one",
      "Artisan demonstrations provide great photo opportunities",
    ],
    photoOps: "Traditional Rajasthani village architecture, mud huts with folk art, hilltop views, rural setting",
    difficulty: "Easy",
    nearbyCelebration: "Lunch at the on-site restaurant or return to city",
    nearbyHotel: "Trident Udaipur / The Leela Palace Udaipur",
  },
  {
    title: "Ahar Museum & Cenotaphs Quiet Proposal",
    location: "Ahar Cenotaphs, Ahar, Udaipur",
    category: "Hidden Gem",
    bestTime: "4:00-5:30 PM",
    budget: "Free; setup under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — off the tourist trail",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "The Ahar Cenotaphs are a sprawling complex of royal cenotaphs (chhatris) that most tourists never visit. The site features dozens of intricately carved marble and sandstone cenotaphs, some dating back to the 18th century. The peaceful, almost eerie quiet of the site, combined with the exquisite Rajput architecture, creates a unique atmosphere. The late afternoon light filtering through the carved screens creates beautiful patterns on the marble floors.",
    planningDetails: [
      "The site is only 3 km from the city centre",
      "Visit in the late afternoon for the best light",
      "The site is quiet and contemplative — keep the tone respectful",
      "Combine with a visit to the Ahar Museum nearby",
    ],
    photoOps: "Marble cenotaphs with intricate carving, Rajput architecture, light patterns through jaali screens",
    difficulty: "Easy",
    nearbyCelebration: "Drive to a nearby restaurant for dinner",
    nearbyHotel: "Trident Udaipur / Taj Lake Palace",
  },

  // ── ADVENTURE ──
  {
    title: "Hot Air Balloon Over Udaipur",
    location: "Various launch sites near Udaipur",
    category: "Adventure",
    bestTime: "6:00-8:00 AM",
    budget: "₹12,000-20,000 per person",
    budgetLabel: "High",
    privacy: "Very High — in the sky",
    crowd: "Private — just the balloon basket",
    whyItWorks: "A hot air balloon proposal over Udaipur is the ultimate grand gesture. Floating silently above the City of Lakes as the sun rises, with the Lake Palace, Sajjangarh, and the Aravalli Hills visible in every direction — the experience is pure magic. The balloon basket offers total privacy and a 360-degree view that no other proposal spot can match. The sunrise light on Udaipur's lakes and palaces from 1,000 feet up creates an image that will stay with you forever.",
    planningDetails: [
      "Book at least 3-4 weeks in advance — limited slots available",
      "Early morning flights are the only option due to wind conditions",
      "Check weather conditions — balloon rides are weather-dependent",
      "Coordinate with the pilot for the exact proposal moment",
    ],
    photoOps: "Sunrise over Udaipur from 1,000 feet, Lake Palace and Sajjangarh from above, panoramic city and lake views",
    difficulty: "Easy (just show up)",
    nearbyCelebration: "Champagne breakfast after landing (often included)",
    nearbyHotel: "The Oberoi Udaivilas / Taj Lake Palace",
    editorsPick: true,
  },
  {
    title: "Sunset Horse Carriage Ride",
    location: "Old City, starting from City Palace",
    category: "Adventure",
    bestTime: "5:00-7:00 PM",
    budget: "₹1,500-4,000 for carriage ride",
    budgetLabel: "Medium",
    privacy: "Moderate — through city streets",
    crowd: "Private carriage",
    whyItWorks: "A horse-drawn carriage (buggy) ride through the narrow lanes of Udaipur's old city is straight out of a fairy tale. The carriage takes you past the City Palace, through the old bazaars, and along the lakefront. The clip-clop of hooves on cobblestone streets, the bustling bazaars, and the smell of marigolds create a sensory experience. The carriage can stop at a scenic lakefront spot where you pop the question with the sunset and palaces as your backdrop.",
    planningDetails: [
      "Hire a decorated buggy from near the City Palace gate",
      "Negotiate the route and duration beforehand",
      "Request flower decorations on the carriage",
      "Best time is late afternoon to capture both daylight and dusk",
    ],
    photoOps: "Horse-drawn carriage with decorated horses, City Palace backdrop, old city streets, sunset lake views",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a rooftop restaurant near the City Palace",
    nearbyHotel: "Jagat Niwas Palace / The Oberoi Udaivilas",
  },
  {
    title: "Karni Mata Ropeway Ride Proposal",
    location: "Karni Mata Temple, Deendayal Park",
    category: "Adventure",
    bestTime: "5:00-6:30 PM",
    budget: "₹200-500 per person for ropeway",
    budgetLabel: "Low",
    privacy: "Moderate — shared ropeway",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Karni Mata Ropeway offers a short but thrilling cable car ride from Deendayal Park to the hilltop temple. The ride provides stunning aerial views of Fateh Sagar Lake, the city, and the surrounding hills. Proposing in the cable car as you glide over the lake with the entire city spread below is unique and memorable. The sunset views from the top are spectacular, and the temple bells create a soundtrack that makes the moment feel blessed.",
    planningDetails: [
      "Visit on a weekday to avoid queues",
      "The ride takes about 5 minutes each way",
      "Propose at the top viewpoint for a longer moment",
      "The temple area has benches with panoramic views",
    ],
    photoOps: "Aerial view of Fateh Sagar Lake from cable car, hilltop temple, sunset over Udaipur",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a lakeside restaurant near Fateh Sagar",
    nearbyHotel: "The Leela Palace Udaipur / Trident Udaipur",
  },

  // ── ROOFTOP ──
  {
    title: "Rooftop at Jagat Niwas Palace Proposal",
    location: "Jagat Niwas Palace, near Gangaur Ghat",
    category: "Rooftop",
    bestTime: "5:30-7:30 PM",
    budget: "₹1,500-3,500 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate — shared rooftop",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Jagat Niwas Palace is a heritage hotel whose rooftop restaurant offers one of the best sunset views in Udaipur. The view captures the Taj Lake Palace, Jag Mandir, and the City Palace in a single frame. The heritage architecture — arched windows, traditional Rajasthani furnishings, and marble columns — creates a royal atmosphere. The restaurant serves excellent Rajasthani and North Indian cuisine, and the staff are experienced in helping guests create special proposal moments.",
    planningDetails: [
      "Book a rooftop table 2-3 days in advance",
      "Request a table on the edge for unobstructed lake views",
      "The sunset dinner slot (6-7 PM) is the most requested",
      "Inform the hotel about your proposal for special arrangements",
    ],
    photoOps: "Heritage rooftop with Taj Lake Palace view, sunset over Lake Pichola, City Palace in background",
    difficulty: "Easy",
    nearbyCelebration: "Already at Jagat Niwas — enjoy the rooftop dinner",
    nearbyHotel: "Jagat Niwas Palace (on-site)",
  },
  {
    title: "Fateh Sagar Lakefront Stroll Proposal",
    location: "Fateh Sagar Lake promenade",
    category: "Rooftop",
    bestTime: "5:00-7:00 PM",
    budget: "Free; setup under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — public promenade",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "The Fateh Sagar Lake promenade is a beautiful lakeside walkway lined with flowering trees and park benches. The walk offers uninterrupted views of the lake with Sajjangarh Palace perched on the hill in the distance. The atmosphere is relaxed and local — couples strolling, families enjoying the evening, boats bobbing on the water. Proposing during a sunset walk here feels natural, spontaneous, and deeply personal. The nearby food stalls add a fun, local touch to the celebration.",
    planningDetails: [
      "The promenade is at its most romantic during the evening aarti",
      "The stretch near the boat club offers the best views",
      "Visit on a weekday for a more relaxed atmosphere",
      "Combine with a boat ride on Fateh Sagar Lake",
    ],
    photoOps: "Lakefront promenade, Sajjangarh Palace on the hill, sunset over the lake, local Udaipur atmosphere",
    difficulty: "Easy",
    nearbyCelebration: "Street food at the promenade stalls or dinner at a nearby restaurant",
    nearbyHotel: "Trident Udaipur / The Leela Palace Udaipur",
  },

  // ── CITY PALACE ──
  {
    title: "City Palace Terrace Panorama Proposal",
    location: "City Palace, Udaipur",
    category: "Palace",
    bestTime: "9:00-11:00 AM or 3:00-5:00 PM",
    budget: "₹350-500 per person for entry",
    budgetLabel: "Low-Medium",
    privacy: "Low — tourist attraction",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "The City Palace is the crown jewel of Udaipur — a sprawling palace complex that is one of the largest in Rajasthan. The upper terraces and balconies offer stunning views of Lake Pichola, the Taj Lake Palace, and Jag Mandir. The intricate mirror work, peacock mosaics, and marble inlay within the palace create a setting fit for royalty. Proposing on a balcony overlooking the lake, surrounded by 400 years of Rajput history, makes you feel like royalty yourselves.",
    planningDetails: [
      "Visit early morning (9-10 AM) for the fewest crowds",
      "The Badi Mahal terrace and the Sheesh Mahal balcony offer the best views",
      "The palace gets crowded after 11 AM — plan accordingly",
      "Combine with the audio guide for historical context",
    ],
    photoOps: "Palace terraces overlooking Lake Pichola, mirror work, peacock mosaics, Rajput architecture, lake panorama",
    difficulty: "Easy",
    nearbyCelebration: "Lunch at the Durbar Hall restaurant within the palace",
    nearbyHotel: "Taj Lake Palace / The Oberoi Udaivilas",
  },
  {
    title: "Vintage Car Museum Proposal",
    location: "Vintage Car Museum, near Gulab Bagh",
    category: "Unique",
    bestTime: "10:00 AM - 4:00 PM",
    budget: "₹200-500 per person for entry",
    budgetLabel: "Low",
    privacy: "High — uncrowded museum",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Vintage Car Museum houses the Maharanas' collection of classic cars — Rolls Royces, Mercedes, Cadillacs, and other vintage beauties. For couples who appreciate classic style, proposing beside a gleaming 1930s Rolls Royce in a setting of old-world elegance is wonderfully unique. The museum is quiet and uncrowded, giving you a private space to create a memorable moment. The classic car backdrop makes for incredibly stylish proposal photos.",
    planningDetails: [
      "Visit on a weekday for near-complete privacy",
      "The Rolls Royce Silver Ghost is the most photogenic backdrop",
      "Photography is allowed — perfect for the proposal",
      "The museum has beautiful outdoor areas as well",
    ],
    photoOps: "Vintage Rolls Royce with palace architecture, classic car collection, old-world elegant setting",
    difficulty: "Easy",
    nearbyCelebration: "Drive to a nearby restaurant for a celebratory lunch",
    nearbyHotel: "Taj Lake Palace / Trident Udaipur",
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
  { label: "Urban Proposal Ideas", href: "/proposal-ideas/delhi-proposal-ideas" },
  { label: "Romantic Destinations", href: "/travel/romantic-destinations" },
  { label: "Couple Bucket List", href: "/love-tools/couple-bucket-list-generator" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "editors-picks", label: "Editor's Top 5 Picks" },
  { id: "comparison-table", label: "Comparison Table" },
  { id: "why-udaipur", label: "Why Udaipur" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "budget-guide", label: "Budget Guide" },
  { id: "luxury-guide", label: "Luxury Proposal Guide" },
  { id: "photography-guide", label: "Photography Guide" },
  { id: "proposal-ideas", label: "25 Best Udaipur Proposal Ideas" },
  { id: "weekend-itinerary", label: "Weekend Itinerary" },
  { id: "proposal-checklist", label: "Proposal Checklist" },
  { id: "common-mistakes", label: "Mistakes to Avoid" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "lake-palace", label: "Lake Palace" },
  { id: "lake-proposal", label: "Lake Proposals" },
  { id: "luxury-hotel", label: "Luxury Hotels" },
  { id: "viewpoint", label: "Sunset Viewpoints" },
  { id: "ghat", label: "Ghats & Waterfront" },
  { id: "fine-dining", label: "Fine Dining" },
  { id: "hidden-gem", label: "Hidden Gems" },
  { id: "adventure", label: "Adventure" },
  { id: "rooftop", label: "Rooftops" },
  { id: "palace-unique", label: "Palace & Unique" },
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
      caption: "Udaipur Lake Pichola sunset view with City Palace and Lake Palace — romantic proposal destination",
      description: "Udaipur's iconic Lake Pichola at sunset with the Taj Lake Palace and City Palace — a dream proposal backdrop",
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
      name: "25 Best Udaipur Proposal Ideas (2026) | Luxury & Romantic Spots",
      description:
        "Discover 25 breathtaking Udaipur proposal ideas — from Lake Palace sunsets and Oberoi Udaivilas luxury to hidden ghats and private boat proposals. Complete planning guide with budgets and tips.",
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
        { "@type": "ListItem", position: 3, name: "Udaipur Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "25 Best Udaipur Proposal Ideas (2026) | Luxury & Romantic Spots",
      description:
        "Discover 25 breathtaking Udaipur proposal ideas — from Lake Palace sunsets and Oberoi Udaivilas luxury to hidden ghats and private boat proposals. Complete planning guide with budgets and tips.",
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
      name: "25 Best Udaipur Proposal Ideas (2026) | Luxury & Romantic Spots",
      description:
        "Discover 25 breathtaking Udaipur proposal ideas — from Lake Palace sunsets and Oberoi Udaivilas luxury to hidden ghats and private boat proposals.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in Udaipur",
      description: "A comprehensive guide to planning the perfect Udaipur proposal from choosing locations to budgeting and photography.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose the Season", text: "Pick October-March for pleasant weather or July-September for lush monsoon landscapes." },
        { "@type": "HowToStep", position: 2, name: "Set a Budget", text: "Determine your budget from free ghat proposals to luxury hotel packages up to ₹1,50,000." },
        { "@type": "HowToStep", position: 3, name: "Select a Location", text: "Choose from 25 options — lake palaces, luxury hotels, ghats, viewpoints, or hidden gems." },
        { "@type": "HowToStep", position: 4, name: "Book in Advance", text: "Reserve hotels 3-4 weeks ahead, restaurants 1-2 weeks ahead, photographers 2-3 weeks ahead." },
        { "@type": "HowToStep", position: 5, name: "Plan the Moment", text: "Coordinate with your photographer, plan the surprise, and arrange post-proposal celebrations." },
      ],
    },
    {
      "@type": "Place",
      name: "Udaipur",
      description: "Udaipur, known as the City of Lakes, is one of India's most romantic destinations with palaces, lakes, and luxury hotels perfect for proposals.",
      address: { "@type": "PostalAddress", addressLocality: "Udaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
      containedInPlace: { "@type": "City", name: "Udaipur" },
    },
    {
      "@type": "TouristDestination",
      name: "Udaipur Romantic Destinations",
      description: "The most romantic proposal spots and destinations in Udaipur including Lake Pichola, Sajjangarh Palace, and luxury hotels.",
      touristType: "Couples",
      includesAttraction: [
        { "@type": "TouristAttraction", name: "Taj Lake Palace", description: "Floating palace hotel on Lake Pichola" },
        { "@type": "TouristAttraction", name: "The Oberoi Udaivilas", description: "Luxury hotel with infinity pool overlooking Lake Pichola" },
        { "@type": "TouristAttraction", name: "Sajjangarh Monsoon Palace", description: "Hilltop palace with panoramic Udaipur views" },
        { "@type": "TouristAttraction", name: "Lake Pichola", description: "Iconic lake with palace views and boat rides" },
      ],
    },
  ],
};

// ── Helper: get locations by category ─────────────────────────────────────

function getLocationsByCategory(categoryIds: string[]): ProposalLocation[] {
  const categoryMap: Record<string, string[]> = {
    "lake-palace": ["Lake Palace"],
    "lake-proposal": ["Lake Proposal"],
    "luxury-hotel": ["Luxury Hotel"],
    viewpoint: ["Viewpoint"],
    ghat: ["Ghat"],
    "fine-dining": ["Fine Dining"],
    "hidden-gem": ["Hidden Gem"],
    adventure: ["Adventure"],
    rooftop: ["Rooftop"],
    "palace-unique": ["Palace", "Unique"],
  };
  const matching: string[] = [];
  categoryIds.forEach((id) => {
    const cats = categoryMap[id];
    if (cats) matching.push(...cats);
  });
  return proposalLocations.filter((loc) => matching.includes(loc.category));
}

// ── Component ──────────────────────────────────────────────────────────────

export default function UdaipurProposalIdeasPage() {
  return (
    <>
      <Script id="udaipur-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="min-h-screen bg-white" aria-label="Udaipur Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage
            src={HERO_IMAGE}
            alt="Udaipur Lake Pichola at sunset with Taj Lake Palace and City Palace — romantic proposal destination in Rajasthan"
            fill
            className="object-cover"
            priority
            variant="hero"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          />
          <span className="sr-only" role="img" aria-label="Udaipur Lake Pichola at sunset with Taj Lake Palace and City Palace — dream proposal backdrop in Rajasthan"></span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-1">
              <p className="text-[10px] text-white/40 text-right">Lake Pichola at sunset — Udaipur proposal backdrop</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span>Udaipur</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  {READING_TIME} min read
                </span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                25 Best Udaipur Proposal Ideas (2026)
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From floating palace proposals and luxury hotel setups to hidden ghats and sunset hilltops — your dream proposal in the City of Lakes starts here.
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
                  What Are the Best Udaipur Proposal Ideas?
                </h2>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Udaipur proposal ideas</strong> combine the city's stunning lakes, palaces, and luxury hotels. For a <strong>Lake Palace proposal</strong>, the Taj Lake Palace floating on Lake Pichola is unmatched — a private dinner on the terrace with flower petals and candles overlooking the water. The Oberoi Udaivilas offers the ultimate <strong>luxury proposal</strong> with its infinity pool merging into the lake. For <strong>sunset proposals</strong>, Sajjangarh Monsoon Palace provides a panoramic view of the entire city. Hidden gems like Bahubali Hills and Badi Lake offer complete privacy. Budget-friendly options include Gangaur Ghat and Ambrai Ghat — both free and breathtakingly beautiful. The best time is October to March for pleasant weather, though monsoon (July-September) transforms the city into a lush, romantic paradise with misty lakes and dramatically clouded skies.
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
                    <span className="text-[12px] text-green-600 font-medium">Budget ₹0–₹1,50,000</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Lakeside Guide", "Luxury Tips", "Photography Guide", "Free Checklist", "Budget Planner", "Local Secrets"].map((tag) => (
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
                  Udaipur Proposal at a Glance
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Udaipur proposal quick facts">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Luxury</td><td className="py-3 pr-4 font-medium text-[#171717]">Taj Lake Palace</td><td className="py-3 pr-4 text-[#4a4a4a]">₹30,000-80,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Boat</td><td className="py-3 pr-4 font-medium text-[#171717]">Private Shikara, Lake Pichola</td><td className="py-3 pr-4 text-[#4a4a4a]">₹3,000-12,000</td><td className="py-3 pr-4 text-[#4a4a4a]">4:30-6:30 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Viewpoint</td><td className="py-3 pr-4 font-medium text-[#171717]">Sajjangarh Palace</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">4:30-6:30 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Free Spot</td><td className="py-3 pr-4 font-medium text-[#171717]">Ambrai Ghat</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">5:30-7:30 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Hidden</td><td className="py-3 pr-4 font-medium text-[#171717]">Bahubali Hills</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">5:00-6:30 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Adventure</td><td className="py-3 pr-4 font-medium text-[#171717]">Hot Air Balloon</td><td className="py-3 pr-4 text-[#4a4a4a]">₹12,000-20,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunrise</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Dining</td><td className="py-3 pr-4 font-medium text-[#171717]">Ambrai Restaurant</td><td className="py-3 pr-4 text-[#4a4a4a]">₹2,500-6,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Season</td><td className="py-3 pr-4 font-medium text-[#171717]">Oct-Mar</td><td className="py-3 pr-4 text-[#4a4a4a]">12-28°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak rates</td></tr>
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
                  Top 5 Udaipur Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's handpicked selections for the most romantic, memorable, and magical proposal spots in Udaipur — each chosen for its unique combination of beauty, atmosphere, and proposal potential.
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
                  Udaipur Proposal Locations Compared
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Compare the top Udaipur proposal spots across key factors to find your perfect match.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]" role="table" aria-label="Udaipur proposal location comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Location</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Privacy</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Luxury</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Sunset</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Crowd</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Taj Lake Palace</td><td className="py-3 pr-3 text-[#4a4a4a]">₹30,000-80,000</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Luxury couples, palace lovers</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Oberoi Udaivilas</td><td className="py-3 pr-3 text-[#4a4a4a]">₹50,000-1,50,000</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Ultra-luxury seekers, privacy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Private Shikara</td><td className="py-3 pr-3 text-[#4a4a4a]">₹3,000-12,000</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Romantic boat proposals</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Sajjangarh Palace</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">Sunset lovers, budget-conscious</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Ambrai Ghat</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Photography enthusiasts</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Bahubali Hills</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Empty</td><td className="py-3 pr-3 text-[#4a4a4a]">Privacy seekers, nature lovers</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Ambrai Restaurant</td><td className="py-3 pr-3 text-[#4a4a4a]">₹2,500-6,000</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Foodie couples, fine dining</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Hot Air Balloon</td><td className="py-3 pr-3 text-[#4a4a4a]">₹12,000-20,000</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★ (sunrise)</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Adventure couples, grand gestures</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== WHY UDAIPUR ===== */}
              <section id="why-udaipur" className="mt-16 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Udaipur
                </p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Udaipur Is India's Most Romantic Proposal City
                </h2>
                <div className="mt-8 space-y-6 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Udaipur is widely regarded as India's most romantic city — a title it earns through its shimmering lakes, grand palaces, and the rich legacy of Rajput royalty. Unlike any other Indian city, Udaipur offers a complete proposal ecosystem: floating marble palaces on Lake Pichola, world-class luxury hotels like The Oberoi Udaivilas and Taj Lake Palace, intimate ghats where centuries-old architecture meets the water, hilltop viewpoints that capture the entire city's beauty in a single frame, and hidden gems that only locals know about.
                  </p>
                  <p>
                    What makes Udaipur exceptional for a <strong>marriage proposal</strong> is the sheer variety of <strong>romantic places</strong>. You can propose on a private shikara boat gliding across Lake Pichola with the Taj Lake Palace as your backdrop, at a royal palace terrace overlooking the entire city, at a hidden hilltop where only the wind and the Aravalli Hills bear witness, or in a luxury hotel infinity pool that seems to merge with the lake itself. Every <strong>Udaipur proposal</strong> feels like a scene from a romantic film.
                  </p>
                  <p>
                    The city is also exceptionally accessible. Maharana Pratap Airport connects Udaipur to major Indian cities and has growing international connections. Udaipur City Railway Station is well-connected. The local hospitality industry — from luxury hotel staff to small guesthouse owners — understands romance and will go out of their way to help make your proposal special. The best time for a <strong>romantic proposal in Udaipur</strong> is October to March when the weather is pleasant, the skies are clear, and the lakes are full.
                  </p>
                </div>
              </section>

              {/* ===== BEST TIME ===== */}
              <section id="best-time" className="mt-16 scroll-mt-24" aria-labelledby="time-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Best Time
                </p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Best Time to Propose in Udaipur
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <h3 className="text-[15px] font-bold text-green-800">Peak Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">October to February</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">Perfect weather (12-28°C), clear blue skies, full lakes. Best for outdoor and lakeside proposals. Book hotels 4-6 weeks ahead.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <h3 className="text-[15px] font-bold text-amber-800">Shoulder Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-amber-700">March & September</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Warming up in Mar, cooling down in Sep. Fewer tourists, better hotel rates. Good balance of weather and value.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <h3 className="text-[15px] font-bold text-orange-800">Summer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-orange-700">April to June</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">Hot (35-42°C). Best for poolside proposals at luxury resorts. Great hotel deals up to 50% off peak rates.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <h3 className="text-[15px] font-bold text-blue-800">Monsoon</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-blue-700">July to September</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Lush green landscapes, misty lakes, dramatic clouds. Incredibly romantic atmosphere. Up to 40% off rates. Have a backup indoor plan.</p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Pro Tip:</strong> Sunset in Udaipur is around 5:30-6:00 PM in winter and 6:30-7:00 PM in summer. For Lake Pichola proposals, the golden hour 30-40 minutes before sunset provides the most flattering light on the marble palaces. Weekdays at all major spots are significantly less crowded than weekends.
                  </p>
                </div>
              </section>

              {/* ===== BUDGET GUIDE ===== */}
              <section id="budget-guide" className="mt-16 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget Guide
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Udaipur Proposal Budget Guide
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Udaipur offers proposal options from completely free to ultra-luxury. Here's what to expect at each budget level.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Udaipur proposal budget guide">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget Level</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Cost Range</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">What's Included</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">₹0</td><td className="py-3 pr-4 text-[#4a4a4a]">Public ghat, viewpoint, garden entry</td><td className="py-3 pr-4 text-[#4a4a4a]">Gangaur Ghat, Ambrai Ghat, Bahubali Hills</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Budget</td><td className="py-3 pr-4 text-[#4a4a4a]">Under ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Rooftop dinner, flowers, local photographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Rooftop cafes, public ghats, gardens</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">₹2,000-5,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Restaurant dinner, cake, decorations</td><td className="py-3 pr-4 text-[#4a4a4a]">Rooftop restaurants, Fateh Sagar area</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">₹5,000-15,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Private shikara, fine dining, photographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Boat proposals, Ambrai, Upre dining</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">High</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Luxury hotel dinner, setup, videographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Leela Palace, Raffles, Taj Aravali</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Luxury</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50,000+</td><td className="py-3 pr-4 text-[#4a4a4a]">Full proposal package, spa, private events</td><td className="py-3 pr-4 text-[#4a4a4a]">Taj Lake Palace, Oberoi Udaivilas</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="text-[15px] font-bold text-green-800 mb-3">Money-Saving Tips</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Visit in shoulder season (Mar or Sep) for 30-40% lower rates
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Public ghats are free — spend on flowers and a local photographer
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Rooftop cafes offer amazing lake views for under ₹1,500 per couple
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
                    <h3 className="text-[15px] font-bold text-amber-800 mb-3">Luxury Premium</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Oberoi Udaivilas 'Celebration of Love': ₹50,000-1,50,000
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Taj Lake Palace 'Romantic Escape': ₹30,000-80,000
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Private hot air balloon proposal: ₹25,000-40,000
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== LUXURY GUIDE ===== */}
              <section id="luxury-guide" className="mt-16 scroll-mt-24" aria-labelledby="luxury-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Luxury Guide
                </p>
                <h2 id="luxury-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Luxury Proposal Guide for Udaipur
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  For those seeking the finest proposal experience, Udaipur's luxury hotels offer extraordinary packages.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Luxury hotel comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Hotel</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Package Name</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Price Range</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Key Features</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Taj Lake Palace</td><td className="py-3 pr-4 text-[#4a4a4a]">Romantic Escape</td><td className="py-3 pr-4 text-[#4a4a4a]">₹30,000-80,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Private terrace dinner, boat transfer, flower bath, photographer</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Oberoi Udaivilas</td><td className="py-3 pr-4 text-[#4a4a4a]">Celebration of Love</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50,000-1,50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Infinity pool setup, private dinner, spa, photographer, butler</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Leela Palace</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset Romance</td><td className="py-3 pr-4 text-[#4a4a4a]">₹25,000-60,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset terrace dinner, flower decorations, live music</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Raffles Udaipur</td><td className="py-3 pr-4 text-[#4a4a4a]">Private Cabana</td><td className="py-3 pr-4 text-[#4a4a4a]">₹20,000-50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Private cabana dinner, champagne, photographer, spa access</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Taj Aravali</td><td className="py-3 pr-4 text-[#4a4a4a]">Hilltop Romance</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-35,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Hilltop dinner, infinity pool, spa, nature walk</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY GUIDE ===== */}
              <section id="photography-guide" className="mt-16 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography Guide
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Udaipur Proposal Photography Guide
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Times for Photos</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Golden hour in Udaipur — 30-40 minutes before sunset — provides the most flattering natural light. The white marble of palaces reflects the warm golden hue, creating a natural glow. For Lake Pichola proposals, position yourselves with the lake behind you. For Sajjangarh, the sunset behind the city creates silhouettes. The blue hour just after sunset captures the palace lights coming on — magical.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Hiring a Photographer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Hire a Udaipur-based photographer who knows the best angles and lighting for each location. A hidden photographer with a telephoto lens (70-200mm) can capture the candid surprise moment. Budget ₹5,000-20,000 for a professional proposal shoot. Many wedding photographers in Udaipur also offer proposal packages. Ask to see their proposal portfolio and check sample edits before booking.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Photo Locations</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Ambrai Ghat offers the most iconic Udaipur backdrop — Taj Lake Palace framed by City Palace. The boat jetty at Gangaur Ghat gives a unique angle with the floating palace. Sajjangarh's upper terrace provides an unmatched city panorama. The Oberoi Udaivilas infinity pool creates a stunning mirror effect with the lake. For candid shots, the narrow lanes of the old city near Lal Ghat offer colourful, authentic Udaipur atmosphere.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Videography Tips</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      A proposal video captures emotion that photos miss. Hire a videographer (₹8,000-25,000) or set up a hidden camera. For boat proposals, use a stabilizer — water movement affects phone footage. For ghat proposals, capture the ambient sounds — temple bells, water lapping, birds. Drone footage of Udaipur proposals is spectacular but requires permission near palaces and hotels.
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Photography Tip:</strong> For the most dramatic Udaipur proposal photos, schedule for 4:30-5:30 PM at Ambrai Ghat or 5:00-6:00 PM at Sajjangarh. The golden light combined with the marble palaces creates magazine-worthy images. Always ask your photographer to scout the location at the same time of day beforehand.
                  </p>
                </div>
              </section>

              {/* ===== 25 PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete List
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Udaipur Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Explore our curated selection of 25 Udaipur proposal locations, organised by category. Each includes planning tips, budget information, and photography advice.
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
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.difficulty}</span>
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
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Nearby Luxury Hotel</p>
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
                  Udaipur Proposal Weekend Itinerary
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A perfectly planned 3-day Udaipur proposal weekend combining romance, exploration, and celebration.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 1</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-3">Arrival & Sunset</h3>
                    <ul className="space-y-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Check into your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Evening walk at Gangaur Ghat</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Sunset dinner at Ambrai Restaurant</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Night stroll through old city lanes</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 2</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-3">The Proposal Day</h3>
                    <ul className="space-y-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Morning at City Palace</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Lunch at a heritage haveli</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" /><strong>THE PROPOSAL</strong> — planned spot</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Celebration dinner at fine dining restaurant</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 3</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-3">Celebration</h3>
                    <ul className="space-y-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Late breakfast at your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Boat ride on Fateh Sagar Lake</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Visit Sajjangarh for one last view</li>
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
                  Udaipur Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A practical checklist to ensure nothing is missed in your Udaipur proposal planning.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { item: "Choose proposal location and book 3-4 weeks ahead", done: true },
                    { item: "Book flights or train to Udaipur", done: true },
                    { item: "Reserve hotel for the proposal weekend", done: true },
                    { item: "Hire proposal photographer and confirm timing", done: true },
                    { item: "Arrange the ring — keep it in hotel safe till the moment", done: false },
                    { item: "Book post-proposal celebration dinner", done: false },
                    { item: "Plan backup option in case of weather or crowds", done: false },
                    { item: "Coordinate surprise elements with hotel/planner", done: false },
                    { item: "Check sunset timing and arrive 45 min early", done: false },
                    { item: "Pack proposal outfit — consider light layers for hills", done: false },
                    { item: "Charge all devices and camera batteries", done: false },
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
                  Common Udaipur Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Sajjangarh on a weekend evening", fix: "The Monsoon Palace gets packed at sunset on weekends. Go on a Monday-Thursday for a peaceful, crowd-free experience and better photo opportunities." },
                    { mistake: "Not booking Lake Palace dinner in advance", fix: "Taj Lake Palace dinner requires 3-4 weeks advance booking during peak season. Book as soon as you finalise dates." },
                    { mistake: "Choosing a restaurant without advance notice", fix: "Always inform the restaurant 3-5 days before. The staff can arrange special seating, dessert surprises, and coordinate with a hidden photographer." },
                    { mistake: "Forgetting about the summer heat", fix: "April-June sees 42°C temperatures. If proposing in summer, choose morning hours (before 10 AM) or indoor/air-conditioned settings." },
                    { mistake: "Ignoring sunset timing variations", fix: "Udaipur sunset varies from 5:30 PM (winter) to 7:00 PM (summer). Check exact timings and arrive 45 minutes early for the best spot." },
                    { mistake: "Skipping a backup plan for weather", fix: "Monsoon (July-September) brings sudden rain. Have an indoor backup like a restaurant or hotel lobby with a beautiful interior." },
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
                  Everything About Udaipur Proposal Ideas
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
                    Planning a proposal involves more than choosing a location. Find the perfect words, gifts, and ideas to complement your Udaipur proposal.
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
                    { label: "Goa", href: "/proposal-ideas/goa-proposal-ideas" },
                    { label: "Kochi", href: "/proposal-ideas/kochi-proposal-ideas" },
                    { label: "Chennai", href: "/proposal-ideas/chennai-proposal-ideas" },
                    { label: "Kolkata", href: "/proposal-ideas/kolkata-proposal-ideas" },
                    { label: "Mumbai", href: "/proposal-ideas/mumbai-proposal-ideas" },
                    { label: "Hyderabad", href: "/proposal-ideas/hyderabad-proposal-ideas" },
                    { label: "Visakhapatnam", href: "/proposal-ideas/visakhapatnam-proposal-ideas" },
                    { label: "Bangalore", href: "/proposal-ideas/bangalore-proposal-ideas" },
                    { label: "Pune", href: "/proposal-ideas/pune-proposal-ideas" },
                    { label: "Delhi", href: "/proposal-ideas/delhi-proposal-ideas" },
                    { label: "Jaipur", href: "#" },
                    { label: "Manali", href: "#" },
                    { label: "Shimla", href: "#" },
                    { label: "India Proposal Ideas", href: "/proposal-ideas/india" },
                  ].map((dest) => (
                    <Link
                      key={dest.label}
                      href={dest.href}
                      className={`group flex items-center justify-between border ${
                        dest.href === "#" ? "border-[#171717]/5 text-[#4a4a4a]/50 cursor-not-allowed" : "border-[#171717]/10 text-[#171717] hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                      } rounded-lg px-5 py-4 transition-all duration-300`}
                    >
                      <span className={`text-[14px] font-medium ${dest.href === "#" ? "opacity-50" : ""} transition-colors duration-300 group-hover:text-[#B76E79]`}>
                        {dest.label}
                        {dest.href === "#" && <span className="text-[10px] text-[#B76E79]/50 ml-2">Coming Soon</span>}
                      </span>
                      {dest.href !== "#" && <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" />}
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
                      Our editorial team researches each Udaipur proposal location using official Rajasthan Tourism Board information, verified hotel resources, and local community knowledge.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Locally Informed</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Location details are compiled from official sources, Rajasthan Tourism Development Corporation, and verified traveller experiences. We update our information as venues and prices change.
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
                    <strong>Our editorial process:</strong> Every guide on LoveVerse is researched, written and fact-checked by our editorial team. We use official tourism information, local resources, and community knowledge to ensure accuracy. Budget figures are estimates and may vary. All location information was verified as of July 2026. <strong>Who this guide is for:</strong> Couples planning a proposal in Udaipur who want detailed, location-specific advice on where to propose, how much it costs, and how to plan the perfect moment.
                  </p>
                </div>
                <div className="mt-4 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Sources reviewed:</strong> Rajasthan Tourism Board (official website), hotel booking platforms (Booking.com, Expedia), verified guest reviews, Udaipur wedding photographer portfolios, and local hospitality industry contacts. Prices and availability verified as of July 2026.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                  <Shield size={12} aria-hidden="true" />
                  <span>Updated by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 24, 2026</span>
                  <span className="mx-2">|</span>
                  <span>Sources: Rajasthan Tourism Board, hotel booking platforms, local hospitality resources</span>
                </div>
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <p className="text-[12px] leading-[1.7] text-amber-800">
                    <strong>Disclaimer:</strong> Proposal ideas and suggestions on LoveVerse are for informational and inspirational purposes only. Every relationship is unique, and we recommend adapting any idea to suit your partner's personality and preferences. Budget figures are estimates and may vary. Always verify current prices and availability directly with venues and service providers.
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
              <span className="block italic text-[#B76E79]">Udaipur?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From floating Taj Lake Palace proposals to Oberoi Udaivilas luxury, Sajjangarh sunsets to private shikara boats — choose your perfect spot and create a Udaipur proposal they'll treasure forever.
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