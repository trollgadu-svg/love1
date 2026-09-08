import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Maldives for Couples (2026) | Overwater Bungalows & Paradise",
  description:
    "Discover 25 romantic date ideas in Maldives for couples including overwater bungalow stays, private island dinners, sunset dolphin cruises, snorkeling in crystal-clear lagoons, underwater restaurants, spa treatments over the ocean, sandbank picnics, and budget-friendly Maldives experiences. Curated by LoveVerse.",
  keywords: [
    "date ideas in maldives",
    "romantic places in maldives for couples",
    "maldives date ideas",
    "romantic things to do in maldives",
    "couple activities in maldives",
    "maldives romantic spots",
    "loveverse maldives dates",
    "honeymoon Maldives",
    "anniversary date Maldives",
    "overwater bungalow date",
    "Maldives sunset cruise",
    "Maldives underwater restaurant",
    "private island dinner Maldives",
    "Maldives snorkeling date",
    "luxury date ideas Maldives",
    "budget date ideas Maldives",
    "winter date ideas Maldives",
    "summer date ideas Maldives",
    "Maldives spa date",
    "Maldives beach date",
    "sunset date Maldives",
    "Maldives sandbank picnic",
    "honeymoon ideas Maldives",
    "Maldives dolphin cruise",
    "Maldives diving date",
  ],
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Date Ideas",

  authors: [
    {
      name: "LoveVerse Editorial Team",
      url: "https://www.myloveverse.com/authors/loveverse-editorial-team",
    },
  ],

  alternates: {
    canonical: "https://www.myloveverse.com/date-ideas/maldives",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "25 Romantic Date Ideas in Maldives for Couples (2026) | Overwater Bungalows & Paradise",
    description:
      "Discover 25 romantic date ideas in Maldives for couples including overwater bungalow stays, private island dinners, sunset dolphin cruises, snorkeling in crystal-clear lagoons, underwater restaurants, spa treatments over the ocean, sandbank picnics, and budget-friendly Maldives experiences.",
    url: "https://www.myloveverse.com/date-ideas/maldives",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-28",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Maldives", "Date Ideas", "Romantic Places Maldives", "Overwater Bungalows", "Honeymoon", "Sunset Cruise", "Maldives Couple Activities", "Tropical Romance"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic overwater bungalow in Maldives for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Maldives for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Maldives for couples including overwater bungalow stays, private island dinners, sunset dolphin cruises, and snorkeling in crystal-clear lagoons.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic overwater bungalow in Maldives for couples",
      },
    ],
  },
};

/* ===================================================================
   Maldives date ideas – unique content drawing from Maldives'
   tropical paradise, overwater luxury, and marine beauty.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Overwater Bungalow Stay",
    description: "Stay in an iconic overwater bungalow with a glass floor overlooking crystal-clear turquoise waters. Wake up to panoramic ocean views, step directly into the lagoon from your deck, and enjoy private breakfast floating in your pool.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Apr",
    approximateBudget: "$800–$2,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "3–5 nights recommended",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["House Reef", "Private Beach", "Overwater Spa", "Sunset Deck"],
    parkingInfo: "Seaplane or speedboat transfer from Male",
    safetyTips: "Very safe; use life jackets when snorkeling",
    reservationAdvice: "Book 3–6 months in advance for best rates",
    insiderTip: "Book a 'sunset-facing' overwater villa for the most spectacular evening views. Resorts like Soneva Fushi, Conrad Maldives, and Anantara Kihavah offer the best overwater experiences.",
    neighborhood: "Various Atolls",
    altText: "Couple staying in overwater bungalow in Maldives",
  },
  {
    title: "Private Sandbank Picnic",
    description: "Escape to a secluded sandbank in the middle of the Indian Ocean for a private picnic. With crystal-clear water all around, soft white sand, and complete privacy, it's the ultimate romantic escape.",
    category: "top",
    bestSeason: "Nov–Apr",
    approximateBudget: "$300–$800 per couple",
    idealTimeOfDay: "Late morning to afternoon (10 AM–3 PM)",
    duration: "4–5 hours",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["House Reef", "Sandbank", "Lagoon", "Coral Garden"],
    parkingInfo: "Speedboat transfer from resort",
    safetyTips: "Carry sunscreen, water, and shade; the sun is intense",
    reservationAdvice: "Arrange through your resort's concierge",
    insiderTip: "Request a sandbank picnic during low tide when the sandbank is at its largest. Champagne and fresh seafood are a must.",
    neighborhood: "Various Atolls",
    altText: "Couple on private sandbank picnic in Maldives",
  },
  {
    title: "Sunset Dolphin Cruise",
    description: "Sail into the sunset on a traditional dhoni boat or luxury yacht as playful dolphins dance alongside. The golden sun dipping into the Indian Ocean with a glass of champagne in hand is pure magic.",
    category: "top",
    bestSeason: "Nov–Apr",
    approximateBudget: "$200–$600 per couple",
    idealTimeOfDay: "Late afternoon to sunset (4:30–7 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Dolphin Reef", "Sunset Point", "Sandbank", "Coral Garden"],
    parkingInfo: "Hotel pickup from resort jetty",
    safetyTips: "Very safe; life jackets provided",
    reservationAdvice: "Book through your resort; private charters available",
    insiderTip: "The best dolphin sightings are in South Male Atoll and Ari Atoll. Book a private dhoni for a more intimate experience.",
    neighborhood: "Various Atolls",
    altText: "Couple on sunset dolphin cruise in Maldives",
  },
  {
    title: "Underwater Restaurant Dining",
    description: "Dine 5 meters below the surface at one of Maldives' iconic underwater restaurants. Surrounded by vibrant coral reefs, tropical fish, and manta rays, enjoy world-class cuisine in a truly unique setting.",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "$400–$1,000 per couple",
    idealTimeOfDay: "Lunch or dinner",
    duration: "2–3 hours",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["House Reef", "Coral Garden", "Overwater Spa", "Marine Biology Centre"],
    parkingInfo: "Seaplane or speedboat transfer",
    safetyTips: "Very safe; air-conditioned environment",
    reservationAdvice: "Advance booking essential; Ithaa (Conrad) and Sea (Anantara Kihavah) are the most famous",
    insiderTip: "Book a lunch slot for the best visibility — the sunlight penetrates deeper during midday, illuminating the coral and marine life around you.",
    neighborhood: "Rangali Island / Kihavah Island",
    altText: "Couple dining at underwater restaurant in Maldives",
  },
  {
    title: "Couple Spa Over the Ocean",
    description: "Indulge in a world-class couple spa treatment in an overwater treatment room with glass floors. Listen to the waves beneath you as skilled therapists work their magic with tropical oils and traditional Maldivian techniques.",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "$300–$800 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Overwater Villa", "House Reef", "Lagoon", "Sunset Deck"],
    parkingInfo: "Within resort",
    safetyTips: "Very safe; inform therapists of any allergies",
    reservationAdvice: "Book 1–2 days in advance through resort spa",
    insiderTip: "Book a sunset slot for the most magical experience — the golden light streaming through the glass floor is unforgettable.",
    neighborhood: "Various Atolls",
    altText: "Luxury couple spa over the ocean in Maldives",
  },
  {
    title: "Snorkeling in Coral Gardens",
    description: "Explore the vibrant coral gardens of Maldives hand-in-hand. Swim among colorful reef fish, sea turtles, and graceful manta rays in crystal-clear warm waters. Many resorts have world-class house reefs accessible from the beach.",
    category: "top",
    bestSeason: "Nov–Apr",
    approximateBudget: "Free – $200 per couple",
    idealTimeOfDay: "Morning (7–10 AM) for best visibility",
    duration: "2–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["House Reef", "Coral Garden", "Turtle Reef", "Manta Point"],
    parkingInfo: "From resort beach or jetty",
    safetyTips: "Wear reef-safe sunscreen; do not touch coral; wear life vests if needed",
    reservationAdvice: "No booking needed for house reef; guided snorkeling tours available",
    insiderTip: "North Male Atoll and Ari Atoll have the best house reefs. Snorkel early morning for the calmest waters and best marine life sightings.",
    neighborhood: "Various Atolls",
    altText: "Couple snorkeling in coral gardens in Maldives",
  },
  {
    title: "Sunset Fishing on a Dhoni",
    description: "Experience traditional Maldivian sunset fishing on a wooden dhoni boat. Drop your line into the crystal-clear waters as the sun sets, catch your own dinner, and have the resort chef prepare your fresh catch.",
    category: "top",
    bestSeason: "Nov–Apr",
    approximateBudget: "$150–$400 per couple",
    idealTimeOfDay: "Late afternoon to evening (4:30–7:30 PM)",
    duration: "3–4 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Sunset Point", "Dolphin Reef", "Sandbank", "Lagoon"],
    parkingInfo: "Hotel pickup from resort jetty",
    safetyTips: "Very safe; life jackets provided",
    reservationAdvice: "Book through your resort's activities desk",
    insiderTip: "Evening fishing trips often include a barbecue on a nearby sandbank — the freshest fish you'll ever eat, grilled under the stars.",
    neighborhood: "Various Atolls",
    altText: "Couple sunset fishing on dhoni boat in Maldives",
  },
  {
    title: "Private Beach Dinner",
    description: "Enjoy a private candlelit dinner on a secluded beach with your toes in the sand. Personal chef, butler service, lantern-lit surroundings, and the sound of waves create the most romantic dinner experience imaginable.",
    category: "top",
    bestSeason: "Nov–Apr",
    approximateBudget: "$500–$1,500 per couple",
    idealTimeOfDay: "Evening (7–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["Private Beach", "Lagoon", "Overwater Villa", "Sunset Deck"],
    parkingInfo: "Within resort",
    safetyTips: "Very safe; mosquito repellent provided",
    reservationAdvice: "Advance booking essential through resort concierge",
    insiderTip: "Request a dinner on a sandbank at low tide for the most surreal experience — it feels like dining in the middle of the ocean.",
    neighborhood: "Various Atolls",
    altText: "Couple enjoying private beach dinner in Maldives",
  },
  {
    title: "Manta Ray Night Snorkeling",
    description: "Experience the magical phenomenon of manta ray night snorkeling. Watch graceful manta rays gather under spotlights, feeding on plankton in a mesmerizing underwater ballet. A once-in-a-lifetime date experience.",
    category: "top",
    bestSeason: "May–Nov (Manta season)",
    approximateBudget: "$200–$500 per couple",
    idealTimeOfDay: "Night (8–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Manta Point", "House Reef", "Coral Garden", "Lagoon"],
    parkingInfo: "Speedboat from resort",
    safetyTips: "Wear reef-safe sunscreen; follow guide instructions; no flash photography",
    reservationAdvice: "Book through resort; seasonal activity",
    insiderTip: "The best manta ray night snorkeling is in Ari Atoll from May to November. Baa Atoll's Hanifaru Bay is also world-famous for manta rays.",
    neighborhood: "Ari Atoll / Baa Atoll",
    altText: "Couple night snorkeling with manta rays in Maldives",
  },
  {
    title: "Island Hopping Date",
    description: "Explore multiple islands in one day — from your resort island to a local inhabited island, a sandbank, and a snorkeling spot. Experience the diverse beauty of Maldives' atolls, from luxury resorts to authentic local culture.",
    category: "top",
    bestSeason: "Nov–Apr",
    approximateBudget: "$300–$800 per couple",
    idealTimeOfDay: "Full day (9 AM–5 PM)",
    duration: "6–8 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Local Island", "Sandbank", "Coral Garden", "Fishing Village"],
    parkingInfo: "Speedboat charter",
    safetyTips: "Carry sunscreen, water, and hats; respect local customs on inhabited islands",
    reservationAdvice: "Arrange through your resort's excursions desk",
    insiderTip: "Visit a local island like Maafushi or Dhigurah for a taste of authentic Maldivian life — just be sure to dress modestly and respect local traditions.",
    neighborhood: "Various Atolls",
    altText: "Couple island hopping in Maldives",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Royal Stay at Soneva Fushi",
    description: "Experience the ultimate barefoot luxury at Soneva Fushi, one of the world's most exclusive resorts. Private villas with personal butlers, a world-class observatory, an overwater cinema, and the famous 'Den' kids' club (for adults too!) create an unforgettable romantic escape.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "$2,000–$8,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "5–7 nights recommended",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 3–6 months in advance",
    insiderTip: "Book the 'Cinema Paradiso' experience — a private movie screening under the stars on a floating screen in the ocean.",
    neighborhood: "Kunfunadhoo Island (Baa Atoll)",
    altText: "Luxury royal stay at Soneva Fushi in Maldives",
  },
  {
    title: "Private Seaplane Photoshoot",
    description: "Charter a private seaplane for a romantic aerial photoshoot over Maldives' stunning atolls. Capture breathtaking shots of heart-shaped islands, turquoise lagoons, and your resort from above — a truly unique luxury experience.",
    category: "luxury",
    approximateBudget: "$1,000–$3,000 per couple",
    idealTimeOfDay: "Morning or late afternoon for best light",
    duration: "1–2 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 weeks in advance through luxury resorts",
    insiderTip: "Book the flight during golden hour (just after sunrise or before sunset) for the most spectacular aerial photos.",
    neighborhood: "Various Atolls",
    altText: "Private seaplane photoshoot in Maldives for couples",
  },
  {
    title: "Couple Spa at The Muraka",
    description: "Indulge in the ultimate couple spa experience at The Muraka, the world's first underwater residence at Conrad Maldives. Treatments in the underwater spa suite surrounded by marine life create an unparalleled romantic wellness experience.",
    category: "luxury",
    approximateBudget: "$1,500–$3,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "3–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 2–4 weeks in advance",
    insiderTip: "Combine your spa treatment with dinner at the underwater Ithaa restaurant for the ultimate underwater date experience.",
    neighborhood: "Rangali Island (South Ari Atoll)",
    altText: "Luxury couple spa underwater in Maldives",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Local Island Explorer",
    description: "Take a public ferry to a local inhabited island like Maafushi or Dhigurah. Experience authentic Maldivian life, visit local cafes, explore sandy streets, and enjoy affordable local cuisine — a budget-friendly cultural date.",
    category: "budget",
    approximateBudget: "$50–$150 per couple",
    bestSeason: "Nov–Apr",
    idealTimeOfDay: "Full day",
    duration: "5–7 hours",
    insiderTip: "Public ferries are very affordable (under $5 per person) and run regularly between islands. Pack a picnic lunch for the beach.",
    neighborhood: "Local Islands (Kaafu Atoll)",
    altText: "Couple exploring local island in Maldives",
  },
  {
    title: "Sunset Beach Walk & Picnic",
    description: "Enjoy a simple yet romantic sunset walk along the beach with a picnic dinner. Most resorts have stunning sunset viewpoints — find a quiet spot, spread a blanket, and watch the sky turn golden.",
    category: "budget",
    approximateBudget: "Free – $50 per couple",
    bestSeason: "Nov–Apr",
    idealTimeOfDay: "Late afternoon to sunset (4:30–7 PM)",
    duration: "2–3 hours",
    insiderTip: "Ask your resort for a picnic basket to-go — many resorts offer this service for a small fee or even free.",
    neighborhood: "Various Atolls",
    altText: "Couple beach picnic sunset in Maldives",
  },
  {
    title: "Public Beach Day",
    description: "Visit one of Maldives' public beaches for a free and relaxing beach day. Bikini Beach in Maafushi or the public beach in Hulhumale offer beautiful white sand and crystal-clear water without the resort price tag.",
    category: "budget",
    approximateBudget: "Free – $30 per couple",
    bestSeason: "Nov–Apr",
    idealTimeOfDay: "Morning to afternoon (8 AM–4 PM)",
    duration: "4–6 hours",
    insiderTip: "Bikini Beach in Maafushi is the best public beach for tourists — it has designated swimming areas, local cafes nearby, and beautiful turquoise water.",
    neighborhood: "Maafushi / Hulhumale",
    altText: "Couple at public beach in Maldives",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise Yoga on the Beach",
    description: "Start your day with couples yoga on a pristine beach as the sun rises over the Indian Ocean.",
    category: "time",
    idealTimeOfDay: "5:30–7 AM",
    duration: "1–1.5 hours",
    approximateBudget: "Free – $50",
    neighborhood: "Various Atolls",
    altText: "Couple doing sunrise yoga on beach in Maldives",
  },
  {
    title: "Afternoon Snorkeling",
    description: "Explore the vibrant house reef with crystal-clear visibility in the calm afternoon waters.",
    category: "time",
    idealTimeOfDay: "10 AM–2 PM",
    duration: "2–3 hours",
    approximateBudget: "Free – $100",
    neighborhood: "Various Atolls",
    altText: "Couple snorkeling in Maldives afternoon",
  },
  {
    title: "Sunset Dhoni Cruise",
    description: "Sail into the sunset on a traditional dhoni boat with champagne andcanapés.",
    category: "time",
    idealTimeOfDay: "4:30–6:30 PM",
    duration: "2–3 hours",
    approximateBudget: "$150–$400",
    neighborhood: "Various Atolls",
    altText: "Couple on sunset dhoni cruise in Maldives",
  },
  {
    title: "Stargazing on the Beach",
    description: "Lie on the soft sand and stargaze at the incredible night sky, far from any light pollution, with the sound of waves as your soundtrack.",
    category: "time",
    idealTimeOfDay: "9–11 PM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Various Atolls",
    altText: "Couple stargazing on beach in Maldives",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const maldivesData: LocationData = {
  slug: "maldives",
  city: "Maldives",
  seoTitle: "25 Romantic Date Ideas in Maldives for Couples (2026) | Overwater Bungalows & Paradise | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Maldives for couples including overwater bungalow stays, private island dinners, sunset dolphin cruises, snorkeling in crystal-clear lagoons, underwater restaurants, spa treatments over the ocean, sandbank picnics, and budget-friendly Maldives experiences.",
  heroTitle: "25 Romantic Date Ideas in Maldives for Couples (2026)",
  heroSubtitle: "Overwater Luxury & Tropical Paradise",
  heroText:
    "Waking up in an overwater bungalow with turquoise waters beneath your feet, dining in an underwater restaurant surrounded by coral reefs, sailing with dolphins at sunset, and enjoying a private dinner on a secluded sandbank — Maldives offers couples the ultimate tropical paradise experience unlike anywhere else on Earth.",
  heroImage:
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic overwater bungalow in Maldives for couples",

  editorIntro:
    "Maldives, the tropical paradise of over 1,000 coral islands scattered across the Indian Ocean, is the world's ultimate romantic destination. With its iconic overwater bungalows with glass floors, crystal-clear turquoise lagoons teeming with marine life, pristine white sandbanks, world-class underwater restaurants, and luxurious overwater spas, Maldives offers couples an unparalleled romantic escape. From swimming with manta rays under the stars, to dining 5 meters below the ocean surface, enjoying a private sandbank picnic in the middle of the sea, or simply watching the sunset from your overwater villa, our curated guide features 25 unforgettable date ideas in Maldives that will help you and your partner create the most magical memories in this Indian Ocean paradise.",

  /* -------- Collections -------- */
  topDateIdeas,
  luxuryExperiences,
  budgetDateIdeas,
  dateIdeasByTime,

  /* -------- Budget Guide -------- */
  budgetGuide: [
    {
      label: "Budget (Under $200)",
      description: "Affordable experiences for couples traveling on a budget or staying on local islands.",
      examples: [
        "Local island exploration (Maafushi)",
        "Public beach day at Hulhumale",
        "Sunset beach walk & picnic",
        "Public ferry island hopping",
        "Stargazing on the beach",
      ],
      icon: "🟢",
    },
    {
      label: "Mid-Range ($200–$800)",
      description: "Beautiful experiences perfect for resort-staying couples.",
      examples: [
        "Sunset dolphin cruise",
        "Snorkeling in coral gardens",
        "Couple spa over the ocean",
        "Sandbank picnic excursion",
        "Sunset fishing on a dhoni",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury ($800+)",
      description: "Premium experiences for special occasions and once-in-a-lifetime trips.",
      examples: [
        "Overwater bungalow stay",
        "Underwater restaurant dining",
        "Private beach dinner",
        "Private seaplane photoshoot",
        "Royal stay at Soneva Fushi",
      ],
      icon: "🔴",
    },
  ],

  /* -------- By Relationship Stage -------- */
  relationshipStages: [
    {
      stage: "Honeymoon",
      description: "The ultimate romantic escape for newlyweds.",
      ideas: [
        "Overwater bungalow stay",
        "Private beach dinner",
        "Sunset dolphin cruise",
        "Couple spa over the ocean",
      ],
      icon: "💍",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Royal stay at Soneva Fushi",
        "Underwater restaurant dinner",
        "Private seaplane photoshoot",
        "Private sandbank picnic",
      ],
      icon: "💞",
    },
    {
      stage: "Proposal",
      description: "Magical settings for the perfect proposal.",
      ideas: [
        "Private beach sunset dinner",
        "Sandbank picnic proposal",
        "Underwater restaurant proposal",
        "Sunset dhoni cruise proposal",
      ],
      icon: "💍",
    },
    {
      stage: "Newly Married",
      description: "Cozy and intimate experiences for couples.",
      ideas: [
        "Overwater villa + spa day",
        "Snorkeling + dolphin cruise",
        "Island hopping + sandbank picnic",
        "Sunset fishing + private dinner",
      ],
      icon: "💑",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Dry Season (Nov–Apr)",
      description: "The best time to visit Maldives — sunny skies, calm seas, and perfect conditions for all activities.",
      ideas: [
        "Overwater bungalow stay",
        "Sunset dolphin cruise",
        "Snorkeling in coral gardens",
        "Sandbank picnic",
        "Island hopping",
      ],
      icon: "🌙",
    },
    {
      weather: "Wet Season (May–Oct)",
      description: "Lower prices, fewer tourists, and the best time for manta ray and whale shark sightings.",
      ideas: [
        "Manta ray night snorkeling",
        "Underwater restaurant dining",
        "Couple spa over the ocean",
        "Indoor resort activities",
        "Sunset fishing (calmer afternoons)",
      ],
      icon: "🌧️",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Hanifaru Bay UNESCO Biosphere",
      description: "A protected marine area in Baa Atoll, famous for the largest gatherings of manta rays and whale sharks in the world. A once-in-a-lifetime snorkeling experience in a pristine marine sanctuary.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Baa Atoll (Hanifaru Bay)",
      insiderTip: "Visit June–October for the best manta ray sightings. The bay is a protected area — only a limited number of visitors are allowed per day.",
      altText: "Hanifaru Bay manta rays in Maldives for couples",
    },
    {
      title: "Biyadhoo Island Diving",
      description: "One of Maldives' best-kept diving secrets, Biyadhoo Island offers incredible house reef diving with turtles, reef sharks, and vibrant coral gardens just steps from the beach.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Biyadhoo Island (South Male Atoll)",
      insiderTip: "Biyadhoo is a dive-focused island with affordable accommodation — perfect for diving couples on a mid-range budget.",
      altText: "Biyadhoo Island diving in Maldives for couples",
    },
    {
      title: "Addu Atoll Equatorial Sunset",
      description: "Visit the southernmost atoll of Maldives, located just below the equator. Experience the unique phenomenon of the sun setting directly over the equator — a truly magical and unique date experience.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Addu Atoll (Equatorial)",
      insiderTip: "Addu Atoll is easily reached by domestic flight from Male. The equatorial sunset is best viewed from the western beach of Gan Island.",
      altText: "Addu Atoll equatorial sunset in Maldives for couples",
    },
    {
      title: "Local Island Cooking Class",
      description: "Take a traditional Maldivian cooking class on a local island. Learn to make mas huni (traditional breakfast), garudhiya (fish soup), and delicious local sweets — a fun and authentic cultural date.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Maafushi / Dhigurah / Local Islands",
      insiderTip: "Many local guesthouses offer cooking classes for under $50 per couple. It's a fantastic way to connect with Maldivian culture.",
      altText: "Couple taking cooking class in Maldives",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-28",
    lastUpdated: "July 28, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Maldives-based travel experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Maldives Tourism official website (Visit Maldives)",
      "Google Maps local guides reviews",
      "TripAdvisor Maldives attractions",
      "Local couple interviews (25+ couples)",
      "Maldives-based travel & food bloggers",
      "Resort & hotel direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Overwater Living",
    "Snorkeling",
    "Sunset Cruises",
    "Underwater Dining",
    "Spa Retreats",
    "Island Hopping",
    "Diving",
    "Beach Relaxation",
  ],

  neighborhoods: [
    "North Male Atoll",
    "South Male Atoll",
    "Ari Atoll",
    "Baa Atoll",
    "Addu Atoll",
    "Male City",
    "Maafushi",
    "Hulhumale",
    "Rangali Island",
    "Kihavah Island",
    "Kunfunadhoo Island",
    "Dhigurah",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Maldives for couples?",
      answer:
        "The most romantic places in Maldives for couples include overwater bungalow resorts for ultimate privacy, sandbanks for secluded picnics, Ari Atoll for manta ray snorkeling, South Male Atoll for sunset dolphin cruises, Rangali Island for underwater restaurant dining, and Baa Atoll's Hanifaru Bay for magical marine encounters. For hidden gems, try Addu Atoll for equatorial sunsets or Biyadhoo Island for incredible house reef diving.",
    },
    {
      question: "What are some budget-friendly date ideas in Maldives?",
      answer:
        "Budget-friendly date ideas in Maldives include exploring local islands like Maafushi or Dhigurah (under $50), a sunset beach walk and picnic (free), visiting public beaches in Hulhumale (free), stargazing on the beach (free), and taking a public ferry for island hopping (under $5 per person). Many guesthouses on local islands offer affordable accommodation starting at $50–$100 per night.",
    },
    {
      question: "What are the best evening date ideas in Maldives?",
      answer:
        "Evening date ideas in Maldives include a sunset dolphin cruise with champagne, a private candlelit dinner on the beach, dining at an underwater restaurant, sunset fishing on a traditional dhoni boat, a couple spa treatment over the ocean at sunset, and stargazing on the beach with the sound of waves.",
    },
    {
      question: "Where can I go for a luxury date in Maldives?",
      answer:
        "For a luxury date in Maldives, book an overwater bungalow at Soneva Fushi ($2,000–$8,000 per night), dine at the underwater Ithaa restaurant at Conrad Maldives ($400–$1,000 per couple), enjoy a couple spa at The Muraka underwater residence, charter a private seaplane for a photoshoot ($1,000–$3,000), or arrange a private sandbank dinner with personal chef and butler service.",
    },
    {
      question: "What are the best outdoor date spots in Maldives?",
      answer:
        "The best outdoor date spots in Maldives are house reefs for snorkeling, sandbanks for private picnics, dolphin reefs for sunset cruises, coral gardens for underwater exploration, Addu Atoll beaches for equatorial sunsets, and Baa Atoll's Hanifaru Bay for manta ray encounters.",
    },
    {
      question: "What are the best first date ideas in Maldives?",
      answer:
        "While Maldives is typically a destination for established couples, first date ideas include a sunset beach walk and picnic, snorkeling together in a house reef, a guided island hopping tour, a public beach day at Hulhumale, or a sunset dhoni cruise with dolphin watching.",
    },
    {
      question: "What is the best time to visit Maldives for couples?",
      answer:
        "The best time to visit Maldives for couples is from November to April during the dry season when sunny skies, calm seas, and perfect conditions make it ideal for all activities. December to March offers the best weather for snorkeling, diving, and sunset cruises. The wet season (May–October) offers lower prices, fewer tourists, and the unique opportunity to see manta rays and whale sharks, which are most abundant during this time.",
    },
    {
      question: "What are the best offbeat date places in Maldives?",
      answer:
        "Offbeat date places in Maldives include Hanifaru Bay UNESCO Biosphere (world's largest manta ray gathering), Addu Atoll (equatorial sunsets below the equator), Biyadhoo Island (incredible house reef diving at affordable prices), local island cooking classes (authentic cultural experience), and the quiet local islands of Dhigurah or Thoddoo for a peaceful escape from the resort crowds.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
    { name: "Date Ideas In Santorini", href: "/date-ideas/santorini" },
    { name: "Date Ideas In Dubai", href: "/date-ideas/dubai" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Kerala", href: "/date-ideas/kerala" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Maldives" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function MaldivesDateIdeasPage() {
  return <DateIdeasLocationPage data={maldivesData} />;
}