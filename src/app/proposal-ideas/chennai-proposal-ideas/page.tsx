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

const SLUG = "chennai-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const BASE_URL = "https://www.myloveverse.com";
const SITE_NAME = "LoveVerse";
const LOGO_URL = "https://www.myloveverse.com/logo.png";
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004413/resized_pexels-chandi-saha-706198694-37271214_isxivr.webp";
const PUBLISHED_DATE = "2026-07-23";
const MODIFIED_DATE = "2026-07-23";
const READING_TIME = 25;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "25 Best Chennai Proposal Ideas (2026) | Romantic Places to Propose",
  description:
    "Discover 25 romantic Chennai proposal ideas with real locations, budgets, privacy tips, and photo-worthy spots for an unforgettable proposal in Chennai.",
  keywords: [
    "Chennai proposal ideas",
    "best places to propose in Chennai",
    "romantic places in Chennai",
    "proposal places Chennai",
    "Chennai proposal planner",
    "luxury proposal Chennai",
    "budget proposal Chennai",
    "Marina Beach proposal",
    "Besant Nagar proposal",
    "Kapaleeshwarar Temple proposal",
    "Chennai rooftop proposal",
    "private proposal Chennai",
    "sunset proposal Chennai",
    "garden proposal Chennai",
    "proposal ideas for girlfriend Chennai",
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
    title: "25 Best Chennai Proposal Ideas (2026) | LoveVerse",
    description:
      "Discover 25 romantic Chennai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots for an unforgettable proposal in Chennai.",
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
        alt: "Best Chennai proposal ideas — romantic places to propose in Chennai with Marina Beach sunrise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Chennai Proposal Ideas (2026)",
    description:
      "Discover 25 romantic Chennai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots for an unforgettable proposal in Chennai.",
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
    question: "What is the best place to propose in Chennai?",
    answer:
      "The Marina Beach at sunrise is widely considered the most iconic proposal spot in Chennai — the 13 km coastline with the Chennai Lighthouse and the waves creates a dramatic natural backdrop. For a garden setting, Semmozhi Poonga with its 17 themed sections and lush tropical greenery offers a beautiful, well-maintained environment. The Theosophical Society Gardens in Adyar provide a serene heritage setting with century-old trees and the Adyar River flowing alongside. For luxury, the Flying Elephant rooftop at Park Hyatt offers spectacular city views, while ITC Grand Chola provides a palatial experience. For a unique cultural setting, the Kapaleeshwarar Temple in Mylapore with its colourful gopuram creates a stunning backdrop rooted in Chennai's traditions.",
  },
  {
    question: "Where can I propose in Chennai on a budget?",
    answer:
      "Chennai has several free and low-cost romantic spots. Marina Beach is completely free — bring flowers and choose a quieter spot south of the Anna Statue near the lighthouse at sunrise for maximum privacy. Elliot's Beach in Besant Nagar is free and less crowded than Marina. The Theosophical Society Gardens cost only a nominal entry fee (₹10-20) and offer beautiful century-old trees and quiet walking paths. Semmozhi Poonga costs ₹30-50 entry and offers 17 themed garden sections. Guindy National Park costs ₹20-30 and offers forest walkways. Natesan Park in T Nagar is free and well-maintained. Your biggest expense will be the ring. Budget ₹500-2,000 for a simple setup with flowers and a cake at a public spot.",
  },
  {
    question: "Is Marina Beach good for proposals?",
    answer:
      "Marina Beach can be an excellent proposal spot if you plan it right. The best approach is a sunrise proposal (5:30-6:30 AM) near the lighthouse area south of the Anna Memorial. This section is quieter than the crowded northern end. The golden sunrise light over the Bay of Bengal, the historic lighthouse, and the sound of waves create a naturally romantic atmosphere. Weekday mornings are much better than weekends. The key is choosing the right spot — the stretch between the lighthouse and the Anna Statue is the most photogenic and offers the best balance of privacy and backdrop. After the proposal, you can celebrate breakfast at a nearby restaurant in Triplicane or Mylapore.",
  },
  {
    question: "What is the best sunset proposal spot in Chennai?",
    answer:
      "Elliot's Beach in Besant Nagar offers the most beautiful sunset proposal setting in Chennai. The beach's curved shoreline with the Velankanni Church spire visible in the distance creates a picturesque backdrop. The Ashtalakshmi Temple area at the southern end offers a unique silhouette backdrop with the temple gopuram against the setting sun. East Coast Road (ECR) offers several sunset points — the stretch near Muttukadu boat house and the Covelong Beach area are particularly beautiful. For a rooftop sunset, Flying Elephant at Park Hyatt offers panoramic views of the Chennai skyline as the sun sets over the city. Sunset timing is 5:30-6:00 PM in winter and 6:30-7:15 PM in summer.",
  },
  {
    question: "What is the best luxury proposal in Chennai?",
    answer:
      "ITC Grand Chola offers the ultimate luxury Chennai proposal — the hotel's palatial architecture inspired by the Chola dynasty, with its grand lobby, marble corridors, and the iconic Peshawri restaurant, creates a regal atmosphere. Book the Grand Presidential Suite and arrange a private dinner on the suite's terrace. The hotel can arrange flower petals, a hidden photographer, and butler service. Alternatively, The Leela Palace Chennai offers a beachfront location with stunning sea views from its rooms and the Spectra restaurant. Park Hyatt's Flying Elephant rooftop offers the best city-view proposal with a private dinner setup. Budget ₹50,000-3,00,000 for a luxury proposal depending on the hotel and arrangements.",
  },
  {
    question: "What is the best free proposal spot in Chennai?",
    answer:
      "Elliot's Beach in Besant Nagar is the best free proposal spot in Chennai. The beach is less crowded than Marina, has a more relaxed vibe, and offers beautiful sunset views. The area near the Velankanni Church at the northern end is quieter and offers a unique backdrop. Natesan Park in T Nagar is completely free and well-maintained with flowering trees and walking paths — perfect for a quiet morning proposal. The Theosophical Society Gardens in Adyar are exceptionally peaceful and cost only a nominal entry fee. San Thome Cathedral grounds are free to visit and offer beautiful architecture. All these spots are at their best on weekday mornings when crowds are minimal.",
  },
  {
    question: "What is the best rooftop proposal in Chennai?",
    answer:
      "Flying Elephant at Park Hyatt Chennai is the city's most spectacular rooftop proposal venue. The open-air rooftop offers panoramic views of the Chennai skyline, the Bay of Bengal, and the Adyar River delta. The sunset views here are breathtaking — the city lights begin to twinkle as the sky turns orange and pink. above SEA at Phoenix Marketcity offers a vibrant rooftop experience with city views and creative cocktails. Madras Square in Nungambakkam offers a more intimate rooftop setting with a relaxed vibe. Budget ₹4,000-10,000 per person for a rooftop dinner proposal. Always book in advance and inform the restaurant about your proposal plans.",
  },
  {
    question: "How much does a Chennai proposal cost?",
    answer:
      "A basic Chennai proposal at a public spot like Marina Beach or Elliot's Beach costs under ₹2,000 — just the ring, flowers, and maybe a cake. A mid-range proposal at a restaurant with prior arrangement costs ₹5,000-25,000 including dinner. A rooftop dinner proposal at Flying Elephant or above SEA costs ₹15,000-40,000. A private garden proposal at Semmozhi Poonga with setup costs ₹10,000-20,000. A full luxury proposal at ITC Grand Chola or The Leela Palace with a suite, private dinner, and photographer could cost ₹50,000-3,00,000. The ring is additional in all cases. For budget-friendly options, see our low budget proposal ideas guide.",
  },
  {
    question: "Which restaurant in Chennai is best for a proposal?",
    answer:
      "Flying Elephant at Park Hyatt offers the most spectacular proposal dining with panoramic city views and a live kitchen concept. Peshawri at ITC Grand Chola offers legendary Northwest Frontier cuisine in a rustic, elegant setting with an open kitchen. Spectra at The Leela Palace offers an ocean-facing buffet experience with stunning Bay of Bengal views. Dakshin at Crowne Plaza Adyar Park offers authentic South Indian cuisine in a refined setting with traditional decor. above SEA at Phoenix Marketcity offers a vibrant rooftop with Asian cuisine. Madras Square in Nungambakkam offers European cuisine in a cosy, intimate setting. Always inform the restaurant in advance — most will help with dessert surprises and table arrangements.",
  },
  {
    question: "What is the best winter proposal spot in Chennai?",
    answer:
      "Chennai's winter months (November-February) are perfect for outdoor proposals. The Theosophical Society Gardens in Adyar look stunning in the cool winter morning light with the Adyar River flowing alongside. Semmozhi Poonga is at its best in winter when the flowering trees are in bloom and the weather is pleasant at 22-30°C. Elliot's Beach in the winter evening is beautiful with cool sea breezes and a comfortable temperature. The East Coast Road drive with the sea on one side is especially romantic during winter sunsets. The Guindy National Park trails are pleasant in the winter morning with cooler temperatures and active wildlife. Winter proposals in Chennai are ideal because of the pleasant weather and clear skies.",
  },
  {
    question: "What is the best monsoon proposal in Chennai?",
    answer:
      "Chennai's monsoon (October-December) brings moderate to heavy rainfall but also transforms the city's gardens into lush green spaces. The Theosophical Society Gardens are at their most beautiful during the rains — the century-old banyan trees, the greenery, and the Adyar River in full flow create a magical atmosphere. Semmozhi Poonga has covered pavilions and walkways that offer shelter while still being outdoors. For indoor monsoon options, Flying Elephant's covered section offers rooftop views with protection from rain. The restaurants at ITC Grand Chola or The Leela Palace offer beautiful indoor settings with large windows. Always have a backup indoor plan during the northeast monsoon.",
  },
  {
    question: "What is the best private proposal in Chennai?",
    answer:
      "For maximum privacy in Chennai, book the Grand Presidential Suite at ITC Grand Chola with a private dinner setup on the terrace. The hotel can arrange everything discreetly with candlelight, flowers, and a private chef. Another option is the Theosophical Society Gardens on a weekday morning — the sprawling 108-acre campus is rarely crowded on weekdays, and the quiet paths under century-old banyan trees offer complete privacy. The Adyar Eco-Park on a weekday morning is also surprisingly private. For a unique private experience, book a private dinner on the East Coast Road at one of the beachfront resorts like Fisherman's Cove or Taj Green Cove. The secluded coves near Covelong Beach offer natural privacy.",
  },
  {
    question: "Can I propose at the Kapaleeshwarar Temple?",
    answer:
      "Yes, the Kapaleeshwarar Temple in Mylapore is one of Chennai's most visually stunning proposal backdrops. The temple's colourful gopuram (gateway tower) covered in intricate sculptures of gods and goddesses creates a vibrant, culturally rich setting. The best time is early morning (6:00-8:00 AM) when the temple opens and the area is relatively quiet with devotees. The tank (temple pond) area with the gopuram reflected in the water is the most photogenic spot. Maintain respectful behaviour as this is an active religious site. Dress modestly and follow temple customs. Photography is allowed in the outer courtyard. After the proposal, explore the Mylapore neighbourhood's traditional homes and enjoy breakfast at a local restaurant like Mylai Karpagambal Mess.",
  },
  {
    question: "What are the best garden proposal spots in Chennai?",
    answer:
      "Semmozhi Poonga is the best garden proposal spot in Chennai — 20 acres of beautifully themed gardens with 17 sections including a Japanese garden, medicinal plant garden, bamboo grove, and a butterfly garden. The Theosophical Society Gardens in Adyar offer a heritage garden experience with century-old banyan trees and the Adyar River alongside — the sprawling lawns near the main banyan tree are particularly romantic. Natesan Park in T Nagar is a well-maintained neighbourhood park with flowering trees and walking paths. Guindy National Park offers a unique forest garden experience. The IIT Madras campus is a sprawling green haven with its own eco-park and beautiful tree-lined avenues. For more ideas, check our romantic proposal ideas guide.",
  },
  {
    question: "What photography tips work best for Chennai proposals?",
    answer:
      "Golden hour (just after sunrise or before sunset) provides the best natural light for Chennai proposal photos. Marina Beach at sunrise with the golden light over the Bay of Bengal and the lighthouse silhouette creates stunning photos. Elliot's Beach at sunset with the warm light creates beautiful backlit silhouettes. Semmozhi Poonga offers colourful garden backdrops with good morning light. The Kapaleeshwarar Temple gopuram looks best in the early morning light when the colours are most vibrant. A hidden photographer with a zoom lens works best for maintaining the element of surprise. For beach proposals, remember that sand can affect camera equipment — bring protective gear. Smartphone cameras with portrait mode work well in well-lit spots.",
  },
  {
    question: "What is the best time of year for an outdoor proposal in Chennai?",
    answer:
      "The winter months from November to February are perfect for outdoor proposals in Chennai, with temperatures between 22-30°C and lower humidity. December and January are the most pleasant months with cool sea breezes and clear skies. October and March are transitional months with slightly warmer temperatures and higher humidity. The northeast monsoon season (October-December) brings moderate to heavy rainfall — gardens look beautiful and lush during this period but always have a backup indoor plan. Summer (March-June) is hot and humid with temperatures reaching 35-40°C — choose shaded spots like the Theosophical Society Gardens early in the morning or plan for evening proposals at the beach or rooftop venues.",
  },
];

// ── 25 Chennai Proposal Locations ──────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── GARDENS & PARKS ──
  {
    title: "Semmozhi Poonga Themed Garden Proposal",
    location: "Semmozhi Poonga, Anna Salai, Chennai",
    category: "Gardens",
    bestTime: "7:00-9:30 AM or 4:00-5:30 PM",
    budget: "₹30-50 entry; flowers under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular Chennai garden",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Semmozhi Poonga, also known as the Chennai Botanical Garden, is a 20-acre beautifully landscaped garden with 17 themed sections including a Japanese garden, medicinal plant garden, bamboo grove, and a dedicated rose garden. The garden's design incorporates traditional Tamil landscape elements with modern landscaping, creating a serene environment that feels like a green oasis in the heart of the city. The central amphitheatre and the water features with lotus ponds add to the romantic atmosphere. The garden's variety of themed sections means you can choose a backdrop that matches your partner's personality — from the vibrant colours of the flower garden to the serene minimalism of the Japanese garden. The morning light filtering through the bamboo grove creates a magical, dappled effect perfect for photography.",
    planningTips: [
      "The best spot is the Japanese garden section — serene and beautifully maintained",
      "Visit on a weekday morning for the most peaceful experience",
      "The garden opens at 7:00 AM — arrive early for the best light",
      "Carry a camera — the themed gardens offer incredible photo variety",
      "Park at the Anna Salai entrance",
    ],
    photoOps: "Japanese garden zen setting, bamboo grove light, rose garden colours, lotus pond reflections",
    difficulty: "Easy",
    nearbyCelebration: "Anna Salai restaurants or T Nagar dining options",
    editorsPick: true,
  },
  {
    title: "Theosophical Society Heritage Garden",
    location: "Theosophical Society, Adyar, Chennai",
    category: "Gardens",
    bestTime: "6:30-9:00 AM or 4:00-5:30 PM",
    budget: "₹10-20 entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — spacious campus with quiet corners",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Theosophical Society in Adyar is a 108-acre spiritual campus that feels like a world apart from Chennai's busy streets. The campus features century-old banyan trees with sprawling canopies, the Adyar River flowing through the property, and beautifully maintained gardens that have been nurtured for over a century. The Great Banyan Tree, one of the largest in India, creates a cathedral-like natural canopy. The campus's peaceful, spiritual atmosphere makes it ideal for a thoughtful, meaningful proposal. The combination of heritage trees, river views, and the stunning Blavatsky Bungalow and its gardens creates a setting that is both romantic and intellectually inspiring. The campus is remarkably quiet on weekday mornings, offering near-complete privacy.",
    planningTips: [
      "The best spot is under the Great Banyan Tree near the Adyar River — majestic setting",
      "Visit on a weekday morning for the most peaceful experience",
      "The campus has well-maintained walking paths — explore to find your perfect spot",
      "Photography is allowed — the architecture and trees are stunning",
      "Combine with a visit to the Adyar Eco-Park (adjacent) for more nature",
    ],
    photoOps: "Great Banyan Tree canopy, Adyar River views, colonial architecture, heritage garden landscapes",
    difficulty: "Easy",
    nearbyCelebration: "Adyar restaurants or Besant Nagar cafes",
    editorsPick: true,
  },
  {
    title: "Guindy National Park Forest Proposal",
    location: "Guindy National Park, Guindy, Chennai",
    category: "Gardens",
    bestTime: "6:30-9:00 AM or 4:00-5:30 PM",
    budget: "₹20-30 entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular forest park",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Guindy National Park is one of the few national parks in India located within a city — a 2.7 km² protected forest area with walking trails, a deer park, and a snake park. The park's forested trails with ancient trees, spotted deer grazing freely, and the sounds of birds create a unique natural setting that feels far removed from the city. The park's heritage — established in 1910 — adds historical significance. The forest canopy filters the morning light beautifully, creating a magical, dappled effect. For couples who love nature and wildlife, proposing here connects your love story to the natural world. The park is also home to over 130 species of birds, and the morning bird chorus provides natural background music for your special moment.",
    planningTips: [
      "The best proposal spot is the forest trail near the deer park — natural and beautiful",
      "Visit early morning (6:30 AM opening) for the best wildlife activity",
      "Wear comfortable walking shoes and carry water",
      "Stick to the main trails — the forest is protected and off-trail walking is not permitted",
      "The snake park section is interesting but not ideal for proposing",
    ],
    photoOps: "Forest trail with deer, ancient tree canopies, morning light through leaves, natural wilderness setting",
    difficulty: "Easy",
    nearbyCelebration: "Guindy restaurants or drive to Adyar for dinner",
  },
  {
    title: "Natesan Park Neighbourhood Garden",
    location: "Natesan Park, T Nagar, Chennai",
    category: "Gardens",
    bestTime: "6:30-8:30 AM or 5:00-6:30 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular local park",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Natesan Park in the heart of T Nagar is a beautifully maintained neighbourhood park with flowering trees, manicured lawns, and a peaceful walking track. The park's central location in Chennai's busiest shopping district makes it a surprising oasis of calm. The park features several species of flowering trees including gulmohar, jacaranda, and rain trees that create colourful canopies during blooming seasons. The early morning atmosphere with local residents walking and exercising creates a warm, community vibe. The park is small enough to feel intimate but large enough to find a quiet corner. For couples who appreciate simple, everyday beauty, a proposal here is genuine and heartfelt — no grand gestures, just authentic romance.",
    planningTips: [
      "The best spot is under the large gulmohar tree near the centre of the park",
      "Visit on a weekday morning for a quieter experience",
      "The park is at its most beautiful during the flowering season (April-June for gulmohar)",
      "Carry a picnic blanket — the lawns are well-maintained",
      "After the proposal, explore T Nagar's famous jewellery shops for engagement ring shopping",
    ],
    photoOps: "Flowering gulmohar trees, manicured lawns, morning walkers ambiance, neighbourhood park charm",
    difficulty: "Easy",
    nearbyCelebration: "T Nagar restaurants — Sangeetha or Arya Bhavan for traditional meals",
  },
  {
    title: "IIT Madras Eco-Park Campus Stroll",
    location: "IIT Madras Campus, Adyar, Chennai",
    category: "Gardens",
    bestTime: "6:00-8:30 AM or 4:30-6:00 PM",
    budget: "Free entry (register at gate); flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — sprawling campus with quiet corners",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The IIT Madras campus is a 620-acre green haven that is one of Chennai's best-kept secrets. The campus features the beautiful IIT Madras Eco-Park, a 40-acre wetland and forest area with walking trails, a lake, and incredible biodiversity. The campus's tree-lined avenues, ancient banyan trees, and the serene lake create a university-town atmosphere that is both intellectual and romantic. The Eco-Park is particularly beautiful at sunrise when the lake reflects the morning sky and birds are active. The campus's heritage buildings, including the iconic Main Building with its red-tiled roof, add architectural charm. For couples who appreciate education, nature, and quiet sophistication, this is an ideal proposal setting.",
    planningTips: [
      "The best spot is the Eco-Park lake area — stunning morning reflections",
      "Register at the main gate with valid ID — visitors are allowed during specific hours",
      "Visit on a weekday morning for the most peaceful experience",
      "The campus is large — use a bicycle or auto-rickshaw for exploring",
      "Combine with a walk through the campus's heritage zone near the Main Building",
    ],
    photoOps: "Eco-Park lake reflections, heritage IIT buildings, banyan tree avenues, woodland trails",
    difficulty: "Easy",
    nearbyCelebration: "Adyar or Velachery restaurants — several options near the campus",
  },

  // ── HERITAGE ──
  {
    title: "Kapaleeshwarar Temple Mylapore Marvel",
    location: "Kapaleeshwarar Temple, Mylapore, Chennai",
    category: "Heritage",
    bestTime: "6:00-8:00 AM or 6:00-8:00 PM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Low — active temple with devotees",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "The Kapaleeshwarar Temple in Mylapore is one of Chennai's most iconic landmarks — a Dravidian architectural masterpiece with a 37-metre gopuram covered in intricate sculptures of gods and goddesses. The temple's colourful gopuram, the temple tank (kovil kulam), and the thousand-pillar mandapam create a stunning, culturally rich backdrop. The early morning light on the gopuram's colourful stucco figures is spectacular. The temple tank with the gopuram reflected in the water is one of Chennai's most photographed scenes. Proposing here connects your love story to over 1,300 years of Tamil culture and tradition. The temple's spiritual energy and architectural beauty create a proposal setting that is deeply meaningful and visually stunning.",
    planningTips: [
      "The best spot is the temple tank area with the gopuram reflected in the water",
      "Visit early morning (6:00 AM) for the most beautiful light and fewer crowds",
      "Maintain respectful behaviour — this is an active religious site",
      "Dress modestly — traditional wear is recommended",
      "Photography is generally allowed in the outer courtyard",
    ],
    photoOps: "Colourful gopuram with sculptures, temple tank reflection, thousand-pillar hall, Dravidian architecture details",
    difficulty: "Easy",
    nearbyCelebration: "Mylapore restaurants — Mylai Karpagambal Mess or Rayar's Mess for traditional food",
    editorsPick: true,
  },
  {
    title: "Fort St. George Colonial Heritage",
    location: "Fort St. George, Chennai",
    category: "Heritage",
    bestTime: "7:00-9:00 AM or 4:00-5:30 PM",
    budget: "₹25-50 entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular heritage site",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Fort St. George, built in 1644, is the first English fortress in India and the birthplace of modern Chennai. The fort houses the Tamil Nadu Legislative Assembly and the Secretariat, as well as the Fort Museum with its collection of British-era artefacts. The fort's ramparts offer panoramic views of the Chennai coastline and the city skyline. The St. Mary's Church within the fort, built in 1680, is India's oldest Anglican church and features beautiful stained-glass windows and a historic cemetery. The fort's colonial architecture — with its high walls, arched gateways, and cannon-lined ramparts — creates a grand, historical setting. Proposing here connects your love story to 375 years of Chennai's history. The museum's collection of rare coins, paintings, and weaponry adds interest for history-loving couples.",
    planningTips: [
      "The best spot is the fort rampart overlooking the sea — stunning views",
      "Visit on a weekday morning for the most peaceful experience",
      "The St. Mary's Church grounds offer a beautiful, quiet setting",
      "Hire a guide (₹200-300) for the full historical experience",
      "Combine with a walk through the nearby Marina Beach",
    ],
    photoOps: "Fort ramparts with sea views, St. Mary's Church architecture, colonial-era canyons, museum artefacts",
    difficulty: "Easy",
    nearbyCelebration: "Parry's Corner or George Town restaurants — authentic Chennai eateries",
  },
  {
    title: "San Thome Basilica Cathedral Proposal",
    location: "San Thome Basilica, Santhome, Chennai",
    category: "Heritage",
    bestTime: "6:00-8:00 AM or 5:00-7:00 PM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — active church with visitors",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "San Thome Basilica is a stunning white neo-Gothic cathedral built over the tomb of St. Thomas the Apostle. The cathedral's towering white spires, stained-glass windows depicting scenes from St. Thomas's life, and the peaceful interior create a majestic, spiritual setting. The basilica's location near the Marina Beach shore adds to its beauty — the white spires visible against the blue sky are a Chennai landmark. The cathedral grounds with palms and flowering shrubs provide a beautiful outdoor setting. The interior with its vaulted ceilings and coloured light filtering through stained glass creates an atmosphere of sublime beauty. For couples who value faith and spirituality, proposing here adds profound meaning.",
    planningTips: [
      "The best time is early morning (6:00 AM) or before evening mass (5:00 PM)",
      "The cathedral gardens are beautiful for an outdoor proposal",
      "Maintain respectful silence inside the cathedral",
      "Photography is allowed — the stained glass is stunning in morning light",
      "The Santhome neighbourhood has several nice cafes for post-proposal celebrations",
    ],
    photoOps: "White neo-Gothic spires, stained-glass windows, cathedral interior with arches, palm-fringed grounds",
    difficulty: "Easy",
    nearbyCelebration: "Santhome or Mylapore restaurants nearby",
    editorsPick: true,
  },
  {
    title: "DakshinChitra Heritage Village",
    location: "DakshinChitra, East Coast Road, Muttukadu, Chennai",
    category: "Heritage",
    bestTime: "9:00 AM - 12:00 PM or 3:00-5:30 PM",
    budget: "₹100-250 entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular cultural centre",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "DakshinChitra is a living museum of South Indian culture, featuring authentic 18th- and 19th-century houses from Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh, reconstructed on a beautiful 10-acre site overlooking the Bay of Bengal. The heritage village offers a unique, cultural proposal setting — from the Kerala nalukettu (traditional house) with its courtyard to the Tamil Nadu thinnai (verandah) overlooking the sea. The craft demonstrations, pottery workshops, and traditional performances add vibrant energy. The sea-facing areas offer stunning coastal views. For couples who appreciate art, culture, and history, a proposal here is thoughtful and unique. The museum's gift shop sells beautiful handcrafted items — perfect for a meaningful proposal gift.",
    planningTips: [
      "The best spot is the coastal path overlooking the Bay of Bengal — stunning sea views",
      "Visit on a weekday for a quieter experience",
      "The Kerala house courtyard is beautiful and intimate",
      "Carry a camera — the reconstructed houses offer incredible photo backdrops",
      "Combine with lunch at the on-site cafe serving traditional South Indian cuisine",
    ],
    photoOps: "Reconstructed heritage houses, Bay of Bengal coastal backdrop, traditional Kerala courtyard, craft demonstrations",
    difficulty: "Easy",
    nearbyCelebration: "DakshinChitra cafe or drive to Muttukadu restaurants on ECR",
  },
  {
    title: "Mahabalipuram Shore Temple Day Trip",
    location: "Mahabalipuram, Kanchipuram District (60 km from Chennai)",
    category: "Heritage",
    bestTime: "6:00-8:30 AM or 4:00-6:00 PM",
    budget: "₹40-600 entry; setup under ₹1,500",
    budgetLabel: "Medium",
    privacy: "Moderate — popular UNESCO site",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Mahabalipuram's Shore Temple is a UNESCO World Heritage site dating back to the 7th-8th century Pallava dynasty. The temple complex features three shrines dedicated to Shiva and Vishnu, with the main temple standing dramatically on the seashore, battered by the Bay of Bengal waves. The sunrise here is legendary — the temple silhouetted against the golden sky with the waves crashing below creates a scene that has inspired poets and artists for centuries. The nearby Five Rathas (Pancha Rathas), Arjuna's Penance, and the Krishna's Butterball add to the archaeological wonder of the site. A day trip from Chennai to Mahabalipuram combines a cultural adventure with a stunning proposal. The Shore Temple at sunset, with the fading light on the ancient stone, is pure magic.",
    planningTips: [
      "The best spot is the Shore Temple facing the sea at sunrise — absolutely stunning",
      "Leave Chennai by 5:30 AM to arrive for sunrise (about 60-75 min drive)",
      "Hire a guide (₹500-700) for the full historical experience",
      "Carry water, sunscreen, and wear comfortable walking shoes",
      "Combine with a visit to the nearby Five Rathas and Arjuna's Penance",
    ],
    photoOps: "Shore Temple at sunrise, Bay of Bengal waves, Five Rathas rock-cut architecture, Arjuna's Penance bas-relief",
    difficulty: "Moderate",
    nearbyCelebration: "Mahabalipuram beach restaurants — Moonrakers or Le Yogi for dinner",
    editorsPick: true,
  },
  {
    title: "Valluvar Kottam Literary Monument",
    location: "Valluvar Kottam, Nungambakkam, Chennai",
    category: "Heritage",
    bestTime: "7:00-9:00 AM or 5:00-6:30 PM",
    budget: "₹10-20 entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "High — spacious monument with quiet spots",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Valluvar Kottam is a stunning monument dedicated to the Tamil poet-saint Thiruvalluvar, featuring a 39-metre-high chariot structure and a 1,330-verse inscription of the Thirukkural on granite pillars. The monument's design is inspired by the temple chariots of Tamil Nadu, with intricate carvings and a beautiful auditorium. The surrounding gardens with fountains and flowering trees create a peaceful setting. The monument's base features a life-size statue of Thiruvalluvar. The architectural grandeur combined with the literary significance makes this a unique proposal setting for couples who appreciate Tamil culture and literature. The monument is rarely crowded, offering surprising privacy for such a central Chennai location.",
    planningTips: [
      "The best spot is the garden area facing the chariot structure — beautiful views",
      "Visit on a weekday morning for near-complete privacy",
      "The monument opens at 7:00 AM — arrive early",
      "The granite pillars with Thirukkural inscriptions make thoughtful photo backdrops",
      "Combine with a walk through Nungambakkam's tree-lined streets",
    ],
    photoOps: "39-metre chariot structure, Thirukkural inscribed pillars, garden with fountains, Tamil architectural details",
    difficulty: "Easy",
    nearbyCelebration: "Nungambakkam restaurants — Madras Square or Pind for dinner",
  },

  // ── ROOFTOPS ──
  {
    title: "Flying Elephant Park Hyatt Panorama",
    location: "Flying Elephant, Park Hyatt, Velachery, Chennai",
    category: "Rooftop",
    bestTime: "6:00-8:30 PM",
    budget: "₹4,000-10,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate — popular rooftop restaurant",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Flying Elephant at Park Hyatt Chennai is the city's most celebrated rooftop dining experience, offering breathtaking panoramic views of the Chennai skyline, the Adyar River delta, and the Bay of Bengal in the distance. The open-air terrace with its ambient lighting, live kitchen stations, and sophisticated design creates a glamorous, romantic atmosphere. The sunset views here are spectacular — watch as the sky transforms through shades of orange, pink, and purple while the city lights begin to twinkle below. The restaurant's live kitchen concept with cuisines from around the world adds to the experience — you can enjoy wood-fired pizzas, Asian wok specialties, and grilled delicacies. The staff are experienced with proposal arrangements and can help create a magical evening with a special dessert and the ring.",
    planningTips: [
      "Book a table on the sea-facing side 2-3 weeks in advance",
      "Request a corner table for more privacy",
      "The best time is 6:00 PM — just before sunset",
      "Call ahead to arrange a special dessert with the ring",
      "The restaurant is popular on weekends — book early",
    ],
    photoOps: "Chennai skyline at sunset, city lights panorama, Adyar River delta view, sophisticated rooftop ambiance",
    difficulty: "Easy",
    nearbyCelebration: "Already at Park Hyatt — explore the hotel's other dining options",
    editorsPick: true,
  },
  {
    title: "above SEA Phoenix Rooftop",
    location: "above SEA, Phoenix Marketcity, Velachery, Chennai",
    category: "Rooftop",
    bestTime: "6:30-9:00 PM",
    budget: "₹2,500-5,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate — popular mall rooftop",
    crowd: "Weekdays: Low | Weekends: High",
    whyItWorks: "above SEA at Phoenix Marketcity is Chennai's most vibrant rooftop bar and restaurant, offering sweeping views of the Velachery skyline and the distant hills. The rooftop's design with its infinity pool-like edge, plush seating, and creative cocktails creates a trendy, energetic atmosphere that's perfect for a modern proposal. The sunset to night transition here is beautiful — the sky changes colours while the city below comes alive with lights. The Asian-fusion cuisine is excellent, and the cocktail menu is one of Chennai's best. The lively atmosphere makes it ideal for couples who enjoy vibrant, contemporary settings. The proposal will be part of a fun, celebratory evening that your partner will remember for all the right reasons.",
    planningTips: [
      "Book a table with poolside views 1-2 weeks in advance",
      "Request a quieter corner for the proposal moment",
      "The best time is 6:30 PM — watch the sunset and the city lights come on",
      "Call ahead to coordinate a dessert surprise with the ring",
      "Combine with shopping at Phoenix Marketcity for a full date experience",
    ],
    photoOps: "Infinity pool-edge views, city skyline panorama, creative cocktail presentations, sunset-to-night transition",
    difficulty: "Easy",
    nearbyCelebration: "Already at Phoenix Marketcity — shopping, movies, or dessert at the mall",
  },
  {
    title: "Madras Square Intimate Rooftop",
    location: "Madras Square, Nungambakkam, Chennai",
    category: "Rooftop",
    bestTime: "7:00-10:00 PM",
    budget: "₹2,000-4,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "High — intimate rooftop setting",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Madras Square in Nungambakkam is a charming, European-style rooftop restaurant that offers a more intimate alternative to Chennai's larger rooftop venues. The rooftop's design with string lights, wooden furniture, and potted plants creates a cosy, romantic atmosphere that feels like a Parisian courtyard. The menu focuses on European cuisine with Mediterranean influences, and the wine selection is carefully curated. The restaurant is smaller and more intimate than Flying Elephant or above SEA, offering more privacy for your proposal. The staff are known for their warm, personalised service and are happy to help with proposal arrangements. For couples who value intimacy over spectacle, Madras Square is the ideal rooftop choice.",
    planningTips: [
      "Book a table in the quieter corner of the rooftop",
      "Request the chef's tasting menu for a special evening",
      "Call ahead to arrange a dessert with the ring",
      "The restaurant is closed on Mondays — plan accordingly",
      "Ask for a table with a view of the Nungambakkam skyline",
    ],
    photoOps: "String-lit rooftop ambiance, European courtyard atmosphere, intimate dinner setting, Nungambakkam skyline",
    difficulty: "Easy",
    nearbyCelebration: "Already at Madras Square — explore Nungambakkam's nightlife after dinner",
  },

  // ── LUXURY ──
  {
    title: "ITC Grand Chola Palatial Proposal",
    location: "ITC Grand Chola, Guindy, Chennai",
    category: "Luxury",
    bestTime: "5:00-8:00 PM",
    budget: "₹70,000-3,00,000 (suite + private dinner)",
    budgetLabel: "High",
    privacy: "Very High — private suite with butler service",
    crowd: "Private — no crowds",
    whyItWorks: "ITC Grand Chola is Chennai's most luxurious hotel — a palatial property inspired by the Chola dynasty architecture, with grand marble lobbies, towering pillars, intricate bronze sculptures, and sprawling gardens. The Grand Presidential Suite on the top floor offers panoramic views of the Chennai skyline and can be set up for a private dinner with rose petals, candlelight, and butler service. The hotel's Peshawri restaurant is legendary for its Northwest Frontier cuisine, prepared in an open kitchen and served in traditional copper and ironware. The hotel's Kaya Kalp spa offers royal Ayurvedic treatments for a pre-proposal relaxation. The ITC Grand Chola experience — from the moment you step into the grand lobby — is pure royal indulgence. Every detail, from the welcome drink to the turndown service, reflects the hotel's commitment to Indian luxury hospitality.",
    planningTips: [
      "Book the Grand Presidential Suite at least 1 month in advance",
      "Request sunset timing for the terrace proposal",
      "The hotel can arrange a hidden photographer and floral setup",
      "Use the concierge to coordinate every detail",
      "Peshawri or Dum Pukht are perfect for a celebration dinner",
    ],
    photoOps: "Grand marble lobby, Chola-inspired architecture, Presidential Suite panoramic views, pool and garden setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at ITC Grand Chola — Peshawri, Dum Pukht, or Kaya Kalp spa",
    editorsPick: true,
  },
  {
    title: "The Leela Palace Beachfront Romance",
    location: "The Leela Palace, Muttukadu, East Coast Road, Chennai",
    category: "Luxury",
    bestTime: "5:30-7:30 PM",
    budget: "₹60,000-2,50,000 (suite + private dinner)",
    budgetLabel: "High",
    privacy: "Very High — private beachfront property",
    crowd: "Private — no crowds",
    whyItWorks: "The Leela Palace Chennai is a stunning beachfront resort on the East Coast Road, offering a blend of traditional Tamil architecture and modern luxury. The hotel's Spectra restaurant overlooks the Bay of Bengal and offers an ocean-facing dining experience. The Royal Beach Suite offers direct access to a private beach area with stunning sunset views. The hotel's design incorporates traditional Tamil elements — the kolam-inspired floor patterns, the bronze sculptures, and the landscaped gardens with flowering trees. The infinity pool overlooking the sea is one of Chennai's most photogenic spots. Proposing here combines the luxury of a five-star resort with the natural beauty of the Bay of Bengal coast. The sunset over the sea from the private beach is unforgettable.",
    planningTips: [
      "Book the Royal Beach Suite or a Sea-View Suite 2-3 weeks in advance",
      "Request a private dinner setup on the beach at sunset",
      "The hotel can arrange a photographer and floral decorations",
      "Spectra's Sunday brunch is legendary — consider a weekend proposal",
      "The Leela's spa offers couple treatments for pre-or-post proposal relaxation",
    ],
    photoOps: "Private beach at sunset, infinity pool overlooking sea, Spectra ocean-facing restaurant, beachfront suite views",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Leela — Spectra dinner, spa, or beachside celebration",
  },
  {
    title: "Park Hyatt Adyar River View Suite",
    location: "Park Hyatt, Velachery, Chennai",
    category: "Luxury",
    bestTime: "6:00-8:00 PM",
    budget: "₹50,000-2,00,000 (suite + Flying Elephant dinner)",
    budgetLabel: "High",
    privacy: "Very High",
    crowd: "Private — no crowds",
    whyItWorks: "Park Hyatt Chennai is set on 5 acres of landscaped gardens along the Adyar River, offering a serene, resort-like atmosphere within the city. The hotel's rooms and suites offer views of the river or the city skyline. The Flying Elephant rooftop is already Chennai's best rooftop restaurant, but combining it with a Park Hyatt suite creates a complete luxury experience. The hotel's swimming pool with river views, the spa, and the lush gardens provide ample space for a private proposal. The hotel's contemporary design with Tamil-inspired artwork and local materials creates a sophisticated, culturally connected atmosphere. The Living Room lounge is perfect for an intimate pre-or-post proposal drink. The service at Park Hyatt is warm and attentive, making every guest feel special.",
    planningTips: [
      "Book an Adyar River View Suite for the best ambiance",
      "Propose at Flying Elephant rooftop then celebrate with dinner",
      "The hotel can arrange room setup with flowers and champagne",
      "Use the spa for pre-proposal relaxation",
      "The Living Room lounge is perfect for an after-dinner drink",
    ],
    photoOps: "Adyar river views from suite, Flying Elephant sunset, pool with river backdrop, contemporary Tamil-inspired design",
    difficulty: "Easy",
    nearbyCelebration: "Already at Park Hyatt — Flying Elephant, spa, or lounge",
  },
  {
    title: "Taj Coromandel Fine Dining Romance",
    location: "Taj Coromandel, Nungambakkam, Chennai",
    category: "Luxury",
    bestTime: "7:30-10:00 PM",
    budget: "₹40,000-1,50,000 (suite + Southern Aroma dinner)",
    budgetLabel: "High",
    privacy: "Very High",
    crowd: "Private — no crowds",
    whyItWorks: "Taj Coromandel is one of Chennai's most respected luxury hotels, known for its impeccable service and elegant dining. The hotel's Southern Aroma restaurant offers a refined South Indian dining experience in a beautiful setting with traditional decor and warm lighting. The Prezente bar offers an elegant setting for pre-dinner cocktails. The hotel's suites are spacious and luxurious with views of the Nungambakkam skyline. The Taj's legendary service means every detail is taken care of — from the welcome to the farewell. Proposing at Taj Coromandel feels timeless and elegant. The hotel's central Nungambakkam location makes it convenient for exploring Chennai's best restaurants and shopping destinations after the celebration.",
    planningTips: [
      "Book Southern Aroma at least 2 weeks in advance",
      "Request the chef's special tasting menu for the evening",
      "The hotel can arrange a private dining experience in the suite",
      "Taj's butler service can help coordinate every proposal detail",
      "Combine with a walk through Nungambakkam's tree-lined streets",
    ],
    photoOps: "Southern Aroma elegant interiors, luxury suite views, Prezente bar sophistication, Taj's signature hospitality",
    difficulty: "Easy",
    nearbyCelebration: "Already at Taj Coromandel — Southern Aroma, Prezente, or in-suite celebration",
  },

  // ── WATERFRONT & UNIQUE ──
  {
    title: "Marina Beach Sunrise at the Lighthouse",
    location: "Marina Beach, near Anna Memorial, Chennai",
    category: "Unique",
    bestTime: "5:30-7:00 AM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Low — iconic Chennai beach",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Marina Beach is Chennai's most iconic landmark — a 13-km stretch of golden sand along the Bay of Bengal, flanked by the Chennai Lighthouse, the University of Madras, and the historic Chepauk Palace. The sunrise over the Bay of Bengal from the Marina is one of Chennai's most beautiful experiences — the sky turns shades of gold and orange as the sun emerges from the sea. The stretch near the lighthouse is quieter than the main beach area and offers the best photography opportunities with the lighthouse silhouetted against the sunrise. Early morning (5:30-6:30 AM) on a weekday gives you the most peaceful experience with joggers and morning walkers rather than tourists. The sound of the waves, the fresh sea breeze, and the vast horizon create a naturally romantic setting that no restaurant can replicate.",
    planningTips: [
      "The best spot is the stretch between the lighthouse and the Anna Statue — quieter and photogenic",
      "Visit at sunrise (5:30 AM) for the most beautiful light",
      "Choose a weekday for fewer crowds",
      "Wear comfortable shoes — the sand can be soft in places",
      "Combine with breakfast at a nearby Marina restaurant or Triplicane's iconic Murugan Idli Shop",
    ],
    photoOps: "Sunrise over Bay of Bengal, lighthouse silhouette, long beach shoreline, morning light on waves",
    difficulty: "Easy",
    nearbyCelebration: "Triplicane — Murugan Idli Shop or Marina restaurants for breakfast",
  },
  {
    title: "Elliot's Beach Besant Nagar Sunset",
    location: "Elliot's Beach, Besant Nagar, Chennai",
    category: "Unique",
    bestTime: "5:00-7:00 PM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — less crowded than Marina",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Elliot's Beach in Besant Nagar is Chennai's most beloved beach — smaller and more relaxed than the Marina, with a curved shoreline, the Velankanni Church spire visible in the distance, and the Ashtalakshmi Temple at the southern end. The beach has a warm, community vibe — families, couples, and groups of friends gather here for evening walks, volleyball, and sunset viewing. The Velankanni Church at the northern end creates a beautiful backdrop, especially when lit up in the evening. The Ashtalakshmi Temple at the southern end offers a unique silhouette with its gopuram against the setting sun. The beach is much cleaner and better maintained than the Marina. The Besant Nagar neighbourhood with its cafes, bakeries, and the famous Jannal Kadai (window shop) adds to the area's charm.",
    planningTips: [
      "The best spot is the curved shoreline near the Velankanni Church area",
      "Visit at sunset (5:00-6:00 PM in winter, 6:00-7:00 PM in summer)",
      "Choose a weekday for a less crowded experience",
      "The Velankanni Church grounds offer a quieter alternative",
      "Celebrate at a Besant Nagar cafe — Amethyst or Journey Cafe are excellent choices",
    ],
    photoOps: "Curved shoreline at sunset, Velankanni Church silhouette, Ashtalakshmi Temple backdrop, evening sea breeze scenes",
    difficulty: "Easy",
    nearbyCelebration: "Besant Nagar — Amethyst Cafe, Journey Cafe, or Jannal Kadai for local snacks",
    editorsPick: true,
  },
  {
    title: "East Coast Road Sunset Drive Proposal",
    location: "East Coast Road (ECR), Chennai to Mahabalipuram stretch",
    category: "Unique",
    bestTime: "4:30-6:30 PM",
    budget: "Free to drive; picnic setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Very High — choose a quiet stretch",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The East Coast Road (ECR) from Chennai to Mahabalipuram is one of India's most scenic coastal drives — a four-lane highway running along the Bay of Bengal with the sea on one side and resorts, temples, and fishing villages on the other. The drive itself is romantic — stopping at one of the many beach access points for a sunset proposal is a classic Chennai experience. The stretch near Muttukadu offers quiet beach coves with fewer people. The fishing villages with their colourful boats anchored on the beach create unique, photogenic backdrops. Proposing during a sunset drive combines the romance of the open road with the beauty of the Bay of Bengal coast. You can stop at a quiet spot, propose as the sun sets over the sea, then continue your drive to a beachfront restaurant for dinner.",
    planningTips: [
      "The best proposal spot is the beach access near Muttukadu — quiet and beautiful",
      "Start your drive around 4:00 PM to find the perfect spot before sunset",
      "Carry a picnic blanket and snacks for a beach-side celebration",
      "Check the tide timings — low tide offers more beach space",
      "Drive safely and use designated parking areas",
    ],
    photoOps: "Coastal highway with sea views, fishing boat silhouettes, sunset over Bay of Bengal, beach access coves",
    difficulty: "Easy",
    nearbyCelebration: "ECR beach restaurants — Murugan Idli Shop ECR or Bay 6 for dinner",
  },
  {
    title: "Muttukadu Boat House Lake Romance",
    location: "Muttukadu Boat House, East Coast Road, Chennai",
    category: "Unique",
    bestTime: "9:00-11:00 AM or 4:00-5:30 PM",
    budget: "₹200-500 for boat ride; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular weekend spot",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Muttukadu Boat House on the East Coast Road offers a unique water-based proposal experience. The backwater lake, connected to the Bay of Bengal, is ideal for pedal boating and rowing. A pedal boat ride through the calm backwaters with the sea breeze and the surrounding casuarina groves creates a peaceful, intimate setting. The best proposal moment is in the middle of the lake — surrounded by water, with only the sky and your partner — where you can pull out the ring. The boat house also offers speed boat rides for the more adventurous. The nearby casuarina forest and the Muttukadu mangroves add to the natural beauty. After the proposal, you can celebrate at one of the ECR restaurants nearby.",
    planningTips: [
      "The best spot is in the middle of the lake — privacy and stunning natural surroundings",
      "Visit on a weekday for a less crowded experience",
      "Pedal boats are more intimate than speed boats for a proposal",
      "Carry the ring in a waterproof pouch for safety",
      "Combine with lunch at an ECR restaurant after the boat ride",
    ],
    photoOps: "Calm backwater lake, casuarina grove reflections, pedal boat silhouettes, mangrove channels",
    difficulty: "Easy",
    nearbyCelebration: "ECR restaurants — Bay 6 or Tiger Trail nearby",
  },
  {
    title: "Covelong Beach Fisherman's Cove",
    location: "Covelong Beach (Kovalam), East Coast Road, Chennai",
    category: "Unique",
    bestTime: "6:00-7:30 AM or 4:30-6:00 PM",
    budget: "Free to visit; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "High — less crowded than Chennai beaches",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Covelong Beach, about 40 km from Chennai on the ECR, offers a quieter, more pristine beach experience than the city beaches. The beach is known for its fishing village atmosphere, with colourful boats anchored on the shore and the Covelong Lighthouse standing guard. The Fisherman's Cove resort (now operated by Taj) offers beachfront dining with stunning sea views. The beach's curved shoreline and the lighthouse create a beautiful coastal backdrop. The area is less developed than the Chennai beaches, offering a more natural, unspoiled setting. For couples who want to escape the city for a beach proposal, Covelong offers the perfect balance of accessibility and seclusion. The sunrises here are spectacular — the fishing boats heading out to sea as the sun rises creates a scene of simple, beautiful romance.",
    planningTips: [
      "The best spot is the southern end of the beach near the lighthouse",
      "Visit at sunrise for a stunning natural light show",
      "The Fisherman's Cove resort can arrange a beachside dinner setup",
      "Carry water and sunscreen — the beach has limited shade",
      "Combine with a visit to the DakshinChitra or Muttukadu nearby (both on ECR)",
    ],
    photoOps: "Fishing boats at sunrise, Covelong Lighthouse, curved coastline, traditional fishing village scenes",
    difficulty: "Easy",
    nearbyCelebration: "Fisherman's Cove resort or drive back to ECR restaurants",
    editorsPick: true,
  },
  {
    title: "Adyar Eco-Park River Estuary Walk",
    location: "Adyar Eco-Park, Adyar, Chennai",
    category: "Unique",
    bestTime: "6:00-8:30 AM or 4:00-5:30 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — large park with quiet trails",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Adyar Eco-Park is a 58-acre restored wetland and forest along the Adyar River estuary, offering a unique ecosystem that combines river, mangrove, and forest environments. The park's elevated walkways allow you to walk through the canopy, and the watchtowers offer panoramic views of the Adyar River meeting the Bay of Bengal. The biodiversity here is remarkable — over 150 species of birds, otters in the river, and a variety of native trees and plants. The park's early morning atmosphere, with the mist rising from the river and the calls of birds, creates a magical, otherworldly setting. For couples who love nature and conservation, proposing here connects your love story to the natural world and the importance of preserving it. The park's boardwalk leading to the river viewpoint is the perfect proposal spot.",
    planningTips: [
      "The best spot is the river viewpoint watchtower — stunning estuary panorama",
      "Visit early morning (6:00 AM opening) for the best wildlife activity",
      "Carry binoculars for bird watching before or after the proposal",
      "Wear comfortable walking shoes — the boardwalks and trails are well-maintained",
      "Combine with a visit to the adjacent Theosophical Society gardens",
    ],
    photoOps: "Adyar River estuary, mangrove boardwalk, bird sightings, river meeting the sea panorama",
    difficulty: "Easy",
    nearbyCelebration: "Adyar or Besant Nagar restaurants — Journey Cafe is nearby",
  },
  {
    title: "VGP Golden Beach Amusement Proposal",
    location: "VGP Golden Beach, East Coast Road, Chennai",
    category: "Unique",
    bestTime: "10:00 AM - 12:00 PM or 4:00-6:00 PM",
    budget: "₹300-500 entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular amusement park",
    crowd: "Weekdays: Low | Weekends: High",
    whyItWorks: "VGP Golden Beach is Chennai's oldest and most beloved beach amusement park, combining a private beach with rides, a water park, and entertainment options. The private beach area is cleaner and less crowded than the public Marina and Elliot's beaches. The park's Ferris wheel offers panoramic views of the coastline — proposing at the top of the Ferris wheel is a classic romantic gesture. The beach area with the VGP logo in the background creates unique, memorable photos. For couples who enjoy fun, playful experiences, a VGP proposal combines amusement park joy with beach romance. The park's retro charm — it's been a Chennai institution since 1977 — adds nostalgia and character. After the proposal, you can enjoy the rides, the water park, or simply walk along the private beach.",
    planningTips: [
      "The best proposal spot is the private beach area — quieter than the park itself",
      "Visit on a weekday for a much less crowded experience",
      "The Ferris wheel top offers stunning coastal views",
      "Carry a change of clothes if you plan to enjoy the water park",
      "Combine with lunch at the park's restaurant or an ECR restaurant nearby",
    ],
    photoOps: "Private beach shoreline, Ferris wheel silhouette, amusement park retro charm, coastal views from rides",
    difficulty: "Easy",
    nearbyCelebration: "Already at VGP — beach walk or ECR restaurants nearby",
  },
  {
    title: "Chennai Rail Museum Nostalgic Setting",
    location: "Chennai Rail Museum, Egmore, Chennai",
    category: "Unique",
    bestTime: "9:00 AM - 12:00 PM or 3:00-5:00 PM",
    budget: "₹50-100 entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular museum",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Chennai Rail Museum in Egmore is a charming, nostalgic venue for railway enthusiasts or for couples who appreciate heritage and history. The museum's collection of vintage steam locomotives, historic carriages including the Maharaja of Mysore's saloon, and railway memorabilia creates a unique, nostalgic setting. The museum's landscaped gardens with vintage trains as backdrops offer unique photo opportunities that you won't find anywhere else in Chennai. The toy train ride around the museum grounds is fun and whimsical. Proposing next to a vintage steam locomotive or on the platform of a historic railway station replica is completely unique — no other Chennai proposal will look like yours. The museum's peaceful atmosphere and fascinating displays make for a relaxed, engaging proposal experience that you can enjoy together.",
    planningTips: [
      "Visit on a weekday for the most relaxed experience",
      "The best spot is near the vintage steam locomotives — dramatic and nostalgic",
      "The toy train ride is fun — propose after the ride",
      "Photography is encouraged — the locomotives make incredible backdrops",
      "Combine with a visit to the nearby Government Museum or Egmore heritage walk",
    ],
    photoOps: "Vintage steam locomotives, historic royal saloons, toy train ride, railway memorabilia displays",
    difficulty: "Easy",
    nearbyCelebration: "Egmore or Mount Road restaurants for lunch or dinner",
  },
  {
    title: "Queensland Amusement Park Adventure",
    location: "Queensland Amusement Park, East Coast Road, Chennai",
    category: "Unique",
    bestTime: "10:00 AM - 1:00 PM",
    budget: "₹400-600 entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: High",
    whyItWorks: "Queensland Amusement Park on the East Coast Road is one of Chennai's largest amusement parks, offering a full day of fun with rides, a water park, and a beautiful beachfront. The park's beach-facing section offers stunning sea views with the rides silhouetted against the sky. The park's Wave Pool, one of the largest in South India, creates a unique setting — propose in the wave pool with the artificial waves creating a dramatic moment. For couples who enjoy adventure and fun, an amusement park proposal breaks away from traditional romantic clichés. The joy and excitement of the park create a celebratory atmosphere that makes the proposal feel natural and joyful. After the proposal, you can enjoy the rides, cool off in the water park, and celebrate with a meal at the park's restaurant.",
    planningTips: [
      "Visit on a weekday for the best experience with minimal crowds",
      "The best proposal spot is the beachfront area with sea views",
      "Carry a change of clothes for the water park",
      "The park has lockers for storing the ring safely",
      "Combine with lunch at the park or an ECR restaurant",
    ],
    photoOps: "Beachfront amusement park setting, Wave Pool action, rides against coastal backdrop, fun-filled moments",
    difficulty: "Easy",
    nearbyCelebration: "Already at Queensland — restaurant or drive to ECR dining options",
  },
  {
    title: "Mylapore Traditional Neighbourhood Walk",
    location: "Mylapore, Chennai",
    category: "Unique",
    bestTime: "6:30-8:30 AM or 5:00-7:00 PM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — traditional neighbourhood",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Mylapore is Chennai's most culturally rich neighbourhood — a journey through 2,000 years of Tamil history, with the Kapaleeshwarar Temple at its heart, surrounded by traditional agraharams (Brahmin streets) with colourful colonial-era houses, temple tanks, and music sabhas (cultural halls). The early morning walk through Mylapore's narrow streets, with the temple bells ringing, the fragrance of jasmine from flower vendors, and the traditional kolam (rangoli) patterns on doorsteps, creates an authentic Chennai experience. The temple tank with the gopuram reflected in the water, the Mada Streets (streets around the temple), and the historic buildings create countless beautiful proposal backdrops. Proposing here connects your love story to the living traditions of Tamil culture. The neighbourhood's traditional restaurants, where you can celebrate with a classic Tamil breakfast, add to the authenticity.",
    planningTips: [
      "The best spot is the temple tank area at sunrise — stunning reflection shots",
      "Visit the Mada Streets for colonial-era house backdrops",
      "Dress in traditional wear for authentic photos",
      "The neighbourhood is best explored on foot",
      "Celebrate with breakfast at Mylai Karpagambal Mess or Rayar's Mess",
    ],
    photoOps: "Kapaleeshwarar Temple tank, agraharam street views, traditional kolam patterns, colonial-era architecture",
    difficulty: "Easy",
    nearbyCelebration: "Mylapore restaurants — Mylai Karpagambal Mess, Rayar's Mess, or Saravana Bhavan",
  },
  {
    title: "Adyar River Boat Club Waterfront",
    location: "Adyar River Boat Club, Adyar, Chennai",
    category: "Unique",
    bestTime: "6:30-8:30 AM or 4:30-6:00 PM",
    budget: "₹200-500 for boat ride; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — on the water",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Adyar River Boat Club offers a unique water-based proposal on the Adyar River, rowing through the calm waters with the Theosophical Society gardens on one side and the mangrove forests on the other. The rowing experience is peaceful and intimate — you're alone on the water with only the sound of oars and birds. The river's biodiversity — you might spot kingfishers, herons, and even otters — adds a natural wonder. The Boat Club's heritage building on the riverbank adds colonial charm. The sunrise row is particularly beautiful — the mist rising from the river, the ancient trees of the Theosophical Society silhouetted against the golden sky, and the calm water creating perfect reflections. For couples who appreciate quiet, contemplative experiences, a river proposal is uniquely romantic and intimate.",
    planningTips: [
      "The best time is sunrise — the river is calm and the light is beautiful",
      "Book the rowboat in advance at the Boat Club",
      "Carry the ring in a waterproof pouch",
      "Wear comfortable clothes suitable for rowing",
      "Combine with breakfast at the Boat Club or a nearby Adyar restaurant",
    ],
    photoOps: "Adyar River at sunrise, mangrove reflections, colonial Boat Club building, Theosophical Society tree line",
    difficulty: "Easy",
    nearbyCelebration: "Adyar restaurants — the Boat Club itself has a cafe",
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
  { id: "why-chennai", label: "Why Chennai" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "proposal-ideas", label: "25 Best Chennai Proposal Ideas" },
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
      caption: "Best Chennai proposal ideas — romantic places to propose in Chennai with Marina Beach sunrise",
      description: "Chennai Marina Beach at sunrise with lighthouse — romantic proposal backdrop",
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading", "#time-heading"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "25 Best Chennai Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Chennai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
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
        { "@type": "ListItem", position: 3, name: "Chennai Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "25 Best Chennai Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Chennai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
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
      name: "25 Best Chennai Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Chennai proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
    {
      "@type": "TouristDestination",
      name: "Chennai",
      description: "Chennai is a vibrant coastal metropolis known for its cultural heritage, beautiful beaches, and romantic gardens — an ideal city for proposals.",
      touristType: "Romantic Couples",
      includesAttraction: proposalLocations.slice(0, 5).map((loc) => ({
        "@type": "TouristAttraction",
        name: loc.title,
        description: loc.whyItWorks,
      })),
    },
    {
      "@type": "HowTo",
      name: "Chennai Proposal Planning Checklist",
      description: "A step-by-step guide to planning your perfect Chennai proposal.",
      estimatedCost: { "@type": "MonetaryAmount", currency: "INR", value: "500-300000" },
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

export default function ChennaiProposalIdeasPage() {
  return (
    <>
      {/* JSON-LD Script */}
      <Script
        id="schema-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 0) }}
      />

      <section className="min-h-screen bg-white" aria-label="Chennai Proposal Ideas">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">

          {/* ===== HERO ===== */}
          <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7] rounded-2xl sm:rounded-3xl mb-10" aria-labelledby="hero-heading">
            <SmartImage
              src={HERO_IMAGE}
              alt="Chennai Marina Beach at sunrise with lighthouse — romantic proposal backdrop"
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
                25 Best Chennai Proposal Ideas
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
                  Where is the best place to propose in Chennai?
                </h2>
                <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
                  The best <strong>Chennai proposal ideas</strong> span the city's stunning coastline, heritage gardens, and luxury venues. For a romantic beach setting, <strong>Marina Beach</strong> at sunrise with the lighthouse silhouette is the iconic choice. <strong>Semmozhi Poonga</strong> offers a beautifully themed garden experience with 17 sections. For a cultural backdrop, <strong>Kapaleeshwarar Temple</strong> in Mylapore with its colourful gopuram provides a stunning setting rooted in Tamil tradition. For luxury, propose at <strong>ITC Grand Chola</strong> with a private dinner or at <strong>Flying Elephant</strong> rooftop with panoramic views. For a unique experience, a sunset drive on the <strong>East Coast Road</strong> or a boat ride at <strong>Muttukadu</strong> offers something different. The city's diverse <strong>proposal places in Chennai</strong> range from free public beaches to five-star private experiences — there's a perfect spot for every couple's style and budget. For more inspiration, explore our <Link href="/proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">full proposal ideas hub</Link>.
                </p>
              </section>

              {/* ===== QUICK FACTS ===== */}
              <section id="quick-facts" className="mt-16 scroll-mt-24" aria-labelledby="facts-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Facts
                </p>
                <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Chennai Proposals at a Glance
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { icon: <Sun size={20} aria-hidden="true" />, label: "Best Season", value: "Nov-Feb (22-30°C)" },
                    { icon: <Clock size={20} aria-hidden="true" />, label: "Proposal Timing", value: "Sunrise (5:30-7 AM)" },
                    { icon: <DollarSign size={20} aria-hidden="true" />, label: "Budget Range", value: "Free to ₹3,00,000" },
                    { icon: <MapPin size={20} aria-hidden="true" />, label: "Best Gardens", value: "Semmozhi Poonga, Theosophical Society" },
                    { icon: <Building size={20} aria-hidden="true" />, label: "Best Luxury", value: "ITC Grand Chola, The Leela" },
                    { icon: <UtensilsCrossed size={20} aria-hidden="true" />, label: "Best Rooftop", value: "Flying Elephant, above SEA" },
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
                  Top 8 Chennai Proposal Spots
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
                  Chennai Proposal Spots at a Glance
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
                        { place: "Semmozhi Poonga", budget: "Low", privacy: "Medium", time: "Morning", category: "Gardens" },
                        { place: "Theosophical Society", budget: "Low", privacy: "High", time: "Morning", category: "Gardens" },
                        { place: "Kapaleeshwarar Temple", budget: "Free", privacy: "Low", time: "Sunrise", category: "Heritage" },
                        { place: "San Thome Basilica", budget: "Free", privacy: "Medium", time: "Morning", category: "Heritage" },
                        { place: "Flying Elephant", budget: "Medium", privacy: "Medium", time: "Sunset", category: "Rooftop" },
                        { place: "ITC Grand Chola", budget: "High", privacy: "High", time: "Sunset", category: "Luxury" },
                        { place: "Marina Beach", budget: "Free", privacy: "Low", time: "Sunrise", category: "Unique" },
                        { place: "Elliot's Beach", budget: "Free", privacy: "Medium", time: "Sunset", category: "Unique" },
                        { place: "Covelong Beach", budget: "Free", privacy: "High", time: "Sunset", category: "Unique" },
                        { place: "Mahabalipuram", budget: "Low", privacy: "Medium", time: "Sunrise", category: "Heritage" },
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

              {/* ===== WHY CHENNAI ===== */}
              <section id="why-chennai" className="mt-20 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Chennai
                </p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Chennai is Perfect for Proposals
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Chennai offers a proposal landscape unlike any other South Indian city — the majesty of the Bay of Bengal coastline, the serenity of century-old heritage gardens, the grandeur of Chola-inspired luxury hotels, and the vibrant energy of temple towns and fishing villages, all within one sprawling metropolis. The 13-km Marina Beach with its historic lighthouse, the 108-acre Theosophical Society gardens with their ancient banyan trees, and the UNESCO World Heritage Shore Temple at Mahabalipuram create backdrops that are uniquely Chennai and deeply romantic. The city's winter magic — cool sea breezes, clear skies, and golden sunlight — adds a special quality to any outdoor proposal. For more <Link href="/proposal-ideas/romantic-proposals" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">romantic proposal ideas</Link>, explore our dedicated guides.
                  </p>
                  <p>
                    What sets Chennai apart is the incredible variety of proposal experiences within a 30 km radius. You can propose among ancient banyan trees at the Theosophical Society in the morning, watch sunset over the Bay of Bengal from Elliot's Beach, and celebrate with dinner at Flying Elephant rooftop — all in one day. The city's garden culture means you have world-class green spaces like Semmozhi Poonga, Guindy National Park, and the IIT Madras Eco-Park that offer stunning backdrops at minimal cost. The winter months (November to February) offer perfect proposal weather — cool sea breezes, clear skies, and comfortable temperatures between 22-30°C.
                  </p>
                  <p>
                    Budget flexibility is another advantage. You can propose for free at Marina Beach or Elliot's Beach with just flowers and heartfelt words, or invest in a five-star experience at ITC Grand Chola or The Leela Palace. For <Link href="/proposal-ideas/low-budget-proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">low budget proposal ideas</Link>, the city's public beaches and gardens offer stunning backdrops at zero cost. Cultural sites like Kapaleeshwarar Temple and San Thome Basilica are free to visit. And for luxury, Chennai's five-star hotels offer proposal experiences that rival any global destination. All of this is backed by excellent proposal infrastructure — photographers who specialise in Chennai's landscapes, florists who can deliver to any location, and restaurants that regularly host proposals. For <strong>proposal places Chennai</strong> planning, the city has everything you need. Browse our <Link href="/gifts/proposal-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal gifts</Link> section for ring and gift ideas that complement your plan.
                  </p>
                </div>
              </section>

              {/* ===== BEST TIME ===== */}
              <section id="best-time" className="mt-20 scroll-mt-24" aria-labelledby="time-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Best Time to Propose
                </p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  When to Plan Your Chennai Proposal
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Season:</strong> November through February is the sweet spot for outdoor proposals in Chennai. Daytime temperatures hover between 25-32°C, humidity is lower, and the sea breeze keeps things comfortable. December and January are the most pleasant months with cooler mornings and evenings. October and March are transitional months with slightly warmer temperatures and higher humidity. March to June is hot and humid with temperatures reaching 35-40°C — avoid outdoor daytime proposals during this period. July to September brings moderate rainfall during the southwest monsoon. October to December brings the northeast monsoon — moderate to heavy rainfall but the gardens and parks are at their most lush and beautiful.
                  </p>
                  <p>
                    <strong>Time of Day:</strong> Sunrise and sunset are the golden hours for Chennai proposals. The sunrise over Marina Beach, with the lighthouse catching the first golden light and the fishing boats heading out to sea, is magical. Sunset from Elliot's Beach, the East Coast Road, or Flying Elephant rooftop offers spectacular views. Sunrise timing varies — 5:30-6:00 AM in summer (March-October) and 6:00-6:30 AM in winter (November-February). Sunset timing is 5:30-6:00 PM in winter and 6:30-7:15 PM in summer. For beach proposals, aim for sunrise to avoid the heat and crowds — early morning at the beach is peaceful and romantic.
                  </p>
                  <p>
                    <strong>Day of the Week:</strong> Propose on a Tuesday, Wednesday, or Thursday for the least crowded experience at public locations. Saturdays and Sundays at Marina Beach, Elliot's Beach, and Semmozhi Poonga are packed with families and tourists. For restaurant proposals, Monday-Wednesday evenings are the quietest. For Semmozhi Poonga specifically, avoid weekends — the garden is very popular. For luxury hotel proposals, weekdays are easier to book and often offer better rates. For rooftop proposals at Flying Elephant or above SEA, weekday evenings offer a more intimate experience.
                  </p>
                </div>
              </section>

              {/* ===== 25 BEST PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-20 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete Guide
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Chennai Proposal Ideas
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
                  Luxury Proposals in Chennai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Chennai's luxury proposal scene is among the finest in South India. <strong>ITC Grand Chola</strong> offers the ultimate palatial experience — book the Grand Presidential Suite with a private terrace, and the hotel can arrange a private dinner with candlelight, flower petals, and a hidden photographer. The Chola-inspired architecture with grand marble lobbies and intricate bronze sculptures creates a regal atmosphere. Budget ₹70,000-3,00,000 for the full experience. <strong>The Leela Palace</strong> offers a stunning beachfront alternative with its Royal Beach Suite and ocean-facing dining at Spectra.
                  </p>
                  <p>
                    <strong>Park Hyatt</strong> offers a sophisticated riverside retreat with the Flying Elephant rooftop as the centrepiece. <strong>Taj Coromandel</strong> offers timeless elegance with its Southern Aroma restaurant and impeccable Taj service. For something truly exclusive, a proposal at <strong>Peshawri</strong> in ITC Grand Chola — with its legendary Northwest Frontier cuisine and open kitchen — adds culinary excellence to your special moment. For more luxury inspiration, browse our <Link href="/gifts/luxury-romantic-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">luxury romantic gifts</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== BUDGET PROPOSALS ===== */}
              <section id="budget-proposals" className="mt-20 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Budget Proposals in Chennai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Chennai has more free and low-cost romantic spots than most people realise. <strong>Marina Beach</strong> is completely free — just bring flowers and choose a quiet spot near the lighthouse at sunrise. <strong>Elliot's Beach</strong> is free and less crowded with a beautiful sunset view. <strong>Semmozhi Poonga</strong> costs only ₹30-50 entry and offers 17 themed garden sections. <strong>Theosophical Society Gardens</strong> cost a nominal fee and offer century-old trees and river views.
                  </p>
                  <p>
                    <strong>Natesan Park</strong> in T Nagar is free and well-maintained with flowering trees. <strong>San Thome Basilica</strong> grounds are free to visit. <strong>Kapaleeshwarar Temple</strong> is free and offers stunning architecture. Your biggest expense will be the ring. Budget ₹500-2,000 for a simple setup with flowers, a cake, and maybe a picnic at a public spot. Chennai's efficient Metro and bus network makes getting to most of these spots easy and affordable. For more ideas, check our <Link href="/proposal-ideas/low-budget-proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">low budget proposal ideas</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== GARDEN PROPOSALS ===== */}
              <section id="garden-proposals" className="mt-20 scroll-mt-24" aria-labelledby="garden-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Garden
                </p>
                <h2 id="garden-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Garden Proposals in Chennai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Semmozhi Poonga</strong> is Chennai's premiere garden proposal spot — 20 acres of beautifully landscaped gardens with 17 themed sections including a Japanese garden, rose garden, and bamboo grove. The best spot is the Japanese garden section with its zen-like atmosphere and koi ponds. Visit on a weekday morning for the most peaceful experience. <strong>Theosophical Society Gardens</strong> offer a heritage garden experience with century-old banyan trees and the Adyar River alongside.
                  </p>
                  <p>
                    <strong>Guindy National Park</strong> offers a unique forest proposal setting with walking trails and spotted deer. <strong>IIT Madras Eco-Park</strong> is a hidden gem with a beautiful lake and woodland trails. <strong>Natesan Park</strong> in T Nagar is small but charming with flowering trees and manicured lawns. For more garden proposal inspiration, see our <Link href="/proposal-ideas/romantic-proposals" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">romantic proposal ideas</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== ROOFTOP PROPOSALS ===== */}
              <section id="rooftop-proposals" className="mt-20 scroll-mt-24" aria-labelledby="rooftop-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Rooftop
                </p>
                <h2 id="rooftop-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Rooftop Proposals in Chennai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Flying Elephant</strong> at Park Hyatt Chennai offers the city's most spectacular rooftop proposal venue — panoramic views of the Chennai skyline, the Adyar River delta, and the Bay of Bengal. The sunset here is unforgettable, with the horizon glowing orange and the city lights beginning to twinkle below. Budget ₹4,000-10,000 per person for dinner.
                  </p>
                  <p>
                    <strong>above SEA</strong> at Phoenix Marketcity offers a vibrant rooftop experience with city views and creative cocktails. <strong>Madras Square</strong> in Nungambakkam offers a more intimate, European-style rooftop with string lights and cosy ambiance. For a mid-range option, book at above SEA on a weekday for a quieter, more intimate experience. Budget ₹2,000-5,000 per person depending on the venue. Always book in advance and inform the restaurant about your proposal — most will help with seating and dessert surprises.
                  </p>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY TIPS ===== */}
              <section id="photography-tips" className="mt-24 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Proposal Photography Tips for Chennai
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    The key to great Chennai proposal photos is <strong>natural light and iconic coastal backdrops</strong>. Golden hour in Chennai — just after sunrise and before sunset — gives you warm, soft light that flatters everyone. Marina Beach at sunrise offers spectacular golden light with the lighthouse and the sea creating a dramatic backdrop. Position yourselves with the lighthouse behind you for a silhouette effect with the sunrise in the background.
                  </p>
                  <p>
                    <strong>Semmozhi Poonga</strong> offers colourful garden backdrops with good morning light. The Japanese garden section with its zen aesthetic creates beautiful, minimalist photos. For <strong>Kapaleeshwarar Temple</strong> proposals, early morning light (6:00-8:00 AM) brings out the vibrant colours of the gopuram sculptures. For <strong>rooftop proposals</strong> at Flying Elephant or above SEA, the city lights twinkling below create a magical backdrop — use portrait mode with night settings for the best results.
                  </p>
                  <p>
                    <strong>Hire a photographer who knows Chennai.</strong> Local photographers know the best angles, the least crowded times, and the hidden spots that tourists miss. Budget ₹5,000-15,000 for a professional proposal photographer — this is worth every rupee because you can't redo the moment. Photography students from institutions like the MGR Government Film and Television Institute charge ₹1,500-3,000 and are surprisingly skilled. If you're going the DIY route, use a smartphone tripod with Bluetooth remote or a hidden camera setup. Planning to say the perfect words? Browse our <Link href="/quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal quotes</Link> and <Link href="/messages" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal messages</Link> for inspiration.
                  </p>
                </div>
              </section>

              {/* ===== MISTAKES ===== */}
              <section id="mistakes" className="mt-24 scroll-mt-24" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Mistakes to Avoid
                </p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Common Chennai Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Marina Beach on a weekend or public holiday", fix: "Marina Beach is packed on weekends and holidays. Go on a weekday at sunrise (5:30-6:30 AM) for a manageable crowd and better privacy." },
                    { mistake: "Not accounting for Chennai's humidity and heat", fix: "Chennai is hot and humid year-round. Choose early morning or evening timings, carry water, and pick shaded spots whenever possible." },
                    { mistake: "Ignoring the northeast monsoon", fix: "October-December brings heavy rainfall. If you're planning an outdoor proposal, have a solid indoor backup plan." },
                    { mistake: "Forgetting to check tide timings for beach proposals", fix: "Low tide offers more beach space and better photography. Check tide timings online before planning your beach proposal." },
                    { mistake: "Skipping the ring size check", fix: "Chennai's jewellery shops in T Nagar and Nungambakkam can resize rings, but it's better to get it right. Borrow a ring they wear or ask friends." },
                    { mistake: "Not scouting the location beforehand", fix: "Visit your chosen spot at the same time of day at least a week before. Check for construction, crowds, and lighting conditions." },
                    { mistake: "Proposing during summer afternoons", fix: "Avoid outdoor proposals between 11:00 AM and 3:00 PM from March to June. Early morning or evening proposals are much more comfortable." },
                    { mistake: "Not having post-proposal plans", fix: "Plan where you'll go after — a celebratory dinner, a beach walk, or a call to family. The moment shouldn't end awkwardly." },
                    { mistake: "Underestimating travel time on ECR", fix: "The East Coast Road can have unexpected traffic. Add 30-60 minutes buffer to your travel time, especially on weekends." },
                    { mistake: "Forgetting to charge devices", fix: "Carry a power bank. Proposal videos drain batteries fast, especially in 4K on a bright beach." },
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
                        "Hire a local photographer who knows Chennai spots",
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
                        "Propose at Marina Beach or Semmozhi Poonga on a Sunday",
                        "Plan outdoor proposals between 11 AM and 3 PM in summer",
                        "Visit new locations for the first time on proposal day",
                        "Ignore the monsoon forecast during October-December",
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
                  Chennai Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Use this checklist to plan your Chennai proposal step by step. Tick off each item as you go.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { phase: "4-6 Weeks Before", items: ["Choose your location and backup location", "Check the ring size discreetly", "Book the ring or have it ready", "Book restaurant or hotel if applicable", "Research photographers in Chennai"] },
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
                  Everything About <strong>Chennai Proposal Ideas</strong>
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
                    Planning a proposal involves more than just choosing a location. Find the perfect words, gifts, and ideas to complement your Chennai proposal plan.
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
                      Our editorial team researches each Chennai proposal location using official tourism information, local travel resources, and verified user experiences to provide accurate, helpful recommendations.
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
                  <span>Sources: Tamil Nadu Tourism Board, local travel resources, community insights</span>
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
              <span className="block italic text-[#B76E79]">Chennai Proposal?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From Marina Beach sunrises to ITC Grand Chola luxury — choose your perfect spot, plan the details, and create a Chennai proposal they'll remember forever.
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