export interface FeaturedCelebration {
  id: number;
  type: "Proposal" | "Anniversary" | "Proposal"| "Birthday" | "Love Dedication" | "Engagement" | "Milestone" | "Secret Message" | "Other";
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
    title: "She Said Yes Finally!",
    couple: "raju ❤️ shalini",
    description:
      "A breathtaking rooftop proposal at sunset, surrounded by fairy lights, fresh florals, and an unforgettable symphony of emotions. Featured as LoveVerse's premium celebration of the week. Every detail was curated to create a magical moment that will be remembered forever — from the handwritten letter to the custom melody playing as she walked in.",
    featured: false,
    coverImage: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.47_AM_ajjfzn.jpg",
    gallery: [
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.47_AM_ajjfzn.jpg",
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.48_AM_nxrncq.jpg",
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.49_AM_zjqjtk.jpg",
    ],
    videos: [],
    date: "Featured Today",

    // Premium Badges
    featuredOnLoveVerse: false,
    liveNow: false,
    premiumPlacement: true,
    verifiedCelebration: true,

    // Dedication
    fromName: "Sai",
    toName: "Deepu",
    dedicationMessage: "To the woman who made my world complete — every star in the sky dims compared to the light you bring into my life. You are my yesterday, my today, and my forever.",
    dedicationType: "Dedicated To",

    // Duration
    duration: "7 Days",
    featuredUntil: "2026-07-07T23:59:59Z",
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
    type: "Proposal",
    title: "Anonymous Proposal from Gvp College Rushikonda Vizag",
    couple: "Pradeep ❤️ Supriya",
    description:
      "Ee message ni prapancham chustundi... kani deeni artham poorthiga ardham chesukogalige okkate vyakti nuvve. Naa hrudayam nundi vachina prati maata nee kosame.",
    featured: true,
    coverImage: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_ben-white-tX4-tYibILg-unsplash_bzwbro.webp",
    gallery: [
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_leo_visions-hqUkno6qO9Q-unsplash_1_zvijnq.webp",
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_marija-zaric-TbPbCoDrmKE-unsplash_qvha7t.webp",
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_gift-habeshaw-Fs_c9Dh4BZU-unsplash_1_dagbc3.webp",
    ],
    videos: [],
    date: "Featured Today",

    featuredOnLoveVerse: true,
    liveNow: true,
    premiumPlacement: true,
    verifiedCelebration: true,

    fromName: "Pradeep",
    toName: "Supriya",
    dedicationMessage: "Hi nv ante nak chala istam, ee vishyam ni daggaraki vachi cheppalani enni sarlu prayatninchina nak dairyam saripoledu. Nen ninnu ela dooram nunchi chusthune brathike galanu. But nik ee vishyam cheppakundane dooram aipotha emo ani bayamesi eppudu cheppesthunna. I love you Sony. You are the only reason I live. Manam frds grp tho eppudu kalisina nen ninnu matrame chusthanu. Nv frd la natho unde vidhanam ante nak chala istam. Na problem antha nen propose chesthe ekkada ninnu chuskune avakasam pothado ani. Kani esari enduko anipinchindi, koththa frd em kadu kada entha kangaru padadaniki, na manadulo mata cheppi chuddam ani. Ninnu chinnappati nunchi manchi frd lagane chusa. But eppudu ochesavo telidu kani straight ga na heart loki vachesav. Ninnu thappa evarni uhinchukolekapothunna Ee okka mata ni pai nak unna prema mothani telapagaladani nen anukovatledu but I need to tell you that I love you so much",
    dedicationType: "From",

    duration: "7 Days",
    featuredUntil: "2026-07-07T23:59:59Z",
    remainingSeconds: 604800,

    celebrationTag: "Verified Celebration",
    audience: "5.5K+ views worldwide",

    celebrationId: "LVC-PRM-2026-0002",
    verificationBadge: true,
    placementStatus: "Featured",
  },
 /* {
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
  */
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

