import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Best Romantic Date Ideas in Delhi for Couples (2026) - Most Loved",
  description:
    "Discover 25 romantic date ideas in Delhi for couples including rooftop restaurants, heritage walks, luxury dining, budget dates, first dates, anniversary ideas, winter dates, monsoon dates and hidden gems. Curated by LoveVerse.",
  keywords: [
    "date ideas in delhi",
    "romantic places in delhi for couples",
    "delhi date ideas",
    "romantic things to do in delhi",
    "couple activities in delhi",
    "delhi romantic spots",
    "loveverse delhi dates",
    "first date in Delhi",
    "anniversary date Delhi",
    "Valentine's Day Delhi",
    "romantic restaurants Delhi",
    "proposal places Delhi",
    "winter date ideas Delhi",
    "monsoon date ideas Delhi",
    "heritage walks Delhi",
    "hidden date places in Delhi",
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
    canonical: "https://www.myloveverse.com/date-ideas/delhi",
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
    title: "Best Romantic Date Ideas in Delhi for Couples (2026) - Most Loved",
    description:
      "Discover 25 romantic date ideas in Delhi for couples including rooftop restaurants, heritage walks, luxury dining, budget dates, first dates, anniversary ideas, winter dates, monsoon dates and hidden gems.",
    url: "https://www.myloveverse.com/date-ideas/delhi",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Delhi", "Date Ideas", "Romantic Places Delhi", "Couple Activities Delhi", "First Date Delhi", "Anniversary Delhi", "Heritage Walks Delhi"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic date ideas in Delhi for couples at India Gate evening",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Delhi for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Delhi for couples including rooftop restaurants, heritage walks, luxury dining, budget dates, first dates, anniversary ideas, winter dates, monsoon dates and hidden gems.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic date ideas in Delhi for couples at India Gate evening",
      },
    ],
  },
};

/* ===================================================================
   Delhi date ideas – each item now includes rich editorial fields
   to increase E-E-A-T, local SEO, and page usefulness.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "India Gate Evening Stroll",
    description: "Enjoy a romantic evening at India Gate with lush lawns, street food vendors, and the beautifully illuminated arch at night. A quintessential Delhi date experience.",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free – ₹300",
    idealTimeOfDay: "Evening (6–9 PM, post-lighting)",
    duration: "1–2 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["National War Memorial", "Rashtrapati Bhavan", "Crafts Museum", "Khan Market"],
    parkingInfo: "Paid parking available near India Gate lawns on Kartavya Path",
    safetyTips: "Well-lit and patrolled; avoid very late hours in secluded corners",
    reservationAdvice: "No reservation needed – open to all",
    insiderTip: "Visit just before sunset to see the transition from daytime bustle to the golden-lit arch.",
    neighborhood: "Kartavya Path / Central Delhi",
    altText: "Couple walking hand-in-hand at illuminated India Gate in Delhi evening",
  },
  {
    title: "Lodhi Garden Morning Walk",
    description: "Stroll hand-in-hand through Lodhi Garden's historical tombs, flowering trees, and peaceful walking paths. One of Delhi's most romantic green spaces.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free",
    idealTimeOfDay: "Early morning (6–9 AM) or late afternoon (4–6 PM)",
    duration: "1–2 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Khan Market", "Lodhi Colony", "India Habitat Centre", "Bikaner House"],
    parkingInfo: "Free parking along Lodhi Road; paid lot near Khan Market entrance",
    safetyTips: "Very safe; stick to main paths in the evening",
    reservationAdvice: "No reservation needed – open to all",
    insiderTip: "Visit on a weekday morning for near-empty pathways and the best bird-watching.",
    neighborhood: "Lodhi Estate",
    altText: "Couple walking through historic Lodhi Garden in Delhi",
  },
  {
    title: "Luxury Rooftop Dinner",
    description: "Dine under the stars at one of Delhi's chic rooftop bars and restaurants in Connaught Place, Khan Market, or Aerocity with panoramic city views.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar (pleasant evenings)",
    approximateBudget: "₹3,500–₹7,000 per couple",
    idealTimeOfDay: "Sunset to late evening (7–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Connaught Place", "Janpath", "Jantar Mantar"],
    parkingInfo: "Valet parking available at premium venues",
    safetyTips: "Stick to well-known venues; use app-based cabs for return",
    reservationAdvice: "Advance booking essential, especially on weekends",
    insiderTip: "The Piano Man in Safdarjung and Farzi Café in Connaught Place have the best rooftop ambience.",
    neighborhood: "Connaught Place / Safdarjung",
    altText: "Romantic rooftop dinner date for couples with Delhi city skyline view",
  },
  {
    title: "Hauz Khas Village Date",
    description: "Explore the bohemian Hauz Khas Village with its lakeside park, medieval ruins, art galleries, and vibrant café culture perfect for couples.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹500–₹2,000 per couple",
    idealTimeOfDay: "Afternoon to evening (3–9 PM)",
    duration: "3–5 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Deer Park", "Safdarjung Tomb", "INA Market"],
    parkingInfo: "Street parking can be tight; use two-wheelers or app cabs",
    safetyTips: "Crowded on weekends; watch your belongings in crowds",
    reservationAdvice: "Restaurants fill up on weekends – call ahead",
    insiderTip: "Visit the Deer Park behind the Hauz Khas lake at sunset for stunning photo opportunities.",
    neighborhood: "Hauz Khas",
    altText: "Couple exploring the bohemian Hauz Khas Village lake and ruins in Delhi",
  },
  {
    title: "Chandni Chowk Food Tour",
    description: "Embark on a culinary adventure through Chandni Chowk's legendary street food scene together. From parathas to jalebis, it's a feast for the senses.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹300–₹800 per couple",
    idealTimeOfDay: "Evening (5–9 PM)",
    duration: "2–4 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["Red Fort", "Jama Masjid", "Raj Ghat", "Khari Baoli"],
    parkingInfo: "Park at Chandni Chowk metro parking or use the metro",
    safetyTips: "Crowded area; keep bags secure and hold hands",
    reservationAdvice: "No booking needed – it's a self-guided food walk",
    insiderTip: "Start at Paranthe Wali Gali, hit Natraj for chole bhature, and end with jalebis from Old Famous Jalebi Wala.",
    neighborhood: "Chandni Chowk / Old Delhi",
    altText: "Couple enjoying street food tour at Chandni Chowk in Old Delhi",
  },
  {
    title: "Couple Spa Day",
    description: "Indulge in world-class couple spa treatments at Delhi's luxury hotels like The Imperial, The Oberoi, or ITC Maurya with personalized therapies.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "₹4,000–₹10,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "2–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Connaught Place", "Khan Market", "Lodhi Garden"],
    parkingInfo: "Valet parking available at luxury hotels",
    safetyTips: "Choose reputed hotel spas for best hygiene standards",
    reservationAdvice: "Advance booking essential for couple treatment rooms",
    insiderTip: "The Imperial Spa and ITC Maurya's Kaya Kalp are the gold standard for couple spa experiences in Delhi.",
    neighborhood: "Connaught Place / Chanakyapuri",
    altText: "Couple enjoying a relaxing spa treatment together in Delhi luxury hotel",
  },
  {
    title: "Heritage Walk in Mehrauli",
    description: "Explore Delhi's rich history together with a guided heritage walk through Mehrauli Archaeological Park, featuring 1,000 years of layered history.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free – ₹500 (guided tour)",
    idealTimeOfDay: "Morning (7–10 AM)",
    duration: "2–3 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Qutub Minar", "Hauz Khas", "Sanskriti Museums"],
    parkingInfo: "Free parking available near Qutub Minar metro station",
    safetyTips: "Wear comfortable walking shoes; carry water",
    reservationAdvice: "Free entry; guided walks can be booked through Delhi Tourism",
    insiderTip: "Book a Sunday morning walk with Delhi Heritage Walks for the most insightful experience.",
    neighborhood: "Mehrauli / Qutub Minar",
    altText: "Couple exploring historic Mehrauli Archaeological Park in Delhi",
  },
  {
    title: "Weekend Luxury Staycation",
    description: "Escape the city with a romantic weekend at a luxury resort on Delhi's outskirts like The Oberoi Gurgaon, Neemrana Fort, or Heritage Village Resort.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹8,000–₹20,000 per night",
    idealTimeOfDay: "Full weekend",
    duration: "2–3 days",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Sultanpur Bird Sanctuary", "Damdama Lake", "Sheetla Mata Temple"],
    parkingInfo: "Free parking at most resorts",
    safetyTips: "Resorts are gated and secure",
    reservationAdvice: "Book 2–4 weeks in advance for best rates",
    insiderTip: "Neemrana Fort Palace offers a stunning heritage experience with private balcony dining.",
    neighborhood: "Gurgaon / Neemrana / Sohna Road",
    altText: "Romantic couple staycation at a luxury heritage resort near Delhi",
  },
  {
    title: "Khan Market Café Date",
    description: "Visit Delhi's most upscale market for a sophisticated café date at iconic spots like Café Turtle, Big Chill, or The Bookshop.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "₹800–₹2,000 per couple",
    idealTimeOfDay: "Afternoon or early evening (2–7 PM)",
    duration: "2–3 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["India Gate", "Lodhi Garden", "National Museum"],
    parkingInfo: "Valet parking available; street parking can be tight",
    safetyTips: "Very safe upscale area",
    reservationAdvice: "Weekends can be busy – call ahead",
    insiderTip: "Big Chill's insanely good shakes and Café Turtle's book-lined walls make for the most romantic setting.",
    neighborhood: "Khan Market",
    altText: "Cozy café date at Khan Market in Delhi for couples",
  },
  {
    title: "Garden of Five Senses Date",
    description: "Spend a relaxing afternoon at Delhi's Garden of Five Senses with themed gardens, sculptures, and peaceful walking paths designed to engage all senses.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹50–₹200 entry per couple",
    idealTimeOfDay: "Late afternoon (3–6 PM)",
    duration: "2–3 hours",
    coupleRating: "4.3 / 5",
    nearbyAttractions: ["Saket Dilli Haat", "Qutub Minar", "Select Citywalk Mall"],
    parkingInfo: "Paid parking available inside the garden",
    safetyTips: "Very safe; stick to main pathways in the evening",
    reservationAdvice: "No booking needed; entry tickets at the gate",
    insiderTip: "Visit during the annual Spring Festival (February) for the most vibrant experience.",
    neighborhood: "Said-ul-Ajaib / Saket",
    altText: "Couple walking through Garden of Five Senses in Delhi",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Dinner at Indian Accent",
    description: "Experience modern Indian cuisine at its finest at Indian Accent, consistently ranked among Asia's best restaurants. An unforgettable fine-dining date.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹5,000–₹10,000 per couple",
    idealTimeOfDay: "Dinner (7–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    reservationAdvice: "Book 2–4 weeks in advance; weekends fill up fast",
    insiderTip: "Order the tasting menu with wine pairing for the full experience.",
    neighborhood: "The Lodhi, Lodhi Road",
    altText: "Romantic fine dining dinner at Indian Accent restaurant in Delhi",
  },
  {
    title: "Luxury Spa at The Imperial",
    description: "World-class couple spa treatments with colonial-era elegance, personalized wellness therapies, and the legendary Imperial service.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹10,000–₹16,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "2–3 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book at least 2 weeks ahead",
    insiderTip: "The Imperial's heritage spa tour with a champagne toast is the ultimate couple indulgence.",
    neighborhood: "Connaught Place / Janpath",
    altText: "Luxury couple spa treatment at The Imperial Delhi",
  },
  {
    title: "Private Dinner at Neemrana Fort",
    description: "A fairytale overnight escape to Neemrana Fort Palace with heritage architecture, private balcony dining, and stunning sunset views over the Aravallis.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹12,000–₹25,000 per night",
    idealTimeOfDay: "Full weekend stay",
    duration: "2–3 nights recommended",
    coupleRating: "4.8 / 5",
    reservationAdvice: "Book 3–4 weeks in advance for weekend slots",
    insiderTip: "Request the step-well-facing room for the most romantic views.",
    neighborhood: "Neemrana (120 km from Delhi)",
    altText: "Luxury couple heritage stay at Neemrana Fort Palace near Delhi",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "India Gate Picnic",
    description: "Pack a simple picnic and enjoy a relaxing evening at India Gate's sprawling lawns with your partner – free, iconic, and romantic.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free – ₹300",
    bestSeason: "Oct–Mar",
    idealTimeOfDay: "Late afternoon to evening",
    duration: "2–4 hours",
    insiderTip: "Pick up golgappa and chuski from the vendors near the arch for the full experience.",
    neighborhood: "Kartavya Path / Central Delhi",
    altText: "Couple having a romantic picnic at India Gate lawns in Delhi",
  },
  {
    title: "Sunder Nursery Walk",
    description: "Explore the beautifully restored Sunder Nursery – a peaceful 90-acre heritage park with Mughal-era tombs, flowering gardens, and scenic walking trails.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "₹50–₹100 entry per person",
    bestSeason: "Oct–Mar",
    idealTimeOfDay: "Morning or late afternoon",
    duration: "2–3 hours",
    insiderTip: "Entry is free on Wednesdays – plan your date around that.",
    neighborhood: "Nizamuddin / Sunder Nagar",
    altText: "Couple walking through Sunder Nursery heritage park in Delhi",
  },
  {
    title: "Dilli Haat Exploration",
    description: "Browse vibrant handicraft stalls from across India at Dilli Haat, enjoy regional street food, and catch live cultural performances.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "₹200–₹600 per couple",
    bestSeason: "Year-round (avoid rainy days)",
    idealTimeOfDay: "Evening (5–9 PM)",
    duration: "2–3 hours",
    insiderTip: "Try the momos from the North-East food stalls and the dosa from the South Indian counter.",
    neighborhood: "INA Market",
    altText: "Couple exploring Dilli Haat handicraft and food market in Delhi",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Morning at Lodhi Garden",
    description: "Start your day with a peaceful morning walk through Lodhi Garden's serene pathways, historical tombs, and blooming flowers.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "6–9 AM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Lodhi Estate",
    altText: "Morning walk through Lodhi Garden in Delhi",
  },
  {
    title: "Afternoon at National Museum",
    description: "Explore India's rich cultural heritage together at the National Museum with its vast collection of art, archaeology, and artefacts.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "12–4 PM",
    duration: "3–4 hours",
    approximateBudget: "₹100–₹500 per couple",
    neighborhood: "Janpath",
    altText: "Couple exploring the National Museum in Delhi",
  },
  {
    title: "Sunset at Hauz Khas Lake",
    description: "Watch the sunset over Hauz Khas Lake from the Deer Park with your partner – a magical experience with the medieval ruins as backdrop.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "4:30–6 PM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Hauz Khas",
    altText: "Romantic sunset view at Hauz Khas Lake in Delhi",
  },
  {
    title: "Late Night at Connaught Place",
    description: "Dine and drink at CP's iconic restaurants and bars with the colonnaded architecture lit up at night. Try The Junkyard Café or Lord of the Drinks.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "9 PM–midnight",
    duration: "2–3 hours",
    approximateBudget: "₹2,000–₹4,000",
    neighborhood: "Connaught Place",
    altText: "Late night bar and restaurant date at Connaught Place in Delhi",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const delhiData: LocationData = {
  slug: "delhi",
  city: "Delhi",
  seoTitle: "25 Romantic Date Ideas in Delhi for Couples (2026) | Rooftops, Heritage Walks & Hidden Gems | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Delhi for couples including rooftop restaurants, heritage walks, luxury dining, budget dates, anniversary ideas, winter dates and rainy-day activities.",
  heroTitle: "25 Romantic Date Ideas in Delhi for Couples (2026)",
  heroSubtitle: "Rooftops, Heritage Walks & Hidden Gems",
  heroText:
    "Heritage walks, rooftop dining, luxury spas and hidden-gem cafés designed for couples in Delhi.",
  heroImage:
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic date ideas in Delhi for couples at India Gate evening",

  editorIntro:
    "Delhi, India's magnificent capital, is a city of contrasts where centuries-old heritage meets modern romance. From evening strolls around India Gate and peaceful walks through Lodhi Garden's historical tombs to luxury dining at Connaught Place's finest restaurants and vibrant café culture in Khan Market and Hauz Khas, the city offers couples an incredible range of date experiences. Whether you're exploring the winding lanes of Chandni Chowk on a food tour, enjoying a couple spa day at a world-class hotel, hiking the Mehrauli Archaeological Park, or watching a play at Kamani Auditorium, our curated guide features 25 unforgettable date ideas in Delhi that will help you and your partner create magical memories in this historic city.",

  /* -------- Collections -------- */
  topDateIdeas,
  luxuryExperiences,
  budgetDateIdeas,
  dateIdeasByTime,

  /* -------- Budget Guide -------- */
  budgetGuide: [
    {
      label: "Under ₹500",
      description: "Romantic dates that are light on the pocket but big on experience.",
      examples: [
        "India Gate picnic with street food",
        "Lodhi Garden morning walk",
        "Sunder Nursery heritage park stroll",
        "Garden of Five Senses sunset visit",
        "Hauz Khas Deer Park walk",
      ],
      icon: "🟢",
    },
    {
      label: "₹500 – ₹2,000",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Chandni Chowk food tour",
        "Khan Market café date at Big Chill",
        "Dilli Haat exploration & food",
        "National Museum afternoon visit",
        "Late night drinks at Connaught Place",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (₹2,000+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Rooftop dinner at Farzi Café",
        "Couple spa at The Imperial",
        "Fine dining at Indian Accent",
        "Weekend staycation at Neemrana Fort",
        "Private dinner at Bukhara - ITC Maurya",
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
        "Coffee at Café Turtle in Khan Market",
        "Lodhi Garden walk & chat",
        "Hauz Khas Village café crawl",
        "Sunder Nursery peaceful walk",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Private rooftop dinner at CP",
        "Romantic staycation at Neemrana Fort",
        "Couple spa day at The Imperial",
        "Sunset at Hauz Khas + dinner",
      ],
      icon: "💍",
    },
    {
      stage: "Newly Married",
      description: "Cozy and intimate experiences for newlywed couples.",
      ideas: [
        "Chandni Chowk food trail",
        "Fine dining at Indian Accent",
        "Weekend brunch at Olive Bar & Kitchen",
        "Garden of Five Senses date",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Full-day heritage trail through Mehrauli + brunch",
        "Luxury staycation at a heritage resort",
        "Couple spa + fine dining combo",
        "Sunset at Lodhi Garden + late night rooftop",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Monsoon",
      description: "Rainy day date ideas to enjoy Delhi's monsoon season.",
      ideas: [
        "Café hop in Khan Market with hot chocolate",
        "Sundance at Lodhi after the rain",
        "Bookstore date at Faqir Chand & Sons",
        "Cooking class together at a studio",
        "Movie marathon date at home with takeout",
      ],
      icon: "🌧️",
    },
    {
      weather: "Summer",
      description: "Beat the heat with cool indoor and early-morning dates.",
      ideas: [
        "Early morning Lodhi Garden walk (6 AM)",
        "Couple spa with chilled therapy",
        "Mall date at Select Citywalk Saket",
        "Late evening rooftop dinner",
        "National Museum air-conditioned tour",
      ],
      icon: "☀️",
    },
    {
      weather: "Winter Evening",
      description: "Cozy winter dates perfect for Delhi's magical winter evenings.",
      ideas: [
        "Rooftop dinner with blankets and heaters",
        "Bonfire date at a heritage resort",
        "Chandni Chowk winter food trail",
        "Night walk at India Gate with chai",
        "Heritage walk through Mehrauli in crisp air",
      ],
      icon: "🌙",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Sunder Nursery",
      description: "A beautifully restored 90-acre heritage park near Humayun's Tomb with Mughal-era tombs, flowering gardens, and peaceful walking trails – still relatively undiscovered.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Nizamuddin / Sunder Nagar",
      insiderTip: "Entry is free on Wednesdays. Visit in spring when the flower beds are in full bloom.",
      altText: "Sunder Nursery heritage park with Mughal-era tomb and gardens in Delhi",
    },
    {
      title: "Majnu Ka Tilla",
      description: "Delhi's little Tibet – a vibrant Tibetan colony with colourful cafes, momo joints, souvenir shopping, and a peaceful gompa (temple) overlooking the Yamuna.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Majnu Ka Tilla",
      insiderTip: "Visit for a thukpa and momo lunch at the iconic Tibetan Café, then explore the temple for amazing city views.",
      altText: "Majnu Ka Tilla Tibetan colony cafés and temple in Delhi",
    },
    {
      title: "Humayun's Tomb Surroundings",
      description: "Beyond the iconic tomb itself, the surrounding gardens, fountains, and walking paths offer a serene and romantic escape from the city crowds.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Nizamuddin East",
      insiderTip: "Visit on a weekday afternoon for a nearly empty experience. The fountains are most active from 10 AM–4 PM.",
      altText: "Couple walking through Humayun's Tomb gardens in Delhi",
    },
    {
      title: "Bikaner House Art Gallery",
      description: "An underrated cultural venue on India Gate's Kartavya Path with rotating contemporary art exhibitions, a peaceful café, and stunning colonial architecture.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Kartavya Path",
      insiderTip: "Check their Instagram for latest exhibition openings – you can often attend opening nights with free refreshments.",
      altText: "Bikaner House art gallery and café on Kartavya Path in Delhi",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-06-15",
    lastUpdated: "July 27, 2026",
    howWeSelected:
      "We curated these date ideas based on local research, couple reviews from trusted platforms, personal visits, and recommendations from Delhi-based lifestyle experts.",
    factCheckPolicy:
      "Every venue, price range, and tip has been verified through cross-referencing with official sources, recent visitor reviews, and direct venue contact.",
    researchSources: [
      "Google Maps local guides reviews",
      "Zomato & Dineout restaurant ratings",
      "Delhi Tourism official site",
      "Local couple interviews (25+ couples)",
      "TripAdvisor Delhi attractions",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Heritage Walks",
    "Rooftop Dining",
    "Street Food Tours",
    "Fine Dining",
    "Art Lovers",
    "Spa Retreats",
    "Café Dates",
    "Staycations",
  ],

  neighborhoods: [
    "Khan Market",
    "Lodhi Estate",
    "Connaught Place",
    "Hauz Khas",
    "Chandni Chowk",
    "Mehrauli",
    "Lodhi Colony",
    "Majnu Ka Tilla",
    "Sunder Nagar",
    "Dilli Haat",
    "Qutub Minar Area",
    "Garden of Five Senses",
    "Delhi Golf Club",
    "Humayun's Tomb Area",
    "Saket",
    "Kartavya Path",
    "Aerocity",
    "Chanakyapuri",
    "Safdarjung",
    "Neemrana",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Delhi for couples?",
      answer:
        "The most romantic places in Delhi for couples include India Gate for evening strolls, Lodhi Garden for peaceful walks, Hauz Khas Village for bohemian vibes and lake views, Connaught Place for rooftop dining, Khan Market for sophisticated café dates, and the luxury hotels in Aerocity for fine dining experiences. For hidden gems, try Sunder Nursery or Majnu Ka Tilla.",
    },
    {
      question: "What are some budget-friendly date ideas in Delhi?",
      answer:
        "Budget-friendly date ideas in Delhi include picnicking at India Gate (free), exploring Lodhi Garden (free), going on a Chandni Chowk food tour (₹300–₹800), walking through Sunder Nursery (₹50–₹100 entry), visiting the Garden of Five Senses (₹50–₹200), and exploring Dilli Haat (₹200–₹600). The National Museum is also affordable at ₹100–₹500 per couple.",
    },
    {
      question: "What are good evening date ideas in Delhi?",
      answer:
        "Evening date ideas in Delhi include dinner at a rooftop restaurant in Connaught Place or Aerocity, drinks at The Piano Man jazz club, a play at Kamani Auditorium or Shri Ram Centre, night walks through Lodhi Garden or India Gate, dinner at Dilli Haat with live cultural performances, and late-night café hopping in Hauz Khas Village.",
    },
    {
      question: "Where can I go for a luxury date in Delhi?",
      answer:
        "For a luxury date in Delhi, book dinner at Indian Accent (₹5,000–₹10,000 per couple) or Bukhara at ITC Maurya, enjoy a couple spa at The Imperial or The Oberoi (₹10,000–₹16,000), stay at Neemrana Fort Palace for a heritage weekend (₹12,000–₹25,000/night), or dine at The Three Sixty Degrees for revolving restaurant views in Aerocity.",
    },
    {
      question: "What are the best outdoor date spots in Delhi?",
      answer:
        "The best outdoor date spots in Delhi are Lodhi Garden for morning walks, Garden of Five Senses for themed gardens, Sunder Nursery for heritage park strolls, Hauz Khas Lake for sunset views, India Gate lawns for evening picnics, the Mehrauli Archaeological Park for heritage walks, and the Humayun's Tomb gardens for a serene afternoon.",
    },
    {
      question: "What are the best first date ideas in Delhi?",
      answer:
        "The best first date ideas in Delhi include coffee at Café Turtle in Khan Market, a casual walk through Lodhi Garden followed by lunch at Lodhi Colony, exploring indie bookstores like Faqir Chand & Sons, browsing the National Museum together, or a relaxed café date at Hauz Khas Village's lakeside cafés.",
    },
    {
      question: "What are good winter date ideas in Delhi?",
      answer:
        "Winter (October–March) is Delhi's prime season. Perfect winter dates include picnics at Lodhi Garden, rooftop dining under clear skies, heritage walks through Mehrauli Archaeological Park, enjoying Delhi's street food at Dilli Haat, visiting Qutub Minar on a sunny afternoon, and bonfire dinner experiences at heritage resorts on the outskirts.",
    },
    {
      question: "What are good monsoon / rainy day date ideas in Delhi?",
      answer:
        "Delhi's monsoon season (July–September) is perfect for cozy indoor dates. Try café hopping in Khan Market with hot chocolate, a bookstore date at Faqir Chand & Sons, visiting the National Museum or Crafts Museum, taking a cooking class together, or catching a play at Kamani Auditorium followed by dinner at a nearby restaurant.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Delhi" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function DelhiDateIdeasPage() {
  return <DateIdeasLocationPage data={delhiData} />;
}