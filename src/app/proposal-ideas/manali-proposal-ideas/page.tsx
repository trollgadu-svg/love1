import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle,
  Star,
  Shield,
  User,
  MapPin,
  Camera,
  Heart,
  Snowflake,
  Mountain,
  Coffee,
  Cloud,
} from "lucide-react";

// ── Constants ───────────────────────────────────────────────────────────────

const SLUG = "manali-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;
const HERO_IMAGE =
  "https://res.cloudinary.com/dsxxjksi2/image/upload/v1785004414/resized_pexels-maahidphotos-3881092_www5ho.webp";
const PUBLISHED_DATE = "2026-07-24";
const MODIFIED_DATE = "2026-07-24";
const REVIEWED_DATE = "2026-07-24";
const READING_TIME = 15;

// ── Viewport ────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ec4899",
};

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Best Manali Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
  description:
    "Discover 25 unforgettable Manali proposal ideas with snowy mountain views, luxury resorts, cafés, hidden valleys, budgets, best seasons, photographer tips, and planning advice for the perfect proposal.",
  authors: [{ name: "LoveVerse Editorial Team" }],
  creator: "LoveVerse",
  publisher: "LoveVerse",
  applicationName: "LoveVerse",
  category: "Relationship Advice",
  alternates: { canonical: CANONICAL_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Best Manali Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
    description:
      "Discover 25 unforgettable Manali proposal ideas with snowy mountain views, luxury resorts, cafés, hidden valleys, budgets, best seasons, photographer tips, and planning advice for the perfect proposal.",
    url: CANONICAL_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "article",
    publishedTime: PUBLISHED_DATE,
    modifiedTime: MODIFIED_DATE,
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Manali snow-covered mountains and valley — dream proposal destination in Himachal Pradesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Manali Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
    description:
      "Discover 25 unforgettable Manali proposal ideas with snowy mountain views, luxury resorts, cafés, hidden valleys, budgets, best seasons, photographer tips, and planning advice.",
    images: [HERO_IMAGE],
  },
  other: { "theme-color": "#ec4899" },
};

// ── Types ───────────────────────────────────────────────────────────────────

interface FAQItem {
  question: string;
  answer: string;
}

interface TOCItem {
  id: string;
  label: string;
}

interface ProposalLocation {
  title: string;
  location: string;
  category: string;
  bestTime: string;
  budget: string;
  budgetLabel: string;
  privacy: string;
  crowd: string;
  whyItWorks: string;
  planningDetails: string[];
  photoOps: string;
  altitude: string;
  nearbyCelebration: string;
  nearbyHotel: string;
  editorsPick?: boolean;
}

// ── FAQ Data ─────────────────────────────────────────────────────────────────

const faqItems: FAQItem[] = [
  {
    question: "What is the most romantic place to propose in Manali?",
    answer:
      "Solang Valley is the most romantic place to propose in Manali, offering snow-covered slopes, panoramic Himalayan views, and adventure activities. For a quieter setting, Sethan Village in the snow-laden Solang Valley offers complete privacy. Old Manali's riverside cafés provide a cosy, intimate atmosphere. The choice depends on your partner's style — adventure lovers adore Solang Valley, while café romantics prefer Old Manali's bohemian charm.",
  },
  {
    question: "Which luxury resort in Manali offers the best proposal experience?",
    answer:
      "The Himalayan by The Manali offers the ultimate luxury proposal with private infinity pools overlooking snow-capped peaks. Manu Allaya Resort & Spa provides premium Himalayan views and personalised proposal packages. The Anantmaya Resort offers elegant hill-facing rooms and a dedicated events team. Most luxury resorts in Manali have in-house proposal planners who coordinate flower arrangements, photographers, private dinners, and celebratory spa treatments.",
  },
  {
    question: "What is the best time of year to propose in Manali?",
    answer:
      "January to March is the best time for a snow proposal in Manali, with heavy snowfall transforming the valley into a winter wonderland. October to November offers clear skies, autumn foliage, and pleasant temperatures perfect for outdoor mountain proposals. April to June is ideal for flower-bloom proposals in apple orchards and meadow settings. July to September sees monsoon with lush greenery but occasional rain — perfect for cosy café proposals with misty valley views.",
  },
  {
    question: "Can I propose on a budget in Manali?",
    answer:
      "Absolutely. Proposing at a public spot like Hadimba Temple Forest or the banks of the Beas River is completely free. Budget-friendly Old Manali cafés like Cafe 1947 or Johnson Cafe allow you to propose over a meal costing under ₹1,500. Local photographers charge ₹3,000-8,000 for a proposal shoot. Budget hotels start at ₹1,200-2,500 per night. A riverside picnic proposal with packed food and flowers costs under ₹500 plus the ring.",
  },
  {
    question: "Do I need to hire a proposal planner in Manali?",
    answer:
      "Not mandatory, but a local planner helps coordinate complex logistics especially for snow proposals and remote locations. They handle flower arrangements (which need protection from cold), photographer coordination, restaurant bookings, and surprise elements. Resorts like The Himalayan offer proposal packages with in-house coordinators. Independent planners charge ₹8,000-20,000. For simple café or meadow proposals, you can manage everything yourself.",
  },
  {
    question: "What are the best snow proposal spots in Manali?",
    answer:
      "Solang Valley offers the most accessible snow proposal experience with adventure activities and stunning glacier views. Rohtang Pass provides a high-altitude snowscape (weather permitting). Sethan Village delivers untouched snow with complete privacy — no tourists, just silent white landscapes. Snow Point near Gulaba offers easy access with beautiful snow-laden deodar forests. For a unique winter proposal, the frozen Beas River at Vashisht creates an ethereal ice-skating atmosphere.",
  },
  {
    question: "Is Manali safe for a surprise proposal?",
    answer:
      "Manali is very safe for proposals. It is a well-established tourist destination with good infrastructure, reliable transport, and English-speaking hospitality staff. Luxury resorts have high security standards. Public places like Hadimba Temple Forest and Van Vihar are safe but busy. For remote locations like Sethan Village or Hampta Viewpoint, carry a charged phone and inform your hotel about your whereabouts. Keep the ring secure — hotel safes are recommended when not in use.",
  },
  {
    question: "What budget do I need for a Manali proposal?",
    answer:
      "A budget Manali proposal costs under ₹2,000 — a café proposal or riverside picnic with flowers. A mid-range proposal costs ₹5,000-15,000 including a nice dinner, decorations, and a photographer. A luxury resort proposal with a private dinner setup costs ₹15,000-50,000. Premium proposal packages at The Himalayan or Manu Allaya can cost ₹50,000-1,50,000. These exclude the ring, travel to Manali, and accommodation for the trip.",
  },
  {
    question: "How do I find a good proposal photographer in Manali?",
    answer:
      "Search Instagram and wedding photography directories for Manali-based photographers. Many photographers based in Delhi, Chandigarh, and Shimla also travel to Manali for shoots. Ask for sample proposal galleries to see their candid shot style in mountain settings. A good proposal photographer charges ₹5,000-20,000. Ensure they have experience with surprise shoots in outdoor mountain conditions — cold weather affects camera battery life and lens performance.",
  },
  {
    question: "Can I propose at Solang Valley without booking adventure activities?",
    answer:
      "Yes, Solang Valley is a public tourist destination. You can simply walk onto the snowfields, find a scenic spot, and propose. The valley has wide open spaces with the Dhauladhar range as backdrop. However, activity bookings (paragliding, zorbing, skiing) can make your proposal day more memorable. Consider proposing after a shared adventure experience — the adrenaline and joy will amplify the moment. Weekday mornings are significantly less crowded.",
  },
  {
    question: "Which Manali café offers the best proposal setting?",
    answer:
      "Cafe 1947 in Old Manali offers the most iconic café proposal setting with its riverside seating, fairy lights, and bohemian vibe. Johnson Cafe provides a cosy log-cabin atmosphere with a fireplace — perfect for winter proposals. The Lazy Dog offers live music and a lively vibe with mountain views. For a quieter setting, Café Meraki or Dylan's Toasted & Roasted in Old Manali provide intimate corners with good coffee and apple pie.",
  },
  {
    question: "What is the best way to propose in Old Manali?",
    answer:
      "The best way to propose in Old Manali is during a riverside dinner at one of the iconic cafés along the Manalsu River. Book a table by the river at Cafe 1947 or Sunshine Cafe, arrive before sunset for the golden hour light, and propose as the fairy lights come on. Alternatively, take a walk through the apple orchards behind Old Manali and find a quiet spot with mountain views for a private, nature-focused proposal.",
  },
  {
    question: "Is December a good month for a Manali proposal?",
    answer:
      "December is magical for a Manali proposal. Heavy snowfall (especially after mid-December) transforms the entire valley into a pristine white landscape. The Christmas and New Year decorations at hotels and cafés add festive romance. However, December is peak tourist season — expect crowds at popular spots and book hotels at least 4-6 weeks in advance. Road conditions can be challenging — check for highway closures before travelling. Carry heavy woollens, as temperatures drop to -5°C at night.",
  },
  {
    question: "What are some unique proposal ideas in Manali?",
    answer:
      "A hot-air balloon proposal in Solang Valley offers a breathtaking aerial view of the Himalayas. A horse-drawn carriage ride through snow-covered apple orchards is straight from a fairy tale. A private campfire proposal at a riverside camp with the sound of the Beas River creates an intimate atmosphere. A waterfall proposal at Jogini Falls with a mountain backdrop offers dramatic photography. A treehouse proposal at Manali Treehouse with panoramic valley views provides a unique, elevated setting.",
  },
  {
    question: "Which Manali location offers the most privacy for a proposal?",
    answer:
      "Sethan Village offers the highest privacy — a small, remote hamlet in the Solang Valley with untouched snow, no tourist crowds, and complete silence broken only by the wind. Hampta Viewpoint provides a secluded mountain pass setting with fewer visitors. The apple orchards of Old Manali offer private natural settings away from the main road. Private cottages at luxury resorts provide exclusive, walled-garden privacy for an intimate proposal.",
  },
  {
    question: "Can I combine a Manali proposal with a honeymoon trip?",
    answer:
      "Yes, Manali is perfect for a combined proposal and honeymoon. The hill station offers everything — snow activities, romantic cafés, luxury resorts, hot springs, and scenic drives. Propose early in your trip (ideally by day 2). Spend the remaining days celebrating as an engaged couple. Manali's proximity to other romantic destinations like Shimla, Dharamshala, and Kasol makes it easy to extend the celebration with a mini road trip.",
  },
  {
    question: "What should I wear for a Manali proposal?",
    answer:
      "For a snow proposal in Solang Valley or Rohtang Pass, wear colour-coordinated winter gear — think matching sweaters, wool coats, or stylish puffer jackets in neutral tones with a pop of colour. Dark colours contrast beautifully with white snow. For café proposals in Old Manali, smart casual works — a cosy sweater and jeans. For luxury resort proposals, consider semi-formal Indian wear or smart Western attire. Always carry an extra layer — mountain evenings get cold unexpectedly.",
  },
  {
    question: "How early should I plan a Manali proposal?",
    answer:
      "Start planning 4-8 weeks in advance. Luxury resort proposals require 2-3 weeks advance booking. Snow season proposals (Dec-Feb) require 4-6 weeks advance for preferred hotels. Photographers should be booked 2-4 weeks ahead during peak season. Adventure activities at Solang Valley can be booked a few days before. For remote locations like Sethan or Hampta, check road conditions and accommodation a week ahead. Simple café proposals need just a few days of planning.",
  },
  {
    question: "What is the cheapest way to propose in Manali?",
    answer:
      "Propose at Hadimba Temple Forest or the Beas River banks — both are free with stunning natural backdrops. Bring flowers, a ring, and ask a fellow tourist to take photos. For minimal cost, book a table at a riverside café (₹800-1,500 for two). A picnic at Van Vihar with packed snacks costs just the entry fee. The ring remains the major cost regardless of your budget level.",
  },
  {
    question: "Which Manali hotels offer proposal packages?",
    answer:
      "The Himalayan by The Manali offers a comprehensive proposal package including private dinner, flower decorations, photographer, and spa treatment. Manu Allaya Resort & Spa provides premium proposal setups with valley-facing rooms. The Anantmaya Resort offers romantic hill-facing dinner setups. Club Mahindra Madhuban and Sterling Manali offer mid-range proposal packages. Many boutique properties in Old Manali and along the Naggar Road also offer personalised romantic setups at more accessible prices.",
  },
  {
    question: "Is altitude sickness a concern for Manali proposals?",
    answer:
      "Manali town is at 2,050 metres — altitude sickness is rare but possible for those arriving directly from sea level. Rohtang Pass at 3,980 metres can cause mild altitude symptoms — headaches, shortness of breath, and fatigue. For Rohtang proposals, spend at least a day in Manali to acclimatise. Stay hydrated and avoid alcohol on your first day. Carry portable oxygen cans (available in Manali medical stores) for high-altitude spots. Sethan Village at 2,700 metres is generally safe but take it slow on arrival.",
  },
  {
    question: "What is the best time of day for a Manali proposal?",
    answer:
      "Sunset at 4:30-5:30 PM in winter and 6:00-7:00 PM in summer is the most magical time. The golden light on snow-capped peaks creates a breathtaking backdrop. For snow proposals, late morning (10 AM - 12 PM) offers the best light and warmer temperatures. Sunrise (6-7 AM summer, 7-8 AM winter) at Solang Valley or Hampta Viewpoint offers dramatic alpenglow — when mountain peaks turn pink and orange. Avoid proposing in direct afternoon sunlight, which creates harsh shadows in photos.",
  },
  {
    question: "How do I reach Manali for a proposal trip?",
    answer:
      "The nearest airport is Kullu-Bhuntar Airport (50 km, 1.5-hour drive). Regular flights connect from Delhi, Chandigarh, and Shimla. The nearest major railway station is Chandigarh (310 km, 7-8 hours by road). Volvo buses from Delhi ISBT Kashmiri Gate to Manali are comfortable and reliable (12-14 hours). Self-drive from Delhi via Chandigarh and Mandi takes 10-12 hours. For winter proposals, check highway conditions — the Atal Tunnel has made Rohtang Pass accessible year-round but road conditions can still be challenging.",
  },
  {
    question: "Which Beas River spot is best for a proposal?",
    answer:
      "The stretch of the Beas River near Vashisht offers the most romantic setting — the river widens here, creating a gentle flow with smooth pebbled banks. The area near Johnson Cafe where the river meets the café garden is easily accessible and photogenic. For a more secluded spot, walk upstream from Old Manali towards the apple orchards — you'll find quiet river bends with mountain views. The riverbanks near Manali Treehouse offer a combination of river sounds and valley panoramas.",
  },
  {
    question: "Can I propose during snowfall in Manali?",
    answer:
      "Proposing during snowfall in Manali is one of the most magical experiences imaginable. Snowflakes falling around you create a natural, romantic atmosphere that photographs beautifully. The best locations for snowfall proposals are Solang Valley, Old Manali streets, or the garden of a cosy café. Time your trip between mid-December and February for reliable snowfall. Keep the ring protected in an inner pocket — cold metal can be a surprise! Have a backup indoor plan in case of heavy snowfall that limits mobility.",
  },
];

// ── 25 Manali Proposal Locations ───────────────────────────────────────────

const proposalLocations: ProposalLocation[] = [
  // ── SNOW VALLEYS ──
  {
    title: "Solang Valley Snowfield Proposal",
    location: "Solang Valley, 14 km from Manali",
    category: "Snow Valley",
    bestTime: "10 AM - 3 PM (Dec-Mar)",
    budget: "Free (entry); activities ₹500-3,000 per person",
    budgetLabel: "Budget to Medium",
    privacy: "Moderate — popular tourist spot",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,500 m",
    whyItWorks: "Solang Valley is Manali's most iconic snow destination — a vast glacier bowl surrounded by pine-clad mountains and the majestic Dhauladhar range. The snow-covered slopes, clear blue sky, and crisp mountain air create a natural amphitheatre for the most romantic moment of your life. The valley offers a variety of snow activities — paragliding, zorbing, skiing, and snow tube rides — so you can build up to the proposal with shared adventure and laughter. Propose on the snowfield with the mountains as your witness.",
    planningDetails: [
      "Reach by 9:30 AM to avoid peak crowds and get the best parking",
      "The snowfield near the paragliding landing area offers the best backdrop",
      "Book adventure activities online to skip queues",
      "Weekdays are significantly emptier than weekends",
    ],
    photoOps: "Vast snowfield with Himalayan backdrop, paragliders in the sky, snow-covered pine trees, blue sky contrast",
    nearbyCelebration: "Hot lunch at one of the valley's food stalls or a café in Old Manali",
    nearbyHotel: "The Himalayan by The Manali / Solang Valley Resort",
    editorsPick: true,
  },
  {
    title: "Rohtang Pass High-Altitude Proposal",
    location: "Rohtang Pass, 51 km from Manali",
    category: "Snow Valley",
    bestTime: "6 AM - 11 AM (May-Oct)",
    budget: "Free (permit needed); ₹500-1,000 taxi extra",
    budgetLabel: "Low",
    privacy: "Moderate — popular day-trip destination",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "3,980 m",
    whyItWorks: "Rohtang Pass at 3,980 metres offers a surreal, almost otherworldly landscape of snow, ice, and jagged mountain peaks that stretch to the horizon. The pass is accessible via the Atal Tunnel — the longest highway tunnel in the world — which makes the journey an adventure in itself. Proposing here means asking the most important question of your life at the top of the world. The thin, crisp air, the panoramic Himalayan views, and the sense of being on top of the world create an unforgettable proposal moment.",
    planningDetails: [
      "Apply for the Rohtang Pass permit online 3-4 days in advance (limited vehicles per day)",
      "Start from Manali by 5-6 AM for the best experience",
      "Spend at least 30 minutes at the top before proposing — altitude adjustment",
      "Carry portable oxygen, warm clothes, and sunglasses — snow glare is intense",
    ],
    photoOps: "Snow-covered mountain peaks at 3,980 m, panoramic Himalayan range, Atal Tunnel approach, snow reflections",
    nearbyCelebration: "Lunch at a dhaba near the pass or return to Manali for a hot meal",
    nearbyHotel: "The Himalayan by The Manali / Manu Allaya Resort",
    editorsPick: true,
  },
  {
    title: "Sethan Village Untouched Snow",
    location: "Sethan Village, Solang Valley, 18 km from Manali",
    category: "Snow Valley",
    bestTime: "9 AM - 4 PM (Dec-Mar)",
    budget: "Free; homestay ₹1,500-3,000 per night",
    budgetLabel: "Low",
    privacy: "Very High — remote village, few tourists",
    crowd: "Almost empty year-round",
    altitude: "2,700 m",
    whyItWorks: "Sethan Village is Manali's best-kept secret — a tiny hamlet perched on a ridge in the Solang Valley with breathtaking panoramic views of the Pir Panjal range. Unlike Solang Valley's crowds, Sethan offers complete solitude amidst pristine, untouched snow. The village has no shops, no noise, no crowds — just traditional wooden houses, apple orchards buried in snow, and the sound of prayer flags flapping in the wind. Proposing here is an intimate, soulful experience where the only witnesses are the mountains and the sky.",
    planningDetails: [
      "Drive or take a taxi from Manali (45 minutes)",
      "Consider staying overnight at a homestay for the full Sethan experience",
      "Walk through the village to find the perfect snow-covered ridge viewpoint",
      "Carry all supplies — there are no shops in the village",
    ],
    photoOps: "Untouched snowfields, traditional Himalayan village, panoramic Pir Panjal views, prayer flags in snow",
    nearbyCelebration: "Hot meal at your homestay — traditional Himachali dham",
    nearbyHotel: "Solang Valley Resort / The Himalayan by The Manali",
  },

  // ── OLD MANALI & CAFÉS ──
  {
    title: "Cafe 1947 Riverside Proposal",
    location: "Cafe 1947, Old Manali",
    category: "Café",
    bestTime: "4-6 PM",
    budget: "₹1,000-2,500 per couple",
    budgetLabel: "Low",
    privacy: "Moderate — popular café",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,050 m",
    whyItWorks: "Cafe 1947 is Old Manali's most iconic riverside café — a rustic wooden structure with fairy lights strung across the ceiling, the sound of the Manalsu River flowing beside it, and a relaxed, bohemian atmosphere that feels like a scene from a romantic indie film. The café's riverside tables, especially the ones right by the water, create an intimate setting where the sound of rushing water provides a natural soundtrack. Propose here over apple pie and coffee as the sun sets through the trees.",
    planningDetails: [
      "Book a riverside table in advance — weekend slots fill fast",
      "The best tables are the ones closest to the river (request specifically)",
      "Inform the café staff about your proposal — they can help with a special dessert",
      "Visit on a weekday for a quieter, more intimate experience",
    ],
    photoOps: "Rustic café with fairy lights, riverside seating with flowing water, wooden interiors, sunset through trees",
    nearbyCelebration: "Dinner at the same café — their Italian and Israeli cuisine is excellent",
    nearbyHotel: "The Orchard Greens / The Himalayan by The Manali",
    editorsPick: true,
  },
  {
    title: "Johnson Cafe Log Cabin Proposal",
    location: "Johnson Cafe, near Mall Road, Manali",
    category: "Café",
    bestTime: "6-8 PM",
    budget: "₹1,500-3,000 per couple",
    budgetLabel: "Low-Medium",
    privacy: "Moderate — family-friendly café",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,050 m",
    whyItWorks: "Johnson Cafe is a Manali institution — a charming log cabin with a crackling fireplace, wooden interiors adorned with memorabilia, and a beautiful garden that backs onto the Beas River. The café has a warm, cozy atmosphere that is especially romantic in winter when the fireplace is lit and the snow is falling outside. Their signature trout dishes and in-house bakery items make for a celebratory meal. Proposing here feels warm, familiar, and deeply special.",
    planningDetails: [
      "Book a table by the fireplace for winter proposals",
      "The garden section near the river is best for summer proposals",
      "Try the trout — it's their specialty and a local Manali delicacy",
      "The café can arrange a special cake with advance notice",
    ],
    photoOps: "Log cabin with fireplace, garden with Beas River backdrop, wooden interiors with memorabilia, winter snow setting",
    nearbyCelebration: "Already at Johnson Cafe — enjoy the full dining experience",
    nearbyHotel: "Johnson Hotel (on-site) / Snow Crest Resort",
  },
  {
    title: "The Lazy Dog Sunset Proposal",
    location: "The Lazy Dog, near Club House, Manali",
    category: "Café",
    bestTime: "5-7 PM",
    budget: "₹1,500-3,000 per couple",
    budgetLabel: "Low-Medium",
    privacy: "Moderate — popular lounge",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,100 m",
    whyItWorks: "The Lazy Dog is Manali's most popular lounge café, offering a lively yet intimate atmosphere with live music, comfortable seating, and panoramic views of the surrounding mountains. The balcony seating area offers a stunning view of the snow-capped peaks, especially during sunset when the mountains glow pink and orange. The vibe is upbeat and celebratory — perfect for a proposal followed by drinks and live music. The staff are experienced in handling proposals and can help coordinate the surprise.",
    planningDetails: [
      "Reserve the balcony section for the best mountain views",
      "Request a table at the edge for unobstructed sunset views",
      "Inform the management about your proposal — they can announce it after",
      "Visit on a weekday evening for a less crowded experience",
    ],
    photoOps: "Balcony with mountain panorama, sunset over snow peaks, live music stage, cosy lounge interiors",
    nearbyCelebration: "Already at The Lazy Dog — enjoy live music and dinner",
    nearbyHotel: "Snow Crest Resort / The Himalayan by The Manali",
  },
  {
    title: "Cafe Meraki Intimate Corner",
    location: "Cafe Meraki, Old Manali",
    category: "Café",
    bestTime: "3-5 PM",
    budget: "₹800-2,000 per couple",
    budgetLabel: "Low",
    privacy: "High — small, intimate café",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,050 m",
    whyItWorks: "Cafe Meraki is a hidden gem in Old Manali — a small, beautifully designed café with only 4-5 tables, offering an incredibly private and romantic setting. The café serves excellent coffee, homemade pastries, and Mediterranean-inspired dishes in a quiet garden setting surrounded by apple trees. The intimate size means you'll likely have the café's undivided attention, and the peaceful atmosphere allows for a heartfelt, uninterrupted proposal. The owners are warm and can help create a personalised experience.",
    planningDetails: [
      "Call ahead to reserve the café for a private proposal (they can close for an hour)",
      "The garden table in summer is the best spot",
      "Try their specialty — honey cake and Turkish coffee",
      "The café is cash-only — carry sufficient cash",
    ],
    photoOps: "Intimate garden café, apple tree surroundings, cosy interiors with vintage décor, mountain glimpses",
    nearbyCelebration: "Walk to nearby Old Manali cafés for dinner",
    nearbyHotel: "The Orchard Greens / Apple Country Resort",
  },
  {
    title: "Dylan's Toasted & Roasted",
    location: "Dylan's Toasted & Roasted, Old Manali",
    category: "Café",
    bestTime: "4-6 PM",
    budget: "₹1,000-2,500 per couple",
    budgetLabel: "Low",
    privacy: "Moderate — trendy café",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,050 m",
    whyItWorks: "Dylan's Toasted & Roasted is an Instagram-famous café in Old Manali with stunning mountain views, a hipster vibe, and exceptional food. The café's large windows offer uninterrupted views of the snow-capped mountains, making even an overcast day feel magical. The roasted coffee, wood-fired pizzas, and artisan bread create a warm, indulgent atmosphere. Proposing here with a mountain view through the window and a perfectly made cappuccino in hand is the quintessential Old Manali experience.",
    planningDetails: [
      "Visit on a weekday to avoid the Instagram crowd",
      "The window table on the upper level offers the best mountain views",
      "Try the wood-fired pizza and in-house roasted coffee",
      "The café closes by 8 PM — plan for an early proposal",
    ],
    photoOps: "Large windows with mountain panorama, rustic-chic interiors, artisanal coffee and food presentation",
    nearbyCelebration: "Evening walk through Old Manali streets and riverside",
    nearbyHotel: "Apple Country Resort / The Orchard Greens",
  },

  // ── NATURE & WATERFALLS ──
  {
    title: "Jogini Waterfall Natural Setting",
    location: "Jogini Waterfall, Vashisht Village",
    category: "Nature",
    bestTime: "9 AM - 12 PM",
    budget: "Free; guide ₹500-1,000",
    budgetLabel: "Low",
    privacy: "High — short trek required, fewer visitors",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,150 m",
    whyItWorks: "Jogini Waterfall is a stunning 150-foot waterfall hidden in the forest above Vashisht Village. The 20-minute trek through pine and deodar forests, crossing a small stream and passing through a traditional Himachali village, builds anticipation for the reveal. The waterfall cascades into a natural pool surrounded by moss-covered rocks and ancient trees. The sound of the waterfall, the cool mist in the air, and the forest seclusion create an atmosphere of pure natural romance. Proposing here feels like a secret shared with nature.",
    planningDetails: [
      "Start the trek early morning for the best light and fewest people",
      "The trail is moderate — wear comfortable walking shoes",
      "Visit after a rain shower for the most dramatic waterfall flow",
      "Combine with a visit to the Vashisht hot springs afterwards",
    ],
    photoOps: "150-foot waterfall in forest, natural pool with mountain backdrop, moss-covered rocks, forest light rays",
    nearbyCelebration: "Hot bath at Vashisht hot springs and lunch at a Vashisht café",
    nearbyHotel: "Vashisht Guest Houses / The Himalayan by The Manali",
    editorsPick: true,
  },
  {
    title: "Hadimba Temple Forest Proposal",
    location: "Hadimba Temple, Manali town",
    category: "Nature",
    bestTime: "8-10 AM or 4-5 PM",
    budget: "Free (₹50 entry); setup under ₹500",
    budgetLabel: "Low",
    privacy: "Low — popular temple and tourist attraction",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,100 m",
    whyItWorks: "Hadimba Temple sits in the middle of a cedar forest — a 16th-century pagoda-style wooden temple surrounded by towering deodar trees that create a cathedral-like canopy. The forest floor is carpeted with pine needles, and the air smells of cedar and earth. The serene, spiritual atmosphere adds depth to the proposal moment. The temple's unique architecture with its four-tiered pagoda roof and intricate wood carvings provides a stunning, culturally rich backdrop that is distinctly Manali.",
    planningDetails: [
      "Visit early morning (8-9 AM) before the tourist crowds arrive",
      "The forest behind the temple offers the best photo spots away from crowds",
      "The temple opens at 8 AM — plan to be there at opening time",
      "Combine with a walk through the adjacent Van Vihar park",
    ],
    photoOps: "Ancient pagoda temple in cedar forest, towering deodar trees, wooden architecture, forest light through canopy",
    nearbyCelebration: "Breakfast at a café near Mall Road or visit Van Vihar across the road",
    nearbyHotel: "Snow Crest Resort / The Himalayan by The Manali",
  },
  {
    title: "Van Vihar Park Riverside",
    location: "Van Vihar, near Mall Road, Manali",
    category: "Nature",
    bestTime: "3-5 PM",
    budget: "₹50 entry; setup under ₹500",
    budgetLabel: "Low",
    privacy: "Moderate — public park",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,100 m",
    whyItWorks: "Van Vihar is a beautiful park situated along the banks of the Beas River, a short walk from Mall Road. The park features manicured lawns, flower beds, and paved pathways lined with deodar trees. The sound of the Beas River flowing alongside creates a peaceful soundtrack. The park has several benches and gazebos overlooking the river — perfect for a private moment. The mountain views from the park are stunning, and the setting is both accessible and romantic without feeling crowded.",
    planningDetails: [
      "Visit on a weekday afternoon for the most peaceful experience",
      "The gazebo near the river entrance offers the best proposal backdrop",
      "Entry fee is ₹50 per person — carry cash",
      "The park closes at 5 PM — plan your proposal accordingly",
    ],
    photoOps: "Lawns with deodar trees, Beas River flowing alongside, mountain backdrop, garden gazebos",
    nearbyCelebration: "Evening walk on Mall Road and dinner at a nearby restaurant",
    nearbyHotel: "Snow Crest Resort / Hotel Apple Green",
  },
  {
    title: "Beas River Banks Secluded Spot",
    location: "Beas River, near Vashisht or Old Manali",
    category: "Nature",
    bestTime: "4-6 PM",
    budget: "Free; setup under ₹500",
    budgetLabel: "Low",
    privacy: "High — riverbanks have many secluded spots",
    crowd: "Weekdays: Low | Weekends: Low-Medium",
    altitude: "2,000 m",
    whyItWorks: "The Beas River winds through Manali with countless secluded banks and pebble beaches where the only sounds are the rushing water, birds, and the wind in the pines. Finding a private spot by the river, laying out a blanket, and proposing with the sound of the water as your backdrop is one of the simplest yet most romantic things you can do in Manali. The river sections near Vashisht and upstream from Old Manali offer the most privacy, with wide pebbled banks perfect for a picnic setup.",
    planningDetails: [
      "Walk upstream from Old Manali or downstream from Vashisht for the best spots",
      "Carry a blanket, snacks, and a thermos of hot coffee or tea",
      "Wear shoes that can handle pebbles and possibly wet patches",
      "Check river levels — avoid sections with fast current during monsoon",
    ],
    photoOps: "Pebbled riverbank with flowing water, pine forest on both sides, mountain reflections in water, golden hour light",
    nearbyCelebration: "Cook dinner at a riverside camp or head to a nearby café in Old Manali",
    nearbyHotel: "The Orchard Greens / Apple Country Resort",
  },

  // ── LUXURY RESORTS ──
  {
    title: "The Himalayan Infinity Pool Proposal",
    location: "The Himalayan by The Manali, Prini",
    category: "Luxury Resort",
    bestTime: "4-6 PM",
    budget: "₹50,000-1,50,000 for proposal package",
    budgetLabel: "Ultra Luxury",
    privacy: "Very High — exclusive resort",
    crowd: "Private — resort guests only",
    altitude: "2,100 m",
    whyItWorks: "The Himalayan by The Manali is the pinnacle of luxury in the region — a stunning resort perched on a hill with an infinity pool that appears to merge with the Dhauladhar mountain range. The proposal package includes a private poolside dinner with Himalayan views, flower-petal decorations floating in the pool, a dedicated photographer, and a couple's spa treatment. The resort's architecture blends Himalayan aesthetics with contemporary luxury, and the views from every corner are breathtaking. This is the ultimate luxury proposal in Manali.",
    planningDetails: [
      "Book the proposal package at least 3-4 weeks in advance",
      "The infinity pool at sunset offers the most spectacular views",
      "The resort's Himalayan Kitchen restaurant offers a private dining experience",
      "The spa treatment post-proposal is included in premium packages",
    ],
    photoOps: "Infinity pool merging with Himalayan range, sunset over snow peaks, luxury resort architecture, pool reflections",
    nearbyCelebration: "Private dinner at North by Northwest or Himalayan Kitchen",
    nearbyHotel: "The Himalayan by The Manali (on-site)",
    editorsPick: true,
  },
  {
    title: "Manu Allaya Valley View Proposal",
    location: "Manu Allaya Resort & Spa, near Manali",
    category: "Luxury Resort",
    bestTime: "5-7 PM",
    budget: "₹25,000-60,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High — exclusive resort",
    crowd: "Low — resort guests only",
    altitude: "2,200 m",
    whyItWorks: "Manu Allaya Resort & Spa sits on a ridge with commanding views of the entire Kullu Valley. The resort's multi-cuisine restaurant and outdoor deck offer a 270-degree panorama of snow-capped peaks, pine forests, and the river valley below. The resort has a dedicated events team that can arrange a private dinner on the deck with a Himalayan sunset backdrop. The combination of luxury service, world-class spa, and breathtaking natural beauty makes this an exceptional proposal setting.",
    planningDetails: [
      "Book the sunset deck dinner 2-3 weeks in advance",
      "The resort offers a 'Romance Package' with dedicated proposal coordination",
      "Combine with a couple's Ayurvedic spa treatment",
      "The summer months offer clearer views of the valley",
    ],
    photoOps: "270-degree valley panorama, sunset over Himalayas, luxury deck dining, pine forest surrounds",
    nearbyCelebration: "Dinner at the resort's multi-cuisine restaurant followed by spa",
    nearbyHotel: "Manu Allaya Resort & Spa (on-site)",
    editorsPick: true,
  },
  {
    title: "The Anantmaya Hill-Facing Proposal",
    location: "The Anantmaya Resort, near Manali",
    category: "Luxury Resort",
    bestTime: "4-6 PM",
    budget: "₹20,000-45,000 for dinner and setup",
    budgetLabel: "High",
    privacy: "Very High — hilltop resort",
    crowd: "Low — resort guests",
    altitude: "2,300 m",
    whyItWorks: "The Anantmaya Resort is a luxurious hilltop property offering unobstructed views of the Dhauladhar range from its elegant rooms and dining areas. The resort's lawn and infinity pool area provide spectacular mountain views, and the dedicated events team can arrange a private proposal setup on the lawn with flower decorations, candles, and a private chef. The resort's location away from the town centre ensures peace and privacy, with the majestic Himalayas as your constant companion.",
    planningDetails: [
      "Request the lawn-facing dinner setup 2-3 weeks ahead",
      "The sunset slot offers the best mountain views",
      "Combine with a spa treatment for a complete romantic experience",
      "The property is 15 minutes from Manali town — plan transfers in advance",
    ],
    photoOps: "Hilltop lawn with Himalayan view, infinity pool with mountain reflection, luxury room interiors with valley view",
    nearbyCelebration: "Private dinner on the lawn or at the resort restaurant",
    nearbyHotel: "The Anantmaya Resort (on-site)",
  },
  {
    title: "Club Mahindra Madhuban Riverside",
    location: "Club Mahindra Madhuban, near Manali",
    category: "Luxury Resort",
    bestTime: "5-7 PM",
    budget: "₹15,000-35,000 for dinner and setup",
    budgetLabel: "Medium-High",
    privacy: "High — resort setting",
    crowd: "Low — resort guests",
    altitude: "2,100 m",
    whyItWorks: "Club Mahindra Madhuban is set on the banks of a stream with beautiful landscaped gardens, a heated pool, and stunning mountain views. The resort's riverside location offers the unique combination of luxury amenities and the soothing sounds of flowing water. The Madhuban Deck overlooking the stream is an ideal proposal spot, especially during sunset when the mountains catch the golden light. The resort's family-friendly atmosphere makes it a great choice if you're planning a larger celebration.",
    planningDetails: [
      "Book the Madhuban Deck dinner 2 weeks in advance",
      "The heated pool area is also a great proposal spot in winter",
      "Resort has multiple dining options for post-proposal celebrations",
      "The property is close to Solang Valley — combine with a day trip",
    ],
    photoOps: "Streamside deck with mountain views, landscaped gardens, heated pool, sunset over pine forest",
    nearbyCelebration: "Dinner at the resort's multi-cuisine restaurant",
    nearbyHotel: "Club Mahindra Madhuban (on-site)",
  },

  // ── VIEWPOINTS ──
  {
    title: "Hampta Viewpoint Panorama",
    location: "Hampta Viewpoint, near Solang Valley",
    category: "Viewpoint",
    bestTime: "5-7 AM or 4-6 PM",
    budget: "Free; taxi ₹1,000-2,000 round trip",
    budgetLabel: "Low",
    privacy: "High — less frequented by tourists",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,800 m",
    whyItWorks: "Hampta Viewpoint is a hidden gem offering one of the most spectacular panoramic views of the Himalayas. Located on the way to Solang Valley, the viewpoint provides a sweeping vista of snow-capped peaks, lush green valleys, and the winding Beas River below. The viewpoint is significantly less crowded than Solang Valley, giving you a peaceful, almost private setting. The sunrise here is legendary — the first rays of light hitting the snow peaks and turning them golden creates a moment of pure magic.",
    planningDetails: [
      "Start from Manali at 4:30 AM for sunrise — the drive takes 40 minutes",
      "Carry warm clothes — it's significantly colder at this altitude",
      "The viewpoint has a small platform that's perfect for photos",
      "Visit on a clear day for the best views — check weather forecast",
    ],
    photoOps: "Panoramic Himalayan range, sunrise over snow peaks, valley below with river, golden hour alpenglow",
    nearbyCelebration: "Breakfast at a Solang Valley dhaba or return to Manali",
    nearbyHotel: "Solang Valley Resort / The Himalayan by The Manali",
    editorsPick: true,
  },
  {
    title: "Snow Point Gulaba Proposal",
    location: "Gulaba Snow Point, 20 km from Manali",
    category: "Viewpoint",
    bestTime: "9 AM - 2 PM",
    budget: "Free; taxi ₹1,500-2,500",
    budgetLabel: "Low",
    privacy: "Moderate — snow point, fewer crowds than Solang",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,900 m",
    whyItWorks: "Gulaba is a beautiful snow point on the way to Rohtang Pass, offering a quieter alternative to Solang Valley. The area is covered in pristine snow during winter, with snow-laden deodar trees creating a picture-postcard setting. The snow here is often deeper and less trampled than Solang Valley. The surrounding pine and deodar forests add a fairy-tale quality to the landscape. Proposing at Gulaba with the snow-covered forest and mountains as your backdrop feels like stepping into a winter romance novel.",
    planningDetails: [
      "Visit on a weekday for near-complete privacy",
      "The snow is best in January and February",
      "Carry snow boots — the snow can be knee-deep",
      "The area has a few small food stalls for hot tea",
    ],
    photoOps: "Deep snow, snow-laden deodar trees, mountain backdrop, pristine white landscape, winter forest",
    nearbyCelebration: "Hot tea at a Gulaba stall and return to Manali for lunch",
    nearbyHotel: "The Himalayan by The Manali / Solang Valley Resort",
  },
  {
    title: "Naggar Castle Heritage Proposal",
    location: "Naggar Castle, Naggar Village, 22 km from Manali",
    category: "Viewpoint",
    bestTime: "10 AM - 4 PM",
    budget: "₹100-200 entry; lunch ₹1,000-2,000",
    budgetLabel: "Low-Medium",
    privacy: "Moderate — heritage site, fewer tourists",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "1,900 m",
    whyItWorks: "Naggar Castle is a 15th-century castle-turned-heritage-hotel perched on a ridge overlooking the Kullu Valley. The castle's wooden architecture, carved balconies, and stone walls tell stories of Himachal's royal past. The courtyard offers stunning views of the Beas River valley and the distant snow peaks. The castle's restaurant serves excellent Himachali cuisine on a terrace with valley views. Proposing here combines history, culture, and romance in a setting that feels both grand and intimate.",
    planningDetails: [
      "Visit on a weekday for a quieter experience",
      "The castle courtyard offers the best valley views",
      "Have lunch at the castle restaurant's terrace",
      "Combine with a walk through Naggar village and the Roerich Art Gallery",
    ],
    photoOps: "15th-century castle architecture, courtyard with valley views, carved wooden balconies, Himalayan panorama",
    nearbyCelebration: "Lunch at the castle restaurant or walk through Naggar village",
    nearbyHotel: "Naggar Castle (heritage stay) / The Himalayan by The Manali",
  },

  // ── UNIQUE EXPERIENCES ──
  {
    title: "Manali Treehouse Panorama",
    location: "Manali Treehouse, near Manali village",
    category: "Unique",
    bestTime: "4-6 PM",
    budget: "₹3,000-8,000 per night for treehouse",
    budgetLabel: "Medium",
    privacy: "Very High — private treehouse with views",
    crowd: "Private — just the two of you",
    altitude: "2,200 m",
    whyItWorks: "Manali Treehouse offers a truly unique proposal experience — a beautiful wooden treehouse built on a hillside with panoramic views of the Kullu Valley and snow-capped mountains. The treehouse has a private balcony, a cosy fireplace, and large windows that frame the Himalayan landscape like a living painting. Proposing on the balcony at sunset with a glass of wine, the valley spread below, and the mountains glowing in the distance is an experience that feels exclusive, romantic, and completely unforgettable.",
    planningDetails: [
      "Book the treehouse at least 3-4 weeks in advance — limited availability",
      "Request the treehouse with the best valley view (upper treehouse)",
      "The fireplace room is perfect for winter proposals",
      "Carry your own wine or champagne — treehouse has limited service",
    ],
    photoOps: "Wooden treehouse with valley panorama, sunset over Himalayas, private balcony with mountain view, cosy interiors",
    nearbyCelebration: "Private dinner at the treehouse or drive to a nearby restaurant",
    nearbyHotel: "Manali Treehouse (on-site) / The Himalayan by The Manali",
    editorsPick: true,
  },
  {
    title: "Apple Orchard Romantic Picnic",
    location: "Apple orchards, Old Manali or Naggar Road",
    category: "Unique",
    bestTime: "10 AM - 2 PM (Aug-Oct for apples)",
    budget: "Free; picnic setup under ₹1,000",
    budgetLabel: "Low",
    privacy: "Very High — private orchard settings",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    altitude: "2,100 m",
    whyItWorks: "Manali's apple orchards are a defining feature of the landscape — rows of apple trees heavy with red fruit in autumn, or covered in white blossom in spring, set against a backdrop of pine forests and snow peaks. Most orchards are privately owned but accessible with permission. Setting up a picnic under an apple tree, with the mountains in the distance and the sweet smell of apples in the air, creates a simple, natural, and deeply romantic proposal setting that is uniquely Manali.",
    planningDetails: [
      "Ask permission from orchard owners — most are happy to allow couples",
      "Visit in September-October for harvest season with apples on trees",
      "Carry a picnic blanket, local cheese, bread, and fresh apples",
      "The orchards along Naggar Road have the most stunning mountain views",
    ],
    photoOps: "Apple trees laden with fruit, mountain backdrop, picnic under foliage, autumn colours, snow peaks beyond",
    nearbyCelebration: "Lunch at a nearby café or visit a local apple juice factory",
    nearbyHotel: "Apple Country Resort / The Orchard Greens",
  },
  {
    title: "River Camp Bonfire Proposal",
    location: "Beas River camp, near Manali or Naggar",
    category: "Unique",
    bestTime: "6-9 PM (Nov-Mar for bonfire)",
    budget: "₹2,000-5,000 per person for camp",
    budgetLabel: "Medium",
    privacy: "High — private camp setting",
    crowd: "Low — camp guests only",
    altitude: "1,900 m",
    whyItWorks: "River camping along the Beas River offers a unique proposal experience — spending the night in a luxurious tent by the river, with a bonfire, the sound of flowing water, and a sky full of stars. The camp staff can arrange a private dinner by the bonfire with the river as your soundtrack. Proposing by the firelight with the stars above and the river beside you is raw, elemental, and incredibly romantic. It's an experience that connects you to nature and each other.",
    planningDetails: [
      "Book a riverside camp with bonfire facility",
      "The best camps are between Manali and Naggar along the Beas",
      "Request a private dinner setup away from other campers",
      "Carry warm clothes — riverside temperatures drop significantly at night",
    ],
    photoOps: "Bonfire by the river, luxury tent with mountain views, starry sky, riverside dinner setup",
    nearbyCelebration: "Already at the camp — bonfire dinner and stargazing",
    nearbyHotel: "River camp (on-site) / Naggar Castle",
  },
  {
    title: "Vashisht Hot Springs Evening",
    location: "Vashisht Hot Springs, Vashisht Village",
    category: "Unique",
    bestTime: "5-7 PM",
    budget: "Free; ₹100 for private bath",
    budgetLabel: "Low",
    privacy: "Low — public hot springs",
    crowd: "Weekdays: Medium | Weekends: High",
    altitude: "2,100 m",
    whyItWorks: "Vashisht Hot Springs, located in the charming Vashisht Village, is a natural hot spring believed to have healing properties. The warm, mineral-rich water offers a relaxing soak with mountain views. Proposing after a relaxing dip in the hot springs — when you're both warm, relaxed, and happy — creates a natural, unforced moment. The temple atmosphere, the steam rising in the cold mountain air, and the traditional Himachali architecture add cultural richness to the experience.",
    planningDetails: [
      "Visit on a weekday to avoid long queues",
      "Evening is the best time — the steam in the cold air is magical",
      "There is a private bath option for more privacy",
      "Combine with a visit to the Vashisht temple and a walk through the village",
    ],
    photoOps: "Steam rising from hot springs in cold weather, traditional Himachali architecture, temple setting, mountain views",
    nearbyCelebration: "Dinner at a Vashisht café or return to Manali town",
    nearbyHotel: "Vashisht guest houses / The Himalayan by The Manali",
  },

  // ── MANALI TOWN ──
  {
    title: "Mall Road Evening Stroll",
    location: "Mall Road, Manali town centre",
    category: "Town",
    bestTime: "6-8 PM",
    budget: "Free; dinner extra",
    budgetLabel: "Low",
    privacy: "Low — busy pedestrian street",
    crowd: "Weekdays: High | Weekends: Very High",
    altitude: "2,100 m",
    whyItWorks: "Mall Road is the heart of Manali — a bustling pedestrian street lined with shops, bakeries, and restaurants, with the snow-capped peaks visible at the end of the street. The evening atmosphere is vibrant and romantic — fairy lights, the aroma of freshly baked goods, and the buzz of happy travellers. Proposing on Mall Road works if you find a quieter corner or a bench with a mountain view. The contrast of the lively street and an intimate moment creates a memorable story to tell.",
    planningDetails: [
      "Find the quieter sections near the Club House end of Mall Road",
      "The benches near the taxi stand offer the best mountain views",
      "Propose during golden hour (5-6 PM) for the best light",
      "Afterwards, celebrate at one of the bakeries — try the fresh apple pie",
    ],
    photoOps: "Mountain view at the end of Mall Road, fairy-lit street, snow peaks backdrop, Manali town atmosphere",
    nearbyCelebration: "Dinner at a Mall Road restaurant or bakeries like Cafe 1947",
    nearbyHotel: "Snow Crest Resort / Hotel Apple Green",
  },
  {
    title: "Manu Temple Serene Setting",
    location: "Manu Temple, Old Manali",
    category: "Town",
    bestTime: "8-10 AM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — less crowded than Hadimba",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,100 m",
    whyItWorks: "Manu Temple is a peaceful, less-visited temple in Old Manali dedicated to Sage Manu, the progenitor of mankind according to Hindu mythology. The temple is surrounded by ancient deodar trees and offers a quiet, contemplative atmosphere. The wooden pagoda-style architecture and the sound of temple bells create a spiritual backdrop. Proposing here feels grounded in mythology and timelessness — a connection to something ancient and enduring. The temple courtyard with its mountain glimpses is a beautiful, serene proposal spot.",
    planningDetails: [
      "Visit early morning for the most peaceful experience",
      "The temple opens at 8 AM — plan to be there at opening",
      "Combine with a walk through Old Manali's narrow lanes",
      "The temple area has fewer tourists than Hadimba — more privacy",
    ],
    photoOps: "Wooden pagoda temple, ancient deodar trees, temple bells, peaceful courtyard with mountain view",
    nearbyCelebration: "Breakfast at a nearby Old Manali café",
    nearbyHotel: "The Orchard Greens / Apple Country Resort",
  },
  {
    title: "Old Manali Apple Blossom Walk",
    location: "Old Manali village streets and orchards",
    category: "Town",
    bestTime: "9-11 AM (Mar-Apr for blossoms)",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Moderate — village streets",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,100 m",
    whyItWorks: "Old Manali is the bohemian soul of Manali — narrow lanes lined with apple orchards, traditional Himachali houses, colourful cafés, and an atmosphere that feels like a European mountain village. Walking through the apple blossom-covered lanes in spring, with the snow peaks visible above the rooftops, is pure magic. The quiet backstreets of Old Manali offer countless intimate corners — a bench under a cherry blossom tree, a river bridge with mountain views, a hidden garden café. Every corner feels romantic.",
    planningDetails: [
      "Walk through the lanes behind Cafe 1947 for the quietest spots",
      "Spring (March-April) brings apple and cherry blossoms",
      "The walk to the Old Manali bridge offers stunning river and mountain views",
      "Combine with visits to hidden boutiques and art galleries",
    ],
    photoOps: "Narrow village lanes with apple blossoms, traditional houses with slate roofs, mountain views above rooftops",
    nearbyCelebration: "Brunch at a hidden garden café in Old Manali",
    nearbyHotel: "The Orchard Greens / Old Manali guest houses",
  },

  // ── HIDDEN GEMS ──
  {
    title: "Prini Village Riverside",
    location: "Prini Village, 5 km from Manali",
    category: "Hidden Gem",
    bestTime: "4-6 PM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Very High — small village, few tourists",
    crowd: "Weekdays: Almost empty | Weekends: Low",
    altitude: "2,000 m",
    whyItWorks: "Prini is a quiet village just outside Manali, known for the luxurious Himalayan by The Manali resort. But the village itself has beautiful riverside sections along the Beas that are virtually unknown to tourists. The village offers stunning views of the mountains, terraced fields, and a peaceful atmosphere that feels far removed from Manali's tourist bustle. Proposing on the riverbank in Prini, with the mountains towering above and the sound of the river, offers complete privacy and a connection to the real, unfiltered Himachal.",
    planningDetails: [
      "Walk through the village fields to reach the best riverbank spots",
      "The section near The Himalayan resort has easy river access",
      "Visit on a weekday for complete solitude",
      "The sunset light on the mountains from Prini is spectacular",
    ],
    photoOps: "Terraced fields with mountain backdrop, quiet riverbank, traditional village architecture, sunset over peaks",
    nearbyCelebration: "Dinner at The Himalayan or a local dhaba in Prini",
    nearbyHotel: "The Himalayan by The Manali (on-site)",
  },
  {
    title: "Deodar Forest Hidden Clearing",
    location: "Deodar forest, near Hadimba Temple or beyond",
    category: "Hidden Gem",
    bestTime: "9-11 AM",
    budget: "Free",
    budgetLabel: "Low",
    privacy: "Very High — forest clearings offer complete privacy",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,150 m",
    whyItWorks: "The deodar forests surrounding Manali are filled with hidden clearings — small meadows surrounded by towering cedar trees where sunlight filters through the canopy and the air smells of pine and earth. These clearings are perfect for a private, nature-focused proposal. The forest near Hadimba Temple extends for acres, and a short walk off the main path will lead you to secluded spots where only the birds and the wind are your witnesses. Proposing in a forest clearing feels timeless and sacred.",
    planningDetails: [
      "Explore the forest paths behind Hadimba Temple for the best clearings",
      "Carry a small cushion or blanket to sit on",
      "Visit in morning for the best light through the trees",
      "Wear earthy colours — they photograph beautifully in forest settings",
    ],
    photoOps: "Sunlight filtering through deodar trees, forest clearing with mountain glimpses, pine needle carpet, nature setting",
    nearbyCelebration: "Walk to Hadimba Temple or Van Vihar nearby",
    nearbyHotel: "Snow Crest Resort / The Himalayan by The Manali",
  },
  {
    title: "Manali Wildlife Sanctuary Trek",
    location: "Manali Wildlife Sanctuary, near Old Manali",
    category: "Hidden Gem",
    bestTime: "7-10 AM",
    budget: "Free; guide ₹1,000-2,000",
    budgetLabel: "Low",
    privacy: "Very High — remote forest trail",
    crowd: "Weekdays: Very Low | Weekends: Low",
    altitude: "2,300-3,000 m",
    whyItWorks: "The Manali Wildlife Sanctuary offers a beautiful trek through dense deodar and oak forests, with the chance to spot Himalayan wildlife and birds. The trail leads to the Lamadugh Meadow at 3,000 metres — a stunning high-altitude meadow surrounded by mountain peaks. Proposing at Lamadugh after a 3-4 hour trek is incredibly meaningful — you've shared the journey, supported each other, and reached a beautiful destination together. The sense of achievement adds emotional depth to the proposal.",
    planningDetails: [
      "Start early (6-7 AM) for the full experience",
      "Hire a local guide — the trails can be confusing",
      "Carry water, snacks, and warm clothes",
      "The Lamadugh meadow is best reached in summer (May-October)",
    ],
    photoOps: "High-altitude meadow at 3,000 m, 360-degree mountain views, forest trail, alpine flowers in summer",
    nearbyCelebration: "Return to Old Manali for a well-deserved meal at a café",
    nearbyHotel: "Old Manali guest houses / The Orchard Greens",
  },
  {
    title: "Rahala Falls Mountain Proposal",
    location: "Rahala Falls, 16 km from Manali",
    category: "Hidden Gem",
    bestTime: "9 AM - 12 PM",
    budget: "Free; taxi ₹1,000-1,500",
    budgetLabel: "Low",
    privacy: "Moderate — roadside attraction",
    crowd: "Weekdays: Low | Weekends: Medium",
    altitude: "2,500 m",
    whyItWorks: "Rahala Falls is a beautiful waterfall cascading down from a height of about 30 metres, surrounded by lush pine forests and mountain peaks. The waterfall is located on the way to Rohtang Pass, making it a convenient stop that is less crowded than Solang Valley. The mist from the waterfall creates rainbows on sunny days, and the sound of the falling water provides a natural, dramatic backdrop for a proposal. The surrounding forest area offers multiple viewpoints and photo angles.",
    planningDetails: [
      "Visit on a weekday for the fewest crowds",
      "The best photo spot is the platform near the base of the waterfall",
      "Carry a waterproof camera — the mist can affect electronics",
      "Combine with a trip to Gulaba or Rohtang Pass on the same day",
    ],
    photoOps: "30-metre waterfall in forest, mountain peaks behind, rainbows in the mist, pine forest surroundings",
    nearbyCelebration: "Lunch at a dhaba on the way or return to Manali",
    nearbyHotel: "The Himalayan by The Manali / Solang Valley Resort",
  },
];

// ── Editor's Top Picks ──────────────────────────────────────────────────────

const editorPicks: ProposalLocation[] = proposalLocations.filter((loc) => loc.editorsPick);

// ── Internal Links ──────────────────────────────────────────────────────────

const internalLinks = [
  { label: "Proposal Ideas Hub", href: "/proposal-ideas" },
  { label: "Proposal Ideas in India", href: "/proposal-ideas/india" },
  { label: "Goa Proposal Ideas", href: "/proposal-ideas/goa-proposal-ideas" },
  { label: "Udaipur Proposal Ideas", href: "/proposal-ideas/udaipur-proposal-ideas" },
  { label: "Kochi Proposal Ideas", href: "/proposal-ideas/kochi-proposal-ideas" },
  { label: "Low Budget Proposal Ideas", href: "/proposal-ideas/low-budget-proposal-ideas" },
  { label: "Marriage Proposal Ideas at Home", href: "/proposal-ideas/marriage-proposal-ideas-at-home" },
  { label: "Simple Proposal Ideas", href: "/proposal-ideas/simple-proposal-ideas" },
  { label: "Proposal Gifts", href: "/gifts/proposal-gifts" },
  { label: "Romantic Destinations", href: "/travel/romantic-destinations" },
  { label: "Date Ideas", href: "/love-tools/couple-bucket-list-generator" },
  { label: "Love Letters", href: "/love-letters" },
  { label: "Relationship Advice", href: "/relationship-advisor" },
];

// ── TOC ─────────────────────────────────────────────────────────────────────

const tocItems: TOCItem[] = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "quick-facts", label: "Quick Facts" },
  { id: "editors-picks", label: "Editor's Top 5 Picks" },
  { id: "luxury-vs-budget", label: "Luxury vs Budget" },
  { id: "comparison-table", label: "Location Comparison" },
  { id: "best-time", label: "Best Time to Propose" },
  { id: "weather-guide", label: "Weather Guide" },
  { id: "sunrise-vs-sunset", label: "Sunrise vs Sunset" },
  { id: "budget-guide", label: "Budget Guide" },
  { id: "proposal-packages", label: "Proposal Packages" },
  { id: "photography-guide", label: "Photography Guide" },
  { id: "proposal-ideas", label: "25 Best Manali Proposal Ideas" },
  { id: "weekend-itinerary", label: "Weekend Itinerary" },
  { id: "proposal-checklist", label: "Proposal Checklist" },
  { id: "common-mistakes", label: "Mistakes to Avoid" },
  { id: "nearby-experiences", label: "Nearby Experiences" },
  { id: "faq", label: "FAQs" },
];

// ── Category groups for proposal cards ────────────────────────────────────

const groupedCategories = [
  { id: "snow-valley", label: "Snow Valleys" },
  { id: "cafe", label: "Cafés & Riverside" },
  { id: "nature", label: "Nature & Waterfalls" },
  { id: "luxury-resort", label: "Luxury Resorts" },
  { id: "viewpoint", label: "Viewpoints" },
  { id: "unique", label: "Unique Experiences" },
  { id: "town", label: "Manali Town" },
  { id: "hidden-gem", label: "Hidden Gems" },
];

// ── JSON-LD Schema ─────────────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
      logo: "https://www.myloveverse.com/logo.png",
      sameAs: ["https://instagram.com/myloveverseofficial", "https://pinterest.com/myloveverseofficial", "https://facebook.com/myloveverse"],
    },
    {
      "@type": "WebSite",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}" },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "ImageObject",
      "@id": `${CANONICAL_URL}#primaryimage`,
      url: HERO_IMAGE,
      width: 1200,
      height: 630,
      caption: "Manali snow-capped mountains and lush valley — romantic proposal destination in Himachal Pradesh",
      description: "Manali's snow-covered Himalayan peaks and valley — a dream proposal backdrop for couples",
    },
    {
      "@type": "SpeakableSpecification",
      cssSelector: ["#qa-heading", "#quick-answer p", "#facts-heading", "#time-heading", "#budget-heading"],
      xpath: ["//*[@id='qa-heading']", "//*[@id='quick-answer']//p", "//*[@id='facts-heading']", "//*[@id='time-heading']", "//*[@id='budget-heading']"],
    },
    {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
      url: CANONICAL_URL,
      name: "Best Manali Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
      description:
        "Discover 25 unforgettable Manali proposal ideas with snowy mountain views, luxury resorts, cafés, hidden valleys, budgets, best seasons, photographer tips, and planning advice for the perfect proposal.",
      isPartOf: { "@id": "https://www.myloveverse.com/#website" },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      breadcrumb: { "@id": `${CANONICAL_URL}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
        { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
        { "@type": "ListItem", position: 3, name: "Manali Proposal Ideas", item: CANONICAL_URL },
      ],
    },
    {
      "@type": "Article",
      headline: "Best Manali Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
      description:
        "Discover 25 unforgettable Manali proposal ideas with snowy mountain views, luxury resorts, cafés, hidden valleys, budgets, best seasons, photographer tips, and planning advice for the perfect proposal.",
      image: { "@type": "ImageObject", "@id": `${CANONICAL_URL}#primaryimage` },
      author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
      publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } },
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      lastReviewed: REVIEWED_DATE,
      wordCount: 4800,
      inLanguage: "en-IN",
      mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL_URL },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      })),
    },
    {
      "@type": "ItemList",
      itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: loc.title,
        description: loc.whyItWorks,
        url: `${CANONICAL_URL}#${loc.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
      })),
    },
    {
      "@type": "CollectionPage",
      "@id": `${CANONICAL_URL}#collection`,
      url: CANONICAL_URL,
      name: "Best Manali Proposal Ideas (2026): 25 Romantic Places & Planning Guide",
      description:
        "Discover 25 unforgettable Manali proposal ideas with snowy mountain views, luxury resorts, cafés, hidden valleys, budgets, best seasons, photographer tips, and planning advice.",
      mainEntity: { "@type": "ItemList", itemListElement: proposalLocations.map((loc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "CreativeWork", name: loc.title, description: loc.whyItWorks },
      })) },
    },
    {
      "@type": "HowTo",
      name: "How to Plan a Proposal in Manali",
      description: "A comprehensive guide to planning the perfect Manali proposal from choosing locations to budgeting and photography.",
      step: [
        { "@type": "HowToStep", position: 1, name: "Choose the Season", text: "Pick January-March for snow or October-November for clear skies and pleasant weather." },
        { "@type": "HowToStep", position: 2, name: "Set a Budget", text: "Determine your budget from free riverbank proposals to luxury resort packages up to ₹1,50,000." },
        { "@type": "HowToStep", position: 3, name: "Select a Location", text: "Choose from 25 options — snow valleys, cafés, waterfalls, luxury resorts, viewpoints, or hidden gems." },
        { "@type": "HowToStep", position: 4, name: "Book in Advance", text: "Reserve hotels 3-4 weeks ahead, cafés 1-2 weeks ahead, photographers 2-3 weeks ahead." },
        { "@type": "HowToStep", position: 5, name: "Plan the Moment", text: "Coordinate with your photographer, plan the surprise, and arrange post-proposal celebrations." },
      ],
    },
    {
      "@type": "Place",
      name: "Manali",
      description: "Manali is one of India's most romantic hill stations in Himachal Pradesh, known for its snow-capped mountains, pine forests, apple orchards, and adventure activities.",
      address: { "@type": "PostalAddress", addressLocality: "Manali", addressRegion: "Himachal Pradesh", addressCountry: "IN" },
      containedInPlace: { "@type": "City", name: "Manali" },
    },
    {
      "@type": "TouristDestination",
      name: "Manali Romantic Destinations",
      description: "The most romantic proposal spots and destinations in Manali including Solang Valley, Rohtang Pass, Old Manali cafés, and luxury resorts.",
      touristType: "Couples",
      includesAttraction: [
        { "@type": "TouristAttraction", name: "Solang Valley", description: "Snow valley with adventure activities and Himalayan views" },
        { "@type": "TouristAttraction", name: "Rohtang Pass", description: "High-altitude mountain pass at 3,980 metres with snow-capped peaks" },
        { "@type": "TouristAttraction", name: "Old Manali", description: "Bohemian village with riverside cafés and apple orchards" },
        { "@type": "TouristAttraction", name: "Hadimba Temple", description: "16th-century pagoda temple surrounded by cedar forest" },
      ],
    },
  ],
};

// ── Helper: get locations by category ─────────────────────────────────────

function getLocationsByCategory(categoryIds: string[]): ProposalLocation[] {
  const categoryMap: Record<string, string[]> = {
    "snow-valley": ["Snow Valley"],
    cafe: ["Café"],
    nature: ["Nature"],
    "luxury-resort": ["Luxury Resort"],
    viewpoint: ["Viewpoint"],
    unique: ["Unique"],
    town: ["Town"],
    "hidden-gem": ["Hidden Gem"],
  };
  const matching: string[] = [];
  categoryIds.forEach((id) => {
    const cats = categoryMap[id];
    if (cats) matching.push(...cats);
  });
  return proposalLocations.filter((loc) => matching.includes(loc.category));
}

// ── Component ──────────────────────────────────────────────────────────────

export default function ManaliProposalIdeasPage() {
  return (
    <>
      <Script id="manali-proposal-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="min-h-screen bg-white" aria-label="Manali Proposal Ideas Guide">
        {/* ===== HERO ===== */}
        <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
          <SmartImage
            src={HERO_IMAGE}
            alt="Manali snow-covered Himalayan mountains and lush valley — romantic proposal destination in Himachal Pradesh"
            fill
            className="object-cover"
            priority
            variant="hero"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          />
          <span className="sr-only" role="img" aria-label="Manali snow-capped mountains and valley — dream proposal backdrop in Himachal Pradesh"></span>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-1">
              <p className="text-[10px] text-white/40 text-right">Snow-capped Himalayas — Manali proposal backdrop</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
                <span>Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span>Manali</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  {READING_TIME} min read
                </span>
              </div>
              <h1 className="font-['Playfair_Display'] mt-6 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white max-w-[800px]">
                Best Manali Proposal Ideas (2026)
              </h1>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.7] text-white/70 max-w-[600px]">
                From snow-covered Solang Valley proposals and luxury mountain resort setups to cosy Old Manali cafés and hidden waterfall spots — your dream Himalayan proposal starts here.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-[12px] text-white/50">
                <span className="flex items-center gap-1.5">
                  <User size={12} aria-hidden="true" />
                  LoveVerse Editorial Team
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} aria-hidden="true" />
                  Published July 24, 2026
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield size={12} aria-hidden="true" />
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-500/20 px-2.5 py-0.5 text-[11px] font-medium text-green-300">
                    Last Reviewed: July 24, 2026
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-12">
            {/* ===== SIDEBAR / TOC ===== */}
            <aside className="hidden lg:block pt-16" aria-label="Table of Contents">
              <div className="sticky top-24">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B76E79] mb-4">
                  On This Page
                </p>
                <nav className="space-y-2" aria-label="Section navigation">
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-[13px] leading-[1.5] text-[#4a4a4a] transition-colors duration-200 hover:text-[#B76E79]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* ===== MAIN CONTENT ===== */}
            <div className="min-w-0 pt-12 pb-24">
              {/* ===== QUICK ANSWER ===== */}
              <section id="quick-answer" className="scroll-mt-24" aria-labelledby="qa-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Answer
                </p>
                <h2 id="qa-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  What Are the Best Manali Proposal Ideas?
                </h2>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                  <p className="text-[15px] leading-[1.9] text-[#4a4a4a]">
                    The best <strong>Manali proposal ideas</strong> combine the Himalayan town's stunning natural beauty with its unique mountain culture. For a <strong>snow proposal</strong>, Solang Valley's vast glacier bowl with the Dhauladhar range as backdrop is unmatched. Rohtang Pass at 3,980 metres offers a high-altitude snowscape that feels like proposing on top of the world. For <strong>luxury proposals</strong>, The Himalayan by The Manali offers an infinity pool that merges with the mountains — the ultimate in romantic grandeur. <strong>Café proposals</strong> in Old Manali — at Cafe 1947 by the riverside or Johnson Cafe by a crackling fireplace — offer warmth and intimacy. Hidden gems like Sethan Village (untouched snow, zero crowds) and Jogini Waterfall (private forest setting) offer complete seclusion. The best time is January to March for snow or October to November for clear skies and autumn colours.
                  </p>
                </div>
              </section>

              {/* ===== CTR / TRUST BAR ===== */}
              <section className="mt-16" aria-label="Quick overview">
                <div className="rounded-xl border border-[#B76E79]/10 bg-gradient-to-br from-[#FFF9F5] to-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="flex items-center gap-1 text-[13px] text-amber-500" aria-label="5 out of 5 stars">
                      {"★".repeat(5)}
                    </span>
                    <span className="text-[12px] text-[#4a4a4a]/60">Updated 2026</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">25 Handpicked Places</span>
                    <span className="text-[12px] text-[#4a4a4a]/60">·</span>
                    <span className="text-[12px] text-green-600 font-medium">Budget ₹0–₹1,50,000</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {["Snow Proposals", "Café Guide", "Mountain Tips", "Free Checklist", "Budget Planner", "Local Secrets"].map((tag) => (
                      <span key={tag} className="rounded-full border border-[#B76E79]/20 bg-white px-4 py-1.5 text-[11px] font-medium text-[#B76E79]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-[12px] text-[#4a4a4a]/70 border-t border-[#B76E79]/10 pt-4">
                    <span className="flex items-center gap-1">✓ 100+ Proposal Guides</span>
                    <span className="flex items-center gap-1">✓ 50+ Destinations</span>
                    <span className="flex items-center gap-1">Editorially reviewed</span>
                    <span className="flex items-center gap-1">✓ Updated Monthly</span>
                    <span className="flex items-center gap-1">✓ Fact Checked</span>
                  </div>
                </div>
              </section>

              {/* ===== QUICK FACTS TABLE ===== */}
              <section id="quick-facts" className="mt-16 scroll-mt-24" aria-labelledby="facts-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Quick Facts
                </p>
                <h2 id="facts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Manali Proposal at a Glance
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Manali proposal quick facts">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Category</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Option</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Snow</td><td className="py-3 pr-4 font-medium text-[#171717]">Solang Valley</td><td className="py-3 pr-4 text-[#4a4a4a]">Free – ₹3,000</td><td className="py-3 pr-4 text-[#4a4a4a]">10 AM – 3 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Luxury</td><td className="py-3 pr-4 font-medium text-[#171717]">The Himalayan by The Manali</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50,000-1,50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Café</td><td className="py-3 pr-4 font-medium text-[#171717]">Cafe 1947, Old Manali</td><td className="py-3 pr-4 text-[#4a4a4a]">₹1,000-2,500</td><td className="py-3 pr-4 text-[#4a4a4a]">4-6 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Viewpoint</td><td className="py-3 pr-4 font-medium text-[#171717]">Hampta Viewpoint</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunrise</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Hidden</td><td className="py-3 pr-4 font-medium text-[#171717]">Sethan Village</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">9 AM – 4 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Adventure</td><td className="py-3 pr-4 font-medium text-[#171717]">Rohtang Pass</td><td className="py-3 pr-4 text-[#4a4a4a]">₹500-1,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunrise</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Nature</td><td className="py-3 pr-4 font-medium text-[#171717]">Jogini Waterfall</td><td className="py-3 pr-4 text-[#4a4a4a]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">9 AM – 12 PM</td></tr>
                      <tr><td className="py-3 pr-4 text-[#4a4a4a]">Best Season</td><td className="py-3 pr-4 font-medium text-[#171717]">Jan-Mar (Snow)</td><td className="py-3 pr-4 text-[#4a4a4a]">-5°C to 15°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak rates</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== EDITOR'S PICKS ===== */}
              <section id="editors-picks" className="mt-16 scroll-mt-24" aria-labelledby="picks-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Editor's Choice
                </p>
                <h2 id="picks-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Top 5 Manali Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's handpicked selections for the most romantic, memorable, and magical proposal spots in Manali — each chosen for its unique combination of beauty, atmosphere, and proposal potential.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {editorPicks.map((pick, idx) => (
                    <div key={idx} className="group relative rounded-xl border border-[#B76E79]/20 bg-white p-6 transition-all duration-300 hover:border-[#B76E79]/40 hover:shadow-lg">
                      <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#B76E79] text-[11px] font-bold text-white shadow-md">
                        {idx + 1}
                      </div>
                      <Star size={18} className="text-[#B76E79] mb-3" aria-hidden="true" />
                      <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{pick.title}</h3>
                      <p className="mt-2 text-[12px] text-[#B76E79]/70 font-medium">{pick.location}</p>
                      <p className="mt-3 text-[13px] leading-[1.7] text-[#4a4a4a] line-clamp-3">{pick.whyItWorks}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#B76E79]/10 px-3 py-1 text-[11px] font-medium text-[#B76E79]">{pick.budgetLabel}</span>
                        <span className="rounded-full bg-[#B76E79]/10 px-3 py-1 text-[11px] font-medium text-[#B76E79]">{pick.altitude}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== EDITOR'S AWARDS ===== */}
              <section id="editors-awards" className="mt-16 scroll-mt-24" aria-labelledby="awards-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Editor's Awards
                </p>
                <h2 id="awards-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Manali Proposal Awards 2026
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Our editorial team's top picks across key categories to help you make the best choice for your proposal style.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <p className="text-[24px] mb-2">🏆</p>
                    <h3 className="text-[15px] font-bold text-amber-800">Best Overall</h3>
                    <p className="mt-1 text-[13px] font-medium text-amber-700">Solang Valley</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Unbeatable snow views, adventure activities, and accessibility make this the top choice for most couples.</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <p className="text-[24px] mb-2">❄️</p>
                    <h3 className="text-[15px] font-bold text-blue-800">Best Snow Proposal</h3>
                    <p className="mt-1 text-[13px] font-medium text-blue-700">Sethan Village</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Untouched snow, zero crowds, and complete silence — the most intimate snow proposal experience.</p>
                  </div>
                  <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">
                    <p className="text-[24px] mb-2">💎</p>
                    <h3 className="text-[15px] font-bold text-purple-800">Best Luxury</h3>
                    <p className="mt-1 text-[13px] font-medium text-purple-700">The Himalayan by The Manali</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-purple-600">Infinity pool merging with the Himalayas, private butler service, and world-class spa.</p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
                    <p className="text-[24px] mb-2">☕</p>
                    <h3 className="text-[15px] font-bold text-rose-800">Best Café Proposal</h3>
                    <p className="mt-1 text-[13px] font-medium text-rose-700">Cafe 1947</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-rose-600">Riverside fairy-lit setting with the sound of the Manalsu River — pure Old Manali magic.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <p className="text-[24px] mb-2">🌅</p>
                    <h3 className="text-[15px] font-bold text-orange-800">Best Sunrise</h3>
                    <p className="mt-1 text-[13px] font-medium text-orange-700">Hampta Viewpoint</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">Panoramic Himalayan sunrise with alpenglow — the most spectacular morning view in Manali.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <p className="text-[24px] mb-2">🌿</p>
                    <h3 className="text-[15px] font-bold text-green-800">Best Hidden Gem</h3>
                    <p className="mt-1 text-[13px] font-medium text-green-700">Jogini Waterfall</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">A 150-foot waterfall hidden in the forest — private, natural, and deeply romantic.</p>
                  </div>
                </div>
              </section>

              {/* ===== LUXURY VS BUDGET TABLE ===== */}
              <section id="luxury-vs-budget" className="mt-16 scroll-mt-24" aria-labelledby="luxury-budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Comparison
                </p>
                <h2 id="luxury-budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Luxury vs Budget Proposal in Manali
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Manali caters to every budget. Here's how luxury and budget options compare across key factors.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Luxury vs budget proposal comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Factor</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Luxury</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Cost</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50,000 – ₹1,50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">₹0 – ₹5,000</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Location</td><td className="py-3 pr-4 text-[#4a4a4a]">The Himalayan, Manu Allaya, Anantmaya</td><td className="py-3 pr-4 text-[#4a4a4a]">Solang Valley, Beas River, café, forest</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Accommodation</td><td className="py-3 pr-4 text-[#4a4a4a]">5-star luxury resort with spa</td><td className="py-3 pr-4 text-[#4a4a4a]">Budget hotel or homestay</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Photography</td><td className="py-3 pr-4 text-[#4a4a4a]">Professional photographer ₹15,000-25,000</td><td className="py-3 pr-4 text-[#4a4a4a]]">Local photographer ₹3,000-8,000 or selfie</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Dinner</td><td className="py-3 pr-4 text-[#4a4a4a]">Private chef, multi-course, wine pairing</td><td className="py-3 pr-4 text-[#4a4a4a]">Café dinner ₹1,000-2,500</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Decorations</td><td className="py-3 pr-4 text-[#4a4a4a]">Flower petals, candles, special lighting</td><td className="py-3 pr-4 text-[#4a4a4a]">Simple flowers, natural setting</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Privacy</td><td className="py-3 pr-4 text-[#4a4a4a]">Complete — private resort setting</td><td className="py-3 pr-4 text-[#4a4a4a]">Moderate to high (choose wisely)</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Planning Support</td><td className="py-3 pr-4 text-[#4a4a4a]">Dedicated proposal planner included</td><td className="py-3 pr-4 text-[#4a4a4a]">Self-planned or café assistance</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Best For</td><td className="py-3 pr-4 text-[#4a4a4a]">Milestone proposals, luxury seekers</td><td className="py-3 pr-4 text-[#4a4a4a]">Budget-conscious, nature-loving couples</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== COMPARISON TABLE ===== */}
              <section id="comparison-table" className="mt-16 scroll-mt-24" aria-labelledby="comparison-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Compare Locations
                </p>
                <h2 id="comparison-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Manali Proposal Locations Compared
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Compare the top Manali proposal spots across key factors to find your perfect match.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[800px] border-collapse text-left text-[12px]" role="table" aria-label="Manali proposal location comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Location</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Budget</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Privacy</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Scenery</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Snow</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Crowd</th>
                        <th className="py-3 pr-3 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Solang Valley</td><td className="py-3 pr-3 text-[#4a4a4a]">Free – ₹3,000</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium-High</td><td className="py-3 pr-3 text-[#4a4a4a]">Snow proposals, adventure couples</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Rohtang Pass</td><td className="py-3 pr-3 text-[#4a4a4a]">₹500-1,000</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Medium</td><td className="py-3 pr-3 text-[#4a4a4a]">High-altitude, adventure seekers</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Sethan Village</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Almost empty</td><td className="py-3 pr-3 text-[#4a4a4a]">Privacy, untouched snow</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Cafe 1947</td><td className="py-3 pr-3 text-[#4a4a4a]">₹1,000-2,500</td><td className="py-3 pr-3 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]]">Café romantics, intimate vibe</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Jogini Waterfall</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★</td><td className="py-3 pr-3 text-[#4a4a4a]">Low</td><td className="py-3 pr-3 text-[#4a4a4a]">Nature lovers, waterfall setting</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">The Himalayan</td><td className="py-3 pr-3 text-[#4a4a4a]">₹50,000+</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Luxury, milestone proposals</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Manali Treehouse</td><td className="py-3 pr-3 text-[#4a4a4a]">₹3,000-8,000</td><td className="py-3 pr-3 text-[#4a4a4a]">Very High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Private</td><td className="py-3 pr-3 text-[#4a4a4a]">Unique treehouse experience</td></tr>
                      <tr><td className="py-3 pr-3 font-medium text-[#171717]">Hampta Viewpoint</td><td className="py-3 pr-3 text-[#4a4a4a]">Free</td><td className="py-3 pr-3 text-[#4a4a4a]">High</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">★★★</td><td className="py-3 pr-3 text-[#4a4a4a]">Very Low</td><td className="py-3 pr-3 text-[#4a4a4a]">Sunrise panorama, solitude</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== BEST TIME ===== */}
              <section id="best-time" className="mt-16 scroll-mt-24" aria-labelledby="time-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Best Time
                </p>
                <h2 id="time-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Best Time to Propose in Manali
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                    <Snowflake size={20} className="text-blue-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-blue-800">Winter (Dec-Mar)</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-blue-700">Heavy snowfall, snow-covered landscapes</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-blue-600">Temperature: -5°C to 15°C. Best for snow proposals at Solang Valley, Sethan Village, and Rohtang Pass. Peak tourist season — book 4-6 weeks ahead.</p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <Mountain size={20} className="text-green-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-green-800">Spring (Apr-Jun)</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-green-700">Pleasant weather, blooming flowers</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-green-600">Temperature: 15°C to 30°C. Best for apple orchard proposals, trekking, waterfall visits. Clear skies, fewer crowds. Great value hotel rates.</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                    <Coffee size={20} className="text-amber-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-amber-800">Autumn (Sep-Nov)</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-amber-700">Crisp air, golden foliage, clear skies</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-amber-600">Temperature: 10°C to 25°C. Best for café proposals, outdoor photography, and views of snow beginning to form on peaks. Apple harvest season.</p>
                  </div>
                  <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                    <Cloud size={20} className="text-orange-600 mb-2" />
                    <h3 className="text-[15px] font-bold text-orange-800">Monsoon (Jul-Aug)</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-orange-700">Lush green, misty mountains</p>
                    <p className="mt-1 text-[12px] leading-[1.6] text-orange-600">Temperature: 15°C to 25°C. Lush landscapes, fewer tourists, great hotel deals. Occasional rain — have backup indoor plan. Waterfalls at their fullest.</p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Pro Tip:</strong> For snow proposals, plan between mid-December and February for reliable snowfall. The best snow at Solang Valley is in January. For clear mountain views without snow, October and November offer the clearest skies with <strong>Himalayan peaks</strong> visible in all their glory. Weekday visits to all locations — especially Solang Valley, Rohtang Pass, and Mall Road — are significantly less crowded than weekends and public holidays.
                  </p>
                </div>
              </section>

              {/* ===== WEATHER GUIDE ===== */}
              <section id="weather-guide" className="mt-16 scroll-mt-24" aria-labelledby="weather-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Weather Guide
                </p>
                <h2 id="weather-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Manali Weather & Altitude Guide
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Manali weather and altitude guide">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Month</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Avg Temp</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Snowfall</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Crowd</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Hotel Rates</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">January</td><td className="py-3 pr-4 text-[#4a4a4a]">-5°C to 10°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Heavy</td><td className="py-3 pr-4 text-[#4a4a4a]">High</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak</td><td className="py-3 pr-4 text-[#4a4a4a]">Snow proposals, New Year celebration</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">February</td><td className="py-3 pr-4 text-[#4a4a4a]">-2°C to 12°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Heavy</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">High</td><td className="py-3 pr-4 text-[#4a4a4a]">Best snow quality, quieter than Jan</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">March</td><td className="py-3 pr-4 text-[#4a4a4a]">2°C to 16°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Moderate</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Late snow, Holi celebrations</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">April-June</td><td className="py-3 pr-4 text-[#4a4a4a]">10°C to 30°C</td><td className="py-3 pr-4 text-[#4a4a4a]">None</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Low-Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Trekking, apple orchards, flower bloom</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">July-Aug</td><td className="py-3 pr-4 text-[#4a4a4a]">15°C to 25°C</td><td className="py-3 pr-4 text-[#4a4a4a]">None</td><td className="py-3 pr-4 text-[#4a4a4a]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]]">Monsoon romance, budget travel</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">September</td><td className="py-3 pr-4 text-[#4a4a4a]">12°C to 22°C</td><td className="py-3 pr-4 text-[#4a4a4a]">None</td><td className="py-3 pr-4 text-[#4a4a4a]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">Best value, fewer tourists</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">October-November</td><td className="py-3 pr-4 text-[#4a4a4a]">5°C to 20°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Light</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">Clear skies, autumn colours, apple harvest</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">December</td><td className="py-3 pr-4 text-[#4a4a4a]">-3°C to 8°C</td><td className="py-3 pr-4 text-[#4a4a4a]">Heavy</td><td className="py-3 pr-4 text-[#4a4a4a]">Very High</td><td className="py-3 pr-4 text-[#4a4a4a]">Peak</td><td className="py-3 pr-4 text-[#4a4a4a]">Christmas, New Year, winter magic</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
                  <p className="text-[13px] leading-[1.8] text-amber-800">
                    <strong>Altitude Caution:</strong> Manali town is at 2,050 metres. Rohtang Pass at 3,980 metres can cause mild altitude sickness — headaches, dizziness, fatigue. Spend a day in Manali to acclimatise before visiting Rohtang. Carry portable oxygen (available at Manali medical stores) and stay hydrated. Avoid heavy meals and alcohol before high-altitude visits.
                  </p>
                </div>
              </section>

              {/* ===== SUNRISE VS SUNSET ===== */}
              <section id="sunrise-vs-sunset" className="mt-16 scroll-mt-24" aria-labelledby="sun-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Timing
                </p>
                <h2 id="sun-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Sunrise vs Sunset Proposals in Manali
                </h2>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Sunrise vs sunset proposal comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Factor</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Sunrise (6-8 AM)</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Sunset (4:30-6 PM)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Light Quality</td><td className="py-3 pr-4 text-[#4a4a4a]">Soft golden alpenglow on peaks</td><td className="py-3 pr-4 text-[#4a4a4a]">Warm golden hour, dramatic shadows</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Crowds</td><td className="py-3 pr-4 text-[#4a4a4a]">Minimal — almost empty everywhere</td><td className="py-3 pr-4 text-[#4a4a4a]">Moderate to high at popular spots</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Temperature</td><td className="py-3 pr-4 text-[#4a4a4a]">Coldest part of the day</td><td className="py-3 pr-4 text-[#4a4a4a]">Cooling down, pleasant</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Best Locations</td><td className="py-3 pr-4 text-[#4a4a4a]">Hampta Viewpoint, Rohtang Pass, Solang Valley</td><td className="py-3 pr-4 text-[#4a4a4a]">Cafe 1947, The Himalayan, Naggar Castle</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Photography</td><td className="py-3 pr-4 text-[#4a4a4a]">Alpenglow — peaks turn pink/orange</td><td className="py-3 pr-4 text-[#4a4a4a]">Golden light on faces, warm tones</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Atmosphere</td><td className="py-3 pr-4 text-[#4a4a4a]">Peaceful, fresh, meditative</td><td className="py-3 pr-4 text-[#4a4a4a]]">Romantic, celebratory, vibrant</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Recommendation</td><td className="py-3 pr-4 text-[#4a4a4a]">Best for nature lovers and private proposals</td><td className="py-3 pr-4 text-[#4a4a4a]">Best for café and luxury resort proposals</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== BUDGET GUIDE ===== */}
              <section id="budget-guide" className="mt-16 scroll-mt-24" aria-labelledby="budget-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Budget Guide
                </p>
                <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Manali Proposal Budget Guide
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Manali offers proposal options from completely free to ultra-luxury. Here's what to expect at each budget level.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Manali proposal budget guide">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Budget Level</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Cost Range</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">What's Included</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Free</td><td className="py-3 pr-4 text-[#4a4a4a]">₹0</td><td className="py-3 pr-4 text-[#4a4a4a]">Public spots — Solang snowfield, Beas River, forest clearings</td><td className="py-3 pr-4 text-[#4a4a4a]">Sethan Village, Hampta Viewpoint, Van Vihar</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Budget</td><td className="py-3 pr-4 text-[#4a4a4a]">Under ₹2,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Café meal, flowers, local photographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Cafe 1947, Old Manali cafés, Hadimba forest</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Low</td><td className="py-3 pr-4 text-[#4a4a4a]">₹2,000-5,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Fine dining dinner, cake, decorations</td><td className="py-3 pr-4 text-[#4a4a4a]">The Lazy Dog, Johnson Cafe, Mall Road dinner</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Medium</td><td className="py-3 pr-4 text-[#4a4a4a]">₹5,000-15,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Private treehouse, photographer, bonfire dinner</td><td className="py-3 pr-4 text-[#4a4a4a]">Manali Treehouse, river camp, club resort</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">High</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-50,000</td><td className="py-3 pr-4 text-[#4a4a4a]]">Luxury hotel dinner, setup, videographer</td><td className="py-3 pr-4 text-[#4a4a4a]">Manu Allaya, Anantmaya, Club Mahindra</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Ultra Luxury</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50,000+</td><td className="py-3 pr-4 text-[#4a4a4a]">Full proposal package, private events, spa</td><td className="py-3 pr-4 text-[#4a4a4a]">The Himalayan by The Manali</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-6">
                    <h3 className="text-[15px] font-bold text-green-800 mb-3">Money-Saving Tips</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Visit in September or April-May for 30-50% lower hotel rates
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Public spots like Solang snowfield and riverbanks are free — spend on flowers and photos
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-green-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                        Old Manali cafés offer amazing riverside settings for under ₹1,500 per couple
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
                    <h3 className="text-[15px] font-bold text-amber-800 mb-3">What Costs What</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Bus from Delhi to Manali: ₹800-2,000 per person (Volvo)
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Mid-range hotel: ₹3,000-6,000 per night
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Proposal photographer: ₹5,000-20,000
                      </li>
                      <li className="flex items-start gap-2 text-[12px] leading-[1.6] text-amber-700">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
                        Taxi to Solang Valley: ₹1,500-2,500 round trip
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== PROPOSAL PACKAGES ===== */}
              <section id="proposal-packages" className="mt-16 scroll-mt-24" aria-labelledby="packages-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Packages
                </p>
                <h2 id="packages-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Manali Proposal Packages
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Several luxury resorts in Manali offer dedicated proposal packages. Here's a comparison to help you choose.
                </p>
                <div className="mt-8 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-[13px]" role="table" aria-label="Manali proposal packages comparison">
                    <thead>
                      <tr className="border-b-2 border-[#B76E79]/20">
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Hotel</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Package Name</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Price Range</th>
                        <th className="py-3 pr-4 font-bold text-[#171717]" scope="col">Key Features</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/5">
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">The Himalayan</td><td className="py-3 pr-4 text-[#4a4a4a]">Himalayan Romance</td><td className="py-3 pr-4 text-[#4a4a4a]">₹50,000-1,50,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Infinity pool setup, private dinner, spa, photographer, butler</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Manu Allaya</td><td className="py-3 pr-4 text-[#4a4a4a]">Valley of Love</td><td className="py-3 pr-4 text-[#4a4a4a]">₹25,000-60,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Sunset deck dinner, flowers, photographer, spa access</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Anantmaya Resort</td><td className="py-3 pr-4 text-[#4a4a4a]">Hilltop Romance</td><td className="py-3 pr-4 text-[#4a4a4a]">₹20,000-45,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Lawn dinner setup, flower decorations, photographer</td></tr>
                      <tr><td className="py-3 pr-4 font-medium text-[#171717]">Club Mahindra Madhuban</td><td className="py-3 pr-4 text-[#4a4a4a]">Riverside Romance</td><td className="py-3 pr-4 text-[#4a4a4a]">₹15,000-35,000</td><td className="py-3 pr-4 text-[#4a4a4a]">Deck dinner, streamside setup, celebrations team</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ===== PHOTOGRAPHY GUIDE ===== */}
              <section id="photography-guide" className="mt-16 scroll-mt-24" aria-labelledby="photo-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Photography
                </p>
                <h2 id="photo-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Manali Proposal Photography Guide
                </h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Times for Photos</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Golden hour in Manali — the first hour after sunrise and the last hour before sunset — provides the most flattering natural light for proposal photos. In snow, the golden light creates a warm glow against the white landscape. For Solang Valley proposals, late morning (10-11 AM) offers the best balance of light and temperature. For café proposals in Old Manali, the 4-5 PM window captures the fairy lights coming on against the fading daylight. Always face the light source for the best skin tones.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Hiring a Photographer in Manali</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Hire a Manali-based photographer who knows the snow conditions and lighting. Many Shimla and Delhi photographers also travel to Manali for shoots. A hidden photographer with a telephoto lens (70-200mm) can capture the candid surprise moment from a distance. Budget ₹5,000-20,000 for a professional proposal shoot. In snow, ensure the photographer has weather-sealed gear — cold drains batteries fast. Ask for sample snow proposal galleries before booking.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Best Photo Locations</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Solang Valley offers the most dramatic snow proposal backdrop — the vast white field with the Dhauladhar range creates a stunning contrast. Cafe 1947's riverside tables with fairy lights offer the best café photography. Hampta Viewpoint at sunrise provides an unmatched panorama for epic wide shots. The Himalayan's infinity pool merging with mountains creates a luxury lifestyle image. For candid forest shots, the deodar forest near Hadimba Temple with sunlight filtering through trees is magical.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Camera size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Snow Photography Tips</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Snow reflects light — adjust camera exposure by +1 to +1.7 stops to avoid grey-looking snow. Use a polarizing filter to reduce glare and enhance the blue sky. Keep spare batteries in an inner pocket — cold drains them fast. For snowfall proposals, use a fast shutter speed (1/250+) to freeze snowflakes. Wear contrasting colours against snow — deep red, navy, or forest green pop beautifully. A telephoto lens (85mm or 135mm) creates beautiful compression with the mountains as backdrop.
                    </p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-5">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Photography Tip:</strong> For snow proposals, avoid shooting in direct afternoon sunlight (12-3 PM) when the overhead light creates harsh shadows on faces and the snow is too bright. Early morning (7-10 AM) offers the best light quality. In cafés, position yourselves facing the window to capture natural light on your faces. Always ask your photographer to scout the location at the same time of day beforehand to plan the best angles.
                  </p>
                </div>
              </section>

              {/* ===== 25 PROPOSAL IDEAS ===== */}
              <section id="proposal-ideas" className="mt-16 scroll-mt-24" aria-labelledby="ideas-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  The Complete List
                </p>
                <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  25 Best Manali Proposal Ideas
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Explore our curated selection of 25 Manali proposal locations, organised by category. Each includes planning tips, budget information, and photography advice.
                </p>

                {/* Category Navigation */}
                <nav className="mt-8 flex flex-wrap gap-2" aria-label="Proposal categories">
                  {groupedCategories.map((cat) => (
                    <a
                      key={cat.id}
                      href={`#cat-${cat.id}`}
                      className="rounded-full border border-[#B76E79]/20 px-4 py-2 text-[12px] font-medium text-[#4a4a4a] transition-all duration-200 hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5 hover:text-[#B76E79]"
                    >
                      {cat.label}
                    </a>
                  ))}
                </nav>

                {/* Category Sections */}
                {groupedCategories.map((cat) => {
                  const locations = getLocationsByCategory([cat.id]);
                  if (locations.length === 0) return null;
                  return (
                    <section key={cat.id} id={`cat-${cat.id}`} className="mt-16 scroll-mt-24" aria-labelledby={`cat-${cat.id}-heading`}>
                      <h3 id={`cat-${cat.id}-heading`} className="font-['Playfair_Display'] text-[24px] sm:text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171717] border-b border-[#B76E79]/20 pb-4">
                        {cat.label}
                      </h3>
                      <div className="mt-8 grid gap-8 sm:grid-cols-2">
                        {locations.map((loc, idx) => (
                          <article key={idx} className="group rounded-xl border border-[#171717]/10 p-6 transition-all duration-300 hover:border-[#B76E79]/30 hover:shadow-md" aria-label={loc.title}>
                            <div className="flex items-start justify-between gap-4">
                              <h4 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] group-hover:text-[#B76E79] transition-colors duration-300">
                                {loc.title}
                              </h4>
                              {loc.editorsPick && (
                                <span className="shrink-0 rounded-full bg-[#B76E79]/10 px-3 py-1 text-[10px] font-semibold text-[#B76E79]">
                                  Editor's Pick
                                </span>
                              )}
                            </div>
                            <p className="mt-2 text-[12px] text-[#B76E79]/70 font-medium flex items-center gap-1.5">
                              <MapPin size={12} aria-hidden="true" />
                              {loc.location}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.budgetLabel}</span>
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.altitude}</span>
                              <span className="rounded-full bg-[#171717]/5 px-3 py-1 text-[11px] text-[#4a4a4a]">{loc.privacy}</span>
                            </div>
                            <p className="mt-4 text-[13px] leading-[1.8] text-[#4a4a4a]">{loc.whyItWorks}</p>
                            <div className="mt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-2">Planning Tips</p>
                              <ul className="space-y-1.5">
                                {loc.planningDetails.map((tip, tipIdx) => (
                                  <li key={tipIdx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                    <CheckCircle size={12} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Photo Ops</p>
                              <p className="text-[12px] leading-[1.6] text-[#4a4a4a]">{loc.photoOps}</p>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Celebrate After</p>
                              <p className="text-[12px] leading-[1.6] text-[#4a4a4a]">{loc.nearbyCelebration}</p>
                            </div>
                            <div className="mt-4 border-t border-[#171717]/5 pt-4">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B76E79]/60 mb-1">Nearby Hotel</p>
                              <p className="text-[12px] leading-[1.6] text-[#4a4a4a]">{loc.nearbyHotel}</p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </section>

              {/* ===== WEEKEND ITINERARY ===== */}
              <section id="weekend-itinerary" className="mt-24 scroll-mt-24" aria-labelledby="itinerary-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Itinerary
                </p>
                <h2 id="itinerary-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Manali Proposal Weekend Itinerary
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A perfectly planned 3-day Manali proposal weekend combining romance, snow, and celebration.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 1</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-3">Arrival & Old Manali</h3>
                    <ul className="space-y-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Check into your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Walk through Old Manali lanes</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Sunset coffee at Cafe 1947 riverside</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Dinner at Johnson Cafe</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 2</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-3">The Proposal Day</h3>
                    <ul className="space-y-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Sunrise at Solang Valley or Hampta Viewpoint</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Lunch at a café in Old Manali</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" /><strong>THE PROPOSAL</strong> — planned spot</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Celebration dinner at a fine dining restaurant</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] mb-2">Day 3</p>
                    <h3 className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717] mb-3">Celebration & Departure</h3>
                    <ul className="space-y-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Late breakfast at your hotel</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Visit Jogini Waterfall or Hadimba Temple</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Shopping at Mall Road for souvenirs</li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="mt-0.5 shrink-0 text-green-500" />Depart with memories to last a lifetime</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ===== PROPOSAL CHECKLIST ===== */}
              <section id="proposal-checklist" className="mt-24 scroll-mt-24" aria-labelledby="checklist-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Checklist
                </p>
                <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Manali Proposal Planning Checklist
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  A practical checklist to ensure nothing is missed in your Manali proposal planning.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { item: "Choose proposal location and book 3-4 weeks ahead", done: true },
                    { item: "Book transport to Manali (bus, flight to Kullu, or self-drive)", done: true },
                    { item: "Reserve hotel for the proposal weekend", done: true },
                    { item: "Hire proposal photographer and confirm timing", done: true },
                    { item: "Arrange the ring — keep it in hotel safe till the moment", done: false },
                    { item: "Book post-proposal celebration dinner", done: false },
                    { item: "Plan backup option in case of snow closure or weather", done: false },
                    { item: "Coordinate surprise elements with hotel or café", done: false },
                    { item: "Check Rohtang Pass permit requirements if applicable", done: false },
                    { item: "Pack winter clothes — heavy woollens, gloves, thermals", done: false },
                    { item: "Carry portable oxygen for high-altitude spots", done: false },
                    { item: "Write down your proposal words if you're nervous", done: false },
                  ].map((check, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-lg border border-[#171717]/10 p-4">
                      <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        check.done ? "border-green-500 bg-green-50" : "border-[#B76E79]/30"
                      }`}>
                        {check.done && <CheckCircle size={14} className="text-green-500" />}
                      </div>
                      <p className={`text-[13px] leading-[1.6] ${check.done ? "text-[#4a4a4a] line-through opacity-50" : "text-[#171717]"}`}>
                        {check.item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== COMMON MISTAKES ===== */}
              <section id="common-mistakes" className="mt-24 scroll-mt-24" aria-labelledby="mistakes-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Mistakes to Avoid
                </p>
                <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Common Manali Proposal Mistakes
                </h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { mistake: "Not checking road conditions before winter travel", fix: "Manali's highway can close due to snow. Check Himachal Road Transport Corporation updates and carry snow chains. Book a 4×4 taxi if travelling in heavy snow." },
                    { mistake: "Proposing at Solang Valley on a weekend afternoon", fix: "Solang Valley gets extremely crowded on weekends and holidays. Go on a Monday-Thursday morning (9-11 AM) for a near-private experience with better photo opportunities." },
                    { mistake: "Forgetting acclimatisation before Rohtang Pass", fix: "Rohtang Pass at 3,980 metres can cause altitude sickness. Spend a full day in Manali (2,050m) before visiting. Carry portable oxygen and avoid alcohol the night before." },
                    { mistake: "Not booking Cafe 1947 riverside table in advance", fix: "Cafe 1947's riverside tables are the most sought-after. Book at least 3-5 days in advance during peak season. Request the table closest to the river." },
                    { mistake: "Underestimating cold weather for proposal outfits", fix: "Winter temperatures drop to -5°C. Wear thermal layers under your proposal outfit. Keep the ring in an inner pocket — cold metal can be a shock when slipped on a finger." },
                    { mistake: "Not having a backup plan for snow proposals", fix: "Snowfall can limit access to Solang Valley and Rohtang. Always have an indoor backup — a cosy café proposal or a luxury hotel setup — in case of heavy snow or road closures." },
                  ].map((item, idx) => (
                    <div key={idx} className="rounded-xl border border-[#B76E79]/10 p-5">
                      <p className="text-[13px] font-bold text-[#171717] mb-1">
                        <span className="text-[#B76E79]">Mistake {idx + 1}:</span> {item.mistake}
                      </p>
                      <p className="text-[13px] leading-[1.6] text-[#4a4a4a]">
                        <strong>Fix:</strong> {item.fix}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ===== NEARBY ROMANTIC EXPERIENCES ===== */}
              <section id="nearby-experiences" className="mt-24 scroll-mt-24" aria-labelledby="nearby-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Nearby Experiences
                </p>
                <h2 id="nearby-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Romantic Experiences Near Manali
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                  Extend your proposal celebration with these romantic experiences in and around Manali.
                </p>
                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Visit Naggar Castle</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      A 20-minute drive from Manali, Naggar Castle is a 15th-century castle with stunning valley views, a heritage restaurant, and the nearby Roerich Art Gallery. Perfect for a romantic afternoon away from the crowds.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Hot Springs at Vashisht</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      The natural hot springs at Vashisht Village offer a relaxing soak with mountain views. The warm, mineral-rich water is perfect for unwinding after the proposal. The adjacent temple and village lanes add cultural charm.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                    <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Solang Adventure Day</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Turn your proposal trip into an adventure with paragliding, zorbing, skiing, and snow tube rides at Solang Valley. Shared adrenaline creates lasting memories and makes the proposal story even more exciting.
                    </p>
                  </div>
                </div>
              </section>

              {/* ===== FAQ ===== */}
              <section id="faq" className="mt-24 scroll-mt-24" aria-labelledby="faq-heading">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Frequently Asked Questions
                </p>
                <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Everything About Manali Proposal Ideas
                </h2>
                <div className="mt-10 space-y-4">
                  {faqItems.map((faq) => (
                    <details key={faq.question} className="group border-b border-[#171717]/10 pb-4">
                      <summary className="flex cursor-pointer items-center justify-between py-3 text-[15px] font-medium text-[#171717] marker:hidden">
                        {faq.question}
                        <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                      </summary>
                      <div className="mt-2 text-[14px] leading-[1.9] text-[#4a4a4a]">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>

              {/* ===== RELATED GUIDES ===== */}
              <section id="related" className="mt-24 scroll-mt-24" aria-labelledby="related-heading">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                    Related Guides
                  </p>
                  <h2 id="related-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                    More LoveVerse Guides for Your Proposal
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                    Planning a proposal involves more than choosing a location. Find the perfect words, gifts, and ideas to complement your Manali proposal.
                  </p>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {internalLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                    >
                      <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                        {link.label}
                      </span>
                      <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>

              {/* ===== EXPLORE MORE DESTINATIONS ===== */}
              <section className="mt-16 scroll-mt-24" aria-labelledby="destinations-heading">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                    More Destinations
                  </p>
                  <h2 id="destinations-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                    Explore More Proposal Destinations
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                    Planning a proposal in another Indian city? Explore our destination-specific guides.
                  </p>
                </div>
                <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { label: "Goa", href: "/proposal-ideas/goa-proposal-ideas" },
                    { label: "Udaipur", href: "/proposal-ideas/udaipur-proposal-ideas" },
                    { label: "Kochi", href: "/proposal-ideas/kochi-proposal-ideas" },
                    { label: "Chennai", href: "/proposal-ideas/chennai-proposal-ideas" },
                    { label: "Kolkata", href: "/proposal-ideas/kolkata-proposal-ideas" },
                    { label: "Mumbai", href: "/proposal-ideas/mumbai-proposal-ideas" },
                    { label: "Hyderabad", href: "/proposal-ideas/hyderabad-proposal-ideas" },
                    { label: "Visakhapatnam", href: "/proposal-ideas/visakhapatnam-proposal-ideas" },
                    { label: "Bangalore", href: "/proposal-ideas/bangalore-proposal-ideas" },
                    { label: "Pune", href: "/proposal-ideas/pune-proposal-ideas" },
                    { label: "Delhi", href: "/proposal-ideas/delhi-proposal-ideas" },
                    { label: "India Proposal Ideas", href: "/proposal-ideas/india" },
                  ].map((dest) => (
                    <Link
                      key={dest.label}
                      href={dest.href}
                      className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-5 py-4 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                    >
                      <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                        {dest.label}
                      </span>
                      <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </section>

              {/* ===== EEAT / TRUST SECTION ===== */}
              <section className="mt-24" aria-labelledby="trust-heading">
                <div className="border-t border-[#171717]/10 pt-16">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                    How We Research
                  </p>
                  <h2 id="trust-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                    Our Approach to Quality Content
                  </h2>
                </div>
                <div className="mt-10 grid gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Star size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Thorough Research</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Our editorial team researches each Manali proposal location using official Himachal Pradesh Tourism Board information, verified hotel resources, and local community knowledge.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <MapPin size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Locally Informed</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Location details are compiled from official sources, Himachal Tourism Development Corporation, and verified traveller experiences. We update our information as venues and prices change.
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#171717]/10 p-6">
                    <Shield size={24} className="text-[#B76E79]" aria-hidden="true" />
                    <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Genuinely Helpful</h3>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                      Every tip, budget estimate, and planning suggestion is designed to help you plan a successful, stress-free proposal. We focus on practical, actionable advice you can use immediately.
                    </p>
                  </div>
                </div>
                <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Our editorial process:</strong> Every guide on LoveVerse is researched, written and fact-checked by our editorial team. We use official tourism information, local resources, and community knowledge to ensure accuracy. Budget figures are estimates and may vary. All location information was verified as of July 2026. <strong>Who this guide is for:</strong> Couples planning a proposal in Manali who want detailed, location-specific advice on where to propose, how much it costs, and how to plan the perfect moment.
                  </p>
                </div>
                <div className="mt-4 rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6">
                  <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                    <strong>Sources reviewed:</strong> Himachal Pradesh Tourism Board (official website), hotel booking platforms (Booking.com, Expedia), verified guest reviews, Manali wedding photographer portfolios, and local hospitality industry contacts. Prices and availability verified as of July 2026.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                  <Shield size={12} aria-hidden="true" />
                  <span>Updated by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 24, 2026</span>
                  <span className="mx-2">|</span>
                  <span>Sources: Himachal Tourism Board, hotel booking platforms, local hospitality resources</span>
                </div>
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <p className="text-[12px] leading-[1.7] text-amber-800">
                    <strong>Disclaimer:</strong> Proposal ideas and suggestions on LoveVerse are for informational and inspirational purposes only. Every relationship is unique, and we recommend adapting any idea to suit your partner's personality and preferences. Budget figures are estimates and may vary. Always verify current prices and availability directly with venues and service providers. Road conditions and snow levels vary seasonally — check local updates before travelling.
                  </p>
                </div>
              </section>

            </div>
          </div>
        </div>

        {/* ===== FINAL CTA ===== */}
        <section className="mt-40 relative overflow-hidden bg-[#171717] -mx-0 px-4 sm:px-6 lg:px-8 py-24 sm:py-32" aria-labelledby="footer-cta-heading">
          <div className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/10 via-transparent to-[#5D2333]/20" />
          <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[#B76E79]/5 blur-[120px]" />
          <div className="absolute bottom-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-[#5D2333]/10 blur-[120px]" />

          <div className="relative z-10 text-center max-w-[700px] mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Your Love Story Starts Here
            </p>
            <h2 id="footer-cta-heading" className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              Ready to Pop the Question in
              <span className="block italic text-[#B76E79]">Manali?</span>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              From snow-covered Solang Valley proposals to cosy riverside cafés in Old Manali, luxury infinity pool setups at The Himalayan to hidden waterfall settings at Jogini — choose your perfect Himalayan spot and create a Manali proposal they'll treasure forever.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/proposal-ideas"
                className="inline-flex items-center gap-3 border-b-2 border-[#B76E79] pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:text-[#B76E79]"
              >
                Explore All Proposal Ideas
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/quotes"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Proposal Quotes
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/gifts/proposal-gifts"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Proposal Gifts
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}