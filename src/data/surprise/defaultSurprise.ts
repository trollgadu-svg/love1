import type { SurpriseConfig } from "./types/SurpriseConfig";

type MemoryDirectorMediaFocus =
  | "gift"
  | "photo"
  | "letter"
  | "video"
  | "wishes"
  | "timeline"
  | "gallery"
  | "closing";

type MemoryDirectorScene = {
  id: string;
  scene: number;
  title: string;
  label: string;
  beat: string;
  durationSeconds: number;
  mediaFocus: MemoryDirectorMediaFocus;
  storyFocus: string;
  lighting: {
    ambient: string;
    accent: string;
    spotlight: string;
    vignette: string;
  };
  musicCue: string;
  transition: string;
  dataKeys: Array<keyof SurpriseConfig>;
};

type SurpriseConfigWithMemoryDirector = SurpriseConfig & {
  memoryDirector: {
    enabled: boolean;
    title: string;
    subtitle: string;
    scenes: MemoryDirectorScene[];
  };
};

export const defaultSurprise = {
  /** Set to true to activate the premium countdown surprise on the homepage. */
  active: true,

  /** Theme type - maps to presets in themePresets.ts. */
  type: "anniversary",

  /* ------------------------------------------------------------------ */
  /*  COUNTDOWN                                                          */
  /* ------------------------------------------------------------------ */
  countdown: {
    enabled: true,
    /** Use ISO format. If no offset is included, timezone is applied for known zones. */
    date: "2026-07-05T22:55:00.000",
    timezone: "Asia/Kolkata",
  },

  /* ------------------------------------------------------------------ */
  /*  HERO CONTENT                                                       */
  /* ------------------------------------------------------------------ */
  hero: {
    title: "A Beautiful Moment",
    subtitle: "Is Almost Here",
    description:
      "Something extraordinary is being prepared with care and devotion. Every second brings us closer to a moment you will cherish forever.",
    badge: "Upcoming Surprise",
    revealTitle: "Open Your LoveVerse",
    revealDescription:
      "A private romantic film made from your photos, words, wishes, and memories is ready to unfold one scene at a time.",
    ctaLabel: "Begin the Reveal",
    ctaHelperText: "A cinematic keepsake crafted exclusively for you",
  },

  /* ------------------------------------------------------------------ */
  /*  COUPLE NAMES                                                       */
  /* ------------------------------------------------------------------ */
  couple: {
    partnerOne: "sai",
    partnerTwo: "deepi",
  },

  /* ------------------------------------------------------------------ */
  /*  COVER IMAGE                                                        */
  /* ------------------------------------------------------------------ */
  cover: {
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_leo_visions-hqUkno6qO9Q-unsplash_1_zvijnq.webp",
    mobileImage: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_leo_visions-hqUkno6qO9Q-unsplash_1_zvijnq.webp",
  },

  /* ------------------------------------------------------------------ */
  /*  BACKGROUND MUSIC                                                   */
  /* ------------------------------------------------------------------ */
  music: {
    enabled: true,
    autoplayAfterInteraction: true,
    loop: true,
    volume: 0.5,
    src: "/audio/surprise-background.mp3",
  },

  /* ------------------------------------------------------------------ */
  /*  LOVE LETTER                                                        */
  /* ------------------------------------------------------------------ */
  letter: {
    enabled: true,
    title: "A Letter for You",
    subtitle: "When the paper unfolds, every word becomes a scene",
    content:
      "From the moment we met, I knew there was something quietly rare about you. Every ordinary day became softer, brighter, and more meaningful because you were in it. This surprise is not just a page. It is a little film of us: the first spark, the memories we kept, the people who bless us, and the future I still dream of sharing with you.",
    author: "sai",
    signature: "With all my love",
  },

  /* ------------------------------------------------------------------ */
  /*  MEMORY DIRECTOR                                                    */
  /* ------------------------------------------------------------------ */
  memoryDirector: {
    enabled: true,
    title: "Memory Director",
    subtitle: "A professionally paced story, not a collection of uploads",
    scenes: [
      {
        id: "scene-1-gift-awaits",
        scene: 1,
        title: "The Gift Awaits",
        label: "Gift",
        beat:
          "The reveal begins inside one cinematic frame. A sealed luxury gift breathes with candle-warm gold light before it opens.",
        durationSeconds: 7,
        mediaFocus: "gift",
        storyFocus: "Anticipation, premium unboxing, and a quiet pause before the story begins.",
        lighting: {
          ambient: "rgba(201,168,76,0.18)",
          accent: "rgba(255,220,150,0.2)",
          spotlight: "rgba(255,244,214,0.16)",
          vignette: "rgba(0,0,0,0.68)",
        },
        musicCue: "Quiet anticipation with a soft first swell.",
        transition: "Wax-seal break, golden bloom, slow push-in.",
        dataKeys: ["hero", "cover", "music"],
      },
      {
        id: "scene-2-first-glimpse",
        scene: 2,
        title: "The First Glimpse",
        label: "Glimpse",
        beat:
          "The gift light resolves into the first portrait, introducing the couple like the opening shot of a romantic film.",
        durationSeconds: 9,
        mediaFocus: "photo",
        storyFocus: "Let sai and deepi arrive gently, with the first emotional note held on screen.",
        lighting: {
          ambient: "rgba(183,110,121,0.14)",
          accent: "rgba(201,168,76,0.16)",
          spotlight: "rgba(255,255,255,0.1)",
          vignette: "rgba(0,0,0,0.58)",
        },
        musicCue: "A warm melodic phrase enters under the portrait.",
        transition: "Shared-layout morph from gift glow into a museum-quality photo frame.",
        dataKeys: ["couple", "cover", "hero"],
      },
      {
        id: "scene-3-words-from-my-heart",
        scene: 3,
        title: "Words From My Heart",
        label: "Words",
        beat:
          "The story area becomes premium stationery. The letter unfolds slowly, and the words feel handwritten into the moment.",
        durationSeconds: 14,
        mediaFocus: "letter",
        storyFocus: "Make the written message the intimate emotional center of the reveal.",
        lighting: {
          ambient: "rgba(201,168,76,0.16)",
          accent: "rgba(255,248,222,0.16)",
          spotlight: "rgba(255,236,182,0.18)",
          vignette: "rgba(0,0,0,0.54)",
        },
        musicCue: "Music softens so the letter can breathe.",
        transition: "Paper unfold, soft shadow lift, line-by-line fade.",
        dataKeys: ["letter"],
      },
      {
        id: "scene-4-memory-comes-alive",
        scene: 4,
        title: "Our Memory Comes Alive",
        label: "Alive",
        beat:
          "The still frame becomes motion inside the same cinematic frame, so the memory feels awakened instead of replaced.",
        durationSeconds: 18,
        mediaFocus: "video",
        storyFocus: "Let video become the emotional peak without breaking the camera illusion.",
        lighting: {
          ambient: "rgba(92,123,180,0.14)",
          accent: "rgba(201,168,76,0.15)",
          spotlight: "rgba(255,255,255,0.14)",
          vignette: "rgba(0,0,0,0.7)",
        },
        musicCue: "The score swells into the moving memory.",
        transition: "Photo-to-video morph, audio swell, gentle vignette.",
        dataKeys: ["videos"],
      },
      {
        id: "scene-5-voices-from-those-we-love",
        scene: 5,
        title: "Voices From Those We Love",
        label: "Voices",
        beat:
          "Wishes from loved ones arrive as layered keepsake notes, surrounding the couple without becoming a list.",
        durationSeconds: 12,
        mediaFocus: "wishes",
        storyFocus: "Expand the private moment into a chorus of blessing and affection.",
        lighting: {
          ambient: "rgba(183,110,121,0.15)",
          accent: "rgba(201,168,76,0.14)",
          spotlight: "rgba(255,232,214,0.12)",
          vignette: "rgba(0,0,0,0.58)",
        },
        musicCue: "Gentle harmony and a lighter emotional lift.",
        transition: "Stacked-note reveal, soft blur crossfade, subtle parallax.",
        dataKeys: ["guestWishes", "voiceMessages"],
      },
      {
        id: "scene-6-journey-we-shared",
        scene: 6,
        title: "The Journey We Shared",
        label: "Journey",
        beat:
          "The wishes dissolve into a compact memory timeline, turning milestones into a directed journey.",
        durationSeconds: 12,
        mediaFocus: "timeline",
        storyFocus: "Show the relationship as a meaningful arc, not a static sequence of dates.",
        lighting: {
          ambient: "rgba(255,174,96,0.13)",
          accent: "rgba(201,168,76,0.18)",
          spotlight: "rgba(255,213,156,0.13)",
          vignette: "rgba(0,0,0,0.6)",
        },
        musicCue: "A sunset-toned bridge carries the timeline forward.",
        transition: "Notes fan away, timeline line draws in brushed gold.",
        dataKeys: ["timeline"],
      },
      {
        id: "scene-7-forever-starts-here",
        scene: 7,
        title: "Forever Starts Here",
        label: "Forever",
        beat:
          "The story resolves into curated memories and a final title card, leaving the recipient with an emotional closing image.",
        durationSeconds: 14,
        mediaFocus: "gallery",
        storyFocus: "Turn the ending into a premium keepsake moment that feels complete and replayable.",
        lighting: {
          ambient: "rgba(201,168,76,0.2)",
          accent: "rgba(255,244,214,0.16)",
          spotlight: "rgba(255,255,255,0.12)",
          vignette: "rgba(0,0,0,0.62)",
        },
        musicCue: "The score softens into a golden resolution.",
        transition: "Timeline nodes bloom into gallery frames, then warm fade to the closing quote.",
        dataKeys: ["gallery", "closingQuote", "buttons"],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  BUTTON / ACTION CONFIG                                             */
  /* ------------------------------------------------------------------ */
  buttons: {
    share: true,
    download: true,
    replay: true,
  },

  /* ------------------------------------------------------------------ */
  /*  SEO / META                                                         */
  /* ------------------------------------------------------------------ */
  seo: {
    title: "A LoveVerse Surprise - A Beautiful Moment Awaits",
    description:
      "Someone special has prepared a beautiful surprise for you. Open it to discover a celebration of love, memories, and cherished moments.",
    image: "/images/surprise/og-image.jpg",
    canonical: "https://myloveverse.com",
  },

  /* ------------------------------------------------------------------ */
  /*  ANALYTICS                                                          */
  /* ------------------------------------------------------------------ */
  analytics: {
    enabled: true,
    provider: "gtag",
    events: {
      countdownViewed: true,
      revealCompleted: true,
      replayClicked: true,
      galleryOpened: true,
      videoPlayed: true,
      letterOpened: true,
      shareClicked: true,
      downloadClicked: true,
    },
  },

  /* ------------------------------------------------------------------ */
  /*  CLOSING QUOTE                                                      */
  /* ------------------------------------------------------------------ */
  closingQuote: {
    text: "Love is not just a feeling. It is a story directed by tiny moments, held in memory, and replayed whenever two hearts choose each other again.",
    signature: "- LoveVerse",
  },

  /* ------------------------------------------------------------------ */
  /*  GALLERY (Photos)                                                   */
  /* ------------------------------------------------------------------ */
  gallery: [
    {
      id: "photo-1",
      src: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_gift-habeshaw-Fs_c9Dh4BZU-unsplash_1_dagbc3.webp",
      thumbnail: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_gift-habeshaw-Fs_c9Dh4BZU-unsplash_1_dagbc3.webp",
      alt: "A wrapped romantic gift opening scene",
      title: "The Gift",
      caption: "The moment the surprise begins",
      date: "2026-07-06",
      orientation: "landscape",
      favorite: true,
      tags: ["opening", "gift", "cinematic"],
    },
    {
      id: "photo-2",
      src: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_leo_visions-hqUkno6qO9Q-unsplash_1_zvijnq.webp",
      thumbnail: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_leo_visions-hqUkno6qO9Q-unsplash_1_zvijnq.webp",
      alt: "Soft romantic couple memory",
      title: "Our Frame",
      caption: "A quiet scene that says everything",
      date: "2026-07-06",
      orientation: "landscape",
      favorite: true,
      tags: ["couple", "memory", "hero"],
    },
    {
      id: "photo-3",
      src: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_gift-habeshaw-Fs_c9Dh4BZU-unsplash_1_dagbc3.webp",
      thumbnail: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_gift-habeshaw-Fs_c9Dh4BZU-unsplash_1_dagbc3.webp",
      alt: "Luxury keepsake memory detail",
      title: "The Keepsake",
      caption: "A memory preserved like a little piece of cinema",
      date: "2026-07-06",
      orientation: "landscape",
      tags: ["keepsake", "luxury", "gallery"],
    },
    {
      id: "photo-4",
      src: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_leo_visions-hqUkno6qO9Q-unsplash_1_zvijnq.webp",
      thumbnail: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_leo_visions-hqUkno6qO9Q-unsplash_1_zvijnq.webp",
      alt: "Final romantic memory frame",
      title: "The Promise",
      caption: "The ending that feels like a beginning",
      date: "2026-07-06",
      orientation: "landscape",
      favorite: true,
      tags: ["finale", "promise", "love"],
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  VIDEOS                                                             */
  /* ------------------------------------------------------------------ */
  videos: [
    {
      id: "video-1",
      /** Native video URLs work best. Cloudinary player embed URLs are also supported. */
      src: "https://res.cloudinary.com/dsxxjksi2/video/upload/samples/dance-2.mp4",
      poster: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783015627/resized_gift-habeshaw-Fs_c9Dh4BZU-unsplash_1_dagbc3.webp",
      title: "Our Special Day",
      caption: "A moving memory that plays inside the same cinematic frame",
      duration: 120,
      quality: "HD",
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  VOICE MESSAGES                                                     */
  /* ------------------------------------------------------------------ */
  voiceMessages: [
    // {
    //   id: "voice-1",
    //   src: "/audio/voice-message-1.mp3",
    //   title: "A special message",
    //   duration: 45,
    // },
  ],

  /* ------------------------------------------------------------------ */
  /*  TIMELINE EVENTS                                                    */
  /* ------------------------------------------------------------------ */
  timeline: [
    {
      id: "timeline-1",
      title: "First Conversation",
      description: "The moment everything changed",
      date: new Date("2026-07-06"),
      location: "Online",
      type: "milestone",
      emoji: "01",
    },
    {
      id: "timeline-2",
      title: "First Memory We Kept",
      description: "A small moment that quietly became part of our story",
      date: new Date("2026-07-06"),
      location: "Our world",
      type: "memory",
      emoji: "02",
    },
    {
      id: "timeline-3",
      title: "The Day This Surprise Was Made",
      description: "Every photo, word, wish, and scene was arranged with care",
      date: new Date("2026-07-06"),
      location: "LoveVerse",
      type: "celebration",
      emoji: "03",
    },
    {
      id: "timeline-4",
      title: "What Comes Next",
      description: "More memories, more laughter, and a future still unfolding",
      date: new Date("2026-07-06"),
      location: "Ahead",
      type: "future",
      emoji: "04",
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  GUEST WISHES                                                       */
  /* ------------------------------------------------------------------ */
  guestWishes: [
    {
      id: "wish-1",
      name: "Mom",
      relationship: "Mother",
      message: "So happy for you both! This is a beautiful celebration of your love.",
      date: new Date("2026-07-06"),
      featured: true,
    },
    {
      id: "wish-2",
      name: "Best Friend",
      relationship: "Friend",
      message: "You two make love look calm, joyful, and real. Wishing you endless memories together.",
      date: new Date("2026-07-06"),
      featured: true,
    },
    {
      id: "wish-3",
      name: "Family",
      relationship: "Loved Ones",
      message: "May this story keep growing with laughter, patience, adventure, and tiny everyday miracles.",
      date: new Date("2026-07-06"),
      featured: true,
    },
  ],
} satisfies SurpriseConfigWithMemoryDirector;

export type { SurpriseConfig };
