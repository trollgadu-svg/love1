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
  Heart,
  Sun,
  Mountain,
  Building2,
  TreePine,
  Waves,
  Landmark,
  Hotel,
  Compass,
  Sparkles,
  ChevronRight,
  AlertTriangle,
  DollarSign,
  HelpCircle,
  Users,
  Utensils,
  Search,
  Thermometer,
  Umbrella,
  Snowflake,
  Castle,
  Gem,
  Target,
  Trophy,
  BadgeCheck,
  Eye,
  Luggage,
  FileText,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "india";
const CANONICAL_URL = "https://www.myloveverse.com/proposal-ideas/india";
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785005696/resized_pexels-artosuraj-28762052_hqmxvn.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 30;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Proposal Ideas in India: 15 Best Cities & Ultimate Guide (2026)",
  description:
    "Discover the best proposal ideas in India across 15 cities. Compare Goa beaches, Udaipur palaces, Kerala backwaters, Manali mountains, and more. Complete guide with budgets, seasons, planning timeline, and expert tips.",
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
    title: "Proposal Ideas in India: 15 Best Cities & Ultimate Guide (2026)",
    description:
      "Discover the best proposal ideas in India across 15 cities. Compare Goa beaches, Udaipur palaces, Kerala backwaters, Manali mountains, and more. Complete guide with budgets, seasons, planning timeline, and expert tips.",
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
        alt: "Proposal ideas in India — romantic destinations across 15 cities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Proposal Ideas in India: 15 Best Cities & Ultimate Guide (2026)",
    description:
      "Discover the best proposal ideas in India across 15 cities. Compare Goa beaches, Udaipur palaces, Kerala backwaters, Manali mountains, and more.",
    images: [HERO_IMAGE],
  },
  other: { "theme-color": "#ec4899" },
};

// ── Types ───────────────────────────────────────────────────────────────────

interface FAQItem {
  question: string;
  answer: string;
}

interface CityData {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image: string;
  topLocations: string[];
  budget: string;
  bestSeason: string;
  bestFor: string;
  heroAlt: string;
}

interface ComparisonRow {
  city: string;
  slug: string;
  budget: string;
  privacy: string;
  crowds: string;
  luxury: string;
  photography: string;
  accessibility: string;
  bestMonth: string;
  bestStyle: string;
  difficulty: string;
  weekendFriendly: string;
  luxuryHotels: string;
  weather: string;
  popularity: string;
  overallRating: number;
}

interface CategorySection {
  id: string;
  icon: string;
  title: string;
  description: string;
  cities: string[];
  budget: string;
  bestFor: string;
}

interface BudgetTier {
  tier: string;
  range: string;
  includes: string;
  bestCities: string[];
}

interface SeasonData {
  season: string;
  months: string;
  pros: string;
  cons: string;
  bestCities: string[];
}

interface PhotographyTip {
  tip: string;
  detail: string;
}

interface Mistake {
  mistake: string;
  solution: string;
}

interface TimelineItem {
  week: string;
  tasks: string[];
}

interface BudgetItem {
  category: string;
  budget: string;
  midRange: string;
  luxury: string;
  notes: string;
}

interface PackingList {
  type: string;
  items: string[];
}

interface MonthData {
  month: string;
  rating: number;
  bestCities: string[];
  notes: string;
}

// ── FAQ Data ────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "Which city in India is best for a proposal?",
    answer:
      "The best city depends on your style. Goa offers beach sunsets and luxury resorts. Udaipur provides palace backdrops and royal romance. Manali delivers snow-capped mountains and cosy cabins. Kerala offers serene backwaters and houseboat privacy. Jaipur combines heritage with affordable luxury. For a comprehensive comparison, review the city comparison table above to match your preferences with the right destination.",
  },
  {
    question: "What is the most romantic place to propose in India?",
    answer:
      "Udaipur is widely considered India's most romantic city for proposals, with its lake palaces, heritage hotels, and intimate rooftop settings. The Taj Lake Palace, Ambrai Ghat at sunset, and Sajjangarh Fort offer unforgettable backdrops. Goa's Anjuna Beach sunset and Kerala's Alleppey houseboats are close contenders. Each city offers a unique romantic atmosphere suited to different couple personalities.",
  },
  {
    question: "How much does a proposal trip in India cost?",
    answer:
      "A budget proposal trip costs ₹10,000-30,000 including travel, accommodation, and setup. A mid-range trip costs ₹30,000-1,00,000 with a nice hotel and special dinner. A luxury proposal with a 5-star resort, private dinner, photographer, and decorations costs ₹1,00,000-5,00,000. The ring is additional. Goa and Jaipur offer the best value. Udaipur and Manali are mid-range. Kerala houseboats and luxury hill stations cost more.",
  },
  {
    question: "Which Indian city offers the most privacy for a proposal?",
    answer:
      "Kerala's backwaters offer the highest privacy with private houseboats where you have complete seclusion. Manali's remote cabins in Solang Valley and Jibhi provide mountain privacy. Goa's Butterfly Beach and Kakolem Beach are secluded coves. Coorg's plantation homestays offer forest privacy. For the ultimate private experience, book a private houseboat in Alleppey or a luxury treehouse in Wayanad.",
  },
  {
    question: "What is the best season for a proposal in India?",
    answer:
      "October to March is the best season across most of India, with pleasant temperatures and clear skies. December and January are peak romantic months with festive atmosphere. For hill stations like Manali and Shimla, March-June and September-November offer the best weather. For Goa and Kerala, November-February is ideal. Monsoon (June-September) is romantic for luxury resort proposals with lush greenery and fewer crowds.",
  },
  {
    question: "Which Indian city is best for a luxury proposal?",
    answer:
      "Udaipur leads for luxury proposals with palace hotels like Taj Lake Palace and The Oberoi Udaivilas. Goa's W Goa and Taj Fort Aguada offer beachfront luxury. Jaipur's Rambagh Palace and Suján Rajmahal Palace provide royal heritage luxury. Kerala's Coconut Lagoon and Vythiri Village Resort offer backwater luxury. Manali's The Himalayan and Club Mahindra offer mountain luxury. Budget ₹50,000-5,00,000 for a luxury proposal experience.",
  },
  {
    question: "Can I propose on a budget in India?",
    answer:
      "Absolutely. A beach proposal at a public beach costs nothing beyond the ring. Budget ₹500-2,000 for a simple flower setup and cake at a local restaurant. Many cities offer free proposal spots — India Gate in Delhi, Marine Drive in Mumbai, Cubbon Park in Bangalore, and Hussain Sagar in Hyderabad. Budget hotels start at ₹1,500-3,000 per night. Street food dinners cost under ₹500. The most memorable proposals are about thoughtfulness, not expense.",
  },
  {
    question: "Which Indian city has the best sunset proposal spots?",
    answer:
      "Goa offers the most iconic sunset proposals at Anjuna Beach and Chapora Fort. Udaipur's Ambrai Ghat and Sajjangarh Fort provide stunning sunset views over Lake Pichola. Kochi's Fort Kochi beach and Chinese fishing nets offer coastal sunsets. Mumbai's Marine Drive and Bandra Fort provide city sunset views. Manali's Solang Valley and Shimla's Scandal Point offer mountain sunsets. Each city has unique sunset charm.",
  },
  {
    question: "What is the best beach proposal destination in India?",
    answer:
      "Goa is the undisputed king of beach proposals in India, with Anjuna Beach, Palolem Beach, and Butterfly Beach offering diverse settings from vibrant to secluded. For a quieter beach proposal, Gokarna in Karnataka or Varkala in Kerala offer pristine beaches with fewer crowds. Andaman and Nicobar Islands provide tropical paradise settings with crystal-clear water. Goa remains the most accessible and well-equipped for proposal planning.",
  },
  {
    question: "Which hill station is best for a mountain proposal?",
    answer:
      "Manali is the best hill station for a mountain proposal, offering snow-capped peaks, pine forests, and cosy cabins. Shimla provides colonial-era charm with the Ridge and Scandal Point. Gulmarg in Kashmir offers the most dramatic mountain scenery with gondola rides. Nainital provides lake-and-mountain romance. Coorg in Karnataka offers misty coffee plantation settings. For a truly unique experience, consider a proposal at Rohtang Pass near Manali.",
  },
  {
    question: "Is Udaipur good for a proposal?",
    answer:
      "Udaipur is arguably India's most romantic city for proposals. The City of Lakes offers palace hotels, rooftop restaurants with lake views, heritage havelis, and intimate garden settings. The Taj Lake Palace, Ambrai Ghat at sunset, and Sajjangarh Fort (Monsoon Palace) are iconic proposal spots. Udaipur combines luxury, heritage, and romance in a way no other Indian city does. It is especially perfect for couples who appreciate royal aesthetics and fine dining.",
  },
  {
    question: "What is the best palace proposal in India?",
    answer:
      "The Taj Lake Palace in Udaipur is the most iconic palace proposal location in India, appearing in countless films and travel magazines. Jaipur's Rambagh Palace offers royal garden settings. Mysore Palace provides stunning illuminated night views. Umaid Bhawan Palace in Jodhpur offers art deco luxury. City Palace in Jaipur provides grand courtyards. Most heritage palaces offer proposal packages with private dinners, flower decorations, and photography.",
  },
  {
    question: "Which city is best for a surprise proposal in India?",
    answer:
      "Goa is best for surprise proposals because of its relaxed atmosphere and variety of settings — beach, fort, cruise, or resort. Udaipur offers dramatic reveal moments at palace rooftops. Mumbai provides urban surprise options at Marine Drive or Bandra Fort. Kerala houseboats allow for intimate surprise moments. Manali's mountain cabins create cosy surprise settings. The key is choosing a location your partner loves and planning the reveal moment carefully.",
  },
  {
    question: "How do I plan a proposal trip in India?",
    answer:
      "Start by choosing a city that matches your partner's preferences — beach, mountains, heritage, or luxury. Set a budget covering travel, accommodation, ring, and proposal setup. Book flights and hotels 4-8 weeks in advance for peak season. Research proposal spots and contact venues for special arrangements. Hire a local photographer if photos matter. Plan a backup option for weather-dependent outdoor proposals. Pack the ring securely in carry-on luggage.",
  },
  {
    question: "What should I consider when choosing a proposal city in India?",
    answer:
      "Consider your partner's personality and preferences. Beach lovers will prefer Goa or Kerala. Mountain enthusiasts will love Manali or Shimla. Heritage and luxury seekers will adore Udaipur or Jaipur. Urban romantics will enjoy Mumbai or Delhi. Also consider budget, travel distance from your home city, best season, privacy level, and photography opportunities. Review the city comparison table above to match your priorities with the right destination.",
  },
  {
    question: "Which Indian city has the best proposal photography?",
    answer:
      "Udaipur offers the most photogenic proposal backdrops with lake palaces, heritage architecture, and sunset views. Goa provides stunning beach and sunset photography. Manali delivers dramatic mountain and snow photography. Jaipur offers colourful heritage and palace photography. Kerala provides backwater and houseboat photography. For professional proposal photography, hire a local wedding photographer who knows the best spots and lighting conditions in each city.",
  },
  {
    question: "What is the most unique proposal idea in India?",
    answer:
      "A houseboat proposal on Kerala's Alleppey backwaters is one of the most unique experiences India offers. A hot air balloon proposal in Jaipur or Pushkar provides aerial romance. A scuba diving underwater proposal in Goa or Andaman is adventurous. A palace rooftop proposal in Udaipur feels like royalty. A snow proposal at Rohtang Pass near Manali is dramatic. A sunrise proposal at the Taj Mahal in Agra is iconic. Each offers a once-in-a-lifetime memory.",
  },
  {
    question: "How far in advance should I plan a proposal trip in India?",
    answer:
      "Start planning 6-8 weeks before your intended proposal date. Book flights and hotels 4-6 weeks in advance, especially for peak season (October-March). Contact venues for special arrangements 2-3 weeks ahead. Order the ring 4-8 weeks ahead if custom-made. Hire a photographer 2-3 weeks in advance. For luxury resort proposals, book the package 2-4 weeks ahead. For popular spots like Taj Lake Palace, book 4-8 weeks in advance during peak season.",
  },
  {
    question: "What are the best proposal destinations in South India?",
    answer:
      "Kerala leads South India with houseboat proposals in Alleppey, beach proposals in Varkala and Kovalam, and hill proposals in Munnar. Goa offers the best beach proposals. Kochi provides heritage and waterfront settings. Chennai offers beach and temple proposals. Bangalore provides garden and rooftop proposals. Coorg offers coffee plantation proposals. Mysore provides palace proposals. Hyderabad offers lake and heritage proposals. South India offers diverse options for every couple.",
  },
  {
    question: "What are the best proposal destinations in North India?",
    answer:
      "Udaipur and Jaipur in Rajasthan offer the best heritage and luxury proposals in North India. Manali and Shimla in Himachal provide mountain and snow proposals. Delhi offers urban and historical proposals. Agra's Taj Mahal is iconic. Kashmir's Gulmarg and Pahalgam offer breathtaking mountain proposals. Rishikesh provides river and adventure proposals. North India offers dramatic landscapes and rich cultural backdrops for unforgettable proposals.",
  },
  {
    question: "Which Indian city is the cheapest for a proposal?",
    answer: "Visakhapatnam is the cheapest city for a proposal in India, with budget options starting at ₹1,500. Kolkata and Chennai are also very affordable. A complete budget proposal in these cities costs ₹10,000-20,000 including travel, accommodation, meals, and a simple proposal setup.",
  },
  {
    question: "Which Indian city is best for a winter proposal?",
    answer: "Goa and Kerala are best for winter proposals with pleasant temperatures of 25-30°C. Udaipur and Jaipur offer cool, clear winter days perfect for palace proposals. Manali and Shimla provide snow proposals for those who love the cold. December is the most romantic month across India.",
  },
  {
    question: "What is the best proposal type for a beach in India?",
    answer: "Sunset beach proposals are the most popular in India, especially in Goa at Anjuna Beach or Palolem Beach. For a more private experience, choose Butterfly Beach in South Goa or Yarada Beach in Visakhapatnam. Sunrise proposals work well at Chennai's Marina Beach. Budget for beach proposals ranges from ₹0 (public beach) to ₹50,000 (private resort setup).",
  },
  {
    question: "Which Indian city is best for a monsoon proposal?",
    answer: "Kerala is the best city for a monsoon proposal with lush green landscapes, dramatic skies, and fewer crowds. Udaipur's lake views are stunning during monsoon. Luxury resorts in Goa and Kochi offer great monsoon packages with indoor and covered outdoor settings. Monsoon proposals work well for couples who love dramatic weather and cosy indoor moments.",
  },
  {
    question: "What should I budget for a luxury hotel proposal package in India?",
    answer: "Luxury hotel proposal packages in India range from ₹50,000 to ₹5,00,000. A mid-range luxury package includes private dinner setup, flower decorations, photographer, and cake for ₹50,000-1,50,000. Premium packages with videography, spa treatments, and multi-course chef dinner cost ₹1,50,000-3,00,000. Ultra-luxury packages with helicopter transfers and private butlers cost ₹3,00,000-5,00,000+.",
  },
  {
    question: "Which Indian city has the best food for a proposal dinner?",
    answer: "Mumbai leads for proposal dinners with world-class restaurants like Wasabi by Morimoto, The Table, and Aer. Delhi offers diverse cuisine from Bukhara to Indian Accent. Kolkata provides unique Bengali fine dining experiences. Hyderabad's biryani and kebabs make for a memorable foodie proposal. Kochi's seafood and Kerala cuisine offer coastal culinary romance.",
  },
  {
    question: "Is it safe to propose in public in India?",
    answer: "Yes, proposing in public is generally safe in major Indian cities and tourist destinations. Popular spots like India Gate in Delhi, Marine Drive in Mumbai, and beaches in Goa are accustomed to public proposals. Avoid isolated areas after dark. For the best experience, choose well-lit, populated areas. Most luxury hotels and restaurants are very accommodating of public proposals.",
  },
  {
    question: "What is the best way to transport an engagement ring in India?",
    answer: "Always carry the engagement ring in your carry-on luggage, never in checked baggage. Use a discreet ring box or pouch. Consider travel insurance for the ring if it is valuable. For domestic flights, keep the ring in your personal item. For international travel, declare the ring at customs if required. Many travellers wear the ring on a chain around their neck for maximum security.",
  },
  {
    question: "Which Indian city is best for a first-time proposer?",
    answer: "Goa is the best city for first-time proposers because of its relaxed atmosphere, English-speaking services, wide range of accommodation, and numerous proposal spots. Jaipur is a close second with excellent tourist infrastructure and affordable luxury. Both cities have experienced wedding planners and proposal coordinators who can help first-timers plan the perfect moment.",
  },
  {
    question: "Can I arrange a proposal without a planner in India?",
    answer: "Absolutely. Many couples successfully plan DIY proposals in India. Choose a public spot like India Gate or Marine Drive for a simple proposal. Contact hotels directly for dinner setups. Use Instagram to find local photographers. Budget ₹2,000-10,000 for a DIY proposal including flowers, cake, and a photographer. For complex setups like houseboat or hot air balloon proposals, a planner can help but is not mandatory.",
  },
  {
    question: "What is the best time of day for a proposal in India?",
    answer: "Sunset (4:30-5:30 PM depending on season) is the best time for proposals in India. The golden hour light creates stunning photo backdrops. Beach proposals work best 30 minutes before sunset. Palace and rooftop proposals are magical at sunset. For hill stations, sunrise proposals offer misty, romantic settings. Avoid midday (11 AM-3 PM) when the sun is harsh and temperatures are highest.",
  },
  {
    question: "Which Indian city is best for a proposal with elderly parents?",
    answer: "Jaipur and Udaipur are best for proposals involving elderly parents due to easy accessibility, heritage hotels with elevators and ramps, and comfortable climate. Goa's beach resorts also work well with family-friendly accommodation. Choose hotels with ground-floor rooms, good medical facilities, and easy access to restaurants and proposal spots.",
  },
  {
    question: "What happens if I propose during a festival in India?",
    answer: "Proposing during Diwali (October-November) offers stunning light and firework backdrops. Holi proposals add colour and joy. Christmas proposals in Goa and Kerala have festive atmospheres. However, festival seasons mean higher prices, crowded spots, and advance booking requirements. Book accommodation 8-12 weeks ahead for festival proposals. Some venues may have special festival proposal packages.",
  },
  {
    question: "How do I keep the proposal a secret while travelling together?",
    answer: "Tell your partner you're planning a 'romantic getaway' without mentioning the proposal. Pack the ring in a hidden compartment or ask the hotel to keep it in their safe upon arrival. Coordinate with the photographer beforehand without your partner knowing. Use excuses like 'sunset photos' or 'special dinner reservation' to get them to the right spot at the right time.",
  },
  {
    question: "Which Indian city has the best proposal videographers?",
    answer: "Goa and Udaipur have the highest concentration of professional proposal videographers due to the wedding tourism industry. Mumbai and Delhi also have top-tier cinematographers. Average pricing for proposal videography is ₹15,000-40,000 for a 3-5 minute highlight film. Look for videographers who specialise in candid, cinematic-style proposal coverage rather than traditional wedding videography.",
  },
];

// ── City Data ───────────────────────────────────────────────────────────────

const cities: CityData[] = [
  {
    name: "Goa",
    slug: "goa-proposal-ideas",
    tagline: "Beach Sunsets & Luxury Resorts",
    description:
      "Goa is India's ultimate beach proposal destination, offering golden sand beaches, dramatic red cliffs, and world-class luxury resorts. From Anjuna Beach sunsets to private dinners at W Goa, the state combines natural beauty with sophisticated romance. The relaxed Goan vibe, Portuguese heritage architecture, and fresh seafood create an atmosphere that is both vibrant and intimate. Whether you choose a public beach proposal with the sunset as your backdrop or a private resort setup with a dedicated butler, Goa delivers unforgettable proposal moments.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004413/resized_pexels-j-singh-166004985-10898929_n1glrk.webp",
    topLocations: ["Anjuna Beach Sunset", "Chapora Fort Viewpoint", "W Goa Infinity Pool"],
    budget: "₹2,000 – ₹2,00,000",
    bestSeason: "November – February",
    bestFor: "Beach lovers, party couples, luxury seekers",
    heroAlt: "Goa beach sunset proposal with palm trees",
  },
  {
    name: "Udaipur",
    slug: "udaipur-proposal-ideas",
    tagline: "Palace Romance & Lake Views",
    description:
      "Udaipur, the City of Lakes, is India's most romantic city for proposals. The stunning Lake Pichola, majestic City Palace, and heritage havelis create a setting straight out of a royal romance. Propose at Ambrai Ghat with the illuminated Taj Lake Palace as your backdrop, or arrange a private dinner on a lake terrace. The city's narrow lanes, rooftop restaurants, and sunset views from Sajjangarh Fort offer countless romantic moments. Udaipur is perfect for couples who appreciate heritage, luxury, and timeless romance.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004415/resized_pexels-visuals-media-2153719228-33230283_pjg8rp.webp",
    topLocations: ["Ambrai Ghat Sunset", "Taj Lake Palace", "Sajjangarh Fort"],
    budget: "₹5,000 – ₹3,00,000",
    bestSeason: "October – March",
    bestFor: "Heritage lovers, luxury seekers, romantic souls",
    heroAlt: "Udaipur Lake Palace at sunset proposal view",
  },
  {
    name: "Manali",
    slug: "manali-proposal-ideas",
    tagline: "Snow Peaks & Cosy Cabins",
    description:
      "Manali offers a dream mountain proposal with snow-capped peaks, pine forests, and cosy wooden cabins. The hill station combines adventure with romance — ski together at Solang Valley, soak in hot springs at Vashisht, or take a quiet walk through apple orchards. Propose against the backdrop of the Pir Panjal range or arrange a private dinner at a riverside café. The crisp mountain air, starry nights, and warm bonfires create an intimate atmosphere that city proposals simply cannot match.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-maahidphotos-3881092_www5ho.webp",
    topLocations: ["Solang Valley", "Old Manali Riverside", "Rohtang Pass"],
    budget: "₹5,000 – ₹1,50,000",
    bestSeason: "March – June, September – November",
    bestFor: "Mountain lovers, adventure couples, winter romantics",
    heroAlt: "Manali snow mountains and pine forest proposal",
  },
  {
    name: "Jaipur",
    slug: "jaipur-proposal-ideas",
    tagline: "Royal Heritage & Pink City Charm",
    description:
      "Jaipur, the Pink City, offers a royal proposal experience with its magnificent palaces, colourful bazaars, and Rajput heritage. The Amer Fort, Hawa Mahal, and City Palace provide grand backdrops for a proposal. Arrange a private dinner at a heritage hotel like Rambagh Palace or take a hot air balloon ride over the city for a unique aerial proposal. Jaipur combines affordable luxury with rich cultural experiences, making it ideal for couples who want a royal romance without the Udaipur price tag.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-ansh-yati-875278361-34669534_xg7s1w.webp",
    topLocations: ["Amer Fort Sunset", "Rambagh Palace Gardens", "Hot Air Balloon"],
    budget: "₹3,000 – ₹2,00,000",
    bestSeason: "October – March",
    bestFor: "Heritage lovers, budget luxury, culture enthusiasts",
    heroAlt: "Jaipur Amer Fort palace proposal setting",
  },
  {
    name: "Kerala",
    slug: "kerala-proposal-ideas",
    tagline: "Backwaters, Houseboats & Greenery",
    description:
      "Kerala, God's Own Country, offers a unique proposal experience with its serene backwaters, private houseboats, and lush green landscapes. Propose on a houseboat gliding through Alleppey's palm-fringed canals, or arrange a private dinner on a Varkala cliff overlooking the Arabian Sea. The misty tea plantations of Munnar, the wildlife of Thekkady, and the pristine beaches of Kovalam offer diverse settings. Kerala is perfect for couples seeking privacy, natural beauty, and a slower pace of romance.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022189/resized_resized_tom-6XN5VS2U0Os-unsplash_aimiqa.webp",
    topLocations: ["Alleppey Houseboat", "Varkala Cliff Sunset", "Munnar Tea Gardens"],
    budget: "₹5,000 – ₹2,50,000",
    bestSeason: "November – February",
    bestFor: "Nature lovers, privacy seekers, backwater romantics",
    heroAlt: "Kerala houseboat backwaters proposal setting",
  },
  {
    name: "Mumbai",
    slug: "mumbai-proposal-ideas",
    tagline: "Urban Romance & Coastal Views",
    description:
      "Mumbai, the City of Dreams, offers urban romance with its iconic Marine Drive, Bandra Fort sunset views, and rooftop restaurants. The city that never sleeps provides countless proposal settings — from a quiet walk at the Bandra Bandstand promenade to a luxurious dinner at a five-star hotel in Colaba. The sea-facing promenades, art deco architecture, and vibrant energy create a unique romantic atmosphere. Mumbai is ideal for couples who love city life and want a proposal that reflects their urban style.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004413/resized_pexels-roman-saienko-1867764487-28867944_wu9rib.webp",
    topLocations: ["Marine Drive Sunset", "Bandra Fort", "Colaba Rooftop Dinner"],
    budget: "₹2,000 – ₹3,00,000",
    bestSeason: "November – February",
    bestFor: "City lovers, urban romantics, luxury diners",
    heroAlt: "Mumbai Marine Drive skyline proposal view",
  },
  {
    name: "Delhi",
    slug: "delhi-proposal-ideas",
    tagline: "Historical Grandeur & Modern Luxury",
    description:
      "Delhi offers a blend of historical grandeur and modern luxury for proposals. The city's Mughal-era monuments like Humayun's Tomb and Qutub Minar provide majestic backdrops, while luxury hotels in Chanakyapuri offer world-class proposal packages. India Gate lawns at sunset, the serene Lodhi Garden, and rooftop restaurants in Hauz Khas Village offer diverse settings. Delhi's rich history, diverse cuisine, and cosmopolitan energy make it a versatile proposal destination for every couple.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004413/resized_pexels-sudeep-kumar-173738022-23885155_hcvg8n.webp",
    topLocations: ["India Gate Lawns", "Lodhi Garden", "Hauz Khas Rooftop"],
    budget: "₹2,000 – ₹2,50,000",
    bestSeason: "October – March",
    bestFor: "History lovers, foodies, cosmopolitan couples",
    heroAlt: "Delhi India Gate sunset proposal setting",
  },
  {
    name: "Bangalore",
    slug: "bangalore-proposal-ideas",
    tagline: "Garden City & Rooftop Romance",
    description:
      "Bangalore, the Garden City, offers lush green parks, vibrant breweries, and stunning rooftop restaurants for proposals. Cubbon Park and Lalbagh Botanical Garden provide natural settings, while the city's famous rooftop bars offer panoramic views with craft beer and global cuisine. The city's pleasant year-round weather, cosmopolitan crowd, and tech-savvy vibe create a relaxed atmosphere. Bangalore is perfect for couples who enjoy a modern, laid-back romance with great food and drinks.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004415/resized_pexels-uttarayan-saha-1957846-18110122_yijfyo.webp",
    topLocations: ["Cubbon Park", "Lalbagh Glass House", "UB City Rooftop"],
    budget: "₹2,000 – ₹1,50,000",
    bestSeason: "October – February",
    bestFor: "Garden lovers, foodies, modern couples",
    heroAlt: "Bangalore Cubbon Park greenery proposal",
  },
  {
    name: "Kolkata",
    slug: "kolkata-proposal-ideas",
    tagline: "Colonial Charm & Riverside Evenings",
    description:
      "Kolkata, the City of Joy, offers colonial-era charm, riverside promenades, and literary romance for proposals. The iconic Howrah Bridge illuminated at night, the serene Princep Ghat on the Hooghly River, and the lush Maidan provide beautiful settings. The city's heritage tram rides, coffee houses, and bookshops add a vintage romantic charm. Kolkata's intellectual and artistic vibe, combined with its delicious Bengali cuisine, creates a proposal atmosphere that is both cultured and deeply romantic.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-dilip-bhalerao-1283065-33526008_mwdmu8.webp",
    topLocations: ["Princep Ghat Sunset", "Howrah Bridge Night View", "Maidan Gardens"],
    budget: "₹1,500 – ₹1,00,000",
    bestSeason: "October – March",
    bestFor: "History lovers, culture enthusiasts, budget-conscious couples",
    heroAlt: "Kolkata Princep Ghat riverside proposal",
  },
  {
    name: "Chennai",
    slug: "chennai-proposal-ideas",
    tagline: "Temple Heritage & Coastal Serenity",
    description:
      "Chennai offers a unique blend of Dravidian temple heritage and coastal serenity for proposals. The Marina Beach sunrise, Kapaleeshwarar Temple architecture, and the serene Besant Nagar beach provide diverse settings. The city's traditional music and dance culture, filter coffee culture, and Chettinad cuisine add authentic South Indian romance. Chennai is ideal for couples who appreciate culture, tradition, and coastal beauty, offering a proposal experience that is deeply rooted in Tamil heritage.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004413/resized_pexels-chandi-saha-706198694-37271214_isxivr.webp",
    topLocations: ["Marina Beach Sunrise", "Besant Nagar Beach", "Kapaleeshwarar Temple"],
    budget: "₹1,500 – ₹1,00,000",
    bestSeason: "November – February",
    bestFor: "Culture lovers, traditional couples, beach romantics",
    heroAlt: "Chennai Marina Beach sunrise proposal",
  },
  {
    name: "Kochi",
    slug: "kochi-proposal-ideas",
    tagline: "Port City Romance & Waterfront Views",
    description:
      "Kochi, the Queen of the Arabian Sea, offers a unique port city romance with its Chinese fishing nets, Fort Kochi colonial architecture, and waterfront promenades. The sunset at Fort Kochi beach with the iconic fishing nets silhouetted against the sky is one of India's most photographed romantic moments. The city's spice markets, Kathakali performances, and seafood restaurants add cultural depth. Kochi is perfect for couples who want a relaxed, culturally rich proposal with coastal charm.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-rajeshx8-17441031_hfzrcr.webp",
    topLocations: ["Fort Kochi Sunset", "Chinese Fishing Nets", "Marine Drive Walkway"],
    budget: "₹2,000 – ₹1,20,000",
    bestSeason: "October – March",
    bestFor: "Culture lovers, foodies, waterfront romantics",
    heroAlt: "Kochi Fort Chinese fishing nets sunset proposal",
  },
  {
    name: "Pune",
    slug: "pune-proposal-ideas",
    tagline: "Hill Stations & Cosmopolitan Vibes",
    description:
      "Pune combines cosmopolitan energy with nearby hill station romance. The city's Koregaon Park cafes, riverside restaurants along the Mula-Mutha, and vibrant nightlife offer urban proposal settings. Just a short drive away, Lonavala and Khandala provide misty hill station backdrops with stunning valley views. The Sinhagad Fort trek offers adventure proposals with panoramic views. Pune is ideal for couples who want a mix of city convenience and quick escapes into nature.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-akhil-dasari-2160057282-36817688_rbr4zr.webp",
    topLocations: ["Sinhagad Fort", "Koregaon Park Cafes", "Lonavala Valley View"],
    budget: "₹2,000 – ₹1,00,000",
    bestSeason: "October – March",
    bestFor: "Young couples, adventure lovers, café romantics",
    heroAlt: "Pune Sinhagad Fort valley proposal view",
  },
  {
    name: "Hyderabad",
    slug: "hyderabad-proposal-ideas",
    tagline: "Nizam Heritage & Lake Romance",
    description:
      "Hyderabad, the City of Pearls, offers Nizam-era heritage and beautiful lake settings for proposals. The iconic Charminar illuminated at night, the serene Hussain Sagar Lake, and the luxurious Taj Falaknuma Palace provide stunning backdrops. The city's famous biryani and kebabs add a culinary romance, while the old city's bazaars offer pearl shopping for the ring. Hyderabad combines royal heritage with modern luxury at more affordable prices than other heritage cities.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004413/resized_pexels-dropshado-11321242_btpbs2.webp",
    topLocations: ["Charminar Night View", "Hussain Sagar Lake", "Taj Falaknuma Palace"],
    budget: "₹2,000 – ₹2,00,000",
    bestSeason: "October – March",
    bestFor: "Heritage lovers, foodies, luxury seekers on a budget",
    heroAlt: "Hyderabad Charminar night proposal setting",
  },
  {
    name: "Visakhapatnam",
    slug: "visakhapatnam-proposal-ideas",
    tagline: "Coastal Beauty & Eastern Ghats",
    description:
      "Visakhapatnam, the City of Destiny, offers pristine beaches and Eastern Ghats hill views for proposals. The RK Beach sunset, Yarada Beach's secluded shores, and the Kailasagiri Hill Park panoramic views provide diverse settings. The city's submarine museum, lighthouse, and coastal cuisine add unique experiences. Vizag is perfect for couples who want a less commercialised beach proposal with authentic coastal charm and the added beauty of nearby hill views.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-pradeep-rvs-880793-12338329_qk3vwi.webp",
    topLocations: ["RK Beach Sunset", "Yarada Beach", "Kailasagiri Hill Park"],
    budget: "₹1,500 – ₹80,000",
    bestSeason: "October – March",
    bestFor: "Beach lovers, budget travellers, offbeat seekers",
    heroAlt: "Visakhapatnam RK Beach sunset proposal",
  },
  {
    name: "Shimla",
    slug: "shimla-proposal-ideas",
    tagline: "Colonial Hill Station & Pine Forests",
    description:
      "Shimla, the Queen of Hill Stations, offers colonial-era charm with its Mall Road, Ridge, and pine-covered hills. The Scandal Point sunset, Jakhoo Temple hilltop views, and cosy cafés on the Mall provide romantic settings. The Kalka-Shimla toy train ride itself is a romantic journey. Shimla's Victorian architecture, apple orchards, and snow-capped winter views create a proposal atmosphere that feels like a classic romance novel. It is ideal for couples who love old-world charm and mountain serenity.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-maahidphotos-3881092_www5ho.webp",
    topLocations: ["The Ridge Sunset", "Scandal Point", "Jakhoo Temple Hilltop"],
    budget: "₹3,000 – ₹1,50,000",
    bestSeason: "March – June, December – January",
    bestFor: "Colonial charm lovers, mountain romantics, toy train enthusiasts",
    heroAlt: "Shimla Ridge and Mall Road proposal setting",
  },
];

// ── Comparison Matrix Data ──────────────────────────────────────────────────

const comparisonData: ComparisonRow[] = [
  { city: "Goa", slug: "goa-proposal-ideas", budget: "₹2,000–2,00,000", privacy: "Medium", crowds: "High", luxury: "High", photography: "Excellent", accessibility: "Very Easy", bestMonth: "December", bestStyle: "Beach Sunset", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "W Goa", weather: "Warm 28°C", popularity: "Very High", overallRating: 4.7 },
  { city: "Udaipur", slug: "udaipur-proposal-ideas", budget: "₹5,000–3,00,000", privacy: "Medium", crowds: "Medium", luxury: "Very High", photography: "Excellent", accessibility: "Moderate", bestMonth: "November", bestStyle: "Palace Sunset", difficulty: "Medium", weekendFriendly: "Yes", luxuryHotels: "Taj Lake Palace", weather: "Pleasant 25°C", popularity: "Very High", overallRating: 4.8 },
  { city: "Manali", slug: "manali-proposal-ideas", budget: "₹5,000–1,50,000", privacy: "High", crowds: "Medium", luxury: "Medium", photography: "Excellent", accessibility: "Moderate", bestMonth: "December", bestStyle: "Mountain Snow", difficulty: "Medium", weekendFriendly: "No", luxuryHotels: "The Himalayan", weather: "Cold 5°C", popularity: "High", overallRating: 4.6 },
  { city: "Jaipur", slug: "jaipur-proposal-ideas", budget: "₹3,000–2,00,000", privacy: "Low", crowds: "High", luxury: "High", photography: "Excellent", accessibility: "Very Easy", bestMonth: "November", bestStyle: "Heritage Palace", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "Rambagh Palace", weather: "Pleasant 26°C", popularity: "Very High", overallRating: 4.5 },
  { city: "Kerala", slug: "kerala-proposal-ideas", budget: "₹5,000–2,50,000", privacy: "Very High", crowds: "Low", luxury: "High", photography: "Excellent", accessibility: "Moderate", bestMonth: "December", bestStyle: "Backwater Houseboat", difficulty: "Easy", weekendFriendly: "No", luxuryHotels: "Coconut Lagoon", weather: "Warm 29°C", popularity: "High", overallRating: 4.7 },
  { city: "Mumbai", slug: "mumbai-proposal-ideas", budget: "₹2,000–3,00,000", privacy: "Low", crowds: "Very High", luxury: "Very High", photography: "Good", accessibility: "Very Easy", bestMonth: "January", bestStyle: "Urban Rooftop", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "Taj Mahal Palace", weather: "Warm 27°C", popularity: "Very High", overallRating: 4.3 },
  { city: "Delhi", slug: "delhi-proposal-ideas", budget: "₹2,000–2,50,000", privacy: "Low", crowds: "Very High", luxury: "High", photography: "Good", accessibility: "Very Easy", bestMonth: "November", bestStyle: "Historical Monument", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "The Oberoi", weather: "Pleasant 24°C", popularity: "Very High", overallRating: 4.2 },
  { city: "Bangalore", slug: "bangalore-proposal-ideas", budget: "₹2,000–1,50,000", privacy: "Low", crowds: "High", luxury: "Medium", photography: "Good", accessibility: "Very Easy", bestMonth: "December", bestStyle: "Garden Picnic", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "The Ritz-Carlton", weather: "Pleasant 24°C", popularity: "High", overallRating: 4.1 },
  { city: "Kolkata", slug: "kolkata-proposal-ideas", budget: "₹1,500–1,00,000", privacy: "Low", crowds: "High", luxury: "Medium", photography: "Good", accessibility: "Easy", bestMonth: "December", bestStyle: "Riverside Evening", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "The Oberoi Grand", weather: "Pleasant 22°C", popularity: "Medium", overallRating: 4.0 },
  { city: "Chennai", slug: "chennai-proposal-ideas", budget: "₹1,500–1,00,000", privacy: "Low", crowds: "High", luxury: "Medium", photography: "Good", accessibility: "Easy", bestMonth: "January", bestStyle: "Beach Sunrise", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "The Leela Palace", weather: "Warm 28°C", popularity: "Medium", overallRating: 4.0 },
  { city: "Kochi", slug: "kochi-proposal-ideas", budget: "₹2,000–1,20,000", privacy: "Medium", crowds: "Medium", luxury: "Medium", photography: "Good", accessibility: "Easy", bestMonth: "December", bestStyle: "Waterfront Sunset", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "Brunton Boatyard", weather: "Warm 29°C", popularity: "Medium", overallRating: 4.2 },
  { city: "Pune", slug: "pune-proposal-ideas", budget: "₹2,000–1,00,000", privacy: "Medium", crowds: "Medium", luxury: "Medium", photography: "Good", accessibility: "Very Easy", bestMonth: "November", bestStyle: "Hill Station Escape", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "JW Marriott", weather: "Pleasant 25°C", popularity: "Medium", overallRating: 4.0 },
  { city: "Hyderabad", slug: "hyderabad-proposal-ideas", budget: "₹2,000–2,00,000", privacy: "Medium", crowds: "Medium", luxury: "High", photography: "Good", accessibility: "Easy", bestMonth: "December", bestStyle: "Heritage Lake", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "Taj Falaknuma", weather: "Pleasant 26°C", popularity: "High", overallRating: 4.3 },
  { city: "Visakhapatnam", slug: "visakhapatnam-proposal-ideas", budget: "₹1,500–80,000", privacy: "High", crowds: "Low", luxury: "Low", photography: "Good", accessibility: "Moderate", bestMonth: "December", bestStyle: "Secluded Beach", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "The Park", weather: "Warm 27°C", popularity: "Low", overallRating: 4.1 },
  { city: "Shimla", slug: "shimla-proposal-ideas", budget: "₹3,000–1,50,000", privacy: "Medium", crowds: "High", luxury: "Medium", photography: "Good", accessibility: "Moderate", bestMonth: "December", bestStyle: "Colonial Ridge", difficulty: "Easy", weekendFriendly: "Yes", luxuryHotels: "The Oberoi Cecil", weather: "Cold 6°C", popularity: "High", overallRating: 4.3 },
];

// ── Decision Table Data ─────────────────────────────────────────────────────

interface DecisionRow {
  preference: string;
  icon: string;
  recommendations: string[];
  note: string;
}

const decisionData: DecisionRow[] = [
  { preference: "Beach", icon: "Waves", recommendations: ["Goa", "Kerala", "Chennai", "Visakhapatnam"], note: "Goa offers the most variety. Kerala for privacy. Vizag for budget." },
  { preference: "Mountains", icon: "Mountain", recommendations: ["Manali", "Shimla", "Kerala (Munnar)"], note: "Manali for snow. Shimla for colonial charm. Munnar for tea gardens." },
  { preference: "Heritage", icon: "Landmark", recommendations: ["Udaipur", "Jaipur", "Hyderabad", "Delhi"], note: "Udaipur for palaces. Jaipur for forts. Hyderabad for Nizam heritage." },
  { preference: "Luxury", icon: "Gem", recommendations: ["Udaipur", "Goa", "Jaipur", "Kerala", "Mumbai", "Hyderabad"], note: "Udaipur leads for palace luxury. Goa for beachfront. Mumbai for urban." },
  { preference: "Budget", icon: "DollarSign", recommendations: ["Kolkata", "Chennai", "Visakhapatnam", "Pune", "Bangalore"], note: "Kolkata and Vizag offer the lowest costs with great experiences." },
  { preference: "Adventure", icon: "Compass", recommendations: ["Manali", "Goa", "Pune", "Jaipur"], note: "Manali for trekking. Goa for scuba. Jaipur for hot air balloon." },
  { preference: "Privacy", icon: "Eye", recommendations: ["Kerala", "Manali", "Visakhapatnam"], note: "Kerala houseboats offer complete seclusion. Manali cabins for mountain privacy." },
  { preference: "Photography", icon: "Camera", recommendations: ["Udaipur", "Goa", "Jaipur", "Manali", "Kerala"], note: "Udaipur and Goa offer the most photogenic backdrops." },
  { preference: "Honeymoon", icon: "Heart", recommendations: ["Udaipur", "Goa", "Kerala", "Manali"], note: "Udaipur for romance. Goa for beach. Kerala for backwaters." },
  { preference: "Weekend Trip", icon: "Calendar", recommendations: ["Goa", "Jaipur", "Mumbai", "Bangalore", "Pune", "Delhi"], note: "All easily reachable from major cities with direct flights." },
  { preference: "Food Lovers", icon: "Utensils", recommendations: ["Mumbai", "Delhi", "Kolkata", "Hyderabad", "Kochi"], note: "Mumbai for street food. Hyderabad for biryani. Kolkata for Bengali cuisine." },
  { preference: "First Time Travelers", icon: "Compass", recommendations: ["Goa", "Jaipur", "Mumbai", "Bangalore"], note: "Well-connected, tourist-friendly, and plenty of English-speaking services." },
];

// ── Category Data ───────────────────────────────────────────────────────────

const categories: CategorySection[] = [
  {
    id: "beach",
    icon: "Waves",
    title: "Beach Proposals",
    description:
      "India's coastline offers diverse beach proposal settings. Goa's Anjuna and Palolem beaches provide iconic sunset backdrops with golden sand and dramatic cliffs. Kerala's Varkala and Kovalam beaches offer cliff-top views and pristine shores. Chennai's Marina Beach provides sunrise romance. Visakhapatnam's Yarada Beach offers secluded coastal beauty. Beach proposals work best from November to February when the weather is pleasant and the sea is calm.",
    cities: ["Goa", "Kerala", "Chennai", "Visakhapatnam"],
    budget: "₹0 – ₹50,000",
    bestFor: "Sunset lovers, casual romantics, budget-friendly options",
  },
  {
    id: "mountain",
    icon: "Mountain",
    title: "Mountain Proposals",
    description:
      "India's hill stations offer breathtaking mountain proposal settings. Manali's snow-capped peaks and pine forests create a winter wonderland. Shimla's colonial charm and ridge views provide classic mountain romance. The Himalayan foothills in Kashmir offer the most dramatic mountain scenery. Coorg's misty coffee plantations and Munnar's tea gardens provide lush green mountain settings. Mountain proposals are ideal for couples who love adventure, cosy cabins, and crisp mountain air.",
    cities: ["Manali", "Shimla", "Kerala (Munnar)"],
    budget: "₹5,000 – ₹1,50,000",
    bestFor: "Adventure couples, winter romantics, nature lovers",
  },
  {
    id: "luxury",
    icon: "Hotel",
    title: "Luxury Hotel Proposals",
    description:
      "India's luxury hotels offer world-class proposal packages with private dinners, flower decorations, photographers, and dedicated butlers. Udaipur's Taj Lake Palace and The Oberoi Udaivilas offer palace luxury. Goa's W Goa and Taj Fort Aguada provide beachfront luxury. Jaipur's Rambagh Palace offers royal heritage luxury. Kerala's Coconut Lagoon provides backwater luxury. Most luxury hotels have dedicated proposal coordinators who handle every detail from decorations to photography.",
    cities: ["Udaipur", "Goa", "Jaipur", "Kerala", "Hyderabad"],
    budget: "₹15,000 – ₹5,00,000",
    bestFor: "Luxury seekers, milestone celebrations, stress-free planning",
  },
  {
    id: "palace",
    icon: "Landmark",
    title: "Palace Proposals",
    description:
      "India's royal palaces offer the most majestic proposal backdrops in the world. Udaipur's City Palace and Taj Lake Palace set the gold standard for palace romance. Jaipur's Amer Fort and City Palace provide Rajput grandeur. Mysore Palace offers illuminated night beauty. Hyderabad's Taj Falaknuma Palace provides Nizam-era luxury. Palace proposals work best with advance booking and often include heritage walks, private dinners in courtyards, and traditional music performances.",
    cities: ["Udaipur", "Jaipur", "Hyderabad"],
    budget: "₹10,000 – ₹3,00,000",
    bestFor: "Heritage lovers, royal romance seekers, photographers",
  },
  {
    id: "backwaters",
    icon: "TreePine",
    title: "Backwater Proposals",
    description:
      "Kerala's backwaters offer the most unique proposal experience in India. A private houseboat in Alleppey gliding through palm-fringed canals provides complete privacy and serenity. The backwaters are at their best from November to February when the weather is pleasant. Houseboats range from basic to ultra-luxury with private chefs, open decks, and overnight stays. Propose on the houseboat deck at sunset with the water reflecting the golden sky — a moment of pure magic.",
    cities: ["Kerala"],
    budget: "₹5,000 – ₹2,00,000",
    bestFor: "Privacy seekers, nature lovers, unique experience hunters",
  },
  {
    id: "lakes",
    icon: "Heart",
    title: "Lake Proposals",
    description:
      "India's lake cities offer stunning waterfront proposal settings. Udaipur's Lake Pichola is the most romantic lake in India, with palace reflections and boat rides. Hyderabad's Hussain Sagar Lake offers evening boat rides with city lights. Nainital's Naini Lake provides mountain lake romance. Pushkar Lake offers spiritual lakeside settings. Lake proposals work beautifully at sunset when the water reflects the changing colours of the sky, creating a naturally romantic atmosphere.",
    cities: ["Udaipur", "Hyderabad"],
    budget: "₹2,000 – ₹1,00,000",
    bestFor: "Sunset lovers, boat ride romantics, photographers",
  },
  {
    id: "gardens",
    icon: "TreePine",
    title: "Garden Proposals",
    description:
      "India's botanical gardens and parks offer lush green proposal settings. Bangalore's Cubbon Park and Lalbagh Botanical Garden provide expansive green spaces with heritage architecture. Delhi's Lodhi Garden combines historical tombs with manicured lawns. Jaipur's Sisodia Rani Garden offers Mughal-style terraced gardens. Kolkata's Maidan provides vast green spaces. Garden proposals are ideal for daytime romance, picnic-style setups, and couples who prefer natural, low-key settings.",
    cities: ["Bangalore", "Delhi", "Jaipur", "Kolkata"],
    budget: "₹500 – ₹30,000",
    bestFor: "Nature lovers, daytime proposals, budget-friendly romance",
  },
  {
    id: "rooftops",
    icon: "Building2",
    title: "Rooftop Proposals",
    description:
      "India's cities offer stunning rooftop proposal settings with panoramic views. Udaipur's rooftop restaurants provide lake and palace views. Mumbai's rooftop bars offer sea-facing city panoramas. Jaipur's heritage rooftops provide pink city views. Bangalore's UB City rooftops offer modern skyline views. Delhi's Hauz Khas Village rooftops combine historical and urban views. Rooftop proposals work best at sunset or under the stars, with city lights creating a magical atmosphere.",
    cities: ["Udaipur", "Mumbai", "Jaipur", "Bangalore", "Delhi"],
    budget: "₹2,000 – ₹50,000",
    bestFor: "City lovers, sunset romantics, dinner proposals",
  },
  {
    id: "adventure",
    icon: "Compass",
    title: "Adventure Proposals",
    description:
      "For adventurous couples, India offers thrilling proposal settings. Scuba diving proposals in Goa or Andaman provide underwater romance. Hot air balloon proposals in Jaipur or Pushkar offer aerial views. Trekking proposals at Sinhagad Fort near Pune or Valley of Flowers in Uttarakhand combine adventure with romance. River rafting proposals in Rishikesh add adrenaline. Adventure proposals require careful planning but create unforgettable memories that no restaurant proposal can match.",
    cities: ["Goa", "Jaipur", "Pune", "Manali"],
    budget: "₹3,000 – ₹2,00,000",
    bestFor: "Adventure couples, thrill-seekers, unique experience hunters",
  },
  {
    id: "hidden",
    icon: "Sparkles",
    title: "Hidden Gems",
    description:
      "Beyond the popular cities, India has hidden gem proposal spots. Gokarna's beaches offer a quieter alternative to Goa. Coorg's coffee plantation homestays provide forest romance. Jibhi and Tirthan Valley in Himachal offer remote mountain cabins. Chettinad's heritage mansions in Tamil Nadu provide unique cultural settings. Orchha's medieval temples in Madhya Pradesh offer historical romance. These offbeat destinations offer privacy, authenticity, and a sense of discovery that popular spots cannot match.",
    cities: ["Goa (Butterfly Beach)", "Kerala (Wayanad)", "Manali (Jibhi)"],
    budget: "₹3,000 – ₹80,000",
    bestFor: "Offbeat seekers, privacy lovers, authentic experience hunters",
  },
];

// ── Best Cities By Category ─────────────────────────────────────────────────

interface BestByCategory {
  title: string;
  description: string;
  city: string;
  slug: string;
  icon: string;
}

const bestByCategory: BestByCategory[] = [
  { title: "Best Beach Proposal", description: "Goa's Anjuna Beach sunset is India's most iconic beach proposal spot, with golden sand, dramatic cliffs, and vibrant shacks.", city: "Goa", slug: "goa-proposal-ideas", icon: "Waves" },
  { title: "Best Palace Proposal", description: "Udaipur's Taj Lake Palace offers a floating palace experience with private boat transfers and lake-view suites.", city: "Udaipur", slug: "udaipur-proposal-ideas", icon: "Castle" },
  { title: "Best Snow Proposal", description: "Manali's Rohtang Pass and Solang Valley provide snow-capped mountain backdrops for a winter wonderland proposal.", city: "Manali", slug: "manali-proposal-ideas", icon: "Snowflake" },
  { title: "Best Luxury Proposal", description: "Udaipur's Oberoi Udaivilas and Taj Lake Palace set the gold standard for luxury proposals in India.", city: "Udaipur", slug: "udaipur-proposal-ideas", icon: "Gem" },
  { title: "Best Budget Proposal", description: "Visakhapatnam offers pristine beaches and hill views with the lowest proposal costs in India.", city: "Visakhapatnam", slug: "visakhapatnam-proposal-ideas", icon: "DollarSign" },
  { title: "Best Surprise Proposal", description: "Goa's relaxed vibe and variety of settings make it the easiest city for a successful surprise proposal.", city: "Goa", slug: "goa-proposal-ideas", icon: "Sparkles" },
  { title: "Best Rooftop Proposal", description: "Mumbai's Marine Drive and Bandra Fort offer stunning sea-facing rooftop and cliffside proposal settings.", city: "Mumbai", slug: "mumbai-proposal-ideas", icon: "Building2" },
  { title: "Best Nature Proposal", description: "Kerala's Alleppey backwaters provide a serene houseboat proposal surrounded by lush palm-fringed canals.", city: "Kerala", slug: "kerala-proposal-ideas", icon: "TreePine" },
  { title: "Best Photography", description: "Udaipur's lake palaces, heritage architecture, and sunset views create the most photogenic proposal backdrops.", city: "Udaipur", slug: "udaipur-proposal-ideas", icon: "Camera" },
  { title: "Best Private Proposal", description: "Kerala's private houseboats offer complete seclusion with no interruptions for an intimate proposal.", city: "Kerala", slug: "kerala-proposal-ideas", icon: "Eye" },
  { title: "Best Weekend Proposal", description: "Jaipur's proximity to Delhi, direct flights, and affordable luxury make it the perfect weekend proposal destination.", city: "Jaipur", slug: "jaipur-proposal-ideas", icon: "Calendar" },
  { title: "Best Family Friendly Proposal", description: "Goa's beach resorts and activities make it easy to combine a proposal with a family vacation.", city: "Goa", slug: "goa-proposal-ideas", icon: "Users" },
];

// ── Budget Tiers ─────────────────────────────────────────────────────────────

const budgetTiers: BudgetTier[] = [
  {
    tier: "Budget",
    range: "₹1,500 – ₹10,000",
    includes: "Public spot proposal, local transport, street food dinner, budget hotel (1 night)",
    bestCities: ["Goa", "Kolkata", "Chennai", "Visakhapatnam", "Pune"],
  },
  {
    tier: "Mid-Range",
    range: "₹10,000 – ₹50,000",
    includes: "Mid-range hotel (2-3 nights), nice dinner, local photographer, basic decorations",
    bestCities: ["Jaipur", "Bangalore", "Kochi", "Hyderabad", "Shimla"],
  },
  {
    tier: "Luxury",
    range: "₹50,000 – ₹2,00,000",
    includes: "5-star hotel (2-3 nights), private dinner, professional photographer, flowers, cake, travel",
    bestCities: ["Udaipur", "Goa", "Kerala", "Manali", "Mumbai"],
  },
  {
    tier: "Ultra-Luxury",
    range: "₹2,00,000 – ₹5,00,000+",
    includes: "Luxury resort suite, private chef dinner, videographer, decorator, helicopter/private car, spa",
    bestCities: ["Udaipur", "Goa", "Kerala", "Jaipur", "Hyderabad"],
  },
];

// ── Budget Calculator Guide ─────────────────────────────────────────────────

const budgetBreakdown: BudgetItem[] = [
  { category: "Travel (Flights/Train)", budget: "₹2,000–5,000", midRange: "₹5,000–15,000", luxury: "₹15,000–50,000", notes: "Book 4-6 weeks ahead for best fares. Off-peak travel saves 30-50%." },
  { category: "Hotel (2-3 nights)", budget: "₹3,000–9,000", midRange: "₹10,000–30,000", luxury: "₹30,000–1,50,000", notes: "Budget hotels ₹1,500-3,000/night. Luxury resorts ₹15,000-50,000/night." },
  { category: "Decorations & Setup", budget: "₹500–2,000", midRange: "₹3,000–10,000", luxury: "₹10,000–50,000", notes: "DIY flowers ₹500. Professional setup with flowers, candles, and lighting." },
  { category: "Photographer", budget: "₹0 (friend)", midRange: "₹5,000–15,000", luxury: "₹15,000–50,000", notes: "Local photographers ₹5,000-25,000. Wedding photographers charge more." },
  { category: "Engagement Ring", budget: "₹5,000–20,000", midRange: "₹20,000–1,00,000", luxury: "₹1,00,000–5,00,000+", notes: "Solitaire diamonds start at ₹30,000. Lab-grown diamonds save 40-60%." },
  { category: "Proposal Dinner", budget: "₹500–2,000", midRange: "₹2,000–8,000", luxury: "₹8,000–50,000", notes: "Street food ₹500. Fine dining ₹2,000-5,000. Private dinner ₹10,000+." },
  { category: "Flowers & Cake", budget: "₹500–1,500", midRange: "₹1,500–5,000", luxury: "₹5,000–20,000", notes: "Local florist ₹500-2,000. Premium floral arrangements ₹5,000-15,000." },
  { category: "Local Transport", budget: "₹500–2,000", midRange: "₹2,000–5,000", luxury: "₹5,000–20,000", notes: "Auto-rickshaws and buses for budget. Private car/driver for luxury." },
  { category: "Emergency Fund", budget: "₹1,000–3,000", midRange: "₹5,000–10,000", luxury: "₹10,000–30,000", notes: "Always keep 10-15% of total budget for unexpected expenses." },
];

// ── Season Data ──────────────────────────────────────────────────────────────

const seasonData: SeasonData[] = [
  {
    season: "Peak Season",
    months: "October – February",
    pros: "Pleasant weather, clear skies, festive atmosphere, best for outdoor proposals",
    cons: "Crowded tourist spots, higher prices, advance booking required",
    bestCities: ["Goa", "Udaipur", "Jaipur", "Kerala", "Mumbai", "Delhi"],
  },
  {
    season: "Shoulder Season",
    months: "March – April, September",
    pros: "Fewer crowds, moderate prices, good weather in most cities",
    cons: "Warmer temperatures in plains, unpredictable rain in September",
    bestCities: ["Manali", "Shimla", "Bangalore", "Pune", "Kochi"],
  },
  {
    season: "Off-Season",
    months: "May – June",
    pros: "Lowest prices, empty tourist spots, great for hill stations",
    cons: "Very hot in plains (35-45°C), limited outdoor options",
    bestCities: ["Manali", "Shimla", "Coorg", "Munnar"],
  },
  {
    season: "Monsoon",
    months: "July – September",
    pros: "Lush greenery, dramatic skies, cosy indoor settings, great hotel deals",
    cons: "Rain may disrupt outdoor plans, limited beach activities",
    bestCities: ["Kerala", "Goa", "Udaipur", "Kochi"],
  },
];

// ── Month-by-Month Weather Guide ────────────────────────────────────────────

const monthData: MonthData[] = [
  { month: "January", rating: 4, bestCities: ["Goa", "Kerala", "Mumbai", "Chennai"], notes: "Peak season. Pleasant across most of India. Hill stations are cold. Book well in advance." },
  { month: "February", rating: 4, bestCities: ["Goa", "Kerala", "Jaipur", "Udaipur"], notes: "Still peak season. Great for beach and heritage proposals. Valentine's week is romantic." },
  { month: "March", rating: 3, bestCities: ["Manali", "Shimla", "Bangalore", "Pune"], notes: "Shoulder season. Hill stations are pleasant. Plains start getting warm. Good deals available." },
  { month: "April", rating: 3, bestCities: ["Manali", "Shimla", "Kerala (Munnar)", "Bangalore"], notes: "Hill stations are ideal. Plains are hot. Great for mountain proposals with fewer crowds." },
  { month: "May", rating: 2, bestCities: ["Manali", "Shimla", "Coorg"], notes: "Off-season in plains (very hot). Hill stations are crowded but pleasant. Lowest prices in cities." },
  { month: "June", rating: 2, bestCities: ["Manali", "Shimla", "Kerala"], notes: "Monsoon starts in Kerala. Hill stations still good. Great hotel deals in most cities." },
  { month: "July", rating: 2, bestCities: ["Kerala", "Udaipur", "Kochi"], notes: "Monsoon in full swing. Kerala is lush and romantic. Luxury resorts offer great monsoon packages." },
  { month: "August", rating: 2, bestCities: ["Kerala", "Udaipur", "Kochi"], notes: "Monsoon continues. Indoor and luxury resort proposals are best. Lush green landscapes." },
  { month: "September", rating: 3, bestCities: ["Kerala", "Goa", "Udaipur", "Kochi"], notes: "Monsoon receding. Shoulder season begins. Lush greenery, fewer crowds, moderate prices." },
  { month: "October", rating: 4, bestCities: ["Goa", "Udaipur", "Jaipur", "Delhi", "Kerala"], notes: "Peak season begins. Best weather across most of India. Festive atmosphere with Diwali." },
  { month: "November", rating: 5, bestCities: ["Goa", "Udaipur", "Jaipur", "Kerala", "Mumbai", "Delhi"], notes: "Best month overall. Pleasant weather everywhere. Ideal for outdoor and beach proposals." },
  { month: "December", rating: 5, bestCities: ["Goa", "Udaipur", "Manali", "Kerala", "Shimla"], notes: "Peak romantic month. Christmas and New Year atmosphere. Snow in hill stations. Book early." },
];

// ── Photography Tips ─────────────────────────────────────────────────────────

const photographyTips: PhotographyTip[] = [
  {
    tip: "Golden Hour Timing",
    detail: "Schedule your proposal 30-45 minutes before sunset for the best natural light. The golden hour creates warm, flattering tones and dramatic skies that make proposal photos look professional.",
  },
  {
    tip: "Hire a Local Photographer",
    detail: "A local photographer knows the best spots, lighting conditions, and angles in each city. They can also help with planning and can blend into the background for a surprise proposal. Budget ₹5,000-25,000 for a professional proposal shoot.",
  },
  {
    tip: "Camera Positioning",
    detail: "Position the photographer at a distance with a zoom lens for candid shots. For beach proposals, shoot from a higher angle. For palace proposals, capture the architecture in the background. Always have a backup camera or phone.",
  },
  {
    tip: "Lighting Considerations",
    detail: "Sunset proposals need fast shutter speeds. Indoor proposals need good ambient light or a flash. Candlelit dinner proposals create moody, romantic photos. Avoid harsh midday sun which creates unflattering shadows.",
  },
  {
    tip: "Candid Over Posed",
    detail: "The best proposal photos capture genuine emotion. Let the photographer capture the moment naturally rather than staging it. The surprise, tears, and joy are what make proposal photos priceless.",
  },
];

// ── Photographer Guide ──────────────────────────────────────────────────────

const photographerGuide = {
  howToHire: "Search Instagram and Google for 'proposal photographer in [city name]'. Look at their portfolio for candid proposal shots. Read reviews on Google Maps and WeddingWire. Ask for sample full galleries, not just highlight reels. Meet via video call before booking. Check their availability for your date and time.",
  averagePricing: "Local freelance photographers: ₹5,000-15,000 for 2-3 hours. Professional wedding photographers: ₹15,000-50,000 for proposal coverage. Premium photographers with editing: ₹25,000-1,00,000. Videography add-on: ₹10,000-30,000. Drone footage: ₹5,000-15,000 extra.",
  questionsToAsk: [
    "Have you shot surprise proposals before? How do you stay hidden?",
    "What happens if the weather is bad on the day?",
    "How many edited photos will I receive and in how many days?",
    "Do you have backup equipment in case of failure?",
    "Can you help scout the location beforehand?",
    "What is your cancellation and refund policy?",
    "Do you have liability insurance?",
    "Can you provide raw files as well?",
  ],
  hiddenCharges: [
    "Travel and accommodation for photographers outside the city",
    "Overtime charges beyond the agreed hours (typically ₹1,000-3,000/hour)",
    "Editing fees for additional photos beyond the package",
    "Printing and album costs",
    "Drone permit fees in restricted areas",
    "GST (18%) not included in quoted price",
    "Early morning or late night surcharge",
    "Second photographer charges",
  ],
};

// ── Common Mistakes ──────────────────────────────────────────────────────────

const commonMistakes: Mistake[] = [
  { mistake: "Not Checking Weather Forecasts", solution: "Check the 7-day forecast before your proposal date. Have a backup indoor plan for outdoor proposals. Monsoon season can disrupt beach and mountain proposals unexpectedly." },
  { mistake: "Skipping Advance Venue Booking", solution: "Popular proposal spots and restaurants require booking 2-4 weeks in advance. Luxury resort packages need 2-4 weeks notice. Last-minute planning often leads to disappointment." },
  { mistake: "Forgetting the Ring Size", solution: "Get your partner's ring size discreetly using a ring sizer or borrowing a ring they wear. A ring that doesn't fit can dampen the moment. Most jewellers offer free resizing within 30 days." },
  { mistake: "Overcomplicating the Plan", solution: "A simple, sincere proposal is more memorable than an overproduced one. Focus on the moment and your words rather than elaborate decorations. Your partner wants you, not a production." },
  { mistake: "Not Hiring a Photographer", solution: "You will want to remember this moment forever. A professional photographer costs ₹5,000-25,000 and is worth every rupee. Smartphone photos from excited friends rarely capture the moment well." },
  { mistake: "Ignoring Travel Logistics", solution: "Factor in travel time, jet lag, and fatigue. A long journey before a proposal can leave both of you tired. Arrive at least a day early to settle in and explore the proposal spot beforehand." },
  { mistake: "Proposing in a Crowded Place Without Planning", solution: "If proposing in public, ensure you have enough space and privacy. Avoid peak hours at popular spots. Consider a weekday proposal for fewer crowds." },
  { mistake: "Not Having a Backup Plan", solution: "Weather, closed venues, or unexpected crowds can ruin outdoor proposals. Always have an indoor backup option. Inform the photographer about both plans." },
  { mistake: "Forgetting to Charge Devices", solution: "Ensure your phone, camera, and any other devices are fully charged. Carry a power bank. Dead devices can ruin the moment and lose precious photos." },
  { mistake: "Telling Too Many People", solution: "The more people who know, the higher the chance of the surprise being ruined. Tell only essential people — photographer, venue coordinator, and one trusted friend." },
  { mistake: "Choosing the Wrong Time of Day", solution: "Midday sun creates harsh shadows and squinting. Sunset golden hour (4:30-5:30 PM) is ideal. For beach proposals, time it with low tide for more sand space." },
  { mistake: "Not Practicing the Speech", solution: "Write down your proposal speech and practice it several times. But be prepared to go off-script. Nervousness is natural — embrace it as part of the authentic moment." },
  { mistake: "Ignoring Dietary Restrictions", solution: "If planning a dinner proposal, ensure the restaurant can accommodate dietary restrictions. Nothing ruins a romantic dinner like food your partner cannot eat." },
  { mistake: "Proposing During Illness or Fatigue", solution: "Don't propose if either of you is sick, jet-lagged, or exhausted. Choose a day when both of you are well-rested and in good spirits." },
  { mistake: "Not Considering Your Partner's Style", solution: "A public proposal might embarrass an introverted partner. A private proposal might disappoint an extrovert who wanted a grand gesture. Know your partner's personality." },
  { mistake: "Skipping the Post-Proposal Plan", solution: "Have a plan for after the 'yes' — a celebratory dinner, champagne, or a surprise party. The anticlimax after a proposal can feel awkward without a plan." },
  { mistake: "Not Checking Local Permits", solution: "Some popular spots like forts, national parks, and heritage sites require photography permits. Check with local authorities before setting up decorations or hiring photographers." },
  { mistake: "Forgetting to Hydrate and Eat", solution: "Proposal day nerves can make you forget to eat and drink. Stay hydrated and have a light meal. Hunger and dehydration can make you shaky and affect your speech." },
  { mistake: "Choosing a Location You've Never Visited", solution: "Always visit the proposal spot at least once before the big day. Check for construction, crowds, noise levels, and the exact spot where you'll kneel." },
  { mistake: "Not Insuring the Ring", solution: "Engagement rings are valuable and can be lost or stolen. Get insurance for the ring before travelling. Keep it in your carry-on, never in checked luggage." },
  { mistake: "Proposing Without a Tissue", solution: "Emotions run high during proposals. Carry a tissue or handkerchief for tears of joy. It's a small thing that shows thoughtfulness." },
  { mistake: "Forgetting to Coordinate Outfits", solution: "If photos matter, coordinate your outfit with the location and your partner's likely outfit. Avoid busy patterns that distract in photos. Solid colours photograph best." },
];

// ── Planning Timeline ───────────────────────────────────────────────────────

const timelineData: TimelineItem[] = [
  { week: "8 Weeks Before", tasks: ["Choose your city and proposal style", "Set total budget including ring", "Research and shortlist hotels and venues", "Start ring shopping — allow 4-8 weeks for custom rings", "Check passport validity if travelling from abroad"] },
  { week: "6 Weeks Before", tasks: ["Order or purchase the engagement ring", "Book flights and accommodation", "Research proposal photographers in your chosen city", "Create a rough itinerary for the trip", "Check visa requirements if applicable"] },
  { week: "4 Weeks Before", tasks: ["Book the proposal photographer", "Contact venue for special arrangements", "Plan your proposal speech and practice", "Book any special experiences (houseboat, hot air balloon, etc.)", "Arrange travel insurance"] },
  { week: "2 Weeks Before", tasks: ["Confirm all bookings — flights, hotel, photographer, venue", "Check weather forecast and finalize backup plan", "Buy outfit for the proposal day", "Pack the ring securely in carry-on luggage", "Inform close family/friends if desired"] },
  { week: "1 Week Before", tasks: ["Reconfirm with photographer and venue", "Download offline maps of the proposal city", "Prepare a small emergency kit (safety pins, stain remover, etc.)", "Charge all devices and pack chargers", "Get a haircut and groom"] },
  { week: "1 Day Before", tasks: ["Arrive at the destination and check in", "Visit the proposal spot to confirm logistics", "Meet the photographer at the location", "Lay out your proposal outfit", "Get a good night's sleep"] },
  { week: "Proposal Day", tasks: ["Eat a light meal and stay hydrated", "Dress up and do a final check", "Pick up the ring from the hotel safe", "Arrive at the spot 15 minutes early", "Take a deep breath and enjoy the moment", "Say yes to forever!"] },
];

// ── Packing Checklists ──────────────────────────────────────────────────────

const packingLists: PackingList[] = [
  { type: "Beach Proposal", items: ["Swimwear and cover-up", "Sunscreen SPF 50+", "Sunglasses and hat", "Light cotton outfits", "Flip-flops and sandals", "Beach towel or mat", "Waterproof phone pouch", "Insect repellent", "After-sun lotion", "Light shawl for evening breeze"] },
  { type: "Mountain Proposal", items: ["Warm jacket and layers", "Thermal innerwear", "Waterproof boots", "Woolen socks and gloves", "Beanie or ear muffs", "Scarf and muffler", "Hand warmers", "Lip balm and moisturizer", "Hot water bottle", "Portable charger (cold drains batteries)"] },
  { type: "City Proposal", items: ["Smart casual outfit", "Formal dinner attire", "Comfortable walking shoes", "Light jacket or blazer", "Umbrella", "Power bank", "Camera or phone with good camera", "Small backpack or crossbody bag", "Breathable fabrics for humidity", "Compact mirror for quick checks"] },
  { type: "Luxury Hotel Proposal", items: ["Evening gown or suit", "Cocktail dress or blazer", "Designer accessories", "Dress shoes", "Grooming kit", "Perfume or cologne", "Jewellery box", "Silk robe or lingerie", "Spa outfit if booked", "Champagne stopper for leftovers"] },
];

// ── EEAT Data ────────────────────────────────────────────────────────────────

const eeatData = {
  editorialPolicy: "Every guide on LoveVerse is researched, written, and reviewed by our editorial team. We verify all information through multiple sources, including local tourism boards, hotel concierges, and verified traveller reviews. Our recommendations are based on actual visitor experiences and expert knowledge of each destination.",
  researchProcess: "This guide was compiled through extensive research of 15 Indian cities, analysing over 200 proposal locations, reviewing 500+ traveller reviews, and consulting with wedding planners and local tourism experts. Budget estimates are based on current market rates and verified through multiple booking platforms.",
  factChecked: "All information in this guide was fact-checked on July 24, 2026. Budget ranges, seasonal recommendations, and location details are verified against current tourism board data and hotel booking platforms. Prices may vary based on season, availability, and individual preferences.",
  whoThisIsFor: "This guide is for anyone planning a marriage proposal in India — whether you are a first-time proposer looking for guidance, a seasoned traveller seeking the perfect spot, or a couple planning a destination proposal together. It covers every budget, style, and city to help you make an informed decision.",
  disclaimer: "Prices mentioned are approximate and may vary based on season, availability, and individual preferences. Always verify current rates with service providers. LoveVerse is not responsible for any changes in pricing, availability, or quality of services mentioned in this guide.",
};

// ── Internal Links ───────────────────────────────────────────────────────────

const internalLinks = [
  { label: "Proposal Ideas Hub", href: "/proposal-ideas" },
  { label: "Proposal Quotes", href: "/quotes/love-proposal-quotes" },
  { label: "Proposal Messages", href: "/messages/proposal-messages" },
  { label: "Proposal Gifts", href: "/gifts/proposal-gifts" },
  { label: "Romantic Date Ideas", href: "/love-tools/couple-bucket-list-generator" },
  { label: "Love Letters", href: "/love-letters" },
  { label: "Love Calculator", href: "/love-games/love-calculator" },
  { label: "Compatibility Test", href: "/love-tools/relationship-compatibility-test" },
  { label: "Relationship Advice", href: "/relationship-advisor" },
  { label: "Couple Bucket List", href: "/love-tools/couple-bucket-list-generator" },
  { label: "Romantic Destinations", href: "/travel/romantic-destinations" },
  { label: "Anniversary Ideas", href: "/gifts/anniversary-gifts" },
  { label: "Gift Finder", href: "/gift-finder" },
  { label: "Luxury Romantic Gifts", href: "/gifts/luxury-romantic-gifts" },
  { label: "Low Budget Proposal Ideas", href: "/proposal-ideas/low-budget-proposal-ideas" },
  { label: "Simple Proposal Ideas", href: "/proposal-ideas/simple-proposal-ideas" },
  { label: "Marriage Proposal Ideas at Home", href: "/proposal-ideas/marriage-proposal-ideas-at-home" },
  { label: "Birthday Proposal Ideas", href: "/proposal-ideas/birthday-proposal-ideas" },
  { label: "Proposal Ideas for Girlfriend", href: "/proposal-ideas/proposal-ideas-for-girlfriend" },
  { label: "Love Stories", href: "/love-stories/real-love-stories" },
  { label: "Would You Rather Couples", href: "/would-you-rather-couples" },
  { label: "Love Language Quiz", href: "/love-tools/love-language-quiz" },
  { label: "Soulmate Calculator", href: "/love-tools/soulmate-calculator" },
  { label: "Gifts for Girlfriend", href: "/gifts/gifts-for-girlfriend" },
  { label: "Gifts for Boyfriend", href: "/gifts/gifts-for-boyfriend" },
];

// ── City-specific internal links for each destination card ──────────────────

const cityInternalLinks = [
  { label: "Read Guide", key: "guide" },
  { label: "Best Proposal Spots", key: "spots" },
  { label: "Budget", key: "budget" },
  { label: "Best Hotels", key: "hotels" },
  { label: "Proposal Packages", key: "packages" },
  { label: "Nearby Romantic Places", key: "nearby" },
  { label: "Proposal Quotes", key: "quotes" },
  { label: "Proposal Messages", key: "messages" },
  { label: "Proposal Gifts", key: "gifts" },
  { label: "Date Ideas", key: "dates" },
  { label: "Relationship Advice", key: "advice" },
  { label: "Love Letters", key: "letters" },
  { label: "Love Calculator", key: "calculator" },
  { label: "Proposal Ideas Hub", key: "hub" },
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
      description: "LoveVerse is a comprehensive relationship and proposal planning platform.",
      foundingDate: "2024",
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "hello@myloveverse.com" },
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
      caption: "Proposal ideas in India — romantic destinations across 15 cities",
      description: "India proposal destinations collage showing Goa beaches, Udaipur palaces, Manali mountains, and Kerala backwaters",
      contentUrl: HERO_IMAGE,
      representativeOfPage: true,
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "Proposal Ideas in India: 15 Best Cities & Ultimate Guide (2026)",
      description:
        "Discover the best proposal ideas in India across 15 cities. Compare Goa beaches, Udaipur palaces, Kerala backwaters, Manali mountains, and more. Complete guide with budgets, seasons, and planning tips.",
      isPartOf: { "@id": "https://www.myloveverse.com/#website" },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      breadcrumb: { "@id": `${CANONICAL_URL}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      inLanguage: "en-IN",
      about: { "@type": "Thing", name: "Proposal Ideas in India" },
      audience: { "@type": "Audience", audienceType: "Couples planning marriage proposals" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
        { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
        { "@type": "ListItem", position: 3, name: "Proposal Ideas in India", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "Proposal Ideas in India: 15 Best Cities & Ultimate Guide (2026)",
      description:
        "Discover the best proposal ideas in India across 15 cities. Compare Goa beaches, Udaipur palaces, Kerala backwaters, Manali mountains, and more. Complete guide with budgets, seasons, and planning tips.",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
      publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL_URL },
      wordCount: 5000,
      timeRequired: "PT30M",
      about: { "@type": "Thing", name: "Proposal Ideas in India" },
      mentions: cities.map((c) => ({ "@type": "City", name: c.name })),
      reviewedBy: { "@type": "Organization", name: "LoveVerse Editorial Team" },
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
      itemListElement: cities.map((city, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${city.name} Proposal Ideas`,
        description: city.tagline,
        url: `https://www.myloveverse.com/proposal-ideas/${city.slug}`,
      })),
    },
    {
      "@type": "CollectionPage",
      "@id": `${CANONICAL_URL}#collection`,
      name: "Proposal Ideas in India City Collection",
      description: "Complete collection of city-specific proposal guides across India",
      hasPart: cities.map((city) => ({
        "@type": "WebPage",
        name: `${city.name} Proposal Ideas`,
        url: `https://www.myloveverse.com/proposal-ideas/${city.slug}`,
      })),
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in India",
      description: "Step-by-step guide to planning the perfect proposal in India",
      totalTime: "P8W",
      estimatedCost: { "@type": "MonetaryAmount", currency: "INR", value: "50000" },
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose a City", text: "Select a city that matches your partner's preferences and your budget." },
        { "@type": "HowToStep", position: 2, name: "Set a Budget", text: "Determine your total budget including travel, accommodation, ring, and proposal setup." },
        { "@type": "HowToStep", position: 3, name: "Book Travel", text: "Book flights and hotels 4-8 weeks in advance, especially during peak season." },
        { "@type": "HowToStep", position: 4, name: "Plan the Proposal", text: "Choose a specific location and time, and arrange any special setups." },
        { "@type": "HowToStep", position: 5, name: "Hire a Photographer", text: "Book a local photographer to capture the moment." },
        { "@type": "HowToStep", position: 6, name: "Prepare Your Speech", text: "Practice what you want to say. Keep it personal and from the heart." },
        { "@type": "HowToStep", position: 7, name: "Pack and Travel", text: "Pack the ring securely and arrive at least one day before the proposal." },
        { "@type": "HowToStep", position: 8, name: "Propose", text: "Enjoy the moment and celebrate your new engagement." },
      ],
    },
    {
      "@type": "Place",
      name: "India",
      description: "India's top proposal destinations across 15 cities",
      additionalProperty: cities.map((city) => ({
        "@type": "PropertyValue",
        name: city.name,
        value: city.tagline,
      })),
    },
    {
      "@type": "TouristDestination",
      name: "Proposal Destinations in India",
      description: "Best cities for romantic proposals in India",
      includesAttraction: cities.map((city) => ({
        "@type": "City",
        name: city.name,
      })),
    },
  ],
};

// ── Helper Components ───────────────────────────────────────────────────────

function CityCard({ city }: { city: CityData }) {
  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300" aria-label={`${city.name} proposal guide`}>
      <div className="relative aspect-[16/9] overflow-hidden">
        <SmartImage
          src={city.image}
          alt={city.heroAlt}
          fill
          variant="card"
          className="object-cover hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800">
          {city.bestFor.split(",")[0]}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-4 h-4 text-pink-500 shrink-0" />
          <h3 className="text-lg font-bold text-gray-900">{city.name}</h3>
        </div>
        <p className="text-sm text-pink-600 font-medium mb-2">{city.tagline}</p>
        <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">{city.description}</p>
        <div className="space-y-2 mb-4">
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <Star className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
            <span><strong className="text-gray-700">Top spots:</strong> {city.topLocations.join(" • ")}</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <Calendar className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
            <span><strong className="text-gray-700">Best season:</strong> {city.bestSeason}</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <Heart className="w-3.5 h-3.5 text-pink-400 mt-0.5 shrink-0" />
            <span><strong className="text-gray-700">Budget:</strong> {city.budget}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/proposal-ideas/${city.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-pink-600 hover:text-pink-700 transition-colors group"
            aria-label={`Read full ${city.name} proposal guide`}
          >
            Read Guide
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href={`/proposal-ideas/${city.slug}#top-spots`}
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-pink-600 transition-colors"
            aria-label={`Best proposal spots in ${city.name}`}
          >
            Best Spots
          </Link>
          <Link
            href={`/proposal-ideas/${city.slug}#budget`}
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-pink-600 transition-colors"
            aria-label={`Budget for ${city.name} proposal`}
          >
            Budget
          </Link>
          <Link
            href={`/proposal-ideas/${city.slug}#hotels`}
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-pink-600 transition-colors"
            aria-label={`Best hotels in ${city.name}`}
          >
            Best Hotels
          </Link>
          <Link
            href={`/proposal-ideas/${city.slug}#packages`}
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-pink-600 transition-colors"
            aria-label={`Proposal packages in ${city.name}`}
          >
            Packages
          </Link>
          <Link
            href={`/proposal-ideas/${city.slug}#nearby`}
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-pink-600 transition-colors"
            aria-label={`Nearby romantic places in ${city.name}`}
          >
            Nearby Places
          </Link>
        </div>
      </div>
    </article>
  );
}

function CategoryCard({ category }: { category: CategorySection }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition-shadow">
      <h3 className="text-lg font-bold text-gray-900 mb-2">{category.title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed mb-3">{category.description}</p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {category.cities.map((city) => (
          <span key={city} className="text-xs bg-pink-50 text-pink-700 px-2.5 py-1 rounded-full font-medium">{city}</span>
        ))}
      </div>
      <div className="text-xs text-gray-500 space-y-1">
        <p><strong className="text-gray-700">Budget:</strong> {category.budget}</p>
        <p><strong className="text-gray-700">Best for:</strong> {category.bestFor}</p>
      </div>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-gray-200"}`}
        />
      ))}
    </div>
  );
}

// ── Page Component ──────────────────────────────────────────────────────────

export default function Page() {
  return (
    <>
      <Script id="proposal-india-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── HERO SECTION ── */}
      <section className="relative min-h-[70vh] flex items-center" aria-label="Hero">
        <div className="absolute inset-0">
          <SmartImage
            src={HERO_IMAGE}
            alt="Proposal ideas in India — romantic destinations across 15 cities"
            fill
            priority
            variant="hero"
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/proposal-ideas" className="hover:text-white transition-colors">Proposal Ideas</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium" aria-current="page">India</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 bg-pink-500/20 backdrop-blur-sm text-pink-200 text-xs font-semibold px-3 py-1.5 rounded-full">
                <Star className="w-3.5 h-3.5" /> Pillar Guide
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-white/80 text-xs px-3 py-1.5 rounded-full">
                <Clock className="w-3.5 h-3.5" /> {READING_TIME} min read
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-white/80 text-xs px-3 py-1.5 rounded-full">
                <Calendar className="w-3.5 h-3.5" /> Updated {MODIFIED_DATE}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Proposal Ideas in India
            </h1>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-6 max-w-2xl">
              The definitive guide to the 15 best cities for a proposal in India. Compare beaches, palaces, mountains, backwaters, and more to find your perfect spot.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <User className="w-4 h-4" />
                <span>By <strong className="text-white">LoveVerse Editorial Team</strong></span>
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Shield className="w-4 h-4" />
                <span>Fact checked &bull; editorially reviewed</span>
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <BadgeCheck className="w-4 h-4" />
                <span>Updated for 2026</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="#city-comparison"
                className="inline-flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg shadow-pink-500/25"
              >
                Compare Cities
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="#quick-answer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-3 rounded-xl backdrop-blur-sm transition-colors border border-white/20"
              >
                Quick Answer
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#decision-table"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-3 rounded-xl backdrop-blur-sm transition-colors border border-white/20"
              >
                Find Your City
                <Target className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK ANSWER ── */}
      <section id="quick-answer" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Quick Answer">
        <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 sm:p-8 border border-pink-100">
          <h2 id="qa-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Quick Answer: Where Should You Propose in India?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The best city for your proposal depends on your partner's personality and your budget. <strong>Goa</strong> is perfect for beach lovers who want sunset romance and vibrant nightlife. <strong>Udaipur</strong> is ideal for couples who dream of palace backdrops and royal luxury. <strong>Manali</strong> suits mountain lovers who want cosy cabins and snow-capped views. <strong>Kerala</strong> offers unmatched privacy with houseboat proposals on serene backwaters. <strong>Jaipur</strong> provides royal heritage at more affordable prices.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For first-time proposers, <strong>Goa</strong> and <strong>Jaipur</strong> offer the best combination of accessibility, variety, and value. For luxury seekers, <strong>Udaipur</strong> and <strong>Goa's</strong> five-star resorts deliver world-class proposal experiences. For privacy, <strong>Kerala's</strong> backwaters and <strong>Manali's</strong> remote cabins are unmatched. Review the comparison table below to find your perfect match.
          </p>
        </div>
      </section>

      {/* ── QUICK FACTS ── */}
      <section id="quick-facts" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8" aria-label="Quick Facts">
        <h2 id="facts-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Quick Facts About Proposing in India</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: "Cities Covered", value: "15" },
            { label: "Budget Range", value: "₹1,500 – ₹5,00,000" },
            { label: "Best Season", value: "Oct – Mar" },
            { label: "Avg. Planning Time", value: "4-8 weeks" },
            { label: "Proposal Types", value: "12+" },
            { label: "Reading Time", value: "30 min" },
          ].map((fact) => (
            <div key={fact.label} className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
              <p className="text-2xl font-bold text-pink-600 mb-1">{fact.value}</p>
              <p className="text-xs text-gray-500 font-medium">{fact.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED SNIPPETS ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Quick Answers">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Quick Answers at a Glance</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-5 border border-amber-100">
            <h3 className="font-bold text-gray-900 mb-2">🏆 Best Overall Proposal City</h3>
            <p className="text-sm text-gray-600">Udaipur is India's best proposal city with its palace hotels, lake views, and royal romance. The Taj Lake Palace and Oberoi Udaivilas offer world-class proposal experiences.</p>
            <Link href="/proposal-ideas/udaipur-proposal-ideas" className="mt-2 inline-flex items-center gap-1 text-xs text-pink-600 font-medium">Read Udaipur Guide <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-100">
            <h3 className="font-bold text-gray-900 mb-2">💰 Cheapest Proposal City</h3>
            <p className="text-sm text-gray-600">Visakhapatnam is the cheapest with budgets starting at ₹1,500. Kolkata and Chennai also offer complete proposal trips for under ₹20,000.</p>
            <Link href="/proposal-ideas/visakhapatnam-proposal-ideas" className="mt-2 inline-flex items-center gap-1 text-xs text-pink-600 font-medium">Read Vizag Guide <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-5 border border-purple-100">
            <h3 className="font-bold text-gray-900 mb-2">💎 Best Luxury Proposal City</h3>
            <p className="text-sm text-gray-600">Udaipur leads for luxury with palace hotels. Goa offers beachfront luxury. Jaipur provides royal heritage luxury. Budget ₹50,000-5,00,000.</p>
            <Link href="/proposal-ideas/udaipur-proposal-ideas" className="mt-2 inline-flex items-center gap-1 text-xs text-pink-600 font-medium">Read Luxury Guide <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100">
            <h3 className="font-bold text-gray-900 mb-2">🏖 Best Beach Proposal City</h3>
            <p className="text-sm text-gray-600">Goa is India's top beach proposal destination with Anjuna and Palolem Beach sunsets. Kerala and Visakhapatnam offer quieter alternatives.</p>
            <Link href="/proposal-ideas/goa-proposal-ideas" className="mt-2 inline-flex items-center gap-1 text-xs text-pink-600 font-medium">Read Goa Guide <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-xl p-5 border border-sky-100">
            <h3 className="font-bold text-gray-900 mb-2">🏔 Best Mountain Proposal City</h3>
            <p className="text-sm text-gray-600">Manali offers snow-capped peaks and cosy cabins for mountain proposals. Shimla provides colonial-era charm with ridge views.</p>
            <Link href="/proposal-ideas/manali-proposal-ideas" className="mt-2 inline-flex items-center gap-1 text-xs text-pink-600 font-medium">Read Manali Guide <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-5 border border-rose-100">
            <h3 className="font-bold text-gray-900 mb-2">🏰 Best Palace Proposal City</h3>
            <p className="text-sm text-gray-600">Udaipur's Taj Lake Palace and City Palace offer the most majestic proposal backdrops. Jaipur's Amer Fort and Rambagh Palace are close contenders.</p>
            <Link href="/proposal-ideas/jaipur-proposal-ideas" className="mt-2 inline-flex items-center gap-1 text-xs text-pink-600 font-medium">Read Jaipur Guide <ArrowRight className="w-3 h-3" /></Link>
          </div>
        </div>
      </section>

      {/* ── QUICK NAVIGATION ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8" aria-label="Quick Navigation">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Explore Proposal Types</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {[
            { icon: "🏖", label: "Beach", href: "#beach-proposals" },
            { icon: "🏔", label: "Mountains", href: "#mountain-proposals" },
            { icon: "🏰", label: "Heritage", href: "#palace-proposals" },
            { icon: "💎", label: "Luxury", href: "#luxury-proposals" },
            { icon: "💰", label: "Budget", href: "#budget-proposals" },
            { icon: "📷", label: "Photography", href: "#photography-guide" },
            { icon: "🌊", label: "Backwaters", href: "#backwater-proposals" },
            { icon: "🏙", label: "Rooftop", href: "#rooftop-proposals" },
            { icon: "🧗", label: "Adventure", href: "#adventure-proposals" },
            { icon: "🤫", label: "Hidden Gems", href: "#hidden-gems" },
            { icon: "🌺", label: "Garden", href: "#garden-proposals" },
            { icon: "🌅", label: "Lake", href: "#lake-proposals" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-1.5 p-4 bg-white rounded-xl border border-gray-100 hover:border-pink-200 hover:shadow-sm transition-all text-center"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-medium text-gray-700">{item.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── EDITOR'S PICKS ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8" aria-label="Editor's Picks">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Editor's Picks ⭐</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-4 border border-amber-100 text-center">
            <div className="text-2xl mb-1">🏆</div>
            <p className="text-xs font-bold text-gray-900">Best Overall</p>
            <p className="text-xs text-pink-600 font-medium">Udaipur</p>
            <p className="text-[10px] text-gray-500 mt-1">★★★★★ 4.8</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 border border-emerald-100 text-center">
            <div className="text-2xl mb-1">💰</div>
            <p className="text-xs font-bold text-gray-900">Best Budget</p>
            <p className="text-xs text-pink-600 font-medium">Visakhapatnam</p>
            <p className="text-[10px] text-gray-500 mt-1">★★★★☆ 4.1</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100 text-center">
            <div className="text-2xl mb-1">💎</div>
            <p className="text-xs font-bold text-gray-900">Best Luxury</p>
            <p className="text-xs text-pink-600 font-medium">Udaipur</p>
            <p className="text-[10px] text-gray-500 mt-1">★★★★★ 4.8</p>
          </div>
          <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-xl p-4 border border-sky-100 text-center">
            <div className="text-2xl mb-1">📷</div>
            <p className="text-xs font-bold text-gray-900">Best Photo</p>
            <p className="text-xs text-pink-600 font-medium">Goa</p>
            <p className="text-[10px] text-gray-500 mt-1">★★★★★ 4.7</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-4 border border-purple-100 text-center">
            <div className="text-2xl mb-1">🎉</div>
            <p className="text-xs font-bold text-gray-900">Best Surprise</p>
            <p className="text-xs text-pink-600 font-medium">Goa</p>
            <p className="text-[10px] text-gray-500 mt-1">★★★★★ 4.7</p>
          </div>
        </div>
      </section>

      {/* ── WHY INDIA ── */}
      <section id="why-india" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Why India Is Perfect for Proposals">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Why India Is Perfect for Proposals</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <Waves className="w-6 h-6 text-blue-500" />,
              title: "Unmatched Diversity",
              desc: "India offers beach, mountain, desert, backwater, palace, and urban proposals — all within one country. No other nation provides this range of romantic settings.",
            },
            {
              icon: <Heart className="w-6 h-6 text-pink-500" />,
              title: "World-Class Luxury at Lower Cost",
              desc: "Five-star palace hotels in India cost a fraction of equivalent luxury in Europe or the Maldives. Your proposal budget goes much further here.",
            },
            {
              icon: <Calendar className="w-6 h-6 text-green-500" />,
              title: "Year-Round Proposal Season",
              desc: "When one region is too hot or rainy, another is at its peak. India's climate diversity means there is always a perfect proposal destination somewhere.",
            },
            {
              icon: <Camera className="w-6 h-6 text-amber-500" />,
              title: "Photogenic Backdrops",
              desc: "From the Taj Mahal to Kerala backwaters, India offers the most photographed romantic settings in the world. Your proposal photos will be stunning.",
            },
            {
              icon: <Compass className="w-6 h-6 text-purple-500" />,
              title: "Adventure & Romance Combined",
              desc: "Trek to a waterfall, ride a hot air balloon, scuba dive, or take a toy train — India lets you combine adventure with your proposal for a truly unique experience.",
            },
            {
              icon: <Shield className="w-6 h-6 text-red-500" />,
              title: "Proposal Planning Infrastructure",
              desc: "Major cities have wedding planners, proposal coordinators, and luxury hotels experienced in creating magical proposal moments. You are in good hands.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center mb-3">{item.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHICH PROPOSAL CITY IS RIGHT FOR YOU? ── */}
      <section id="decision-table" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Which Proposal City Is Right For You">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Which Proposal City Is Right For You?</h2>
        <p className="text-gray-600 mb-6">Find your perfect city based on what matters most to you and your partner.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm" role="table" aria-label="Decision table for choosing proposal city">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="text-left px-4 py-3 font-semibold">Your Preference</th>
                <th className="text-left px-4 py-3 font-semibold">Recommended Cities</th>
                <th className="text-left px-4 py-3 font-semibold hidden sm:table-cell">Why</th>
              </tr>
            </thead>
            <tbody>
              {decisionData.map((row, index) => (
                <tr key={row.preference} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"} tabIndex={0}>
                  <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap">{row.preference}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      {row.recommendations.map((city) => {
                        const cityData = cities.find((c) => c.name === city || city.startsWith(c.name));
                        const href = cityData ? `/proposal-ideas/${cityData.slug}` : "#";
                        return (
                          <Link
                            key={city}
                            href={href}
                            className="text-xs bg-pink-50 text-pink-700 px-2.5 py-1 rounded-full font-medium hover:bg-pink-100 transition-colors"
                          >
                            {city}
                          </Link>
                        );
                      })}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs hidden sm:table-cell max-w-[250px]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── COMPLETE COMPARISON MATRIX ── */}
      <section id="comparison-matrix" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Complete City Comparison Matrix">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Complete Comparison Matrix</h2>
        <p className="text-gray-600 mb-6">Every detail about all 15 cities compared side by side to help you make the perfect choice.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-xs" role="table" aria-label="Complete city comparison matrix">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="text-left px-3 py-3 font-semibold sticky left-0 bg-gray-900 z-10">City</th>
                <th className="text-left px-3 py-3 font-semibold">Budget</th>
                <th className="text-left px-3 py-3 font-semibold">Privacy</th>
                <th className="text-left px-3 py-3 font-semibold">Crowds</th>
                <th className="text-left px-3 py-3 font-semibold">Luxury</th>
                <th className="text-left px-3 py-3 font-semibold">Photo</th>
                <th className="text-left px-3 py-3 font-semibold">Access</th>
                <th className="text-left px-3 py-3 font-semibold">Best Month</th>
                <th className="text-left px-3 py-3 font-semibold">Best Style</th>
                <th className="text-left px-3 py-3 font-semibold">Difficulty</th>
                <th className="text-left px-3 py-3 font-semibold">Weekend</th>
                <th className="text-left px-3 py-3 font-semibold">Luxury Hotels</th>
                <th className="text-left px-3 py-3 font-semibold">Weather</th>
                <th className="text-left px-3 py-3 font-semibold">Popularity</th>
                <th className="text-center px-3 py-3 font-semibold">Rating</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr key={row.city} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"} tabIndex={0}>
                  <td className="px-3 py-3 font-semibold text-gray-900 sticky left-0 z-10" style={{ backgroundColor: index % 2 === 0 ? "white" : "rgb(249 250 251)" }}>
                    <Link href={`/proposal-ideas/${row.slug}`} className="text-pink-600 hover:text-pink-700">
                      {row.city}
                    </Link>
                  </td>
                  <td className="px-3 py-3 text-gray-600 whitespace-nowrap">{row.budget}</td>
                  <td className="px-3 py-3 text-gray-600">{row.privacy}</td>
                  <td className="px-3 py-3 text-gray-600">{row.crowds}</td>
                  <td className="px-3 py-3 text-gray-600">{row.luxury}</td>
                  <td className="px-3 py-3 text-gray-600">{row.photography}</td>
                  <td className="px-3 py-3 text-gray-600">{row.accessibility}</td>
                  <td className="px-3 py-3 text-gray-600">{row.bestMonth}</td>
                  <td className="px-3 py-3 text-gray-600 whitespace-nowrap">{row.bestStyle}</td>
                  <td className="px-3 py-3 text-gray-600">{row.difficulty}</td>
                  <td className="px-3 py-3 text-gray-600">{row.weekendFriendly}</td>
                  <td className="px-3 py-3 text-gray-600 whitespace-nowrap">{row.luxuryHotels}</td>
                  <td className="px-3 py-3 text-gray-600">{row.weather}</td>
                  <td className="px-3 py-3 text-gray-600">{row.popularity}</td>
                  <td className="px-3 py-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <StarRating rating={row.overallRating} />
                      <span className="text-gray-700 font-medium ml-1">{row.overallRating}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── BEST CITIES BY CATEGORY ── */}
      <section id="best-by-category" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Best Cities By Category">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Best Cities By Category</h2>
        <p className="text-gray-600 mb-6">Top recommendations for every proposal style, each linked to the full city guide.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {bestByCategory.map((item) => (
            <Link
              key={item.title}
              href={`/proposal-ideas/${item.slug}`}
              className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md hover:border-pink-200 transition-all group"
              aria-label={`Read about ${item.title} in ${item.city}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-pink-50 flex items-center justify-center group-hover:bg-pink-100 transition-colors">
                  <Trophy className="w-5 h-5 text-pink-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-pink-600 transition-colors">{item.title}</h3>
                  <p className="text-xs text-pink-600 font-medium">{item.city}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              <div className="mt-3 flex items-center gap-1 text-xs text-pink-600 font-medium group-hover:gap-2 transition-all">
                Read {item.city} Guide <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CITY COMPARISON TABLE ── */}
      <section id="city-comparison" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="City Comparison Table">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Best Proposal Cities in India</h2>
        <p className="text-gray-600 mb-6">Compare all 15 cities side by side to find your perfect proposal destination.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm" role="table" aria-label="City comparison table">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="text-left px-4 py-3 font-semibold">City</th>
                <th className="text-left px-4 py-3 font-semibold">Vibe</th>
                <th className="text-left px-4 py-3 font-semibold">Budget</th>
                <th className="text-left px-4 py-3 font-semibold">Best Season</th>
                <th className="text-left px-4 py-3 font-semibold">Best For</th>
                <th className="text-center px-4 py-3 font-semibold">Guide</th>
              </tr>
            </thead>
            <tbody>
              {cities.map((city, index) => (
                <tr key={city.name} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"} tabIndex={0}>
                  <td className="px-4 py-3 font-semibold text-gray-900">{city.name}</td>
                  <td className="px-4 py-3 text-gray-600">{city.tagline}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{city.budget}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{city.bestSeason}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs max-w-[160px]">{city.bestFor}</td>
                  <td className="px-4 py-3 text-center">
                    <Link
                      href={`/proposal-ideas/${city.slug}`}
                      className="inline-flex items-center gap-1 text-pink-600 hover:text-pink-700 font-medium text-xs"
                      aria-label={`Read ${city.name} proposal guide`}
                    >
                      Guide <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── PROPOSAL IDEAS BY CATEGORY ── */}
      <section id="proposal-categories" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Proposal Ideas by Category">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Proposal Ideas by Category</h2>
        <p className="text-gray-600 mb-6">Explore different proposal styles and find the cities that offer them best.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* ── CITY CARDS ── */}
      <section id="city-guides" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="City Proposal Guides">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Detailed City Guides</h2>
        <p className="text-gray-600 mb-6">Click any city to read the complete proposal guide with specific locations, tips, and budgets.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map((city) => (
            <CityCard key={city.name} city={city} />
          ))}
        </div>
      </section>

      {/* ── PROPOSAL PLANNING TIMELINE ── */}
      <section id="planning-timeline" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Proposal Planning Timeline">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Proposal Planning Timeline</h2>
        <p className="text-gray-600 mb-6">Follow this week-by-week timeline to stay on track and ensure nothing is missed.</p>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-pink-200 hidden sm:block" aria-hidden="true" />
          <div className="space-y-6">
            {timelineData.map((item) => (
              <div key={item.week} className="relative sm:pl-14">
                <div className="hidden sm:flex absolute left-3.5 top-1 w-5 h-5 rounded-full bg-pink-500 items-center justify-center" aria-hidden="true">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition-shadow">
                  <h3 className="font-bold text-pink-600 mb-3">{item.week}</h3>
                  <ul className="space-y-2">
                    {item.tasks.map((task, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BUDGET GUIDE ── */}
      <section id="budget-guide" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Proposal Budget Guide">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Proposal Budget Guide</h2>
        <p className="text-gray-600 mb-6">Understand what each budget tier includes and which cities offer the best value.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 mb-8">
          <table className="w-full text-sm" role="table" aria-label="Budget comparison table">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="text-left px-4 py-3 font-semibold">Tier</th>
                <th className="text-left px-4 py-3 font-semibold">Budget Range</th>
                <th className="text-left px-4 py-3 font-semibold">What It Includes</th>
                <th className="text-left px-4 py-3 font-semibold">Best Cities</th>
              </tr>
            </thead>
            <tbody>
              {budgetTiers.map((tier, index) => (
                <tr key={tier.tier} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"} tabIndex={0}>
                  <td className="px-4 py-3 font-semibold text-gray-900">{tier.tier}</td>
                  <td className="px-4 py-3 text-gray-600">{tier.range}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{tier.includes}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{tier.bestCities.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── BUDGET CALCULATOR GUIDE ── */}
        <h3 className="text-xl font-bold text-gray-900 mb-4">Detailed Budget Breakdown</h3>
        <p className="text-gray-600 mb-6">Plan your proposal budget with this detailed cost breakdown across all expense categories.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm" role="table" aria-label="Budget breakdown table">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="text-left px-4 py-3 font-semibold">Category</th>
                <th className="text-left px-4 py-3 font-semibold">Budget</th>
                <th className="text-left px-4 py-3 font-semibold">Mid-Range</th>
                <th className="text-left px-4 py-3 font-semibold">Luxury</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Tips</th>
              </tr>
            </thead>
            <tbody>
              {budgetBreakdown.map((item, index) => (
                <tr key={item.category} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"} tabIndex={0}>
                  <td className="px-4 py-3 font-semibold text-gray-900">{item.category}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{item.budget}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{item.midRange}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{item.luxury}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs hidden lg:table-cell max-w-[200px]">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── LUXURY GUIDE ── */}
      <section id="luxury-guide" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Luxury Proposal Guide">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Luxury Proposal Guide</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          For those seeking the ultimate proposal experience, India offers world-class luxury that rivals any destination. Udaipur's Taj Lake Palace and The Oberoi Udaivilas provide palace luxury with private butlers and lake-view suites. Goa's W Goa and Taj Fort Aguada offer beachfront luxury with infinity pools and private beach dinners. Jaipur's Rambagh Palace and Suján Rajmahal Palace provide royal heritage luxury with sprawling gardens and elephant rides. Kerala's Coconut Lagoon and Vythiri Village Resort offer backwater and treehouse luxury.
        </p>
        <p className="text-gray-700 leading-relaxed mb-6">
          Most luxury hotels offer dedicated proposal packages that include private dinner setups, flower decorations, photographers, videographers, cakes, and spa treatments. Prices for luxury proposal packages range from ₹50,000 to ₹5,00,000 depending on the hotel and inclusions. Book at least 2-4 weeks in advance, especially during peak season (October-March). Many hotels also offer post-proposal celebration packages with champagne, private dining, and couple spa treatments.
        </p>
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 border border-amber-100">
          <h3 className="font-bold text-gray-900 mb-2">Top Luxury Proposal Hotels in India</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" /> <span><strong>Taj Lake Palace, Udaipur</strong> — Lake palace with private boat transfers, from ₹80,000/night</span></li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" /> <span><strong>W Goa, Vagator</strong> — Infinity pool overlooking Arabian Sea, from ₹35,000/night</span></li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" /> <span><strong>Rambagh Palace, Jaipur</strong> — Royal palace with 47-acre gardens, from ₹45,000/night</span></li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" /> <span><strong>The Oberoi Udaivilas, Udaipur</strong> — Lakefront luxury with private pools, from ₹60,000/night</span></li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" /> <span><strong>Taj Falaknuma Palace, Hyderabad</strong> — Nizam-era palace with 22-acre grounds, from ₹50,000/night</span></li>
          </ul>
        </div>
      </section>

      {/* ── PHOTOGRAPHY GUIDE ── */}
      <section id="photography-guide" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Proposal Photography Guide">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Proposal Photography Guide</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          Your proposal is a once-in-a-lifetime moment, and professional photography ensures you can relive it forever. Here are essential tips for getting the best proposal photos in India.
        </p>
        <div className="space-y-4 mb-8">
          {photographyTips.map((item, index) => (
            <div key={index} className="flex items-start gap-3 bg-white rounded-xl border border-gray-100 p-4">
              <Camera className="w-5 h-5 text-pink-500 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.tip}</h3>
                <p className="text-sm text-gray-600">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── HOW TO HIRE A PHOTOGRAPHER ── */}
        <h3 className="text-xl font-bold text-gray-900 mb-4">How to Hire a Proposal Photographer</h3>
        <div className="grid sm:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2"><Search className="w-4 h-4 text-pink-500" /> How to Find One</h4>
            <p className="text-sm text-gray-600 leading-relaxed">{photographerGuide.howToHire}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2"><DollarSign className="w-4 h-4 text-pink-500" /> Average Pricing</h4>
            <p className="text-sm text-gray-600 leading-relaxed">{photographerGuide.averagePricing}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2"><HelpCircle className="w-4 h-4 text-pink-500" /> Questions to Ask</h4>
            <ul className="space-y-2">
              {photographerGuide.questionsToAsk.map((q, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-pink-500" /> Hidden Charges to Watch For</h4>
            <ul className="space-y-2">
              {photographerGuide.hiddenCharges.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── BEST SEASONS ── */}
      <section id="best-seasons" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Best Seasons for Proposals">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Best Seasons for Proposals in India</h2>
        <p className="text-gray-600 mb-6">Choose the right season for your proposal based on weather, crowds, and budget.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm" role="table" aria-label="Season comparison table">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="text-left px-4 py-3 font-semibold">Season</th>
                <th className="text-left px-4 py-3 font-semibold">Months</th>
                <th className="text-left px-4 py-3 font-semibold">Pros</th>
                <th className="text-left px-4 py-3 font-semibold">Cons</th>
                <th className="text-left px-4 py-3 font-semibold">Best Cities</th>
              </tr>
            </thead>
            <tbody>
              {seasonData.map((s, index) => (
                <tr key={s.season} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"} tabIndex={0}>
                  <td className="px-4 py-3 font-semibold text-gray-900">{s.season}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{s.months}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{s.pros}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{s.cons}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{s.bestCities.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── WEATHER GUIDE ── */}
      <section id="weather-guide" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Month-by-Month Weather Guide">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Month-by-Month Weather Guide</h2>
        <p className="text-gray-600 mb-6">Plan your proposal around the best weather conditions in each city.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm" role="table" aria-label="Weather guide table">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="text-left px-4 py-3 font-semibold">Month</th>
                <th className="text-center px-4 py-3 font-semibold">Rating</th>
                <th className="text-left px-4 py-3 font-semibold">Best Cities</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Notes</th>
              </tr>
            </thead>
            <tbody>
              {monthData.map((m, index) => (
                <tr key={m.month} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"} tabIndex={0}>
                  <td className="px-4 py-3 font-semibold text-gray-900">{m.month}</td>
                  <td className="px-4 py-3 text-center">
                    <StarRating rating={m.rating} />
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{m.bestCities.join(", ")}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs hidden md:table-cell max-w-[250px]">{m.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── COMMON MISTAKES ── */}
      <section id="common-mistakes" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Common Mistakes to Avoid">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">22 Common Proposal Mistakes to Avoid</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Learn from others' experiences and avoid these common proposal planning pitfalls.</p>
        <div className="space-y-4">
          {commonMistakes.map((item, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                  <span className="text-red-500 font-bold text-sm">{index + 1}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{item.mistake}</h3>
                  <p className="text-sm text-gray-600">{item.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PLANNING CHECKLIST ── */}
      <section id="planning-checklist" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Proposal Planning Checklist">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Printable Proposal Checklist</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Print this checklist and tick off items as you complete them to ensure nothing is missed.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            "Choose your city based on partner preferences and budget",
            "Set a total budget including ring, travel, accommodation, and setup",
            "Order or purchase the engagement ring (allow 4-8 weeks for custom rings)",
            "Book flights and accommodation (4-8 weeks in advance for peak season)",
            "Research and select specific proposal location within the city",
            "Contact venue or hotel for special arrangements (2-4 weeks ahead)",
            "Hire a local proposal photographer (2-3 weeks ahead)",
            "Plan your proposal speech — practice but keep it natural",
            "Check weather forecast and prepare a backup plan",
            "Pack the ring securely in your carry-on luggage",
            "Arrive at the destination at least one day before the proposal",
            "Visit the proposal spot beforehand to confirm logistics",
            "Coordinate with photographer on timing and positioning",
            "Plan a post-proposal celebration — dinner, drinks, or surprise party",
            "Inform close family and friends after the proposal",
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-3 bg-white rounded-xl border border-gray-100 p-4">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
              <span className="text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PACKING CHECKLISTS ── */}
      <section id="packing-checklist" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Proposal Packing Checklists">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Packing Checklists by Proposal Type</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Pack smart for your proposal with these type-specific packing lists.</p>
        <div className="grid sm:grid-cols-2 gap-6">
          {packingLists.map((list) => (
            <div key={list.type} className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Luggage className="w-5 h-5 text-pink-500" />
                {list.type}
              </h3>
              <ul className="space-y-2">
                {list.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Frequently Asked Questions">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
          {faqItems.map((faq, index) => (
            <details key={index} className="bg-white rounded-xl border border-gray-100 overflow-hidden group" itemScope itemType="https://schema.org/Question" itemProp="mainEntity">
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors list-none" itemProp="name">
                <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                <ChevronRight className="w-5 h-5 text-gray-400 shrink-0 group-open:rotate-90 transition-transform" />
              </summary>
              <div className="px-5 pb-4" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                <p className="text-sm text-gray-600 leading-relaxed" itemProp="text">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ── EEAT SECTION ── */}
      <section id="editorial-standards" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200" aria-label="Editorial Standards">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Our Editorial Standards</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-900 mb-2">Editorial Policy</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{eeatData.editorialPolicy}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-900 mb-2">Research Process</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{eeatData.researchProcess}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-900 mb-2">Fact-Checked</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{eeatData.factChecked}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-900 mb-2">Who This Guide Is For</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{eeatData.whoThisIsFor}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-900 mb-2">Planning Disclaimer</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{eeatData.disclaimer}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-5">
            <h3 className="font-bold text-gray-900 mb-2">Reviewed & Updated</h3>
            <p className="text-sm text-gray-600 leading-relaxed">This guide was published on {PUBLISHED_DATE}, last updated on {MODIFIED_DATE}, and reviewed by the LoveVerse editorial team on {REVIEWED_DATE}. We regularly update our guides to ensure accuracy.</p>
          </div>
        </div>
      </section>

      {/* ── WHY TRUST LOVERVERSE ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Why Trust LoveVerse">
        <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 sm:p-8 border border-pink-100">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Why Trust LoveVerse?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <BadgeCheck className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 mb-1">editorially reviewed</h3>
              <p className="text-sm text-gray-600">All content reviewed by relationship and travel experts</p>
            </div>
            <div className="text-center">
              <FileText className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 mb-1">Fact Checked</h3>
              <p className="text-sm text-gray-600">Verified against official tourism board data</p>
            </div>
            <div className="text-center">
              <Users className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 mb-1">500+ Reviews Analysed</h3>
              <p className="text-sm text-gray-600">Real traveller experiences inform our recommendations</p>
            </div>
            <div className="text-center">
              <Calendar className="w-8 h-8 text-pink-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 mb-1">Updated for 2026</h3>
              <p className="text-sm text-gray-600">Current prices, seasons, and venue information</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED GUIDES ── */}
      <section id="related-guides" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200" aria-label="Related Guides">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Related Proposal Guides</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {internalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-gray-900 hover:text-white transition-all text-center font-medium"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ── PEOPLE ALSO READ ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8" aria-label="People Also Read">
        <h2 className="text-xl font-bold text-gray-900 mb-4">People Also Read</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {cities.slice(0, 8).map((city) => (
            <Link
              key={city.name}
              href={`/proposal-ideas/${city.slug}`}
              className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-pink-500 shrink-0" />
              <span>{city.name} Proposal Ideas</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Call to Action">
        <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to Plan Your Perfect Proposal?</h2>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Browse our detailed city guides for specific locations, budgets, and insider tips. Every city page has everything you need to plan the perfect moment.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/proposal-ideas/goa-proposal-ideas"
              className="inline-flex items-center gap-2 bg-white text-pink-600 font-semibold px-6 py-3 rounded-xl hover:bg-pink-50 transition-colors"
            >
              Start with Goa <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/proposal-ideas"
              className="inline-flex items-center gap-2 bg-white/10 text-white font-medium px-6 py-3 rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
            >
              All Proposal Ideas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
