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

const SLUG = "delhi-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const BASE_URL = "https://www.myloveverse.com";
const SITE_NAME = "LoveVerse";
const LOGO_URL = "https://www.myloveverse.com/logo.png";
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004413/resized_pexels-sudeep-kumar-173738022-23885155_hcvg8n.webp";
const PUBLISHED_DATE = "2026-07-23";
const MODIFIED_DATE = "2026-07-23";
const READING_TIME = 24;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "25 Best Delhi Proposal Ideas (2026) | Romantic Places to Propose",
  description:
    "Discover 25 romantic Delhi proposal ideas with real locations, budgets, privacy tips, and photo-worthy spots for an unforgettable proposal in Delhi.",
  keywords: [
    "Delhi proposal ideas",
    "best places to propose in Delhi",
    "romantic places in Delhi",
    "proposal places Delhi",
    "Delhi proposal planner",
    "luxury proposal Delhi",
    "budget proposal Delhi",
    "Lodhi Garden proposal",
    "India Gate proposal",
    "Qutub Minar proposal",
    "Delhi rooftop proposal",
    "private proposal Delhi",
    "sunset proposal Delhi",
    "garden proposal Delhi",
    "proposal ideas for girlfriend Delhi",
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
    title: "25 Best Delhi Proposal Ideas (2026) | LoveVerse",
    description:
      "Discover 25 romantic Delhi proposal ideas with real locations, planning tips, budgets, and photo-worthy spots for an unforgettable proposal in Delhi.",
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
        alt: "Best Delhi proposal ideas — romantic places to propose in Delhi with Lodhi Garden sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Delhi Proposal Ideas (2026)",
    description:
      "Discover 25 romantic Delhi proposal ideas with real locations, planning tips, budgets, and photo-worthy spots for an unforgettable proposal in Delhi.",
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
    question: "What is the best place to propose in Delhi?",
    answer:
      "Lodhi Garden is widely considered the best place to propose in Delhi. The 90-acre heritage garden offers a stunning backdrop with 15th-century tombs, lush green lawns, and beautiful flowering trees. For a sunset proposal, the area near the Muhammad Shah Sayyid Tomb with the golden light filtering through the trees is magical. India Gate at sunset offers an iconic national monument backdrop with the sprawling lawns providing space for a private moment. For luxury, The Lodhi hotel or Amalfi at The Oberoi offer sophisticated restaurant proposals. For a rooftop experience, Auro Kitchen & Bar in Mehrauli offers panoramic Delhi Ridge views. Each location offers a different vibe — choose based on your partner's personality.",
  },
  {
    question: "Where can I propose in Delhi on a budget?",
    answer:
      "Delhi has several free and low-cost proposal spots. Lodhi Garden is completely free — just bring flowers and pick a quiet spot near the tombs on a weekday morning. India Gate lawns are free and offer plenty of space. Sunder Nursery costs only ₹25 entry and offers beautifully restored heritage gardens with far fewer crowds than Lodhi Garden. Garden of Five senses in Saket costs ₹30 and offers themed gardens and sunset views. Qutub Minar complex costs ₹35 and provides a UNESCO World Heritage backdrop. Sanjay Van in Vasant Kunj is free and offers quiet forest trails. Your biggest expense will be the ring. Budget ₹500-2,000 for a simple setup with flowers and a cake at a public spot.",
  },
  {
    question: "Is Lodhi Garden good for proposals?",
    answer:
      "Lodhi Garden is one of the best proposal locations in all of India, not just Delhi. The 90-acre park combines 15th-century Lodhi dynasty tombs with lush lawns, flowering trees, and serene walking paths. The area near the Muhammad Shah Sayyid Tomb and the Bara Gumbad offers the most dramatic backdrops. Visit on a weekday morning (Tuesday-Thursday) between 7:00-9:00 AM for the most peaceful experience with soft morning light. The garden opens at 6:00 AM in summer and 7:00 AM in winter. The best proposal spot is the small bridge near the Bada Gumbad with the tomb reflected in the water. Parking is available at the Lodhi Road entrance.",
  },
  {
    question: "What is the best sunset proposal spot in Delhi?",
    answer:
      "The Garden of Five Senses in Saket offers the most beautiful sunset proposal setting in Delhi. The amphitheatre-like viewpoint at the garden's highest point offers panoramic views of the Delhi Ridge as the sun sets behind the Aravali range. The colour-themed gardens (red, white, and yellow sections) create vibrant photo backdrops. Sunder Nursery offers stunning sunset views with the Humayun's Tomb dome visible in the distance. For a rooftop sunset, Auro Kitchen & Bar in Mehrauli offers uninterrupted views of the Qutub Minar and the Delhi Ridge, with the sun setting directly behind the monument. The sunset timing is 5:30-6:00 PM in winter and 6:30-7:15 PM in summer.",
  },
  {
    question: "What is the best luxury proposal in Delhi?",
    answer:
      "The Lodhi hotel offers the ultimate luxury Delhi proposal. Book the Pool Suite with a private pool and garden, and propose with a private dinner set up by the pool. The hotel can arrange flower petals, a hidden photographer, and a dedicated butler. Alternatively, The Oberoi's Amalfi restaurant offers a stunning Italian dining experience with a candlelit terrace and impeccable service. ITC Maurya's Dum Pukht or Bukhara offer regal dining experiences that feel like a Mughal-era proposal. The Leela Palace offers a grand lobby, beautiful gardens, and exceptional service. Budget ₹50,000-2,50,000 for a luxury proposal depending on the hotel and arrangements.",
  },
  {
    question: "What is the best free proposal spot in Delhi?",
    answer:
      "Lodhi Garden is the best free proposal spot in Delhi. The 90-acre heritage garden is completely free to enter and offers stunning 15th-century tomb backdrops, lush lawns, and beautiful flowering trees. The area near the Muhammad Shah Sayyid Tomb is particularly photogenic with the dome and arches creating a dramatic frame. India Gate lawns are another excellent free option — the sprawling lawns around the 42-metre arch offer plenty of space for a private moment. Sunder Nursery's outer gardens are accessible for free during certain hours. Both spots are at their best on weekday mornings when crowds are minimal.",
  },
  {
    question: "What is the best rooftop proposal in Delhi?",
    answer:
      "Auro Kitchen & Bar in Mehrauli is Delhi's most spectacular rooftop proposal venue. The open-air rooftop offers uninterrupted panoramic views of the Qutub Minar, the Delhi Ridge, and the Mehrauli Archaeological Park. The sunset views here are breathtaking — the Qutub Minar silhouetted against the orange sky is pure magic. Olive Bar & Kitchen in Mehrauli offers a Mediterranean-inspired rooftop with fairy lights and a relaxed vibe. Warehouse Café in Connaught Place offers a chic rooftop with city views. Café Dori in Mehrauli offers a charming garden rooftop. Budget ₹3,000-8,000 per person for a rooftop dinner proposal.",
  },
  {
    question: "How much does a Delhi proposal cost?",
    answer:
      "A basic Delhi proposal at a public spot like Lodhi Garden or India Gate costs under ₹2,000 — just the ring, flowers, and maybe a cake. A mid-range proposal at a restaurant with prior arrangement costs ₹5,000-20,000 including dinner. A rooftop dinner proposal at a place like Auro or Olive costs ₹10,000-30,000. A private garden proposal at Sunder Nursery with setup costs ₹15,000-25,000. A full luxury proposal at The Lodhi or The Oberoi with a suite, private dinner, and photographer could cost ₹50,000-2,50,000. The ring is additional in all cases. For budget-friendly options, see our low budget proposal ideas guide.",
  },
  {
    question: "Which restaurant in Delhi is best for a proposal?",
    answer:
      "Amalfi at The Oberoi offers the most elegant proposal dining with Italian cuisine and a beautiful terrace overlooking the pool. Auro Kitchen & Bar in Mehrauli offers stunning Qutub Minar views from its rooftop. Olive Bar & Kitchen in Mehrauli offers a romantic Mediterranean garden setting. Dum Pukht at ITC Maurya offers a regal Awadhi dining experience in an opulent setting. Bukhara at ITC Maurya is legendary for its Northwest Frontier cuisine and rustic elegance. The Lodhi's El Faro offers Mediterranean cuisine in a sophisticated setting. Indian Accent at The Lodhi offers modern Indian cuisine and is consistently rated among Asia's best restaurants. Always inform the restaurant in advance — most will help with dessert surprises and table arrangements.",
  },
  {
    question: "What is the best winter proposal spot in Delhi?",
    answer:
      "Delhi's winter months (November-February) are perfect for outdoor proposals. Lodhi Garden looks stunning in the golden winter morning light with mist rising from the lawns. Sunder Nursery is at its best in winter when the flowering trees are in bloom and the weather is pleasant. India Gate lawns are beautiful for a winter evening proposal with the monument lit up against the clear night sky. The Garden of Five Senses hosts winter flower shows that add extra colour. The Delhi Ridge in the winter morning offers cool, crisp air and beautiful sunlight filtering through the trees. Winter proposals in Delhi are magical because of the pleasant weather and the golden light that bathes the city's monuments.",
  },
  {
    question: "What is the best monsoon proposal in Delhi?",
    answer:
      "Delhi's monsoon (July-September) transforms the city parks into lush green paradises. Lodhi Garden is at its most beautiful during the rains — the grass is emerald, the trees are full, and the tombs look dramatic against grey skies. Sunder Nursery's water channels and fountains are active, creating a Mughal garden atmosphere. The Delhi Ridge is lush and green, and the Garden of Five Senses has covered pavilions that offer shelter while still being outdoors. For indoor monsoon options, the restaurants at The Lodhi or The Oberoi offer beautiful views from covered terraces. Always have a backup indoor plan during monsoon.",
  },
  {
    question: "What is the best private proposal in Delhi?",
    answer:
      "For maximum privacy in Delhi, book a private dinner at The Lodhi's Pool Suite with a setup by your private pool. The hotel can arrange everything discreetly with candlelight, flowers, and a private chef. Another option is Sunder Nursery on a weekday morning — the park is rarely crowded on weekdays, and the quiet corners near the restored tombs offer complete privacy. The Garden of Five Senses on a weekday morning is also surprisingly private. For a unique private experience, book a horse-drawn carriage ride through Sunder Nursery followed by a proposal in one of the garden's secluded corners. The Mehrauli Archaeological Park on a weekday offers near-complete privacy among ancient ruins.",
  },
  {
    question: "Can I propose at India Gate?",
    answer:
      "Yes, India Gate is one of Delhi's most iconic proposal locations. The 42-metre war memorial arch with its sprawling lawns creates a grand, patriotic, and romantic setting. The best time is early morning (6:00-8:00 AM) on a weekday when the area is relatively quiet with joggers and early risers. The best spot is the area behind the monument (the side facing away from Rashtrapati Bhavan) where the lawns are quieter. Evening proposals work too — the monument is beautifully lit up after dark. Avoid weekends when the lawns are packed with families and tourists. After the proposal, celebrate at a nearby restaurant in Connaught Place or Khan Market.",
  },
  {
    question: "What are the best garden proposal spots in Delhi?",
    answer:
      "Lodhi Garden is the best garden proposal spot in Delhi — 90 acres of heritage tombs, lush lawns, and flowering trees. Sunder Nursery is a hidden gem — a restored Mughal-era garden with beautiful water channels, fountains, and the Humayun's Tomb dome in the background. The Garden of Five Senses in Saket offers themed gardens, sculptures, and a beautiful amphitheatre viewpoint. Nehru Park near Chanakyapuri offers a peaceful green space with musical fountain shows. Lodi Colony's central park is smaller but charming with its heritage trees. Sanjay Van in Vasant Kunj offers wild, forest-like trails for nature-loving couples. For more ideas, check our romantic proposal ideas guide.",
  },
  {
    question: "What photography tips work best for Delhi proposals?",
    answer:
      "Golden hour (just after sunrise or before sunset) provides the best natural light for Delhi proposal photos. Lodhi Garden at sunrise offers soft, warm light filtering through the trees and illuminating the sandstone tombs. India Gate at sunset with the monument catching the golden light creates a stunning backdrop. Qutub Minar at sunrise offers the best light on the minaret without harsh shadows. Sunder Nursery's water channels create beautiful reflections in the early morning light. A hidden photographer with a zoom lens works best for maintaining the element of surprise. Smartphone cameras with portrait mode work well in well-lit spots like Lodhi Garden and India Gate.",
  },
  {
    question: "What is the best time of year for an outdoor proposal in Delhi?",
    answer:
      "The winter months from November to February are perfect for outdoor proposals in Delhi, with temperatures between 8-25°C and clear, sunny skies. December and January are the peak winter months — mornings are foggy but afternoons are beautiful with golden light. October and March are transitional months with pleasant weather but warmer temperatures. The monsoon season (July-September) brings moderate rainfall with occasional heavy showers — gardens look their best but have a backup indoor plan. Summer (April-June) is hot with temperatures reaching 40-45°C — choose shaded spots like Lodhi Garden early in the morning or plan for evening timings at rooftop venues.",
  },
];

// ── 25 Delhi Proposal Locations ──────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── GARDENS & PARKS ──
  {
    title: "Lodhi Garden Heritage Proposal",
    location: "Lodhi Garden, Lodhi Road, New Delhi",
    category: "Gardens",
    bestTime: "7:00-9:00 AM or 4:00-5:30 PM",
    budget: "Free entry; flowers under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular Delhi park",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Lodhi Garden is Delhi's most romantic public space — a 90-acre heritage park dotted with 15th-century Lodhi dynasty tombs, lush lawns, and flowering trees. The Muhammad Shah Sayyid Tomb with its octagonal design and the Bara Gumbad with its massive dome create stunning architectural backdrops that are uniquely Delhi. The garden's winding paths, small bridges over water channels, and hidden alcoves offer natural privacy for the proposal moment. The morning light filtering through the ancient trees creates a soft, golden glow that's perfect for photographs. Proposing here connects your love story to centuries of Delhi's history. The garden is maintained by the Archaeological Survey of India, ensuring beautiful surroundings year-round.",
    planningTips: [
      "The best spot is the bridge near Bada Gumbad — tomb reflection in water creates a magical backdrop",
      "Visit on a Tuesday-Thursday morning for manageable crowds",
      "The garden opens at 6:00 AM in summer and 7:00 AM in winter",
      "Carry a picnic blanket to sit on the lawns",
      "Park at the Lodhi Road entrance — closest to the most photogenic tombs",
    ],
    photoOps: "Lodhi tombs at sunrise, Bara Gumbad dome, lawn reflections, heritage architecture silhouettes",
    difficulty: "Easy",
    nearbyCelebration: "The Lodhi hotel or El Faro restaurant nearby",
    editorsPick: true,
  },
  {
    title: "Sunder Nursery Mughal Garden Surprise",
    location: "Sunder Nursery, Nizamuddin, New Delhi",
    category: "Gardens",
    bestTime: "7:00-10:00 AM or 4:00-6:00 PM",
    budget: "₹25 entry; flowers under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — less crowded than Lodhi Garden",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Sunder Nursery is Delhi's best-kept secret — a beautifully restored Mughal-era garden complex adjacent to Humayun's Tomb. The park features 15 heritage structures, including stunning domed tombs, water channels, fountains, and themed gardens. The central axis with the water channel leading to a domed pavilion creates a dramatic proposal setting. The garden is far less crowded than Lodhi Garden, giving you more privacy. The Humayun's Tomb dome visible in the distance adds a UNESCO World Heritage backdrop. The garden's restoration has won international awards — the combination of Mughal garden design, heritage structures, and modern landscaping creates a unique, sophisticated setting.",
    planningTips: [
      "Visit on a weekday morning for near-complete privacy",
      "The best spot is the central water channel with the domed pavilion in the background",
      "The garden has excellent photo opportunities at every turn",
      "Carry water and snacks — the on-site cafe has limited hours",
      "Combine with a visit to Humayun's Tomb (adjacent) for more photos",
    ],
    photoOps: "Mughal water channels, domed pavilion reflections, heritage tombs, Humayun's Tomb backdrop",
    difficulty: "Easy",
    nearbyCelebration: "Cafe Lota at National Crafts Museum or Khan Market restaurants",
    editorsPick: true,
  },
  {
    title: "Garden of Five Senses Themed Proposal",
    location: "Garden of Five Senses, Saket, New Delhi",
    category: "Gardens",
    bestTime: "4:30-6:30 PM",
    budget: "₹30 entry; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Garden of Five Senses in Saket is a beautifully designed park that engages all the senses — from fragrant flower gardens to tactile sculptures and musical fountains. The amphitheatre-style viewpoint at the highest point offers panoramic sunset views over the Delhi Ridge. The garden's colour-themed sections (red, white, and yellow gardens) create vibrant, photogenic backdrops. The Khas Bagh section with its Mughal-inspired layout offers a romantic, intimate setting. The garden hosts seasonal flower shows that add extra colour and vibrancy. The combination of art, nature, and thoughtful design makes this a unique proposal venue.",
    planningTips: [
      "The best spot is the amphitheatre viewpoint at sunset — stunning panoramic views",
      "Visit on a weekday for a quieter experience",
      "The garden's Khas Bagh section offers the most intimate setting",
      "Check if any events are scheduled — the garden hosts weddings and events",
      "Combine with dinner at a nearby Saket restaurant or DLF Promenade Mall",
    ],
    photoOps: "Amphitheatre sunset views, themed gardens, Mughal-inspired Khas Bagh, sculptures and art installations",
    difficulty: "Easy",
    nearbyCelebration: "Saket restaurants or DLF Promenade Mall",
  },
  {
    title: "Nehru Park Peaceful Garden Gesture",
    location: "Nehru Park, Chanakyapuri, New Delhi",
    category: "Gardens",
    bestTime: "7:00-9:00 AM or 4:30-6:00 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Nehru Park in the diplomatic enclave of Chanakyapuri is a peaceful, well-maintained park with musical fountain shows, beautiful flower beds, and quiet walking paths. The park is popular with diplomats and embassy staff, giving it a sophisticated, international vibe. The musical fountain in the evening creates a romantic atmosphere with lights and music. The park's central location in the diplomatic area means it's less crowded than Lodhi Garden. The well-manicured lawns and flower beds provide a beautiful, orderly setting for a proposal. The park's peace and quiet make it ideal for an intimate, private moment.",
    planningTips: [
      "Visit on a weekday morning for the most peaceful experience",
      "The best spot is near the musical fountain — romantic in the evening with lights",
      "The park is well-maintained with clean facilities",
      "Carry a small picnic to enjoy after the proposal",
      "Combine with a visit to the nearby Japan Habitat Centre or Khan Market",
    ],
    photoOps: "Musical fountain, manicured gardens, diplomatic area charm, flower beds",
    difficulty: "Easy",
    nearbyCelebration: "Khan Market restaurants or The Oberoi",
  },
  {
    title: "Sanjay Van Forest Trail Proposal",
    location: "Sanjay Van, Vasant Kunj, New Delhi",
    category: "Gardens",
    bestTime: "6:30-8:30 AM or 4:00-5:30 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — forested trails",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Sanjay Van is a hidden wilderness in the heart of South Delhi — a 443-acre forested area with trails, ancient trees, and surprising birdlife. Proposing here feels like escaping the city entirely. The forest trails wind through dense foliage with occasional clearings that offer views of the Qutub Minar in the distance. The sense of adventure and discovery makes this a unique proposal experience. The forest is home to over 200 bird species, and the morning chorus adds natural music. For couples who love nature and adventure, Sanjay Van offers a proposal that's completely different from Delhi's typical garden spots.",
    planningTips: [
      "The best spot is the clearing near the Qutub Minar-facing trail — stunning views",
      "Visit early morning (6:30 AM) for the best wildlife and bird watching",
      "Wear comfortable walking shoes — the trails are uneven in places",
      "Carry water, insect repellent, and a small picnic blanket",
      "The forest can be confusing — stick to the main trails",
    ],
    photoOps: "Forest trails, Qutub Minar views through trees, birdlife, natural wilderness setting",
    difficulty: "Moderate",
    nearbyCelebration: "Vasant Kunj restaurants or drive to Mehrauli",
  },

  // ── HERITAGE ──
  {
    title: "India Gate Iconic Proposal",
    location: "India Gate, Rajpath, New Delhi",
    category: "Heritage",
    bestTime: "6:00-8:00 AM or 6:30-8:00 PM",
    budget: "Free to visit; flowers under ₹1,000",
    budgetLabel: "Low",
    privacy: "Low — iconic Delhi landmark",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "India Gate is Delhi's most iconic monument — a 42-metre sandstone arch that stands at the heart of the city's ceremonial axis. The sprawling lawns around the monument, designed by Edwin Lutyens, create a grand, open setting that's both impressive and romantic. The monument is beautifully lit up after sunset, creating a dramatic nighttime backdrop. Early morning proposals capture the monument in soft golden light with far fewer crowds. The lawns are vast enough that you can find a relatively private spot even on busier days. Proposing at India Gate connects your love story to the nation's most revered landmark.",
    planningTips: [
      "The best spot is the lawn area behind the monument (facing away from Rashtrapati Bhavan)",
      "Visit at 6:00 AM opening time for the most peaceful experience",
      "Avoid weekends when the lawns are packed with families",
      "Evening proposals work well — the monument is beautifully lit after dark",
      "Parking is available at the India Gate parking lot",
    ],
    photoOps: "India Gate at sunrise, lawns spreading to the monument, evening lighting, Rajpath avenue view",
    difficulty: "Easy",
    nearbyCelebration: "Connaught Place restaurants or Khan Market",
    editorsPick: true,
  },
  {
    title: "Qutub Minar UNESCO Backdrop",
    location: "Qutub Minar Complex, Mehrauli, New Delhi",
    category: "Heritage",
    bestTime: "7:00-9:00 AM or 4:30-6:00 PM",
    budget: "₹35 entry (Indians); flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular heritage site",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Qutub Minar is a UNESCO World Heritage site and the tallest brick minaret in the world at 73 metres. The complex includes several other heritage structures — the Quwwat-ul-Islam Mosque, the Iron Pillar, and the Alai Darwaza — all creating a stunning historical setting. The Qutub Minar's intricate carvings and sandstone colouring create a warm, photogenic backdrop, especially in the early morning light. The complex's spacious lawns give you room for a private moment. Proposing here connects your love story to 800 years of Delhi's history. The site is less crowded than India Gate, especially on weekdays.",
    planningTips: [
      "The best spot is the lawn area facing the Qutub Minar — best photo angle",
      "Visit early morning (7:00 AM opening) for the most peaceful experience",
      "Hire a guide (₹300) for the full historical experience",
      "The complex is closed on Mondays — plan accordingly",
      "Combine with a visit to Mehrauli Archaeological Park (adjacent) for more exploration",
    ],
    photoOps: "Qutub Minar at sunrise, Iron Pillar, Alai Darwaza, intricate stone carvings, heritage architecture",
    difficulty: "Easy",
    nearbyCelebration: "Auro Kitchen & Bar or Olive Bar & Kitchen in Mehrauli",
    editorsPick: true,
  },
  {
    title: "Humayun's Tomb Garden Surprise",
    location: "Humayun's Tomb, Nizamuddin, New Delhi",
    category: "Heritage",
    bestTime: "7:00-9:00 AM or 4:00-5:30 PM",
    budget: "₹40 entry (Indians); flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Humayun's Tomb is a UNESCO World Heritage site and a masterpiece of Mughal architecture that inspired the Taj Mahal. The tomb's grand dome, red sandstone and white marble facade, and the Charbagh (four-quartered) garden layout create a majestic, romantic setting. The water channels, fountains, and geometric gardens reflect the Mughal vision of paradise on earth. The early morning light on the red sandstone is stunning, and the garden's symmetrical design creates beautiful photo compositions. Proposing here feels like stepping into a Mughal miniature painting — the history, the architecture, and the garden create an unforgettable moment.",
    planningTips: [
      "The best spot is the central water channel facing the tomb — perfect reflection shots",
      "Visit at 7:00 AM opening time for the most peaceful experience",
      "The complex is spacious — find a quiet corner in the side gardens for privacy",
      "Carry water and wear comfortable shoes — the complex is large",
      "Combine with a visit to Sunder Nursery (adjacent) for a full heritage day",
    ],
    photoOps: "Tomb facade reflection in water channels, Mughal garden symmetry, red sandstone details, dome silhouette",
    difficulty: "Easy",
    nearbyCelebration: "Cafe Lota at National Crafts Museum or Khan Market",
  },
  {
    title: "Agrasen Ki Baoli Stepwell Drama",
    location: "Agrasen Ki Baoli, Hailey Road, New Delhi",
    category: "Heritage",
    bestTime: "7:00-9:00 AM or 4:30-6:00 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — popular photo spot",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Agrasen Ki Baoli is a 60-metre-long, 15-metre-deep stepwell in the heart of Connaught Place, with 103 arched niches lining its walls. The stepwell's dramatic architecture — with its symmetrical arches, steep steps descending into the earth, and the play of light and shadow — creates an incredibly photogenic and unique proposal setting. The baoli has been featured in numerous Bollywood films and is one of Delhi's most Instagrammable spots. The sense of mystery and history is palpable. Proposing here feels intimate and dramatic — the stepwell's walls enclose you in a historic space that's both grand and private. The contrast between the modern city above and the ancient stepwell below is striking.",
    planningTips: [
      "The best spot is at the bottom of the stepwell looking up — dramatic perspective",
      "Visit on a weekday morning for the most private experience",
      "The stepwell is partially shaded in the morning — better light for photos",
      "Be careful on the steps — they are steep and uneven in places",
      "Combine with a proposal walk through Connaught Place and a celebration dinner",
    ],
    photoOps: "Symmetrical arched niches, stepwell perspective shots, light and shadow play, dramatic architectural lines",
    difficulty: "Easy",
    nearbyCelebration: "Connaught Place restaurants or The Imperial Hotel",
    editorsPick: true,
  },
  {
    title: "Mehrauli Archaeological Park Ruins Romance",
    location: "Mehrauli Archaeological Park, Mehrauli, New Delhi",
    category: "Heritage",
    bestTime: "7:00-10:00 AM or 4:00-6:00 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — vast park with hidden corners",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Mehrauli Archaeological Park is one of Delhi's most underrated treasures — a 200-acre park containing over 100 historically significant monuments spanning the last 1,000 years. The park features the Jamali Kamali Mosque and Tomb, the Balban's Tomb, and the Qutub Minar visible in the distance. The park's wild, untamed character — with ruins half-hidden in vegetation — creates a sense of discovery and adventure. The park is vast enough that you can easily find a completely private spot. The combination of ancient ruins, wild greenery, and the Qutub Minar towering in the background creates a unique, romantic setting that feels like exploring a lost city together.",
    planningTips: [
      "The best spot is the Jamali Kamali mosque area — stunning architecture and quiet",
      "Visit on a weekday for near-complete privacy among the ruins",
      "Wear comfortable walking shoes — the park has uneven paths",
      "Carry water and a picnic — there are no facilities inside the park",
      "The park is large — give yourself at least 2 hours to explore",
    ],
    photoOps: "Ancient ruins, Jamali Kamali mosque, Balban's Tomb, wild vegetation with Qutub Minar backdrop",
    difficulty: "Moderate",
    nearbyCelebration: "Auro Kitchen & Bar or Olive Bar & Kitchen in Mehrauli",
  },

  // ── ROOFTOPS ──
  {
    title: "Auro Kitchen & Bar Qutub Minar View",
    location: "Auro Kitchen & Bar, Mehrauli, New Delhi",
    category: "Rooftop",
    bestTime: "6:00-8:30 PM",
    budget: "₹3,000-7,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate — popular rooftop",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Auro Kitchen & Bar offers the most spectacular rooftop view in Delhi — an uninterrupted panoramic vista of the Qutub Minar, the Delhi Ridge, and the Mehrauli skyline. The open-air rooftop is designed with a minimal, sophisticated aesthetic that lets the view take centre stage. The sunset here is magical — the Qutub Minar silhouetted against the orange sky while the city lights begin to twinkle below. The food is excellent — modern European and Asian cuisine with an emphasis on fresh ingredients. The service is attentive and the staff are experienced with proposal arrangements. The Qutub Minar backdrop makes every proposal photo instantly iconic.",
    planningTips: [
      "Book a table on the Qutub Minar-facing side 2 weeks in advance",
      "Request a corner table for more privacy",
      "The best time is 6:00 PM — just before sunset",
      "Call ahead to arrange a special dessert with the ring",
      "The rooftop is open only in good weather — have a backup plan",
    ],
    photoOps: "Qutub Minar at sunset, Delhi Ridge panorama, city lights at night, romantic candlelit dinner",
    difficulty: "Easy",
    nearbyCelebration: "Already at Auro — explore Mehrauli village after dinner",
    editorsPick: true,
  },
  {
    title: "Olive Bar & Kitchen Mehrauli Garden Rooftop",
    location: "Olive Bar & Kitchen, Mehrauli, New Delhi",
    category: "Rooftop",
    bestTime: "7:00-10:00 PM",
    budget: "₹3,000-6,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Olive Bar & Kitchen in Mehrauli is one of Delhi's most romantic restaurants, set in a beautiful restored farmhouse with a stunning garden and rooftop. The Mediterranean-inspired setting with fairy lights, olive trees, and a candlelit courtyard creates a magical, intimate atmosphere. The restaurant's rooftop section offers views of the Mehrauli skyline and the Qutub Minar in the distance. The food is excellent — Mediterranean and European cuisine with an emphasis on fresh, seasonal ingredients. The service is warm and attentive. The Mehrauli location means you can explore the area's historic charm after dinner. Olive has been a favourite for proposals for years because of its inherently romantic ambiance.",
    planningTips: [
      "Request a table in the garden courtyard or the rooftop — the most romantic sections",
      "Book at least a week in advance, especially on weekends",
      "Call ahead to arrange a special dessert with the ring",
      "The restaurant is popular — arrive 15 minutes early for your reservation",
      "Combine with a walk through Mehrauli village after dinner",
    ],
    photoOps: "Candlelit garden courtyard, fairy lights, Qutub Minar distant views, romantic dinner setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Olive — explore Mehrauli Archaeological Park or Qutub Minar",
  },
  {
    title: "Warehouse Café Connaught Place Rooftop",
    location: "Warehouse Café, Connaught Place, New Delhi",
    category: "Rooftop",
    bestTime: "6:30-9:00 PM",
    budget: "₹2,500-5,000 per person for dinner",
    budgetLabel: "Medium",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Warehouse Café in Connaught Place offers a chic, industrial-chic rooftop with views of the Connaught Place colonnades and the central park. The rooftop's design with exposed brick, greenery, and ambient lighting creates a sophisticated urban atmosphere. The Connaught Place location is iconic — the circular market with its white colonnades is the heart of Delhi. The café serves excellent Italian and European cuisine. The energy of Connaught Place — the bustling market, the colonial architecture, and the central park — creates a vibrant, celebratory mood. After the proposal, you have the entire Connaught Place for your celebration.",
    planningTips: [
      "Book a rooftop table at least a week in advance",
      "The best time is 6:30 PM — watch the CP lights come on",
      "Request a table on the CP colonnade-facing side for the best view",
      "Call ahead to arrange a dessert surprise",
      "Combine with a walk through Connaught Place's inner circle after dinner",
    ],
    photoOps: "Connaught Place colonnades, CP central park view, industrial-chic rooftop, city lights at night",
    difficulty: "Easy",
    nearbyCelebration: "Connaught Place restaurants or bars — the area is vibrant at night",
  },

  // ── LUXURY ──
  {
    title: "The Lodhi Pool Suite Proposal",
    location: "The Lodhi, Lodhi Road, New Delhi",
    category: "Luxury",
    bestTime: "5:00-7:00 PM (sunset poolside)",
    budget: "₹60,000-2,50,000 (suite + private dinner)",
    budgetLabel: "High",
    privacy: "Very High — private suite with pool",
    crowd: "Private — no crowds",
    whyItWorks: "The Lodhi is Delhi's most luxurious boutique hotel, set in 8 acres of landscaped gardens adjacent to Lodhi Garden. The Pool Suite is the ultimate proposal experience — a private suite with its own plunge pool, garden, and outdoor living area. The hotel can arrange a private dinner by the pool with candlelight, flower petals, and a dedicated butler. The combination of the suite's modern luxury design, the private pool, and the garden views creates an atmosphere of pure indulgence. The Lodhi's El Faro restaurant is one of Delhi's finest, and Indian Accent (also at The Lodhi) is consistently rated among Asia's best restaurants. This is the gold standard for Delhi luxury proposals.",
    planningTips: [
      "Book the Pool Suite at least 1 month in advance",
      "Request sunset timing for the poolside proposal",
      "The hotel can arrange a hidden photographer and floral setup",
      "Use the concierge to coordinate every detail",
      "Indian Accent is perfect for a pre-or-post proposal celebration dinner",
    ],
    photoOps: "Private pool with garden views, luxury suite interiors, candlelit dinner setup, landscaped gardens",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Lodhi — Indian Accent, El Faro, or spa",
    editorsPick: true,
  },
  {
    title: "The Oberoi Amalfi Terrace Romance",
    location: "The Oberoi, Dr. Zakir Hussain Marg, New Delhi",
    category: "Luxury",
    bestTime: "7:00-10:00 PM",
    budget: "₹50,000-2,00,000 (suite + Amalfi dinner)",
    budgetLabel: "High",
    privacy: "Very High",
    crowd: "Private — no crowds",
    whyItWorks: "The Oberoi New Delhi is one of India's finest hotels, offering a blend of modern luxury and traditional Indian hospitality. Amalfi, the hotel's Italian restaurant, features a beautiful terrace overlooking the hotel's pool and gardens. The terrace with its elegant setting, candlelight, and impeccable service creates a sophisticated proposal atmosphere. The hotel's rooms and suites offer views of the golf course or the city skyline. The service at The Oberoi is legendary — the staff anticipate your every need. Proposing here is an experience of refined luxury and timeless elegance. The hotel's location near the Delhi Golf Course ensures peaceful, green surroundings.",
    planningTips: [
      "Book an Amalfi terrace table 2-3 weeks in advance",
      "Request the chef to create a custom tasting menu for the evening",
      "The hotel can arrange rose petals, champagne, and a photographer",
      "Consider booking the Oberoi Suite for the ultimate experience",
      "The Golf Course-facing rooms offer beautiful sunset views",
    ],
    photoOps: "Amalfi terrace at night, pool and garden views, luxury suite interiors, elegant dining setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Oberoi — spa, bar, or in-suite celebration",
  },
  {
    title: "ITC Maurya Regal Dining Experience",
    location: "ITC Maurya, Sardar Patel Marg, New Delhi",
    category: "Luxury",
    bestTime: "7:30-10:00 PM",
    budget: "₹40,000-1,50,000 (suite + Bukhara or Dum Pukht dinner)",
    budgetLabel: "High",
    privacy: "Very High",
    crowd: "Private — no crowds",
    whyItWorks: "ITC Maurya is Delhi's most iconic luxury hotel, famous for its legendary restaurants Bukhara and Dum Pukht. Bukhara's rustic Northwest Frontier cuisine and open kitchen create a warm, celebratory atmosphere — perfect for a post-proposal dinner. Dum Pukht's regal Awadhi dining experience in an opulent setting feels like a Mughal-era celebration. The hotel's rooms and suites are spacious and luxurious with views of the pool or the Diwali-championship golf course. The hotel's location in the diplomatic enclave ensures peaceful surroundings. The ITC Maurya experience — from the welcome to the dining — is pure royal indulgence.",
    planningTips: [
      "Book Bukhara or Dum Pukht at least 2-3 weeks in advance",
      "Request the chef's special tasting menu for the evening",
      "The hotel can arrange a private dining experience in the suite",
      "Bukhara is famous — book early to avoid disappointment",
      "Combine with a spa treatment for a full luxury experience",
    ],
    photoOps: "Bukhara's rustic interior, Dum Pukht's regal setting, luxury suite views, pool and golf course panorama",
    difficulty: "Easy",
    nearbyCelebration: "Already at ITC Maurya — Kaya Kalp spa, Bukhara or Dum Pukht dinner",
  },
  {
    title: "The Leela Palace Grand Proposal",
    location: "The Leela Palace, Chanakyapuri, New Delhi",
    category: "Luxury",
    bestTime: "6:00-8:00 PM",
    budget: "₹50,000-2,00,000 (suite + private dinner)",
    budgetLabel: "High",
    privacy: "Very High",
    crowd: "Private — no crowds",
    whyItWorks: "The Leela Palace New Delhi is a palace hotel in every sense — grand marble lobbies, crystal chandeliers, and sprawling gardens that evoke the royal palaces of India. The hotel's Royal Suite offers a private dining experience with butler service in palatial surroundings. The Jamavar restaurant serves exceptional Indian cuisine in an elegant setting. The hotel's gardens are beautifully landscaped with fountains and flowering trees. The Leela's grandeur makes every moment feel special and significant. Proposing here is an experience of royal luxury that your partner will remember forever.",
    planningTips: [
      "Book the Royal Suite or a Grand Suite for the most impressive experience",
      "Request a private dinner setup in the suite or the garden",
      "The hotel's concierge can arrange every detail",
      "The Leela's spa offers couple treatments for a pre-proposal relaxation",
      "Jamavar is perfect for a celebratory dinner after the proposal",
    ],
    photoOps: "Grand marble lobby, luxury suite interiors, palace-style gardens, crystal chandeliers and elegant decor",
    difficulty: "Easy",
    nearbyCelebration: "Already at Leela Palace — Jamavar, spa, or poolside celebration",
  },

  // ── WATERFRONT & UNIQUE ──
  {
    title: "Yamuna Ghat Sunrise Serenity",
    location: "Yamuna Ghat, near ISBT, New Delhi",
    category: "Unique",
    bestTime: "5:30-7:00 AM",
    budget: "Free to visit; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "High — early morning is peaceful",
    crowd: "Weekdays: Low | Weekends: Low",
    whyItWorks: "The Yamuna Ghat at sunrise offers a completely different Delhi experience — the riverfront comes alive with morning prayers, boat rides, and the first light of day over the Yamuna. The ghat's steps leading to the water, the boats, and the distant bridges create a unique, spiritual setting. The sunrise over the Yamuna is beautiful — the sky turns shades of orange and pink reflected in the water. For couples who want a proposal that's meaningful and connected to the city's spiritual heritage, the Yamuna Ghat offers something completely different from Delhi's garden and heritage proposals. The early morning atmosphere is peaceful and intimate.",
    planningTips: [
      "Visit at sunrise (5:30-6:00 AM) for the most beautiful light and atmosphere",
      "The best spot is the main ghat area with the boats in the background",
      "Wear comfortable shoes — the ghat area involves walking on uneven surfaces",
      "Carry hand sanitiser and water",
      "Combine with breakfast at a nearby Old Delhi restaurant like Karim's or Paranthe Wali Gali",
    ],
    photoOps: "Sunrise over Yamuna, ghat steps with boats, morning light reflections, spiritual atmosphere scenes",
    difficulty: "Easy",
    nearbyCelebration: "Old Delhi — Karim's, Paranthe Wali Gali, or Chandni Chowk exploration",
  },
  {
    title: "Connaught Place Inner Circle Stroll",
    location: "Connaught Place, New Delhi",
    category: "Unique",
    bestTime: "6:30-8:30 PM",
    budget: "Free to visit; flowers under ₹1,000",
    budgetLabel: "Low",
    privacy: "Low — iconic Delhi market",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Connaught Place is Delhi's social heart — the circular Georgian-style market with its white colonnades, central park, and vibrant energy. The inner circle with its colonial architecture, fountains, and the central park creates a unique urban proposal setting. The Janpath and Parliament Street views add to the grandeur. The central park with its lush lawns provides space for a private moment despite being in one of Delhi's busiest areas. Proposing here connects your love story to the city's modern identity. The energy of CP — the cafes, the shoppers, the street musicians — creates a celebratory atmosphere that's perfect for a joyful proposal.",
    planningTips: [
      "The best spot is the central park area near the fountain — romantic at sunset",
      "Visit on a weekday evening for a less crowded experience",
      "The white colonnades create beautiful photo backdrops",
      "Several CP restaurants can arrange a post-proposal celebration",
      "Combine with dinner at a nearby CP restaurant like Warehouse Café or Embassy",
    ],
    photoOps: "White Georgian colonnades, central park fountain, CP architecture at golden hour, city vibes",
    difficulty: "Easy",
    nearbyCelebration: "Warehouse Café, Embassy, or any Connaught Place restaurant",
  },
  {
    title: "Hauz Khas Village Fort Ruins Evening",
    location: "Hauz Khas Village, New Delhi",
    category: "Unique",
    bestTime: "4:30-7:00 PM",
    budget: "Free entry; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Moderate — popular hangout spot",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Hauz Khas Village is Delhi's most vibrant cultural hub — a combination of 13th-century Islamic ruins, a medieval water tank, and a trendy village with boutiques, cafes, and art galleries. The deer park area with the Hauz Khas Fort ruins and the lake creates a stunning sunset proposal setting. The fort's arches overlooking the lake are one of Delhi's most photogenic spots. The energy of HKV — artists, musicians, students — adds a creative, youthful vibe. After the proposal, you have the entire village of cafes and restaurants for your celebration. The contrast between the ancient ruins and the modern village culture is uniquely Delhi.",
    planningTips: [
      "The best spot is the fort arches overlooking the lake — sunset is magical",
      "Visit on a weekday for a less crowded experience",
      "The deer park area near the lake is quieter than the village itself",
      "Explore the village's art galleries and boutiques before the proposal",
      "Combine with dinner at a Hauz Khas restaurant like Naivedyam or Gunpowder",
    ],
    photoOps: "Hauz Khas fort ruins, lake at sunset, fort arches silhouette, deer park greenery",
    difficulty: "Easy",
    nearbyCelebration: "Hauz Khas Village restaurants — Naivedyam, Gunpowder, or Social",
    editorsPick: true,
  },
  {
    title: "Delhi Ridge Nature Trail",
    location: "Delhi Ridge, near President's Estate / North Delhi",
    category: "Unique",
    bestTime: "6:30-8:30 AM or 4:00-5:30 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "Very High — expansive forest area",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Delhi Ridge is the northern extension of the ancient Aravali range — a 7,777-hectare forest that runs through the heart of Delhi. The ridge offers quiet forest trails, ancient trees, and surprising biodiversity. The Central Ridge near the President's Estate features beautiful walking trails with views of the city below. The sense of being in a wilderness within the city is profound. For couples who love nature and want a proposal that's completely private and connected to the natural world, the Delhi Ridge offers a unique experience. The morning light filtering through the trees creates a cathedral-like atmosphere.",
    planningTips: [
      "The best spot is the Central Ridge near the Buddha Jayanti Park — beautiful trails",
      "Visit early morning for the best wildlife activity and the most peaceful experience",
      "Wear comfortable walking shoes and carry water",
      "Stick to the main trails — the forest is vast and can be confusing",
      "Combine with a visit to the nearby President's Estate or Mughal Gardens (seasonal)",
    ],
    photoOps: "Forest trails, morning light through trees, ridge views of Delhi, natural wilderness setting",
    difficulty: "Moderate",
    nearbyCelebration: "Chanakyapuri or Khan Market restaurants",
  },
  {
    title: "Kingdom of Dreams Cultural Spectacle",
    location: "Kingdom of Dreams, Sector 29, Gurugram (NCR Delhi)",
    category: "Unique",
    bestTime: "6:00-9:00 PM",
    budget: "₹1,500-3,000 per person for show + dinner",
    budgetLabel: "Medium",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Kingdom of Dreams is India's first live entertainment destination, featuring Broadway-style shows, cultural performances, and the Culture Gully — a food and craft boulevard representing India's diverse states. Proposing here offers a spectacular, theatrical setting. The Nautanki Mahal theatre with its grand stage and dramatic lighting can be the backdrop for a proposal during or after a show. The Culture Gully with its elaborate sets representing different Indian states creates colourful, vibrant photo backdrops. For couples who love theatre, culture, and spectacle, Kingdom of Dreams offers a proposal that's as entertaining as it is romantic.",
    planningTips: [
      "Book show tickets in advance — Zangoora or Jhumroo are excellent shows",
      "The best proposal spot is the Culture Gully courtyard — colourful and dramatic",
      "Inform the theatre staff — they can sometimes arrange on-stage surprises",
      "Visit on a weekday for a less crowded experience",
      "Combine with dinner at Culture Gully — food from across India",
    ],
    photoOps: "Nautanki Mahal theatre, Culture Gully sets, colourful cultural backdrops, show lighting and costumes",
    difficulty: "Easy",
    nearbyCelebration: "Already at Kingdom of Dreams — Culture Gully dinner or Cyber Hub nearby",
  },
  {
    title: "Dilli Haat Craft Village Charm",
    location: "Dilli Haat, INA, New Delhi",
    category: "Unique",
    bestTime: "5:00-8:00 PM",
    budget: "₹30 entry; flowers under ₹1,000",
    budgetLabel: "Low",
    privacy: "Low — popular market",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Dilli Haat is a unique open-air craft market that brings together artisans from across India. The village-like setting with thatched roofs, craft stalls, and regional food stalls creates a colourful, vibrant atmosphere. The central performance area often hosts live music and dance performances. The craft village's authentic, earthy aesthetic — with handloom fabrics, pottery, and traditional crafts — creates a warm, cultural backdrop. Proposing here feels connected to India's diverse traditions. The energy of Dilli Haat — the artisans at work, the aroma of regional cuisine, the folk music — creates a celebratory, joyful atmosphere that's perfect for a proposal.",
    planningTips: [
      "Visit on a weekday for a less crowded experience",
      "The best spot is the central courtyard near the performance area",
      "The craft stalls make unique, colourful photo backdrops",
      "Shop for a meaningful gift from the artisans after the proposal",
      "Combine with dinner at one of the regional food stalls — authentic and delicious",
    ],
    photoOps: "Thatched roof village setting, colourful craft stalls, folk performances, regional handicrafts display",
    difficulty: "Easy",
    nearbyCelebration: "Already at Dilli Haat — regional food feast at the food stalls",
  },
  {
    title: "Akshardham Temple Spiritual Evening",
    location: "Akshardham Temple, NH 24, New Delhi",
    category: "Unique",
    bestTime: "6:00-8:00 PM (evening light and sound show)",
    budget: "Free entry; donations accepted",
    budgetLabel: "Low",
    privacy: "Moderate — popular temple complex",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Akshardham Temple is a stunning modern Hindu temple complex that showcases 10,000 years of Indian culture. The temple's intricate stone carvings, the central monument with its 43-metre-high gajendra peeth (elephant plinth), and the evening water show create a majestic, spiritual setting. The Sanskruti Vihar boat ride through 10,000 years of Indian history is unique. The evening musical fountain show with its lights, water, and sound is spectacular. For couples who value spirituality and Indian culture, proposing here adds profound meaning. The temple's beauty and the sense of peace make every moment feel significant.",
    planningTips: [
      "Visit on a weekday for fewer crowds",
      "The best time is late afternoon (4:00 PM) — explore, then stay for the evening show",
      "The evening water show is spectacular — propose during or after the show",
      "Maintain respectful behaviour — this is a religious site",
      "Photography is restricted inside the main temple — check the rules",
    ],
    photoOps: "Intricate temple carvings, gajendra peeth, evening water show, spiritual architecture",
    difficulty: "Easy",
    nearbyCelebration: "Temple cafeteria or drive to Noida/Greater Noida for dinner",
  },
  {
    title: "Purana Qila Boating Romance",
    location: "Purana Qila (Old Fort), Mathura Road, New Delhi",
    category: "Heritage",
    bestTime: "4:00-6:30 PM",
    budget: "₹30 entry; boat ride ₹100-200",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Purana Qila is one of Delhi's oldest forts, dating back to the 16th century. The fort's massive walls, the Qila-i-Kuhna Mosque, and the lake offer a beautiful heritage setting. The highlight is the boating on the lake adjacent to the fort — with the fort walls reflected in the water and the sun setting behind them. The afternoon light on the sandstone walls is beautiful. The fort's sound and light show in the evening narrates Delhi's history in a dramatic setting. A proposal during or after the boat ride — with the ancient fort as your witness — is romantic and historically significant.",
    planningTips: [
      "The best proposal spot is the lake area — take a boat ride first, then propose",
      "Visit on a weekday for a quieter experience",
      "The sunset from the fort walls overlooking the lake is stunning",
      "Carry a camera — the fort and lake make excellent photo backdrops",
      "Stay for the evening sound and light show (starts around 7:00 PM)",
    ],
    photoOps: "Fort walls reflected in the lake, boat ride silhouette, sunset over Purana Qila, heritage architecture",
    difficulty: "Easy",
    nearbyCelebration: "Khan Market or Nizamuddin restaurants",
  },
  {
    title: "National Rail Museum Vintage Romance",
    location: "National Rail Museum, Chanakyapuri, New Delhi",
    category: "Unique",
    bestTime: "10:00 AM - 4:00 PM",
    budget: "₹50 entry; ₹100 for toy train ride",
    budgetLabel: "Low",
    privacy: "Moderate",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The National Rail Museum in Chanakyapuri is a unique, nostalgic proposal venue for couples who love history and travel. The museum's collection of vintage locomotives, royal saloons, and railway memorabilia creates a charming, nostalgic setting. The toy train ride around the museum grounds is fun and childlike. The museum's landscaped gardens with vintage trains as backdrops offer unique photo opportunities. Proposing next to a vintage steam locomotive or in a restored royal saloon is completely unique — no other proposal in Delhi will look like yours. The museum's peaceful, educational atmosphere makes for a relaxed, fun proposal experience.",
    planningTips: [
      "Visit on a weekday for the most relaxed experience",
      "The best spot is near the vintage steam locomotives — dramatic and nostalgic",
      "The toy train ride is fun — propose after the ride",
      "The museum has a nice cafe for a post-proposal celebration",
      "Combine with a visit to Nehru Park (adjacent) for more photo opportunities",
    ],
    photoOps: "Vintage steam locomotives, royal saloons, toy train ride, railway memorabilia with greenery",
    difficulty: "Easy",
    nearbyCelebration: "Museum cafe or Khan Market restaurants nearby",
  },
  {
    title: "Buddha Jayanti Park Forest Calm",
    location: "Buddha Jayanti Park, Delhi Ridge, New Delhi",
    category: "Gardens",
    bestTime: "7:00-9:00 AM or 4:00-5:30 PM",
    budget: "Free entry; flowers under ₹500",
    budgetLabel: "Low",
    privacy: "High — spacious park with quiet corners",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Buddha Jayanti Park, located within the Central Delhi Ridge forest, is a peaceful, sprawling park with beautiful walking trails, a serene lake, and the Delhi Ridge forest on one side. The park features a golden Buddha statue in a meditation pose, surrounded by landscaped gardens and flowering trees. The park's location within the ridge means it's cooler than the rest of the city and offers beautiful views of the ridge forest. The lake area with the Buddha statue reflected in the water creates a serene, meditative backdrop. For couples who value peace and spirituality, this park offers a proposal setting that's calm, beautiful, and deeply meaningful.",
    planningTips: [
      "The best spot is the lake area near the Buddha statue — serene and photogenic",
      "Visit on a weekday morning for the most peaceful experience",
      "The park is large — explore to find your perfect quiet spot",
      "Carry a picnic blanket and some snacks",
      "Combine with a walk through the Central Delhi Ridge trails",
    ],
    photoOps: "Buddha statue with lake reflection, ridge forest backdrop, flowering gardens, peaceful walking trails",
    difficulty: "Easy",
    nearbyCelebration: "Chanakyapuri or Khan Market restaurants",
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
  { id: "why-delhi", label: "Why Delhi" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "proposal-ideas", label: "25 Best Delhi Proposal Ideas" },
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
  { id: "heritage", label: "Heritage & Monuments" },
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
      caption: "Best Delhi proposal ideas — romantic places to propose in Delhi with Lodhi Garden sunset",
      description: "Delhi Lodhi Garden at sunset with heritage tombs — romantic proposal backdrop",
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading", "#time-heading"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "25 Best Delhi Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Delhi proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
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
        { "@type": "ListItem", position: 3, name: "Delhi Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "25 Best Delhi Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Delhi proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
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
      name: "25 Best Delhi Proposal Ideas (2026)",
      description:
        "Discover 25 romantic Delhi proposal ideas with real locations, planning tips, budgets, and photo-worthy spots.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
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

export default function DelhiProposalIdeasPage() {
  return (
    <>
      {/* JSON-LD Script */}
      <Script
        id="schema-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 0) }}
      />

      <section className="min-h-screen bg-white" aria-label="Delhi Proposal Ideas">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">

          {/* ===== HERO ===== */}
          <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7] rounded-2xl sm:rounded-3xl mb-10" aria-labelledby="hero-heading">
            <SmartImage
              src={HERO_IMAGE}
              alt="Delhi Lodhi Garden at sunset with heritage tombs — romantic proposal backdrop"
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
                25 Best Delhi Proposal Ideas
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
                  Where is the best place to propose in Delhi?
                </h2>
                <p className="mt-4 text-[16px] leading-[1.9] text-[#4a4a4a]">
                  The best <strong>Delhi proposal ideas</strong> span the city's stunning heritage gardens, iconic monuments, and glamorous rooftops. For a romantic garden setting, <strong>Lodhi Garden</strong> with its 15th-century tombs and lush lawns is the classic choice. <strong>Sunder Nursery</strong> offers a beautifully restored Mughal garden experience with fewer crowds. For a monument backdrop, <strong>India Gate</strong> at sunrise or <strong>Qutub Minar</strong> at golden hour provide iconic settings. For luxury, propose at <strong>The Lodhi</strong> with a private poolside dinner or at <strong>Auro Kitchen & Bar</strong> with panoramic Qutub Minar views. The city's diverse <strong>proposal places in Delhi</strong> range from free public gardens to five-star private experiences — there's a perfect spot for every couple's style and budget. For more inspiration, explore our <Link href="/proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">full proposal ideas hub</Link>.
                </p>
              </section>

              {/* ===== QUICK FACTS ===== */}
              <section id="quick-facts" className="mt-16 scroll-mt-24" aria-labelledby="facts-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Facts
                </p>
                <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Delhi Proposals at a Glance
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { icon: <Sun size={20} aria-hidden="true" />, label: "Best Season", value: "Oct-Mar (8-25°C)" },
                    { icon: <Clock size={20} aria-hidden="true" />, label: "Proposal Timing", value: "Sunset (5-6:30 PM)" },
                    { icon: <DollarSign size={20} aria-hidden="true" />, label: "Budget Range", value: "Free to ₹2,50,000" },
                    { icon: <MapPin size={20} aria-hidden="true" />, label: "Best Gardens", value: "Lodhi Garden, Sunder Nursery" },
                    { icon: <Building size={20} aria-hidden="true" />, label: "Best Luxury", value: "The Lodhi, The Oberoi" },
                    { icon: <UtensilsCrossed size={20} aria-hidden="true" />, label: "Best Rooftop", value: "Auro, Olive, Warehouse" },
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
                  Top 8 Delhi Proposal Spots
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
                  Delhi Proposal Spots at a Glance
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
                        { place: "Lodhi Garden", budget: "Free", privacy: "Medium", time: "Sunrise", category: "Gardens" },
                        { place: "India Gate", budget: "Free", privacy: "Low", time: "Sunrise", category: "Heritage" },
                        { place: "Qutub Minar", budget: "Low", privacy: "Medium", time: "Morning", category: "Heritage" },
                        { place: "Sunder Nursery", budget: "Low", privacy: "High", time: "Morning", category: "Gardens" },
                        { place: "Auro Rooftop", budget: "Medium", privacy: "Medium", time: "Sunset", category: "Rooftop" },
                        { place: "The Lodhi", budget: "High", privacy: "High", time: "Sunset", category: "Luxury" },
                        { place: "Agrasen Ki Baoli", budget: "Free", privacy: "Medium", time: "Sunrise", category: "Heritage" },
                        { place: "Hauz Khas Village", budget: "Free", privacy: "Medium", time: "Sunset", category: "Unique" },
                        { place: "Garden of Five Senses", budget: "Low", privacy: "Medium", time: "Sunset", category: "Gardens" },
                        { place: "Humayun's Tomb", budget: "Low", privacy: "Medium", time: "Morning", category: "Heritage" },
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

              {/* ===== WHY DELHI ===== */}
              <section id="why-delhi" className="mt-20 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Delhi
                </p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Delhi is Perfect for Proposals
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Delhi offers a proposal landscape unlike any other Indian city — the grandeur of Mughal-era gardens, the drama of UNESCO World Heritage monuments, the sophistication of five-star luxury hotels, and the creative energy of modern cultural hubs, all within one sprawling metropolis. The 90-acre Lodhi Garden with its 15th-century tombs, the majestic Qutub Minar reaching 73 metres into the sky, and the iconic India Gate standing at the heart of Lutyens' Delhi create backdrops that are instantly recognisable and deeply romantic. The city's winter magic — cool, crisp mornings with golden light filtering through ancient trees — adds a special quality to any outdoor proposal. For more <Link href="/proposal-ideas/romantic-proposals" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">romantic proposal ideas</Link>, explore our dedicated guides.
                  </p>
                  <p>
                    What sets Delhi apart is the incredible variety of proposal experiences within a 15 km radius. You can propose among ancient tombs in Lodhi Garden in the morning, watch sunset over the Qutub Minar from Auro's rooftop, and celebrate with dinner at Indian Accent — all in one day. The city's heritage garden culture means you have world-class green spaces like Sunder Nursery, Garden of Five Senses, and Nehru Park that offer stunning backdrops at minimal cost. The winter months (November to February) offer perfect proposal weather — cool breezes, clear skies, and golden winter light that photographers dream about.
                  </p>
                  <p>
                    Budget flexibility is another advantage. You can propose for free at Lodhi Garden or India Gate with just flowers and heartfelt words, or invest in a five-star experience at The Lodhi or The Oberoi. For <Link href="/proposal-ideas/low-budget-proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">low budget proposal ideas</Link>, the city's public gardens offer stunning backdrops at zero cost. The heritage sites like Qutub Minar and Humayun's Tomb cost under ₹50 entry. And for luxury, Delhi's five-star hotels offer proposal experiences that rival any global destination. All of this is backed by excellent proposal infrastructure — photographers who specialise in Lodhi Garden shoots, florists who can deliver to any location, and restaurants that regularly host proposals. For <strong>proposal places Delhi</strong> planning, the city has everything you need. Browse our <Link href="/gifts/proposal-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal gifts</Link> section for ring and gift ideas that complement your plan.
                  </p>
                </div>
              </section>

              {/* ===== BEST TIME ===== */}
              <section id="best-time" className="mt-20 scroll-mt-24" aria-labelledby="time-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Best Time to Propose
                </p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  When to Plan Your Delhi Proposal
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Season:</strong> October through March is the sweet spot for outdoor proposals in Delhi. Daytime temperatures hover between 20-28°C, mornings are cool and crisp, and evenings are pleasant. December and January are the peak winter months — mornings can be foggy with temperatures as low as 5°C, but afternoons are beautiful with golden light. October and March are transitional months with pleasant weather. April to June is extremely hot with temperatures reaching 40-45°C — avoid outdoor daytime proposals during this period. July to September brings the monsoon — moderate rainfall with occasional heavy showers, but the parks turn lush green and beautiful.
                  </p>
                  <p>
                    <strong>Time of Day:</strong> Sunrise and sunset are the golden hours for Delhi proposals. The sunrise over Lodhi Garden, with the ancient tombs catching the first golden light, is magical. Sunset from places like Auro Kitchen & Bar or the Garden of Five Senses amphitheatre offers spectacular views. Sunrise timing varies — 6:30-7:00 AM in winter (November-February) and 5:30-6:00 AM in summer (March-October). Sunset timing is 5:00-5:30 PM in winter and 6:30-7:15 PM in summer. For rooftop proposals, 6:00-7:00 PM gives you the transition from sunset to city lights.
                  </p>
                  <p>
                    <strong>Day of the Week:</strong> Propose on a Tuesday, Wednesday, or Thursday for the least crowded experience at public locations. Saturdays and Sundays at Lodhi Garden, India Gate, and Connaught Place are packed with families and tourists. For restaurant proposals, Monday-Wednesday evenings are the quietest. For Lodhi Garden specifically, avoid weekends — the park is very popular. For luxury hotel proposals, weekdays are easier to book and often offer better rates. For rooftop proposals at Auro or Olive, weekend evenings are lively but weekdays offer a more intimate experience.
                  </p>
                </div>
              </section>

              {/* ===== 25 BEST PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-20 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete Guide
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Delhi Proposal Ideas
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
                  Luxury Proposals in Delhi
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Delhi's luxury proposal scene is among the finest in India. <strong>The Lodhi</strong> offers the ultimate boutique luxury experience — book the Pool Suite with a private pool and garden, and the hotel can arrange a private dinner with candlelight, flower petals, and a hidden photographer. Budget ₹60,000-2,50,000 for the full experience. <strong>The Oberoi</strong> offers a refined alternative with its Amalfi terrace restaurant overlooking the pool and gardens.
                  </p>
                  <p>
                    <strong>ITC Maurya</strong> offers a regal proposal experience — book a suite and celebrate at the legendary Bukhara or Dum Pukht restaurants. <strong>The Leela Palace</strong> offers palatial grandeur with its marble lobbies, crystal chandeliers, and sprawling gardens. For something truly exclusive, a proposal at <strong>The Lodhi's Indian Accent</strong> — consistently rated among Asia's best restaurants — adds culinary excellence to your special moment. For more luxury inspiration, browse our <Link href="/gifts/luxury-romantic-gifts" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">luxury romantic gifts</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== BUDGET PROPOSALS ===== */}
              <section id="budget-proposals" className="mt-20 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Budget Proposals in Delhi
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Delhi has more free and low-cost romantic spots than most people realise. <strong>Lodhi Garden</strong> is completely free — just bring flowers and pick a quiet spot near the Bada Gumbad on a weekday morning. <strong>India Gate</strong> lawns are free and offer plenty of space. <strong>Sunder Nursery</strong> costs only ₹25 entry and offers beautiful restored Mughal gardens. <strong>Agrasen Ki Baoli</strong> is free and offers dramatic stepwell architecture.
                  </p>
                  <p>
                    <strong>Sanjay Van</strong> is free and offers forest trails for nature-loving couples. <strong>Garden of Five Senses</strong> costs only ₹30 and offers themed gardens with sunset views. Your biggest expense will be the ring. Budget ₹500-2,000 for a simple setup with flowers, a cake, and maybe a picnic at a public spot. The Metro makes getting to most of these spots easy and affordable. For more ideas, check our <Link href="/proposal-ideas/low-budget-proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">low budget proposal ideas</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== GARDEN PROPOSALS ===== */}
              <section id="garden-proposals" className="mt-20 scroll-mt-24" aria-labelledby="garden-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Garden
                </p>
                <h2 id="garden-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Garden Proposals in Delhi
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Lodhi Garden</strong> is Delhi's premiere garden proposal spot — 90 acres of heritage tombs, lush lawns, and flowering trees that create a setting of timeless beauty. The best spot is the bridge near the Bada Gumbad where the tomb is reflected in the water. Visit on a weekday morning for the most peaceful experience. <strong>Sunder Nursery</strong> offers a quieter alternative with beautifully restored Mughal gardens and the Humayun's Tomb dome in the distance.
                  </p>
                  <p>
                    <strong>Garden of Five Senses</strong> in Saket offers themed gardens, sculptures, and a beautiful amphitheatre viewpoint perfect for sunset proposals. <strong>Nehru Park</strong> in Chanakyapuri offers a peaceful, diplomatic setting with musical fountain shows. <strong>Buddha Jayanti Park</strong> within the Delhi Ridge offers a serene forest-garden setting with a beautiful lake. For more garden proposal inspiration, see our <Link href="/proposal-ideas/romantic-proposals" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">romantic proposal ideas</Link> guide.
                  </p>
                </div>
              </section>

              {/* ===== ROOFTOP PROPOSALS ===== */}
              <section id="rooftop-proposals" className="mt-20 scroll-mt-24" aria-labelledby="rooftop-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Rooftop
                </p>
                <h2 id="rooftop-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Rooftop Proposals in Delhi
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    <strong>Auro Kitchen & Bar</strong> in Mehrauli offers Delhi's most spectacular rooftop proposal venue — panoramic views of the Qutub Minar, the Delhi Ridge, and the Mehrauli skyline. The sunset here is unforgettable, with the historic minaret silhouetted against the orange sky. Budget ₹3,000-7,000 per person for dinner.
                  </p>
                  <p>
                    <strong>Olive Bar & Kitchen</strong> in Mehrauli offers a charming garden rooftop with fairy lights and a Mediterranean vibe. <strong>Warehouse Café</strong> in Connaught Place offers an industrial-chic rooftop with CP colonnade views. For a mid-range option, book at Olive on a weekday for a quieter, more intimate experience. Budget ₹2,500-6,000 per person depending on the venue. Always book in advance and inform the restaurant about your proposal — most will help with seating and dessert surprises.
                  </p>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY TIPS ===== */}
              <section id="photography-tips" className="mt-24 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Proposal Photography Tips for Delhi
                </h2>
                <div className="mt-6 space-y-5 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    The key to great Delhi proposal photos is <strong>natural light and iconic backdrops</strong>. Golden hour in Delhi — just after sunrise and before sunset — gives you warm, soft light that flatters everyone. Lodhi Garden at sunrise offers warm golden light filtering through the ancient trees and illuminating the sandstone tombs. Position yourselves with the tomb behind you for a silhouette effect with the architecture in the background.
                  </p>
                  <p>
                    <strong>Qutub Minar</strong> at sunrise offers the best light on the minaret without harsh shadows. The intricate carvings at the base create beautiful texture in photos. For <strong>India Gate</strong> proposals, early morning light (6:00-8:00 AM) gives you soft, flattering light. For <strong>rooftop proposals</strong> at Auro or Warehouse Café, the city lights twinkling below create a magical backdrop — use portrait mode with night settings for the best results.
                  </p>
                  <p>
                    <strong>Hire a photographer who knows Delhi.</strong> Local photographers know the best angles, the least crowded times, and the hidden spots that tourists miss. Budget ₹5,000-15,000 for a professional proposal photographer — this is worth every rupee because you can't redo the moment. Photography students from the National Institute of Design or Jamia Millia Islamia charge ₹1,500-3,000 and are surprisingly skilled. If you're going the DIY route, use a smartphone tripod with Bluetooth remote or a hidden camera setup. Planning to say the perfect words? Browse our <Link href="/quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal quotes</Link> and <Link href="/messages" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal messages</Link> for inspiration.
                  </p>
                </div>
              </section>

              {/* ===== MISTAKES ===== */}
              <section id="mistakes" className="mt-24 scroll-mt-24" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Mistakes to Avoid
                </p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Common Delhi Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Lodhi Garden on a weekend morning", fix: "Lodhi Garden is packed on weekends. Go on a Tuesday-Thursday morning for a manageable crowd and better privacy." },
                    { mistake: "Not accounting for Delhi traffic", fix: "Delhi traffic is heavy and unpredictable. Add 45-60 minutes buffer to your travel time, especially during peak hours (9-11 AM, 6-9 PM)." },
                    { mistake: "Ignoring the summer heat", fix: "April-June temperatures can reach 45°C. Choose shaded spots like Lodhi Garden early morning or plan for evening rooftop proposals." },
                    { mistake: "Forgetting about winter fog", fix: "December-January mornings can be foggy. If you're planning a sunrise proposal, check the visibility and have a backup plan." },
                    { mistake: "Skipping the ring size check", fix: "Delhi jewelers can resize rings, but it's better to get it right. Borrow a ring they wear or ask friends." },
                    { mistake: "Not scouting the location beforehand", fix: "Visit your chosen spot at the same time of day at least a week before. Check for construction, crowds, and lighting conditions." },
                    { mistake: "Proposing during public holidays", fix: "Avoid proposing on Sundays, public holidays, or during Diwali, Holi, and Republic Day when Delhi spots are packed." },
                    { mistake: "Not having post-proposal plans", fix: "Plan where you'll go after — a celebratory dinner, a walk, or a call to family. The moment shouldn't end awkwardly." },
                    { mistake: "Underestimating distances in Delhi", fix: "Delhi is a large city. Lodhi Garden to Auro can take 30-45 minutes. Plan your route carefully." },
                    { mistake: "Forgetting to charge devices", fix: "Carry a power bank. Proposal videos drain batteries fast, especially if you're recording in 4K." },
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
                        "Hire a local photographer who knows Delhi spots",
                        "Call restaurants in advance to arrange proposal support",
                        "Check the AQI — Delhi's air quality can affect outdoor plans",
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
                        "Propose at Lodhi Garden or India Gate on a Sunday",
                        "Visit new locations for the first time on proposal day",
                        "Ignore the weather and AQI forecast during winter and summer",
                        "Plan outdoor proposals in April-June without early morning timing",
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
                  Delhi Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Use this checklist to plan your Delhi proposal step by step. Tick off each item as you go.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { phase: "4-6 Weeks Before", items: ["Choose your location and backup location", "Check the ring size discreetly", "Book the ring or have it ready", "Book restaurant or hotel if applicable", "Research photographers in Delhi"] },
                    { phase: "2-3 Weeks Before", items: ["Scout the location at the same time of day", "Book the photographer", "Call the restaurant to arrange proposal support", "Check the weather forecast for the week", "Plan your post-proposal celebration"] },
                    { phase: "1 Week Before", items: ["Confirm all bookings", "Write down what you'll say (practice it)", "Charge all devices and pack power bank", "Buy flowers or arrange floral setup", "Inform close friends or family if needed"] },
                    { phase: "1 Day Before", items: ["Check the weather and AQI forecast one final time", "Pack the ring in a secure place", "Confirm timing with photographer", "Get a good night's sleep", "Review your route and traffic conditions"] },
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
                  Everything About <strong>Delhi Proposal Ideas</strong>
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
                    Planning a proposal involves more than just choosing a location. Find the perfect words, gifts, and ideas to complement your Delhi proposal plan.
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
                      Our editorial team researches each Delhi proposal location using official tourism information, local travel resources, and verified user experiences to provide accurate, helpful recommendations.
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
                  <span>Sources: Delhi Tourism Board, local travel resources, community insights</span>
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
              <span className="block italic text-[#B76E79]">Delhi Proposal?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From Lodhi Garden sunrises to rooftop Qutub Minar views — choose your perfect spot, plan the details, and create a Delhi proposal they'll remember forever.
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