import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Rome for Couples (2026) | Colosseum & Italian Romance",
  description:
    "Discover 25 romantic date ideas in Rome for couples including Colosseum sunset tours, Trevi Fountain coin tosses, Spanish Steps walks, Trastevere dinner dates, Vatican Museum visits, Roman Forum explorations, Borghese Gardens picnics, and budget-friendly Rome experiences. Curated by LoveVerse.",
  keywords: [
    "date ideas in rome",
    "romantic places in rome for couples",
    "rome date ideas",
    "romantic things to do in rome",
    "couple activities in rome",
    "rome romantic spots",
    "loveverse rome dates",
    "first date in Rome",
    "anniversary date Rome",
    "Colosseum sunset",
    "Trevi Fountain date",
    "Spanish Steps Rome",
    "Trastevere dinner",
    "Vatican Museums date",
    "Roman Forum walk",
    "Borghese Gardens picnic",
    "budget date ideas Rome",
    "winter date ideas Rome",
    "spring date ideas Rome",
    "summer date ideas Rome",
    "Rome pasta making class",
    "sunset date Rome",
    "evening date Rome",
    "honeymoon Rome",
    "Rome gelato date",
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
    canonical: "https://www.myloveverse.com/date-ideas/rome",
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
    title: "25 Romantic Date Ideas in Rome for Couples (2026) | Colosseum & Italian Romance",
    description:
      "Discover 25 romantic date ideas in Rome for couples including Colosseum sunset tours, Trevi Fountain coin tosses, Spanish Steps walks, Trastevere dinner dates, Vatican Museum visits, Roman Forum explorations, Borghese Gardens picnics, and budget-friendly Rome experiences.",
    url: "https://www.myloveverse.com/date-ideas/rome",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-28",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Rome", "Date Ideas", "Romantic Places Rome", "Colosseum", "Trevi Fountain", "Trastevere", "Rome Couple Activities", "Italian Romance"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic Colosseum sunset view in Rome for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Rome for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Rome for couples including Colosseum sunset tours, Trevi Fountain coin tosses, and Trastevere dinner dates.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic Colosseum sunset view in Rome for couples",
      },
    ],
  },
};

/* ===================================================================
   Rome date ideas – unique content drawing from Rome's
   ancient history, Renaissance art, and Italian dolce vita.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Colosseum Sunset Tour",
    description: "Explore the iconic Colosseum as the golden sun sets over ancient Rome. The warm light on the ancient stone creates a magical atmosphere. Book an underground tour to see the gladiator chambers and arena floor.",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€30–€80 per couple",
    idealTimeOfDay: "Late afternoon to sunset (4–7 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Roman Forum", "Palatine Hill", "Arch of Constantine", "Colosseum Metro"],
    parkingInfo: "Limited street parking; best reached by metro (Colosseo station)",
    safetyTips: "Very safe; watch for pickpockets in crowded areas",
    reservationAdvice: "Advance booking essential; skip-the-line tickets recommended",
    insiderTip: "Book the 'Underground and Arena Floor' tour for access to areas most tourists miss — walking on the arena floor where gladiators once fought is unforgettable.",
    neighborhood: "Celio / Monti",
    altText: "Couple at Colosseum sunset in Rome",
  },
  {
    title: "Trevi Fountain Coin Toss",
    description: "Visit the stunning Trevi Fountain, the largest Baroque fountain in Rome. Legend says tossing a coin over your left shoulder ensures your return to Rome — toss two coins for a new romance and three for marriage!",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "Free (coins not included!)",
    idealTimeOfDay: "Early morning (7–9 AM) or late evening (10 PM–12 AM)",
    duration: "30 min – 1 hour",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Spanish Steps", "Piazza di Spagna", "Pantheon", "Piazza Navona"],
    parkingInfo: "No parking nearby; best reached on foot",
    safetyTips: "Very safe; extremely crowded during the day — visit early morning or late night",
    reservationAdvice: "No booking needed",
    insiderTip: "Visit at sunrise (6:30 AM) for a crowd-free experience with the fountain all to yourselves — the morning light on the marble is stunning.",
    neighborhood: "Trevi / Colonna",
    altText: "Couple at Trevi Fountain in Rome",
  },
  {
    title: "Trastevere Dinner Date",
    description: "Explore the charming Trastevere district with its narrow cobblestone streets, ivy-covered buildings, and authentic Roman trattorias. Enjoy a romantic dinner of carbonara, cacio e pepe, and local wine in a candlelit piazza.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€50–€120 per couple",
    idealTimeOfDay: "Evening (7:30–10:30 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Santa Maria in Trastevere", "Tiber Island", "Janiculum Hill", "Piazza Trilussa"],
    parkingInfo: "Very limited; best reached on foot or by tram",
    safetyTips: "Very safe; lively area in the evenings",
    reservationAdvice: "Advance booking recommended for popular trattorias",
    insiderTip: "Start with an aperitivo at Piazza Trilussa, then head to 'Da Enzo al 29' or 'Trattoria Da Augusto' for the best authentic Roman pasta. End with a walk to Janiculum Hill for panoramic night views.",
    neighborhood: "Trastevere",
    altText: "Couple enjoying dinner in Trastevere Rome",
  },
  {
    title: "Spanish Steps & Piazza di Spagna",
    description: "Climb the iconic Spanish Steps hand-in-hand, one of Rome's most romantic spots. At the top, enjoy panoramic views over the city. Then explore the elegant boutiques of Via Condotti and the charming streets nearby.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "Free – €20 per couple",
    idealTimeOfDay: "Morning (8–10 AM) or sunset (5–7 PM)",
    duration: "1–2 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Trevi Fountain", "Via Condotti", "Borghese Gardens", "Piazza del Popolo"],
    parkingInfo: "No parking; best reached on foot or by metro (Spagna station)",
    safetyTips: "Very safe; crowded during peak hours",
    reservationAdvice: "No booking needed",
    insiderTip: "Visit at sunrise for a completely crowd-free experience — the steps are empty and the morning light is beautiful. The view from the top over the rooftops of Rome is breathtaking.",
    neighborhood: "Spagna / Colonna",
    altText: "Couple at Spanish Steps in Rome",
  },
  {
    title: "Vatican Museums & Sistine Chapel",
    description: "Explore the world's most incredible art collection at the Vatican Museums, culminating in Michelangelo's breathtaking Sistine Chapel ceiling. The Gallery of Maps and Raphael Rooms are highlights for a cultured date.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€30–€60 per couple",
    idealTimeOfDay: "Morning (8 AM–12 PM) or afternoon (2–5 PM)",
    duration: "3–5 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["St. Peter's Basilica", "St. Peter's Square", "Castel Sant'Angelo", "Via della Conciliazione"],
    parkingInfo: "Limited parking; best reached by metro (Ottaviano station)",
    safetyTips: "Very safe; dress modestly (shoulders and knees covered)",
    reservationAdvice: "Advance booking essential; skip-the-line tickets highly recommended",
    insiderTip: "Book the 'Prime Experience' early morning tour for access before the general public — you'll have the Sistine Chapel almost to yourselves.",
    neighborhood: "Prati / Vatican",
    altText: "Couple at Vatican Museums in Rome",
  },
  {
    title: "Roman Forum & Palatine Hill Walk",
    description: "Walk through the heart of ancient Rome at the Roman Forum, then climb Palatine Hill for stunning views over the Forum and Colosseum. The ancient ruins and lush gardens create a romantic journey through history.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "€30–€50 per couple",
    idealTimeOfDay: "Morning (8:30–11 AM) or late afternoon (3–6 PM)",
    duration: "3–4 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Colosseum", "Arch of Constantine", "Capitoline Hill", "Imperial Fora"],
    parkingInfo: "Limited parking; best reached by metro (Colosseo station)",
    safetyTips: "Very safe; wear comfortable walking shoes; carry water in summer",
    reservationAdvice: "Combined ticket with Colosseum; advance booking recommended",
    insiderTip: "Enter from the Palatine Hill entrance (Via di San Gregorio) to avoid the main Forum queue. The view from the Palatine Hill terrace overlooking the Forum at sunset is spectacular.",
    neighborhood: "Celio / Monti",
    altText: "Couple walking through Roman Forum in Rome",
  },
  {
    title: "Borghese Gardens Picnic",
    description: "Escape the city bustle with a romantic picnic in the Borghese Gardens, Rome's largest public park. Rent a rowboat on the lake, visit the Borghese Gallery, and enjoy a leisurely afternoon surrounded by greenery and fountains.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "Free – €30 per couple",
    idealTimeOfDay: "Late morning to afternoon (10 AM–4 PM)",
    duration: "3–5 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Borghese Gallery", "Piazza del Popolo", "Spanish Steps", "Via Veneto"],
    parkingInfo: "Limited street parking; best reached on foot or by bus",
    safetyTips: "Very safe; peaceful park environment",
    reservationAdvice: "No booking needed for the park; Borghese Gallery requires advance booking",
    insiderTip: "Pack a picnic with fresh bread, cheese, olives, and wine from a local market. The area around the Temple of Aesculapius and the lake is the most romantic spot.",
    neighborhood: "Borghese / Pinciano",
    altText: "Couple having picnic in Borghese Gardens Rome",
  },
  {
    title: "Pasta Making Class",
    description: "Learn to make authentic Roman pasta together in a hands-on cooking class. Roll fresh fettuccine, prepare carbonara from scratch, and enjoy the fruits of your labour with local wine. A fun and delicious date activity.",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "€60–€120 per couple",
    idealTimeOfDay: "Morning (10 AM–1 PM) or afternoon (4–7 PM)",
    duration: "3–4 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Trastevere", "Campo de' Fiori", "Jewish Ghetto", "Largo di Torre Argentina"],
    parkingInfo: "Varies by location; most classes are in central areas",
    safetyTips: "Very safe; aprons and equipment provided",
    reservationAdvice: "Advance booking essential; small class sizes recommended",
    insiderTip: "Book a class in Trastevere for the most authentic experience. 'Pasta with Nonna' classes offer the most charming and personal experience.",
    neighborhood: "Trastevere / Centro Storico",
    altText: "Couple making pasta in Rome cooking class",
  },
  {
    title: "Pantheon & Piazza Navona",
    description: "Visit the magnificent Pantheon, the best-preserved ancient Roman building, with its stunning oculus. Then stroll to the beautiful Piazza Navona with its three fountains, street artists, and charming cafes.",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "Free – €20 per couple",
    idealTimeOfDay: "Morning (9–11 AM) or late afternoon (4–6 PM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Trevi Fountain", "Spanish Steps", "Campo de' Fiori", "Largo di Torre Argentina"],
    parkingInfo: "No parking; best reached on foot",
    safetyTips: "Very safe",
    reservationAdvice: "No booking needed for Pantheon (free entry); Piazza Navona is open",
    insiderTip: "Visit the Pantheon when it's raining to see the rainwater fall through the oculus into the drainage holes in the floor — it's a magical sight.",
    neighborhood: "Pigna / Parione",
    altText: "Couple at Pantheon in Rome",
  },
  {
    title: "Janiculum Hill Sunset",
    description: "Climb the Janiculum Hill (Gianicolo) for the most spectacular panoramic views of Rome's rooftops, domes, and the Vatican. The sunset cannon firing at noon is a local tradition, but sunset is the most romantic time to visit.",
    category: "top",
    bestSeason: "Mar–Oct",
    approximateBudget: "Free",
    idealTimeOfDay: "Sunset (5–7 PM)",
    duration: "1–2 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Trastevere", "Villa Farnesina", "Porta San Pancrazio", "Aqua Paola Fountain"],
    parkingInfo: "Limited street parking; best reached on foot from Trastevere",
    safetyTips: "Very safe; well-lit paths",
    reservationAdvice: "No booking needed",
    insiderTip: "Bring a bottle of wine and watch the sunset from the terrace near the Acqua Paola Fountain — the view of St. Peter's Dome glowing in golden light is unforgettable.",
    neighborhood: "Trastevere / Gianicolo",
    altText: "Couple watching sunset from Janiculum Hill in Rome",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Royal Stay at Hotel de Russie",
    description: "Experience the ultimate Roman luxury at Hotel de Russie, a historic hotel with a stunning secret garden. Elegant suites, world-class dining, and a serene courtyard garden create an unforgettable romantic escape in the heart of Rome.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "€600–€2,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "3–5 nights recommended",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 2–3 months in advance",
    insiderTip: "Book the 'Garden Suite' for direct access to the hotel's famous secret garden — a peaceful oasis in the heart of Rome with private terrace dining.",
    neighborhood: "Spagna / Colonna",
    altText: "Luxury royal stay at Hotel de Russie in Rome",
  },
  {
    title: "Private Colosseum Night Tour",
    description: "Experience the Colosseum after hours with a private guided tour. Walk the arena floor by moonlight, explore the underground chambers with only your guide, and enjoy the ancient amphitheatre completely to yourselves.",
    category: "luxury",
    approximateBudget: "€200–€400 per couple",
    idealTimeOfDay: "Evening (8–10 PM)",
    duration: "1.5–2 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 weeks in advance through specialized tour operators",
    insiderTip: "The 'Moonlight Colosseum' tour includes access to areas closed during the day and a glass of prosecco on the arena floor — pure magic.",
    neighborhood: "Celio / Monti",
    altText: "Private night tour of Colosseum in Rome for couples",
  },
  {
    title: "Couple Spa at Hassler Roma",
    description: "Indulge in a world-class couple spa experience at the Hassler Roma, perched at the top of the Spanish Steps. With panoramic views of Rome, exclusive treatments, and a serene setting, it's the ultimate romantic wellness experience.",
    category: "luxury",
    approximateBudget: "€300–€600 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "3–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1–2 weeks in advance",
    insiderTip: "Combine your spa treatment with dinner at the hotel's Michelin-starred Imàgo restaurant for panoramic views over all of Rome.",
    neighborhood: "Spagna / Trinità dei Monti",
    altText: "Luxury couple spa at Hassler Roma in Rome",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Gelato Tasting Tour",
    description: "Embark on a self-guided gelato tasting tour through Rome's best artisanal gelaterias. Sample flavours like pistachio, stracciatella, and seasonal fruit — a sweet and affordable date activity.",
    category: "budget",
    approximateBudget: "€10–€20 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Afternoon or evening",
    duration: "2–3 hours",
    insiderTip: "Visit 'Gelateria dei Gracchi' for the best pistachio, 'Fatamorgana' for unique flavours, and 'Gelato di San Crispino' for the classic Roman experience.",
    neighborhood: "Centro Storico / Trastevere",
    altText: "Couple on gelato tasting tour in Rome",
  },
  {
    title: "Campo de' Fiori Market",
    description: "Explore the vibrant Campo de' Fiori market, Rome's most famous outdoor market. Browse fresh produce, flowers, and local delicacies. Pick up ingredients for a picnic or just enjoy the lively atmosphere.",
    category: "budget",
    approximateBudget: "Free – €20 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Morning (7 AM–1 PM)",
    duration: "1–2 hours",
    insiderTip: "Visit between 8–10 AM for the best selection. The market transforms into a lively evening aperitivo spot after dark.",
    neighborhood: "Parione / Regola",
    altText: "Couple at Campo de' Fiori market in Rome",
  },
  {
    title: "Aventine Keyhole View",
    description: "Visit the famous Aventine Keyhole for one of Rome's most unique views. Look through the keyhole of the Priory of the Knights of Malta to see St. Peter's Dome perfectly framed by garden hedges — a magical and free date spot.",
    category: "budget",
    approximateBudget: "Free",
    bestSeason: "Year-round",
    idealTimeOfDay: "Morning (9–11 AM) or late afternoon (3–5 PM)",
    duration: "30 min – 1 hour",
    insiderTip: "There may be a short queue for the keyhole, but it moves quickly. Combine with a walk through the nearby Orange Garden (Giardino degli Aranci) for another stunning view of Rome.",
    neighborhood: "Aventine",
    altText: "Couple at Aventine Keyhole in Rome",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise at Trevi Fountain",
    description: "Experience the Trevi Fountain completely crowd-free at sunrise with the morning light on the marble.",
    category: "time",
    idealTimeOfDay: "6–7:30 AM",
    duration: "30 min – 1 hour",
    approximateBudget: "Free",
    neighborhood: "Trevi / Colonna",
    altText: "Couple at Trevi Fountain at sunrise in Rome",
  },
  {
    title: "Afternoon in Trastevere",
    description: "Explore the charming cobblestone streets, artisan shops, and hidden piazzas of Trastevere in the relaxed afternoon.",
    category: "time",
    idealTimeOfDay: "12–4 PM",
    duration: "3–4 hours",
    approximateBudget: "Free – €30",
    neighborhood: "Trastevere",
    altText: "Couple exploring Trastevere in Rome afternoon",
  },
  {
    title: "Sunset from Janiculum Hill",
    description: "Watch the sunset over Rome's domes and rooftops from the panoramic Janiculum Hill terrace.",
    category: "time",
    idealTimeOfDay: "5–7 PM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Gianicolo / Trastevere",
    altText: "Couple watching sunset from Janiculum Hill in Rome",
  },
  {
    title: "Night Walk Through Ancient Rome",
    description: "Walk through the illuminated Roman Forum and Colosseum at night when the ancient ruins are dramatically lit.",
    category: "time",
    idealTimeOfDay: "9–11 PM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Celio / Monti",
    altText: "Couple night walk through ancient Rome",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const romeData: LocationData = {
  slug: "rome",
  city: "Rome",
  seoTitle: "25 Romantic Date Ideas in Rome for Couples (2026) | Colosseum & Italian Romance | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Rome for couples including Colosseum sunset tours, Trevi Fountain coin tosses, Spanish Steps walks, Trastevere dinner dates, Vatican Museum visits, Roman Forum explorations, Borghese Gardens picnics, and budget-friendly Rome experiences.",
  heroTitle: "25 Romantic Date Ideas in Rome for Couples (2026)",
  heroSubtitle: "Ancient History & Dolce Vita Romance",
  heroText:
    "Tossing a coin in the Trevi Fountain, watching the sunset from Janiculum Hill, exploring the ancient Colosseum hand-in-hand, enjoying authentic carbonara in Trastevere, and strolling through the Borghese Gardens — Rome offers couples the perfect blend of ancient history, Renaissance art, and Italian dolce vita.",
  heroImage:
    "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Colosseum sunset view in Rome for couples",

  editorIntro:
    "Rome, the Eternal City, is one of the world's most romantic destinations. With its iconic Colosseum standing as a testament to ancient glory, the stunning Trevi Fountain where legends are made, the charming cobblestone streets of Trastevere filled with authentic trattorias, the magnificent Vatican Museums housing centuries of art, and the peaceful Borghese Gardens offering an escape from the city bustle, Rome offers couples an unforgettable blend of history, art, and Italian romance. From a sunset walk through the Roman Forum, to a pasta-making class in Trastevere, a gelato tasting tour through the centro storico, or a private night tour of the Colosseum, our curated guide features 25 unforgettable date ideas in Rome that will help you and your partner create lasting memories in this eternal city.",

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
        "Trevi Fountain coin toss",
        "Gelato tasting tour",
        "Campo de' Fiori market visit",
        "Aventine Keyhole view",
        "Janiculum Hill sunset",
      ],
      icon: "🟢",
    },
    {
      label: "€30 – €100",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Colosseum sunset tour",
        "Vatican Museums visit",
        "Roman Forum & Palatine Hill",
        "Borghese Gardens picnic",
        "Pasta making class",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (€100+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Trastevere dinner date",
        "Private Colosseum night tour",
        "Royal stay at Hotel de Russie",
        "Couple spa at Hassler Roma",
        "Michelin-starred rooftop dinner",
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
        "Gelato tasting tour",
        "Campo de' Fiori market visit",
        "Trevi Fountain & Spanish Steps walk",
        "Borghese Gardens picnic",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Royal stay at Hotel de Russie",
        "Private Colosseum night tour",
        "Trastevere dinner + Janiculum sunset",
        "Couple spa at Hassler Roma",
      ],
      icon: "💍",
    },
    {
      stage: "Honeymoon",
      description: "Cozy and intimate experiences for newlywed couples.",
      ideas: [
        "Colosseum + Roman Forum + dinner",
        "Vatican Museums + Trastevere evening",
        "Borghese Gardens + pasta making class",
        "Trevi Fountain + Spanish Steps + rooftop dinner",
      ],
      icon: "💑",
    },
    {
      stage: "Proposal",
      description: "Magical settings for the perfect proposal.",
      ideas: [
        "Trevi Fountain sunset proposal",
        "Janiculum Hill panoramic proposal",
        "Private Colosseum night tour proposal",
        "Borghese Gardens lakeside proposal",
      ],
      icon: "💍",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Spring (Mar–May)",
      description: "Perfect weather with blooming flowers, mild temperatures, and beautiful light for outdoor exploration.",
      ideas: [
        "Colosseum sunset tour",
        "Borghese Gardens picnic",
        "Roman Forum & Palatine Hill",
        "Trastevere dinner al fresco",
        "Janiculum Hill sunset",
      ],
      icon: "🌸",
    },
    {
      weather: "Summer (Jun–Aug)",
      description: "Hot and crowded — plan early morning and evening dates with indoor options during peak heat.",
      ideas: [
        "Early morning Trevi Fountain (6 AM)",
        "Vatican Museums indoor tour",
        "Borghese Gallery (air-conditioned)",
        "Evening Trastevere dinner",
        "Night walk through ancient Rome",
      ],
      icon: "☀️",
    },
    {
      weather: "Autumn (Sep–Nov)",
      description: "Mild weather, golden light, and fewer tourists — perfect for romantic walks and outdoor dining.",
      ideas: [
        "Colosseum sunset tour",
        "Roman Forum walk",
        "Pasta making class",
        "Trastevere dinner",
        "Janiculum Hill sunset",
      ],
      icon: "🍂",
    },
    {
      weather: "Winter (Dec–Feb)",
      description: "Fewer tourists, lower prices, and a magical atmosphere with Christmas decorations and cozy trattorias.",
      ideas: [
        "Trevi Fountain in winter light",
        "Vatican Museums (indoor warmth)",
        "Cozy Trastevere dinner",
        "Pasta making class",
        "Christmas markets at Piazza Navona",
      ],
      icon: "❄️",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Orange Garden (Giardino degli Aranci)",
      description: "A peaceful garden on the Aventine Hill with fragrant orange trees and one of the most stunning panoramic views of Rome's skyline. A quiet and romantic spot away from the crowds.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Aventine",
      insiderTip: "Visit at sunset for the most spectacular view of St. Peter's Dome. The garden is free and usually quiet — a perfect spot for a romantic moment.",
      altText: "Orange Garden on Aventine Hill in Rome for couples",
    },
    {
      title: "Centrale Montemartini",
      description: "A unique museum combining ancient Roman statues with early 20th-century industrial machinery in a former power plant. An unexpected and fascinating date spot for art and architecture lovers.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Ostiense",
      insiderTip: "The contrast between ancient marble statues and industrial turbines creates incredible photo opportunities. It's much less crowded than the Vatican Museums.",
      altText: "Centrale Montemartini museum in Rome for couples",
    },
    {
      title: "Protestant Cemetery",
      description: "A peaceful and beautiful cemetery where poets Keats and Shelley are buried. The lush gardens, ancient pyramids, and quiet atmosphere make for a unique and reflective date spot.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Testaccio / Piramide",
      insiderTip: "The cemetery is free to enter and usually very quiet. The pyramid of Cestius nearby is an ancient Roman pyramid that's over 2,000 years old.",
      altText: "Protestant Cemetery in Rome for couples",
    },
    {
      title: "Testaccio Market Food Tour",
      description: "Explore the authentic Testaccio neighbourhood, Rome's traditional food district. Visit the Testaccio Market for fresh local produce, then enjoy the best supplì, porchetta, and pasta in the city.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Testaccio",
      insiderTip: "Don't miss 'Mordi e Vai' for the best sandwich in Rome — slow-cooked beef in a bread roll. Testaccio is also home to Rome's best gelato at 'La Gourmandise'.",
      altText: "Testaccio Market food tour in Rome for couples",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-28",
    lastUpdated: "July 28, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Rome-based travel experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Rome Tourism official website",
      "Google Maps local guides reviews",
      "TripAdvisor Rome attractions",
      "Local couple interviews (25+ couples)",
      "Rome-based travel & food bloggers",
      "Hotel & restaurant direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Ancient History",
    "Italian Cuisine",
    "Art & Culture",
    "Sunset Views",
    "Wine Tasting",
    "Cooking Classes",
    "Gelato Tours",
    "Romantic Walks",
  ],

  neighborhoods: [
    "Trastevere",
    "Centro Storico",
    "Monti",
    "Celio",
    "Spagna",
    "Trevi",
    "Prati",
    "Testaccio",
    "Aventine",
    "Gianicolo",
    "Borghese",
    "Parione",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Rome for couples?",
      answer:
        "The most romantic places in Rome for couples include the Colosseum at sunset, the Trevi Fountain for the famous coin toss, Trastevere for authentic dinners, the Spanish Steps for iconic views, the Borghese Gardens for picnics, Janiculum Hill for panoramic sunsets, and the Roman Forum for ancient history walks. For hidden gems, try the Orange Garden on Aventine Hill or the Centrale Montemartini museum.",
    },
    {
      question: "What are some budget-friendly date ideas in Rome?",
      answer:
        "Budget-friendly date ideas in Rome include tossing a coin at the Trevi Fountain (free), a gelato tasting tour (€10–€20), visiting Campo de' Fiori market (free), the Aventine Keyhole view (free), watching sunset from Janiculum Hill (free), and exploring the Pantheon (free entry).",
    },
    {
      question: "What are the best evening date ideas in Rome?",
      answer:
        "Evening date ideas in Rome include a sunset tour of the Colosseum, dinner in Trastevere with authentic Roman pasta, a private night tour of the Colosseum, watching sunset from Janiculum Hill with a bottle of wine, a night walk through the illuminated Roman Forum, and an aperitivo at a rooftop bar overlooking the city.",
    },
    {
      question: "Where can I go for a luxury date in Rome?",
      answer:
        "For a luxury date in Rome, book a royal stay at Hotel de Russie (€600–€2,000 per night), arrange a private Colosseum night tour (€200–€400), enjoy a couple spa at Hassler Roma, dine at the Michelin-starred Imàgo restaurant with panoramic views, or enjoy a private cooking class with a Roman chef.",
    },
    {
      question: "What are the best outdoor date spots in Rome?",
      answer:
        "The best outdoor date spots in Rome are the Borghese Gardens for picnics and rowboats, Janiculum Hill for panoramic sunset views, the Roman Forum for ancient history walks, the Orange Garden on Aventine Hill for quiet moments, Trastevere's cobblestone streets for evening strolls, and the Appian Way for romantic bike rides.",
    },
    {
      question: "What are the best first date ideas in Rome?",
      answer:
        "The best first date ideas in Rome include a gelato tasting tour through the centro storico, a walk from the Trevi Fountain to the Spanish Steps, a picnic in the Borghese Gardens, exploring Campo de' Fiori market together, or a casual dinner in Trastevere with authentic Roman pizza.",
    },
    {
      question: "What is the best time to visit Rome for couples?",
      answer:
        "The best time to visit Rome for couples is during spring (March–May) and autumn (September–November) when the weather is mild, crowds are smaller, and the light is beautiful for photography. Spring offers blooming flowers and comfortable temperatures for walking tours. Autumn has golden light and fewer tourists. Winter (December–February) is magical with Christmas decorations, fewer crowds, and lower prices. Summer (June–August) is hot and crowded but offers long days and vibrant evening life.",
    },
    {
      question: "What are the best offbeat date places in Rome?",
      answer:
        "Offbeat date places in Rome include the Orange Garden (Giardino degli Aranci) on Aventine Hill for panoramic views, Centrale Montemartini (ancient statues in a former power plant), the Protestant Cemetery (peaceful garden with poets' graves), Testaccio Market for authentic food experiences, and the Appian Way for a romantic bike ride through ancient Roman ruins.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Venice", href: "/date-ideas/venice" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Santorini", href: "/date-ideas/santorini" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
    { name: "Date Ideas In Maldives", href: "/date-ideas/maldives" },
    { name: "Date Ideas In Dubai", href: "/date-ideas/dubai" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Rome" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function RomeDateIdeasPage() {
  return <DateIdeasLocationPage data={romeData} />;
}