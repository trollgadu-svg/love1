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

const SLUG = "kochi-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-rajeshx8-17441031_hfzrcr.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 14;

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Best Kochi Proposal Ideas: 25 Romantic Places (2026)", // under 60 chars
  description:
    "Looking for the perfect place to propose in Kochi? Discover 25 romantic spots — beaches, backwaters, luxury hotels, Fort Kochi streets and sunset cruises with local planning advice.",
  keywords: [
    "Kochi proposal ideas",
    "best places to propose in Kochi",
    "romantic places in Kochi",
    "proposal places Kochi",
    "luxury proposal Kochi",
    "private proposal Kochi",
    "beach proposal Kochi",
    "sunset proposal Kochi",
    "backwater proposal Kochi",
    "proposal planner Kochi",
    "engagement proposal Kochi",
    "romantic date Kochi",
    "proposal ideas for girlfriend Kochi",
    "where to propose in Kochi",
    "best proposal location Kochi",
    "proposal spots Kochi",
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
    title: "Best Kochi Proposal Ideas: 25 Romantic Places (2026)",
    description:
      "Looking for the perfect place to propose in Kochi? Discover 25 romantic spots — beaches, backwaters, luxury hotels, Fort Kochi streets and sunset cruises with local planning advice.",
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
        alt: "Kochi proposal ideas — romantic sunset at Fort Kochi Chinese Fishing Nets with golden harbour views",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Kochi Proposal Ideas: 25 Romantic Places (2026)",
    description:
      "Looking for the perfect place to propose in Kochi? Discover 25 romantic spots — beaches, backwaters, luxury hotels, Fort Kochi streets and sunset cruises with local planning advice.",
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
    question: "What is the most romantic place to propose in Kochi?",
    answer:
      "Fort Kochi waterfront at sunset is widely considered the most romantic spot in Kochi, with the iconic Chinese Fishing Nets silhouetted against the golden sky. Marine Drive at night offers a stunning city-lit backdrop with the backwaters shimmering below. For a luxury proposal, the rooftop at Brunton Boatyard or the Taj Malabar Resort offer breathtaking harbour views. Cherai Beach provides a more relaxed, coastal setting with gentle waves and golden sand stretching into the horizon.",
  },
  {
    question: "Which place in Kochi offers the most privacy for a proposal?",
    answer:
      "Kumbalangi Fishing Village offers near-complete privacy with its quiet backwater channels and traditional Chinese fishing nets away from the tourist crowds. Puthenthode Beach near Cherai is a secluded stretch almost empty on weekdays. For complete privacy, book a private houseboat cruise through the Vembanad Lake backwaters or arrange a private dinner at Coconut Lagoon resort on the lake. The Kerala Folklore Museum courtyard is another surprisingly private heritage setting ideal for an intimate proposal.",
  },
  {
    question: "What is the best time of year to propose in Kochi?",
    answer:
      "November to February is the ideal season with pleasant temperatures (24-32°C), low humidity, and clear skies — perfect for outdoor proposals. December is especially magical with Kochi's festive lights and the Kochi-Muziris Biennale art exhibition adding cultural charm. March to May is hot and humid (28-36°C) — best for early morning or evening proposals on the water. June to September brings monsoon rains but transforms the backwaters into lush green paradise with dramatic skies and far fewer tourists.",
  },
  {
    question: "Can I propose on a budget in Kochi?",
    answer:
      "Absolutely. A sunset proposal at Fort Kochi's Chinese Fishing Nets or Marine Drive walkway costs nothing — just the ring and a heartfelt moment. Budget ₹500-2,000 for flowers and a small celebration at a beachfront shack on Cherai Beach. Many Fort Kochi cafés will arrange a special table at no extra cost if you inform them in advance. Budget hotels in Fort Kochi start at ₹1,500-3,000 per night. The city's public spaces, beaches, and heritage streets offer free or minimal entry fees.",
  },
  {
    question: "Which Kochi hotel offers the best proposal experience?",
    answer:
      "Brunton Boatyard in Fort Kochi offers the best luxury proposal experience with its stunning harbour views, colonial architecture, and dedicated romance packages. Taj Malabar Resort & Spa on Willingdon Island provides breathtaking backwater and sea views with a private jetty. The Zuri Kumarakom offers overwater villas with glass floors. Coconut Lagoon in Kumarakom provides heritage bungalows with backwater views. Always contact the hotel's concierge in advance to arrange proposal-specific services like flower decorations, private dining, and photography.",
  },
  {
    question: "What are the best sunset proposal spots in Kochi?",
    answer:
      "Fort Kochi waterfront is the undisputed king of Kochi sunsets — the Chinese Fishing Nets, the Vasco da Gama Square, and the harbour create a stunning golden panorama. Marine Drive's Rainbow Bridge offers a beautiful sunset over the backwaters. The rooftop of Brunton Boatyard provides an elevated harbour sunset view. Cherai Beach offers a classic beach sunset with the Arabian Sea stretching to the horizon. For a unique perspective, book a sunset cruise from the Fort Kochi jetty through the harbour and backwaters.",
  },
  {
    question: "Is Kochi or Goa better for a beach proposal?",
    answer:
      "Kochi offers a more culturally rich and diverse proposal experience compared to Goa. While Goa has more famous beaches, Kochi combines beach charm with heritage streets, backwater cruises, and colonial architecture. Kochi's Cherai Beach is cleaner and less commercialised than many Goan beaches. Kochi offers backwater houseboat proposals — something Goa cannot match. Kochi is better for couples seeking a culturally immersive, sophisticated proposal with diverse settings. Goa is better for pure beach party atmosphere and nightlife celebrations.",
  },
  {
    question: "What budget do I need for a Kochi proposal?",
    answer:
      "A basic proposal at a public waterfront or beach costs under ₹1,000. A mid-range proposal at a Fort Kochi café or restaurant with a special dinner costs ₹2,000-6,000. A luxury hotel proposal with a private dinner costs ₹8,000-35,000. A private houseboat sunset cruise costs ₹5,000-20,000. A full destination proposal with 3-4 days at a luxury resort could cost ₹35,000-1,50,000. The ring is additional in all cases. Kochi is generally more affordable than Mumbai or Bangalore for equivalent experiences.",
  },
  {
    question: "What are the best beach proposal spots in Kochi?",
    answer:
      "Cherai Beach is the most popular with golden sand, gentle waves, and a stunning view of the Vembanad Lake meeting the sea. Fort Kochi Beach offers a historic waterfront with Chinese Fishing Nets and the harbour. Puthenthode Beach is a secluded stretch near Cherai with minimal crowds — perfect for an intimate proposal. Kuzhuppilly Beach offers a pristine, less-visited coastal experience. Kumbalangi Beach near the fishing village offers a unique blend of coastal and backwater scenery with traditional fishing boats dotting the shoreline.",
  },
  {
    question: "Is a backwater proposal possible in Kochi?",
    answer:
      "Yes, Kochi is famous for its backwater proposals. A private houseboat cruise on Vembanad Lake is the ultimate romantic experience — you can propose on the deck as the sun sets over the palm-fringed waters. Kumarakom backwaters offer even more secluded options with luxury resorts like Coconut Lagoon and the Zuri Kumarakom. Kumbalangi fishing village offers traditional country boat rides through narrow canals lined with mangroves. Backwater proposals are best from November to February when the weather is most pleasant.",
  },
  {
    question: "What are some unique proposal ideas in Kochi?",
    answer:
      "A proposal at the Chinese Fishing Nets during sunset is uniquely Kochi — the historic harbour setting is unforgettable. A Kathakali dance performance followed by a proposal at a cultural centre blends romance with Kerala's rich tradition. A proposal inside the Mattancherry Dutch Palace or the Paradesi Synagogue offers a heritage setting steeped in history. A spice plantation tour near Munnar on a day trip from Kochi ends beautifully with a proposal amid cardamom and pepper vines. A sunrise proposal on a houseboat drifting through the misty backwaters is pure magic.",
  },
  {
    question: "How do I plan a proposal at Fort Kochi?",
    answer:
      "Visit on a weekday evening around 4:00-4:30 PM to explore the heritage streets and reach the Chinese Fishing Nets by sunset. The best proposal spot is on the waterfront promenade near the Vasco da Gama Square, with the nets silhouetted against the setting sun. Bring a small bouquet and hire a hidden photographer positioned across the water. After the proposal, walk to a nearby restaurant like Seagull or Fort House for a celebratory dinner. Avoid weekends when the area is most crowded with tourists and locals.",
  },
  {
    question: "What is the best time of day to propose in Kochi?",
    answer:
      "Sunset (5:30-6:30 PM in winter, 6:00-7:00 PM in summer) offers the most beautiful natural light and romantic atmosphere over the harbour and backwaters. Early morning (5:30-6:30 AM) at Cherai Beach or a houseboat offers peace and solitude with stunning sunrise views over the Arabian Sea. Late evening (7:00-9:00 PM) at a rooftop restaurant or Marine Drive walkway offers a sophisticated, city-lit ambiance. Avoid midday (11:00 AM-3:00 PM) when the sun is harsh and temperatures are highest.",
  },
  {
    question: "Are there any hidden gem proposal spots in Kochi?",
    answer:
      "Kumbalangi Fishing Village is a hidden backwater gem with traditional Chinese fishing nets and quiet canals — almost untouched by mass tourism. Puthenthode Beach near Cherai is a secluded shoreline with coconut palms and calm waters, rarely visited on weekdays. The David Hall Art Gallery & Café in Fort Kochi offers a peaceful courtyard setting surrounded by contemporary art. The Mangalavanam Bird Sanctuary offers a unique nature setting in the heart of the city. The Willingdon Island jetty area offers quiet harbour views away from the tourist crowds.",
  },
  {
    question: "What should I consider when proposing during Kochi's monsoon?",
    answer:
      "Monsoon (June-September) brings heavy but usually short-lived downpours, so always have a solid indoor backup plan. Luxury hotels with backwater views and indoor restaurants are ideal — the Brunton Boatyard, Taj Malabar, and Crowne Plaza offer excellent covered venues. The rain transforms the backwaters and surrounding greenery into a lush paradise, and tourist crowds drop significantly. Carry an umbrella and choose venues with covered walkways. The advantage is dramatically fewer tourists and hotel rates up to 60% off peak season prices.",
  },
  {
    question: "Can I arrange a photographer for a Kochi proposal?",
    answer:
      "Yes, many professional photographers in Kochi specialise in proposal and engagement photography. Hire a photographer who knows the best Fort Kochi sunset spots, backwater locations, and lighting conditions. A hidden photographer with a zoom lens (70-200mm) can capture the surprise moment without being noticed. Budget ₹5,000-15,000 for a professional proposal photography package. Many offer ring-holding services and can help coordinate the perfect moment. Book at least two weeks in advance, especially during peak season from November to February.",
  },
  {
    question: "What are the best post-proposal celebration options in Kochi?",
    answer:
      "Fort Kochi offers the best concentration of celebratory dining — from fine dining at Brunton Boatyard's History Restaurant to casual elegance at Seagull's rooftop. For a seafood celebration, book a table at Grand Pavilion or Oceanos. The Taj Malabar's Rice Boat restaurant offers a unique dining experience on a traditional rice barge. For a unique celebration, book a private dinner cruise on a houseboat through the harbour. For a quiet end to the evening, a late-night walk along Marine Drive is deeply romantic with the city lights reflecting on the water.",
  },
  {
    question: "Is Kochi safe for a surprise proposal?",
    answer:
      "Kochi is very safe for couples, especially at popular tourist spots, upscale venues, and heritage areas. The city has a relaxed, cosmopolitan atmosphere and a welcoming attitude toward couples. Fort Kochi, Marine Drive, and Cherai Beach have good security and are safe until late evening. For backwater proposals, stick with reputable houseboat operators registered with Kerala Tourism. Always keep your ring secure — use a zippered pocket or a dedicated ring box. Inform hotel or restaurant staff about your plan — they can help ensure everything goes smoothly.",
  },
];

// ── 25 Kochi Proposal Locations ────────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── BEACHES & WATERFRONT ──
  {
    title: "Fort Kochi Chinese Fishing Nets Sunset",
    location: "Fort Kochi Waterfront, Vasco da Gama Square, Kochi",
    category: "Beach",
    bestTime: "4:30-6:00 PM (Nov-Feb) / 5:00-6:30 PM (Mar-May)",
    budget: "Free entry; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Moderate — popular tourist spot",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "The Chinese Fishing Nets are Kochi's most iconic landmark — massive cantilevered fishing structures that have stood on the Fort Kochi shore for over 500 years. At sunset, the nets form dramatic silhouettes against the golden sky, with the harbour stretching out behind them. The waterfront promenade buzzes with energy as street performers, spice vendors, and couples gather to watch the day end. Proposing here, with centuries of maritime history as your backdrop, connects your love story to something timeless and grand.",
    planningTips: [
      "Visit on a weekday for fewer crowds and better photo opportunities",
      "The best spot is near the Vasco da Gama Square with nets framing the harbour",
      "Arrive 30 minutes before sunset for the perfect golden hour light",
      "Avoid weekends when the waterfront is most crowded with tourists",
    ],
    photoOps: "Chinese Fishing Nets silhouetted at sunset, harbour views, Fort Kochi waterfront, Vasco da Gama Square with golden light",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at Seagull Restaurant or Fort House Restaurant on the Fort Kochi waterfront",
    editorsPick: true,
  },
  {
    title: "Cherai Beach Golden Hour Proposal",
    location: "Cherai Beach, Vypin Island, 25 km from Kochi",
    category: "Beach",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,500",
    budgetLabel: "Low",
    privacy: "Moderate — popular weekend beach",
    crowd: "Weekdays: Low | Weekends: Medium-High",
    whyItWorks: "Cherai Beach is Kochi's finest coastal stretch — a long arc of golden sand where the Arabian Sea meets the Vembanad Lake. The beach is lined with coconut palms and dotted with traditional fishing boats, creating a quintessential Kerala coastline scene. The sunset views are spectacular, with the sun dipping into the sea while Chinese fishing boats drift by on the horizon. The northern end of the beach near the lake inlet is quieter and more private, offering an intimate setting with the sound of waves as your soundtrack.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The northern end near the lake inlet is the most private and photogenic spot",
      "Bring a picnic setup — there are good spots under the palm trees",
      "The beach has small shacks selling coconut water and snacks nearby",
    ],
    photoOps: "Golden sand with coconut palms, Arabian Sea sunset, traditional fishing boats, lake meeting sea panorama",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a beachfront shack or drive to Fort Kochi for restaurant dining",
    editorsPick: true,
  },
  {
    title: "Fort Kochi Beach Heritage Proposal",
    location: "Fort Kochi Beach, Fort Kochi, Kochi",
    category: "Beach",
    bestTime: "4:00-6:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Low — popular heritage beach",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Fort Kochi Beach is not just a beach — it's a living museum of Kochi's colonial past. The beachfront is lined with Portuguese, Dutch, and British-era buildings that have been beautifully restored into cafés, galleries, and hotels. The beach itself is a wide promenade where locals and tourists stroll, fly kites, and watch the ships enter the harbour. The contrast between the historic architecture and the natural beauty of the sea creates a uniquely romantic atmosphere that feels both sophisticated and relaxed.",
    planningTips: [
      "Visit on a weekday evening for a slightly quieter experience",
      "The area near the Bishop's House offers the most photogenic heritage backdrop",
      "Combine with a walk through the Fort Kochi heritage streets before proposing",
      "The beach gets busy on weekends — plan for a weekday for better privacy",
    ],
    photoOps: "Colonial architecture with sea backdrop, Chinese Fishing Nets, heritage buildings, harbour views",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a Fort Kochi café or restaurant like Kashi Art Café or Seagull",
  },
  {
    title: "Puthenthode Beach Private Cove",
    location: "Puthenthode Beach, Cherai, Vypin Island, Kochi",
    category: "Beach",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — secluded beach",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Puthenthode Beach is a hidden stretch of coastline near Cherai that most tourists never discover. The beach is accessed via a narrow path through coconut groves, and the seclusion is almost total on weekdays. The sand here is pristine, the water crystal clear, and the only sounds are the waves and the rustling palm fronds. This is Kochi's best-kept secret for couples seeking a private, intimate proposal setting away from the crowds. The sense of discovering your own private paradise adds immeasurably to the moment.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The best spot is in the centre of the cove where the palms frame the beach",
      "Bring your own water and snacks — there are no facilities",
      "The approach road is unpaved — drive carefully in a regular car",
    ],
    photoOps: "Secluded cove with coconut palms, pristine golden sand, crystal-clear water, private paradise setting",
    difficulty: "Easy",
    nearbyCelebration: "Drive to nearby Cherai beach shacks or Fort Kochi for dinner",
  },
  {
    title: "Kuzhuppilly Beach Sunset Proposal",
    location: "Kuzhuppilly Beach, Vypin Island, 30 km from Kochi",
    category: "Beach",
    bestTime: "4:00-5:30 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — less visited beach",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Kuzhuppilly Beach is a pristine stretch of coastline that remains remarkably undeveloped compared to Cherai. The beach stretches for kilometres with hardly a soul in sight on weekdays. The sand is fine and golden, the water gentle, and the coconut palm backdrop quintessentially Kerala. Fishing boats dot the shoreline, and the sunsets are spectacular with the Arabian Sea stretching to the horizon. This is the perfect spot for couples who want a beach proposal that feels private, natural, and uncommercialised.",
    planningTips: [
      "Visit on a weekday for near-complete seclusion",
      "The best spot is where the beach curves — offering the longest views",
      "Bring a picnic — there are no commercial establishments nearby",
      "The road to Kuzhuppilly is good — easily accessible by car or taxi",
    ],
    photoOps: "Endless golden sand, coconut palm-lined coast, fishing boats at sunset, pristine Arabian Sea views",
    difficulty: "Easy",
    nearbyCelebration: "Drive to Fort Kochi or Cherai for dinner",
  },

  // ── BACKWATERS & CRUISES ──
  {
    title: "Private Houseboat Sunset Cruise",
    location: "Departing from Fort Kochi Jetty or Marine Drive, Kochi",
    category: "Backwater",
    bestTime: "4:00-6:30 PM",
    budget: "₹5,000-20,000 for private charter",
    budgetLabel: "Medium-High",
    privacy: "Very High (private charter)",
    crowd: "Private — just the two of you",
    whyItWorks: "A private houseboat cruise through the Kochi backwaters is one of the most romantic experiences Kerala offers. Traditional kettuvallam houseboats glide through palm-fringed canals and open waters of Vembanad Lake, offering ever-changing views of village life, coconut groves, and water birds. The sunset from the deck of a private houseboat — with the golden light reflecting on the water, the breeze in your hair, and the only sounds being water lapping and birds calling — creates a proposal moment that feels like it belongs in a film.",
    planningTips: [
      "Book a private houseboat for maximum romance — avoid shared cruises",
      "The sunset cruise (4:00-6:30 PM) offers the best light and atmosphere",
      "Ask the operator to arrange flowers, cake, and decorations on board",
      "Some luxury houseboats offer candlelit dinner packages — book in advance",
    ],
    photoOps: "Traditional houseboat on backwaters, palm-fringed canals, sunset over Vembanad Lake, village life along the banks",
    difficulty: "Easy",
    nearbyCelebration: "Already on the houseboat — celebrate with dinner on board as you cruise back",
    editorsPick: true,
  },
  {
    title: "Kumarakom Backwater Luxury Proposal",
    location: "Kumarakom, Kottayam District, 40 km from Kochi",
    category: "Backwater",
    bestTime: "4:00-6:00 PM",
    budget: "₹8,000-35,000 for resort dinner setup",
    budgetLabel: "High",
    privacy: "Very High (luxury resort setting)",
    crowd: "Private resort setting",
    whyItWorks: "Kumarakom is the crown jewel of Kerala's backwaters — a serene region of lagoons, canals, and waterways set against the backdrop of Vembanad Lake. The luxury resorts here — Coconut Lagoon, The Zuri Kumarakom, and Aveda Kumarakom — offer overwater villas, private dinner platforms on the lake, and Ayurvedic spa experiences. The Kumarakom Bird Sanctuary nearby adds to the natural beauty. Proposing here, surrounded by pristine backwaters and luxury, is the ultimate romantic gesture for couples who love nature and sophistication.",
    planningTips: [
      "Book a luxury resort with backwater-facing rooms at least 3-4 weeks ahead",
      "The best proposal spot is a private dinner platform on the lake",
      "Combine with an Ayurvedic couple spa treatment for a full romantic experience",
      "The Kumarakom Bird Sanctuary is best visited early morning before the proposal",
    ],
    photoOps: "Overwater villa with backwater views, private dinner platform on the lake, bird sanctuary, palm-fringed canals at sunset",
    difficulty: "Easy",
    nearbyCelebration: "Already at the resort — private dinner on the lake or at the resort restaurant",
    editorsPick: true,
  },
  {
    title: "Kumbalangi Fishing Village Backwater",
    location: "Kumbalangi, 12 km from Kochi",
    category: "Backwater",
    bestTime: "4:00-5:30 PM or 6:00-7:00 AM",
    budget: "₹1,000-3,000 for country boat; setup under ₹1,000",
    budgetLabel: "Low-Medium",
    privacy: "Very High — quiet village setting",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Kumbalangi is India's first model tourism village — a fishing community that offers an authentic glimpse into Kerala's backwater life. Unlike the commercial houseboats of Kumarakom, Kumbalangi offers traditional country boat rides through narrow canals lined with mangroves, coconut palms, and Chinese fishing nets. The village is peaceful, the people friendly, and the setting feels raw and real. Proposing here, with traditional fishing boats drifting by and egrets wading in the shallows, feels deeply connected to the land and its culture.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "Take a guided country boat tour through the canals for the best experience",
      "The best proposal spot is on a canal bridge at sunset with nets in the background",
      "Combine with a visit to the Chinese fishing nets and mangrove boardwalk",
    ],
    photoOps: "Traditional country boats on narrow canals, Chinese fishing nets, mangroves at sunset, village life along the waterways",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a homestay or drive back to Fort Kochi for restaurant dining",
  },
  {
    title: "Vembanad Lake Sunset Houseboat",
    location: "Vembanad Lake, Kumarakom, 40 km from Kochi",
    category: "Backwater",
    bestTime: "3:30-6:00 PM",
    budget: "₹6,000-18,000 for private houseboat",
    budgetLabel: "Medium-High",
    privacy: "Very High (private charter)",
    crowd: "Private — just the two of you",
    whyItWorks: "Vembanad Lake is India's largest lake and the heart of the Kerala backwater experience. A private houseboat on this vast, serene lake offers unparalleled privacy and natural beauty. The lake stretches as far as the eye can see, fringed with coconut palms and dotted with traditional fishing boats. The sunset here is spectacular — the sky turns orange and pink, reflected in the still waters of the lake. Proposing on the deck of a houseboat, with the vast lake around you and the setting sun before you, creates a sense of being alone in the world with the one you love.",
    planningTips: [
      "Book a private houseboat with an open upper deck for sunset views",
      "The best time is late afternoon to catch the sunset from the water",
      "Request the crew to decorate the deck with flowers and set up cushions",
      "Some boats offer overnight packages — extend your proposal into a romantic getaway",
    ],
    photoOps: "Vast lake views from houseboat deck, spectacular sunset reflections, traditional boats on the water, palm-fringed shoreline",
    difficulty: "Easy",
    nearbyCelebration: "Dinner on the houseboat or at a nearby Kumarakom resort restaurant",
  },

  // ── MARINE DRIVE & CITY VIEWS ──
  {
    title: "Marine Drive Rainbow Bridge Proposal",
    location: "Marine Drive, Kochi",
    category: "Waterfront",
    bestTime: "6:00-8:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Low — popular evening walkway",
    crowd: "Weekdays: Medium | Weekends: High",
    whyItWorks: "Marine Drive is Kochi's most beloved promenade — a 3-kilometre walkway along the backwaters that offers stunning views of the city skyline, the harbour, and the Vembanad Lake. The Rainbow Bridge, with its colourful lights reflected in the water below, is the most romantic spot on the promenade. In the evening, the entire walkway comes alive with couples, families, and street food vendors creating a joyous, celebratory atmosphere. The combination of city lights, water reflections, and the cool evening breeze makes this a magical setting for a proposal.",
    planningTips: [
      "Visit on a weekday evening for a slightly quieter experience",
      "The Rainbow Bridge offers the most photogenic backdrop with city lights",
      "Propose at the Jeevanandam monument area — it's less crowded than the bridge",
      "The walkway is busiest between 7-9 PM — arrive earlier for more space",
    ],
    photoOps: "Rainbow Bridge with city lights reflecting on water, backwater views, Kochi skyline at night, illuminated promenade",
    difficulty: "Easy",
    nearbyCelebration: "Walk to a Marine Drive restaurant or head to a nearby Fort Kochi café",
  },
  {
    title: "Subhash Bose Park Waterfront",
    location: "Subhash Bose Park, Marine Drive, Kochi",
    category: "Waterfront",
    bestTime: "5:00-7:00 PM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — public park",
    crowd: "Weekdays: Low-Medium | Weekends: Medium",
    whyItWorks: "Subhash Bose Park is a beautifully landscaped waterfront park at the southern end of Marine Drive. The park features manicured lawns, fountains, and shaded benches overlooking the backwaters. The park's elevated location offers panoramic views of the harbour and the city skyline. The atmosphere here is more relaxed and less crowded than the Rainbow Bridge area, making it a better choice for a proposal that feels intimate despite being in the city. The sound of water, the green surroundings, and the evening lights create a naturally romantic setting.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The best spot is the fountain area with backwater views",
      "The park is beautifully lit in the evening",
      "Combine with a walk along Marine Drive after the proposal",
    ],
    photoOps: "Landscaped gardens with backwater views, fountains, city skyline at dusk, green lawns with harbour backdrop",
    difficulty: "Easy",
    nearbyCelebration: "Walk to a Marine Drive restaurant or take a taxi to Fort Kochi for dinner",
  },
  {
    title: "Willingdon Island Jetty Viewpoint",
    location: "Willingdon Island, Kochi",
    category: "Waterfront",
    bestTime: "4:30-6:00 PM",
    budget: "Free; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — quiet jetty area",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "Willingdon Island is an artificial island created from the dredged soil of the Vembanad Lake, now home to the Kochi Port, the Taj Malabar Hotel, and several shipping offices. The jetty area on the southern tip of the island offers stunning, quiet views of the harbour, the backwaters, and the Fort Kochi skyline in the distance. Unlike the bustling Marine Drive, this spot is remarkably peaceful, with only the occasional port traffic and the sounds of the water. The view of Fort Kochi's Chinese Fishing Nets from across the water creates a beautiful framed backdrop for a proposal.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The best spot is near the Taj Malabar jetty — ask hotel staff for access",
      "The sunset views of Fort Kochi across the water are stunning",
      "Access requires a taxi — public transport is limited on the island",
    ],
    photoOps: "Harbour views with passing ships, Fort Kochi skyline across the water, backwater panoramas, quiet jetty setting",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at Taj Malabar's Rice Boat restaurant or drive to Fort Kochi",
  },

  // ── LUXURY HOTELS ──
  {
    title: "Brunton Boatyard Rooftop Proposal",
    location: "Brunton Boatyard, Fort Kochi, Kochi",
    category: "Luxury Hotel",
    bestTime: "5:00-7:00 PM",
    budget: "₹12,000-35,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (hotel setting)",
    crowd: "Low on weekdays",
    whyItWorks: "Brunton Boatyard is Fort Kochi's most luxurious heritage hotel — a restored 19th-century boatyard with stunning harbour views. The rooftop restaurant offers panoramic vistas of the Arabian Sea, the Chinese Fishing Nets, and the Fort Kochi skyline. The hotel's 'Moments of Love' package includes a private rooftop dinner with flower decorations, a dedicated photographer, and a celebratory cake. The colonial architecture, the sound of waves from the harbour, and the cool sea breeze create an atmosphere of understated luxury and romance.",
    planningTips: [
      "Book the 'Moments of Love' package at least 2-3 weeks in advance",
      "The rooftop at sunset is the most photogenic spot in the hotel",
      "Consider staying overnight for the complete heritage experience",
      "The hotel's history room is worth exploring before the proposal",
    ],
    photoOps: "Rooftop with harbour views, colonial architecture, sunset over Chinese Fishing Nets, heritage dining setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Brunton Boatyard — History Restaurant or the rooftop bar",
    editorsPick: true,
  },
  {
    title: "Taj Malabar Resort Harbour View",
    location: "Taj Malabar Resort & Spa, Willingdon Island, Kochi",
    category: "Luxury Hotel",
    bestTime: "5:00-7:00 PM",
    budget: "₹10,000-30,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (resort setting)",
    crowd: "Low on weekdays",
    whyItWorks: "Taj Malabar Resort & Spa sits on the tip of Willingdon Island, surrounded on three sides by the backwaters and the harbour. The resort offers stunning water views from every room and its restaurant, Rice Boat — a traditional kettuvallam converted into a fine-dining space. The resort's private jetty is the ideal proposal spot, with the vast Vembanad Lake stretching before you. The combination of Taj's legendary hospitality, the backwater setting, and the luxurious amenities creates an unforgettable proposal experience.",
    planningTips: [
      "Book the private jetty dinner setup at least 3 weeks in advance",
      "The sunset from the jetty is spectacular — time your proposal for golden hour",
      "The Jiva Spa offers couple treatments for pre-proposal relaxation",
      "Request the chef to prepare a special Kerala seafood dinner for the celebration",
    ],
    photoOps: "Private jetty with backwater views, Rice Boat restaurant setting, sunset over Vembanad Lake, luxurious resort ambience",
    difficulty: "Easy",
    nearbyCelebration: "Already at Taj Malabar — Rice Boat restaurant or the resort's lounge bar",
  },
  {
    title: "The Zuri Kumarakom Overwater Villa",
    location: "The Zuri Kumarakom, Kumarakom, 35 km from Kochi",
    category: "Luxury Hotel",
    bestTime: "5:00-7:00 PM",
    budget: "₹15,000-40,000 for villa and dinner",
    budgetLabel: "High",
    privacy: "Very High (private villa)",
    crowd: "Private resort setting",
    whyItWorks: "The Zuri Kumarakom offers overwater villas with glass floors that give you a direct view of the backwater life beneath your feet. The resort's location on the edge of Vembanad Lake offers breathtaking sunrise and sunset views. The private plunge pool on each villa's deck creates an intimate setting where you can propose in complete privacy. The luxury here is unmatched — from the Ayurvedic spa to the multi-cuisine restaurant overlooking the lake. Proposing in an overwater villa as the sun sets over the backwaters is the epitome of romantic luxury.",
    planningTips: [
      "Book an overwater villa at least 4 weeks in advance — they're limited",
      "The best time for the proposal is sunset on the villa's private deck",
      "Arrange with the concierge for flower decorations and a private dinner",
      "The resort can arrange a photographer and a celebratory cake",
    ],
    photoOps: "Overwater villa with glass floor, private deck with backwater views, sunset over Vembanad Lake, luxurious infinity pool",
    difficulty: "Easy",
    nearbyCelebration: "Already at The Zuri — the resort's lake-view restaurant or in-villa dining",
  },
  {
    title: "Coconut Lagoon Heritage Proposal",
    location: "Coconut Lagoon, Kumarakom, 35 km from Kochi",
    category: "Luxury Hotel",
    bestTime: "5:30-7:30 PM",
    budget: "₹10,000-30,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High (heritage resort)",
    crowd: "Low on weekdays",
    whyItWorks: "Coconut Lagoon is a heritage resort set on the edge of Vembanad Lake, built with traditional Kerala architecture using reclaimed materials from demolished heritage homes. The resort features a stunning infinity pool overlooking the lake, a beautiful garden, and Canely — an overwater restaurant serving authentic Kerala cuisine. The combination of heritage architecture, lush tropical gardens, and the vast lake creates a uniquely romantic atmosphere. The resort's commitment to sustainability adds a meaningful dimension to your celebration.",
    planningTips: [
      "Book a lake-facing heritage villa for the best experience",
      "The Canely restaurant at sunset offers the most romantic dining setting",
      "The resort's sunset cruise is included in some packages — use it for the proposal",
      "Combine with an Ayurvedic treatment at the resort's spa",
    ],
    photoOps: "Heritage villa with lake views, infinity pool overlooking Vembanad Lake, overwater restaurant, tropical garden setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Coconut Lagoon — Canely restaurant or in-villa dining",
  },

  // ── HERITAGE & CULTURE ──
  {
    title: "Mattancherry Dutch Palace Courtyard",
    location: "Mattancherry Dutch Palace, Mattancherry, Kochi",
    category: "Heritage",
    bestTime: "10:00 AM - 12:00 PM",
    budget: "₹50 entry per person; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — museum palace",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Mattancherry Dutch Palace — also known as the Mattancherry Palace — was built by the Portuguese and gifted to the Raja of Kochi in 1555. The palace features stunning Kerala murals, Dutch paintings, and a beautiful central courtyard with a temple. The courtyard, with its traditional Kerala architecture, carved wooden ceilings, and peaceful ambience, offers a heritage setting unlike any other in Kochi. The sense of history, the artistry of the murals, and the peaceful courtyard create a sophisticated, culturally rich backdrop for a proposal.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The central courtyard offers the best setting with traditional architecture",
      "Photography inside the palace may be restricted — check with staff",
      "Combine with a visit to the nearby Paradesi Synagogue",
    ],
    photoOps: "Kerala mural art, traditional courtyard architecture, Dutch palace exteriors, heritage interiors with carved wood",
    difficulty: "Easy",
    nearbyCelebration: "Walk to a Mattancherry café or drive to Fort Kochi for restaurant dining",
  },
  {
    title: "Paradesi Synagogue Heritage Setting",
    location: "Paradesi Synagogue, Jew Town, Mattancherry, Kochi",
    category: "Heritage",
    bestTime: "10:00 AM - 12:00 PM",
    budget: "₹50 entry per person; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Moderate — heritage attraction",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Paradesi Synagogue, built in 1568, is the oldest active synagogue in the Commonwealth. The synagogue's interior is a breathtaking blend of Jewish and Kerala craftsmanship — Belgian crystal chandeliers, hand-painted Chinese porcelain tiles from Canton, and Hebrew inscriptions on blue-and-white ceramic tiles. The courtyard and the Clock Tower area offer a serene, historically rich setting. Proposing in this space, where centuries of culture and faith converge, adds profound depth to your commitment ceremony.",
    planningTips: [
      "Visit on a weekday for the most peaceful experience",
      "The Clock Tower courtyard offers the best spot for the proposal",
      "Dress modestly — this is an active place of worship",
      "Combine with a walk through Jew Town's antique shops and spice markets",
    ],
    photoOps: "Blue-and-white Chinese porcelain tiles, Belgian chandeliers, Clock Tower courtyard, Hebrew inscriptions, Jew Town streets",
    difficulty: "Easy",
    nearbyCelebration: "Lunch at a Mattancherry restaurant or café in Jew Town",
  },
  {
    title: "David Hall Art Gallery Courtyard",
    location: "David Hall Art Gallery & Café, Fort Kochi, Kochi",
    category: "Heritage",
    bestTime: "11:00 AM - 4:00 PM",
    budget: "Free entry; purchase from café",
    budgetLabel: "Low",
    privacy: "High — quiet gallery setting",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "David Hall is a beautifully restored 17th-century Dutch building that now houses an art gallery, a café, and a peaceful courtyard. The building's history as a Dutch colonial residence is evident in its thick walls, high ceilings, and the tranquil garden courtyard. The courtyard, with its ancient trees, flowering plants, and the sound of birds, feels like an oasis away from the busy Fort Kochi streets. The café serves excellent coffee and light meals, making it a perfect spot for a relaxed, cultured proposal that feels natural and sophisticated.",
    planningTips: [
      "Visit on a weekday for near-complete privacy in the courtyard",
      "The garden courtyard under the ancient tree is the best proposal spot",
      "Combine art gallery browsing with the proposal for a cultured date",
      "The café can arrange a special dessert or cake with advance notice",
    ],
    photoOps: "Dutch colonial architecture, tranquil garden courtyard, art gallery interiors, café with heritage ambience",
    difficulty: "Easy",
    nearbyCelebration: "Already at David Hall café — or walk to a nearby Fort Kochi restaurant",
  },
  {
    title: "Santa Cruz Basilica Gardens",
    location: "Santa Cruz Basilica, Fort Kochi, Kochi",
    category: "Heritage",
    bestTime: "8:00-10:00 AM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "High — peaceful church setting",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Santa Cruz Basilica is one of India's most beautiful churches, built by the Portuguese in 1505 and elevated to a Basilica by Pope John Paul II in 1984. The church's Gothic architecture, soaring ceilings, and stunning interior paintings create a majestic setting. The gardens surrounding the basilica are peaceful and beautifully maintained, with flowering bushes and shaded benches. The basilica's white facade against the blue sky, framed by palm trees, creates a picture-perfect backdrop that combines architectural grandeur with natural beauty.",
    planningTips: [
      "Visit early morning on a weekday for the most peaceful experience",
      "The gardens offer the best proposal setting with the church as backdrop",
      "Dress modestly — this is an active place of worship",
      "Combine with a walk through Fort Kochi's heritage streets nearby",
    ],
    photoOps: "Gothic basilica architecture, white facade with palm trees, interior paintings and vaulted ceilings, peaceful garden setting",
    difficulty: "Easy",
    nearbyCelebration: "Walk to a Fort Kochi café or restaurant for brunch or lunch",
  },

  // ── ROOFTOP & DINING ──
  {
    title: "Seagull Restaurant Rooftop Proposal",
    location: "Seagull Restaurant, Fort Kochi Waterfront, Kochi",
    category: "Rooftop",
    bestTime: "5:00-7:00 PM",
    budget: "₹3,000-8,000 for dinner and setup",
    budgetLabel: "Medium",
    privacy: "Moderate — restaurant setting",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Seagull Restaurant's rooftop terrace offers one of the best views in Fort Kochi — a panoramic vista of the Arabian Sea, the Chinese Fishing Nets, and the entire Fort Kochi coastline. The rooftop is open-air, with the sea breeze keeping it cool and comfortable. The seafood here is excellent, with fresh catches from the local fishing community. The sunset view from this rooftop, with the Chinese Fishing Nets silhouetted against the golden sky and the sound of waves below, creates a dining experience that's inherently romantic and perfect for a proposal dinner.",
    planningTips: [
      "Book a rooftop table at least a week in advance — request the corner table with the best view",
      "Inform the restaurant about your proposal — they can arrange flowers and a special dessert",
      "Time your dinner to arrive during sunset for the full effect",
      "Try the Kerala-style seafood — it's the restaurant's specialty",
    ],
    photoOps: "Rooftop with sea views, Chinese Fishing Nets at sunset, harbour panorama, open-air dining with ocean breeze",
    difficulty: "Easy",
    nearbyCelebration: "Already at Seagull — or take a sunset walk along the Fort Kochi waterfront after dinner",
  },
  {
    title: "Fort House Restaurant Harbour View",
    location: "Fort House Restaurant, Fort Kochi Waterfront, Kochi",
    category: "Rooftop",
    bestTime: "5:30-7:30 PM",
    budget: "₹2,500-7,000 for dinner and setup",
    budgetLabel: "Medium",
    privacy: "Moderate — restaurant setting",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "Fort House Restaurant is a Fort Kochi institution — a heritage building converted into a restaurant with a stunning harbour-facing terrace. The restaurant serves excellent Kerala and continental cuisine, with seafood being the star of the menu. The terrace overlooks the Chinese Fishing Nets and the harbour, with the setting sun casting warm light across the water. The colonial-era building, the fresh seafood, and the unbeatable location make this a go-to spot for romantic dinners and proposals in Fort Kochi.",
    planningTips: [
      "Book the terrace table at least a week in advance",
      "Request a window table or the sea-facing corner for the best views",
      "Inform the staff about your proposal — they are very accommodating",
      "The Kerala-style prawn curry and the appam are must-tries",
    ],
    photoOps: "Harbour-facing terrace, Chinese Fishing Nets backdrop, colonial building architecture, sunset dining setting",
    difficulty: "Easy",
    nearbyCelebration: "Already at Fort House — or a walk along the Fort Kochi waterfront",
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Kerala Kathakali Cultural Proposal",
    location: "Kerala Kathakali Centre or See India Foundation, Fort Kochi",
    category: "Unique Experience",
    bestTime: "6:00-8:00 PM (performance time)",
    budget: "₹1,000-2,500 for show and setup",
    budgetLabel: "Medium",
    privacy: "Moderate — cultural performance venue",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "A proposal following a Kathakali dance performance is uniquely Kochi — a fusion of romance and Kerala's rich cultural heritage. Kathakali, the classical dance-drama of Kerala, is known for its elaborate costumes, expressive gestures, and dramatic storytelling. Watching a performance together, then proposing as the magic of the art lingers, creates a culturally rich and deeply memorable proposal experience. The vibrant colours, the traditional Kerala setting, and the emotional depth of the performance add layers of meaning to your proposal.",
    planningTips: [
      "Book tickets for an evening Kathakali performance in advance",
      "Arrange with the venue for a post-performance proposal — some offer private sessions",
      "The makeup room visit before the show is fascinating — make it part of your date",
      "Combine with a dinner at a nearby Fort Kochi restaurant after the proposal",
    ],
    photoOps: "Kathakali performers in costume, traditional Kerala architecture, makeup room with artists, cultural performance setting",
    difficulty: "Easy",
    nearbyCelebration: "Dinner at a Fort Kochi restaurant within walking distance of the centre",
  },
  {
    title: "Chinese Fishing Nets Night Proposal",
    location: "Chinese Fishing Nets, Fort Kochi Waterfront, Kochi",
    category: "Unique Experience",
    bestTime: "8:00-10:00 PM",
    budget: "Free; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "Moderate — night time tourist spot",
    crowd: "Weekdays: Low | Weekends: Medium",
    whyItWorks: "The Chinese Fishing Nets take on a completely different character at night. Illuminated by the lights from the waterfront and the harbour, the nets create dramatic shadows and patterns against the dark sky. The crowds thin out significantly after 8 PM, and the atmosphere becomes peaceful and intimate. The nets are still operational at night, their creaking mechanisms adding a rhythmic soundtrack to your proposal. The combination of the historic nets, the night sky, and the gentle harbour sounds creates a unique atmosphere that's distinct from the sunset crowds.",
    planningTips: [
      "Visit on a weekday night for the most peaceful experience",
      "The best spot is under the largest net near the Vasco da Gama Square",
      "The night lighting from the nets creates beautiful, dramatic photo opportunities",
      "Bring a portable speaker for music — the area is quiet enough at night",
    ],
    photoOps: "Illuminated Chinese Fishing Nets at night, dramatic shadows, harbour lights, starry sky above the nets",
    difficulty: "Easy",
    nearbyCelebration: "Late dinner at a nearby Fort Kochi restaurant or night walk along the waterfront",
    editorsPick: true,
  },
  {
    title: "Mangalavanam Bird Sanctuary Nature Proposal",
    location: "Mangalavanam Bird Sanctuary, near Marine Drive, Kochi",
    category: "Unique Experience",
    bestTime: "6:00-8:00 AM",
    budget: "Free entry; setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — early morning sanctuary",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    whyItWorks: "Mangalavanam Bird Sanctuary is a green oasis in the heart of Kochi — a 2.7-hectare mangrove forest that's home to hundreds of migratory birds and native species. The sanctuary features a walking trail through the mangroves, a bird-watching tower, and a small lake. Early morning visits offer the best bird activity and near-complete solitude. The sounds of birds, the rustling mangroves, and the first light filtering through the canopy create a naturally romantic atmosphere that feels far removed from the city just outside. This is perfect for nature-loving couples seeking a proposal in the wild heart of Kochi.",
    planningTips: [
      "Visit at dawn for the most bird activity and complete privacy",
      "The bird-watching tower offers the best elevated views of the sanctuary",
      "Wear comfortable walking shoes and bring binoculars",
      "Combine with a post-proposal breakfast at a Marine Drive café",
    ],
    photoOps: "Mangrove forest trails, bird-watching tower views, migratory birds in natural habitat, early morning light through mangroves",
    difficulty: "Easy",
    nearbyCelebration: "Breakfast at a Marine Drive café or restaurant",
  },
  {
    title: "Kochi Harbour Sunset Cruise",
    location: "Departing from Fort Kochi Jetty, Kochi",
    category: "Unique Experience",
    bestTime: "4:30-6:30 PM",
    budget: "₹3,000-12,000 for private charter",
    budgetLabel: "Medium",
    privacy: "High (private charter)",
    crowd: "Private — just the two of you",
    whyItWorks: "A private harbour cruise offers a completely different perspective of Kochi — the city from the water. The cruise takes you past the Chinese Fishing Nets, the Fort Kochi skyline, the container ships at the port, and into the backwaters. The sunset from the harbour is spectacular, with the sun setting behind the city skyline and the water turning golden. A private charter means no crowds — just the two of you, the water, and the sunset. The gentle movement of the boat, the sea breeze, and the ever-changing views create a deeply romantic atmosphere that a land-based proposal simply cannot match.",
    planningTips: [
      "Book a private charter for maximum romance and privacy",
      "The best time is 4:30-6:30 PM to catch the full sunset and harbour lights",
      "Ask the operator to arrange flowers and a small celebratory cake",
      "Some cruises offer dinner packages — book the sunset+ dinner combo",
    ],
    photoOps: "Harbour sunset from the water, Chinese Fishing Nets view, Kochi skyline, passing ships and traditional boats",
    difficulty: "Easy",
    nearbyCelebration: "Already on the cruise — celebrate with dinner on board or head to a Fort Kochi restaurant after",
  },
  {
    title: "Kerala Folklore Museum Heritage",
    location: "Kerala Folklore Museum, Thevara, Kochi",
    category: "Unique Experience",
    bestTime: "10:00 AM - 4:00 PM",
    budget: "₹200 entry per person; setup under ₹2,000",
    budgetLabel: "Low",
    privacy: "High — museum setting with quiet corners",
    crowd: "Weekdays: Very Low | Weekends: Low",
    whyItWorks: "The Kerala Folklore Museum is a three-storey building that's a museum of Kerala's folk art, culture, and heritage. The building itself is a masterpiece — constructed using traditional Kerala architecture techniques with materials from demolished heritage homes. The rooftop garden offers stunning views of the surrounding area. The museum's collection includes Kathakali costumes, traditional masks, musical instruments, and household artefacts. Proposing here, surrounded by centuries of Kerala's cultural heritage, adds depth and meaning to your moment. The museum's quiet corners and beautiful architecture provide numerous intimate spots for a proposal.",
    planningTips: [
      "Visit on a weekday for near-complete privacy",
      "The rooftop garden is the best spot for a proposal with city views",
      "The museum tour is fascinating — make it part of your date",
      "The museum's café offers traditional Kerala snacks and beverages",
    ],
    photoOps: "Traditional Kerala architecture, rooftop garden views, Kathakali costumes and masks, folk art and antique collections",
    difficulty: "Easy",
    nearbyCelebration: "Lunch at the museum café or drive to a nearby Fort Kochi restaurant",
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
  { label: "Romantic Places", href: "/travel/romantic-destinations" },
  { label: "Anniversary Ideas", href: "/love-tools/couple-bucket-list-generator" },
  { label: "Gift Ideas", href: "/gifts/proposal-gifts" },
  { label: "Relationship Advice", href: "/relationship-advisor" },
  { label: "Couple Quiz", href: "/love-games/couple-quiz" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "why-kochi", label: "Why Kochi" },
  { id: "editors-picks", label: "Editor's Top 5 Picks" },
  { id: "comparison-table", label: "Comparison Table" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "proposal-ideas", label: "25 Best Kochi Proposal Ideas" },
  { id: "luxury-ideas", label: "Luxury Proposal Ideas" },
  { id: "budget-ideas", label: "Budget Proposal Ideas" },
  { id: "beach-ideas", label: "Beach Proposal Ideas" },
  { id: "backwater-ideas", label: "Backwater Proposal Ideas" },
  { id: "rooftop-ideas", label: "Rooftop Proposal Ideas" },
  { id: "photography-tips", label: "Photography Tips" },
  { id: "planning-checklist", label: "Proposal Planning Checklist" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "beach", label: "Beaches & Waterfront" },
  { id: "backwater", label: "Backwaters & Cruises" },
  { id: "waterfront", label: "Marine Drive & City Views" },
  { id: "luxury", label: "Luxury Hotels" },
  { id: "heritage", label: "Heritage & Culture" },
  { id: "rooftop", label: "Rooftop & Dining" },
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
      caption: "Kochi proposal ideas — romantic sunset at Fort Kochi Chinese Fishing Nets with golden harbour views",
      description: "Fort Kochi Chinese Fishing Nets at sunset with golden light reflecting on the harbour — romantic proposal backdrop in Kochi, Kerala",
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
      name: "25 Best Kochi Proposal Ideas (2026) — Backwaters, Beaches & Heritage Spots",
      description:
        "Planning to propose in Kochi? Discover 25 romantic proposal places including Fort Kochi sunset, Cherai Beach, backwater houseboats, luxury resorts, heritage spots and local planning advice.",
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
        { "@type": "ListItem", position: 3, name: "Kochi Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "25 Best Kochi Proposal Ideas (2026) — Backwaters, Beaches & Heritage Spots",
      description:
        "Planning to propose in Kochi? Discover 25 romantic proposal places including Fort Kochi sunset, Cherai Beach, backwater houseboats, luxury resorts, heritage spots and local planning advice.",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
      publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      wordCount: "4550",
      inLanguage: "en-IN",
      mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL_URL },
      about: [
        { "@type": "Place", name: "Kochi" },
        { "@type": "Thing", name: "Marriage Proposal" },
      ],
      mentions: [
        { "@type": "Place", name: "Fort Kochi" },
        { "@type": "Place", name: "Cherai Beach" },
        { "@type": "Place", name: "Vembanad Lake" },
        { "@type": "Place", name: "Marine Drive" },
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
      name: "25 Best Kochi Proposal Ideas (2026) — Backwaters, Beaches & Heritage Spots",
      description:
        "Planning to propose in Kochi? Discover 25 romantic proposal places including Fort Kochi sunset, Cherai Beach, backwater houseboats, luxury resorts, heritage spots and local planning advice.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in Kochi",
      description: "A step-by-step guide to planning the perfect proposal in Kochi.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose the Ring", text: "Select a ring that matches your partner's style. Allow 2-4 weeks for custom rings." },
        { "@type": "HowToStep", position: 2, name: "Select the Location", text: "Choose from 25 Kochi proposal locations based on your budget, privacy needs, and your partner's preferences." },
        { "@type": "HowToStep", position: 3, name: "Arrange Flowers", text: "Order flowers from a local florist in Fort Kochi. Roses, orchids, or lilies — choose your partner's favourite." },
        { "@type": "HowToStep", position: 4, name: "Book the Restaurant", text: "Reserve a table at a Fort Kochi restaurant or luxury hotel. Inform them about your proposal." },
        { "@type": "HowToStep", position: 5, name: "Check the Weather", text: "Kochi weather can be humid with unexpected rain. Have a backup indoor plan, especially during monsoon." },
        { "@type": "HowToStep", position: 6, name: "Arrange Transportation", text: "Book a taxi or private car for the day. Kochi traffic in Fort Kochi can be congested — plan extra time." },
        { "@type": "HowToStep", position: 7, name: "Time the Sunset", text: "Check sunset timings for your proposal date. Arrive 30 minutes early for the best light." },
        { "@type": "HowToStep", position: 8, name: "Plan the Music", text: "Create a playlist of your songs. A portable speaker can set the mood on the beach or houseboat." },
        { "@type": "HowToStep", position: 9, name: "Hire a Photographer", text: "Book a hidden photographer to capture the surprise moment. Budget ₹5,000-15,000." },
        { "@type": "HowToStep", position: 10, name: "Prepare a Backup Plan", text: "Have an alternative indoor location ready in case of rain or unexpected closures." },
      ],
    },
    {
      "@type": "Place",
      name: "Kochi",
      geo: { "@type": "GeoCoordinates", latitude: "9.9312", longitude: "76.2673" },
    },
    {
      "@type": "TouristDestination",
      name: "Kochi",
      description: "Kochi, the queen of the Arabian Sea, offers stunning backwaters, heritage streets, beaches, and luxury resorts for unforgettable marriage proposals.",
      touristType: "Romantic Couples",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
    },
  ],
};

// ── Helper: get locations by category ─────────────────────────────────────

function getLocationsByCategory(categoryId: string): ProposalLocation[] {
  const categoryMap: Record<string, string[]> = {
    beach: ["Beach"],
    backwater: ["Backwater"],
    waterfront: ["Waterfront"],
    luxury: ["Luxury Hotel"],
    heritage: ["Heritage"],
    rooftop: ["Rooftop"],
    unique: ["Unique Experience"],
  };
  const categories = categoryMap[categoryId] || [];
  return proposalLocations.filter((loc) => categories.includes(loc.category));
}

// ── Component ──────────────────────────────────────────────────────────────

export default function KochiProposalIdeasPage() {
  return (
    <>
      <Script id="kochi-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 0) }} />

      <section className="min-h-screen bg-white" aria-label="Kochi Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage
            src={HERO_IMAGE}
            alt="Fort Kochi Chinese Fishing Nets at sunset with golden light reflecting on the harbour — romantic proposal destination in Kochi"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          />
          <span className="sr-only" role="img" aria-label="Fort Kochi Chinese Fishing Nets at sunset with golden harbour views — romantic proposal backdrop in Kochi"></span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-1">
              <p className="text-[10px] text-white/40 text-right">Fort Kochi Chinese Fishing Nets at sunset — romantic proposal backdrop in Kochi</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span>Kochi</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  {READING_TIME} min read
                </span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                25 Best Kochi Proposal Ideas (2026)
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From Fort Kochi sunsets and backwater houseboat cruises to Cherai Beach and luxury heritage hotels — your perfect Kochi proposal starts here.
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
              <div className="mt-3 flex items-center gap-2 text-[11px] text-white/40">
                <Shield size={11} aria-hidden="true" />
                <span>Reviewed by <strong className="text-white/60">LoveVerse Editorial Team</strong> <span aria-hidden="true">•</span> Updated July 24, 2026</span>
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
                  What Are the Best Kochi Proposal Ideas?
                </h2>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Kochi proposal ideas</strong> blend the city's stunning backwaters, heritage streets, and coastal beauty with thoughtful planning. For a <strong>romantic sunset proposal</strong>, the Fort Kochi waterfront with the iconic Chinese Fishing Nets is unmatched. <strong>Backwater proposals</strong> shine on private houseboat cruises through Vembanad Lake. <strong>Luxury proposals</strong> are spectacular at Brunton Boatyard's rooftop or Taj Malabar's private jetty. <strong>Unique proposals</strong> include a Kathakali performance followed by a heritage setting or a night proposal under the illuminated Chinese Fishing Nets. Budget-friendly options include Cherai Beach at sunset or Marine Drive's Rainbow Bridge. The best time is November to February for pleasant weather. Every location in this guide includes budget information, planning tips, and photography advice to help you create the perfect moment.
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
                    {["Planning Guide", "Photo Tips", "Local Secrets", "Free Checklist", "Backwater Guide"].map((tag) => (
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
                  Kochi Proposal at a Glance
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Kochi proposal quick facts">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Sunset</td><td className="py-3 pr-4 font-medium text-[#171717]">Fort Kochi Chinese Fishing Nets</td><td className="py-3 pr-4 text-[#4a4a4a]">Free - ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Luxury</td><td className="py-3 pr-4 font-medium text-[#171717]">Brunton Boatyard</td><td className="py-3 pr-4 text-[#4a4a4a]">₹12,000-35,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Backwater</td><td className="py-3 pr-4 font-medium text-[#171717]">Houseboat Sunset Cruise</td><td className="py-3 pr-4 text-[#4a4a4a]">₹5,000-20,000</td><td className="py-3 pr-4 text-[#4a4a4a]">4:00-6:30 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Beach</td><td className="py-3 pr-4 font-medium text-[#171717]">Cherai Beach</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">Late afternoon</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Unique</td><td className="py-3 pr-4 font-medium text-[#171717]">Night at Chinese Fishing Nets</td><td className="py-3 pr-4 text-[#4a4a4a]">Free - ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Night</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Heritage</td><td className="py-3 pr-4 font-medium text-[#171717]">Mattancherry Palace Courtyard</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50 entry</td><td className="py-3 pr-4 text-[#4a4a4a]">Morning</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Dining</td><td className="py-3 pr-4 font-medium text-[#171717]">Seagull Rooftop</td><td className="py-3 pr-4 text-[#4a4a4a]">₹3,000-8,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Season</td><td className="py-3 pr-4 font-medium text-[#171717]">Nov-Feb</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak rates</td><td className="py-3 pr-4 text-[#4a4a4a]">24-32°C</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== WHY KOCHI ===== */}
              <section id="why-kochi" className="mt-16 scroll-mt-24" aria-labelledby="why-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Kochi
                </p>
                <h2 id="why-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Why Kochi Is Perfect for a Proposal
                </h2>
                <div className="mt-8 space-y-6 text-[15px] leading-[1.9] text-[#4a4a4a]">
                  <p>
                    Kochi — the queen of the Arabian Sea — is unlike any other city in India. This port city on the southwest coast of Kerala is a rich tapestry of Portuguese, Dutch, British, and Jewish history woven into a vibrant modern metropolis. Fort Kochi's cobblestone streets, the iconic Chinese Fishing Nets, the serene backwaters of Vembanad Lake, and the bustling spice markets of Mattancherry create a cultural landscape that is both exotic and deeply romantic. Few cities offer such a diverse range of proposal settings, from heritage colonial architecture and ancient synagogues to luxury overwater villas and private houseboat cruises.
                  </p>
                  <p>
                    What truly sets Kochi apart for a proposal is its incredible variety in a compact area. You can watch the sunset at the Chinese Fishing Nets, walk through 500-year-old Jew Town, cruise the backwaters on a traditional houseboat, and dine at a rooftop restaurant overlooking the harbour — all in one day. The city's tropical climate, world-class seafood, and warm hospitality create an environment where romance naturally flourishes. Kochi's famous art scene — especially during the Kochi-Muziris Biennale — adds a creative, contemporary energy that makes the city feel alive and inspiring.
                  </p>
                  <p>
                    Kochi is also remarkably accessible. Cochin International Airport connects to major Indian cities and international destinations across the Middle East, Southeast Asia, and Europe. The city's railway station is well-connected, and the new metro system makes getting around convenient. Accommodation ranges from world-class heritage hotels like Brunton Boatyard to boutique homestays in Fort Kochi and luxury backwater resorts in Kumarakom. The city's relaxed pace, the gentle rhythm of the backwaters, and the cosmopolitan yet laid-back atmosphere make it an ideal destination for a proposal that combines cultural richness with natural beauty.
                  </p>
                </div>
              </section>

              {/* ===== LOCAL TIPS ===== */}
              <section id="local-tips" className="mt-16 scroll-mt-24" aria-labelledby="local-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Local Tips
                </p>
                <h2 id="local-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kochi Local Planning Tips
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Practical local knowledge that makes the difference between a good proposal and an unforgettable one. These insider tips come from understanding Kochi's rhythm, culture, and everyday realities.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">📅</span> Best Weekday Timings
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Visit Fort Kochi waterfront on Tuesday or Wednesday for the least crowds. Cherai Beach is emptiest on weekday mornings. The Chinese Fishing Nets are most photogenic during sunset on weekdays when tourist crowds are smaller. Marine Drive is best visited on weekday evenings when it's less packed.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">🎉</span> Events & Festivals
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Kochi-Muziris Biennale (December-March) brings massive crowds to Fort Kochi and Mattancherry. Onam (August-September) sees local celebrations but limited tourist disruption. Christmas and New Year are peak season with higher rates. Avoid Fort Kochi during major cricket matches at the nearby stadium.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">🅿️</span> Parking & Transport
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Fort Kochi has limited paid parking. Park at the Fort Kochi ferry terminal lot and walk. Cherai Beach has roadside parking near the beach access points. Marine Drive has paid parking lots at either end. For houseboat cruises, the operator typically arranges pickup. Auto-rickshaws are the best local transport in Fort Kochi.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">💐</span> Nearby Florists
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Flowers of Kochi on Peter Celli Street in Fort Kochi delivers fresh roses, orchids, and custom bouquets with same-day delivery. The Fort Kochi flower market near the waterfront has fresh flowers daily. Most luxury hotels can arrange flowers through their in-house florist — request 48 hours in advance.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">🎂</span> Nearby Cake Shops
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Theobroma in Panampilly Nagar offers premium celebration cakes with 24-hour advance ordering. Kashi Art Café in Fort Kochi can create custom dessert arrangements. For luxury cakes, the Brunton Boatyard and Taj Malabar's patisseries can create custom celebration cakes with a few hours' notice.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                    <h3 className="text-[14px] font-bold text-[#171717] flex items-center gap-2">
                      <span className="text-[#B76E79]">🌤️</span> Weather Considerations
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Kochi's weather is most stable November-February with clear skies and pleasant temperatures. March-May brings heat and humidity — plan for early mornings or air-conditioned venues. Monsoon (June-September) has heavy but short downpours — always carry an umbrella and have a backup indoor venue. November-December also brings the Biennale crowds to Fort Kochi.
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
                  Top 5 Kochi Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's handpicked selections for the most romantic, memorable, and photogenic proposal spots in Kochi.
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
                  Kochi Proposal Locations Compared
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Compare the top Kochi proposal spots across key factors to find your perfect match.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]" role="table" aria-label="Kochi proposal location comparison">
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
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Fort Kochi Fishing Nets</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Cherai Beach</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Houseboat Cruise</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Med-High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Brunton Boatyard</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Year-round</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Marine Drive</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Kumarakom Resort</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Nov-Feb</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Mattancherry Palace</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Year-round</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Chinese Nets Night</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Year-round</td><td className="py-3 pr-3 text-[#4a4a4a]">Easy</td></tr>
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
                  Best Time to Propose in Kochi
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <h3 className="text-[15px] font-bold text-green-800">Peak Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">November to February</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">Perfect weather (24-32°C), low humidity, clear skies. Best for outdoor and backwater proposals. Book 4-6 weeks ahead.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <h3 className="text-[15px] font-bold text-amber-800">Shoulder Season</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-amber-700">March, April & October</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Warm and humid. Fewer crowds, better hotel deals. Good for early morning or evening proposals at air-conditioned venues.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <h3 className="text-[15px] font-bold text-orange-800">Summer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-orange-700">May to June</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">Hot and humid (28-36°C). Best for indoor or evening proposals. Great hotel deals with up to 50% off peak rates.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <h3 className="text-[15px] font-bold text-blue-800">Monsoon</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-blue-700">June to September</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Lush green landscapes, dramatic skies, up to 60% off rates. Perfect for indoor, houseboat, or covered venue proposals. Always have a backup plan.</p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Pro Tip:</strong> Sunset in Kochi is around 5:30-6:00 PM in winter and 6:00-6:30 PM in summer. Plan your moment 20-30 minutes before actual sunset for the best light over the harbour and backwaters. Weekdays are significantly less crowded at all popular spots. December offers the added magic of the Kochi-Muziris Biennale art installations scattered across Fort Kochi and Mattancherry, creating unique photo backdrops.
                  </p>
                </div>
              </section>

              {/* ===== 25 PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete List
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Kochi Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Explore our curated selection of 25 Kochi proposal locations, organised by category. Each includes planning tips, budget information, and photography advice.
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
                            <div className="mt-4 text-[13px] leading-[1.8] text-[#4a4a4a]">
                              {loc.whyItWorks.split('\n\n').map((para, pi) => (
                                <p key={pi} className={pi > 0 ? 'mt-4' : ''}>{para}</p>
                              ))}
                            </div>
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
                  Luxury Proposal Ideas in Kochi
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  For those seeking an unforgettable luxury proposal experience, Kochi offers world-class heritage hotels, backwater resorts, and exclusive venues that combine coastal beauty with sophisticated elegance.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">Brunton Boatyard Rooftop</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Fort Kochi's premier heritage hotel with a stunning rooftop restaurant overlooking the Arabian Sea and Chinese Fishing Nets. The 'Moments of Love' package includes a private dinner, flower decorations, and a photographer. Budget ₹12,000-35,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">Taj Malabar Private Jetty</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Luxury resort on Willingdon Island with a private jetty overlooking Vembanad Lake. The Rice Boat restaurant offers a unique kettuvallam dining experience. Budget ₹10,000-30,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">The Zuri Kumarakom</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Overwater villas with glass floors overlooking Vembanad Lake. Private plunge pools, Ayurvedic spa, and lake-view dining create an unforgettable luxury proposal experience. Budget ₹15,000-40,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717]">Coconut Lagoon Kumarakom</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Heritage resort built with traditional Kerala architecture on the edge of Vembanad Lake. Overwater dining at Canely restaurant and sunset cruises included. Budget ₹10,000-30,000.</p>
                  </div>
                </div>
              </section>

              {/* ===== BUDGET PROPOSAL IDEAS ===== */}
              <section id="budget-ideas" className="mt-24 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Budget Proposal Ideas in Kochi
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A memorable proposal in Kochi doesn't require a large budget. The city's public beaches, heritage streets, and waterfront promenades offer beautiful settings at minimal cost.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Fort Kochi Chinese Fishing Nets</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Free to visit. Bring flowers and propose as the sun sets behind the iconic nets. One of India's most iconic proposal backdrops at zero cost. Budget: Under ₹1,000.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Cherai Beach Sunset</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Free to visit. Golden sand, coconut palms, and stunning Arabian Sea sunset. The northern end is quieter and more private. Budget: Under ₹1,500.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Marine Drive Walkway</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Free to use. The Rainbow Bridge and waterfront promenade offer beautiful city-lit backdrops. Pack a small picnic for after. Budget: Under ₹1,000.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-green-800">Subhash Bose Park</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Free entry. Landscaped gardens with backwater views and fountains. The peaceful setting is perfect for an intimate proposal. Budget: Under ₹1,000.</p>
                  </div>
                </div>
              </section>

              {/* ===== BEACH PROPOSAL IDEAS ===== */}
              <section id="beach-ideas" className="mt-24 scroll-mt-24" aria-labelledby="beach-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Beaches
                </p>
                <h2 id="beach-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Beach Proposal Ideas in Kochi
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Kochi's coastline may not be as famous as Goa's, but it offers a more authentic, less commercialised beach experience. From the historic Fort Kochi Beach to the secluded shores of Puthenthode, these beaches provide stunning natural settings for a proposal by the Arabian Sea.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Cherai Beach</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Kochi's finest beach with golden sand, coconut palms, and a stunning view where the Vembanad Lake meets the Arabian Sea. The northern end is quieter and more private.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Fort Kochi Beach</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A historic waterfront with the iconic Chinese Fishing Nets and colonial-era buildings forming the backdrop. Lively promenade with street performers and harbour views.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Puthenthode Beach</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A secluded cove near Cherai that most tourists never discover. Accessed through coconut groves, this hidden gem offers near-total privacy on weekdays.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Kuzhuppilly Beach</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">A pristine, less-visited stretch of coastline with kilometres of golden sand and hardly a soul in sight on weekdays. Fishing boats dot the shoreline for authentic Kerala coastal charm.</p>
                  </div>
                </div>
              </section>

              {/* ===== BACKWATER PROPOSAL IDEAS ===== */}
              <section id="backwater-ideas" className="mt-24 scroll-mt-24" aria-labelledby="backwater-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Backwaters
                </p>
                <h2 id="backwater-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Backwater Proposal Ideas in Kochi
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Kochi's backwaters are its most romantic asset — a network of palm-fringed canals, serene lakes, and lush waterways that offer the ultimate private proposal setting. From luxury houseboats to traditional country boat rides, these backwater experiences are uniquely magical.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Private Houseboat Sunset Cruise</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">The ultimate romantic experience in Kochi. A private kettuvallam houseboat glides through palm-fringed canals as the sun sets over Vembanad Lake. Budget ₹5,000-20,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Kumarakom Luxury Resort</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">World-class backwater resorts like Coconut Lagoon and The Zuri offer overwater villas, private dinner platforms on the lake, and sunset cruises. Budget ₹10,000-40,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Kumbalangi Country Boat Ride</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Traditional country boat rides through narrow canals lined with mangroves and Chinese fishing nets. India's first model tourism village — authentic and affordable. Budget ₹1,000-3,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Vembanad Lake Houseboat</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">India's largest lake offers spectacular sunset views from a private houseboat deck. The vast, still waters and palm-fringed shores create an atmosphere of pure tranquillity. Budget ₹6,000-18,000.</p>
                  </div>
                </div>
              </section>

              {/* ===== ROOFTOP PROPOSAL IDEAS ===== */}
              <section id="rooftop-ideas" className="mt-24 scroll-mt-24" aria-labelledby="rooftop-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Rooftop
                </p>
                <h2 id="rooftop-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Rooftop Proposal Ideas in Kochi
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Kochi's rooftop restaurants and bars offer stunning elevated views of the harbour, backwaters, and city skyline. These settings combine culinary excellence with panoramic scenery for a sophisticated proposal experience.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Seagull Restaurant Rooftop</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Panoramic rooftop terrace overlooking the Arabian Sea, Chinese Fishing Nets, and the entire Fort Kochi coastline. Excellent Kerala seafood. Budget ₹3,000-8,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Fort House Terrace</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Heritage restaurant with a stunning harbour-facing terrace overlooking the Chinese Fishing Nets. Colonial-era building with fresh Kerala seafood. Budget ₹2,500-7,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Brunton Boatyard Rooftop</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Fort Kochi's most luxurious rooftop dining with panoramic harbour views. The 'Moments of Love' package includes a private dinner with flower decorations. Budget ₹12,000-35,000.</p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 p-6">
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">Taj Malabar Rice Boat</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">Unique dining on a traditional kettuvallam converted into a fine-dining restaurant. Stunning backwater views and world-class Kerala cuisine. Budget ₹4,000-10,000.</p>
                  </div>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY TIPS ===== */}
              <section id="photography-tips" className="mt-24 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography Tips
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kochi Proposal Photography Guide
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Times for Photos</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Golden hour in Kochi is 4:30-5:30 PM in winter and 5:00-6:00 PM in summer. The soft, warm light creates a natural glow and eliminates harsh shadows. For Fort Kochi waterfront proposals, position yourselves with the Chinese Fishing Nets in the background for stunning silhouettes against the golden sky. On backwaters, the golden light reflecting on the still water creates breathtaking reflections. At Cherai Beach, the low-angle sun creates long, romantic shadows on the sand.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Hiring a Photographer</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Hire a local Kochi photographer who knows the best Fort Kochi sunset spots, backwater locations, and lighting conditions. A hidden photographer with a zoom lens (70-200mm) can capture the surprise moment without being noticed. Budget ₹5,000-15,000 for a professional proposal photography package. Many offer ring-holding services and can help coordinate the perfect moment. Book at least two weeks in advance during peak season.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Monsoon Photography</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Kochi's monsoon can create beautiful moody photos. The wet sand on Cherai Beach reflects the sky dramatically. Rain on the Fort Kochi waterfront creates atmospheric reflections. Houseboats against dark, dramatic monsoon clouds make for stunning, artistic proposal photos. Always carry an umbrella and a protective cover for your camera gear. Indoor venues with large windows — like Brunton Boatyard or Seagull — offer covered options with natural light.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Composition Tips</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      For Fort Kochi proposals, frame the Chinese Fishing Nets as a dramatic foreground element. On houseboats, use the deck railing and the backwater vista as a natural frame. At Mattancherry Palace, the traditional Kerala architecture provides stunning geometric backdrops. For night proposals at Marine Drive, use the city lights reflecting on the water as a bokeh background. Drone photography offers spectacular aerial views of Fort Kochi and the backwaters — check local regulations before flying.
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Photography Tip:</strong> For the most dramatic Kochi proposal photos, position yourselves at the Fort Kochi Chinese Fishing Nets 30 minutes before sunset. The golden light combined with the historic harbour creates magazine-worthy images. For houseboat proposals, the open upper deck offers the best vantage point for photos. Always have your photographer scout the location at the same time of day beforehand. For beach proposals, check the tide timings — low tide offers more sand space and better compositions with the coconut palms.
                  </p>
                </div>
              </section>

              {/* ===== PROPOSAL PLANNING CHECKLIST ===== */}
              <section id="planning-checklist" className="mt-24 scroll-mt-24" aria-labelledby="checklist-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Checklist
                </p>
                <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Kochi Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Use this checklist to ensure every detail of your Kochi proposal is perfectly planned.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { item: "Choose the ring — allow 2-4 weeks for custom designs", icon: "💍" },
                    { item: "Select your proposal location from this guide", icon: "📍" },
                    { item: "Order flowers — roses, orchids, or your partner's favourite", icon: "💐" },
                    { item: "Book the restaurant — Fort Kochi waterfront or luxury hotel", icon: "🍽️" },
                    { item: "Check the weather forecast — have a backup plan", icon: "🌤️" },
                    { item: "Arrange transportation — book a taxi or private car", icon: "🚕" },
                    { item: "Time the sunset — arrive 30 minutes early", icon: "⏰" },
                    { item: "Plan the music — create a playlist with a portable speaker", icon: "🎵" },
                    { item: "Hire a photographer — book 2 weeks in advance", icon: "📸" },
                    { item: "Make the reservation — inform the venue about your proposal", icon: "📋" },
                    { item: "Choose your words — write your proposal speech", icon: "💌" },
                    { item: "Book houseboat in advance — popular sunset slots sell out", icon: "⛵" },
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
                  Common Kochi Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Proposing at Fort Kochi on a weekend without planning", fix: "The waterfront gets packed on weekends, especially during peak season and the Biennale. Go on a Tuesday or Wednesday for a peaceful, crowd-free experience." },
                    { mistake: "Not booking the houseboat in advance", fix: "Sunset houseboat slots are the most popular and sell out days in advance during peak season. Book at least 3-5 days ahead, especially November-February." },
                    { mistake: "Forgetting about Kochi's humidity", fix: "Even in winter, Kochi can be humid. Choose breathable fabrics like cotton or linen. Have water handy. Avoid heavy suits or synthetic materials." },
                    { mistake: "Ignoring the houseboat boarding point location", fix: "Houseboats depart from various points — Fort Kochi jetty, Marine Drive, or Kumarakom. Confirm the exact boarding point and allow 30 minutes extra travel time." },
                    { mistake: "Not having a monsoon backup plan", fix: "June-September brings heavy but short downpours. Always have an indoor backup venue like Brunton Boatyard or a Fort Kochi café. Check the weekly forecast." },
                    { mistake: "Proposing during the Biennale without planning", fix: "The Kochi-Muziris Biennale (Dec-Mar) brings massive crowds to Fort Kochi and Mattancherry. Book accommodations 6-8 weeks ahead and expect crowds at all heritage spots." },
                    { mistake: "Choosing a restaurant without advance notice", fix: "Always call Fort Kochi restaurants 3-5 days ahead. The staff can arrange special seating near the window, dessert surprises, and hide a photographer." },
                    { mistake: "Skipping the post-proposal plan", fix: "Plan where you'll go after — a celebratory dinner at a Fort Kochi restaurant, a night walk along the waterfront, or a call to family. The moment shouldn't end awkwardly." },
                    { mistake: "Not checking Chinese Fishing Net operational hours", fix: "The nets are operational during daylight hours and early evening. At night they are illuminated but not operational for fishing. Check with local operators for the best timings." },
                    { mistake: "Forgetting to check local holiday calendars", fix: "Check Kerala's holiday calendar — Onam, Christmas, and New Year bring crowds and higher rates. Some museums and heritage sites close on Mondays or public holidays." },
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
                  Everything About <strong>Kochi Proposal Ideas</strong>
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
                    Planning a proposal involves more than just choosing a location. Find the perfect words, gifts, and ideas to complement your Kochi proposal plan.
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
                      Our editorial team researched each Kochi proposal location using official tourism information from Kerala Tourism, local travel resources, and verified visitor guidance to create these recommendations.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Locally Informed</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Location details are compiled from official sources, Kerala Tourism Development Corporation, and community knowledge. We continuously update our information as venues and prices change.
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
                  <span>Sources: Kerala Tourism Board, local travel resources, community insights</span>
                </div>
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <p className="text-[12px] leading-[1.7] text-amber-800">
                    <strong>Disclaimer:</strong> Proposal ideas and suggestions on LoveVerse are for informational and inspirational purposes only. Every relationship is unique, and we recommend adapting any idea to suit your partner's personality and preferences. Budget figures are estimates and may vary.
                  </p>
                </div>
                <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
                  <p className="text-[12px] leading-[1.7] text-blue-800">
                    <strong>External Fact Verification:</strong> Details such as florist names, cake shop names, event dates, and pricing mentioned in this guide are based on information available as of July 2026. These details can change over time. We recommend verifying directly with the service provider before making arrangements. LoveVerse is not affiliated with any of the businesses mentioned and does not guarantee the accuracy of third-party information.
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
              <span className="block italic text-[#B76E79]">Kochi Proposal?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From Fort Kochi sunsets and backwater houseboat cruises to Cherai Beach and Brunton Boatyard luxury — choose your perfect spot, plan the details, and create a Kochi proposal they'll remember forever.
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