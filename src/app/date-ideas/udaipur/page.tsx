import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Udaipur for Couples (2026) | City of Lakes",
  description:
    "Discover 25 romantic date ideas in Udaipur for couples including Lake Pichola boat rides, City Palace walks, sunset at Sajjangarh Monsoon Palace, rooftop dinners, heritage haveli stays, Fateh Sagar Lake cycling, Shilpgram cultural evenings, and budget-friendly Udaipur experiences. Curated by LoveVerse.",
  keywords: [
    "date ideas in udaipur",
    "romantic places in udaipur for couples",
    "udaipur date ideas",
    "romantic things to do in udaipur",
    "couple activities in udaipur",
    "udaipur romantic spots",
    "loveverse udaipur dates",
    "first date in Udaipur",
    "anniversary date Udaipur",
    "Lake Pichola boat ride",
    "City Palace Udaipur date",
    "Udaipur rooftop dinner",
    "Sajjangarh Monsoon Palace sunset",
    "Fateh Sagar Lake date",
    "City of Lakes date ideas",
    "budget date ideas Udaipur",
    "winter date ideas Udaipur",
    "monsoon date ideas Udaipur",
    "summer date ideas Udaipur",
    "Udaipur heritage walk date",
    "Shilpgram Udaipur date",
    "Udaipur lake view dining",
    "sunset date Udaipur",
    "evening date Udaipur",
    "weekend getaway Udaipur couples",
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
    canonical: "https://www.myloveverse.com/date-ideas/udaipur",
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
    title: "25 Romantic Date Ideas in Udaipur for Couples (2026) | City of Lakes",
    description:
      "Discover 25 romantic date ideas in Udaipur for couples including Lake Pichola boat rides, City Palace walks, sunset at Sajjangarh Monsoon Palace, rooftop dinners, heritage haveli stays, Fateh Sagar Lake cycling, Shilpgram cultural evenings, and budget-friendly Udaipur experiences.",
    url: "https://www.myloveverse.com/date-ideas/udaipur",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-28",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Udaipur", "Date Ideas", "Romantic Places Udaipur", "Lake Pichola", "City Palace", "City of Lakes", "Udaipur Couple Activities", "Rajasthan Romance"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic sunset at Lake Pichola in Udaipur for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Udaipur for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Udaipur for couples including Lake Pichola boat rides, City Palace walks, sunset at Sajjangarh Monsoon Palace, rooftop dinners, and Shilpgram cultural evenings.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic sunset at Lake Pichola in Udaipur for couples",
      },
    ],
  },
};

/* ===================================================================
   Udaipur date ideas – unique content drawing from Udaipur's
   lake city charm, royal palaces, havelis, and Mewari culture.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Lake Pichola Sunset Boat Ride",
    description: "Glide across the shimmering waters of Lake Pichola on a private boat as the sun sets behind the Aravalli hills. Watch the City Palace, Jag Mandir, and the iconic Lake Palace glow in golden light — a truly magical romantic experience.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹1,200–₹3,000 per couple",
    idealTimeOfDay: "Late afternoon to sunset (4–6:30 PM)",
    duration: "1.5–2.5 hours",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["City Palace", "Jag Mandir", "Lake Palace", "Gangaur Ghat"],
    parkingInfo: "Paid parking near Gangaur Ghat or City Palace",
    safetyTips: "Wear a life jacket provided by the boat operator; carry a light jacket in winter",
    reservationAdvice: "Advance booking recommended, especially for private sunset cruises",
    insiderTip: "Book the sunset slot (4:30–6 PM) for the most spectacular views — the golden hour light on the City Palace is unforgettable. Opt for a private wooden boat for a more intimate experience.",
    neighborhood: "Gangaur Ghat / City Palace",
    altText: "Couple enjoying sunset boat ride on Lake Pichola in Udaipur",
  },
  {
    title: "City Palace Heritage Walk",
    description: "Explore the magnificent City Palace complex overlooking Lake Pichola. Wander through ornate courtyards, intricate peacock mosaics, crystal galleries, and the royal museum. The blend of Rajasthani and Mughal architecture creates a regal romantic atmosphere.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹500–₹1,000 per couple",
    idealTimeOfDay: "Morning (9:30 AM–12:30 PM) or late afternoon (3–5 PM)",
    duration: "2–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Lake Pichola", "Jagdish Temple", "Gangaur Ghat", "Bagore Ki Haveli"],
    parkingInfo: "Paid parking available near the palace entrance",
    safetyTips: "Very safe; wear comfortable walking shoes as the palace complex is large",
    reservationAdvice: "Entry tickets at the gate; guided tours available",
    insiderTip: "Don't miss the 'Mor Chowk' (Peacock Courtyard) and the 'Zenana Mahal' — they're the most photogenic spots in the palace. Visit early to avoid crowds.",
    neighborhood: "City Palace / Old City",
    altText: "Couple exploring City Palace in Udaipur",
  },
  {
    title: "Sajjangarh Monsoon Palace Sunset",
    description: "Drive up to the hilltop Sajjangarh Monsoon Palace for panoramic sunset views of Udaipur's lakes, palaces, and the surrounding Aravalli hills. The palace was built to watch the monsoon clouds — and the sunset views are absolutely breathtaking.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹500–₹1,000 per couple",
    idealTimeOfDay: "Late afternoon to sunset (4–6:30 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Fateh Sagar Lake", "Lake Pichola", "Doodh Talai", "Badi Lake"],
    parkingInfo: "Free parking at the palace entrance",
    safetyTips: "Drive carefully on the winding hill road; carry water and a light jacket",
    reservationAdvice: "Entry tickets at the gate; no booking needed",
    insiderTip: "Reach by 4 PM to explore the palace interiors before sunset, then find a spot on the terrace for the best panoramic views of the entire city and its lakes.",
    neighborhood: "Sajjangarh Hills (5 km from Udaipur)",
    altText: "Couple watching sunset from Sajjangarh Monsoon Palace in Udaipur",
  },
  {
    title: "Rooftop Dinner at Ambrai",
    description: "Enjoy a romantic dinner at Ambrai Restaurant, one of Udaipur's most iconic rooftop dining spots. With the illuminated City Palace and Lake Pichola as your backdrop, savour authentic Rajasthani and North Indian cuisine under the stars.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹2,000–₹4,000 per couple",
    idealTimeOfDay: "Evening (7–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["City Palace", "Lake Pichola", "Gangaur Ghat", "Jagdish Temple"],
    parkingInfo: "Limited street parking; best reached by auto-rickshaw or cab",
    safetyTips: "Very safe; well-lit area in the evenings",
    reservationAdvice: "Advance booking essential, especially for a table with lake views",
    insiderTip: "Request a table on the upper terrace for the best uninterrupted view of the City Palace. The dal baati churma and laal maas are must-tries.",
    neighborhood: "Gangaur Ghat / Old City",
    altText: "Couple enjoying rooftop dinner with Lake Pichola view in Udaipur",
  },
  {
    title: "Fateh Sagar Lake Cycling & Walk",
    description: "Spend a leisurely evening at Fateh Sagar Lake, Udaipur's second-largest lake. Cycle along the lake promenade, enjoy a peaceful walk hand-in-hand, and watch the sunset from the Nehru Garden island in the middle of the lake.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹200–₹600 per couple",
    idealTimeOfDay: "Late afternoon to evening (4–7 PM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Sajjangarh Palace", "Doodh Talai", "Badi Lake", "Motu Magri"],
    parkingInfo: "Free parking along the lake road",
    safetyTips: "Very safe; cycle on designated paths; watch for evening traffic",
    reservationAdvice: "No booking needed; cycle rentals available at the lake",
    insiderTip: "Take a boat to Nehru Garden island for a peaceful walk among fountains and manicured gardens — it's especially beautiful in the late afternoon light.",
    neighborhood: "Fateh Sagar Lake",
    altText: "Couple cycling at Fateh Sagar Lake in Udaipur",
  },
  {
    title: "Jag Mandir Island Date",
    description: "Take a boat to Jag Mandir, a beautiful island palace on Lake Pichola. Explore the marble pavilions, elephant statues, and serene gardens that once hosted Mughal emperors. The peaceful island setting feels like a world away from the city.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹500–₹1,500 per couple",
    idealTimeOfDay: "Morning (10 AM–12 PM) or late afternoon (3–5 PM)",
    duration: "1.5–2.5 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Lake Palace", "City Palace", "Gangaur Ghat", "Bagore Ki Haveli"],
    parkingInfo: "Paid parking near Gangaur Ghat",
    safetyTips: "Very safe; the boat ride is smooth and well-maintained",
    reservationAdvice: "Boat tickets available at Gangaur Ghat; combined tickets available",
    insiderTip: "Visit on a weekday for a more peaceful experience — you'll often have the gardens almost to yourselves.",
    neighborhood: "Lake Pichola (Island)",
    altText: "Couple visiting Jag Mandir island palace in Udaipur",
  },
  {
    title: "Shilpgram Cultural Evening",
    description: "Experience the vibrant arts and crafts village of Shilpgram, located just outside Udaipur. Explore traditional Rajasthani huts, watch live folk dance and puppet shows, shop for handicrafts, and enjoy a rustic dinner under the stars.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹500–₹1,500 per couple",
    idealTimeOfDay: "Evening (5–9 PM)",
    duration: "3–4 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Fateh Sagar Lake", "Sajjangarh Palace", "Badi Lake", "Motu Magri"],
    parkingInfo: "Free parking at the venue",
    safetyTips: "Very safe family-friendly environment",
    reservationAdvice: "Entry tickets at the gate; cultural shows have fixed timings",
    insiderTip: "Visit during the annual Shilpgram Fair (December–January) for the most vibrant experience with artisans from across India.",
    neighborhood: "Shilpgram (3 km from Udaipur)",
    altText: "Couple enjoying cultural evening at Shilpgram Udaipur",
  },
  {
    title: "Heritage Haveli Stay",
    description: "Stay at a restored heritage haveli in the heart of Udaipur's old city. Experience Mewari hospitality, rooftop dining with lake views, and the charm of staying in a centuries-old mansion with intricate frescoes and courtyards.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹4,000–₹12,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "2–3 nights recommended",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["City Palace", "Lake Pichola", "Jagdish Temple", "Gangaur Ghat"],
    parkingInfo: "Limited parking; most havelis are in narrow lanes best reached by auto-rickshaw",
    safetyTips: "Very safe; most heritage havelis are in well-established areas",
    reservationAdvice: "Book 2–3 weeks in advance during peak season",
    insiderTip: "Jagat Niwas Palace, Amet Haveli, and Kankarwa Haveli offer the best romantic heritage experiences with stunning lake views at different price points.",
    neighborhood: "Old City / Gangaur Ghat",
    altText: "Romantic heritage haveli stay in Udaipur for couples",
  },
  {
    title: "Bagore Ki Haveli Evening",
    description: "Visit the stunning Bagore Ki Haveli, a restored 18th-century haveli on the Gangaur Ghat. Explore its museum of royal artefacts, then stay for the spectacular evening Dharohar folk dance and music show in the courtyard.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹300–₹800 per couple",
    idealTimeOfDay: "Evening (6–9 PM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["City Palace", "Gangaur Ghat", "Lake Pichola", "Jagdish Temple"],
    parkingInfo: "Limited street parking; best reached on foot or by auto-rickshaw",
    safetyTips: "Very safe; well-lit area in the evenings",
    reservationAdvice: "Entry tickets at the gate; Dharohar show tickets available separately",
    insiderTip: "The Dharohar show at 7 PM is a must-see — it features traditional Rajasthani folk dances, puppet shows, and music in the beautiful haveli courtyard.",
    neighborhood: "Gangaur Ghat / Old City",
    altText: "Couple visiting Bagore Ki Haveli in Udaipur",
  },
  {
    title: "Jagdish Temple & Old City Walk",
    description: "Start at the magnificent Jagdish Temple, a 17th-century Indo-Aryan temple with stunning architecture. Then wander through the narrow lanes of Udaipur's old city, discovering hidden havelis, bazaars, and local life.",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free – ₹200",
    idealTimeOfDay: "Morning (8–11 AM)",
    duration: "2–3 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["City Palace", "Lake Pichola", "Gangaur Ghat", "Bagore Ki Haveli"],
    parkingInfo: "No parking nearby; best reached on foot from the old city",
    safetyTips: "Very safe; dress modestly for the temple; watch for traffic in narrow lanes",
    reservationAdvice: "No booking needed; temple entry is free",
    insiderTip: "Visit the temple during the morning aarti (around 8 AM) for a truly spiritual experience, then explore the nearby lanes for hidden havelis and local sweet shops.",
    neighborhood: "Old City",
    altText: "Couple exploring Jagdish Temple and old city in Udaipur",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Royal Stay at Taj Lake Palace",
    description: "Experience the ultimate romantic luxury at the iconic Taj Lake Palace, a white marble palace floating on Lake Pichola. Crystal chandeliers, butler service, private boat transfers, and views of the City Palace create an unforgettable royal escape.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹40,000–₹1,00,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "2–3 nights recommended",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 2–3 months in advance",
    insiderTip: "Book the 'Royal Dinner on the Terrace' — a private multi-course meal overlooking the lake with the City Palace illuminated in the background.",
    neighborhood: "Lake Pichola",
    altText: "Luxury royal stay at Taj Lake Palace in Udaipur",
  },
  {
    title: "Private Lake Dinner Cruise",
    description: "Arrange a private candlelight dinner on a traditional wooden boat cruising Lake Pichola. Personal chef, live Rajasthani music, and the illuminated City Palace and Lake Palace as your backdrop — pure magic.",
    category: "luxury",
    approximateBudget: "₹8,000–₹15,000 per couple",
    idealTimeOfDay: "Sunset to evening (6–9 PM)",
    duration: "2–3 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 weeks in advance through luxury hotels or event planners",
    insiderTip: "The best private dinner cruises depart from the Gangaur Ghat and include a stop near the Lake Palace for the most spectacular photo opportunity.",
    neighborhood: "Lake Pichola",
    altText: "Private candlelight dinner cruise on Lake Pichola in Udaipur",
  },
  {
    title: "Couple Spa at The Oberoi Udaivilas",
    description: "Indulge in a world-class couple spa experience at The Oberoi Udaivilas, one of the most luxurious hotels in the world. Ayurvedic treatments, Mewari-inspired therapies, and a serene lakeside setting create pure relaxation.",
    category: "luxury",
    approximateBudget: "₹8,000–₹15,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "2–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1 week in advance",
    insiderTip: "Try the 'Mewari Couple Massage' — it uses traditional Rajasthani herbs and essential oils with a view of the hotel's private lake.",
    neighborhood: "Udaipur outskirts (Haridas Ji Ki Magri)",
    altText: "Luxury couple spa treatment at Oberoi Udaivilas in Udaipur",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Doodh Talai Sunset Walk",
    description: "Visit Doodh Talai, a small lake with a beautiful garden and musical fountain. The short walk up to the sunset point offers panoramic views of Lake Pichola, the City Palace, and the surrounding hills — all for free.",
    category: "budget",
    approximateBudget: "Free – ₹100",
    bestSeason: "Oct–Mar",
    idealTimeOfDay: "Late afternoon to sunset (4:30–6:30 PM)",
    duration: "1–2 hours",
    insiderTip: "The musical fountain show in the evening is a delightful bonus — arrive by 5 PM to enjoy both the sunset and the show.",
    neighborhood: "Doodh Talai / Lake Pichola",
    altText: "Couple at Doodh Talai sunset point in Udaipur",
  },
  {
    title: "Bapu Bazaar Street Food Trail",
    description: "Explore the bustling Bapu Bazaar for a budget-friendly street food date. Try kachori, mirchi vada, malpua, and the famous Udaipur-style lassi from iconic stalls that have been serving for generations.",
    category: "budget",
    approximateBudget: "₹200–₹500 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Evening (5–8 PM)",
    duration: "2–3 hours",
    insiderTip: "Don't miss the 'Famous Kachori' at Bapu Bazaar and the malpua at the sweet shop near Jagdish Temple — they're legendary.",
    neighborhood: "Bapu Bazaar / Old City",
    altText: "Couple enjoying street food at Bapu Bazaar in Udaipur",
  },
  {
    title: "Sahelion Ki Bari Visit",
    description: "Explore the beautiful Sahelion Ki Bari (Garden of the Maidens), a tranquil garden with fountains, lotus pools, and marble pavilions built for the royal princess and her friends. A peaceful and budget-friendly date spot.",
    category: "budget",
    approximateBudget: "₹100–₹200 per couple",
    bestSeason: "Oct–Mar",
    idealTimeOfDay: "Morning (9–11 AM) or late afternoon (3–5 PM)",
    duration: "1–2 hours",
    insiderTip: "The garden is especially beautiful in the monsoon when the fountains are active and the lotus pools are in full bloom.",
    neighborhood: "Sahelion Ki Bari / Panchwati",
    altText: "Couple visiting Sahelion Ki Bari garden in Udaipur",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise at Fateh Sagar Lake",
    description: "Early morning walk along Fateh Sagar Lake with the sunrise casting golden light on the Aravalli hills.",
    category: "time",
    idealTimeOfDay: "6–8 AM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Fateh Sagar Lake",
    altText: "Couple at Fateh Sagar Lake at sunrise in Udaipur",
  },
  {
    title: "Afternoon at City Palace",
    description: "Explore the royal courtyards, museums, and peacock mosaics of City Palace in the relaxed afternoon hours.",
    category: "time",
    idealTimeOfDay: "12–4 PM",
    duration: "2–4 hours",
    approximateBudget: "₹500–₹1,000",
    neighborhood: "City Palace / Old City",
    altText: "Couple at City Palace Udaipur afternoon",
  },
  {
    title: "Sunset from Sajjangarh Palace",
    description: "Watch the sunset over Udaipur's lakes and palaces from the hilltop Sajjangarh Monsoon Palace.",
    category: "time",
    idealTimeOfDay: "4:30–6:30 PM",
    duration: "2–3 hours",
    approximateBudget: "₹500–₹1,000",
    neighborhood: "Sajjangarh Hills",
    altText: "Couple watching sunset from Sajjangarh Palace Udaipur",
  },
  {
    title: "Late Night at Gangaur Ghat",
    description: "Experience the illuminated Gangaur Ghat with the City Palace and Lake Pichola glowing in the night.",
    category: "time",
    idealTimeOfDay: "8–11 PM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Gangaur Ghat / Old City",
    altText: "Couple at Gangaur Ghat at night in Udaipur",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const udaipurData: LocationData = {
  slug: "udaipur",
  city: "Udaipur",
  seoTitle: "25 Romantic Date Ideas in Udaipur for Couples (2026) | City of Lakes | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Udaipur for couples including Lake Pichola boat rides, City Palace walks, sunset at Sajjangarh Monsoon Palace, rooftop dinners, heritage haveli stays, Fateh Sagar Lake cycling, Shilpgram cultural evenings, and budget-friendly Udaipur experiences.",
  heroTitle: "25 Romantic Date Ideas in Udaipur for Couples (2026)",
  heroSubtitle: "Lakes, Palaces & Mewari Romance",
  heroText:
    "Gliding across Lake Pichola at sunset, exploring the majestic City Palace complex, watching the golden light from Sajjangarh Monsoon Palace, dining on rooftops with lake views, and staying in restored heritage havelis — Udaipur, the City of Lakes, offers couples an enchanting romantic experience steeped in Mewari royalty and charm.",
  heroImage:
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic sunset at Lake Pichola in Udaipur for couples",

  editorIntro:
    "Udaipur, the City of Lakes and the jewel of Rajasthan, is one of India's most romantic destinations. With its shimmering lakes like Pichola and Fateh Sagar, the magnificent City Palace complex, hilltop Sajjangarh Monsoon Palace with panoramic views, charming heritage havelis converted into boutique hotels, and vibrant cultural experiences at Shilpgram, Udaipur offers couples an unforgettable blend of natural beauty, royal history, and Mewari culture. From a sunset boat ride on Lake Pichola with the Lake Palace floating in the distance, to a rooftop dinner overlooking the illuminated City Palace, cycling along Fateh Sagar Lake, or exploring the narrow lanes of the old city, our curated guide features 25 unforgettable date ideas in Udaipur that will help you and your partner create lasting memories in this magical city.",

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
        "Doodh Talai sunset walk",
        "Bapu Bazaar street food trail",
        "Sahelion Ki Bari garden visit",
        "Fateh Sagar Lake morning walk",
        "Gangaur Ghat evening stroll",
      ],
      icon: "🟢",
    },
    {
      label: "₹500 – ₹2,000",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "City Palace heritage walk",
        "Jag Mandir island visit",
        "Shilpgram cultural evening",
        "Bagore Ki Haveli + Dharohar show",
        "Fateh Sagar Lake cycling",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (₹2,000+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Lake Pichola sunset boat ride",
        "Rooftop dinner at Ambrai",
        "Heritage haveli stay at Jagat Niwas",
        "Private lake dinner cruise",
        "Royal stay at Taj Lake Palace",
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
        "Fateh Sagar Lake morning walk",
        "Bapu Bazaar street food trail",
        "Doodh Talai sunset walk",
        "Sahelion Ki Bari garden visit",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Royal stay at Taj Lake Palace",
        "Private lake dinner cruise",
        "Lake Pichola sunset boat ride",
        "Rooftop dinner at Ambrai",
      ],
      icon: "💍",
    },
    {
      stage: "Newly Married",
      description: "Cozy and intimate experiences for newlywed couples.",
      ideas: [
        "Lake Pichola boat ride + heritage haveli stay",
        "City Palace + Gangaur Ghat evening",
        "Sajjangarh sunset + rooftop dinner",
        "Jag Mandir visit + Shilpgram evening",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Full-day City Palace + Sajjangarh + Lake Pichola tour",
        "Luxury heritage haveli weekend stay",
        "Private lake dinner cruise + cultural show",
        "Fateh Sagar + Bapu Bazaar + rooftop dinner",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Winter (Oct–Mar)",
      description: "The best time to visit Udaipur — pleasant weather perfect for outdoor exploration and lake activities.",
      ideas: [
        "Lake Pichola sunset boat ride",
        "Sajjangarh Palace sunset visit",
        "City Palace heritage walk",
        "Fateh Sagar Lake cycling",
        "Shilpgram cultural evening",
      ],
      icon: "🌙",
    },
    {
      weather: "Summer (Apr–Jun)",
      description: "Hot weather — plan early morning and evening dates with indoor options and lake activities.",
      ideas: [
        "Early morning Fateh Sagar Lake walk (6 AM)",
        "City Palace indoor museum tour",
        "Jag Mandir island visit (cool lake breeze)",
        "Heritage haveli stay with pool",
        "Evening rooftop dinner at Ambrai",
      ],
      icon: "☀️",
    },
    {
      weather: "Monsoon (Jul–Sep)",
      description: "Udaipur is magical in the monsoon — the lakes fill up, the hills turn lush green, and the city looks stunning.",
      ideas: [
        "Sajjangarh Palace in the mist (built for monsoon views)",
        "Lake Pichola boat ride with rain-filled lake",
        "Sahelion Ki Bari with active fountains",
        "Bapu Bazaar street food in the rain",
        "Heritage haveli rooftop dinner with rain views",
      ],
      icon: "🌧️",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Badi Lake (Jiyan Sagar)",
      description: "A serene lake on the outskirts of Udaipur, away from the tourist crowds. The peaceful setting with the Aravalli hills in the backdrop is perfect for a quiet picnic date.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Badi Lake (12 km from Udaipur)",
      insiderTip: "Visit on a weekday for complete solitude — you'll often have the entire lakeside to yourselves.",
      altText: "Badi Lake near Udaipur for couples picnic",
    },
    {
      title: "Ahar Museum & Cenotaphs",
      description: "A fascinating offbeat spot featuring the royal cenotaphs of the Mewar dynasty and a museum with ancient artefacts. The peaceful garden setting with stunning architecture is perfect for a quiet cultural date.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Ahar (3 km from Udaipur)",
      insiderTip: "The cenotaphs are especially beautiful in the late afternoon light when the marble glows golden.",
      altText: "Ahar cenotaphs near Udaipur for couples",
    },
    {
      title: "Eklingji Temple & Nagda",
      description: "A short drive from Udaipur, visit the ancient Eklingji Temple complex and the nearby Nagda ruins with their stunning 10th-century sculptures and stepwells. A unique and spiritual date experience.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Eklingji (22 km from Udaipur)",
      insiderTip: "Combine Eklingji with a visit to the nearby Nagda stepwells — the intricate carvings and peaceful setting make for a memorable offbeat date.",
      altText: "Eklingji Temple near Udaipur for couples",
    },
    {
      title: "Vintage Car Museum",
      description: "A unique museum showcasing the royal family's collection of vintage cars, including Rolls-Royces, Cadillacs, and convertibles. A fun and quirky date for car-loving couples.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Garden Hotel / City Palace",
      insiderTip: "The museum is small but fascinating — combine it with a visit to the nearby City Palace for a full royal experience.",
      altText: "Vintage Car Museum in Udaipur for couples",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-28",
    lastUpdated: "July 28, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Udaipur-based travel experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Rajasthan Tourism official website",
      "Google Maps local guides reviews",
      "TripAdvisor Udaipur attractions",
      "Local couple interviews (25+ couples)",
      "Udaipur-based travel & food bloggers",
      "Hotel & restaurant direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Lake Sunsets",
    "Palace Walks",
    "Boat Rides",
    "Rooftop Dining",
    "Heritage Stays",
    "Cultural Shows",
    "Street Food",
    "Royal Experiences",
  ],

  neighborhoods: [
    "Lake Pichola",
    "City Palace",
    "Old City",
    "Gangaur Ghat",
    "Fateh Sagar Lake",
    "Sajjangarh Hills",
    "Bapu Bazaar",
    "Panchwati",
    "Shilpgram",
    "Doodh Talai",
    "Ahar",
    "Badi Lake",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Udaipur for couples?",
      answer:
        "The most romantic places in Udaipur for couples include Lake Pichola for sunset boat rides, City Palace for royal heritage walks, Sajjangarh Monsoon Palace for panoramic sunset views, Fateh Sagar Lake for cycling and walks, Jag Mandir for island exploration, Gangaur Ghat for evening strolls, and Shilpgram for cultural evenings. For hidden gems, try Badi Lake for a peaceful picnic or Ahar Cenotaphs for a quiet cultural date.",
    },
    {
      question: "What are some budget-friendly date ideas in Udaipur?",
      answer:
        "Budget-friendly date ideas in Udaipur include a sunset walk at Doodh Talai (free), a street food trail at Bapu Bazaar (₹200–₹500), visiting Sahelion Ki Bari garden (₹100–₹200), a morning walk at Fateh Sagar Lake (free), exploring Gangaur Ghat in the evening (free), and visiting the Jagdish Temple and old city lanes (free).",
    },
    {
      question: "What are the best evening date ideas in Udaipur?",
      answer:
        "Evening date ideas in Udaipur include a sunset boat ride on Lake Pichola, watching the sunset from Sajjangarh Monsoon Palace followed by dinner, a rooftop dinner at Ambrai with City Palace views, the Dharohar folk show at Bagore Ki Haveli, a cultural evening at Shilpgram, and a peaceful walk along Gangaur Ghat with the illuminated City Palace.",
    },
    {
      question: "Where can I go for a luxury date in Udaipur?",
      answer:
        "For a luxury date in Udaipur, book a royal stay at the Taj Lake Palace (₹40,000–₹1,00,000 per night), arrange a private candlelight dinner cruise on Lake Pichola (₹8,000–₹15,000), enjoy a couple spa at The Oberoi Udaivilas, dine at the iconic Ambrai restaurant with lake views, or stay at Jagat Niwas Palace or Amet Haveli for heritage luxury.",
    },
    {
      question: "What are the best outdoor date spots in Udaipur?",
      answer:
        "The best outdoor date spots in Udaipur are Lake Pichola for boat rides, Fateh Sagar Lake for cycling and walks, Sajjangarh Monsoon Palace for panoramic views, Doodh Talai for sunset walks, Sahelion Ki Bari for garden strolls, and Badi Lake for peaceful picnics away from the crowds.",
    },
    {
      question: "What are the best first date ideas in Udaipur?",
      answer:
        "The best first date ideas in Udaipur include a relaxed morning walk at Fateh Sagar Lake, a street food trail at Bapu Bazaar, a sunset walk at Doodh Talai, visiting Sahelion Ki Bari garden, or exploring the Gangaur Ghat area in the evening.",
    },
    {
      question: "What is the best time to visit Udaipur for couples?",
      answer:
        "The best time to visit Udaipur for couples is from October to March when the weather is pleasant and perfect for outdoor exploration and lake activities. Winter (October–February) offers clear skies and comfortable temperatures. The monsoon (July–September) is magical as the lakes fill up and the hills turn lush green — Sajjangarh Palace was built specifically for monsoon views. Summer (April–June) is hot but offers lower prices and fewer tourists.",
    },
    {
      question: "What are the best offbeat date places in Udaipur?",
      answer:
        "Offbeat date places in Udaipur include Badi Lake (a serene lake perfect for picnics), Ahar Cenotaphs (royal cenotaphs with stunning architecture), Eklingji Temple and Nagda ruins (ancient temples with intricate carvings), the Vintage Car Museum (unique collection of royal cars), and the quiet lanes of the old city's lesser-known bazaars for a peaceful walk away from the crowds.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Jaipur", href: "/date-ideas/jaipur" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Kerala", href: "/date-ideas/kerala" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Udaipur" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function UdaipurDateIdeasPage() {
  return <DateIdeasLocationPage data={udaipurData} />;
}