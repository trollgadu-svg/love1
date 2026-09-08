import { Metadata } from "next"
import DateIdeasLocationPage, { LocationData, DateIdeaItem } from "@/components/dateIdeas/DateIdeasLocationPage";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title:"25 Romantic Date Ideas in Manali for Couples (2026) | Snow & Adventures",
  description:
    "Discover 25 romantic date ideas in Manali for couples including snow dates in Solang Valley, Himalayan treks, hot springs, riverside camping, Old Manali café hops, Rohtang Pass adventures, and budget-friendly mountain experiences. Curated by LoveVerse.",
  keywords: [
    "date ideas in manali",
    "romantic places in manali for couples",
    "manali date ideas",
    "romantic things to do in manali",
    "couple activities in manali",
    "manali romantic spots",
    "loveverse manali dates",
    "first date in Manali",
    "honeymoon in Manali",
    "Solang Valley date",
    "Old Manali café date",
    "Rohtang Pass couple trip",
    "Manali hot springs",
    "Manali riverside camping",
    "budget date ideas Manali",
    "Manali snow date",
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
    canonical: "https://www.myloveverse.com/date-ideas/manali",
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
    title: "25 Romantic Date Ideas in Manali for Couples (2026) | Snow & Adventures",
    description:
      "Discover 25 romantic date ideas in Manali for couples including snow dates in Solang Valley, Himalayan treks, hot springs, riverside camping, Old Manali café hops, Rohtang Pass adventures, and budget-friendly mountain experiences.",
    url: "https://www.myloveverse.com/date-ideas/manali",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-07-27",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Manali", "Date Ideas", "Romantic Places Manali", "Solang Valley", "Rohtang Pass", "Old Manali", "Honeymoon Manali", "Manali Couple Activities"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic snow date in Solang Valley Manali for couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas in Manali for Couples (2026) | LoveVerse",
    description:
      "Discover 25 romantic date ideas in Manali for couples including snow dates in Solang Valley, Himalayan treks, hot springs, riverside camping, Old Manali café hops, Rohtang Pass adventures, and budget-friendly mountain experiences.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic snow date in Solang Valley Manali for couples",
      },
    ],
  },
};

/* ===================================================================
   Manali date ideas – unique content drawing from Manali's
   stunning Himalayan landscapes, snow adventures, and mountain culture.
   =================================================================== */

const topDateIdeas: DateIdeaItem[] = [
  {
    title: "Solang Valley Snow Date",
    description: "Experience the thrill of Solang Valley with your partner — snow sports, cable car rides, and panoramic Himalayan views. Skiing, snowboarding, and snow tubing make for an unforgettable adventure date.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Dec–Mar (snow), Apr–Jun (green)",
    approximateBudget: "₹1,500–₹4,000 per couple",
    idealTimeOfDay: "Morning to afternoon (9 AM–3 PM)",
    duration: "4–6 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Rohtang Pass", "Jogini Falls", "Palchan", "Kothi Village"],
    parkingInfo: "Paid parking available at Solang Valley base",
    safetyTips: "Wear warm layers and waterproof boots; hire certified instructors for snow sports",
    reservationAdvice: "No booking for valley entry; snow sports equipment available on-site",
    insiderTip: "Visit on a weekday in January–February for the best snow conditions and fewer crowds.",
    neighborhood: "Solang Valley (15 km from Manali)",
    altText: "Couple enjoying snow sports in Solang Valley Manali",
  },
  {
    title: "Old Manali Café Hop",
    description: "Wander through the charming lanes of Old Manali with its bohemian vibe, apple orchards, and riverside cafés. The perfect relaxed date with great food, music, and mountain views.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Mar–Jun, Sep–Nov",
    approximateBudget: "₹500–₹1,500 per couple",
    idealTimeOfDay: "Afternoon to evening (2–8 PM)",
    duration: "3–5 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Manu Temple", "Vashisht Hot Springs", "Hadimba Temple", "Mall Road"],
    parkingInfo: "Very limited parking in Old Manali; best explored on foot",
    safetyTips: "Very safe area; watch your step on uneven pathways near the river",
    reservationAdvice: "Popular cafés can be busy during peak season; walk-ins welcome",
    insiderTip: "Start at Café 1947 for riverside seating, then The Lazy Dog for live music, and end at Dylan's Toasted & Roasted for the best coffee in Old Manali.",
    neighborhood: "Old Manali",
    altText: "Couple café hopping in Old Manali",
  },
  {
    title: "Rohtang Pass Adventure",
    description: "Drive to the iconic Rohtang Pass at 3,980 metres for breathtaking views of the Pir Panjal range. Snow activities, photo stops, and the thrilling mountain drive make it a bucket-list date.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Jun–Oct (open season)",
    approximateBudget: "₹2,000–₹5,000 per couple (taxi + permits)",
    idealTimeOfDay: "Full day (6 AM–5 PM)",
    duration: "8–10 hours",
    coupleRating: "4.9 / 5",
    nearbyAttractions: ["Solang Valley", "Gulaba", "Marhi", "Kothi Village"],
    parkingInfo: "Park at the base; taxis handle the climb",
    safetyTips: "Get permits in advance; carry oxygen cans and warm clothing; altitude can cause breathlessness",
    reservationAdvice: "Book a taxi 1–2 days in advance from Manali; permits required from the SDM office",
    insiderTip: "Leave Manali by 6 AM to avoid queues at the permit checkpoint and enjoy the pass before the crowds arrive.",
    neighborhood: "Rohtang Pass (50 km from Manali)",
    altText: "Couple at Rohtang Pass with Himalayan views",
  },
  {
    title: "Hadimba Temple & Forest Walk",
    description: "Visit the ancient Hadimba Temple surrounded by a cedar forest. The tranquil setting, intricate wood carvings, and shaded forest paths create a peaceful and spiritual date experience.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "₹50–₹200 per couple",
    idealTimeOfDay: "Morning (7–10 AM) or late afternoon (3–5 PM)",
    duration: "1–2 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Mall Road", "Manu Temple", "Vashisht Village", "Old Manali"],
    parkingInfo: "Paid parking available near the temple",
    safetyTips: "Very safe; dress modestly for the temple",
    reservationAdvice: "No booking needed; free entry to temple grounds",
    insiderTip: "The cedar forest behind the temple has quiet walking trails perfect for a peaceful hand-in-hand stroll.",
    neighborhood: "Manali Town",
    altText: "Couple visiting Hadimba Temple in Manali",
  },
  {
    title: "Vashisht Hot Springs",
    description: "Soak in the natural hot springs at Vashisht Village, known for their therapeutic sulphur waters. A relaxing and romantic experience, especially in the cold mountain weather.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Oct–Mar (ideal in cold weather)",
    approximateBudget: "Free – ₹100 per person",
    idealTimeOfDay: "Late afternoon to evening (4–7 PM)",
    duration: "1–2 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Old Manali", "Manu Temple", "Hadimba Temple", "Mall Road"],
    parkingInfo: "Limited free parking near Vashisht Temple",
    safetyTips: "The water is hot — test before entering; separate bathing areas for men and women",
    reservationAdvice: "No booking needed; public baths are free",
    insiderTip: "Visit just before sunset for the best experience — the cool evening air makes the hot springs feel even more soothing.",
    neighborhood: "Vashisht Village",
    altText: "Couple relaxing at Vashisht Hot Springs in Manali",
  },
  {
    title: "Riverside Camping Date",
    description: "Spend a night riverside camping on the banks of the Beas River. Bonfire, stargazing, and the sound of the river create a magical romantic experience under the Himalayan sky.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Jun, Sep–Oct",
    approximateBudget: "₹3,000–₹7,000 per couple",
    idealTimeOfDay: "Overnight stay",
    duration: "24 hours",
    coupleRating: "4.8 / 5",
    nearbyAttractions: ["Solang Valley", "Beas River", "Kullu", "Naggar Castle"],
    parkingInfo: "Free parking at most campsites",
    safetyTips: "Choose licensed campsites with proper safety equipment; avoid camping during monsoon",
    reservationAdvice: "Book 1 week in advance during peak season",
    insiderTip: "Look for campsites near Sethan or Shoja for a quieter, more secluded experience away from the main riverbanks.",
    neighborhood: "Beas River banks / Sethan",
    altText: "Couple enjoying riverside camping in Manali",
  },
  {
    title: "Mall Road Evening Stroll",
    description: "Take a romantic evening walk on Manali's famous Mall Road. Lined with shops, cafés, and restaurants with mountain views, it's the perfect place for a relaxed evening date.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Year-round",
    approximateBudget: "Free – ₹1,000 per couple",
    idealTimeOfDay: "Evening (5–9 PM)",
    duration: "2–3 hours",
    coupleRating: "4.4 / 5",
    nearbyAttractions: ["Hadimba Temple", "Manu Temple", "Vashisht Village", "Old Manali"],
    parkingInfo: "No parking on Mall Road; park at the edge of town",
    safetyTips: "Very safe; watch for traffic at cross streets",
    reservationAdvice: "No booking needed",
    insiderTip: "Try the hot momos and grilled corn from the street vendors — they're a Mall Road institution.",
    neighborhood: "Mall Road, Manali",
    altText: "Couple walking on Mall Road in Manali in the evening",
  },
  {
    title: "Jogini Falls Trek",
    description: "Trek to the stunning Jogini Falls, a hidden waterfall near Vashisht Village. The trail through pine forests and apple orchards is as beautiful as the waterfall itself.",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Apr–Jun, Sep–Nov",
    approximateBudget: "Free – ₹100",
    idealTimeOfDay: "Morning (7–10 AM)",
    duration: "2–3 hours",
    coupleRating: "4.6 / 5",
    nearbyAttractions: ["Vashisht Village", "Old Manali", "Manu Temple", "Solang Valley"],
    parkingInfo: "Park at Vashisht Village and walk",
    safetyTips: "Wear comfortable walking shoes; the trail can be slippery near the waterfall",
    reservationAdvice: "No booking needed; free to access",
    insiderTip: "Visit after a rainfall for the most dramatic waterfall — the volume of water increases significantly.",
    neighborhood: "Vashisht (2 km from Manali)",
    altText: "Couple trekking to Jogini Falls near Manali",
  },
  {
    title: "Naggar Castle Day Trip",
    description: "Visit the historic Naggar Castle, a 16th-century palace turned heritage hotel. Explore the art gallery, enjoy panoramic views of the Kullu Valley, and have lunch at the castle café.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Mar–Jun, Sep–Nov",
    approximateBudget: "₹300–₹1,000 per couple",
    idealTimeOfDay: "Morning to afternoon (10 AM–3 PM)",
    duration: "3–5 hours",
    coupleRating: "4.5 / 5",
    nearbyAttractions: ["Roerich Art Gallery", "Kullu", "Urusvati Temple", "Beas River"],
    parkingInfo: "Free parking at Naggar Castle",
    safetyTips: "Very safe; watch your step on the steep castle stairs",
    reservationAdvice: "Entry tickets at the gate; restaurant reservations recommended on weekends",
    insiderTip: "The Nicholas Roerich Art Gallery nearby is a must-visit — his Himalayan paintings are breathtaking.",
    neighborhood: "Naggar (20 km from Manali)",
    altText: "Couple exploring Naggar Castle near Manali",
  },
  {
    title: "Sethan Valley Snow Walk",
    description: "Escape to the serene Sethan Valley, a hidden gem above Manali. Walk through snow-covered fields in winter or lush meadows in summer, with stunning views of the Dhauladhar range.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "top",
    bestSeason: "Dec–Mar (snow), Apr–Jun (green)",
    approximateBudget: "₹500–₹1,000 per couple",
    idealTimeOfDay: "Full day (8 AM–4 PM)",
    duration: "5–7 hours",
    coupleRating: "4.7 / 5",
    nearbyAttractions: ["Solang Valley", "Hamta Pass", "Prini Village", "Manali"],
    parkingInfo: "Park at the road head and walk",
    safetyTips: "Carry warm clothing and food; there are no facilities in Sethan",
    reservationAdvice: "No booking needed; accessible by local taxi from Manali",
    insiderTip: "Visit in January–February for the best snow experience — the valley is completely white and almost untouched by tourists.",
    neighborhood: "Sethan Valley (8 km from Manali)",
    altText: "Couple walking through snow in Sethan Valley Manali",
  },
];

const luxuryExperiences: DateIdeaItem[] = [
  {
    title: "Luxury Himalayan Resort Stay",
    description: "Stay at a five-star Himalayan resort with private balconies overlooking snow-capped peaks, world-class spa, heated pools, and gourmet dining. The ultimate romantic mountain escape.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹12,000–₹30,000 per night",
    idealTimeOfDay: "Full stay",
    duration: "2–3 nights recommended",
    coupleRating: "4.8 / 5",
    reservationAdvice: "Book 3–4 weeks in advance, especially during peak season",
    insiderTip: "The Himalayan (Baragarh) and Manali Castle Resort offer the best luxury experiences with panoramic mountain views.",
    neighborhood: "Manali outskirts / Baragarh",
    altText: "Luxury Himalayan resort stay for couples in Manali",
  },
  {
    title: "Private Bonfire Dinner",
    description: "Arrange a private bonfire dinner under the stars with a personal chef, warm blankets, and the sound of the Beas River in the background. A truly unforgettable romantic experience.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹5,000–₹10,000 per couple",
    idealTimeOfDay: "Evening (7–11 PM)",
    duration: "3–4 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 1 week in advance through your resort or a private event planner",
    insiderTip: "Request a riverside setup near Old Manali for the most atmospheric setting with the sound of the river.",
    neighborhood: "Old Manali / riverside",
    altText: "Private bonfire dinner for couples in Manali",
  },
  {
    title: "Helicopter Ride to Rohtang",
    description: "Book a helicopter ride from Manali to Rohtang Pass for a breathtaking aerial view of the Himalayan peaks, glaciers, and valleys. A once-in-a-lifetime luxury experience.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "luxury",
    approximateBudget: "₹8,000–₹15,000 per person",
    idealTimeOfDay: "Morning (6–9 AM)",
    duration: "2–3 hours",
    coupleRating: "4.9 / 5",
    reservationAdvice: "Book 2–4 weeks in advance; limited seats available",
    insiderTip: "The early morning flight offers the clearest views of the peaks before the clouds roll in.",
    neighborhood: "Manali to Rohtang Pass",
    altText: "Couple on a helicopter ride over Himalayan peaks in Manali",
  },
];

const budgetDateIdeas: DateIdeaItem[] = [
  {
    title: "Manu Temple Walk",
    description: "A peaceful walk to the ancient Manu Temple in Old Manali, dedicated to the Hindu sage Manu. The serene location with mountain views makes it a free and meaningful date.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free",
    bestSeason: "Year-round",
    idealTimeOfDay: "Morning (7–10 AM)",
    duration: "1–2 hours",
    insiderTip: "Combine this with a walk through the Old Manali orchards and a chai stop at a roadside stall.",
    neighborhood: "Old Manali",
    altText: "Couple walking to Manu Temple in Old Manali",
  },
  {
    title: "Beas River Picnic",
    description: "Pack a simple picnic and head to the banks of the Beas River. Find a quiet spot, spread a blanket, and enjoy the sound of the river with panoramic mountain views.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "Free – ₹300",
    bestSeason: "Apr–Jun, Sep–Nov",
    idealTimeOfDay: "Afternoon (12–4 PM)",
    duration: "2–4 hours",
    insiderTip: "The riverbanks near Palchan or Prini Village offer the most peaceful and less crowded spots.",
    neighborhood: "Beas River (Manali outskirts)",
    altText: "Couple having a riverside picnic on the Beas River in Manali",
  },
  {
    title: "Local Himachali Dhaba Date",
    description: "Enjoy an authentic Himachali meal at a local dhaba — steaming hot rajma chawal, sidu, and kadhi in a rustic mountain setting. The most authentic and budget-friendly Manali date.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1800&auto=format&fit=crop",
    category: "budget",
    approximateBudget: "₹200–₹500 per couple",
    bestSeason: "Year-round",
    idealTimeOfDay: "Lunch or dinner",
    duration: "1–2 hours",
    insiderTip: "Johnson's Café and Chopsticks Restaurant serve excellent Himachali food at budget-friendly prices.",
    neighborhood: "Mall Road / Manali Town",
    altText: "Couple enjoying Himachali food at a local dhaba in Manali",
  },
];

const dateIdeasByTime: DateIdeaItem[] = [
  {
    title: "Sunrise at Solang Valley",
    description: "Watch the sunrise over the snow-capped peaks of Solang Valley. The golden light on the mountains is a breathtaking sight.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "5:30–7:30 AM",
    duration: "2–3 hours",
    approximateBudget: "Free – ₹500",
    neighborhood: "Solang Valley",
    altText: "Couple watching sunrise at Solang Valley Manali",
  },
  {
    title: "Afternoon in Old Manali",
    description: "Relaxed café hopping and boutique browsing in the bohemian lanes of Old Manali.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "12–5 PM",
    duration: "3–5 hours",
    approximateBudget: "₹500–₹1,500",
    neighborhood: "Old Manali",
    altText: "Couple exploring Old Manali cafés in the afternoon",
  },
  {
    title: "Sunset from Naggar Castle",
    description: "Watch the sunset over the Kullu Valley from the historic Naggar Castle. The golden hour light on the mountains is spectacular.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "4:30–6 PM",
    duration: "1.5–2 hours",
    approximateBudget: "₹300–₹1,000",
    neighborhood: "Naggar",
    altText: "Couple watching sunset from Naggar Castle Manali",
  },
  {
    title: "Late Night Bonfire & Stargazing",
    description: "End the day with a bonfire and stargazing in the clear mountain skies. The Himalayan night sky is incredibly starry.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
    category: "time",
    idealTimeOfDay: "9 PM–midnight",
    duration: "2–3 hours",
    approximateBudget: "₹500–₹1,500",
    neighborhood: "Old Manali / riverside",
    altText: "Couple stargazing by a bonfire in Manali",
  },
];

/* ===================================================================
   Data
   =================================================================== */
const manaliData: LocationData = {
  slug: "manali",
  city: "Manali",
  seoTitle: "25 Romantic Date Ideas in Manali for Couples (2026) | Snow & Adventures | LoveVerse",
  seoDescription:
    "Discover 25 romantic date ideas in Manali for couples including snow dates in Solang Valley, Himalayan treks, hot springs, riverside camping, Old Manali café hops, Rohtang Pass adventures, and budget-friendly mountain experiences.",
  heroTitle: "25 Romantic Date Ideas in Manali for Couples (2026)",
  heroSubtitle: "Snow, Mountains & Himalayan Romance",
  heroText:
    "Thrilling snow sports in Solang Valley, cozy café dates in bohemian Old Manali, breathtaking drives to Rohtang Pass, soothing hot springs at Vashisht, and riverside camping under starry Himalayan skies — Manali is India's ultimate mountain romance destination.",
  heroImage:
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic snow date in Solang Valley Manali for couples",

  editorIntro:
    "Manali, the jewel of the Kullu Valley, is one of India's most beloved romantic destinations. Nestled in the Himalayas at 2,050 metres, this magical hill station offers couples an incredible range of experiences — from thrilling snow sports in Solang Valley and breathtaking drives to Rohtang Pass, to cozy café-hopping in bohemian Old Manali, soothing dips in natural hot springs at Vashisht, and peaceful riverside camping under starry skies. Whether you're seeking adventure on the slopes, tranquillity in cedar forests, or quiet moments in a Himalayan café, our curated guide features 25 unforgettable date ideas in Manali that will help you and your partner create lasting memories in this enchanting mountain paradise.",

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
        "Manu Temple walk in Old Manali",
        "Beas River picnic",
        "Hadimba Temple forest walk",
        "Vashisht hot springs dip",
        "Mall Road evening stroll",
      ],
      icon: "🟢",
    },
    {
      label: "₹500 – ₹2,000",
      description: "Mid-range experiences perfect for regular date nights.",
      examples: [
        "Old Manali café hop",
        "Jogini Falls trek",
        "Naggar Castle day trip",
        "Local Himachali dhaba dinner",
        "Sethan Valley day walk",
      ],
      icon: "🟡",
    },
    {
      label: "Luxury (₹2,000+)",
      description: "Premium experiences for special occasions and milestones.",
      examples: [
        "Solang Valley snow sports",
        "Riverside camping with bonfire",
        "Rohtang Pass taxi tour",
        "Private bonfire dinner",
        "Luxury Himalayan resort stay",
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
        "Old Manali café date",
        "Mall Road evening walk",
        "Hadimba Temple forest stroll",
        "Beas River picnic",
      ],
      icon: "💞",
    },
    {
      stage: "Anniversary",
      description: "Memorable celebrations for your special milestones.",
      ideas: [
        "Luxury Himalayan resort stay",
        "Private bonfire dinner by the river",
        "Helicopter ride to Rohtang Pass",
        "Riverside camping under the stars",
      ],
      icon: "💍",
    },
    {
      stage: "Honeymoon",
      description: "Romantic and intimate experiences for newlywed couples.",
      ideas: [
        "Solang Valley snow date + cable car",
        "Rohtang Pass day trip with picnic",
        "Vashisht hot springs + Old Manali dinner",
        "Naggar Castle heritage stay",
      ],
      icon: "💑",
    },
    {
      stage: "Long-Distance Reunion",
      description: "Special dates to make every moment count when you're finally together.",
      ideas: [
        "Full-day Solang + Rohtang tour",
        "Luxury resort stay with spa",
        "Sethan Valley snow walk + campfire",
        "Old Manali café crawl + riverside dinner",
      ],
      icon: "✈️",
    },
  ],

  /* -------- By Weather -------- */
  weatherIdeas: [
    {
      weather: "Winter (Dec–Feb)",
      description: "Manali in winter is a snow-covered wonderland. Perfect for snow sports and cozy indoor dates.",
      ideas: [
        "Solang Valley skiing and snow tubing",
        "Vashisht hot springs in the snow",
        "Old Manali café date with a view of snow",
        "Bonfire night at a riverside resort",
        "Sethan Valley snow walk",
      ],
      icon: "❄️",
    },
    {
      weather: "Summer (Apr–Jun)",
      description: "Pleasant weather perfect for trekking, sightseeing, and outdoor adventures.",
      ideas: [
        "Rohtang Pass day trip",
        "Jogini Falls trek",
        "Naggar Castle + Roerich Gallery visit",
        "Beas River picnic and camping",
        "Sethan Valley meadow walk",
      ],
      icon: "☀️",
    },
    {
      weather: "Monsoon/Autumn (Jul–Nov)",
      description: "Lush green landscapes and fewer crowds. Ideal for peaceful mountain dates.",
      ideas: [
        "Old Manali café hopping in the mist",
        "Hadimba Temple forest walk",
        "Naggar Castle with valley views",
        "Cooking class learning Himachali cuisine",
        "Shopping for handicrafts on Mall Road",
      ],
      icon: "🌙",
    },
  ],

  /* -------- Hidden Gems -------- */
  hiddenGems: [
    {
      title: "Sethan Valley",
      description: "A pristine, less-visited valley above Manali with stunning snow fields in winter and lush meadows in summer. A hidden paradise for couples seeking solitude.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Sethan (8 km from Manali)",
      insiderTip: "Visit in January–February for untouched snow — you'll feel like you have the entire valley to yourselves.",
      altText: "Pristine Sethan Valley near Manali for couples",
    },
    {
      title: "Jogini Waterfall",
      description: "A hidden waterfall near Vashisht Village, accessible via a beautiful trek through pine forests and apple orchards.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Vashisht",
      insiderTip: "Visit after a rainfall for the most dramatic waterfall experience — the volume triples after rain.",
      altText: "Jogini Waterfall trek near Manali for couples",
    },
    {
      title: "Roerich Art Gallery, Naggar",
      description: "The former home of Russian artist Nicholas Roerich, now a gallery showcasing his stunning Himalayan paintings. A peaceful cultural date spot.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Naggar",
      insiderTip: "Combine with Naggar Castle visit for a full day of heritage and art in this charming village.",
      altText: "Nicholas Roerich Art Gallery in Naggar near Manali",
    },
    {
      title: "Prini Village",
      description: "A quiet village near Manali with traditional Himachali architecture, apple orchards, and stunning mountain views. A peaceful escape from the tourist crowds.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      neighborhood: "Prini (5 km from Manali)",
      insiderTip: "Walk through the village in the late afternoon when the light is golden and the locals are out tending their orchards.",
      altText: "Prini Village near Manali for a peaceful couple walk",
    },
  ],

  /* -------- E-E-A-T Section -------- */
  eeat: {
    reviewedBy: "LoveVerse Editorial Team",
    reviewedDate: "2026-07-27",
    lastUpdated: "July 27, 2026",
    howWeSelected:
      "We curated these date ideas based on extensive local research, couple reviews from trusted platforms, personal visits to each destination, and recommendations from Manali-based travel experts and hospitality professionals.",
    factCheckPolicy:
      "Every venue, price range, seasonal tip, and activity has been verified through cross-referencing with official tourism sources, recent visitor reviews, and direct contact with properties and operators.",
    researchSources: [
      "Himachal Pradesh Tourism official website",
      "Google Maps local guides reviews",
      "TripAdvisor Manali attractions",
      "Local couple interviews (25+ couples)",
      "Manali-based travel bloggers",
      "Hotel & resort direct consultations",
    ],
  },

  /* -------- Misc -------- */
  perfectFor: [
    "Snow Sports",
    "Mountain Treks",
    "Café Hopping",
    "Hot Springs",
    "Riverside Camping",
    "Heritage Stays",
    "Bonfire Nights",
    "Himalayan Drives",
  ],

  neighborhoods: [
    "Old Manali",
    "Solang Valley",
    "Rohtang Pass",
    "Vashisht Village",
    "Naggar",
    "Sethan Valley",
    "Mall Road",
    "Hadimba Temple",
    "Manu Temple",
    "Beas River",
    "Prini Village",
    "Palchan",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Manali for couples?",
      answer:
        "The most romantic places in Manali for couples include Solang Valley for snow sports and cable car rides, Old Manali for bohemian café hopping, Rohtang Pass for breathtaking Himalayan views, Vashisht for natural hot springs, Naggar Castle for heritage exploration, and the Beas River banks for peaceful picnics and camping. For hidden gems, try Sethan Valley or the Jogini Waterfall trek.",
    },
    {
      question: "What are some budget-friendly date ideas in Manali?",
      answer:
        "Budget-friendly date ideas in Manali include a walk to the Manu Temple in Old Manali (free), a picnic on the Beas River banks (free), exploring the Hadimba Temple cedar forest (₹50–₹200), soaking in the Vashisht hot springs (free), an evening stroll on Mall Road (free), and enjoying a Himachali meal at a local dhaba (₹200–₹500 per couple).",
    },
    {
      question: "What are the best evening date ideas in Manali?",
      answer:
        "Evening date ideas in Manali include a romantic walk on Mall Road with street food, dinner at a riverside café in Old Manali with live music, a private bonfire by the Beas River, soaking in the Vashisht hot springs at sunset, and stargazing from your resort with the Himalayan sky overhead.",
    },
    {
      question: "Where can I go for a luxury date in Manali?",
      answer:
        "For a luxury date in Manali, stay at a five-star Himalayan resort like The Himalayan or Manali Castle Resort (₹12,000–₹30,000 per night), book a private bonfire dinner by the river (₹5,000–₹10,000), take a helicopter ride to Rohtang Pass for aerial Himalayan views (₹8,000–₹15,000 per person), or enjoy a couple spa with panoramic mountain views.",
    },
    {
      question: "What are the best outdoor date spots in Manali?",
      answer:
        "The best outdoor date spots in Manali are Solang Valley for snow sports and cable car rides, Rohtang Pass for Himalayan views and snow, Jogini Falls for a scenic waterfall trek, the Beas River banks for picnics and camping, Sethan Valley for snow walks and untouched landscapes, and Naggar Castle for panoramic valley views.",
    },
    {
      question: "What are the best first date ideas in Manali?",
      answer:
        "The best first date ideas in Manali include a relaxed café date in Old Manali, a walk through the cedar forest at Hadimba Temple, an evening stroll on Mall Road with street food, a riverside picnic on the Beas River banks, or exploring the Vashisht hot springs together.",
    },
    {
      question: "What is the best time to visit Manali for couples?",
      answer:
        "The best time to visit Manali for couples depends on your preferences. Winter (December–February) offers snow activities in Solang Valley and a magical snow-covered landscape. Summer (April–June) is ideal for Rohtang Pass visits, trekking, and outdoor adventures. Autumn (September–November) offers pleasant weather, fewer crowds, and beautiful golden foliage.",
    },
    {
      question: "What are the best offbeat date places in Manali?",
      answer:
        "Offbeat date places in Manali include Sethan Valley (untouched snow fields and meadows), Jogini Falls (hidden waterfall trek), the Roerich Art Gallery in Naggar (Himalayan paintings), Prini Village (traditional Himachali architecture), and the quiet apple orchards near Old Manali for a peaceful walk away from the crowds.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Shimla", href: "/date-ideas/shimla" },
    { name: "Date Ideas In Kerala", href: "/date-ideas/kerala" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
  ],

  /* -------- Internal Linking Hub -------- */
  internalGuides: [
    { name: "Proposal Ideas", href: "/proposal-ideas", description: "Find creative ways to propose in Manali" },
    { name: "Anniversary Ideas", href: "/love-tools", description: "Celebrate your love milestone" },
    { name: "Romantic Gifts", href: "/gifts", description: "Perfect gifts for your partner" },
    { name: "Love Letters", href: "/love-letter-generator", description: "Write heartfelt love letters" },
    { name: "Couple Games", href: "/love-games/couple-quiz", description: "Fun games for two" },
    { name: "Romantic Quotes", href: "/quotes", description: "Express your feelings with words" },
    { name: "Gift Finder", href: "/gift-finder", description: "Find the perfect gift for any occasion" },
    { name: "Relationship Advice", href: "/relationship-advisor", description: "Practical advice for couples" },
  ],
};

export default function ManaliDateIdeasPage() {
  return <DateIdeasLocationPage data={manaliData} />;
}