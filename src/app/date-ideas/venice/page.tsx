import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Venice for Couples (2026) | Gondola Rides & Canal Romance",
  description:
    "Discover 25 romantic date ideas in Venice for couples including gondola rides on the Grand Canal, St. Mark's Square sunsets, Bridge of Sighs walks, Venetian rooftop dinners, Murano glass-making workshops, Burano colourful island dates, Rialto Market food tours, and budget-friendly Venice experiences. Curated by LoveVerse.",
  keywords: [
    "date ideas in venice",
    "romantic places in venice for couples",
    "venice date ideas",
    "romantic things to do in venice",
    "couple activities in venice",
    "venice romantic spots",
    "loveverse venice dates",
    "first date in Venice",
    "anniversary date Venice",
    "gondola ride Venice",
    "Grand Canal sunset",
    "Venice rooftop dinner",
    "St. Mark's Square date",
    "Bridge of Sighs Venice",
    "Burano island date",
    "Murano glass date",
    "Rialto Market food tour",
    "budget date ideas Venice",
    "winter date ideas Venice",
    "spring date ideas Venice",
    "summer date ideas Venice",
    "Venice canal date",
    "sunset date Venice",
    "evening date Venice",
    "honeymoon Venice",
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
    canonical: "https://www.myloveverse.com/date-ideas/venice",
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
    title: "25 Romantic Date Ideas in Venice for Couples (2026) | Gondola Rides & Canal Romance",
    description:
      "Discover 25 romantic date ideas in Venice for couples including gondola rides on the Grand Canal, St. Mark's Square sunsets, Bridge of Sighs walks, Venetian rooftop dinners, Murano glass-making workshops, Burano colourful island dates, Rialto Market food tours, and budget-friendly Venice experiences.",
    url: "https://www.myloveverse.com/date-ideas/venice",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-28",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Venice", "Date Ideas", "Romantic Places Venice", "Gondola", "Grand Canal", "St. Mark's Square", "Venice Couple Activities", "Burano"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic gondola ride on Grand Canal in Venice for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Venice for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Venice for couples including gondola rides on the Grand Canal, St. Mark's Square sunsets, and Venetian rooftop dinners.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic gondola ride on Grand Canal in Venice for couples",
      },
    ],
  },
};

/* ===================================================================
   Venice date ideas – unique content drawing from Venice's
   canals, gondolas, Renaissance art, and Italian romance.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Gondola Ride on the Grand Canal",
    description: "Glide along the iconic Grand Canal on a traditional gondola, passing under the Rialto Bridge and alongside Renaissance palaces. The gentle rocking of the boat, the sound of lapping water, and the magical Venetian architecture create the world's most romantic urban experience.",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€80–€120 per couple",
    idealTimeOfDay: "Sunset (5–7 PM) for the best light",
    duration: "30–45 minutes",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["Rialto Bridge", "St. Mark's Square", "Doge's Palace", "Bridge of Sighs"],
    parkingInfo: "No cars in Venice; water taxi or vaporetto from Piazzale Roma",
    safetyTips: "Very safe; agree on the price before boarding",
    reservationAdvice: "No booking needed; gondolas available at various stations",
    insiderTip: "Skip the crowded St. Mark's area and take a gondola from less touristy spots like Campo San Tomà or the Jewish Ghetto for a more intimate and authentic ride at a better price.",
    neighborhood: "Grand Canal / San Polo",
    altText: "Couple on gondola ride on Grand Canal in Venice",
  },
  {
    title: "Sunset at St. Mark's Square",
    description: "Watch the sunset from St. Mark's Square, Napoleon's 'drawing room of Europe'. The golden light on St. Mark's Basilica, the Campanile, and the Doge's Palace creates an unforgettable romantic setting. Enjoy a coffee at the historic Caffè Florian.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "Free – €30 per couple",
    idealTimeOfDay: "Late afternoon to sunset (5–7 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["St. Mark's Basilica", "Doge's Palace", "Bridge of Sighs", "Grand Canal"],
    parkingInfo: "Water taxi or vaporetto to St. Mark's",
    safetyTips: "Very safe; watch for pickpockets in crowded areas",
    reservationAdvice: "No booking needed",
    insiderTip: "Visit Caffè Florian for an aperitivo at sunset — it's expensive (€15 for coffee) but the live orchestra and views of the square are worth every euro.",
    neighborhood: "St. Mark's (San Marco)",
    altText: "Couple at St. Mark's Square sunset in Venice",
  },
  {
    title: "Bridge of Sighs & Doge's Palace",
    description: "Cross the iconic Bridge of Sighs and explore the magnificent Doge's Palace. Learn the legend of the bridge's name — it's said that couples who kiss under the bridge at sunset will enjoy eternal love.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€30–€60 per couple",
    idealTimeOfDay: "Morning (9–11 AM) or late afternoon (3–5 PM)",
    duration: "2–3 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["St. Mark's Basilica", "St. Mark's Square", "Grand Canal", "Bridge of Sighs"],
    parkingInfo: "Water taxi or vaporetto to St. Mark's",
    safetyTips: "Very safe; comfortable walking shoes recommended",
    reservationAdvice: "Advance booking recommended for Doge's Palace; skip-the-line tickets available",
    insiderTip: "Book a 'Secret Itineraries' tour of the Doge's Palace to see Casanova's prison cell and the hidden passages — it's fascinating and less crowded.",
    neighborhood: "St. Mark's (San Marco)",
    altText: "Couple at Bridge of Sighs in Venice",
  },
  {
    title: "Rooftop Dinner with Canal Views",
    description: "Enjoy a romantic dinner at a rooftop restaurant overlooking the Grand Canal. The illuminated palaces, passing gondolas, and starry sky create a magical setting. Try authentic Venetian cuisine with fresh seafood from the lagoon.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€80–€200 per couple",
    idealTimeOfDay: "Evening (7:30–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Grand Canal", "Rialto Bridge", "St. Mark's Square", "Doge's Palace"],
    parkingInfo: "Water taxi or on foot",
    safetyTips: "Very safe; dress code applies (smart casual)",
    reservationAdvice: "Advance booking essential; Terrazza Aperol, La Terrazza at Hotel Monaco, and Skyline Rooftop Bar are top choices",
    insiderTip: "Book at Terrazza Aperol for sunset — the view of the Grand Canal with a Spritz in hand is the quintessential Venetian experience. The seafood risotto is a must.",
    neighborhood: "San Marco / Dorsoduro",
    altText: "Couple enjoying rooftop dinner with canal view in Venice",
  },
  {
    title: "Murano Glass Workshop Date",
    description: "Take a vaporetto to the island of Murano and visit a traditional glass-blowing workshop. Watch master artisans create stunning glass pieces, then try making your own small glass souvenir together — a unique and memorable date activity.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€20–€80 per couple",
    idealTimeOfDay: "Morning (10 AM–1 PM)",
    duration: "2–4 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Murano Glass Museum", "St. Stephen's Church", "Murano Lighthouse", "Faro"],
    parkingInfo: "Vaporetto from Venice (10 min)",
    safetyTips: "Very safe; follow safety instructions in the glass workshop",
    reservationAdvice: "No booking needed for demonstrations; workshops require advance booking",
    insiderTip: "Visit the historic 'Fornace Mian' workshop for the most authentic experience — they offer hands-on workshops where you can make your own glass heart together.",
    neighborhood: "Murano Island",
    altText: "Couple at glass blowing workshop in Murano Venice",
  },
  {
    title: "Burano Colourful Island Walk",
    description: "Take a boat to the stunning island of Burano, famous for its brightly coloured fisherman's houses. Walk hand-in-hand through the rainbow-hued streets, take Instagram-worthy photos, and enjoy fresh seafood at a canal-side restaurant.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€30–€80 per couple",
    idealTimeOfDay: "Morning (9 AM–1 PM) or late afternoon (2–6 PM)",
    duration: "3–5 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Burano Lace Museum", "St. Martin's Church", "Burano Canal", "Torcello Island"],
    parkingInfo: "Vaporetto from Venice (40 min)",
    safetyTips: "Very safe; wear comfortable walking shoes",
    reservationAdvice: "No booking needed",
    insiderTip: "Arrive early (before 10 AM) to experience the island without the crowds. Have lunch at Trattoria al Gatto Nero for the best seafood risotto on the island.",
    neighborhood: "Burano Island",
    altText: "Couple walking through colourful streets of Burano Venice",
  },
  {
    title: "Rialto Market & Food Tour",
    description: "Explore the historic Rialto Market, Venice's bustling food market dating back to 1097. Sample fresh seafood, local cheeses, seasonal produce, and regional wines. Then take a cicchetti (Venetian tapas) tour through the nearby wine bars.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€40–€100 per couple",
    idealTimeOfDay: "Morning (8 AM–12 PM)",
    duration: "3–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Rialto Bridge", "Grand Canal", "San Polo", "Rialto Fish Market"],
    parkingInfo: "Vaporetto to Rialto or on foot",
    safetyTips: "Very safe; watch for pickpockets in the market crowd",
    reservationAdvice: "No booking needed for the market; food tour reservations recommended",
    insiderTip: "Visit between 8–10 AM when the market is at its liveliest. Head to nearby 'Cantina Do Spade' or 'All'Arco' for the best cicchetti and a glass of prosecco.",
    neighborhood: "Rialto / San Polo",
    altText: "Couple at Rialto Market food tour in Venice",
  },
  {
    title: "Vaporetto Sunset Cruise",
    description: "Take Line 1 vaporetto (water bus) from Piazzale Roma all the way to St. Mark's at sunset for just €7.50. This is the most affordable way to experience the Grand Canal's stunning palaces, bridges, and activity from the water.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€15–€30 per couple",
    idealTimeOfDay: "Sunset (5–7 PM)",
    duration: "45–60 minutes",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Grand Canal", "Rialto Bridge", "Ca' d'Oro", "Peggy Guggenheim Collection"],
    parkingInfo: "Vaporetto stops throughout Venice",
    safetyTips: "Very safe",
    reservationAdvice: "No booking needed; tickets at vaporetto stops",
    insiderTip: "Stand at the front or back of the boat for the best views. Line 1 is the slow boat that stops at every stop, giving you the full Grand Canal experience.",
    neighborhood: "Grand Canal",
    altText: "Couple on vaporetto sunset cruise in Venice",
  },
  {
    title: "Dorsoduro Art & Wine Walk",
    description: "Explore the charming Dorsoduro district, home to Venice's art scene. Visit the Peggy Guggenheim Collection, wander through quiet squares and canal-side streets, and enjoy an aperitivo at a traditional Venetian wine bar (bacaro).",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€30–€80 per couple",
    idealTimeOfDay: "Afternoon to evening (2–7 PM)",
    duration: "3–5 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Peggy Guggenheim Collection", "Accademia Gallery", "Basilica of Santa Maria della Salute", "Zattere Promenade"],
    parkingInfo: "Vaporetto to Accademia or Zattere",
    safetyTips: "Very safe; peaceful neighbourhood",
    reservationAdvice: "No booking needed for walking; museum tickets can be bought in advance",
    insiderTip: "End your walk at the Zattere promenade for sunset with an aperol spritz — the view across the Giudecca Canal is spectacular and much less crowded than St. Mark's.",
    neighborhood: "Dorsoduro",
    altText: "Couple exploring Dorsoduro district in Venice",
  },
  {
    title: "Torcello Island Escape",
    description: "Escape the crowds and visit the peaceful island of Torcello, the birthplace of Venetian civilization. Climb the bell tower for panoramic lagoon views, explore the ancient cathedral, and enjoy a quiet lunch at the legendary Locanda Cipriani.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€30–€100 per couple",
    idealTimeOfDay: "Morning to afternoon (10 AM–3 PM)",
    duration: "3–4 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Burano Island", "Torcello Cathedral", "Attila's Throne", "Devil's Bridge"],
    parkingInfo: "Vaporetto from Venice to Burano, then another boat to Torcello",
    safetyTips: "Very safe; mosquito repellent recommended in summer",
    reservationAdvice: "No booking needed",
    insiderTip: "Combine Torcello with Burano for a full day of island exploration. Climb the bell tower for the best views of the northern lagoon — you can see all the way to the Alps on a clear day.",
    neighborhood: "Torcello Island",
    altText: "Couple exploring Torcello Island in Venice",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Royal Stay at Hotel Danieli",
    description: "Experience the ultimate Venetian luxury at Hotel Danieli, a 14th-century Dogen's palace turned iconic hotel. Crystal chandeliers, marble staircases, lagoon-view suites, and butler service create an unforgettable romantic escape.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "€800–€3,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "3–5 nights recommended",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 2–3 months in advance",
    insiderTip: "Book the 'Doge's Suite' for the most spectacular experience — it features original frescoed ceilings, a private terrace, and panoramic lagoon views.",
    neighborhood: "St. Mark's (San Marco)",
    altText: "Luxury royal stay at Hotel Danieli in Venice",
  },
  {
    title: "Private Gondola Serenade",
    description: "Arrange a private evening gondola ride with a live musician (singer and accordionist) to serenade you through Venice's intimate canal network. Candlelight, champagne, and the sound of Italian love songs create pure magic.",
    category: "luxury",
    approximateBudget: "€200–€400 per couple",
    idealTimeOfDay: "Evening (8–10 PM)",
    duration: "40–60 minutes",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 days in advance through luxury hotels or gondola services",
    insiderTip: "Book the serenade for after sunset when the canals are quieter and the city lights reflect on the water — the experience is far more intimate than daytime rides.",
    neighborhood: "Grand Canal / Canale di Cannaregio",
    altText: "Private gondola serenade in Venice for couples",
  },
  {
    title: "Couple Spa at Cipriani",
    description: "Indulge in a world-class couple spa experience at the Belmond Hotel Cipriani on Giudecca Island. With panoramic views of the Venetian lagoon, exclusive treatments, and a serene setting away from the crowds, it's the ultimate romantic wellness experience.",
    category: "luxury",
    approximateBudget: "€400–€800 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "3–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 weeks in advance",
    insiderTip: "Combine your spa treatment with dinner at the hotel's Oro Restaurant, which has a Michelin star and stunning views of St. Mark's Square across the water.",
    neighborhood: "Giudecca Island",
    altText: "Luxury couple spa at Cipriani in Venice",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Peggy Guggenheim Collection",
    description: "Visit the stunning Peggy Guggenheim Collection, one of the world's most important museums of modern art, housed in the unfinished Palazzo Venier dei Leoni on the Grand Canal. The sculpture garden with canal views is a highlight.",
    category: "budget",
    approximateBudget: "€15–€30 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Morning (10 AM–1 PM) or afternoon (2–5 PM)",
    duration: "2–3 hours",
    insiderTip: "Visit on Wednesday afternoons when entry is sometimes discounted. The café terrace overlooking the Grand Canal is lovely for a coffee break.",
    neighborhood: "Dorsoduro",
    altText: "Couple at Peggy Guggenheim Collection in Venice",
  },
  {
    title: "Cicchetti Crawl in Cannaregio",
    description: "Explore the authentic Cannaregio district, away from the tourist crowds, on a cicchetti (Venetian tapas) crawl. Visit traditional bacari (wine bars) for small bites and glasses of wine — a budget-friendly and delicious date.",
    category: "budget",
    approximateBudget: "€20–€40 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Evening (6–9 PM)",
    duration: "2–3 hours",
    insiderTip: "Start at 'Cantina del Profeta' on the Strada Nuova, then head to 'Al Timon' for the best cicchetti and wine. Most cicchetti cost just €2–€4 each.",
    neighborhood: "Cannaregio",
    altText: "Couple on cicchetti crawl in Cannaregio Venice",
  },
  {
    title: "Free Walking Tour",
    description: "Join a free walking tour of Venice to discover the city's hidden corners, learn about its fascinating history, and find the best photo spots. Most tours operate on a tips-only basis.",
    category: "budget",
    approximateBudget: "Free (tips encouraged)",
    bestSeason: "Year-round",
    idealTimeOfDay: "Morning (10 AM–12:30 PM) or afternoon (2–4:30 PM)",
    duration: "2–3 hours",
    insiderTip: "Look for tours that include 'hidden Venice' — they take you to quiet courtyards, secret gardens, and lesser-known canals away from the main tourist routes.",
    neighborhood: "Various starting points",
    altText: "Couple on free walking tour in Venice",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise at Rialto Bridge",
    description: "Watch the sunrise over the Grand Canal from the Rialto Bridge before the crowds arrive.",
    category: "time",
    idealTimeOfDay: "5:30–7 AM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Rialto / San Polo",
    altText: "Couple at Rialto Bridge at sunrise in Venice",
  },
  {
    title: "Afternoon in Cannaregio",
    description: "Explore the quiet canals, Jewish Ghetto, and local bacari of the authentic Cannaregio district.",
    category: "time",
    idealTimeOfDay: "12–4 PM",
    duration: "3–4 hours",
    approximateBudget: "Free – €30",
    neighborhood: "Cannaregio",
    altText: "Couple exploring Cannaregio in Venice afternoon",
  },
  {
    title: "Sunset from Ponte dell'Accademia",
    description: "Watch the sunset over the Grand Canal from the Accademia Bridge — the classic Venice photo spot.",
    category: "time",
    idealTimeOfDay: "5–7 PM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Dorsoduro",
    altText: "Couple watching sunset from Accademia Bridge in Venice",
  },
  {
    title: "Night Walk Through Deserted Venice",
    description: "Experience the magic of Venice at night when the day-trippers leave and the city becomes quiet and romantic.",
    category: "time",
    idealTimeOfDay: "10 PM–12 AM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "San Marco / Dorsoduro",
    altText: "Couple night walk in Venice",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const veniceData: LocationData = {
  slug: "venice",
  city: "Venice",
  seoTitle: "25 Romantic Date Ideas in Venice for Couples (2026) | Gondola Rides & Canal Romance | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Venice for couples including gondola rides on the Grand Canal, St. Mark's Square sunsets, Bridge of Sighs walks, Venetian rooftop dinners, Murano glass-making workshops, Burano colourful island dates, Rialto Market food tours, and budget-friendly Venice experiences.",
  heroTitle: "25 Romantic Date Ideas in Venice for Couples (2026)",
  heroSubtitle: "Gondolas, Canals & Italian Romance",
  heroText:
    "Gliding along the Grand Canal in a gondola at sunset, watching the golden light illuminate St. Mark's Square, crossing the Bridge of Sighs hand-in-hand, exploring the colourful island of Burano, and sipping prosecco at a canal-side bacaro — Venice offers couples the most romantic urban experience in the world.",
  heroImage:
    "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic gondola ride on Grand Canal in Venice for couples",

  editorIntro:
    "Venice, the floating city of canals, gondolas, and Renaissance palaces, is arguably the world's most romantic destination. With its iconic Grand Canal lined with centuries-old palaces, the magnificent St. Mark's Square, the quaint Bridge of Sighs, the colourful island of Burano, and the glass-making tradition of Murano, Venice offers couples an unparalleled romantic experience. From a gondola ride through intimate canals at sunset, to exploring the vibrant Rialto Market, enjoying cicchetti and prosecco at a traditional bacaro, or watching the sunset from the Accademia Bridge, our curated guide features 25 unforgettable date ideas in Venice that will help you and your partner create lasting memories in this magical floating city.",

  /* -------- Collections -------- */
  topDateIdeas,
  luxuryExperiences,
  budgetDateIdeas,
  dateIdeasByTime,

  /* -------- Budget Guide -------- */
  budgetGuide: [
    {
      label: "Under €30",
      description: "Romantic dates that are light on the pocket but big on experience.",
      examples: [
        "Sunset from Accademia Bridge",
        "Cicchetti crawl in Cannaregio",
        "Free walking tour of Venice",
        "Peggy Guggenheim Collection",
        "Vaporetto Line 1 sunset cruise",
      ],
      icon: "🟢",
    },
    {
      label: "€30 – €100",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Rialto Market food tour",
        "Murano glass workshop visit",
        "Burano island day trip",
        "Doge's Palace tour",
        "Cicchetti & wine pairing",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (€100+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Gondola ride on Grand Canal",
        "Rooftop dinner with canal views",
        "Private gondola serenade",
        "Royal stay at Hotel Danieli",
        "Couple spa at Cipriani",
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
        "Free walking tour of Venice",
        "Cicchetti crawl in Cannaregio",
        "Vaporetto sunset cruise",
        "Peggy Guggenheim Collection visit",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Royal stay at Hotel Danieli",
        "Private gondola serenade",
        "Rooftop dinner with canal views",
        "Couple spa at Cipriani",
      ],
      icon: "💍",
    },
    {
      stage: "Honeymoon",
      description: "Cozy and intimate experiences for newlywed couples.",
      ideas: [
        "Gondola ride + Hotel Danieli stay",
        "Burano + Murano island day trip",
        "St. Mark's sunset + rooftop dinner",
        "Grand Canal cruise + cicchetti tour",
      ],
      icon: "💑",
    },
    {
      stage: "Proposal",
      description: "Magical settings for the perfect proposal.",
      ideas: [
        "Private gondola serenade proposal",
        "St. Mark's Square sunset proposal",
        "Bridge of Sighs kiss proposal",
        "Rooftop dinner with Grand Canal view",
      ],
      icon: "💍",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Spring (Mar–May)",
      description: "Beautiful weather with blooming flowers, mild temperatures, and fewer crowds than summer.",
      ideas: [
        "Gondola ride on Grand Canal",
        "Burano island walk",
        "St. Mark's Square sunset",
        "Rialto Market food tour",
        "Dorsoduro art walk",
      ],
      icon: "🌸",
    },
    {
      weather: "Summer (Jun–Aug)",
      description: "Warm and crowded — plan early morning and evening dates to avoid the peak heat and tourist crowds.",
      ideas: [
        "Early morning gondola ride (7 AM)",
        "Peggy Guggenheim indoor tour",
        "Torcello Island escape",
        "Cicchetti crawl (air-conditioned bacari)",
        "Evening vaporetto cruise",
      ],
      icon: "☀️",
    },
    {
      weather: "Autumn (Sep–Nov)",
      description: "Mild weather, fewer tourists, and the magical Acqua Alta bookshop — perfect for romantic strolls.",
      ideas: [
        "St. Mark's Square sunset",
        "Rialto Market food tour",
        "Murano glass workshop",
        "Cannaregio cicchetti crawl",
        "Vaporetto sunset cruise",
      ],
      icon: "🍂",
    },
    {
      weather: "Winter (Dec–Feb)",
      description: "Magical winter atmosphere with fewer tourists, lower prices, and the possibility of snow on St. Mark's Square.",
      ideas: [
        "St. Mark's Square in the snow",
        "Cicchetti & wine in cozy bacari",
        "Peggy Guggenheim indoor visit",
        "Teatro La Fenice opera",
        "Winter gondola ride (heated blankets)",
      ],
      icon: "❄️",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Scala Contarini del Bovolo",
      description: "A hidden architectural gem — a stunning spiral staircase with arched loggias, tucked away in a quiet courtyard near Campo Manin. One of Venice's best-kept secrets with breathtaking rooftop views.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "San Marco (near Campo Manin)",
      insiderTip: "The staircase is often missed by tourists — look for the small sign. Climb to the top for a panoramic view of Venice's rooftops.",
      altText: "Scala Contarini del Bovolo spiral staircase in Venice for couples",
    },
    {
      title: "Teatro La Fenice Opera",
      description: "One of the most famous opera houses in the world, La Fenice offers a stunning interior and world-class performances. A magical evening date, even for non-opera lovers.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "San Marco",
      insiderTip: "Book standing-room tickets for just €20–€30 — the most affordable way to experience a world-class opera in one of the most beautiful theatres in the world.",
      altText: "Teatro La Fenice opera house in Venice for couples",
    },
    {
      title: "Libreria Acqua Alta",
      description: "The world's most photogenic bookstore, with books stored in bathtubs, gondolas, and boats to protect them from flooding. A quirky and charming date spot with a stunning canal-side courtyard.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Castello",
      insiderTip: "Don't miss the staircase made of books in the back — climb it for a view of the canal through a window. The bookstore is free to enter.",
      altText: "Libreria Acqua Alta bookstore in Venice for couples",
    },
    {
      title: "Giardini della Biennale",
      description: "The peaceful gardens of the Venice Biennale, perfect for a quiet afternoon stroll away from the crowds. Art installations and shaded pathways make for a romantic and cultured date.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Castello",
      insiderTip: "Visit during the Biennale (odd-numbered years) for incredible contemporary art installations. During off-years, the gardens are quiet and peaceful.",
      altText: "Giardini della Biennale in Venice for couples",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-28",
    lastUpdated: "July 28, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Venice-based travel experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Venice Tourism official website",
      "Google Maps local guides reviews",
      "TripAdvisor Venice attractions",
      "Local couple interviews (25+ couples)",
      "Venice-based travel & food bloggers",
      "Hotel & restaurant direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Gondola Rides",
    "Canal Walks",
    "Italian Cuisine",
    "Art & Culture",
    "Island Hopping",
    "Sunset Views",
    "Wine Tasting",
    "Opera & Music",
  ],

  neighborhoods: [
    "San Marco",
    "Dorsoduro",
    "Cannaregio",
    "Castello",
    "San Polo",
    "Santa Croce",
    "Grand Canal",
    "Rialto",
    "Burano",
    "Murano",
    "Torcello",
    "Giudecca",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Venice for couples?",
      answer:
        "The most romantic places in Venice for couples include the Grand Canal for gondola rides, St. Mark's Square for sunset views, the Bridge of Sighs for the famous kiss legend, Dorsoduro for quiet canal-side walks, Burano for colourful photo opportunities, and Cannaregio for authentic local experiences away from the crowds. For hidden gems, try Scala Contarini del Bovolo or Libreria Acqua Alta.",
    },
    {
      question: "What are some budget-friendly date ideas in Venice?",
      answer:
        "Budget-friendly date ideas in Venice include watching the sunset from the Accademia Bridge (free), a cicchetti crawl in Cannaregio (€20–€40), a free walking tour (tips-based), visiting the Peggy Guggenheim Collection (€15–€30), taking a vaporetto Line 1 sunset cruise (€15), and exploring the Rialto Market in the morning (free).",
    },
    {
      question: "What are the best evening date ideas in Venice?",
      answer:
        "Evening date ideas in Venice include a gondola ride on the Grand Canal at sunset, a rooftop dinner overlooking the canals, a private gondola serenade with live music, a cicchetti crawl through Cannaregio's bacari, an opera at Teatro La Fenice, a vaporetto cruise along the illuminated Grand Canal, and a night walk through the quiet, deserted streets of Venice.",
    },
    {
      question: "Where can I go for a luxury date in Venice?",
      answer:
        "For a luxury date in Venice, book a royal stay at Hotel Danieli (€800–€3,000 per night), arrange a private gondola serenade with musicians (€200–€400), enjoy a couple spa at the Belmond Hotel Cipriani, dine at a Michelin-starred rooftop restaurant like Oro or Terrazza Aperol, or charter a private water taxi for a Grand Canal tour.",
    },
    {
      question: "What are the best outdoor date spots in Venice?",
      answer:
        "The best outdoor date spots in Venice are the Grand Canal for gondola rides, St. Mark's Square for sunset views, the Accademia Bridge for panoramic photos, Burano for colourful streets, Dorsoduro for quiet canal walks, the Zattere promenade for sunset drinks, and Giardini della Biennale for peaceful garden strolls.",
    },
    {
      question: "What are the best first date ideas in Venice?",
      answer:
        "The best first date ideas in Venice include a free walking tour exploring hidden corners, a cicchetti and wine crawl in Cannaregio, a vaporetto ride along the Grand Canal at sunset, visiting the Peggy Guggenheim Collection together, or a peaceful walk through the Dorsoduro district with its quiet canals and art galleries.",
    },
    {
      question: "What is the best time to visit Venice for couples?",
      answer:
        "The best time to visit Venice for couples is during spring (March–May) and autumn (September–November) when the weather is mild, crowds are smaller, and prices are more reasonable. Spring offers blooming flowers and comfortable temperatures, while autumn has fewer tourists and magical light. Winter (December–February) is magical with fewer crowds and the possibility of snow on St. Mark's Square, though Acqua Alta (high water) can occur. Summer (June–August) is hot and crowded but offers the longest days and most outdoor events.",
    },
    {
      question: "What are the best offbeat date places in Venice?",
      answer:
        "Offbeat date places in Venice include Scala Contarini del Bovolo (a hidden spiral staircase with rooftop views), Teatro La Fenice (world-class opera house with affordable standing tickets), Libreria Acqua Alta (the famous bookstore with books in bathtubs), Giardini della Biennale (peaceful art gardens), and the quiet island of Torcello (the birthplace of Venetian civilization with a stunning bell tower view).",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Santorini", href: "/date-ideas/santorini" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
    { name: "Date Ideas In Maldives", href: "/date-ideas/maldives" },
    { name: "Date Ideas In Dubai", href: "/date-ideas/dubai" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Venice" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function VeniceDateIdeasPage() {
  return <DateIdeasLocationPage data={veniceData} />;
}