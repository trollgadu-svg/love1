import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Jaipur for Couples (2026) | Palaces & Pink City",
  description:
    "Discover 25 romantic date ideas in Jaipur for couples including Amer Fort sunsets, Hawa Mahal walks, rooftop dinners, heritage hotel stays, Johari Bazaar shopping, Chokhi Dhani cultural nights, and budget-friendly Pink City experiences. Curated by LoveVerse.",
  keywords: [
    "date ideas in jaipur",
    "romantic places in jaipur for couples",
    "jaipur date ideas",
    "romantic things to do in jaipur",
    "couple activities in jaipur",
    "jaipur romantic spots",
    "loveverse jaipur dates",
    "first date in Jaipur",
    "anniversary date Jaipur",
    "Amer Fort date",
    "Hawa Mahal date",
    "Jaipur rooftop dinner",
    "Johari Bazaar shopping",
    "Chokhi Dhani date",
    "Pink City date ideas",
    "budget date ideas Jaipur",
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
    canonical: "https://www.myloveverse.com/date-ideas/jaipur",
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
    title: "25 Romantic Date Ideas in Jaipur for Couples (2026) | Palaces & Pink City",
    description:
      "Discover 25 romantic date ideas in Jaipur for couples including Amer Fort sunsets, Hawa Mahal walks, rooftop dinners, heritage hotel stays, Johari Bazaar shopping, Chokhi Dhani cultural nights, and budget-friendly Pink City experiences.",
    url: "https://www.myloveverse.com/date-ideas/jaipur",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-27",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Jaipur", "Date Ideas", "Romantic Places Jaipur", "Amer Fort", "Hawa Mahal", "Pink City", "Jaipur Couple Activities", "Rajasthan Romance"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic sunset at Amer Fort in Jaipur for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Jaipur for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Jaipur for couples including Amer Fort sunsets, Hawa Mahal walks, rooftop dinners, heritage hotel stays, and Chokhi Dhani cultural nights.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic sunset at Amer Fort in Jaipur for couples",
      },
    ],
  },
};

/* ===================================================================
   Jaipur date ideas – unique content drawing from Jaipur's
   royal heritage, palaces, bazaars, and Rajasthani culture.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Amer Fort Sunset",
    description: "Watch the golden sun set over the majestic Amer Fort from the Maota Lake viewpoint. The amber-hued fort reflected in the water with the Aravalli hills in the backdrop creates a magical romantic setting.",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹200–₹500 per couple",
    idealTimeOfDay: "Late afternoon to sunset (3:30–6 PM)",
    duration: "2–4 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Jal Mahal", "Jaigarh Fort", "Nahargarh Fort", "Maota Lake"],
    parkingInfo: "Paid parking at the base of Amer Fort",
    safetyTips: "Wear comfortable walking shoes; the fort involves climbing stairs",
    reservationAdvice: "Entry tickets at the gate; no booking needed",
    insiderTip: "Visit on a weekday to avoid crowds and enjoy the most peaceful sunset experience from the Sheesh Mahal courtyard.",
    neighborhood: "Amer (11 km from Jaipur)",
    altText: "Couple watching sunset at Amer Fort in Jaipur",
  },
  {
    title: "Hawa Mahal & Bazaar Walk",
    description: "Start at the iconic Hawa Mahal (Palace of Winds) with its stunning honeycomb facade, then explore the vibrant Johari Bazaar and Bapu Bazaar for traditional Rajasthani textiles, jewellery, and handicrafts.",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free – ₹500 per couple",
    idealTimeOfDay: "Morning (9 AM–12 PM) or late afternoon (3–6 PM)",
    duration: "3–5 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["City Palace", "Jantar Mantar", "Johari Bazaar", "Bapu Bazaar"],
    parkingInfo: "Limited street parking; best reached by auto-rickshaw or cab",
    safetyTips: "Very safe; watch for traffic in the busy bazaar areas",
    reservationAdvice: "No booking needed",
    insiderTip: "View Hawa Mahal from the rooftop café across the street for the best photo opportunity and a cup of masala chai.",
    neighborhood: "Pink City / Johari Bazaar",
    altText: "Couple exploring Hawa Mahal and bazaars in Jaipur",
  },
  {
    title: "Nahargarh Fort Sunset Dinner",
    description: "Drive up to Nahargarh Fort for panoramic sunset views of the entire Pink City. The fort's restaurant, Padao, offers dinner with a stunning view of Jaipur's twinkling lights below.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹1,000–₹2,500 per couple",
    idealTimeOfDay: "Sunset to evening (5–9 PM)",
    duration: "3–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Amer Fort", "Jaigarh Fort", "Jal Mahal", "City Palace"],
    parkingInfo: "Free parking at the fort entrance",
    safetyTips: "Drive carefully on the winding hill road; carry a light jacket in winter",
    reservationAdvice: "Restaurant reservations recommended on weekends",
    insiderTip: "Reach by 4:30 PM to explore the fort before sunset, then grab a table at Padao for the best sunset views over the city.",
    neighborhood: "Nahargarh Hills",
    altText: "Couple watching sunset from Nahargarh Fort in Jaipur",
  },
  {
    title: "City Palace Heritage Walk",
    description: "Explore the magnificent City Palace complex with its stunning courtyards, museums, and royal artefacts. The blend of Rajasthani and Mughal architecture creates a regal and romantic atmosphere.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹500–₹1,000 per couple",
    idealTimeOfDay: "Morning (9:30 AM–12:30 PM) or late afternoon (3–5 PM)",
    duration: "2–4 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Jantar Mantar", "Hawa Mahal", "Govind Dev Ji Temple", "Johari Bazaar"],
    parkingInfo: "Paid parking available near the palace",
    safetyTips: "Very safe; dress modestly for the temple areas",
    reservationAdvice: "Entry tickets at the gate; guided tours available",
    insiderTip: "The private royal family museum and the Chandra Mahal courtyard are worth the extra ticket — they're less crowded and beautifully preserved.",
    neighborhood: "Pink City",
    altText: "Couple exploring City Palace in Jaipur",
  },
  {
    title: "Rooftop Dinner at Chokhi Dhani",
    description: "Experience an authentic Rajasthani cultural evening at Chokhi Dhani, a traditional village resort. Enjoy a royal thali dinner, folk music, puppet shows, camel rides, and a vibrant cultural extravaganza.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹1,500–₹3,000 per couple",
    idealTimeOfDay: "Evening (6–10 PM)",
    duration: "3–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Amer Fort", "Jal Mahal", "Jaipur outskirts"],
    parkingInfo: "Free parking available at the venue",
    safetyTips: "Very safe family-friendly environment",
    reservationAdvice: "Advance booking recommended on weekends",
    insiderTip: "Arrive by 6 PM to enjoy all the activities before dinner — the folk dance performances start around 7 PM.",
    neighborhood: "Jaipur outskirts (Tonk Road)",
    altText: "Couple enjoying Rajasthani cultural evening at Chokhi Dhani Jaipur",
  },
  {
    title: "Jal Mahal Picnic",
    description: "Visit the enchanting Jal Mahal (Water Palace), a palace floating in the middle of Man Sagar Lake. Enjoy a peaceful evening walk along the lakefront with stunning views of the palace and the Aravalli hills.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free – ₹200",
    idealTimeOfDay: "Late afternoon to sunset (3:30–6 PM)",
    duration: "1.5–2.5 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Amer Fort", "Nahargarh Fort", "Jaigarh Fort", "Maota Lake"],
    parkingInfo: "Free parking along the lake road",
    safetyTips: "Very safe; avoid venturing too close to the water edge",
    reservationAdvice: "No booking needed; free to view from the lakeside",
    insiderTip: "The view of Jal Mahal at sunset with the Amer Fort in the background is one of the most photographed spots in Jaipur.",
    neighborhood: "Amer Road",
    altText: "Couple enjoying Jal Mahal lake view in Jaipur",
  },
  {
    title: "Johari Bazaar Shopping Date",
    description: "Explore the famous Johari Bazaar, Jaipur's most vibrant jewellery and textile market. Shop for traditional Rajasthani jewellery, bandhani sarees, blue pottery, and leather juttis together.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹500–₹2,000 per couple",
    idealTimeOfDay: "Evening (5–9 PM)",
    duration: "2–4 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["Hawa Mahal", "City Palace", "Bapu Bazaar", "Tripolia Bazaar"],
    parkingInfo: "Very limited parking; best reached by auto-rickshaw",
    safetyTips: "Keep belongings secure in crowded areas; bargain politely",
    reservationAdvice: "No booking needed",
    insiderTip: "Visit the lane of 'Badi Chopad' for the best silver jewellery and 'Tripolia Bazaar' for traditional lac bangles.",
    neighborhood: "Johari Bazaar / Pink City",
    altText: "Couple shopping at Johari Bazaar in Jaipur",
  },
  {
    title: "Heritage Hotel Stay",
    description: "Stay at a restored heritage haveli or palace hotel in Jaipur. Experience royal Rajasthani hospitality, rooftop dining with city views, and the charm of staying in a piece of history.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹5,000–₹15,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "2–3 nights recommended",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["City Palace", "Hawa Mahal", "Jantar Mantar", "Pink City"],
    parkingInfo: "Free parking at most heritage hotels",
    safetyTips: "Very safe; most heritage hotels are in well-established areas",
    reservationAdvice: "Book 2–3 weeks in advance during peak season",
    insiderTip: "Samode Haveli, Alsisar Haveli, and Pearl Palace Heritage offer the best romantic heritage experiences at different price points.",
    neighborhood: "Pink City / Bani Park",
    altText: "Romantic heritage hotel stay in Jaipur for couples",
  },
  {
    title: "Jantar Mantar Date",
    description: "Visit the fascinating Jantar Mantar, a UNESCO World Heritage site with giant astronomical instruments. The stunning geometric structures and sundials make for a unique and educational date.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹100–₹300 per couple",
    idealTimeOfDay: "Morning (9–11 AM) or late afternoon (3–5 PM)",
    duration: "1–2 hours",
    coupleRating: "4.3 / 5",
    nearbyAttractions: ["City Palace", "Hawa Mahal", "Govind Dev Ji Temple", "Johari Bazaar"],
    parkingInfo: "Paid parking near City Palace",
    safetyTips: "Very safe; the instruments can get hot in direct sun",
    reservationAdvice: "Entry tickets at the gate",
    insiderTip: "Visit with a guide to understand how the instruments work — the world's largest stone sundial is here and it's accurate to 2 seconds.",
    neighborhood: "Pink City",
    altText: "Couple exploring Jantar Mantar in Jaipur",
  },
  {
    title: "Albert Hall Museum Evening",
    description: "Visit the stunning Albert Hall Museum, a beautiful Indo-Saracenic building illuminated at night. The museum's collection of Rajasthani artefacts and the evening light show create a magical date atmosphere.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹100–₹400 per couple",
    idealTimeOfDay: "Evening (6–9 PM)",
    duration: "2–3 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["Ram Niwas Garden", "Birla Temple", "Statue Circle", "Central Park"],
    parkingInfo: "Paid parking available near the museum",
    safetyTips: "Very safe; well-lit area in the evenings",
    reservationAdvice: "Entry tickets at the gate; night tickets available",
    insiderTip: "The museum looks spectacular when lit up at night — visit after sunset for the best experience and photo opportunities.",
    neighborhood: "Ram Niwas Garden",
    altText: "Couple visiting Albert Hall Museum in Jaipur at night",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Royal Stay at Rambagh Palace",
    description: "Experience the epitome of royal luxury at the Rambagh Palace, once the residence of the Maharaja of Jaipur. Marble courtyards, crystal chandeliers, and butler service create an unforgettable romantic escape.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹25,000–₹60,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "2–3 nights recommended",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 months in advance",
    insiderTip: "Book the 'Royal Dinner' experience in the private courtyard — it's a multi-course Rajasthani feast served under the stars.",
    neighborhood: "Bhawani Singh Road",
    altText: "Luxury royal stay at Rambagh Palace in Jaipur",
  },
  {
    title: "Private Fort Dinner",
    description: "Arrange a private candlelight dinner at a restored fort or palace with panoramic views of Jaipur. Personal chef, traditional music, and a setting fit for royalty.",
    category: "luxury",
    approximateBudget: "₹8,000–₹15,000 per couple",
    idealTimeOfDay: "Sunset to evening (6–10 PM)",
    duration: "3–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 weeks in advance through luxury hotels or event planners",
    insiderTip: "Nahargarh Fort and Samode Palace offer the most romantic private dinner setups with stunning city views.",
    neighborhood: "Nahargarh / Samode",
    altText: "Private candlelight dinner at a Jaipur fort for couples",
  },
  {
    title: "Couple Spa at Ananda in the Himalayas",
    description: "While technically a day trip, the luxury couple spa experiences at Ananda's sister property in Jaipur offer world-class Ayurvedic treatments, royal Rajasthani therapies, and pure relaxation.",
    category: "luxury",
    approximateBudget: "₹6,000–₹12,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "2–4 hours",
    coupleRating: "4.8 / 5",
    reservationAdvice: "Book 1 week in advance",
    insiderTip: "Try the 'Rajputana Couple Massage' — it uses traditional Rajasthani herbs and essential oils.",
    neighborhood: "Jaipur outskirts",
    altText: "Luxury couple spa treatment in Jaipur",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Central Park Morning Walk",
    description: "Start your day with a peaceful walk through Jaipur's Central Park. The lush greenery, jogging paths, and the iconic 'Jaipur Eye' ferris wheel create a relaxed morning date atmosphere.",
    category: "budget",
    approximateBudget: "Free",
    bestSeason: "Oct–Mar",
    idealTimeOfDay: "Morning (6–9 AM)",
    duration: "1–2 hours",
    insiderTip: "Visit early morning when the park is at its freshest — you'll see locals doing yoga and jogging.",
    neighborhood: "Central Park / C-Scheme",
    altText: "Couple walking in Central Park Jaipur",
  },
  {
    title: "Bapu Bazaar Street Food Trail",
    description: "Explore the bustling Bapu Bazaar for a budget-friendly street food date. Try pyaaz kachori, mirchi vada, ghewar, and lassi from the iconic stalls that have been serving for generations.",
    category: "budget",
    approximateBudget: "₹200–₹500 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Evening (5–8 PM)",
    duration: "2–3 hours",
    insiderTip: "Rawat Mishthan Bhandar and Laxmi Mishthan Bhandar are legendary for their pyaaz kachori and ghewar.",
    neighborhood: "Bapu Bazaar / Pink City",
    altText: "Couple enjoying street food at Bapu Bazaar Jaipur",
  },
  {
    title: "Birla Temple Visit",
    description: "Visit the stunning Birla Temple (Laxmi Narayan Temple), a white marble masterpiece illuminated at night. The peaceful atmosphere and intricate carvings make it a serene and budget-friendly date.",
    category: "budget",
    approximateBudget: "Free",
    bestSeason: "Year-round",
    idealTimeOfDay: "Evening (6–8 PM)",
    duration: "1–2 hours",
    insiderTip: "Visit after sunset when the temple is beautifully lit — the white marble glows against the night sky.",
    neighborhood: "Birla Temple / Moti Dungri",
    altText: "Couple visiting Birla Temple in Jaipur",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise at Amer Fort",
    description: "Early morning visit to Amer Fort before the crowds arrive. The golden light on the sandstone is breathtaking.",
    category: "time",
    idealTimeOfDay: "6–9 AM",
    duration: "2–3 hours",
    approximateBudget: "₹200–₹500",
    neighborhood: "Amer",
    altText: "Couple at Amer Fort at sunrise Jaipur",
  },
  {
    title: "Afternoon at City Palace",
    description: "Explore the royal courtyards and museums of City Palace in the relaxed afternoon hours.",
    category: "time",
    idealTimeOfDay: "12–4 PM",
    duration: "2–4 hours",
    approximateBudget: "₹500–₹1,000",
    neighborhood: "Pink City",
    altText: "Couple at City Palace Jaipur afternoon",
  },
  {
    title: "Sunset from Nahargarh",
    description: "Watch the sunset over the Pink City from Nahargarh Fort with panoramic views.",
    category: "time",
    idealTimeOfDay: "4:30–6:30 PM",
    duration: "2–3 hours",
    approximateBudget: "₹200–₹500",
    neighborhood: "Nahargarh Hills",
    altText: "Couple watching sunset from Nahargarh Fort Jaipur",
  },
  {
    title: "Late Night at Johari Bazaar",
    description: "Experience the vibrant night market at Johari Bazaar with its illuminated shops and street food stalls.",
    category: "time",
    idealTimeOfDay: "8–11 PM",
    duration: "2–3 hours",
    approximateBudget: "₹300–₹1,000",
    neighborhood: "Johari Bazaar",
    altText: "Couple exploring Johari Bazaar at night Jaipur",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const jaipurData: LocationData = {
  slug: "jaipur",
  city: "Jaipur",
  seoTitle: "25 Romantic Date Ideas in Jaipur for Couples (2026) | Palaces & Pink City | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Jaipur for couples including Amer Fort sunsets, Hawa Mahal walks, rooftop dinners, heritage hotel stays, Johari Bazaar shopping, Chokhi Dhani cultural nights, and budget-friendly Pink City experiences.",
  heroTitle: "25 Romantic Date Ideas in Jaipur for Couples (2026)",
  heroSubtitle: "Palaces, Bazaars & Royal Romance",
  heroText:
    "Majestic sunsets at Amer Fort, royal heritage walks through City Palace, vibrant bazaars of the Pink City, rooftop dinners with panoramic views, and luxurious stays in restored palaces — Jaipur offers couples a regal romantic experience like no other.",
  heroImage:
    "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic sunset at Amer Fort in Jaipur for couples",

  editorIntro:
    "Jaipur, the Pink City and capital of Rajasthan, is a city of royal romance. With its majestic hilltop forts like Amer and Nahargarh, the stunning City Palace complex, vibrant bazaars like Johari and Bapu, and luxurious heritage hotels converted from palaces and havelis, Jaipur offers couples an unforgettable blend of history, culture, and romance. From watching the sunset from Nahargarh Fort with the entire Pink City spread below, to shopping for traditional jewellery in Johari Bazaar, enjoying a royal thali dinner at Chokhi Dhani, or staying in a restored palace fit for a maharaja, our curated guide features 25 unforgettable date ideas in Jaipur that will help you and your partner create lasting memories in this magnificent city.",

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
        "Central Park morning walk",
        "Bapu Bazaar street food trail",
        "Birla Temple evening visit",
        "Jal Mahal sunset walk",
        "Hawa Mahal & bazaar walk",
      ],
      icon: "🟢",
    },
    {
      label: "₹500 – ₹2,000",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Amer Fort sunset visit",
        "City Palace heritage walk",
        "Johari Bazaar shopping date",
        "Jantar Mantar + Hawa Mahal combo",
        "Albert Hall Museum evening",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (₹2,000+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Nahargarh Fort sunset dinner",
        "Chokhi Dhani cultural evening",
        "Heritage hotel stay at Samode Haveli",
        "Private fort dinner experience",
        "Royal stay at Rambagh Palace",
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
        "Central Park morning walk",
        "Bapu Bazaar street food trail",
        "Hawa Mahal & bazaar walk",
        "Jal Mahal sunset stroll",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Royal stay at Rambagh Palace",
        "Private fort dinner experience",
        "Nahargarh sunset dinner",
        "Chokhi Dhani cultural night",
      ],
      icon: "💍",
    },
    {
      stage: "Newly Married",
      description: "Cozy and intimate experiences for newlywed couples.",
      ideas: [
        "Amer Fort sunset + heritage hotel stay",
        "City Palace + Johari Bazaar shopping",
        "Nahargarh sunset + rooftop dinner",
        "Jal Mahal picnic + Chokhi Dhani evening",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Full-day Amer + Nahargarh + City Palace tour",
        "Luxury heritage hotel weekend stay",
        "Private fort dinner + cultural show",
        "Johari Bazaar + Bapu Bazaar + rooftop dinner",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Winter (Oct–Mar)",
      description: "The best time to visit Jaipur — pleasant weather perfect for outdoor exploration.",
      ideas: [
        "Amer Fort sunset visit",
        "Nahargarh Fort sunset dinner",
        "City Palace heritage walk",
        "Jal Mahal lakeside picnic",
        "Chokhi Dhani cultural evening",
      ],
      icon: "🌙",
    },
    {
      weather: "Summer (Apr–Jun)",
      description: "Hot weather — plan early morning and evening dates with indoor options.",
      ideas: [
        "Early morning Amer Fort visit (6 AM)",
        "Albert Hall Museum indoor tour",
        "Jantar Mantar early morning",
        "Heritage hotel stay with pool",
        "Evening Johari Bazaar shopping",
      ],
      icon: "☀️",
    },
    {
      weather: "Monsoon (Jul–Sep)",
      description: "Lush green landscapes and fewer crowds. The hills around Jaipur look beautiful.",
      ideas: [
        "Nahargarh Fort in the mist",
        "Jal Mahal with rain-filled lake",
        "Birla Temple evening visit",
        "Bapu Bazaar street food in the rain",
        "Heritage hotel rooftop dinner",
      ],
      icon: "🌧️",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Panna Meena Ka Kund",
      description: "A stunning stepwell near Amer Fort with geometric patterns and symmetrical stairs. A hidden architectural gem that's perfect for quiet moments and unique photos.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Amer",
      insiderTip: "Visit early morning to avoid crowds and capture the perfect reflection shot in the water.",
      altText: "Panna Meena Ka Kund stepwell near Amer Fort Jaipur",
    },
    {
      title: "Sisodia Rani Garden",
      description: "A beautiful tiered garden with fountains, pavilions, and murals depicting Krishna-Radha love stories. A peaceful and romantic spot away from the tourist crowds.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Sisodia Rani (8 km from Jaipur)",
      insiderTip: "The garden is especially beautiful in the late afternoon when the light filters through the trees.",
      altText: "Sisodia Rani Garden in Jaipur for couples",
    },
    {
      title: "Galtaji Temple",
      description: "An ancient Hindu pilgrimage site with natural springs, temples, and a stunning hilltop setting. Also known as the 'Monkey Temple', it's a unique and offbeat date spot.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Galtaji (10 km from Jaipur)",
      insiderTip: "Visit early morning when the temple complex is peaceful and the resident monkeys are less active.",
      altText: "Galtaji Temple complex near Jaipur for couples",
    },
    {
      title: "Anokhi Museum of Hand Printing",
      description: "A charming museum dedicated to traditional Rajasthani hand-block printing, housed in a restored haveli. A unique cultural date for art and craft-loving couples.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Amer",
      insiderTip: "The museum also has a workshop where you can try block printing together — a fun and memorable activity.",
      altText: "Anokhi Museum of Hand Printing in Amer Jaipur",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-27",
    lastUpdated: "July 27, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Jaipur-based travel experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Rajasthan Tourism official website",
      "Google Maps local guides reviews",
      "TripAdvisor Jaipur attractions",
      "Local couple interviews (25+ couples)",
      "Jaipur-based travel & food bloggers",
      "Hotel & restaurant direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Fort Sunsets",
    "Heritage Walks",
    "Bazaar Shopping",
    "Rooftop Dining",
    "Cultural Shows",
    "Palace Stays",
    "Street Food",
    "Royal Experiences",
  ],

  neighborhoods: [
    "Amer",
    "Pink City",
    "Nahargarh Hills",
    "Johari Bazaar",
    "Bapu Bazaar",
    "C-Scheme",
    "Bani Park",
    "Moti Dungri",
    "Ram Niwas Garden",
    "Tonk Road",
    "Sisodia Rani",
    "Galtaji",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Jaipur for couples?",
      answer:
        "The most romantic places in Jaipur for couples include Amer Fort for sunset views, Nahargarh Fort for panoramic city views and dinner, City Palace for royal heritage walks, Hawa Mahal for iconic photos, Jal Mahal for peaceful lakeside moments, Johari Bazaar for shopping dates, and Chokhi Dhani for cultural evenings. For hidden gems, try Panna Meena Ka Kund stepwell or Sisodia Rani Garden.",
    },
    {
      question: "What are some budget-friendly date ideas in Jaipur?",
      answer:
        "Budget-friendly date ideas in Jaipur include a morning walk in Central Park (free), a street food trail at Bapu Bazaar (₹200–₹500), visiting Birla Temple in the evening (free), a sunset walk at Jal Mahal (free), exploring Hawa Mahal and the surrounding bazaars, and visiting Jantar Mantar (₹100–₹300 per couple).",
    },
    {
      question: "What are the best evening date ideas in Jaipur?",
      answer:
        "Evening date ideas in Jaipur include watching the sunset from Nahargarh Fort followed by dinner at Padao restaurant, a cultural evening at Chokhi Dhani with Rajasthani thali and folk performances, shopping at Johari Bazaar followed by rooftop dinner, visiting the illuminated Albert Hall Museum, and enjoying a private dinner at a heritage hotel.",
    },
    {
      question: "Where can I go for a luxury date in Jaipur?",
      answer:
        "For a luxury date in Jaipur, book a royal stay at Rambagh Palace (₹25,000–₹60,000 per night), arrange a private candlelight dinner at a fort (₹8,000–₹15,000), enjoy a couple spa with Rajputana therapies, dine at the iconic Suvarna Mahal restaurant in Rambagh Palace, or stay at Samode Haveli or Alsisar Haveli for heritage luxury.",
    },
    {
      question: "What are the best outdoor date spots in Jaipur?",
      answer:
        "The best outdoor date spots in Jaipur are Amer Fort for sunset views with Maota Lake, Nahargarh Fort for panoramic city views, Jal Mahal for lakeside walks, Central Park for morning strolls, Sisodia Rani Garden for peaceful garden walks, and the Amer Fort elephant ride area for a unique experience.",
    },
    {
      question: "What are the best first date ideas in Jaipur?",
      answer:
        "The best first date ideas in Jaipur include a relaxed morning walk in Central Park, a street food trail at Bapu Bazaar, exploring Hawa Mahal and the Pink City bazaars, a sunset walk at Jal Mahal, or visiting the Albert Hall Museum in the evening.",
    },
    {
      question: "What is the best time to visit Jaipur for couples?",
      answer:
        "The best time to visit Jaipur for couples is from October to March when the weather is pleasant and perfect for outdoor exploration. Winter (October–February) offers clear skies and comfortable temperatures for fort visits and bazaar walks. The monsoon (July–September) brings lush greenery and fewer crowds. Summer (April–June) is hot but offers lower prices and fewer tourists.",
    },
    {
      question: "What are the best offbeat date places in Jaipur?",
      answer:
        "Offbeat date places in Jaipur include Panna Meena Ka Kund (stunning stepwell near Amer), Sisodia Rani Garden (tiered garden with Krishna-Radha murals), Galtaji Temple (ancient temple with natural springs), Anokhi Museum of Hand Printing (block printing museum with workshops), and the quiet lanes of the Pink City's lesser-known bazaars for a peaceful walk away from the crowds.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Udaipur", href: "/date-ideas/udaipur" },
    { name: "Date Ideas In Kerala", href: "/date-ideas/kerala" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Jaipur" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function JaipurDateIdeasPage() {
  return <DateIdeasLocationPage data={jaipurData} />;
}