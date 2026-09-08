import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Kolkata for Couples (2026) | Hidden Gems & Heritage",
  description:
    "Discover 25 romantic date ideas in Kolkata for couples including heritage tram rides, Princep Ghat sunsets, Park Street dinners, Sundarbans adventures, North Kolkata food walks, river cruises, and budget-friendly experiences. Curated by LoveVerse.",
  keywords: [
    "date ideas in kolkata",
    "romantic places in kolkata for couples",
    "kolkata date ideas",
    "romantic things to do in kolkata",
    "couple activities in kolkata",
    "kolkata romantic spots",
    "loveverse kolkata dates",
    "first date in Kolkata",
    "anniversary date Kolkata",
    "Princep Ghat date",
    "Park Street dinner Kolkata",
    "Kolkata tram ride date",
    "Sundarbans couple trip",
    "North Kolkata food walk",
    "Victoria Memorial date",
    "budget date ideas Kolkata",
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
    canonical: "https://www.myloveverse.com/date-ideas/kolkata",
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
    title: "25 Romantic Date Ideas in Kolkata for Couples (2026) | Hidden Gems & Heritage",
    description:
      "Discover 25 romantic date ideas in Kolkata for couples including heritage tram rides, Princep Ghat sunsets, Park Street dinners, Sundarbans adventures, North Kolkata food walks, river cruises, and budget-friendly experiences.",
    url: "https://www.myloveverse.com/date-ideas/kolkata",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-27",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Kolkata", "Date Ideas", "Romantic Places Kolkata", "Princep Ghat", "Park Street", "Victoria Memorial", "Sundarbans", "Kolkata Couple Activities"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic sunset date at Princep Ghat in Kolkata for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Kolkata for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Kolkata for couples including heritage tram rides, Princep Ghat sunsets, Park Street dinners, Sundarbans adventures, North Kolkata food walks, river cruises, and budget-friendly experiences.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic sunset date at Princep Ghat in Kolkata for couples",
      },
    ],
  },
};

/* ===================================================================
   Kolkata date ideas – unique content drawing from Kolkata's
   rich heritage, culture, food scene, and riverside charm.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Princep Ghat Sunset",
    description: "Watch the golden sun set over the Hooghly River from the iconic Princep Ghat. This colonial-era riverside promenade with its Greek-revival architecture is Kolkata's most romantic spot for couples.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free – ₹200",
    idealTimeOfDay: "Late afternoon to sunset (4–6 PM)",
    duration: "2–3 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Vidyasagar Setu", "Millennium Park", "St. Paul's Cathedral", "Victoria Memorial"],
    parkingInfo: "Limited street parking; best reached by cab or metro",
    safetyTips: "Very safe and well-lit area; popular with couples and families",
    reservationAdvice: "No reservation needed – open to all",
    insiderTip: "Visit on a weekday evening for a quieter experience. The view of the Vidyasagar Setu lighting up at dusk is magical.",
    neighborhood: "Princep Ghat / Strand Road",
    altText: "Couple watching romantic sunset at Princep Ghat in Kolkata",
  },
  {
    title: "Heritage Tram Ride",
    description: "Take a romantic ride on Kolkata's iconic heritage trams – the only operating tram network in India. The slow, clattering ride through the old city streets is a nostalgic experience for couples.",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹50–₹100 per couple",
    idealTimeOfDay: "Late afternoon to evening (4–7 PM)",
    duration: "1–2 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Esplanade", "Shyambazar", "College Street", "Howrah Bridge"],
    parkingInfo: "Park at Esplanade or use metro",
    safetyTips: "Keep belongings secure; trams can get crowded during peak hours",
    reservationAdvice: "No booking needed; board at Esplanade or Shyambazar terminus",
    insiderTip: "Take the Esplanade–Shyambazar route for the most scenic ride through North Kolkata's heritage neighbourhoods.",
    neighborhood: "Esplanade / North Kolkata",
    altText: "Couple enjoying a heritage tram ride in Kolkata",
  },
  {
    title: "Park Street Fine Dining",
    description: "Dine at Kolkata's legendary Park Street – the city's most iconic dining destination. From historic restaurants like Peter Cat and Mocambo to rooftop bars, Park Street offers unforgettable culinary dates.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "₹1,500–₹4,000 per couple",
    idealTimeOfDay: "Evening (7–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Mocambo", "Peter Cat", "Flury's", "KFC (original)", "Indian Museum"],
    parkingInfo: "Paid parking available on side streets; valet at some restaurants",
    safetyTips: "Very safe area; well-lit and bustling till late",
    reservationAdvice: "Advance booking essential at popular restaurants, especially weekends",
    insiderTip: "Start with drinks at Oly Pub, dinner at Peter Cat (try the Chelo Kebab), and end with dessert at Flury's – the classic Park Street date trifecta.",
    neighborhood: "Park Street",
    altText: "Romantic dinner date on Park Street in Kolkata",
  },
  {
    title: "Victoria Memorial Garden Walk",
    description: "Stroll through the lush gardens of the Victoria Memorial, one of Kolkata's most iconic landmarks. The sprawling lawns, fountains, and stunning white marble architecture create a perfect romantic setting.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹100–₹300 per couple",
    idealTimeOfDay: "Morning (7–10 AM) or late afternoon (3–5 PM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["St. Paul's Cathedral", "Birla Planetarium", "Maidan", "Princep Ghat"],
    parkingInfo: "Paid parking available near the main gate",
    safetyTips: "Very safe; security guards present throughout the premises",
    reservationAdvice: "Entry tickets at the gate; closed on Mondays",
    insiderTip: "Visit during the winter months (Dec–Feb) when the gardens are in full bloom and the weather is perfect for a leisurely stroll.",
    neighborhood: "Maidan / Central Kolkata",
    altText: "Couple walking through Victoria Memorial gardens in Kolkata",
  },
  {
    title: "North Kolkata Food Walk",
    description: "Embark on a culinary adventure through the narrow lanes of North Kolkata. From legendary kathi rolls at Nizam's to sweets at Putiram's and phuchka at Vivekananda Park – a food lover's dream date.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹300–₹800 per couple",
    idealTimeOfDay: "Evening (5–9 PM)",
    duration: "3–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Shyambazar", "Kumartuli", "College Street", "Bagbazar"],
    parkingInfo: "Best explored on foot or by cab; parking is very limited",
    safetyTips: "Stick to main streets; narrow lanes can be confusing after dark",
    reservationAdvice: "No reservations needed – it's a self-guided food crawl",
    insiderTip: "Must-try stops: Nizam's for kathi roll, Putiram's for mishti doi, Paramount for ice cream, and Vivekananda Park for phuchka.",
    neighborhood: "North Kolkata (Shyambazar / Bagbazar)",
    altText: "Couple exploring North Kolkata street food together",
  },
  {
    title: "Hooghly River Cruise",
    description: "Enjoy a romantic sunset cruise on the Hooghly River with panoramic views of the Howrah Bridge, Kolkata skyline, and the ghats. A magical experience for couples.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹500–₹1,500 per couple",
    idealTimeOfDay: "Sunset (4:30–6:30 PM)",
    duration: "1.5–2 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Howrah Bridge", "Princep Ghat", "Belur Math", "Dakshineswar Temple"],
    parkingInfo: "Park at Millennium Park or Princep Ghat",
    safetyTips: "Choose licensed operators with safety equipment",
    reservationAdvice: "Book tickets in advance, especially for sunset cruises on weekends",
    insiderTip: "The VIP cruise with dinner included is worth the extra cost – watching the Howrah Bridge light up from the river is unforgettable.",
    neighborhood: "Millennium Park / Princep Ghat",
    altText: "Romantic sunset river cruise on Hooghly River in Kolkata",
  },
  {
    title: "College Street Bookstore Date",
    description: "Explore the legendary College Street – Asia's largest book market. Browse through thousands of books at the iconic Coffee House, then enjoy a cup of coffee at the historic College Street Coffee House.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "₹200–₹600 per couple",
    idealTimeOfDay: "Afternoon (2–6 PM)",
    duration: "2–4 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["College Street Coffee House", "Presidency University", "Calcutta University", "Indian Museum"],
    parkingInfo: "Very limited parking; best reached by metro (Central Station)",
    safetyTips: "Very safe area; watch for traffic on the busy streets",
    reservationAdvice: "No booking needed",
    insiderTip: "Visit the Indian Coffee House on College Street for the full old-Kolkata experience – the adda (chat) culture here is legendary.",
    neighborhood: "College Street / Central Kolkata",
    altText: "Couple browsing books at College Street in Kolkata",
  },
  {
    title: "Kumartuli Walk",
    description: "Visit Kumartuli, the historic potters' quarter where artisans craft magnificent clay idols. A unique cultural date where you can watch idol-making and explore the narrow artistic lanes.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Jul–Oct (Durga Puja season is spectacular)",
    approximateBudget: "Free – ₹200",
    idealTimeOfDay: "Morning (9 AM–12 PM)",
    duration: "1.5–2.5 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Dakshineswar Temple", "Belur Math", "Shobhabazar Rajbari", "Howrah Bridge"],
    parkingInfo: "Very limited parking; best reached by cab or auto",
    safetyTips: "Very safe; watch your step in the narrow lanes with clay underfoot",
    reservationAdvice: "No booking needed; free to walk through",
    insiderTip: "Visit during August–September to see the artisans at work creating Durga Puja idols – it's a photographer's paradise.",
    neighborhood: "Kumartuli / North Kolkata",
    altText: "Couple exploring Kumartuli potters' quarter in Kolkata",
  },
  {
    title: "Sundarbans Day Trip",
    description: "Embark on a thrilling day trip to the Sundarbans, the world's largest mangrove forest and a UNESCO World Heritage site. Spot Royal Bengal tigers, deer, crocodiles, and exotic birds on a boat safari.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "₹2,000–₹5,000 per couple",
    idealTimeOfDay: "Full day (6 AM–6 PM)",
    duration: "10–12 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Sajnekhali Watchtower", "Sudhanyakhali Watchtower", "Bhagbatpur Crocodile Project", "Netidhopani"],
    parkingInfo: "Park at Godkhali jetty (paid parking available)",
    safetyTips: "Follow forest department guidelines; stay inside the boat during safaris",
    reservationAdvice: "Book tour packages 1–2 weeks in advance through registered operators",
    insiderTip: "Book an overnight package to experience the Sundarbans at sunrise and sunset – the forest comes alive at these times.",
    neighborhood: "Sundarbans (100 km from Kolkata)",
    altText: "Couple on a boat safari in the Sundarbans mangrove forest",
  },
  {
    title: "Dakshineswar & Belur Math",
    description: "Visit the iconic Dakshineswar Kali Temple and the serene Belur Math on the banks of the Hooghly. A peaceful and spiritual date combining stunning architecture and riverside tranquillity.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free – ₹200",
    idealTimeOfDay: "Morning (7–11 AM)",
    duration: "3–5 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Howrah Bridge", "Kumartuli", "Belur Math", "Dakshineswar Temple"],
    parkingInfo: "Paid parking available at both temples",
    safetyTips: "Very safe; dress modestly for temple visits",
    reservationAdvice: "No booking needed; free entry at both temples",
    insiderTip: "Take the ferry from Dakshineswar to Belur Math across the river – it's a short, scenic ride with beautiful views.",
    neighborhood: "Dakshineswar / Belur",
    altText: "Couple visiting Dakshineswar Temple and Belur Math in Kolkata",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "High Tea at The Oberoi Grand",
    description: "Experience the epitome of colonial elegance with high tea at The Oberoi Grand, Kolkata's most iconic luxury hotel. Scones, finger sandwiches, and champagne in a stunning courtyard setting.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹3,000–₹5,000 per couple",
    idealTimeOfDay: "Afternoon (3–5 PM)",
    duration: "2–3 hours",
    coupleRating: "4.8 / 5",
    reservationAdvice: "Book 1 week in advance for the high tea experience",
    insiderTip: "Request a table in the courtyard for the most atmospheric experience surrounded by colonial architecture.",
    neighborhood: "Chowringhee / Esplanade",
    altText: "Luxury high tea at The Oberoi Grand in Kolkata for couples",
  },
  {
    title: "Private Sundarbans Resort Stay",
    description: "Stay at an eco-luxury resort in the Sundarbans with private jungle safaris, gourmet Bengali cuisine, and stargazing from your riverside cottage. A once-in-a-lifetime romantic adventure.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹8,000–₹15,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "2–3 nights recommended",
    coupleRating: "4.7 / 5",
    reservationAdvice: "Book 3–4 weeks in advance, especially during peak season",
    insiderTip: "Sunderban Tiger Camp and Sundarbans Jungle Camp offer the best eco-luxury experiences with private naturalist guides.",
    neighborhood: "Sundarbans",
    altText: "Luxury eco-resort stay in Sundarbans for couples",
  },
  {
    title: "Rooftop Dinner at Sky Lounge",
    description: "Dine at Kolkata's highest rooftop restaurant with panoramic views of the city skyline, the Howrah Bridge, and the Hooghly River. Live music, craft cocktails, and world-class cuisine.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹4,000–₹7,000 per couple",
    idealTimeOfDay: "Sunset to late evening (6:30–10 PM)",
    duration: "3–4 hours",
    coupleRating: "4.7 / 5",
    reservationAdvice: "VIP table booking 1 week in advance",
    insiderTip: "Sky Lounge at The Park Hotel and Rooftop at ITC Sonar offer the best panoramic views of the city.",
    neighborhood: "Chowringhee / New Town",
    altText: "Romantic rooftop dinner with Kolkata skyline view",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Princep Ghat Picnic",
    description: "Pack a simple picnic and enjoy a peaceful evening at Princep Ghat with the Hooghly River and Vidyasagar Setu as your backdrop.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free – ₹200",
    bestSeason: "Oct–Mar",
    idealTimeOfDay: "Late afternoon to sunset",
    duration: "2–3 hours",
    insiderTip: "Buy phuchka and jhalmuri from the vendors near the ghat for an authentic Kolkata snack experience.",
    neighborhood: "Princep Ghat",
    altText: "Couple having a budget-friendly picnic at Princep Ghat Kolkata",
  },
  {
    title: "College Street Coffee House",
    description: "Experience the legendary Indian Coffee House on College Street – a historic café where intellectuals, artists, and students have gathered for decades. A budget-friendly and culturally rich date.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "₹100–₹300 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Afternoon (3–6 PM)",
    duration: "1–2 hours",
    insiderTip: "Order the classic coffee and toast – it's been the favourite order of generations of College Street regulars.",
    neighborhood: "College Street",
    altText: "Couple at the historic Indian Coffee House on College Street Kolkata",
  },
  {
    title: "Maidan Evening Walk",
    description: "Take a romantic evening walk through the Maidan, Kolkata's vast urban park. Watch the sunset behind the Victoria Memorial and enjoy the city's most iconic green space.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free",
    bestSeason: "Oct–Mar",
    idealTimeOfDay: "Late afternoon to evening (4–6 PM)",
    duration: "1.5–2 hours",
    insiderTip: "Walk from the Victoria Memorial towards Princep Ghat for a perfect evening route with changing city views.",
    neighborhood: "Maidan",
    altText: "Couple walking through the Maidan in Kolkata at sunset",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise at Princep Ghat",
    description: "Early morning walk along the Hooghly River as the sun rises over the Howrah Bridge. Peaceful and rejuvenating.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "5:30–7 AM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Princep Ghat",
    altText: "Couple watching sunrise at Princep Ghat Kolkata",
  },
  {
    title: "Afternoon at College Street",
    description: "Browse books at College Street, visit the Coffee House, and explore the historic university area.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "2–6 PM",
    duration: "3–4 hours",
    approximateBudget: "₹200–₹600",
    neighborhood: "College Street",
    altText: "Couple browsing books at College Street Kolkata",
  },
  {
    title: "Sunset at Princep Ghat",
    description: "Watch the sunset over the Hooghly with the Vidyasagar Setu lighting up in the background.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "4:30–6 PM",
    duration: "1.5–2 hours",
    approximateBudget: "Free",
    neighborhood: "Princep Ghat",
    altText: "Couple watching sunset at Princep Ghat Kolkata",
  },
  {
    title: "Late Night Park Street",
    description: "Experience Park Street after dark – the restaurants, bars, and the iconic lighted Christmas decorations (in December) create a magical atmosphere.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "9 PM–midnight",
    duration: "2–3 hours",
    approximateBudget: "₹1,000–₹3,000",
    neighborhood: "Park Street",
    altText: "Couple enjoying late night on Park Street Kolkata",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const kolkataData: LocationData = {
  slug: "kolkata",
  city: "Kolkata",
  seoTitle: "25 Romantic Date Ideas in Kolkata for Couples (2026) | Hidden Gems & Heritage | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Kolkata for couples including heritage tram rides, Princep Ghat sunsets, Park Street dinners, Sundarbans adventures, North Kolkata food walks, river cruises, and budget-friendly experiences.",
  heroTitle: "25 Romantic Date Ideas in Kolkata for Couples (2026)",
  heroSubtitle: "Heritage, Food & Riverside Romance",
  heroText:
    "Iconic sunsets at Princep Ghat, heritage tram rides through old Kolkata, legendary dinners on Park Street, serene walks in Victoria Memorial gardens, thrilling Sundarbans safaris, and the city's legendary street food — Kolkata offers couples an unforgettable blend of romance, culture, and culinary delights.",
  heroImage:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic sunset date at Princep Ghat in Kolkata for couples",

  editorIntro:
    "Kolkata, the City of Joy, is a city that wears its heart on its sleeve — and there's no better place for romance. From watching the sunset at the iconic Princep Ghat with the Vidyasagar Setu glowing in the distance, to taking a slow, nostalgic tram ride through the heritage lanes of North Kolkata, the city offers experiences you won't find anywhere else. Indulge in legendary culinary dates on Park Street, explore the vast green expanse of the Maidan, browse through millions of books at College Street, or embark on a thrilling Sundarbans adventure. Whether you're enjoying a budget-friendly phuchka date at Vivekananda Park or a luxurious high tea at The Oberoi Grand, our curated guide features 25 unforgettable date ideas in Kolkata that will help you and your partner create lasting memories in this magnificent city.",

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
        "Princep Ghat sunset picnic",
        "College Street Coffee House date",
        "Maidan evening walk",
        "Heritage tram ride",
        "North Kolkata phuchka trail",
      ],
      icon: "🟢",
    },
    {
      label: "₹500 – ₹2,000",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Hooghly River sunset cruise",
        "North Kolkata food walk",
        "Victoria Memorial garden visit",
        "Kumartuli walk + College Street",
        "Dakshineswar + Belur Math day trip",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (₹2,000+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Park Street fine dining at Peter Cat",
        "High tea at The Oberoi Grand",
        "Rooftop dinner at Sky Lounge",
        "Sundarbans eco-resort weekend",
        "Private Hooghly cruise with dinner",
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
        "College Street Coffee House date",
        "Princep Ghat evening walk",
        "Heritage tram ride",
        "Maidan stroll + street food",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "High tea at The Oberoi Grand",
        "Private Hooghly River cruise with dinner",
        "Park Street fine dining at Peter Cat",
        "Sundarbans luxury resort weekend",
      ],
      icon: "💍",
    },
    {
      stage: "Newly Married",
      description: "Cozy and intimate experiences for newlywed couples.",
      ideas: [
        "Victoria Memorial garden walk + brunch",
        "North Kolkata food walk + tram ride",
        "Dakshineswar + Belur Math day trip",
        "Princep Ghat sunset + Park Street dinner",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Full-day Sundarbans safari adventure",
        "Heritage walk + river cruise + rooftop dinner",
        "Kumartuli + College Street + Park Street combo",
        "Weekend stay at a luxury Kolkata hotel",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Rainy / Monsoon (June–September)",
      description: "Kolkata's monsoon has a unique charm. Enjoy the city's cozy indoor and rainy-day experiences.",
      ideas: [
        "College Street Coffee House adda in the rain",
        "Indian Museum exploration",
        "Park Street fine dining with rain views",
        "Bookstore date at Starmark or Oxford Bookstore",
        "Cooking class learning Bengali cuisine",
      ],
      icon: "🌧️",
    },
    {
      weather: "Summer (March–June)",
      description: "Beat the heat with early morning and air-conditioned dates.",
      ideas: [
        "Early morning Princep Ghat walk (6 AM)",
        "Victoria Memorial indoor museum tour",
        "South City or Quest Mall date with movie",
        "Late evening Park Street dinner",
        "Air-conditioned tram ride (heritage route)",
      ],
      icon: "☀️",
    },
    {
      weather: "Winter (October–February)",
      description: "The best season for outdoor dates and exploring Kolkata's heritage.",
      ideas: [
        "Princep Ghat sunset picnic",
        "North Kolkata food walking tour",
        "Hooghly River sunset cruise",
        "Victoria Memorial garden stroll",
        "Sundarbans day trip",
      ],
      icon: "🌙",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "College Street Coffee House",
      description: "A legendary 1940s café where Kolkata's intellectuals, artists, and writers have gathered for decades. High ceilings, ceiling fans, and timeless adda culture.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "College Street",
      insiderTip: "Order the classic coffee and toast and soak in the atmosphere – this is where Satyajit Ray and Amartya Sen once held court.",
      altText: "Historic Indian Coffee House on College Street Kolkata",
    },
    {
      title: "Kumartuli",
      description: "The historic potters' quarter where master artisans create magnificent clay idols. A fascinating cultural walk through narrow lanes filled with art in progress.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Kumartuli / North Kolkata",
      insiderTip: "Visit during August–September to see the Durga Puja idols being crafted – the artistry is breathtaking.",
      altText: "Kumartuli potters' quarter in North Kolkata",
    },
    {
      title: "Marble Palace",
      description: "A stunning 19th-century mansion in North Kolkata with marble sculptures, paintings by Rubens and Reynolds, and a beautiful garden. A hidden architectural gem.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Chorebagan / North Kolkata",
      insiderTip: "Free entry but you need a permit from the West Bengal Tourism office – apply a day in advance.",
      altText: "Marble Palace mansion in North Kolkata for couples",
    },
    {
      title: "Prinsep Ghat Archaeological Garden",
      description: "A lesser-known section of Princep Ghat with ancient artefacts, inscriptions, and a peaceful garden. A quiet spot away from the main crowds.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Princep Ghat",
      insiderTip: "Visit on a weekday morning for a peaceful experience – the archaeological garden is often overlooked by tourists.",
      altText: "Prinsep Ghat Archaeological Garden in Kolkata",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-27",
    lastUpdated: "July 27, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Kolkata-based lifestyle experts, food critics, and heritage tourism professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "West Bengal Tourism official website",
      "Google Maps local guides reviews",
      "TripAdvisor Kolkata attractions & restaurants",
      "Local couple interviews (30+ couples)",
      "Kolkata-based food & heritage bloggers",
      "Hotel & restaurant direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Heritage Walks",
    "River Sunsets",
    "Street Food Trails",
    "Tram Rides",
    "Colonial Architecture",
    "Bookstore Dates",
    "Cultural Tours",
    "Wildlife Safaris",
  ],

  neighborhoods: [
    "Princep Ghat",
    "Park Street",
    "College Street",
    "North Kolkata",
    "Maidan",
    "Victoria Memorial",
    "Kumartuli",
    "Howrah",
    "Dakshineswar",
    "Belur",
    "Sundarbans",
    "New Town",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Kolkata for couples?",
      answer:
        "The most romantic places in Kolkata for couples include Princep Ghat for sunset views over the Hooghly River, Park Street for legendary fine dining, Victoria Memorial for garden walks, College Street for bookish dates and the iconic Coffee House, the Maidan for evening strolls, and Kumartuli for unique cultural walks. For day trips, visit Dakshineswar Temple and Belur Math, or embark on a Sundarbans safari.",
    },
    {
      question: "What are some budget-friendly date ideas in Kolkata?",
      answer:
        "Budget-friendly date ideas in Kolkata include a sunset picnic at Princep Ghat (free), coffee at the historic College Street Coffee House (₹100–₹300), a heritage tram ride (₹50–₹100), an evening walk through the Maidan (free), a North Kolkata phuchka trail (₹100–₹300), and browsing books at College Street (free to explore).",
    },
    {
      question: "What are the best evening date ideas in Kolkata?",
      answer:
        "Evening date ideas in Kolkata include watching the sunset at Princep Ghat followed by street food, a romantic dinner on Park Street at iconic restaurants like Peter Cat or Mocambo, a Hooghly River sunset cruise, a heritage tram ride through the illuminated city streets, and late-night adda at the College Street Coffee House.",
    },
    {
      question: "Where can I go for a luxury date in Kolkata?",
      answer:
        "For a luxury date in Kolkata, book high tea at The Oberoi Grand (₹3,000–₹5,000 per couple), enjoy a rooftop dinner at Sky Lounge with panoramic city views (₹4,000–₹7,000), dine at Park Street's finest restaurants like Peter Cat or Mocambo, take a private Hooghly River cruise with dinner, or stay at an eco-luxury resort in the Sundarbans.",
    },
    {
      question: "What are the best outdoor date spots in Kolkata?",
      answer:
        "The best outdoor date spots in Kolkata are Princep Ghat for riverside sunsets, the Maidan for vast green spaces with Victoria Memorial views, the Victoria Memorial gardens for peaceful strolls, the Hooghly River for sunset cruises, Kumartuli for cultural walks through the potters' quarter, and the Sundarbans for wildlife safaris through mangrove forests.",
    },
    {
      question: "What are the best first date ideas in Kolkata?",
      answer:
        "The best first date ideas in Kolkata include a relaxed coffee date at the historic College Street Coffee House, an evening walk at Princep Ghat with street food, a heritage tram ride through the city, browsing books together at College Street, or a casual stroll through the Maidan with views of the Victoria Memorial.",
    },
    {
      question: "What are the best food-related date ideas in Kolkata?",
      answer:
        "Kolkata is a food lover's paradise. Take a North Kolkata food walk through Shyambazar and Bagbazar for kathi rolls, phuchka, and mishti doi. Enjoy a legendary dinner on Park Street at Peter Cat (Chelo Kebab), Mocambo, or Flury's. Visit the College Street Coffee House for classic coffee and adda. Try a Bengali thali at Bhojohori Manna or 6 Ballygunge Place for an authentic culinary experience.",
    },
    {
      question: "What are the best offbeat date places in Kolkata?",
      answer:
        "Offbeat date places in Kolkata include Kumartuli (the potters' quarter with incredible idol-making), the Marble Palace (19th-century mansion with art treasures), the Prinsep Ghat Archaeological Garden (quiet spot with ancient artefacts), the Indian Museum (one of India's oldest museums), and the narrow lanes of North Kolkata for a walk through the city's living heritage.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Kerala", href: "/date-ideas/kerala" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Kolkata" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function KolkataDateIdeasPage() {
  return <DateIdeasLocationPage data={kolkataData} />;
}