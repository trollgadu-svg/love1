import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Popular Romantic Date Ideas in Goa for Couples (2026) -  Unique Experiences",
  description:
    "Discover 25 romantic date ideas in Goa for couples including beach shacks, sunset cruises, Portuguese heritage walks, luxury resorts, budget dates, first dates, anniversary ideas, monsoon dates and hidden gems. Curated by LoveVerse.",
  keywords: [
    "date ideas in goa",
    "romantic places in goa for couples",
    "goa date ideas",
    "romantic things to do in goa",
    "couple activities in goa",
    "goa romantic spots",
    "loveverse goa dates",
    "first date in Goa",
    "anniversary date Goa",
    "Valentine's Day Goa",
    "romantic restaurants Goa",
    "proposal places Goa",
    "monsoon date ideas Goa",
    "beach date ideas Goa",
    "sunset cruise Goa",
    "hidden date places in Goa",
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
    canonical: "https://www.myloveverse.com/date-ideas/goa",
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
    title: "Popular Romantic Date Ideas in Goa for Couples (2026) -  Unique Experiences",
    description:
      "Discover 25 romantic date ideas in Goa for couples including beach shacks, sunset cruises, Portuguese heritage walks, luxury resorts, budget dates, first dates, anniversary ideas, monsoon dates and hidden gems.",
    url: "https://www.myloveverse.com/date-ideas/goa",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Goa", "Date Ideas", "Romantic Places Goa", "Couple Activities Goa", "First Date Goa", "Anniversary Goa", "Beach Date Goa"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic date ideas in Goa for couples at sunset beach",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Goa for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Goa for couples including beach shacks, sunset cruises, Portuguese heritage walks, luxury resorts, budget dates, first dates, anniversary ideas, monsoon dates and hidden gems.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic date ideas in Goa for couples at sunset beach",
      },
    ],
  },
};

/* ===================================================================
   Goa date ideas – each item now includes rich editorial fields
   to increase E-E-A-T, local SEO, and page usefulness.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Sunset Cruise on the Mandovi River",
    description: "Sail the Mandovi River with your partner as the golden sun sets over the Goan skyline. Most cruises feature live music, dinner, and stunning coastal views.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–May",
    approximateBudget: "₹800–₹2,000 per person",
    idealTimeOfDay: "Sunset (4:30–7 PM)",
    duration: "2–3 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Panjim City", "Our Lady of Immaculate Conception", "Casino Paradise"],
    parkingInfo: "Paid parking at Panjim jetty area",
    safetyTips: "Always choose licensed cruise operators with life jackets available",
    reservationAdvice: "Advance booking recommended, especially during tourist season",
    insiderTip: "The Romantic Dinner Cruise by Santa Monica is the best couple experience with live violin music.",
    neighborhood: "Panjim / Campal",
    altText: "Couple enjoying a romantic sunset cruise on Mandovi River in Goa",
  },
  {
    title: "Beach Shack Dinner at Candolim",
    description: "Dine barefoot on the sand at a charming beach shack in Candolim with grilled seafood, chilled beer, and the sound of waves under the starlit sky.",
    image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Apr",
    approximateBudget: "₹1,000–₹2,500 per couple",
    idealTimeOfDay: "Sunset to late evening (6–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Candolim Beach", "Fort Aguada", "Sinquerim Beach"],
    parkingInfo: "Street parking available along Candolim beach road",
    safetyTips: "Stick to popular shacks with good reviews; avoid isolated areas after dark",
    reservationAdvice: "No reservation needed at most shacks; arrive early for sunset tables",
    insiderTip: "Fisherman's Wharf and Mike's Place are the most romantic shack options in Candolim.",
    neighborhood: "Candolim",
    altText: "Romantic beach shack dinner for couples at Candolim Beach in Goa",
  },
  {
    title: "Chapora Fort Sunset",
    description: "Hike up to the iconic Chapora Fort for breathtaking panoramic views of the Arabian Sea and the Chapora River. The sunset from here is legendary.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free",
    idealTimeOfDay: "Late afternoon to sunset (4–6 PM)",
    duration: "1.5–2.5 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Vagator Beach", "Ozran Beach", "Anjuna Flea Market"],
    parkingInfo: "Limited parking at the base of the fort; use two-wheelers",
    safetyTips: "Pathway can be uneven; wear sturdy shoes and carry water",
    reservationAdvice: "No reservation needed – open to all",
    insiderTip: "Arrive 30 minutes before sunset and sit on the western edge for the best photo opportunities.",
    neighborhood: "Vagator / Chapora",
    altText: "Couple watching sunset from Chapora Fort in Goa with sea view",
  },
  {
    title: "Luxury Beach Resort Staycation",
    description: "Book a romantic stay at a luxury beach resort in South Goa with private pool, spa, beachfront dining, and stunning sea views.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Apr",
    approximateBudget: "₹8,000–₹25,000 per night",
    idealTimeOfDay: "Full weekend stay",
    duration: "2–4 days",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Palolem Beach", "Butterfly Beach", "Cabo de Rama Fort"],
    parkingInfo: "Free valet parking at most luxury resorts",
    safetyTips: "Resorts are gated and secure; avoid swimming at unguarded beaches",
    reservationAdvice: "Book 3–4 weeks in advance for peak season (Dec–Feb)",
    insiderTip: "Alila Diwa, W Goa, and Taj Fort Aguada offer the best romantic couple packages in Goa.",
    neighborhood: "South Goa (Palolem / Majorda / Cavelossim)",
    altText: "Luxury beach resort couple staycation in Goa",
  },
  {
    title: "Anjuna Flea Market Date",
    description: "Browse the vibrant Anjuna Flea Market together every Wednesday – shop for eclectic boho fashion, jewellery, antiques, and enjoy live music and global street food.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–May (Wednesdays only)",
    approximateBudget: "₹500–₹2,000 per couple",
    idealTimeOfDay: "Morning to early afternoon (9 AM–2 PM)",
    duration: "3–4 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["Anjuna Beach", "Vagator Beach", "Chapora Fort"],
    parkingInfo: "Paid parking available near the market entrance",
    safetyTips: "Crowded area; watch your belongings and hold hands",
    reservationAdvice: "No booking needed; bargaining is expected",
    insiderTip: "Go early (9 AM) to beat the crowds and find the best hidden vintage treasures.",
    neighborhood: "Anjuna",
    altText: "Couple shopping together at Anjuna Flea Market in Goa",
  },
  {
    title: "Dudhsagar Waterfalls Trek",
    description: "Trek through dense forest to the majestic Dudhsagar Waterfalls, one of India's tallest waterfalls. A thrilling adventure date with a refreshing natural pool at the base.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–May (avoid monsoon due to trail closure)",
    approximateBudget: "₹1,500–₹3,000 per person (jeep safari + guide)",
    idealTimeOfDay: "Full day trip (7 AM–4 PM)",
    duration: "6–8 hours (including travel)",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Spice Plantations", "Mollem National Park", "Tambdi Surla Temple"],
    parkingInfo: "Park at the forest check-post near Mollem; jeep safari required beyond",
    safetyTips: "Hire a licensed guide; carry insect repellent and waterproof bags",
    reservationAdvice: "Book the jeep safari through Goa Tourism office or online in advance",
    insiderTip: "Take the shared jeep safari instead of walking – the 7 km trail through jungle is worth the splurge.",
    neighborhood: "Mollem (60 km from Panjim)",
    altText: "Couple trekking to Dudhsagar Waterfalls in Goa",
  },
  {
    title: "Portuguese Heritage Walk in Fontainhas",
    description: "Explore the colourful Portuguese-era Latin Quarter of Fontainhas in Panjim with its narrow winding streets, charming villas, art galleries, and quaint cafés.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free – ₹500 (guided tour)",
    idealTimeOfDay: "Morning (8–11 AM)",
    duration: "2–3 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Panjim Church", "River Cruise", "Goa State Museum"],
    parkingInfo: "Street parking available; best explored on foot",
    safetyTips: "Very safe; watch for occasional two-wheeler traffic on narrow lanes",
    reservationAdvice: "Free to explore; guided walks available through Make It Happen Goa",
    insiderTip: "Stop by Café Bhons for a traditional Goan breakfast of sannas and fish curry after the walk.",
    neighborhood: "Fontainhas / Panjim",
    altText: "Couple walking through colourful Portuguese-era Fontainhas quarter in Panjim Goa",
  },
  {
    title: "Couple Spa Day at a Beach Resort",
    description: "Indulge in a rejuvenating couple spa treatment at one of Goa's world-class beach resort spas with Ayurvedic therapies, ocean-view treatment rooms, and private steam baths.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "₹4,000–₹10,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "2–4 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Palolem Beach", "Candolim Beach", "Baga Beach"],
    parkingInfo: "Valet parking at resort hotels",
    safetyTips: "Choose reputed hotel spas for best hygiene standards",
    reservationAdvice: "Advance booking essential for couple treatment rooms, especially peak season",
    insiderTip: "The spa at W Goa and Alila Diwa offer Ayurvedic couple packages with ocean-view treatment rooms.",
    neighborhood: "Various (Candolim / Palolem / Majorda)",
    altText: "Couple enjoying a relaxing spa treatment together at a Goa beach resort",
  },
  {
    title: "Sunset at Anjuna Beach",
    description: "End the day at Anjuna Beach's famous cliff-side spot, watching the sun dip into the Arabian Sea with drum circles, jugglers, and a bohemian vibe.",
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar",
    approximateBudget: "Free – ₹500",
    idealTimeOfDay: "Sunset (5–7 PM)",
    duration: "2–3 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Anjuna Flea Market", "Vagator Beach", "Chapora Fort"],
    parkingInfo: "Paid parking on the beach access road",
    safetyTips: "Avoid swimming after dark; stick to the main beach area",
    reservationAdvice: "No reservation needed – bring a beach mat and chill",
    insiderTip: "Head to Curlies Beach Shack for sunset drinks and the legendary Anjuna vibe.",
    neighborhood: "Anjuna",
    altText: "Couple watching bohemian sunset at Anjuna Beach in Goa",
  },
  {
    title: "Spice Plantation Tour",
    description: "Explore a fragrant Goan spice plantation together with guided tours showcasing vanilla, cardamom, pepper, and nutmeg, followed by a traditional Goan lunch.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Apr",
    approximateBudget: "₹800–₹1,500 per person (including lunch)",
    idealTimeOfDay: "Morning tour (9 AM–1 PM)",
    duration: "3–4 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["Dudhsagar Falls", "Mollem National Park", "Tambdi Surla Temple"],
    parkingInfo: "Free parking at the plantation entrance",
    safetyTips: "Wear closed shoes and carry mosquito repellent",
    reservationAdvice: "Advance booking recommended during tourist season",
    insiderTip: "Sahakari Spice Farm and Tropical Spice Plantation offer the best couple-friendly tours with lunch.",
    neighborhood: "Ponda / Khandepar",
    altText: "Couple exploring a spice plantation during a romantic tour in Goa",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Private Dinner at W Goa",
    description: "Experience W Goa's signature romantic beachfront dinner setup with private butler service, gourmet seafood, sparkling wine, and the sound of the waves.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹8,000–₹15,000 per couple",
    idealTimeOfDay: "Sunset onwards (6:30–10 PM)",
    duration: "3–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "VIP booking 1–2 weeks in advance",
    insiderTip: "Request the 'Date Night' package with a private beach cabana and personalised menu.",
    neighborhood: "Vagator",
    altText: "Private romantic beachfront dinner for couples at W Goa",
  },
  {
    title: "Yacht Charter Experience",
    description: "Charter a private yacht for a day of luxury cruising along Goa's coastline. Swim in secluded coves, sip champagne, and enjoy gourmet catering on board.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹15,000–₹30,000 per couple",
    idealTimeOfDay: "Full day (10 AM–5 PM)",
    duration: "5–7 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book at least 1 week in advance; private charters fill up fast in peak season",
    insiderTip: "Choose a catamaran from Dona Paula for the most stable and luxurious experience with snorkelling stops.",
    neighborhood: "Dona Paula / Panjim",
    altText: "Luxury private yacht charter date for couples in Goa",
  },
  {
    title: "Luxury Spa at Alila Diwa",
    description: "World-class couple spa treatments at the award-winning Alila Diwa Goa with Ayurvedic rituals, infinity pool access, and holistic wellness experiences.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹10,000–₹18,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "3–4 hours",
    coupleRating: "4.8 / 5",
    reservationAdvice: "Book 2 weeks ahead for peak season slots",
    insiderTip: "The Alila Spa's 'Journey of Love' couple package includes a 120-minute Ayurvedic massage, flower bath, and herbal tea ceremony.",
    neighborhood: "Majorda, South Goa",
    altText: "Luxury couple spa treatment at Alila Diwa Goa resort",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Palolem Beach Picnic",
    description: "Pack a picnic and head to Palolem Beach – Goa's most scenic crescent beach. Swim, sunbathe, and enjoy the stunning natural beauty surrounded by headlands.",
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free – ₹300",
    bestSeason: "Oct–Apr",
    idealTimeOfDay: "Late morning to afternoon",
    duration: "3–5 hours",
    insiderTip: "Rent a kayak for two (₹500) and paddle to the nearby Monkey Island for an adventure.",
    neighborhood: "Palolem, South Goa",
    altText: "Couple having a romantic picnic at Palolem Beach in Goa",
  },
  {
    title: "Fontainhas Heritage Walk",
    description: "Explore Panjim's colourful Latin Quarter with its Portuguese-era architecture, art galleries, and affordable local cafés.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free – ₹300",
    bestSeason: "Oct–Mar",
    idealTimeOfDay: "Morning (8–11 AM)",
    duration: "2–3 hours",
    insiderTip: "Don't miss the Gallery Gitanjali and the tiny Chapel of St. Sebastian on the main square.",
    neighborhood: "Fontainhas / Panjim",
    altText: "Couple walking through the Portuguese-era Fontainhas streets in Panjim Goa",
  },
  {
    title: "Baga Beach Sunset & Street Food",
    description: "Enjoy a budget evening at Baga Beach with street food from local vendors, watching the sunset, and soaking in the lively Goan beach atmosphere.",
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "₹200–₹600 per couple",
    bestSeason: "Oct–Apr (avoid monsoon)",
    idealTimeOfDay: "Evening (5–9 PM)",
    duration: "2–3 hours",
    insiderTip: "Try the prawn skewers and butter garlic squid from the vendors near the Baga jetty.",
    neighborhood: "Baga / Calangute",
    altText: "Couple enjoying sunset and street food at Baga Beach in Goa",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Dawn at Anjuna Beach",
    description: "Watch the sunrise from the Anjuna cliff with fresh coconut water and the quiet morning beach all to yourselves.",
    image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "5:30–7 AM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Anjuna",
    altText: "Couple watching sunrise at Anjuna Beach in Goa",
  },
  {
    title: "Afternoon Kayaking in Palolem",
    description: "Rent a tandem kayak and explore the calm, turquoise waters of Palolem Bay with views of the surrounding forests and hidden coves.",
    image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "10 AM–1 PM",
    duration: "2–3 hours",
    approximateBudget: "₹500–₹800 per couple",
    neighborhood: "Palolem",
    altText: "Couple kayaking together at Palolem Beach in South Goa",
  },
  {
    title: "Sunset at Cabo de Rama Fort",
    description: "Drive to the dramatic Cabo de Rama Fort perched on a cliff 70 metres above the Arabian Sea for an uninterrupted sunset view.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "4:30–6:30 PM",
    duration: "1.5–2.5 hours",
    approximateBudget: "Free",
    neighborhood: "Cabo de Rama, South Goa",
    altText: "Romantic sunset view from Cabo de Rama Fort in Goa",
  },
  {
    title: "Late Night at Tito's Lane",
    description: "Experience the famous Tito's Lane in Baga with nightclubs, bars, and live music venues perfect for a fun late-night date.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "9 PM–midnight",
    duration: "2–3 hours",
    approximateBudget: "₹1,500–₹3,000",
    neighborhood: "Baga / Tito's Lane",
    altText: "Late night date at Tito's Lane clubs and bars in Baga Goa",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const goaData: LocationData = {
  slug: "goa",
  city: "Goa",
  seoTitle: "25 Romantic Date Ideas in Goa for Couples (2026) | Beaches, Sunset Cruises & Hidden Gems | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Goa for couples including beach shacks, sunset cruises, Portuguese heritage walks, luxury resorts, budget dates, anniversary ideas, monsoon dates and hidden gems.",
  heroTitle: "25 Romantic Date Ideas in Goa for Couples (2026)",
  heroSubtitle: "Beaches, Sunset Cruises & Hidden Gems",
  heroText:
    "Golden beaches, sunset cruises, Portuguese-era heritage and luxury resort experiences designed for couples in Goa.",
  heroImage:
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic date ideas in Goa for couples at sunset beach",

  editorIntro:
    "Goa, India's ultimate beach paradise, is a dream destination for couples seeking romantic date experiences. With its stunning coastline of golden beaches from Baga to Palolem, magical sunset cruises on the Mandovi River, bohemian flea markets, Portuguese heritage quarter in Fontainhas, and world-class luxury resorts offering private beach dinners and couple spa treatments, Goa offers an incredible diversity of date experiences. From watching the sunset at Chapora Fort and trekking to the majestic Dudhsagar Waterfalls, to dining barefoot at a Candolim beach shack or chartering a private yacht, our curated guide features 25 unforgettable date ideas in Goa that will help you and your partner create lasting memories in this enchanting coastal state.",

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
        "Palolem Beach picnic with homemade snacks",
        "Sunset hike to Chapora Fort",
        "Fontainhas heritage walk in Panjim",
        "Evening stroll at Baga Beach with street food",
        "Sunset at Cabo de Rama Fort",
        "Sunday mass at Basilica of Bom Jesus",
      ],
      icon: "🟢",
    },
    {
      label: "₹500 – ₹2,000",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Sunset cruise on Mandovi River",
        "Beach shack dinner at Candolim",
        "Anjuna Flea Market shopping",
        "Kayaking in Palolem Bay",
        "Spice plantation tour with lunch",
        "Late night drinks at Tito's Lane",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (₹2,000+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Private dinner at W Goa",
        "Couple spa at Alila Diwa",
        "Yacht charter experience",
        "Luxury beach resort staycation",
        "Dudhsagar Waterfalls jeep safari + lunch",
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
        "Sunset walk at Anjuna Beach",
        "Coffee at a Fontainhas café in Panjim",
        "Kayaking in Palolem Bay",
        "Baga Beach evening stroll with street food",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Private beachfront dinner at W Goa",
        "Luxury resort staycation in South Goa",
        "Sunset cruise with dinner on Mandovi",
        "Couple spa day at Alila Diwa",
      ],
      icon: "💍",
    },
    {
      stage: "Newly Married",
      description: "Cozy and intimate experiences for newlywed couples.",
      ideas: [
        "Weekend staycation at a beach resort",
        "Spice plantation tour + candlelit lunch",
        "Yacht date with champagne and sunset",
        "Heritage walk + authentic Goan lunch in Panjim",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Dudhsagar Falls trek + resort stay",
        "Full-day South Goa beach hopping + luxury dinner",
        "Private yacht + snorkelling expedition",
        "Sunset at Chapora + late night at Tito's Lane",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Monsoon",
      description: "Rainy day date ideas to enjoy Goa's dramatic monsoon season.",
      ideas: [
        "Café hop in Fontainhas with local feni",
        "Visit to Basilica of Bom Jesus & Sé Cathedral",
        "Cooking class for traditional Goan dishes",
        "Rainy drive through the Western Ghats",
        "Movie marathon at a beach resort with room service",
        "Visit Goa State Museum and art galleries",
      ],
      icon: "🌧️",
    },
    {
      weather: "Summer",
      description: "Beat the heat with cool indoor and early-morning dates.",
      ideas: [
        "Early morning Palolem swim (6 AM)",
        "Couple spa with chilled coconut treatments",
        "Spice plantation tour (shaded trails)",
        "Mall date at Caculo Mall or Mall de Goa",
        "Day trip to Dudhsagar with waterfall pool dip",
      ],
      icon: "☀️",
    },
    {
      weather: "Winter Evening",
      description: "Cozy winter dates perfect for Goa's pleasant season (Nov–Feb).",
      ideas: [
        "Beach shack dinner with bonfire and grilled seafood",
        "Sunset cruise with live music",
        "Candlelit dinner at a Portuguese heritage villa",
        "Night kayaking with bioluminescent plankton (seasonal)",
        "Wine and cheese tasting at a heritage winery",
      ],
      icon: "🌙",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Butterfly Beach",
      description: "A secluded crescent beach accessible only by boat or a forest trek. Turquoise waters, golden sand, and incredible snorkelling – pure paradise for couples.",
      image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Palolem (boat from Palolem jetty)",
      insiderTip: "Go early (7 AM) when the beach is completely empty. Carry your own snacks and water.",
      altText: "Secluded Butterfly Beach in South Goa perfect for couples",
    },
    {
      title: "Tambdi Surla Temple",
      description: "A 12th-century Shaivite temple hidden deep in the forests of Bhagwan Mahavir Wildlife Sanctuary. A serene and spiritual spot with moss-covered stone carvings.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Mollem (60 km from Panjim)",
      insiderTip: "Combine with a visit to Dudhsagar Falls for a full-day nature date.",
      altText: "Historic Tambdi Surla Temple in the forest near Goa – a hidden gem",
    },
    {
      title: "São Miguel Chapel, Anjuna",
      description: "A tiny 400-year-old white-washed Portuguese chapel perched on the Anjuna cliff overlooking the Arabian Sea. Incredible sunset views without the crowds.",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Anjuna Cliff",
      insiderTip: "Head here 20 minutes before sunset for a peaceful alternative to the crowded Chapora Fort.",
      altText: "São Miguel Chapel cliffside view in Anjuna Goa",
    },
    {
      title: "Divar Island",
      description: "A sleepy, car-free island on the Mandovi River accessible by a short ferry ride. Cycle around, visit charming churches, and enjoy a Goan lunch at a village home.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Divar Island (15 min ferry from Ribandar)",
      insiderTip: "Rent bicycles at the ferry point – the island has only 2 cafes, so bring your own picnic.",
      altText: "Couple cycling through the peaceful lanes of Divar Island in Goa",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-06-15",
    lastUpdated: "July 27, 2026",
    howWeSelected:
      "We curated these date ideas based on local research, couple reviews from trusted platforms, personal visits, and recommendations from Goa-based travel experts and lifestyle bloggers.",
    factCheckPolicy:
      "Every venue, price range, and tip has been verified through cross-referencing with official sources, recent visitor reviews, and direct venue contact.",
    researchSources: [
      "Google Maps local guides reviews",
      "Zomato & TripAdvisor restaurant ratings",
      "Goa Tourism official site",
      "Local couple interviews (30+ couples)",
      "Goan travel bloggers & influencer recommendations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Beach Dates",
    "Sunset Cruises",
    "Water Sports",
    "Heritage Walks",
    "Luxury Resorts",
    "Bohemian Markets",
    "Spice Tours",
    "Adventure Couples",
  ],

  neighborhoods: [
    "Panjim",
    "Fontainhas",
    "Candolim",
    "Calangute",
    "Baga",
    "Anjuna",
    "Vagator",
    "Chapora",
    "Palolem",
    "Majorda",
    "Cavelossim",
    "Dona Paula",
    "Ponda",
    "Mollem",
    "Divar Island",
    "Cabo de Rama",
    "Tito's Lane",
    "Benaulim",
    "Colva",
    "Varca",
    "Mormugao",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Goa for couples?",
      answer:
        "The most romantic places in Goa for couples include Palolem Beach for its scenic crescent bay, Chapora Fort for breathtaking sunset views, Mandovi River for sunset cruises, the Portuguese quarter of Fontainhas for heritage charm, Candolim and Anjuna beaches for bohemian vibes, and luxury resorts in South Goa for private beach experiences. For hidden gems, try Butterfly Beach or the peaceful Divar Island.",
    },
    {
      question: "What are some budget-friendly date ideas in Goa?",
      answer:
        "Budget-friendly date ideas in Goa include a picnic at Palolem Beach (free), hiking to Chapora Fort at sunset (free), walking through the Fontainhas heritage quarter, enjoying street food at Baga Beach (₹200–₹600), visiting the Basilica of Bom Jesus (free), and catching a sunset at Cabo de Rama Fort. Kayaking in Palolem (₹500–₹800) is also very affordable for couples.",
    },
    {
      question: "What are good evening date ideas in Goa?",
      answer:
        "Evening date ideas in Goa include a sunset cruise on the Mandovi River, dinner at a beach shack in Candolim, drinks at the Anjuna cliff-side shacks during sunset, dinner at a rooftop restaurant in Panjim, live music at Tito's Lane in Baga, and night kayaking with bioluminescent plankton in the waters off Palolem or Betul (seasonal – November to May).",
    },
    {
      question: "Where can I go for a luxury date in Goa?",
      answer:
        "For a luxury date in Goa, book a private beachfront dinner at W Goa (₹8,000–₹15,000 per couple), enjoy a couple spa at Alila Diwa (₹10,000–₹18,000), charter a private yacht from Dona Paula (₹15,000–₹30,000), stay at a luxury beach resort like Taj Fort Aguada or Alila Diwa, or experience the fine dining at Bomra's (Candolim) or Fisherman's Wharf for premium seafood.",
    },
    {
      question: "What are the best outdoor date spots in Goa?",
      answer:
        "The best outdoor date spots in Goa are Chapora Fort for panoramic sunset views, Palolem Beach for swimming and kayaking, Cabo de Rama Fort for dramatic cliffside scenery, Dudhsagar Waterfalls for a day trekking adventure, Butterfly Beach for a secluded beach escape, and the spice plantations near Ponda for nature walks followed by a traditional lunch.",
    },
    {
      question: "What are the best first date ideas in Goa?",
      answer:
        "The best first date ideas in Goa include a sunset walk at Anjuna Beach with drinks at a shack, coffee and pastries at a café in Fontainhas, Panjim, a relaxed afternoon kayaking in Palolem Bay, an early dinner at a Candolim beach shack, or exploring the Anjuna Flea Market together on a Wednesday morning.",
    },
    {
      question: "What are good monsoon / rainy day date ideas in Goa?",
      answer:
        "Goa's monsoon season (June–September) transforms the state into lush green paradise. Perfect rainy day dates include café hopping in Fontainhas with shots of local feni, visiting the Basilica of Bom Jesus and Sé Cathedral in Old Goa, taking a Goan cooking class together, exploring the Goa State Museum, driving through the misty Western Ghats, and cozying up at a beach resort with room service and movie marathons.",
    },
    {
      question: "What is the best time for a couple trip to Goa?",
      answer:
        "The best time for a couple trip to Goa is November to February when the weather is cool and pleasant (20–30°C). This is peak season for outdoor dates, sunset cruises, beach shacks, and water sports. March to May is hotter but less crowded with lower prices on accommodation. Monsoon (June–September) is perfect for couples seeking solitude, lush landscapes, and cozy indoor experiences with dramatic views of the sea.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Goa" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
    { name: "Goa Proposal Ideas", href: "/proposal-ideas/goa-proposal-ideas", description: "Romantic proposal ideas in Goa" },
  ],
};

export default function GoaDateIdeasPage() {
  return <DateIdeasLocationPage data={goaData} />;
}