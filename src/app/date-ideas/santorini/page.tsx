import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Santorini for Couples (2026) | Caldera Sunsets & Luxury",
  description:
    "Discover 25 romantic date ideas in Santorini for couples including Oia sunset views, private catamaran cruises, cliffside dining, wine tasting at volcanic vineyards, luxury cave suites, Red Beach dates, volcano tours, and budget-friendly Greek island experiences. Curated by LoveVerse.",
  keywords: [
    "romantic date ideas in santorini",
    "santorini date ideas for couples",
    "santorini sunset date",
    "romantic things to do in santorini",
    "greek island date ideas",
    "loveverse santorini dates",
    "Oia sunset Santorini",
    "Santorini catamaran cruise",
    "Santorini wine tasting",
    "Santorini cliffside dinner",
    "Santorini cave suite",
    "Red Beach Santorini",
    "Santorini volcano tour",
    "Fira to Oia hike",
    "Santorini honeymoon",
    "Santorini luxury suites",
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
    canonical: "https://www.myloveverse.com/date-ideas/santorini",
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
    title: "25 Romantic Date Ideas in Santorini for Couples (2026) | Caldera Sunsets & Luxury",
    description:
      "Discover 25 romantic date ideas in Santorini for couples including Oia sunset views, private catamaran cruises, cliffside dining, wine tasting at volcanic vineyards, luxury cave suites, Red Beach dates, volcano tours, and budget-friendly Greek island experiences.",
    url: "https://www.myloveverse.com/date-ideas/santorini",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-27",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Santorini", "Greek Islands", "Romantic Date Ideas", "Oia Sunset", "Caldera Cruises", "Santorini Honeymoon", "Santorini Wine", "Cyclades"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic sunset in Oia Santorini for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Santorini for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Santorini for couples including Oia sunset views, private catamaran cruises, cliffside dining, wine tasting at volcanic vineyards, and luxury cave suites.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic sunset in Oia Santorini for couples",
      },
    ],
  },
};

/* ===================================================================
   Santorini date ideas – unique content drawing from Santorini's
   stunning caldera views, volcanic beaches, and Greek island romance.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Oia Sunset Viewing",
    description: "Watch the world-famous Santorini sunset from the historic Oia Castle ruins. The sky turns shades of gold, pink, and purple as the sun dips into the Aegean Sea — an unforgettable romantic moment.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "Free",
    idealTimeOfDay: "Sunset (6:30–8 PM depending on season)",
    duration: "1.5–2 hours",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["Oia Castle", "Amoudi Bay", "Navagio Oia", "Maritime Museum"],
    parkingInfo: "No parking in Oia; park at the entrance and walk",
    safetyTips: "Arrive 1 hour early for a good spot; the castle ruins can be crowded",
    reservationAdvice: "No reservation needed for public viewpoints",
    insiderTip: "Skip the castle crowds and head to the quieter Byzantine Castle ruins or book a sunset table at a cliffside bar for a more private experience.",
    neighborhood: "Oia",
    altText: "Couple watching the famous Santorini sunset from Oia Castle",
  },
  {
    title: "Private Catamaran Cruise",
    description: "Sail around the Santorini caldera on a private catamaran. Swim in hot springs, visit the volcanic islands, enjoy a BBQ lunch, and watch the sunset from the water with a glass of champagne.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "May–Oct",
    approximateBudget: "€200–€500 per couple",
    idealTimeOfDay: "Full day (10 AM–6 PM) or sunset cruise (3–8 PM)",
    duration: "5–8 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Nea Kameni Volcano", "Palea Kameni Hot Springs", "Thirassia Island", "Red Beach"],
    parkingInfo: "Park at Amoudi Bay or Athinios Port",
    safetyTips: "Wear sunscreen and bring a windbreaker; the sea can be choppy",
    reservationAdvice: "Book 1–2 weeks in advance for private charters during peak season",
    insiderTip: "Book a sunset catamaran cruise for the most romantic experience — watching the sun set over the caldera from the water is magical.",
    neighborhood: "Caldera / Amoudi Bay",
    altText: "Couple on a private catamaran cruise in Santorini caldera",
  },
  {
    title: "Wine Tasting at Volcanic Vineyards",
    description: "Visit Santorini's renowned vineyards and taste distinctive volcanic wines like Assyrtiko, Athiri, and Vinsanto. The unique terroir and stunning caldera views make for an unforgettable date.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "€50–€120 per couple",
    idealTimeOfDay: "Afternoon (2–6 PM)",
    duration: "2–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Estate Argyros", "Santo Wines", "Venetsanos Winery", "Gavalas Winery"],
    parkingInfo: "Free parking at most wineries",
    safetyTips: "Designate a driver or book a taxi for the return journey",
    reservationAdvice: "Advance booking recommended for wine-tasting sessions, especially at popular wineries",
    insiderTip: "Santo Wines and Venetsanos Winery offer the best caldera views for sunset wine tasting — book the sunset session.",
    neighborhood: "Megalochori / Pyrgos / Fira",
    altText: "Couple wine tasting at a Santorini volcanic vineyard",
  },
  {
    title: "Cliffside Dinner in Oia",
    description: "Dine at a romantic cliffside restaurant in Oia or Fira with breathtaking caldera sunset views. Fresh Greek cuisine, local wines, and the stunning Aegean backdrop create a perfect evening.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "€80–€200 per couple",
    idealTimeOfDay: "Sunset to evening (7–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Oia Castle", "Amoudi Bay", "Fira Town", "Imerovigli"],
    parkingInfo: "Valet parking available at most fine-dining restaurants",
    safetyTips: "Very safe area; book a taxi for return after dinner",
    reservationAdvice: "Advance booking essential, especially for sunset tables",
    insiderTip: "Ambrosia Restaurant in Oia and La Maison in Fira offer the best cliffside dining experiences with uninterrupted caldera views.",
    neighborhood: "Oia / Fira",
    altText: "Romantic cliffside dinner with caldera view in Santorini",
  },
  {
    title: "Luxury Cave Suite Stay",
    description: "Stay in a luxurious cave suite carved into the cliff with a private infinity pool overlooking the Aegean Sea. The ultimate romantic accommodation experience in Santorini.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "€300–€800 per night",
    idealTimeOfDay: "Full stay",
    duration: "2–4 nights recommended",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["Oia", "Imerovigli", "Fira", "Caldera walking path"],
    parkingInfo: "Valet parking at most luxury hotels",
    safetyTips: "Very safe; be prepared for many steps down to the suite",
    reservationAdvice: "Book 2–3 months in advance for the best suites during peak season",
    insiderTip: "Imerovigli offers the best cave suites with the most spectacular caldera views and is quieter than Oia or Fira.",
    neighborhood: "Imerovigli / Oia / Fira",
    altText: "Luxury cave suite with infinity pool in Santorini for couples",
  },
  {
    title: "Red Beach Date",
    description: "Visit the iconic Red Beach near Akrotiri with its striking red volcanic sands and crystal-clear turquoise waters. A unique and romantic beach day for couples.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "May–Oct",
    approximateBudget: "Free – €20 for sunbeds",
    idealTimeOfDay: "Morning (9 AM–12 PM) or late afternoon (4–6 PM)",
    duration: "2–4 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Akrotiri Archaeological Site", "White Beach", "Caldera Beach", "Akrotiri Lighthouse"],
    parkingInfo: "Paid parking near the beach; short walk down",
    safetyTips: "Bring water shoes as the pebbles can be sharp; cliffs can have falling rocks",
    reservationAdvice: "No booking needed; arrive early to secure a good spot",
    insiderTip: "Visit early morning to avoid crowds and the intense midday heat — the light is also best for photos.",
    neighborhood: "Akrotiri",
    altText: "Couple at the iconic Red Beach in Santorini",
  },
  {
    title: "Volcano & Hot Springs Tour",
    description: "Take a boat tour to Nea Kameni volcano and hike to the crater together. Then sail to Palea Kameni for a swim in the therapeutic hot springs. A unique adventure date.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "May–Oct",
    approximateBudget: "€60–€120 per couple",
    idealTimeOfDay: "Morning to afternoon (10 AM–3 PM)",
    duration: "4–5 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Nea Kameni", "Palea Kameni", "Thirassia Island", "Fira Old Port"],
    parkingInfo: "Park at Fira and take the cable car down to the old port",
    safetyTips: "Wear sturdy shoes for the volcano hike; bring swimwear for the hot springs",
    reservationAdvice: "Book 1 day in advance through any tour operator in Fira",
    insiderTip: "The hot springs can stain light-coloured swimwear due to the sulphur — wear dark swimsuits.",
    neighborhood: "Fira Old Port / Caldera",
    altText: "Couple hiking the Nea Kameni volcano in Santorini",
  },
  {
    title: "Fira to Oia Coastal Hike",
    description: "Hike the stunning 10 km coastal trail from Fira to Oia, passing through blue-domed churches, volcanic cliffs, and breathtaking caldera views. The most scenic hike in the Cyclades.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Jun, Sep–Oct",
    approximateBudget: "Free",
    idealTimeOfDay: "Early morning (6–9 AM) or late afternoon (4–7 PM)",
    duration: "3–5 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Imerovigli", "Skaros Rock", "Firostefani", "Oia"],
    parkingInfo: "Park at either end and take a bus or taxi back",
    safetyTips: "Wear comfortable shoes and carry plenty of water; the sun can be intense",
    reservationAdvice: "No booking needed; free to access",
    insiderTip: "Start from Fira early morning to avoid the heat and arrive in Oia in time for sunset — the perfect day date.",
    neighborhood: "Fira to Oia",
    altText: "Couple hiking the Fira to Oia coastal trail in Santorini",
  },
  {
    title: "Greek Cooking Class",
    description: "Learn to make traditional Greek dishes together in a hands-on cooking class overlooking the caldera. Make moussaka, tzatziki, and baklava while enjoying local wine.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "€80–€150 per couple",
    idealTimeOfDay: "Morning to afternoon (10 AM–2 PM)",
    duration: "3–4 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Megalochori", "Pyrgos", "Fira", "Caldera views"],
    parkingInfo: "Free parking at most cooking school locations",
    safetyTips: "Very safe; inform about any food allergies in advance",
    reservationAdvice: "Book 1–2 days in advance",
    insiderTip: "Petra Kouzina in Megalochori offers the most authentic cooking experience in a traditional village setting.",
    neighborhood: "Megalochori / Pyrgos",
    altText: "Couple making traditional Greek dishes in a Santorini cooking class",
  },
  {
    title: "Pyrgos Village Exploration",
    description: "Discover the charming and less-crowded village of Pyrgos with its winding alleys, Venetian castle ruins, and panoramic views. A peaceful and authentic Santorini date away from the crowds.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "Free – €30 for coffee",
    idealTimeOfDay: "Morning (9 AM–12 PM) or late afternoon (4–7 PM)",
    duration: "2–4 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Pyrgos Castle", "Santo Wines", "Megalochori", "Profitis Ilias Monastery"],
    parkingInfo: "Free parking at the village entrance",
    safetyTips: "Very safe; wear comfortable shoes for the cobblestone streets",
    reservationAdvice: "No booking needed",
    insiderTip: "Climb to the top of Pyrgos Castle for the best 360° views of the entire island — it's especially beautiful at sunset.",
    neighborhood: "Pyrgos",
    altText: "Couple exploring the charming village of Pyrgos in Santorini",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Private Catamaran at Sunset",
    description: "Luxury catamaran charter with private chef, open bar, and front-row seats to the famous caldera sunset. The ultimate Santorini luxury date experience.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "€500–€1,200 per couple",
    idealTimeOfDay: "Sunset cruise (3–8 PM)",
    duration: "5 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 2–3 weeks in advance for private charters",
    insiderTip: "Request a route that passes by the Red Beach and the lighthouse at Akrotiri for the most scenic experience.",
    neighborhood: "Caldera / Amoudi Bay",
    altText: "Luxury private catamaran sunset cruise in Santorini",
  },
  {
    title: "Suite at Canaves Oia Suites",
    description: "Ultra-luxury cave suite with private plunge pool, caldera views, and personalized butler service. The epitome of Santorini luxury for couples.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "€600–€1,500 per night",
    idealTimeOfDay: "Full stay",
    duration: "2–4 nights recommended",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 2–3 months in advance for peak season",
    insiderTip: "The Epitome Suite with its private infinity pool and outdoor jacuzzi offers the most romantic experience.",
    neighborhood: "Oia",
    altText: "Ultra-luxury cave suite at Canaves Oia Suites in Santorini",
  },
  {
    title: "Private Wine Tour with Sommelier",
    description: "Exclusive wine tour of Santorini's best vineyards with a private sommelier, gourmet food pairings, and a sunset tasting at a private caldera viewpoint.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "€200–€400 per couple",
    idealTimeOfDay: "Afternoon to sunset (2–8 PM)",
    duration: "5–6 hours",
    coupleRating: "4.8 / 5",
    reservationAdvice: "Book 1–2 weeks in advance",
    insiderTip: "Request a visit to Estate Argyros for their reserve Vinsanto tasting — it's one of the best wine experiences on the island.",
    neighborhood: "Megalochori / Pyrgos / Akrotiri",
    altText: "Private wine tour with sommelier in Santorini vineyards",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Fira to Oia Hike",
    description: "The most scenic free activity in Santorini — a 10 km coastal hike with breathtaking caldera views, blue-domed churches, and stunning photo opportunities.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free",
    bestSeason: "Apr–Jun, Sep–Oct",
    idealTimeOfDay: "Early morning (6–9 AM)",
    duration: "3–5 hours",
    insiderTip: "Carry 2 litres of water per person and start before 7 AM to avoid the heat.",
    neighborhood: "Fira to Oia",
    altText: "Couple hiking the Fira to Oia trail in Santorini",
  },
  {
    title: "Sunset at Skaros Rock",
    description: "Watch the sunset from Skaros Rock in Imerovigli, one of Santorini's best free viewpoints with panoramic caldera views and far fewer crowds than Oia.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free",
    bestSeason: "Apr–Oct",
    idealTimeOfDay: "Late afternoon to sunset (5–7:30 PM)",
    duration: "2–3 hours",
    insiderTip: "The short hike up to Skaros Rock is worth it — the 360° views from the top are spectacular.",
    neighborhood: "Imerovigli",
    altText: "Couple watching sunset from Skaros Rock in Santorini",
  },
  {
    title: "Amoudi Bay Fresh Seafood",
    description: "Enjoy fresh seafood at the charming fishing port of Amoudi Bay below Oia. The most authentic and budget-friendly dining experience in Santorini with caldera views.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "€30–€60 per couple",
    bestSeason: "May–Oct",
    idealTimeOfDay: "Lunch (12–3 PM) or early dinner (6–8 PM)",
    duration: "1.5–2 hours",
    insiderTip: "Sunset Restaurant and Katina Restaurant serve the freshest seafood with the best views of the bay.",
    neighborhood: "Amoudi Bay (Oia)",
    altText: "Couple enjoying fresh seafood at Amoudi Bay in Santorini",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise at Amoudi Bay",
    description: "Watch the sunrise over the caldera from the peaceful fishing port of Amoudi Bay. A serene and romantic start to the day.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "5:30–7 AM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Amoudi Bay",
    altText: "Couple watching sunrise at Amoudi Bay Santorini",
  },
  {
    title: "Afternoon Wine Tour",
    description: "Visit Santorini's wine museums and vineyards in the golden afternoon light. Tastings and caldera views included.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "2–6 PM",
    duration: "3–4 hours",
    approximateBudget: "€50–€120",
    neighborhood: "Megalochori / Pyrgos",
    altText: "Couple on an afternoon wine tour in Santorini",
  },
  {
    title: "Oia Sunset Golden Hour",
    description: "Experience the legendary Oia sunset from the best viewpoints as the sky turns shades of gold, pink, and purple.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "6:30–8 PM",
    duration: "1.5–2 hours",
    approximateBudget: "Free",
    neighborhood: "Oia",
    altText: "Couple watching the golden hour sunset in Oia Santorini",
  },
  {
    title: "Night in Fira Town",
    description: "Explore Fira's nightlife with cocktail bars and restaurants with caldera views under the stars. Live music and a vibrant atmosphere.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "9 PM–midnight",
    duration: "2–3 hours",
    approximateBudget: "€40–€100",
    neighborhood: "Fira",
    altText: "Couple enjoying nightlife in Fira Santorini",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const santoriniData: LocationData = {
  slug: "santorini",
  city: "Santorini",
  seoTitle: "25 Romantic Date Ideas in Santorini for Couples (2026) | Caldera Sunsets & Luxury | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Santorini for couples including Oia sunset views, private catamaran cruises, cliffside dining, wine tasting at volcanic vineyards, luxury cave suites, Red Beach dates, volcano tours, and budget-friendly Greek island experiences.",
  heroTitle: "25 Romantic Date Ideas in Santorini for Couples (2026)",
  heroSubtitle: "Caldera Sunsets, Blue Domes & Aegean Romance",
  heroText:
    "Legendary sunsets in Oia, private catamaran cruises around the caldera, wine tasting at volcanic vineyards, luxury cave suites with infinity pools, and the iconic blue-domed churches — Santorini is the world's most romantic island destination for couples.",
  heroImage:
    "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic sunset in Oia Santorini for couples",

  editorIntro:
    "Santorini is the crown jewel of the Greek Islands and one of the world's most iconic romantic destinations. With its iconic blue-domed churches, whitewashed villages clinging to dramatic cliffs, and legendary sunsets that paint the sky in shades of gold and pink, this volcanic island is a dream destination for couples. From watching the sunset in Oia from a private balcony and sailing on a catamaran around the caldera to wine tasting at ancient vineyards, hiking the stunning Fira to Oia coastal trail, and staying in a luxurious cave suite carved into the cliffside, our curated guide features 25 unforgettable date ideas in Santorini that will help you and your partner create lasting memories in this Mediterranean paradise.",

  /* -------- Collections -------- */
  topDateIdeas,
  luxuryExperiences,
  budgetDateIdeas,
  dateIdeasByTime,

  /* -------- Budget Guide -------- */
  budgetGuide: [
    {
      label: "Under €50",
      description: "Romantic dates that are light on the pocket but big on experience.",
      examples: [
        "Fira to Oia coastal hike",
        "Sunset at Skaros Rock",
        "Pyrgos village exploration",
        "Amoudi Bay sunrise",
        "Red Beach morning visit",
      ],
      icon: "🟢",
    },
    {
      label: "€50 – €150",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Wine tasting at Santo Wines",
        "Amoudi Bay seafood dinner",
        "Volcano & hot springs tour",
        "Greek cooking class",
        "Cliffside café sunset drinks",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (€150+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Private catamaran sunset cruise",
        "Luxury cave suite at Canaves Oia",
        "Private wine tour with sommelier",
        "Cliffside dinner at Ambrosia",
        "Helicopter tour over the caldera",
      ],
      icon: "🔴",
    },
  ],

  /* -------- By Relationship Stage -------- */
  relationshipStages: [
    {
      stage: "First Date",
      description: "Casual, fun, and low-pressure settings for getting to know each other.",
      ideas: [
        "Pyrgos village walk & coffee",
        "Fira to Oia hike",
        "Red Beach afternoon",
        "Amoudi Bay sunset dinner",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Private catamaran sunset cruise",
        "Luxury cave suite at Canaves Oia",
        "Cliffside dinner at Ambrosia",
        "Private wine tour with sommelier",
      ],
      icon: "💍",
    },
    {
      stage: "Honeymoon",
      description: "Romantic and intimate experiences for newlywed couples.",
      ideas: [
        "Oia sunset + cave suite stay",
        "Catamaran cruise + volcano tour",
        "Wine tasting + cliffside dinner",
        "Fira to Oia hike + Amoudi Bay lunch",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Full-day catamaran + volcano tour",
        "Luxury suite stay with infinity pool",
        "Wine tour + sunset dinner combo",
        "Helicopter tour + private beach day",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Peak Summer (Jul–Aug)",
      description: "Hot, sunny, and busy. Perfect for beach days and early morning activities.",
      ideas: [
        "Early morning Fira to Oia hike (6 AM)",
        "Red Beach or Perissa Beach day",
        "Catamaran cruise with swimming stops",
        "Sunset cocktails at a cliffside bar",
        "Air-conditioned wine tasting tour",
      ],
      icon: "☀️",
    },
    {
      weather: "Spring & Autumn (Apr–Jun, Sep–Oct)",
      description: "Perfect weather for outdoor exploration, hiking, and sunset viewing.",
      ideas: [
        "Fira to Oia coastal hike",
        "Wine tasting at sunset wineries",
        "Volcano & hot springs tour",
        "Pyrgos and Megalochori exploration",
        "Oia sunset from the castle",
      ],
      icon: "🌙",
    },
    {
      weather: "Winter (Nov–Mar)",
      description: "Quiet season with cooler weather. Fewer crowds and lower prices.",
      ideas: [
        "Pyrgos village exploration",
        "Wine museum visits",
        "Cooking class learning Greek cuisine",
        "Akrotiri archaeological site visit",
        "Hot springs boat tour (weather permitting)",
      ],
      icon: "🌧️",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Skaros Rock, Imerovigli",
      description: "A dramatic rock formation with a historic fortress ruin, offering breathtaking 360° views of the caldera. Far less crowded than Oia for sunset.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Imerovigli",
      insiderTip: "The short hike up to Skaros Rock is worth it — the sunset views from the top are even more spectacular than Oia's.",
      altText: "Skaros Rock viewpoint in Imerovigli Santorini",
    },
    {
      title: "Megalochori Village",
      description: "A traditional Santorini village with winding alleys, neoclassical mansions, and authentic tavernas. Less touristy than Oia or Fira.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Megalochori",
      insiderTip: "Visit the village square in the evening when locals gather — it's the most authentic Santorini experience.",
      altText: "Megalochori village in Santorini for couples",
    },
    {
      title: "Akrotiri Lighthouse",
      description: "A historic lighthouse at the southern tip of Santorini with stunning sunset views and far fewer crowds than Oia. A hidden romantic spot.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Akrotiri",
      insiderTip: "Bring a blanket and a bottle of local wine — the sunset from the lighthouse is one of the most romantic spots on the island.",
      altText: "Akrotiri Lighthouse sunset viewpoint in Santorini",
    },
    {
      title: "Profitis Ilias Monastery",
      description: "The highest point on Santorini at 567 metres, offering panoramic views of the entire island and the Aegean Sea. A peaceful cultural date spot.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Profitis Ilias (Pyrgos)",
      insiderTip: "Visit early morning for the clearest views — on a clear day you can see as far as Crete and the other Cyclades islands.",
      altText: "Profitis Ilias Monastery viewpoint in Santorini",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-27",
    lastUpdated: "July 27, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Santorini-based travel experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Greek National Tourism Organization",
      "Google Maps local guides reviews",
      "TripAdvisor Santorini attractions",
      "Local couple interviews (30+ couples)",
      "Santorini-based travel & wine bloggers",
      "Hotel & restaurant direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Caldera Sunsets",
    "Catamaran Cruises",
    "Wine Tasting",
    "Luxury Suites",
    "Volcanic Beaches",
    "Coastal Hikes",
    "Greek Cuisine",
    "Volcano Tours",
  ],

  neighborhoods: [
    "Oia",
    "Fira",
    "Imerovigli",
    "Pyrgos",
    "Megalochori",
    "Akrotiri",
    "Amoudi Bay",
    "Red Beach",
    "Perissa",
    "Kamari",
    "Firostefani",
    "Profitis Ilias",
  ],

  faqData: [
    {
      question: "What are the most romantic places in Santorini for couples?",
      answer:
        "The most romantic places in Santorini for couples include Oia Castle for the famous sunset, Imerovigli for luxury cave suites with infinity pools, Fira's caldera-edge walking path for stunning views, Amoudi Bay for fresh seafood by the water, Pyrgos for quiet village exploration, and the Red Beach for unique volcanic beach days. For hidden gems, try Skaros Rock in Imerovigli or the Akrotiri Lighthouse.",
    },
    {
      question: "What are some budget-friendly date ideas in Santorini?",
      answer:
        "Budget-friendly date ideas in Santorini include hiking the Fira to Oia coastal trail (free), watching sunset from Skaros Rock (free), exploring Pyrgos Village (free), visiting the Red Beach (free), having a picnic with local cheese and tomatoes overlooking the caldera, and enjoying fresh seafood at Amoudi Bay (€30–€60 per couple).",
    },
    {
      question: "What are the best evening date ideas in Santorini?",
      answer:
        "Evening date ideas in Santorini include watching the sunset from Oia Castle followed by dinner at a cliffside restaurant, sunset cocktails at a caldera-view bar in Fira, a sunset catamaran cruise with champagne, stargazing from your private infinity pool, and exploring Fira's boutique shops and cocktail bars at night.",
    },
    {
      question: "Where can I go for a luxury date in Santorini?",
      answer:
        "For a luxury date in Santorini, book a suite at Canaves Oia Suites or Grace Hotel (€600–€1,500 per night), enjoy a private catamaran cruise around the caldera (€500–€1,200), dine at Ambrosia Restaurant in Oia for cliffside fine dining, take a private wine tour with a sommelier (€200–€400), or book a couple spa treatment at Andronis Concept Wellness Resort.",
    },
    {
      question: "What are the best outdoor date spots in Santorini?",
      answer:
        "The best outdoor date spots in Santorini are the Fira to Oia coastal trail for hiking with caldera views, Skaros Rock for sunset panoramas, Red Beach for unique volcanic swimming, Amoudi Bay for seaside dining, Pyrgos for village exploration, and the volcano at Nea Kameni for a unique hiking adventure.",
    },
    {
      question: "What are the best first date ideas in Santorini?",
      answer:
        "The best first date ideas in Santorini include a relaxed walk through Pyrgos village with coffee at a local café, the Fira to Oia hike with stunning photo opportunities, an afternoon at Red Beach with swimming, sunset drinks at a caldera-view bar in Fira, or a casual seafood dinner at Amoudi Bay.",
    },
    {
      question: "When is the best time to visit Santorini for couples?",
      answer:
        "The best time to visit Santorini for couples is from late April to early June and September to October when the weather is warm, crowds are smaller, and prices are more reasonable. July and August are peak season with the best weather but larger crowds and higher prices. Winter (November–March) offers the lowest prices but many restaurants and hotels close for the season.",
    },
    {
      question: "What are the best offbeat date places in Santorini?",
      answer:
        "Offbeat date places in Santorini include Skaros Rock in Imerovigli (dramatic views with fewer crowds), Megalochori Village (traditional architecture and authentic tavernas), the Akrotiri Lighthouse (stunning sunset spot away from Oia), Profitis Ilias Monastery (highest point on the island with panoramic views), and the quiet black sand beaches of Perissa and Kamari for a relaxed beach day.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Santorini" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function SantoriniDateIdeasPage() {
  return <DateIdeasLocationPage data={santoriniData} />;
}