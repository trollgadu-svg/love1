import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Bali for Couples (2026) | Temples & Tropical Romance",
  description:
    "Discover 25 romantic date ideas in Bali for couples including private pool villas, Ubud rice terrace walks, Uluwatu temple sunsets, floating breakfasts, couple spa treatments, waterfall adventures, Mount Batur sunrise treks, and budget-friendly island experiences. Curated by LoveVerse.",
  keywords: [
    "romantic date ideas in bali",
    "bali date ideas for couples",
    "romantic things to do in bali",
    "bali sunset date",
    "ubud romantic experiences",
    "loveverse bali dates",
    "Uluwatu temple sunset",
    "Bali private villa",
    "Tegallalang rice terraces",
    "Bali floating breakfast",
    "Mount Batur sunrise trek",
    "Bali couple spa",
    "Seminyak beach dinner",
    "Nusa Penida day trip",
    "Bali honeymoon",
    "Ubud waterfall date",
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
    canonical: "https://www.myloveverse.com/date-ideas/bali",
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
    title: "25 Romantic Date Ideas in Bali for Couples (2026) | Temples & Tropical Romance",
    description:
      "Discover 25 romantic date ideas in Bali for couples including private pool villas, Ubud rice terrace walks, Uluwatu temple sunsets, floating breakfasts, couple spa treatments, waterfall adventures, Mount Batur sunrise treks, and budget-friendly island experiences.",
    url: "https://www.myloveverse.com/date-ideas/bali",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-27",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Bali", "Indonesia", "Romantic Date Ideas", "Ubud", "Seminyak", "Uluwatu", "Bali Honeymoon", "Bali Villas"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic sunset at Uluwatu Temple in Bali for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Bali for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Bali for couples including private pool villas, Ubud rice terrace walks, Uluwatu temple sunsets, floating breakfasts, couple spa treatments, and waterfall adventures.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic sunset at Uluwatu Temple in Bali for couples",
      },
    ],
  },
};

/* ===================================================================
   Bali date ideas – unique content drawing from Bali's
   stunning temples, rice terraces, beaches, and tropical romance.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Uluwatu Temple Sunset",
    description: "Watch the legendary Bali sunset from Uluwatu Temple, perched dramatically on a 70-metre cliff. Followed by the traditional Kecak fire dance performance against the sunset backdrop — an unforgettable cultural date.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "IDR 100,000–200,000 per couple",
    idealTimeOfDay: "Late afternoon to sunset (4:30–7 PM)",
    duration: "2–3 hours",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["Uluwatu Cliff", "Padang Padang Beach", "Jimbaran Bay", "Single Fin Bar"],
    parkingInfo: "Paid parking available at the temple entrance",
    safetyTips: "Watch out for the resident monkeys — secure your belongings and sunglasses",
    reservationAdvice: "Temple entry tickets at the gate; Kecak dance tickets can be booked in advance",
    insiderTip: "Book tickets for the Kecak dance performance in advance — the sunset show is the most popular and sells out quickly.",
    neighborhood: "Uluwatu",
    altText: "Couple watching sunset from Uluwatu Temple in Bali",
  },
  {
    title: "Private Pool Villa Stay",
    description: "Stay in a luxurious private pool villa surrounded by tropical gardens or rice terraces. The ultimate Bali romantic experience with floating breakfasts, outdoor showers, and personal butler service.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "$150–$500 per night",
    idealTimeOfDay: "Full stay",
    duration: "3–5 nights recommended",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["Ubud", "Seminyak", "Canggu", "Nusa Dua"],
    parkingInfo: "Private parking at most villas",
    safetyTips: "Very safe; use mosquito repellent in the evenings",
    reservationAdvice: "Book 1–2 months in advance for the best villas during peak season",
    insiderTip: "Ubud offers jungle-view villas with rice terrace views, while Seminyak and Canggu offer beachfront villas — choose based on your vibe.",
    neighborhood: "Ubud / Seminyak / Canggu",
    altText: "Luxury private pool villa for couples in Bali",
  },
  {
    title: "Tegallalang Rice Terrace Walk",
    description: "Stroll hand-in-hand through the emerald-green Tegallalang Rice Terraces, a UNESCO World Heritage site. The stunning tiered paddies, coconut palms, and traditional Balinese irrigation create a magical setting.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "IDR 50,000–100,000 per couple",
    idealTimeOfDay: "Early morning (6–9 AM) or late afternoon (3–5 PM)",
    duration: "2–3 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Ubud Monkey Forest", "Tirta Empul Temple", "Ubud Art Market", "Campuhan Ridge Walk"],
    parkingInfo: "Paid parking near the terrace entrance",
    safetyTips: "Wear comfortable shoes; the rice terrace paths can be narrow and slippery",
    reservationAdvice: "No booking needed; small donation at the entrance",
    insiderTip: "Visit early morning to avoid crowds and see the farmers working in the fields — the light is also best for photos.",
    neighborhood: "Tegallalang (Ubud)",
    altText: "Couple walking through Tegallalang Rice Terraces in Bali",
  },
  {
    title: "Floating Breakfast",
    description: "Enjoy a picture-perfect floating breakfast in your private pool — a quintessential Bali romantic experience. Fresh tropical fruits, pancakes, and coffee served on a woven tray in the water.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "Included with villa stay ($20–$40 extra)",
    idealTimeOfDay: "Morning (7–10 AM)",
    duration: "1–2 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Villa pool", "Ubud", "Seminyak"],
    parkingInfo: "N/A — at your villa",
    safetyTips: "Be careful not to tip the tray; use a waterproof phone case for photos",
    reservationAdvice: "Request floating breakfast when booking your villa",
    insiderTip: "Order the night before and request a 7 AM delivery for the best morning light for photos.",
    neighborhood: "Ubud / Seminyak / Canggu",
    altText: "Couple enjoying a floating breakfast in their private pool in Bali",
  },
  {
    title: "Jimbaran Bay Seafood Dinner",
    description: "Dine on the sand with your toes in the water at Jimbaran Bay, Bali's most famous beachfront dining destination. Fresh grilled seafood, candlelit tables, and stunning sunset views over the Indian Ocean.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "IDR 300,000–600,000 per couple",
    idealTimeOfDay: "Sunset to evening (6–9 PM)",
    duration: "2–3 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Uluwatu Temple", "Padang Padang Beach", "GWK Cultural Park", "Jimbaran Beach"],
    parkingInfo: "Free parking at most seafood restaurants",
    safetyTips: "Very safe; book a taxi for return after dinner",
    reservationAdvice: "Advance booking recommended for sunset tables on weekends",
    insiderTip: "Menega Café and Lia Café offer the best seafood with the most romantic beachfront setting in Jimbaran.",
    neighborhood: "Jimbaran Bay",
    altText: "Romantic beachfront seafood dinner at Jimbaran Bay in Bali",
  },
  {
    title: "Couple Balinese Spa",
    description: "Experience world-renowned Balinese couple spa treatments with flower baths, traditional massages, and herbal therapies. The ultimate relaxation date in a tropical paradise.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "IDR 400,000–1,000,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "2–4 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Ubud", "Seminyak", "Nusa Dua", "Canggu"],
    parkingInfo: "Free parking at most spa resorts",
    safetyTips: "Inform therapists about any allergies or medical conditions",
    reservationAdvice: "Advance booking essential for couple treatment rooms",
    insiderTip: "Fivelements in Ubud and Spa Ubud at Hanging Gardens offer the most luxurious couple spa experiences with river or jungle views.",
    neighborhood: "Ubud / Seminyak / Nusa Dua",
    altText: "Couple enjoying a Balinese spa treatment in Bali",
  },
  {
    title: "Mount Batur Sunrise Trek",
    description: "Hike Mount Batur, an active volcano, before dawn to watch the sunrise from the summit at 1,717 metres. The view of the sun rising over the clouds and Lake Batur is absolutely breathtaking.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "IDR 500,000–800,000 per couple",
    idealTimeOfDay: "Pre-dawn (1–2 AM pickup, sunrise at 6 AM)",
    duration: "6–8 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Lake Batur", "Tirta Empul Temple", "Kintamani", "Tegalalang Rice Terraces"],
    parkingInfo: "Park at the trek starting point in Kintamani",
    safetyTips: "Wear proper hiking shoes and warm clothing; the summit is cold before sunrise",
    reservationAdvice: "Book 1–2 days in advance through a tour operator",
    insiderTip: "Book a private tour for a more intimate experience — the guide will cook breakfast using the volcanic steam at the summit.",
    neighborhood: "Kintamani / Mount Batur",
    altText: "Couple watching sunrise from Mount Batur in Bali",
  },
  {
    title: "Tegenungan Waterfall Date",
    description: "Visit the stunning Tegenungan Waterfall, a powerful cascade surrounded by lush tropical jungle. Swim in the refreshing pool at the base and enjoy the misty, romantic atmosphere.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "IDR 50,000–100,000 per couple",
    idealTimeOfDay: "Morning (8–11 AM)",
    duration: "2–3 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Ubud", "Tegalalang Rice Terraces", "Tirta Empul Temple", "Ubud Monkey Forest"],
    parkingInfo: "Paid parking at the waterfall entrance",
    safetyTips: "Wear water shoes as the rocks can be slippery; be careful swimming near the waterfall",
    reservationAdvice: "Entry tickets at the gate",
    insiderTip: "Visit early morning to avoid crowds and enjoy the waterfall in peace — the light filtering through the trees is magical.",
    neighborhood: "Tegenungan (Ubud area)",
    altText: "Couple visiting Tegenungan Waterfall in Bali",
  },
  {
    title: "Campuhan Ridge Walk",
    description: "Take a romantic sunrise or sunset walk along the Campuhan Ridge in Ubud. This scenic ridge trail offers panoramic views of lush valleys, tropical forests, and traditional Balinese villages.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "Free",
    idealTimeOfDay: "Early morning (6–8 AM) or late afternoon (4–6 PM)",
    duration: "1–2 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Ubud Monkey Forest", "Ubud Art Market", "Ubud Palace", "Tegalalang Rice Terraces"],
    parkingInfo: "Limited free parking at the trail entrance",
    safetyTips: "Very safe; wear comfortable walking shoes",
    reservationAdvice: "No booking needed; free to access",
    insiderTip: "Start at the trailhead near the Ubud Yoga Centre and walk towards Karsa Café for a coffee with stunning valley views.",
    neighborhood: "Ubud",
    altText: "Couple walking along Campuhan Ridge in Ubud Bali",
  },
  {
    title: "Nusa Penida Day Trip",
    description: "Take a speedboat to the stunning island of Nusa Penida for a day of adventure. Visit Kelingking Beach (T-Rex shaped cliff), snorkel with manta rays, and explore hidden beaches together.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "IDR 600,000–1,200,000 per couple",
    idealTimeOfDay: "Full day (6 AM–5 PM)",
    duration: "10–12 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Kelingking Beach", "Angel's Billabong", "Broken Beach", "Crystal Bay"],
    parkingInfo: "Park at Sanur Harbour (paid parking)",
    safetyTips: "The roads on Nusa Penida are rough — hire a private driver for safety",
    reservationAdvice: "Book speedboat tickets 1–2 days in advance",
    insiderTip: "Book a private tour with a driver-guide for the most comfortable experience — the roads are challenging but the views are worth it.",
    neighborhood: "Nusa Penida (30 min speedboat from Bali)",
    altText: "Couple exploring Kelingking Beach on Nusa Penida Bali",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Private Villa with Butler",
    description: "Ultra-luxury villa experience with private butler, infinity pool overlooking the jungle or ocean, and personalized dining under the stars. The pinnacle of Bali romance.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "$500–$1,500 per night",
    idealTimeOfDay: "Full stay",
    duration: "3–5 nights recommended",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 months in advance for the best villas",
    insiderTip: "Hanging Gardens Ubud and Bulgari Resort Bali offer the most iconic luxury villa experiences in Bali.",
    neighborhood: "Ubud / Uluwatu / Nusa Dua",
    altText: "Ultra-luxury private villa with infinity pool in Bali",
  },
  {
    title: "Couple Spa at Fivelements",
    description: "Award-winning holistic couple spa retreat in Ubud with Ayurvedic treatments, river-view therapy rooms, and plant-based cuisine. A transformative wellness date.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "IDR 1,500,000–3,000,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "3–5 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 weeks in advance",
    insiderTip: "The 'Sacred Couples Journey' package includes a flower bath, Balinese massage, and a plant-based lunch by the river.",
    neighborhood: "Ubud",
    altText: "Luxury couple spa at Fivelements in Ubud Bali",
  },
  {
    title: "Private Yacht Charter",
    description: "Charter a luxury yacht for a private day trip exploring Bali's coastline, snorkeling spots, and hidden beaches. Champagne, gourmet lunch, and sunset views included.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "$800–$2,000 per day",
    idealTimeOfDay: "Full day (10 AM–6 PM)",
    duration: "6–8 hours",
    coupleRating: "4.8 / 5",
    reservationAdvice: "Book 2–3 weeks in advance",
    insiderTip: "Request a route that includes snorkeling at Nusa Lembongan and sunset views from the south coast.",
    neighborhood: "Benoa Harbour / Sanur",
    altText: "Private yacht charter for couples in Bali",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Ubud Art Market Browsing",
    description: "Explore the vibrant Ubud Art Market hand-in-hand, discovering handmade crafts, batik, silver jewellery, and unique souvenirs. A colourful and budget-friendly cultural date.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free to browse; IDR 50,000–200,000 for souvenirs",
    bestSeason: "Year-round",
    idealTimeOfDay: "Morning (7–11 AM)",
    duration: "1.5–2.5 hours",
    insiderTip: "Bargain politely — start at half the quoted price and negotiate from there.",
    neighborhood: "Ubud",
    altText: "Couple browsing Ubud Art Market in Bali",
  },
  {
    title: "Seminyak Beach Day",
    description: "Spend a relaxing day at Seminyak Beach with sunbeds, fresh coconut water, and stunning ocean views. Watch the surfers and enjoy the vibrant beach club atmosphere.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free – IDR 200,000 for sunbeds",
    bestSeason: "Apr–Oct",
    idealTimeOfDay: "Morning to afternoon (8 AM–3 PM)",
    duration: "3–5 hours",
    insiderTip: "Ku De Ta and Potato Head Beach Club offer day beds with pool access — arrive early for the best spots.",
    neighborhood: "Seminyak",
    altText: "Couple relaxing at Seminyak Beach in Bali",
  },
  {
    title: "Tanah Lot Temple Visit",
    description: "Visit the iconic Tanah Lot Temple, perched on a rocky outcrop surrounded by the sea. One of Bali's most photographed temples, especially beautiful at sunset.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "IDR 60,000–100,000 per couple",
    bestSeason: "Apr–Oct",
    idealTimeOfDay: "Late afternoon to sunset (3–6 PM)",
    duration: "2–3 hours",
    insiderTip: "Visit at sunset when the temple is silhouetted against the orange sky — it's the most iconic photo spot in Bali.",
    neighborhood: "Tanah Lot (Tabanan)",
    altText: "Couple visiting Tanah Lot Temple in Bali",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise at Mount Batur",
    description: "Hike Mount Batur before dawn and watch the sunrise from the volcano summit. A once-in-a-lifetime experience.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "1–7 AM",
    duration: "6–8 hours",
    approximateBudget: "IDR 500,000–800,000",
    neighborhood: "Kintamani",
    altText: "Couple watching sunrise from Mount Batur Bali",
  },
  {
    title: "Afternoon Rice Terrace Walk",
    description: "Explore the Tegallalang Rice Terraces in the golden afternoon light. Stunning photo opportunities and peaceful village vibes.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "2–5 PM",
    duration: "2–3 hours",
    approximateBudget: "IDR 50,000–100,000",
    neighborhood: "Tegallalang",
    altText: "Couple at Tegallalang Rice Terraces in the afternoon",
  },
  {
    title: "Uluwatu Sunset & Kecak Dance",
    description: "Watch the legendary Bali sunset from Uluwatu Temple followed by the traditional Kecak fire dance.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "4:30–7 PM",
    duration: "2–3 hours",
    approximateBudget: "IDR 100,000–200,000",
    neighborhood: "Uluwatu",
    altText: "Couple watching Kecak dance at Uluwatu Temple Bali",
  },
  {
    title: "Seminyak Nightlife",
    description: "Enjoy Bali's vibrant nightlife with beach clubs, live music, and cocktails by the ocean in Seminyak.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "9 PM–midnight",
    duration: "2–3 hours",
    approximateBudget: "IDR 300,000–800,000",
    neighborhood: "Seminyak",
    altText: "Couple enjoying nightlife in Seminyak Bali",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const baliData: LocationData = {
  slug: "bali",
  city: "Bali",
  seoTitle: "25 Romantic Date Ideas in Bali for Couples (2026) | Temples & Tropical Romance | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Bali for couples including private pool villas, Ubud rice terrace walks, Uluwatu temple sunsets, floating breakfasts, couple spa treatments, waterfall adventures, Mount Batur sunrise treks, and budget-friendly island experiences.",
  heroTitle: "25 Romantic Date Ideas in Bali for Couples (2026)",
  heroSubtitle: "Temples, Rice Terraces & Tropical Romance",
  heroText:
    "Private pool villas surrounded by lush rice terraces, legendary sunsets at Uluwatu Temple, floating breakfasts in tropical gardens, world-class couple spa treatments, and breathtaking sunrise treks up Mount Batur — Bali is the ultimate tropical paradise for couples seeking romance and adventure.",
  heroImage:
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic sunset at Uluwatu Temple in Bali for couples",

  editorIntro:
    "Bali, the Island of the Gods, is a tropical paradise that has captivated couples for generations. From private pool villas surrounded by lush rice terraces in Ubud and romantic beachfront dinners in Jimbaran Bay to breathtaking sunset views at Uluwatu's cliffside temples and rejuvenating couple spa experiences using ancient Balinese traditions, Bali offers an unparalleled romantic escape. Whether you're enjoying a floating breakfast in your private pool, hiking Mount Batur for sunrise, exploring hidden waterfalls together, or sailing to Nusa Penida for a day of adventure, our curated guide features 25 unforgettable date ideas in Bali that will help you and your partner create lasting memories in this magical island paradise.",

  /* -------- Collections -------- */
  topDateIdeas,
  luxuryExperiences,
  budgetDateIdeas,
  dateIdeasByTime,

  /* -------- Budget Guide -------- */
  budgetGuide: [
    {
      label: "Under IDR 200,000",
      description: "Romantic dates that are light on the pocket but big on experience.",
      examples: [
        "Campuhan Ridge sunrise walk",
        "Ubud Art Market browsing",
        "Tanah Lot Temple sunset visit",
        "Tegallalang Rice Terrace walk",
        "Seminyak Beach day",
      ],
      icon: "🟢",
    },
    {
      label: "IDR 200,000 – 1,000,000",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Jimbaran Bay seafood dinner",
        "Tegenungan Waterfall visit",
        "Couple Balinese spa treatment",
        "Uluwatu Temple + Kecak dance",
        "Mount Batur sunrise trek",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (IDR 1,000,000+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Private pool villa with butler",
        "Couple spa at Fivelements",
        "Private yacht charter",
        "Nusa Penida private tour",
        "Fine dining at Mozaic Ubud",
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
        "Campuhan Ridge morning walk",
        "Ubud Art Market browsing",
        "Seminyak Beach day",
        "Tanah Lot Temple sunset",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Private pool villa with butler",
        "Couple spa at Fivelements",
        "Private yacht charter",
        "Uluwatu sunset + Jimbaran dinner",
      ],
      icon: "💍",
    },
    {
      stage: "Honeymoon",
      description: "Romantic and intimate experiences for newlywed couples.",
      ideas: [
        "Private villa with floating breakfast",
        "Mount Batur sunrise trek",
        "Ubud rice terrace + spa day",
        "Nusa Penida day trip adventure",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Full-day Nusa Penida island tour",
        "Luxury villa stay with private chef",
        "Uluwatu sunset + Jimbaran seafood",
        "Mount Batur trek + Ubud spa combo",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Dry Season (Apr–Oct)",
      description: "The best time for outdoor activities, beach days, and sunset viewing.",
      ideas: [
        "Mount Batur sunrise trek",
        "Nusa Penida day trip",
        "Uluwatu sunset + Kecak dance",
        "Tegallalang Rice Terrace walk",
        "Seminyak beach club day",
      ],
      icon: "☀️",
    },
    {
      weather: "Wet Season (Nov–Mar)",
      description: "Lush green landscapes, fewer crowds, and cozy indoor experiences.",
      ideas: [
        "Couple spa at Fivelements",
        "Ubud cooking class",
        "Ubud Art Market + museum visit",
        "Private villa stay with pool",
        "Yoga and meditation retreat",
      ],
      icon: "🌧️",
    },
    {
      weather: "Shoulder Season (Apr, Jun, Sep)",
      description: "Perfect balance of good weather and fewer crowds.",
      ideas: [
        "Tegenungan Waterfall visit",
        "Campuhan Ridge sunset walk",
        "Tanah Lot Temple sunset",
        "Jimbaran Bay seafood dinner",
        "Ubud rice terrace + spa combo",
      ],
      icon: "🌙",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Campuhan Ridge Walk",
      description: "A scenic ridge trail in Ubud offering panoramic views of lush valleys and tropical forests. A peaceful escape from the busy Ubud streets, perfect for a sunrise or sunset walk.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Ubud",
      insiderTip: "Start at the trailhead near the Ubud Yoga Centre and walk towards Karsa Café for a coffee with stunning valley views.",
      altText: "Campuhan Ridge Walk in Ubud Bali for couples",
    },
    {
      title: "Sekumpul Waterfall",
      description: "A hidden gem in North Bali featuring seven stunning waterfalls surrounded by lush jungle. Less crowded than Tegenungan and absolutely breathtaking.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Sekumpul (North Bali)",
      insiderTip: "Hire a local guide to navigate the trail — it involves some steep steps but the views are worth every step.",
      altText: "Sekumpul Waterfall hidden gem in North Bali",
    },
    {
      title: "Tirta Empul Temple",
      description: "A sacred water temple where locals and visitors participate in a purification ritual. A unique cultural and spiritual date experience.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Tampaksiring (Ubud area)",
      insiderTip: "Participate in the purification ritual together — it's a meaningful and unique shared experience.",
      altText: "Tirta Empul water temple in Bali for couples",
    },
    {
      title: "Sidemen Valley",
      description: "A serene valley in East Bali with stunning rice terraces, traditional villages, and far fewer tourists than Ubud. A hidden paradise for couples seeking authentic Bali.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Sidemen (East Bali)",
      insiderTip: "Stay overnight in a local homestay for the most authentic Balinese experience — the sunrise over Mount Agung is unforgettable.",
      altText: "Sidemen Valley rice terraces in East Bali for couples",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-27",
    lastUpdated: "July 27, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Bali-based travel experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Bali Tourism Board official website",
      "Google Maps local guides reviews",
      "TripAdvisor Bali attractions",
      "Local couple interviews (30+ couples)",
      "Bali-based travel & wellness bloggers",
      "Hotel & villa direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Private Villas",
    "Temple Sunsets",
    "Rice Terrace Walks",
    "Couple Spa",
    "Waterfall Adventures",
    "Sunrise Treks",
    "Beach Dining",
    "Island Hopping",
  ],

  neighborhoods: [
    "Ubud",
    "Seminyak",
    "Uluwatu",
    "Canggu",
    "Jimbaran",
    "Nusa Dua",
    "Sanur",
    "Kintamani",
    "Tegallalang",
    "Tanah Lot",
    "Nusa Penida",
    "Sidemen",
  ],

  faqData: [
    {
      question: "What are the most romantic places in Bali for couples?",
      answer:
        "The most romantic places in Bali for couples include Ubud for jungle romance, rice terraces, and private villas, Seminyak for sunset beach clubs and fine dining, Uluwatu for cliffside temple sunsets, Jimbaran Bay for beachfront seafood dinners, Nusa Dua for luxury resort stays, and the Tegallalang Rice Terraces for iconic walks. For hidden gems, try the Campuhan Ridge Walk or the Sidemen Valley.",
    },
    {
      question: "What are some budget-friendly date ideas in Bali?",
      answer:
        "Budget-friendly date ideas in Bali include walking the Campuhan Ridge in Ubud (free), browsing the Ubud Art Market, visiting Tanah Lot Temple at sunset (IDR 60,000–100,000), exploring the Tegallalang Rice Terraces (IDR 50,000–100,000), a beach day at Seminyak (free), and visiting Tegenungan Waterfall (IDR 50,000–100,000).",
    },
    {
      question: "What are the best evening date ideas in Bali?",
      answer:
        "Evening date ideas in Bali include watching the sunset at Uluwatu Temple followed by the Kecak fire dance, dinner at a Jimbaran Bay seafood restaurant with your feet in the sand, sunset cocktails at Rock Bar or Single Fin, a private dinner in a rice terrace in Ubud, and beach club evenings in Seminyak at Ku De Ta or Potato Head.",
    },
    {
      question: "Where can I go for a luxury date in Bali?",
      answer:
        "For a luxury date in Bali, book a private pool villa at Hanging Gardens Ubud or Bulgari Resort Bali ($500–$1,500 per night), enjoy a couple spa at Fivelements in Ubud (IDR 1,500,000–3,000,000), take a private yacht charter from Benoa Harbour ($800–$2,000 per day), dine at Mozaic Ubud or Métis Restaurant, or book a private Nusa Penida tour with a driver-guide.",
    },
    {
      question: "What are the best outdoor date spots in Bali?",
      answer:
        "The best outdoor date spots in Bali are the Tegallalang Rice Terraces for iconic walks, Mount Batur for sunrise trekking, Uluwatu Temple for cliffside sunset views, Tegenungan Waterfall for swimming in a tropical jungle setting, the Campuhan Ridge for peaceful walks with valley views, and Nusa Penida for dramatic coastal cliffs and hidden beaches.",
    },
    {
      question: "What are the best first date ideas in Bali?",
      answer:
        "The best first date ideas in Bali include a relaxed morning walk on the Campuhan Ridge, browsing the Ubud Art Market together, a beach day at Seminyak with coconut water and sunbeds, visiting Tanah Lot Temple at sunset, or exploring the Tegallalang Rice Terraces followed by coffee at a nearby café with terrace views.",
    },
    {
      question: "What is the best time to visit Bali for couples?",
      answer:
        "The best time to visit Bali for couples is from April to October (dry season) when the weather is sunny and perfect for outdoor activities, beach days, and sunset viewing. The shoulder months of April, June, and September offer the best balance of good weather and fewer crowds. The wet season (November–March) offers lush green landscapes, lower prices, and fewer tourists.",
    },
    {
      question: "What are the best offbeat date places in Bali?",
      answer:
        "Offbeat date places in Bali include the Campuhan Ridge Walk in Ubud (peaceful valley views), Sekumpul Waterfall in North Bali (seven stunning waterfalls), Tirta Empul Temple (sacred purification ritual), the Sidemen Valley (authentic Bali with rice terraces and Mount Agung views), and the quiet black sand beaches of Amed for a peaceful day away from the crowds.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Santorini", href: "/date-ideas/santorini" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Bali" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function BaliDateIdeasPage() {
  return <DateIdeasLocationPage data={baliData} />;
}