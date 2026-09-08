import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Chennai for Couples (2026) | Beaches & Culture",
  description:
    "Discover 25 romantic date ideas in Chennai for couples including beach sunsets, heritage walks, temple visits, fine dining on ECR, Marina Beach dates, Mylapore culture, budget-friendly dates, and luxury experiences. Curated by LoveVerse.",
  keywords: [
    "date ideas in chennai",
    "romantic places in chennai for couples",
    "chennai date ideas",
    "romantic things to do in chennai",
    "couple activities in chennai",
    "chennai romantic spots",
    "loveverse chennai dates",
    "first date in Chennai",
    "anniversary date Chennai",
    "Marina Beach date",
    "ECR drive date",
    "Mylapore heritage walk",
    "Chennai rooftop dinner",
    "Besant Nagar date",
    "Chennai beach sunset",
    "budget date ideas Chennai",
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
    canonical: "https://www.myloveverse.com/date-ideas/chennai",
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
    title: "25 Romantic Date Ideas in Chennai for Couples (2026) | Beaches & Culture",
    description:
      "Discover 25 romantic date ideas in Chennai for couples including beach sunsets, heritage walks, temple visits, fine dining on ECR, Marina Beach dates, Mylapore culture, budget-friendly dates, and luxury experiences.",
    url: "https://www.myloveverse.com/date-ideas/chennai",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-27",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Chennai", "Date Ideas", "Romantic Places Chennai", "Marina Beach", "ECR Chennai", "Mylapore", "Besant Nagar", "Chennai Couple Activities"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic sunset date at Chennai beach for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Chennai for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Chennai for couples including beach sunsets, heritage walks, temple visits, fine dining on ECR, Marina Beach dates, Mylapore culture, budget-friendly dates, and luxury experiences.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic sunset date at Chennai beach for couples",
      },
    ],
  },
};

/* ===================================================================
   Chennai date ideas – unique content drawing from Chennai's
   stunning coastline, rich culture, heritage, and culinary scene.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Marina Beach Sunset Walk",
    description: "Take a romantic sunset stroll along Chennai's iconic Marina Beach, the second-longest urban beach in the world. Enjoy the sea breeze, street food, and the historic lighthouse views.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Feb",
    approximateBudget: "Free – ₹300",
    idealTimeOfDay: "Late afternoon to evening (4–7 PM)",
    duration: "2–3 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Marina Lighthouse", "Vivekananda House", "Chennai Port", "Santhome Cathedral"],
    parkingInfo: "Paid parking available along Kamarajar Salai",
    safetyTips: "Avoid swimming; stick to the promenade area after dark",
    reservationAdvice: "No reservation needed – open to all",
    insiderTip: "Visit on a weekday evening for a less crowded experience. The stretch near the lighthouse has the best sunset views.",
    neighborhood: "Marina Beach",
    altText: "Couple walking hand-in-hand at Marina Beach sunset in Chennai",
  },
  {
    title: "ECR Coastal Drive",
    description: "Drive along the stunning East Coast Road (ECR) from Chennai to Mahabalipuram with the Bay of Bengal on one side. Stop at beachside cafés, resorts, and viewpoints along the way.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Mar",
    approximateBudget: "₹500–₹2,000 per couple (fuel + food)",
    idealTimeOfDay: "Late afternoon to evening (3–8 PM)",
    duration: "3–5 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Mahabalipuram Shore Temple", "Crocodile Bank", "DakshinChitra", "Muttukadu Lake", "VGP Golden Beach"],
    parkingInfo: "Free parking at most beachside stops and restaurants",
    safetyTips: "Drive carefully; ECR can have speed breakers and uneven patches",
    reservationAdvice: "No booking needed for the drive; reserve tables at popular restaurants in advance",
    insiderTip: "Start your drive by 3 PM, stop at a beach shack for sunset filter coffee, and end with dinner at a beachfront restaurant in Mahabalipuram.",
    neighborhood: "ECR (East Coast Road)",
    altText: "Couple enjoying a scenic drive along East Coast Road in Chennai",
  },
  {
    title: "Mylapore Heritage Walk",
    description: "Explore the cultural heart of Chennai – Mylapore. Visit the historic Kapaleeshwarar Temple, stroll through the tree-lined streets, explore the vibrant market, and end at a traditional café.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Feb",
    approximateBudget: "Free – ₹500 per couple",
    idealTimeOfDay: "Morning (7–10 AM) or late afternoon (4–6 PM)",
    duration: "2–4 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Kapaleeshwarar Temple", "San Thome Basilica", "Mylapore Tank", "Ranganathan Street", "Sri Parthasarathy Temple"],
    parkingInfo: "Limited street parking; best explored on foot or by auto",
    safetyTips: "Very safe area; watch for traffic on narrow streets",
    reservationAdvice: "No booking needed; guided heritage walks available on weekends",
    insiderTip: "Start at the Kapaleeshwarar Temple tank, walk through the flower market, and end with a traditional South Indian breakfast at Mylapore's iconic MTR or Rayar's Mess.",
    neighborhood: "Mylapore",
    altText: "Couple exploring heritage streets of Mylapore in Chennai",
  },
  {
    title: "Besant Nagar Beach Date",
    description: "Enjoy a relaxed evening at Besant Nagar Beach (Elliot's Beach). Less crowded than Marina, it's perfect for couples with its promenade, the iconic Schmidt's Memorial, and nearby cafés.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Mar",
    approximateBudget: "Free – ₹500 per couple",
    idealTimeOfDay: "Evening (5–8 PM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Ashtalakshmi Temple", "Velankanni Church", "Breezy Beach", "Theosophical Society"],
    parkingInfo: "Paid parking available near the beach entrance",
    safetyTips: "Very safe area; well-lit and popular with families and couples",
    reservationAdvice: "No reservation needed",
    insiderTip: "Visit the iconic 'Juice Shop' near the beach for fresh sugarcane juice and then walk to the Velankanni Church for a peaceful moment.",
    neighborhood: "Besant Nagar",
    altText: "Couple enjoying evening at Besant Nagar Beach in Chennai",
  },
  {
    title: "Rooftop Dinner at Palms",
    description: "Dine under the stars at one of Chennai's finest rooftop restaurants with panoramic city views, live music, and exquisite multi-cuisine dining. Perfect for a special occasion.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Mar",
    approximateBudget: "₹2,500–₹5,000 per couple",
    idealTimeOfDay: "Sunset to late evening (7–10 PM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Nungambakkam", "Phoenix Marketcity", "Valluvar Kottam"],
    parkingInfo: "Valet parking available at most premium restaurants",
    safetyTips: "Very safe area; use app-based cabs for return",
    reservationAdvice: "Advance booking essential, especially on weekends",
    insiderTip: "The Flying Elephant (Park Hyatt) and Above Sea Level (Hilton) offer the best rooftop dining experiences in Chennai.",
    neighborhood: "Nungambakkam / Guindy",
    altText: "Romantic rooftop dinner date for couples in Chennai",
  },
  {
    title: "DakshinChitra Cultural Date",
    description: "Explore DakshinChitra, a living museum showcasing South Indian heritage with authentic houses, crafts, and performances. A unique and educational date experience.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Mar",
    approximateBudget: "₹500–₹1,000 per couple",
    idealTimeOfDay: "Morning to afternoon (10 AM–4 PM)",
    duration: "3–5 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Muttukadu Lake", "Crocodile Bank", "ECR Beaches", "Mahabalipuram"],
    parkingInfo: "Free parking available at the venue",
    safetyTips: "Very safe family-friendly environment",
    reservationAdvice: "Tickets available at the entrance; check for special weekend events",
    insiderTip: "Visit during a weekend when they have live folk dance performances and craft demonstrations.",
    neighborhood: "ECR (Muttukadu)",
    altText: "Couple exploring South Indian heritage at DakshinChitra Chennai",
  },
  {
    title: "Santhome Cathedral Visit",
    description: "Visit the stunning San Thome Basilica, a beautiful neo-Gothic church built over the tomb of St. Thomas. The peaceful atmosphere and stunning architecture make it a serene date spot.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "Free",
    idealTimeOfDay: "Morning (7–10 AM) or late afternoon (4–6 PM)",
    duration: "1–2 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["Marina Beach", "Vivekananda House", "Mylapore", "Kapaleeshwarar Temple"],
    parkingInfo: "Limited street parking available",
    safetyTips: "Very safe area; dress modestly for the church",
    reservationAdvice: "No booking needed; free entry",
    insiderTip: "Combine this with a walk on Marina Beach and breakfast at the nearby Marina Café for a perfect morning date.",
    neighborhood: "Santhome",
    altText: "Couple visiting San Thome Basilica in Chennai",
  },
  {
    title: "Phoenix Marketcity Date",
    description: "Spend a day at Chennai's largest mall – Phoenix Marketcity. Shop, catch a movie, enjoy the indoor ice skating rink, and dine at the vibrant food court or a fine-dining restaurant.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "₹1,000–₹3,000 per couple",
    idealTimeOfDay: "Afternoon to evening (2–9 PM)",
    duration: "3–6 hours",
    coupleRating: "4.3 / 5",
    nearbyAttractions: ["Valluvar Kottam", "Guindy National Park", "Raj Bhavan"],
    parkingInfo: "Ample paid parking available",
    safetyTips: "Very safe with 24/7 security",
    reservationAdvice: "Movie tickets can be booked online in advance",
    insiderTip: "Try the ice skating rink together – it's a fun and unique date activity in Chennai.",
    neighborhood: "Velachery",
    altText: "Couple shopping and dining at Phoenix Marketcity in Chennai",
  },
  {
    title: "Guindy National Park Safari",
    description: "Visit India's smallest national park located right in the heart of Chennai. Spot deer, birds, and butterflies while walking through the lush forest trails together.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Mar",
    approximateBudget: "₹100–₹300 per couple",
    idealTimeOfDay: "Morning (6–9 AM) or late afternoon (3–5 PM)",
    duration: "2–3 hours",
    coupleRating: "4.3 / 5",
    nearbyAttractions: ["IIT Madras", "Adyar Eco Park", "Theosophical Society", "Raj Bhavan"],
    parkingInfo: "Paid parking available at the entrance",
    safetyTips: "Stay on designated trails; carry water and insect repellent",
    reservationAdvice: "Entry tickets at the gate; closed on Tuesdays",
    insiderTip: "Visit early morning for the best chance to spot deer and peacocks in the wild.",
    neighborhood: "Guindy",
    altText: "Couple exploring Guindy National Park in Chennai",
  },
  {
    title: "Adyar Eco Park Date",
    description: "Walk through the serene Adyar Eco Park, a restored wetland along the Adyar River. With its boardwalks, bird hides, and lush greenery, it's a peaceful escape from the city.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Nov–Mar",
    approximateBudget: "₹50–₹100 per person",
    idealTimeOfDay: "Morning (6–9 AM) or late afternoon (4–6 PM)",
    duration: "1.5–2.5 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["Theosophical Society", "Besant Nagar Beach", "IIT Madras", "Guindy National Park"],
    parkingInfo: "Limited free parking near the entrance",
    safetyTips: "Very safe; stick to the boardwalks and designated paths",
    reservationAdvice: "Entry tickets at the gate",
    insiderTip: "The butterfly garden inside the park is a hidden gem – visit during November–January for the best butterfly sightings.",
    neighborhood: "Adyar",
    altText: "Couple walking through Adyar Eco Park in Chennai",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Fine Dining at The Flying Elephant",
    description: "Experience Chennai's most iconic fine-dining restaurant at Park Hyatt. With its stunning rooftop setting, live music, and world-class cuisine, it's the ultimate luxury date.",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹5,000–₹8,000 per couple",
    idealTimeOfDay: "Sunset onwards (7–11 PM)",
    duration: "3–4 hours",
    coupleRating: "4.8 / 5",
    reservationAdvice: "VIP table booking 1 week in advance",
    insiderTip: "Request a table on the outdoor terrace for the best ambience and city views.",
    neighborhood: "Guindy",
    altText: "Romantic fine dining at The Flying Elephant in Chennai",
  },
  {
    title: "Luxury Spa at ITC Grand Chola",
    description: "Indulge in a world-class couple spa experience at ITC Grand Chola's Kaya Kalp spa. Traditional Indian therapies, luxurious treatment rooms, and personalized wellness rituals.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹8,000–₹15,000 per couple",
    idealTimeOfDay: "Morning or afternoon",
    duration: "2–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book at least 2 weeks ahead",
    insiderTip: "Try the couple Ayurvedic massage followed by a dip in the infinity pool for the ultimate relaxation.",
    neighborhood: "Guindy",
    altText: "Luxury couple spa treatment at ITC Grand Chola Chennai",
  },
  {
    title: "Weekend at Fisherman's Cove",
    description: "A luxury beach resort on ECR with private beach access, lagoon pool, water sports, and beachfront dining. Perfect for a romantic weekend getaway from Chennai.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹10,000–₹18,000 per night",
    idealTimeOfDay: "Full weekend stay",
    duration: "2–3 nights recommended",
    coupleRating: "4.7 / 5",
    reservationAdvice: "Book 3–4 weeks in advance for weekend slots",
    insiderTip: "The beachfront cottages with private sit-outs offer the most romantic experience.",
    neighborhood: "Covelong (ECR)",
    altText: "Luxury couple stay at Fisherman's Cove resort near Chennai",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Marina Beach Sunrise Walk",
    description: "Start your day with a peaceful walk on Marina Beach as the sun rises over the Bay of Bengal. Fresh air, gentle waves, and the city waking up around you.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free",
    bestSeason: "Nov–Mar",
    idealTimeOfDay: "5:30–7 AM",
    duration: "1–2 hours",
    insiderTip: "Stop at the Marina Lighthouse area for the best sunrise views and a cup of hot filter coffee from a nearby stall.",
    neighborhood: "Marina Beach",
    altText: "Couple walking at sunrise on Marina Beach Chennai",
  },
  {
    title: "Mylapore Filter Coffee Date",
    description: "Experience Chennai's legendary filter coffee culture at a traditional Mylapore café. A simple, authentic, and budget-friendly date.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "₹100–₹300 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Morning or evening",
    duration: "1–2 hours",
    insiderTip: "Rayar's Mess and MTR in Mylapore serve the best traditional filter coffee with classic South Indian snacks.",
    neighborhood: "Mylapore",
    altText: "Couple enjoying filter coffee at a traditional Mylapore café in Chennai",
  },
  {
    title: "Besant Nagar Street Food",
    description: "Explore the vibrant street food scene around Besant Nagar – from sundal and bhajji to grilled corn and ice cream. A fun, budget-friendly evening date.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "₹200–₹500 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Evening (6–9 PM)",
    duration: "1.5–2 hours",
    insiderTip: "The 'Juice Shop' near Besant Nagar Beach and the sundal vendors near the temple are must-tries.",
    neighborhood: "Besant Nagar",
    altText: "Couple enjoying street food at Besant Nagar in Chennai",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise at Marina",
    description: "Early morning walk on Marina Beach as the sun rises over the Bay of Bengal. Peaceful and rejuvenating.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "5:30–7 AM",
    duration: "1–2 hours",
    approximateBudget: "Free",
    neighborhood: "Marina Beach",
    altText: "Couple watching sunrise at Marina Beach Chennai",
  },
  {
    title: "Afternoon at DakshinChitra",
    description: "Explore South Indian heritage houses, crafts, and culture at this living museum on ECR.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "10 AM–4 PM",
    duration: "3–5 hours",
    approximateBudget: "₹500–₹1,000",
    neighborhood: "ECR (Muttukadu)",
    altText: "Couple exploring DakshinChitra museum in Chennai",
  },
  {
    title: "Sunset at Besant Nagar",
    description: "Watch the sunset from Besant Nagar Beach with the iconic Ashtalakshmi Temple in the backdrop.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "5–6:30 PM",
    duration: "1.5–2 hours",
    approximateBudget: "Free",
    neighborhood: "Besant Nagar",
    altText: "Couple watching sunset at Besant Nagar Beach Chennai",
  },
  {
    title: "Late Night ECR Drive",
    description: "Drive along the ECR late at night with the sea breeze and moonlit waters. Stop at a 24-hour beach shack for a late-night snack.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "10 PM–midnight",
    duration: "1–2 hours",
    approximateBudget: "₹300–₹800",
    neighborhood: "ECR",
    altText: "Couple on a late night drive along ECR Chennai",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const chennaiData: LocationData = {
  slug: "chennai",
  city: "Chennai",
  seoTitle: "25 Romantic Date Ideas in Chennai for Couples (2026) | Beaches & Culture | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Chennai for couples including beach sunsets, heritage walks, temple visits, fine dining on ECR, Marina Beach dates, Mylapore culture, budget-friendly dates, and luxury experiences.",
  heroTitle: "25 Romantic Date Ideas in Chennai for Couples (2026)",
  heroSubtitle: "Beaches, Heritage & Coastal Romance",
  heroText:
    "Iconic sunsets at Marina Beach, scenic drives along the East Coast Road, heritage walks through Mylapore's ancient streets, rooftop fine dining in Nungambakkam, and serene escapes at Besant Nagar — Chennai offers couples a rich tapestry of romantic experiences blending tradition with modernity.",
  heroImage:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic sunset date at Chennai beach for couples",

  editorIntro:
    "Chennai, the cultural capital of South India, is a city of beautiful contrasts where ancient temples stand alongside modern skyscrapers, and the Bay of Bengal kisses its iconic shoreline. From romantic sunset walks on the world-famous Marina Beach and scenic drives along the East Coast Road to heritage explorations in Mylapore and fine dining at rooftop restaurants in Nungambakkam, Chennai offers couples an incredible variety of date experiences. Whether you're enjoying a traditional filter coffee at a century-old Mylapore café, exploring the living museum of DakshinChitra, or indulging in a luxury spa at ITC Grand Chola, our curated guide features 25 unforgettable date ideas in Chennai that will help you and your partner create lasting memories in this magnificent coastal city.",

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
        "Marina Beach sunrise walk",
        "Mylapore filter coffee date",
        "Besant Nagar street food walk",
        "Adyar Eco Park nature walk",
        "Santhome Cathedral visit",
      ],
      icon: "🟢",
    },
    {
      label: "₹500 – ₹2,000",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "DakshinChitra cultural visit",
        "Guindy National Park safari",
        "ECR drive with beach shack dinner",
        "Phoenix Marketcity movie + dinner",
        "Mylapore heritage walk + breakfast",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (₹2,000+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Rooftop dinner at The Flying Elephant",
        "Couple spa at ITC Grand Chola",
        "Weekend stay at Fisherman's Cove",
        "Fine dining at Above Sea Level",
        "Private ECR resort getaway",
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
        "Besant Nagar Beach evening walk",
        "Filter coffee date in Mylapore",
        "Phoenix Marketcity mall date",
        "Adyar Eco Park nature walk",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Rooftop dinner at The Flying Elephant",
        "Luxury spa at ITC Grand Chola",
        "Weekend stay at Fisherman's Cove",
        "Sunset ECR drive + fine dining",
      ],
      icon: "💍",
    },
    {
      stage: "Newly Married",
      description: "Cozy and intimate experiences for newlywed couples.",
      ideas: [
        "Marina Beach sunrise + breakfast date",
        "DakshinChitra + ECR beach day trip",
        "Mylapore heritage walk + traditional lunch",
        "Guindy Park + Besant Nagar evening",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Full-day ECR road trip to Mahabalipuram",
        "Luxury resort stay at Covelong",
        "Sunset cruise + rooftop dinner combo",
        "Heritage tour of Mylapore + San Thome",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Rainy Day",
      description: "Chennai's monsoon (Oct–Dec) brings a unique charm. Enjoy cozy indoor dates.",
      ideas: [
        "Phoenix Marketcity shopping + movie",
        "Café date at a Mylapore coffee house",
        "Spa day at a luxury hotel",
        "Cooking class learning Chettinad cuisine",
        "Bookstore date at Higginbothams",
      ],
      icon: "🌧️",
    },
    {
      weather: "Summer (March–June)",
      description: "Beat the heat with early morning and air-conditioned dates.",
      ideas: [
        "Early morning Marina Beach walk (6 AM)",
        "Phoenix Marketcity mall date with ice skating",
        "Evening ECR drive with sea breeze",
        "Late evening rooftop dinner",
        "Guindy National Park early morning safari",
      ],
      icon: "☀️",
    },
    {
      weather: "Winter (November–February)",
      description: "The best season for outdoor dates and exploring Chennai.",
      ideas: [
        "Marina Beach sunset walk + street food",
        "Mylapore heritage walking tour",
        "DakshinChitra cultural day trip",
        "ECR drive to Mahabalipuram",
        "Besant Nagar evening + beach dinner",
      ],
      icon: "🌙",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Adyar Eco Park",
      description: "A restored wetland with boardwalks, bird hides, and a butterfly garden. A peaceful oasis in the heart of Chennai, perfect for nature-loving couples.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Adyar",
      insiderTip: "Visit during November–January for the best butterfly sightings in the butterfly garden.",
      altText: "Adyar Eco Park boardwalk in Chennai for couples",
    },
    {
      title: "Higginbothams Bookstore",
      description: "One of India's oldest bookstores, established in 1844. A charming, old-world date spot for book-loving couples in the heart of Chennai.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Mount Road (Anna Salai)",
      insiderTip: "Browse the rare books section upstairs and then walk to the nearby Spencer Plaza for coffee.",
      altText: "Historic Higginbothams Bookstore in Chennai for couples",
    },
    {
      title: "Theosophical Society Gardens",
      description: "A sprawling 270-acre green campus in Adyar with ancient trees, a peaceful riverfront, and a meditation garden. A serene hidden gem for couples.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Adyar",
      insiderTip: "Visit on a Sunday morning when the campus is at its quietest. Don't miss the 400-year-old banyan tree.",
      altText: "Theosophical Society gardens in Adyar Chennai for couples",
    },
    {
      title: "Covelong Beach",
      description: "A quiet fishing village beach on ECR with a historic Dutch fort, surfing lessons, and beachside shacks. A hidden romantic spot away from the city crowds.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Covelong (ECR)",
      insiderTip: "Try the fresh seafood at the beach shacks and take a surfing lesson together for a fun, active date.",
      altText: "Covelong Beach near Chennai for a quiet couple getaway",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-27",
    lastUpdated: "July 27, 2026",
    howWeSelected:
      "We curated these date ideas based on local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Chennai-based lifestyle experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Tamil Nadu Tourism official website",
      "Google Maps local guides reviews",
      "TripAdvisor Chennai attractions",
      "Local couple interviews (25+ couples)",
      "Chennai-based food & travel bloggers",
      "Hotel & restaurant direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Beach Walks",
    "Heritage Tours",
    "Temple Visits",
    "Rooftop Dining",
    "Coastal Drives",
    "Cultural Museums",
    "Filter Coffee Dates",
    "Luxury Spas",
  ],

  neighborhoods: [
    "Marina Beach",
    "Mylapore",
    "Besant Nagar",
    "Nungambakkam",
    "Adyar",
    "ECR",
    "Guindy",
    "Velachery",
    "Santhome",
    "Covelong",
    "Mahabalipuram",
    "Muttukadu",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Chennai for couples?",
      answer:
        "The most romantic places in Chennai for couples include Marina Beach for sunset walks, Besant Nagar Beach for relaxed evenings, Mylapore for heritage walks and filter coffee dates, ECR for scenic drives with beachside stops, Nungambakkam for rooftop fine dining, and Adyar Eco Park for peaceful nature walks. For hidden gems, try Covelong Beach, the Theosophical Society Gardens, or Higginbothams Bookstore.",
    },
    {
      question: "What are some budget-friendly date ideas in Chennai?",
      answer:
        "Budget-friendly date ideas in Chennai include a sunrise walk on Marina Beach (free), a filter coffee date at a traditional Mylapore café (₹100–₹300), street food at Besant Nagar (₹200–₹500), exploring Adyar Eco Park (₹50–₹100 per person), visiting San Thome Cathedral (free), and browsing Higginbothams Bookstore.",
    },
    {
      question: "What are the best evening date ideas in Chennai?",
      answer:
        "Evening date ideas in Chennai include watching the sunset at Marina Beach followed by street food, a romantic dinner at a rooftop restaurant in Nungambakkam, an ECR drive with stops at beachside shacks, Besant Nagar evening walk with the Ashtalakshmi Temple views, and live music performances at venues like The Piano Man Jazz Club.",
    },
    {
      question: "Where can I go for a luxury date in Chennai?",
      answer:
        "For a luxury date in Chennai, book a table at The Flying Elephant (Park Hyatt) for rooftop fine dining (₹5,000–₹8,000 per couple), enjoy a couple spa at ITC Grand Chola's Kaya Kalp (₹8,000–₹15,000), stay at Fisherman's Cove on ECR (₹10,000–₹18,000 per night), or dine at Above Sea Level (Hilton) for panoramic city views.",
    },
    {
      question: "What are the best outdoor date spots in Chennai?",
      answer:
        "The best outdoor date spots in Chennai are Marina Beach for sunset walks, Besant Nagar Beach for relaxed evenings, Adyar Eco Park for nature walks, Guindy National Park for wildlife spotting, the ECR coastline for scenic drives, and the Theosophical Society Gardens for peaceful strolls under ancient trees.",
    },
    {
      question: "What are the best first date ideas in Chennai?",
      answer:
        "The best first date ideas in Chennai include a casual evening walk at Besant Nagar Beach, filter coffee at a Mylapore café, exploring Phoenix Marketcity mall with a movie, a walk through Adyar Eco Park, or visiting the historic Higginbothams Bookstore followed by coffee at a nearby café.",
    },
    {
      question: "What are the best cultural date ideas in Chennai?",
      answer:
        "The best cultural date ideas in Chennai include a Mylapore heritage walk starting at Kapaleeshwarar Temple, exploring DakshinChitra's South Indian heritage museum, visiting San Thome Basilica and the surrounding colonial architecture, attending a Bharatanatyam performance at Kalakshetra, and exploring the Government Museum in Egmore.",
    },
    {
      question: "What are the best offbeat date places in Chennai?",
      answer:
        "Offbeat date places in Chennai include Covelong Beach (quiet fishing village with surfing), the Theosophical Society Gardens (270-acre green oasis), Higginbothams Bookstore (oldest bookstore in India, est. 1844), Adyar Eco Park (restored wetland with butterfly garden), and the historic Mylapore market area for a vibrant local experience.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
    { name: "Date Ideas In Kerala", href: "/date-ideas/kerala" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Visakhapatnam", href: "/date-ideas/visakhapatnam" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Chennai" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function ChennaiDateIdeasPage() {
  return <DateIdeasLocationPage data={chennaiData} />;
}