/**
 * LoveVerse Romantic Surprise Box Ideas — Data Layer
 * All static content extracted from the page for maintainability.
 */
export const RECIPIENTS = ['Girlfriend', 'Boyfriend', 'Wife', 'Husband', 'Partner', 'Long Distance Partner'] as const;
export const THEMES = ['Memories', 'Luxury', 'Travel', 'Food', 'Self Care', 'Adventure'] as const;
export const PERSONALITIES = ['Romantic', 'Creative', 'Luxury', 'Travel', 'Foodie', 'Adventure'] as const;
export const BUDGET_LEVELS = ['Under ₹2,000 ($25)', 'Under ₹4,000 ($50)', 'Under ₹8,000 ($100)', 'Luxury', 'Ultra Luxury'] as const;
export const TIMELINE_STEPS = ['First Message', 'First Date', 'First Trip', 'Forever'] as const;
export const UNBOXING_STEPS = ['Closed Box', 'First Layer', 'Personal Note', 'Main Gift', 'Memory Item'] as const;
export const ANNIVERSARY_MILESTONES = ['1 Year', '5 Years', '10 Years', '25 Years'] as const;
export const MEMORY_HIGHLIGHTS = ['First Date Photos', 'Movie Tickets', 'Letters', 'Travel Memories', 'Polaroids', 'Future Plans'] as const;
export const LONG_DISTANCE_IDEAS = ['Open When Letters', 'Custom Playlist', 'Photo Collection', 'Comfort Box', 'Countdown Gifts'] as const;
export const BEST_IDEAS = [
  'Memory Box', 'Date Night Box', 'Open When Box', 'Love Letter Box',
  'Travel Memory Box', 'Movie Night Box', 'Chocolate Box', 'Self Care Box',
  'Adventure Box', 'Countdown Box',
] as const;
export const DIY_IDEAS = ['DIY romantic surprise box', 'DIY gift box for girlfriend', 'DIY anniversary box'] as const;
export const LUXURY_IDEAS = [
  'Designer Fragrance Box', 'Luxury Spa Box', 'Fine Chocolate Collection',
  'Luxury Travel Box', 'Private Date Night Box',
] as const;
export const PERSONALIZED_IDEAS = [
  'Custom Photo Box', 'Coordinates Box', 'Love Story Box',
  'Custom Journal Box', 'Personalized Keepsake Box',
] as const;

export interface LoveLanguageBox {
  title: string;
  example: string;
}

export const LOVE_LANGUAGE_BOXES: LoveLanguageBox[] = [
  { title: 'Words of Affirmation', example: 'Love Letters' },
  { title: 'Quality Time', example: 'Date Night Box' },
  { title: 'Receiving Gifts', example: 'Luxury Box' },
  { title: 'Acts of Service', example: 'Comfort Box' },
  { title: 'Physical Touch', example: 'Spa Box' },
];

export interface EditorChoice {
  label: string;
  title: string;
  description: string;
  scores?: { label: string; value: string }[];
}

export const EDITOR_CHOICES: EditorChoice[] = [
  {
    label: '🏆 Best Overall',
    title: 'Memory Box',
    description: 'A keepsake collection that tells your story.',
    scores: [
      { label: 'Romance Score™', value: '98/100' },
      { label: 'Gift Match™', value: '96%' },
    ],
  },
  {
    label: '🏆 Best Luxury',
    title: 'Luxury Date Night Box',
    description: 'Elevated treats for a premium celebration.',
    scores: [
      { label: 'Luxury Index™', value: '100/100' },
      { label: 'Keepsake Rating™', value: '92/100' },
    ],
  },
  {
    label: '🏆 Best Personalized',
    title: 'Love Story Box',
    description: 'Custom details that celebrate your journey.',
    scores: [
      { label: 'Surprise Impact™', value: '99/100' },
      { label: 'Gift Match™', value: '98%' },
    ],
  },
  {
    label: '🏆 Best Budget',
    title: 'DIY Memory Box',
    description: 'Affordable magic built from moments.',
    scores: [
      { label: 'Emotion Meter™', value: '97/100' },
      { label: 'Keepsake Rating™', value: '95/100' },
    ],
  },
  {
    label: '🏆 Best Long Distance',
    title: 'Open When Box',
    description: 'A meaningful gift for every mood from afar.',
    scores: [
      { label: 'Memory Score™', value: '100/100' },
      { label: 'Surprise Impact™', value: '94/100' },
    ],
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    question: 'What makes a surprise box romantic?',
    answer:
      'A romantic surprise box pairs thoughtful items with a personal story. It includes keepsakes, sensory details, and a strong reveal moment that makes the recipient feel remembered and cherished.',
  },
  {
    question: 'How do I choose the right surprise box theme?',
    answer:
      'Choose a theme based on the recipient\'s interests and your relationship memories. Consider their love language, favorite activities, and the moment you want to celebrate.',
  },
  {
    question: 'Can I make a luxury surprise box on a budget?',
    answer:
      'Yes. Focus on one premium item, elegant packaging, and polished presentation. Even a modest budget can feel luxurious with texture, scent, and careful curation.',
  },
  {
    question: 'What should I include in a long distance surprise box?',
    answer:
      'Include items that create connection from afar like letters, shared playlists, small keepsakes, scent notes, and rituals that mirror your relationship experiences.',
  },
  {
    question: 'How early should I prepare a surprise box?',
    answer:
      'Start at least one to two weeks before the occasion. That gives you time to source personalized items, curate a theme, and create a memorable unboxing experience.',
  },
];

export const QUICK_NAV_LINKS = [
  { label: 'What Is A Surprise Box', href: '#what-is-a-surprise-box' },
  { label: 'Best Ideas', href: '#best-ideas' },
  { label: 'DIY', href: '#diy' },
  { label: 'Luxury', href: '#luxury' },
  { label: 'Personalized', href: '#personalized' },
  { label: 'Memory Boxes', href: '#memory-boxes' },
  { label: 'Long Distance', href: '#long-distance' },
  { label: 'Anniversary', href: '#anniversary' },
  { label: 'Birthday', href: '#birthday' },
  { label: 'Valentine\'s', href: '#valentines' },
  { label: 'For Girlfriend', href: '#for-girlfriend' },
  { label: 'For Boyfriend', href: '#for-boyfriend' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const RELATED_GUIDES = [
  { href: '/gifts/gifts-for-girlfriend', label: 'Gifts For Girlfriend' },
  { href: '/gifts/gifts-for-wife', label: 'Gifts For Wife' },
  { href: '/gifts/personalized-romantic-gifts', label: 'Personalized Gifts' },
  { href: '/gifts/luxury-romantic-gifts', label: 'Luxury Gifts' },
  { href: '/gifts/soulmate-gifts', label: 'Soulmate Gifts' },
  { href: '/gifts/proposal-gifts', label: 'Proposal Gifts' },
  { href: '/gifts/anniversary-gifts', label: 'Anniversary Gifts' },
  { href: '/travel', label: 'Romantic Destinations' },
] as const;

export const BEST_IDEA_DESCRIPTIONS: Record<string, string> = {
  'Memory Box': 'A treasure chest of photos, notes, and keepsakes that celebrate your shared history.',
  'Date Night Box': 'Everything you need for a romantic evening together, from candlelight to cozy snacks.',
  'Open When Box': 'A series of envelopes, each opening a new mood, message, or surprise for your partner.',
  'Love Letter Box': 'A curated collection of handwritten notes that speak to your love story.',
  'Travel Memory Box': 'A way to relive favorite trips with tickets, souvenirs, and travel-inspired treasures.',
  'Movie Night Box': 'Popcorn, cozy blankets, and film pick cards for a cinematic evening at home.',
  'Chocolate Box': 'Decadent sweets with a romantic twist for all the chocolate lovers.',
  'Self Care Box': 'Relaxation essentials that invite your partner to slow down and savor the moment.',
  'Adventure Box': 'Exciting activities, maps, and gear for a spontaneous adventure together.',
  'Countdown Box': 'A countdown-style collection that builds excitement before a special moment.',
};

export interface SurpriseStory {
  title: string;
  paragraphs: string[];
}

export const SURPRISE_STORIES: SurpriseStory[] = [
  {
    title: 'The Box She Opened On A Train',
    paragraphs: [
      'They were two hours away from each other, and the only thing she could carry was a small suitcase and her excitement. He had packed a surprise box with train tickets, a soft scarf, a playlist of songs they had danced to, and a tiny letter that said "See you at the next stop." When she opened the box, the rhythm of the train and the warmth of the notes turned a lonely commute into a shared story.',
      'The memory of that box stayed with her because it was simple, sensory, and perfectly timed. It showed care in a moment when distance could easily feel overwhelming, and it made the next reunion feel like a chapter already in progress.',
    ],
  },
  {
    title: 'The Open-When Letters That Saved A Long Distance Relationship',
    paragraphs: [
      'When they first moved apart, she sent him an "Open When" surprise box. Each envelope was labeled with a different emotion: "Open when you miss me," "Open when you need a laugh," "Open when you want to remember us." Inside were small gifts, photos, a mini playlist QR code, and notes written in a loving, steady voice.',
      'The box became their ritual. On hard days, he reached for the letters. On good days, he shared the contents during video calls. The surprise box did more than provide comfort; it created a shared language across the miles.',
    ],
  },
  {
    title: 'The Anniversary Box They Added To Every Year',
    paragraphs: [
      'For their third anniversary, he surprised her with a box that included a new photograph, a pressed flower from their favorite park, a handwritten note about the year behind them, and another note about their next adventure. Each year after, they added one new item to the box before opening it together.',
      'Over time, the box became a living timeline. It preserved the small details of their story and made every anniversary feel like both a celebration of the past and a promise for the future.',
    ],
  },
  {
    title: 'The Memory Box Their Children Found',
    paragraphs: [
      'Years later, their children found a memory box tucked away in a closet. Inside were ticket stubs, letters, and trinkets from the early days of their parents\' romance. The children were captivated by the story the box told: a story of discovery, laughter, and quiet promises.',
      'That box became more than a romantic gift; it became a family heirloom. It showed how a carefully curated collection of love notes and memories can cross generations and keep a story alive.',
    ],
  },
];

export const QUOTE = {
  text: '"The best surprises are proof that someone was paying attention."',
  attribution: '— LoveVerse',
};

export const pageMeta = {
  title: '101 Romantic Surprise Boxes (2026) | DIY Ideas | LoveVerse',
  description:
    'Discover romantic surprise box ideas for girlfriends, boyfriends, wives, husbands, and long-distance relationships. Explore DIY gift boxes, luxury surprise boxes, memory boxes, anniversary packages, and personalized romantic gifts.',
  keywords:
    'romantic surprise box ideas, surprise box ideas, DIY romantic surprise box, luxury surprise box, personalized surprise box, memory box, anniversary box',
  canonical: 'https://www.myloveverse.com/gifts/romantic-surprise-box-ideas',
  ogImage: '/og/gifts.jpg',
};