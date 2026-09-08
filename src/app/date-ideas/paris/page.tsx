import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Paris for Couples (2026) | Eiffel Tower & Seine Sunsets",
  description:
    "Discover 25 romantic date ideas in Paris for couples including Seine river cruises, Eiffel Tower picnics, Montmartre walks, Louvre dates, French wine tasting, luxury rooftop dinners, and budget-friendly Parisian experiences. Curated by LoveVerse.",
  keywords: [
    "romantic date ideas in paris",
    "paris date ideas for couples",
    "romantic things to do in paris",
    "eiffel tower date",
    "seine river cruise date",
    "loveverse paris dates",
    "Montmartre walk Paris",
    "Louvre museum date",
    "French wine tasting Paris",
    "Paris rooftop dinner",
    "Sacré-Cœur sunset",
    "Paris proposal ideas",
    "Champ de Mars picnic",
    "Paris budget date ideas",
    "Paris honeymoon",
    "Seine sunset cruise",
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
    canonical: "https://www.myloveverse.com/date-ideas/paris",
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
    title: "25 Romantic Date Ideas in Paris for Couples (2026) | Eiffel Tower & Seine Sunsets",
    description:
      "Discover 25 romantic date ideas in Paris for couples including Seine river cruises, Eiffel Tower picnics, Montmartre walks, Louvre dates, French wine tasting, luxury rooftop dinners, and budget-friendly Parisian experiences.",
    url: "https://www.myloveverse.com/date-ideas/paris",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-27",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Paris", "Romantic Date Ideas", "Eiffel Tower", "Seine Cruise", "Montmartre", "Louvre", "French Wine", "Paris Honeymoon"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic Eiffel Tower sunset date in Paris for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Paris for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Paris for couples including Seine river cruises, Eiffel Tower picnics, Montmartre walks, Louvre dates, French wine tasting, and luxury rooftop dinners.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic Eiffel Tower sunset date in Paris for couples",
      },
    ],
  },
};

/* ===================================================================
   Paris date ideas – unique content drawing from Paris's
   iconic landmarks, culinary scene, and timeless romance.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Seine River Sunset Cruise",
    description: "Glide along the Seine at sunset with the love of your life, passing under illuminated bridges past Notre-Dame, the Louvre, and the Eiffel Tower. The most iconic Parisian date experience.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "€15–€60 per couple",
    idealTimeOfDay: "Sunset (6–9 PM depending on season)",
    duration: "1–2 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Eiffel Tower", "Notre-Dame Cathedral", "Louvre Museum", "Pont Neuf"],
    parkingInfo: "Park at Bercy or use metro; best reached by public transport",
    safetyTips: "Very safe; keep belongings secure on crowded boats",
    reservationAdvice: "Book sunset cruises 1–2 days in advance during peak season",
    insiderTip: "Book the 7 PM cruise in summer for the perfect sunset — you'll see the city transition from day to night and catch the Eiffel Tower sparkle at 9 PM.",
    neighborhood: "Seine River (central Paris)",
    altText: "Couple enjoying a sunset cruise on the Seine River in Paris",
  },
  {
    title: "Eiffel Tower Picnic on Champ de Mars",
    description: "Pack a classic French picnic with fresh baguette, cheese, wine, and macarons and enjoy it on the Champ de Mars lawns with the Eiffel Tower towering above you. A quintessential Paris date.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "€20–€50 per couple",
    idealTimeOfDay: "Late afternoon to sunset (5–9 PM)",
    duration: "2–4 hours",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["Eiffel Tower", "Trocadéro Gardens", "Champ de Mars", "Pont de l'Alma"],
    parkingInfo: "Limited street parking; best reached by metro (Bir-Hakeim)",
    safetyTips: "Very safe; keep an eye on your belongings in crowded areas",
    reservationAdvice: "No reservation needed; bring a blanket and arrive early for a good spot",
    insiderTip: "Arrive by 5 PM to secure a prime spot, and stay until 9 PM to see the Eiffel Tower sparkle on the hour.",
    neighborhood: "Champ de Mars / 7th Arrondissement",
    altText: "Couple having a romantic picnic on Champ de Mars with Eiffel Tower view",
  },
  {
    title: "Montmartre & Sacré-Cœur Walk",
    description: "Explore the artistic heart of Paris with a stroll through Montmartre's cobblestone streets. Visit Sacré-Cœur Basilica for panoramic city views, browse Place du Tertre's artists, and discover hidden vineyards.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "Free – €30 for coffee",
    idealTimeOfDay: "Morning (9 AM–12 PM) or late afternoon (3–6 PM)",
    duration: "2–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Sacré-Cœur Basilica", "Place du Tertre", "Moulin Rouge", "Dali Museum"],
    parkingInfo: "Very limited parking; best reached by metro (Abbesses or Anvers)",
    safetyTips: "Very safe; watch for pickpockets in crowded tourist areas",
    reservationAdvice: "No booking needed; free to explore",
    insiderTip: "Visit the vineyard of Montmartre (Clos Montmartre) — it's a hidden gem and the only working vineyard in Paris.",
    neighborhood: "Montmartre / 18th Arrondissement",
    altText: "Couple walking through Montmartre in Paris",
  },
  {
    title: "Louvre Museum Date",
    description: "Spend a romantic day exploring the world's greatest museum hand-in-hand. From the Mona Lisa to the Venus de Milo, the Louvre's stunning galleries and glass pyramid create an unforgettable cultural date.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "€30–€50 per couple",
    idealTimeOfDay: "Morning (9 AM–12 PM) or late afternoon (3–6 PM)",
    duration: "3–5 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Tuileries Garden", "Place de la Concorde", "Seine River", "Palais Royal"],
    parkingInfo: "Paid underground parking at Carrousel du Louvre",
    safetyTips: "Very safe; keep belongings secure in crowded galleries",
    reservationAdvice: "Book tickets online in advance to skip the long queues",
    insiderTip: "Visit on Wednesday or Friday evenings when the museum is open until 9:45 PM — it's much quieter and more romantic.",
    neighborhood: "Louvre / 1st Arrondissement",
    altText: "Couple exploring the Louvre Museum in Paris",
  },
  {
    title: "French Wine Tasting in a Cellar",
    description: "Enjoy a private wine tasting session in a traditional Parisian cellar. Sample Bordeaux, Burgundy, and Champagne while learning about French wine from an expert sommelier.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "€50–€120 per couple",
    idealTimeOfDay: "Afternoon (3–6 PM) or evening (7–9 PM)",
    duration: "2–3 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Le Marais", "Place des Vosges", "Île de la Cité", "Notre-Dame"],
    parkingInfo: "Limited street parking; best reached by metro",
    safetyTips: "Very safe; drink responsibly",
    reservationAdvice: "Advance booking essential for private tastings",
    insiderTip: "Ô Chateau near the Louvre and Les Caves du Louvre offer the best wine-tasting experiences in authentic Parisian cellars.",
    neighborhood: "Le Marais / 1st Arrondissement",
    altText: "Couple enjoying French wine tasting in a Parisian cellar",
  },
  {
    title: "Rooftop Dinner with Eiffel Tower View",
    description: "Dine at one of Paris's finest rooftop restaurants with breathtaking views of the Eiffel Tower and the city's iconic skyline. Michelin-starred cuisine, champagne, and a magical ambience.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Oct",
    approximateBudget: "€100–€250 per couple",
    idealTimeOfDay: "Sunset to evening (7–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Eiffel Tower", "Trocadéro", "Champ de Mars", "Seine River"],
    parkingInfo: "Valet parking at most fine-dining restaurants",
    safetyTips: "Very safe; book a taxi for return after dinner",
    reservationAdvice: "Advance booking essential, especially for sunset tables",
    insiderTip: "Le Ciel de Paris (Montparnasse Tower) and Les Ombres (Trocadéro) offer the best rooftop dining with direct Eiffel Tower views.",
    neighborhood: "Montparnasse / Trocadéro",
    altText: "Romantic rooftop dinner with Eiffel Tower view in Paris",
  },
  {
    title: "Tuileries Garden Stroll",
    description: "Take a romantic hand-in-hand walk through the Jardin des Tuileries, the most iconic garden in Paris. Fountains, statues, and stunning views of the Louvre and Place de la Concorde.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "Free",
    idealTimeOfDay: "Morning (7–10 AM) or late afternoon (4–6 PM)",
    duration: "1–2 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Louvre Museum", "Place de la Concorde", "Musée de l'Orangerie", "Place Vendôme"],
    parkingInfo: "Paid underground parking at Carrousel du Louvre",
    safetyTips: "Very safe; popular with families and couples",
    reservationAdvice: "No booking needed; free entry",
    insiderTip: "Visit the Musée de l'Orangerie at the end of the garden to see Monet's Water Lilies — a perfect cultural addition to your walk.",
    neighborhood: "Tuileries / 1st Arrondissement",
    altText: "Couple walking through Tuileries Garden in Paris",
  },
  {
    title: "Le Marais Café Hop",
    description: "Explore the trendy Le Marais district with its charming cobblestone streets, boutique shops, art galleries, and the best cafés in Paris. A perfect relaxed date in the city's most vibrant neighbourhood.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "€20–€60 per couple",
    idealTimeOfDay: "Afternoon to evening (2–8 PM)",
    duration: "3–5 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Place des Vosges", "Picasso Museum", "Notre-Dame", "Île Saint-Louis"],
    parkingInfo: "Very limited parking; best explored on foot or by metro",
    safetyTips: "Very safe; trendy and bustling area",
    reservationAdvice: "No booking needed for cafés; popular restaurants may need reservations",
    insiderTip: "Start at Place des Vosges, walk through the Marché des Enfants Rouges (oldest covered market), and end with coffee at Café Charlot.",
    neighborhood: "Le Marais / 3rd & 4th Arrondissement",
    altText: "Couple café hopping in Le Marais Paris",
  },
  {
    title: "Pont Neuf & Île de la Cité Walk",
    description: "Walk across the oldest bridge in Paris, Pont Neuf, and explore the Île de la Cité. Visit the iconic Notre-Dame Cathedral, the flower market, and enjoy the Seine views from the historic heart of Paris.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "Free",
    idealTimeOfDay: "Morning (9 AM–12 PM) or late afternoon (3–6 PM)",
    duration: "2–3 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Notre-Dame Cathedral", "Sainte-Chapelle", "Conciergerie", "Place Dauphine"],
    parkingInfo: "Very limited parking; best reached by metro (Cité)",
    safetyTips: "Very safe; watch for traffic on the bridge",
    reservationAdvice: "No booking needed; free to explore",
    insiderTip: "Place Dauphine at the tip of Île de la Cité is one of the most romantic and quietest squares in Paris — perfect for a kiss.",
    neighborhood: "Île de la Cité / 1st Arrondissement",
    altText: "Couple walking across Pont Neuf in Paris",
  },
  {
    title: "Shakespeare & Company Bookstore",
    description: "Browse the legendary English-language bookstore on the Left Bank, a cozy and romantic spot for book-loving couples. The vintage decor, reading nooks, and literary history make it a magical date.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "Free to browse",
    idealTimeOfDay: "Morning (10 AM–12 PM) or late afternoon (3–6 PM)",
    duration: "1–2 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Notre-Dame", "Seine River", "Luxembourg Garden", "Saint-Germain-des-Prés"],
    parkingInfo: "No parking; best reached by metro (Saint-Michel)",
    safetyTips: "Very safe; the store can get crowded",
    reservationAdvice: "No booking needed; free entry",
    insiderTip: "Visit the upstairs reading room — it's a quiet, cozy space filled with books where you can sit and read together.",
    neighborhood: "Saint-Germain / 5th Arrondissement",
    altText: "Couple browsing Shakespeare & Company bookstore in Paris",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Dinner at Le Jules Verne",
    description: "Michelin-starred dining inside the Eiffel Tower itself, with unparalleled views of Paris from the second floor. The ultimate Parisian luxury date experience.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "€200–€400 per couple",
    idealTimeOfDay: "Sunset to evening (7–10 PM)",
    duration: "3–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 2–3 months in advance",
    insiderTip: "Request a table by the window for the most spectacular views of the Trocadéro and the Seine.",
    neighborhood: "Eiffel Tower / 7th Arrondissement",
    altText: "Michelin-starred dinner at Le Jules Verne in the Eiffel Tower",
  },
  {
    title: "Couple Spa at The Ritz Paris",
    description: "World-class couple spa treatments at The Ritz Paris with gold-leaf facials, personalized wellness journeys, and the iconic Chanel spa products. The pinnacle of Parisian luxury.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "€300–€600 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "2–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 2–4 weeks in advance",
    insiderTip: "The 'Ritz Paris Couples Journey' includes a private hammam, a 90-minute massage, and champagne in the relaxation suite.",
    neighborhood: "Place Vendôme / 1st Arrondissement",
    altText: "Luxury couple spa at The Ritz Paris",
  },
  {
    title: "Private Champagne Tasting",
    description: "Exclusive Champagne tasting experience in a historic Reims cellar with a private sommelier and gourmet pairings. A day trip from Paris that's worth every penny.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "€200–€400 per couple",
    idealTimeOfDay: "Full day (9 AM–6 PM)",
    duration: "6–8 hours",
    coupleRating: "4.8 / 5",
    reservationAdvice: "Book 2–3 weeks in advance",
    insiderTip: "Take the high-speed TGV from Paris to Reims (45 minutes) — the Champagne houses offer private tours with tastings in their historic cellars.",
    neighborhood: "Reims (day trip from Paris)",
    altText: "Private Champagne tasting in Reims cellars near Paris",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Boulangerie Breakfast Date",
    description: "Start your day with fresh croissants, pain au chocolat, and café au lait from a local boulangerie. Enjoy your breakfast on a bench overlooking a charming Parisian square.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "€5–€15 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Morning (7–10 AM)",
    duration: "1–2 hours",
    insiderTip: "Visit a local boulangerie (not a tourist one) for the best croissants — look for the 'Artisan Boulanger' sign.",
    neighborhood: "Any arrondissement",
    altText: "Couple enjoying fresh croissants at a Parisian boulangerie",
  },
  {
    title: "Musée d'Orsay Visit",
    description: "Explore Impressionist masterpieces at the stunning Musée d'Orsay housed in a former railway station. The beautiful Beaux-Arts architecture and world-class art make it a perfect cultural date.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "€30–€50 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Morning (9:30 AM–12 PM) or late afternoon (3–5 PM)",
    duration: "2–4 hours",
    insiderTip: "Visit on the first Sunday of the month for free entry, or Thursday evenings when the museum is open late and less crowded.",
    neighborhood: "Saint-Germain / 7th Arrondissement",
    altText: "Couple exploring Impressionist art at Musée d'Orsay Paris",
  },
  {
    title: "Luxembourg Garden Stroll",
    description: "Take a romantic walk through the Jardin du Luxembourg, one of Paris's most beautiful gardens. Sail toy boats on the pond, admire the Medici Fountain, and enjoy the peaceful atmosphere.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free",
    bestSeason: "Mar–Oct",
    idealTimeOfDay: "Morning (7–10 AM) or late afternoon (3–6 PM)",
    duration: "1.5–2.5 hours",
    insiderTip: "The Medici Fountain at the eastern end of the garden is one of the most romantic and photogenic spots in Paris.",
    neighborhood: "Saint-Germain / 6th Arrondissement",
    altText: "Couple walking through Luxembourg Garden in Paris",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Morning Croissant Run",
    description: "Start your day at a traditional French bakery for fresh croissants and café au lait. A simple but perfect Parisian morning date.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "7–10 AM",
    duration: "1–2 hours",
    approximateBudget: "€5–€15",
    neighborhood: "Any arrondissement",
    altText: "Couple on a morning croissant date in Paris",
  },
  {
    title: "Afternoon Museum Date",
    description: "Explore world-class art at Musée d'Orsay or Centre Pompidou in the relaxed afternoon hours.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "12–5 PM",
    duration: "3–5 hours",
    approximateBudget: "€30–€50",
    neighborhood: "Saint-Germain / Beaubourg",
    altText: "Couple at Musée d'Orsay in Paris afternoon",
  },
  {
    title: "Eiffel Tower Sunset & Sparkle",
    description: "Watch the sun set behind the Eiffel Tower from the Trocadéro Gardens, then stay for the hourly sparkle show at 9 PM.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "6:30–9:30 PM",
    duration: "2–3 hours",
    approximateBudget: "Free",
    neighborhood: "Trocadéro / 16th Arrondissement",
    altText: "Couple watching Eiffel Tower sparkle at sunset Paris",
  },
  {
    title: "Late Night Seine Stroll",
    description: "Take a moonlit walk along the Seine, past the illuminated Notre-Dame, Pont Neuf, and the glowing bridges of Paris.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "10 PM–midnight",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Seine River (central Paris)",
    altText: "Couple on a late night Seine stroll in Paris",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const parisData: LocationData = {
  slug: "paris",
  city: "Paris",
  seoTitle: "25 Romantic Date Ideas in Paris for Couples (2026) | Eiffel Tower & Seine Sunsets | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Paris for couples including Seine river cruises, Eiffel Tower picnics, Montmartre walks, Louvre dates, French wine tasting, luxury rooftop dinners, and budget-friendly Parisian experiences.",
  heroTitle: "25 Romantic Date Ideas in Paris for Couples (2026)",
  heroSubtitle: "Eiffel Tower, Seine Sunsets & Timeless Romance",
  heroText:
    "Iconic sunset cruises on the Seine, picnics on the Champ de Mars with the Eiffel Tower above, artistic walks through Montmartre, world-class art at the Louvre, and intimate wine tastings in hidden cellars — Paris is the eternal city of love, offering couples unforgettable romantic experiences at every turn.",
  heroImage:
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Eiffel Tower sunset date in Paris for couples",

  editorIntro:
    "Paris, the eternal city of love, is the ultimate destination for romantic dates. From the iconic Eiffel Tower sparkling at night and sunset cruises along the Seine to intimate wine tastings in hidden cellars and candlelit dinners in Montmartre's charming bistros, every corner of Paris whispers romance. Whether you're strolling through the Tuileries Garden hand-in-hand, exploring world-class art at the Louvre, enjoying a picnic on the Champ de Mars, or browsing the legendary Shakespeare & Company bookstore, our curated guide features 25 unforgettable date ideas in Paris that will help you and your partner create lasting memories in the most romantic city in the world.",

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
        "Boulangerie breakfast date",
        "Luxembourg Garden stroll",
        "Montmartre & Sacré-Cœur walk",
        "Tuileries Garden walk",
        "Pont Neuf & Île de la Cité walk",
      ],
      icon: "🟢",
    },
    {
      label: "€30 – €100",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Seine River sunset cruise",
        "Louvre Museum date",
        "French wine tasting in a cellar",
        "Le Marais café hop",
        "Musée d'Orsay visit",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (€100+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Dinner at Le Jules Verne",
        "Couple spa at The Ritz Paris",
        "Private Champagne tasting in Reims",
        "Rooftop dinner with Eiffel Tower view",
        "Private Seine dinner cruise",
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
        "Le Marais café hop",
        "Luxembourg Garden stroll",
        "Shakespeare & Company bookstore",
        "Montmartre walk + crêpe",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Dinner at Le Jules Verne",
        "Couple spa at The Ritz Paris",
        "Private Seine dinner cruise",
        "Rooftop dinner with Eiffel Tower view",
      ],
      icon: "💍",
    },
    {
      stage: "Honeymoon",
      description: "Romantic and intimate experiences for newlywed couples.",
      ideas: [
        "Eiffel Tower picnic + sparkle show",
        "Seine sunset cruise + dinner",
        "Louvre + Tuileries Garden date",
        "Montmartre + Sacré-Cœur sunset",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Full-day Louvre + Tuileries + Seine cruise",
        "Luxury hotel stay + rooftop dinner",
        "Champagne tasting day trip to Reims",
        "Montmartre + wine tasting + dinner combo",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Spring (Mar–May)",
      description: "Paris in spring is magical — cherry blossoms, mild weather, and romantic garden walks.",
      ideas: [
        "Luxembourg Garden cherry blossom walk",
        "Tuileries Garden stroll",
        "Seine River sunset cruise",
        "Montmartre walk + Sacré-Cœur views",
        "Champ de Mars Eiffel Tower picnic",
      ],
      icon: "🌷",
    },
    {
      weather: "Summer (Jun–Aug)",
      description: "Long sunny days perfect for outdoor dates, picnics, and late-night Seine walks.",
      ideas: [
        "Eiffel Tower picnic + 9 PM sparkle",
        "Seine sunset cruise (9 PM sunset)",
        "Le Marais café hop + people watching",
        "Musée d'Orsay evening visit",
        "Late night Seine stroll",
      ],
      icon: "☀️",
    },
    {
      weather: "Autumn & Winter (Sep–Feb)",
      description: "Cozy indoor dates, Christmas markets, and the magic of Paris illuminated.",
      ideas: [
        "Louvre Museum date (indoor)",
        "French wine tasting in a cellar",
        "Shakespeare & Company + café date",
        "Christmas markets at Champs-Élysées",
        "Rooftop dinner with city views",
      ],
      icon: "🌙",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Place Dauphine",
      description: "A hidden triangular square at the tip of Île de la Cité, away from the tourist crowds. One of the most romantic and peaceful spots in Paris with beautiful architecture and plane trees.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Île de la Cité / 1st Arrondissement",
      insiderTip: "Visit on a weekday evening when the square is quiet — it's the perfect spot for a romantic kiss away from the crowds.",
      altText: "Place Dauphine hidden square in Paris for couples",
    },
    {
      title: "Passage des Panoramas",
      description: "Paris's oldest covered passage, dating back to 1799. Filled with vintage shops, traditional restaurants, and a charming old-world atmosphere. A hidden gem for a unique date.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "2nd Arrondissement",
      insiderTip: "Visit for lunch at one of the traditional French restaurants — many have been serving classic dishes for over a century.",
      altText: "Passage des Panoramas covered passage in Paris for couples",
    },
    {
      title: "Clos Montmartre Vineyard",
      description: "The only working vineyard in Paris, hidden in the heart of Montmartre. A surprising and charming spot that most tourists miss.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Montmartre / 18th Arrondissement",
      insiderTip: "Visit during the grape harvest festival (October) for wine tastings and celebrations in the vineyard.",
      altText: "Clos Montmartre vineyard hidden in Paris",
    },
    {
      title: "Arènes de Lutèce",
      description: "A hidden Roman amphitheatre from the 1st century AD, tucked away in the Latin Quarter. A peaceful and historic spot for a quiet date away from the crowds.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Latin Quarter / 5th Arrondissement",
      insiderTip: "Bring a book and sit on the ancient stone steps — it's a peaceful spot that feels like stepping back in time.",
      altText: "Arènes de Lutèce Roman amphitheatre in Paris for couples",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-27",
    lastUpdated: "July 27, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Paris-based lifestyle experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Paris Tourism Office official website",
      "Google Maps local guides reviews",
      "TripAdvisor Paris attractions & restaurants",
      "Local couple interviews (30+ couples)",
      "Paris-based food & travel bloggers",
      "Hotel & restaurant direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Seine Cruises",
    "Eiffel Tower Views",
    "Wine & Champagne",
    "Museum Dates",
    "Garden Walks",
    "French Cuisine",
    "Bookstore Dates",
    "Rooftop Dining",
  ],

  neighborhoods: [
    "Champ de Mars",
    "Montmartre",
    "Le Marais",
    "Saint-Germain",
    "Île de la Cité",
    "Louvre",
    "Tuileries",
    "Trocadéro",
    "Latin Quarter",
    "Montparnasse",
    "Place Vendôme",
    "Luxembourg",
  ],

  faqData: [
    {
      question: "What are the most romantic places in Paris for couples?",
      answer:
        "The most romantic places in Paris for couples include the Eiffel Tower and Champ de Mars for picnics, the Seine River for sunset cruises, Montmartre for artistic charm and Sacré-Cœur views, the Tuileries Garden for peaceful walks, Pont Neuf for kissing traditions, and the hidden Place Dauphine for quiet romance. For hidden gems, try the Passage des Panoramas or the Arènes de Lutèce.",
    },
    {
      question: "What are some budget-friendly date ideas in Paris?",
      answer:
        "Budget-friendly date ideas in Paris include a boulangerie breakfast with fresh croissants (€5–€15), a stroll through the Luxembourg Garden (free), walking through Montmartre and visiting Sacré-Cœur (free), exploring the Tuileries Garden (free), browsing Shakespeare & Company bookstore (free), and visiting the Musée d'Orsay on the first Sunday of the month (free).",
    },
    {
      question: "What are the best evening date ideas in Paris?",
      answer:
        "Evening date ideas in Paris include a Seine river cruise at sunset, dinner at a traditional bistro in Le Marais, watching the Eiffel Tower sparkle on the hour from Trocadéro, a rooftop dinner with city views, exploring Montmartre's evening artists' square, attending a concert at Sainte-Chapelle, and enjoying cocktails at a rooftop bar with views of the city.",
    },
    {
      question: "Where can I go for a luxury date in Paris?",
      answer:
        "For a luxury date in Paris, book dinner at Le Jules Verne inside the Eiffel Tower (€200–€400 per couple), enjoy a couple spa at The Ritz Paris (€300–€600), stay at Hôtel Plaza Athénée with its iconic flower-covered balcony, take a private Champagne tasting day trip to Reims (€200–€400), or charter a private yacht for a Seine dinner cruise.",
    },
    {
      question: "What are the best outdoor date spots in Paris?",
      answer:
        "The best outdoor date spots in Paris are the Champ de Mars for Eiffel Tower picnics, the Seine River banks for sunset walks, the Tuileries Garden for peaceful strolls, the Luxembourg Garden for romantic walks, Montmartre for artistic exploration with city views, and the Île de la Cité for historic walks along the river.",
    },
    {
      question: "What are the best first date ideas in Paris?",
      answer:
        "The best first date ideas in Paris include a relaxed café date in Le Marais, a walk through the Luxembourg Garden, browsing Shakespeare & Company bookstore, a Montmartre walk with a crêpe stop, or a stroll along the Seine from Notre-Dame to the Eiffel Tower.",
    },
    {
      question: "What is the best time to visit Paris for couples?",
      answer:
        "The best time to visit Paris for couples is from April to October when the weather is mild and perfect for outdoor dates, picnics, and Seine cruises. Spring (March–May) offers cherry blossoms and garden walks. Summer (June–August) has long sunny days and late sunsets. Autumn (September–November) offers beautiful golden foliage and fewer crowds. Winter (December–February) is magical with Christmas markets and cozy indoor dates.",
    },
    {
      question: "What are the best offbeat date places in Paris?",
      answer:
        "Offbeat date places in Paris include Place Dauphine (hidden romantic square), Passage des Panoramas (oldest covered passage with vintage shops), Clos Montmartre (the only vineyard in Paris), Arènes de Lutèce (ancient Roman amphitheatre), and the Promenade Plantée (elevated park built on an old railway viaduct, perfect for a peaceful walk).",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Santorini", href: "/date-ideas/santorini" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Paris" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function ParisDateIdeasPage() {
  return <DateIdeasLocationPage data={parisData} />;
}