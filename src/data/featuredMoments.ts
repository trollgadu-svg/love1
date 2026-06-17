export interface FeaturedCelebration {
  id: number;
  type: "Proposal" | "Anniversary" | "Birthday" | "Love Dedication" | "Engagement" | "Milestone";
  title: string;
  couple: string;
  description: string;
  featured: boolean;
  coverImage: string;
  gallery: string[];
  videos: string[];
  date: string;

  // Premium Badges
  featuredOnLoveVerse: boolean;
  liveNow: boolean;
  premiumPlacement: boolean;
  verifiedCelebration: boolean;

  // Dedication Format
  fromName: string;
  toName: string;
  dedicationMessage: string;
  dedicationType: "From" | "To" | "Dedicated To";

  // Featured Duration
  duration: "24 Hours" | "3 Days" | "7 Days";
  featuredUntil: string; // ISO date string
  remainingSeconds: number; // calculated on fetch, dynamic on frontend

  // Trust
  celebrationTag: string; // e.g. "Premium Spotlight", "Live Now"
  audience: string;

  // Prestige
  celebrationId: string; // Unique premium celebration ID
  verificationBadge: boolean;
  placementStatus: "Active" | "Ending Soon" | "Featured";
}

export const featuredCelebrations: FeaturedCelebration[] = [
  {
    id: 1,
    type: "Proposal",
    title: "She Said Yes Under The Paris Stars",
    couple: "Sai ❤️ Deepu",
    description:
      "A breathtaking rooftop proposal at sunset, surrounded by fairy lights, fresh florals, and an unforgettable symphony of emotions. Featured as LoveVerse's premium celebration of the week. Every detail was curated to create a magical moment that will be remembered forever — from the handwritten letter to the custom melody playing as she walked in.",
    featured: true,
    coverImage: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.47_AM_ajjfzn.jpg",
    gallery: [
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.47_AM_ajjfzn.jpg",
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.48_AM_nxrncq.jpg",
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.49_AM_zjqjtk.jpg",
    ],
    videos: ["https://res.cloudinary.com/dsxxjksi2/video/upload/v1779089806/Screen_Recording_2026-01-29_142917_quki20.mp4"],
    date: "Featured Today",

    // Premium Badges
    featuredOnLoveVerse: true,
    liveNow: true,
    premiumPlacement: true,
    verifiedCelebration: true,

    // Dedication
    fromName: "Sai",
    toName: "Deepu",
    dedicationMessage: "To the woman who made my world complete — every star in the sky dims compared to the light you bring into my life. You are my yesterday, my today, and my forever.",
    dedicationType: "Dedicated To",

    // Duration
    duration: "7 Days",
    featuredUntil: "2026-06-24T23:59:59Z",
    remainingSeconds: 604800,

    // Trust
    celebrationTag: "Premium Spotlight",
    audience: "10K+ views worldwide",

    // Prestige
    celebrationId: "LVC-PRM-2026-0001",
    verificationBadge: true,
    placementStatus: "Featured",
  },
  {
    id: 2,
    type: "Anniversary",
    title: "Five Beautiful Years of Forever",
    couple: "Rahul ❤️ Priya",
    description:
      "A luxury candlelit anniversary celebration with family, friends, and a love that grows stronger with every passing moment. Honored with LoveVerse Verified Celebration status. The evening featured a private garden dinner, a live acoustic performance of their wedding song, and a heartfelt toast that moved everyone to tears.",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80",
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&q=80",
    ],
    videos: [],
    date: "Featured Today",

    featuredOnLoveVerse: true,
    liveNow: true,
    premiumPlacement: true,
    verifiedCelebration: true,

    fromName: "Rahul",
    toName: "Priya",
    dedicationMessage: "Five years ago I found my home in your heart. Today I celebrate every laugh, every tear, and every beautiful moment that led us here. Thank you for being my greatest adventure.",
    dedicationType: "From",

    duration: "3 Days",
    featuredUntil: "2026-06-20T23:59:59Z",
    remainingSeconds: 259200,

    celebrationTag: "Verified Celebration",
    audience: "5.5K+ views worldwide",

    celebrationId: "LVC-PRM-2026-0002",
    verificationBadge: true,
    placementStatus: "Featured",
  },
  {
    id: 3,
    type: "Birthday",
    title: "The Surprise She Never Expected",
    couple: "Karthik ❤️ Ananya",
    description:
      "An extraordinary birthday surprise crafted with love — a private dinner under a canopy of roses, live music, and a celebration that left her speechless. Premium Placement by LoveVerse. Every rose petal, every candle, every note of music was chosen to reflect her beauty and the depth of his love.",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=800&q=80",
      "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=800&q=80",
    ],
    videos: [],
    date: "Featured Today",

    featuredOnLoveVerse: true,
    liveNow: true,
    premiumPlacement: true,
    verifiedCelebration: false,

    fromName: "Karthik",
    toName: "Ananya",
    dedicationMessage: "To the girl who makes birthdays feel like magic. You deserve every rose, every candle, and every moment of this celebration. Happy birthday, my love.",
    dedicationType: "Dedicated To",

    duration: "24 Hours",
    featuredUntil: "2026-06-18T23:59:59Z",
    remainingSeconds: 82800,

    celebrationTag: "Live Now",
    audience: "3.2K+ views worldwide",

    celebrationId: "LVC-PRM-2026-0003",
    verificationBadge: false,
    placementStatus: "Active",
  },
];

// Admin sections config - easily editable, scalable
export interface CelebrationSection {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  celebrationIds: number[];
}

export const celebrationSections: CelebrationSection[] = [
  {
    id: "premium-spotlight",
    title: "Premium Spotlight",
    subtitle: "Handpicked celebrations receiving global recognition",
    badge: "FEATURED ON LOVEVERSE",
    celebrationIds: [1, 2, 3],
  },
  {
    id: "live-now",
    title: "Live Now",
    subtitle: "Celebrations currently live and trending worldwide",
    badge: "LIVE CELEBRATION",
    celebrationIds: [1, 2],
  },
  {
    id: "most-viewed",
    title: "Most Viewed This Week",
    subtitle: "The celebrations capturing hearts around the globe",
    badge: "PREMIUM SPOTLIGHT",
    celebrationIds: [1],
  },
];

export const trustIndicators = {
  totalCelebrations: "10,000+",
  worldwideAudience: "120+ Countries Reached",
  premiumSpotlights: "Premium Featured Experience",
  romanticImpressions: "Millions Of Romantic Impressions",
  globalPlacement: "24/7 Global Spotlight Placement",
  description: "Premium featured celebration platform where special moments receive exclusive visibility worldwide on LoveVerse.",
};

