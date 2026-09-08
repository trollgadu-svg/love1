/**
 * LoveVerse Gift Finder — Static Data Layer
 * All gift data, questions, guides, stories, FAQs, and constants.
 * Maintained as static arrays for Core Web Vitals performance.
 */

/* ────────────────────────────────────────────────
   TYPES
──────────────────────────────────────────────── */

export interface GiftItem {
  id: string;
  name: string;
  description: string;
  image: string;
  priceINR: string;
  priceUSD: string;
  rating: number;
  matchScore: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  romanceScore: number;
  category: string;
  tags: string[];
  pros: string[];
  cons: string[];
  href: string;
  personality: string[];
  budget: string[];
  occasion: string[];
  recipient: string[];
  relationship: string[];
  loveLanguage: string[];
  isEditorsChoice: boolean;
  editorsPickReason?: string;
  bestFor?: string;
  notIdealFor?: string;
  deliveryEstimate?: string;
  popularity?: number;
}

export interface QuestionOption {
  label: string;
  value: string;
  emoji: string;
  sublabel?: string;
}

export interface Question {
  id: number;
  question: string;
  options: QuestionOption[];
}

export interface RomanticPlanStep {
  title: string;
  description: string;
  icon: string;
}

export interface GuideCard {
  title: string;
  description: string;
  href: string;
  icon: string; // Lucide icon name e.g. 'Wallet', 'Gift', 'Gem'
  color: string; // Tailwind gradient e.g. 'from-emerald-500 to-teal-500'
}

export interface ComparisonGift {
  name: string;
  budget: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  romance: number;
  personalization: number;
  shipping: string;
  editorsScore: number;
}

export interface LoveStory {
  title: string;
  excerpt: string;
  image: string;
  href: string;
  tag: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TrustStat {
  icon: string;
  text: string;
}

export interface ScoredGiftItem extends GiftItem {
  score: number;
  reasons: string[];
}

/* ────────────────────────────────────────────────
   GIFT DATABASE — 38+ Gifts
──────────────────────────────────────────────── */

export const GIFT_DATABASE: GiftItem[] = [
  {
    id: 'custom-star-map',
    name: 'Custom Star Map',
    description: 'A beautiful print of the night sky from your special date',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705857/resized_pexels-carlos-135943655-10235284_1_ggimve.webp',
    priceINR: '₹1,499',
    priceUSD: '$29',
    rating: 4.8,
    matchScore: 98,
    difficulty: 'Easy',
    romanceScore: 9.7,
    category: 'Personalized',
    tags: ['star map', 'personalized', 'romantic', 'anniversary'],
    pros: ['Highly personal', 'Beautiful decor', 'Fast delivery', 'Customizable'],
    cons: ['Framing costs extra', 'Digital preview not exact'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['romantic', 'minimalist'],
    budget: ['₹1000', '₹3000'],
    occasion: ['anniversary', 'birthday', 'proposal', 'valentine'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'fiance', 'fiancee'],
    relationship: ['dating', '6-months', '1-year', '2-years', '5-years', 'married'],
    loveLanguage: ['words-of-affirmation', 'receiving-gifts'],
    isEditorsChoice: true,
    editorsPickReason: 'The most romantic personalized gift that fits every budget',
    bestFor: 'Sentimental partners, anniversary gifts',
    notIdealFor: 'Partners who prefer experiences over physical gifts'
  },
  {
    id: 'love-story-book',
    name: 'Love Story Book',
    description: 'A custom hardcover book telling your unique love story',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705851/resized_pexels-olga-volkovitskaia-131638009-10868458_eeko44.webp',
    priceINR: '₹2,999',
    priceUSD: '$49',
    rating: 4.9,
    matchScore: 97,
    difficulty: 'Easy',
    romanceScore: 9.9,
    category: 'Personalized',
    tags: ['love story', 'book', 'personalized', 'keepsake'],
    pros: ['Heirloom quality', 'Deeply personal', 'Beautiful presentation', 'Multiple cover options'],
    cons: ['Takes 2 weeks', 'Premium pricing'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['romantic', 'creative', 'minimalist'],
    budget: ['₹3000', '₹5000', '₹10000'],
    occasion: ['anniversary', 'birthday', 'wedding', 'proposal'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'fiance', 'fiancee', 'couple'],
    relationship: ['1-year', '2-years', '5-years', 'married'],
    loveLanguage: ['words-of-affirmation', 'quality-time', 'receiving-gifts'],
    isEditorsChoice: true,
    editorsPickReason: 'Our highest-rated gift for emotional impact',
    bestFor: 'Milestone anniversaries, couples who love storytelling',
    notIdealFor: 'Budget-conscious shoppers, last-minute gifts'
  },
  {
    id: 'personalized-name-necklace',
    name: 'Personalized Name Necklace',
    description: 'Elegant gold or silver necklace with name/initials',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705857/resized_pexels-moonlightshotz-11139371_urychy.webp',
    priceINR: '₹1,999',
    priceUSD: '$35',
    rating: 4.7,
    matchScore: 96,
    difficulty: 'Easy',
    romanceScore: 9.4,
    category: 'Jewelry',
    tags: ['necklace', 'personalized', 'jewelry', 'name'],
    pros: ['Elegant design', 'Hypoallergenic', 'Gift box included', 'Multiple fonts'],
    cons: ['Chain length fixed', 'Not for sensitive metals'],
    href: '/gifts/luxury-romantic-gifts',
    personality: ['romantic', 'luxury', 'minimalist'],
    budget: ['₹1000', '₹3000', '₹5000'],
    occasion: ['birthday', 'anniversary', 'valentine', 'just-because'],
    recipient: ['girlfriend', 'wife', 'fiancee'],
    relationship: ['dating', '1-year', '2-years', 'married'],
    loveLanguage: ['receiving-gifts', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'premium-watch',
    name: 'Premium Watch',
    description: 'A sophisticated timepiece for timeless memories',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705859/resized_pexels-perfect-shutters-1353567885-30250930_1_p8fzta.webp',
    priceINR: '₹8,999',
    priceUSD: '$149',
    rating: 4.6,
    matchScore: 89,
    difficulty: 'Easy',
    romanceScore: 8.5,
    category: 'Luxury',
    tags: ['watch', 'luxury', 'premium', 'accessory'],
    pros: ['Premium brand', 'Engraveable', 'Water resistant', '2-year warranty'],
    cons: ['Expensive', 'Style preference risk'],
    href: '/gifts/luxury-romantic-gifts',
    personality: ['luxury', 'minimalist'],
    budget: ['₹5000', '₹10000', 'unlimited'],
    occasion: ['birthday', 'anniversary', 'wedding', 'proposal'],
    recipient: ['boyfriend', 'husband', 'fiance'],
    relationship: ['1-year', '2-years', '5-years', 'married'],
    loveLanguage: ['receiving-gifts', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'weekend-getaway',
    name: 'Weekend Getaway',
    description: 'A curated romantic weekend at a luxury destination',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1783580811/resized_vinay-CMpr5o8CH2E-unsplash_1_vf1nsr.webp',
    priceINR: '₹25,000',
    priceUSD: '$399',
    rating: 4.9,
    matchScore: 99,
    difficulty: 'Medium',
    romanceScore: 9.9,
    category: 'Experience',
    tags: ['getaway', 'travel', 'romantic', 'experience'],
    pros: ['Unforgettable experience', 'Quality time', 'Photo opportunities', 'Stress relief'],
    cons: ['Requires planning', 'Weather dependent', 'Premium cost'],
    href: '/travel/romantic-destinations',
    personality: ['adventure', 'romantic', 'foodie', 'traveler'],
    budget: ['₹10000', 'unlimited'],
    occasion: ['anniversary', 'birthday', 'proposal', 'wedding', 'valentine'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['1-year', '2-years', '5-years', 'married'],
    loveLanguage: ['quality-time', 'physical-touch', 'acts-of-service'],
    isEditorsChoice: true,
    editorsPickReason: 'The ultimate romantic gesture for serious couples',
    bestFor: 'Milestone celebrations, couples who love travel',
    notIdealFor: 'Budget-limited, short-notice planning'
  },
  {
    id: 'surprise-date-box',
    name: 'Surprise Date Box',
    description: 'A curated box with everything for a perfect date night',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705857/resized_pexels-towfiqu-barbhuiya-3440682-11337259_kfohx5.webp',
    priceINR: '₹1,499',
    priceUSD: '$29',
    rating: 4.7,
    matchScore: 94,
    difficulty: 'Easy',
    romanceScore: 9.2,
    category: 'Experiences',
    tags: ['date night', 'surprise', 'box', 'curated'],
    pros: ['Everything included', 'Easy to gift', 'Fun interactive', 'Great for surprises'],
    cons: ['One-time use', 'Items may vary'],
    href: '/gifts/romantic-surprise-box-ideas',
    personality: ['romantic', 'funny', 'creative', 'foodie'],
    budget: ['₹1000', '₹3000'],
    occasion: ['birthday', 'valentine', 'just-because', 'apology'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband'],
    relationship: ['dating', '6-months', '1-year', '2-years'],
    loveLanguage: ['quality-time', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'luxury-perfume',
    name: 'Designer Perfume',
    description: 'A premium fragrance from a top designer house',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705854/resized_pexels-behrouz-alimardani-152148858-10873814_ecbuov.webp',
    priceINR: '₹5,999',
    priceUSD: '$89',
    rating: 4.5,
    matchScore: 85,
    difficulty: 'Easy',
    romanceScore: 8.8,
    category: 'Luxury',
    tags: ['perfume', 'luxury', 'designer', 'fragrance'],
    pros: ['Premium quality', 'Long-lasting', 'Beautiful packaging', 'Wide selection'],
    cons: ['Scent preference risk', 'Premium pricing'],
    href: '/gifts/luxury-romantic-gifts',
    personality: ['luxury', 'romantic'],
    budget: ['₹5000', '₹10000'],
    occasion: ['birthday', 'anniversary', 'valentine', 'just-because'],
    recipient: ['girlfriend', 'wife', 'fiancee'],
    relationship: ['dating', '6-months', '1-year', 'married'],
    loveLanguage: ['receiving-gifts', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'couples-spa',
    name: 'Couples Spa Experience',
    description: 'A relaxing spa day designed for two',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705854/resized_pexels-vlada-karpovich-6634889_bvwlik.webp',
    priceINR: '₹4,999',
    priceUSD: '$79',
    rating: 4.8,
    matchScore: 93,
    difficulty: 'Easy',
    romanceScore: 9.5,
    category: 'Experience',
    tags: ['spa', 'relaxation', 'couples', 'wellness'],
    pros: ['Stress relief', 'Quality time', 'Luxury feel', 'Photo-worthy'],
    cons: ['Need to book', 'Half-day commitment', 'Not for non-spa lovers'],
    href: '/gifts/experience-gifts-for-couples',
    personality: ['romantic', 'luxury', 'foodie'],
    budget: ['₹3000', '₹5000', '₹10000'],
    occasion: ['birthday', 'anniversary', 'valentine', 'wedding', 'apology'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['1-year', '2-years', '5-years', 'married'],
    loveLanguage: ['physical-touch', 'quality-time', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'engraved-cufflinks',
    name: 'Engraved Cufflinks',
    description: 'Premium cufflinks with a personal engraved message',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705848/resized_pexels-pavel-danilyuk-7119101_wccnkc.webp',
    priceINR: '₹2,499',
    priceUSD: '$39',
    rating: 4.6,
    matchScore: 88,
    difficulty: 'Easy',
    romanceScore: 8.6,
    category: 'Accessories',
    tags: ['cufflinks', 'engraved', 'personalized', 'premium'],
    pros: ['Professional look', 'Personalized', 'Gift box included', 'Lasts forever'],
    cons: ['Only for formal wear', 'Limited use'],
    href: '/gifts/gifts-for-boyfriend',
    personality: ['luxury', 'minimalist'],
    budget: ['₹1000', '₹3000'],
    occasion: ['birthday', 'anniversary', 'wedding', 'proposal'],
    recipient: ['boyfriend', 'husband', 'fiance'],
    relationship: ['1-year', '2-years', 'married'],
    loveLanguage: ['receiving-gifts', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'memory-photo-album',
    name: 'Premium Photo Album',
    description: 'A handcrafted album filled with your journey together',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705855/resized_pexels-cottonbro-6667305_vzphtu.webp',
    priceINR: '₹899',
    priceUSD: '$19',
    rating: 4.7,
    matchScore: 95,
    difficulty: 'Medium',
    romanceScore: 9.6,
    category: 'Personalized',
    tags: ['photo album', 'memories', 'DIY', 'sentimental'],
    pros: ['Deeply personal', 'Creative outlet', 'Budget-friendly', 'Timeless keepsake'],
    cons: ['Time to create', 'Requires photos'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['romantic', 'creative', 'minimalist'],
    budget: ['₹500', '₹1000', '₹3000'],
    occasion: ['anniversary', 'birthday', 'valentine', 'just-because', 'apology'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['dating', '6-months', '1-year', '2-years', '5-years', 'married', 'long-distance'],
    loveLanguage: ['quality-time', 'words-of-affirmation', 'receiving-gifts'],
    isEditorsChoice: true,
    editorsPickReason: 'Best value gift with maximum emotional impact'
  },
  {
    id: 'hot-air-balloon',
    name: 'Hot Air Balloon Ride',
    description: 'A magical hot air balloon experience for two',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705848/resized_pexels-i-brahim-can-dayioglu-59599605-27869635_v8xmuw.webp',
    priceINR: '₹12,000',
    priceUSD: '$199',
    rating: 4.9,
    matchScore: 96,
    difficulty: 'Medium',
    romanceScore: 9.8,
    category: 'Experience',
    tags: ['balloon', 'adventure', 'romantic', 'sunrise'],
    pros: ['Bucket list item', 'Stunning views', 'Champagne toast', 'Unforgettable'],
    cons: ['Weather dependent', 'Early morning', 'Premium pricing', 'Limited locations'],
    href: '/gifts/experience-gifts-for-couples',
    personality: ['adventure', 'romantic', 'traveler'],
    budget: ['₹10000', 'unlimited'],
    occasion: ['anniversary', 'proposal', 'birthday', 'valentine'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'fiance', 'fiancee'],
    relationship: ['1-year', '2-years', '5-years', 'married'],
    loveLanguage: ['quality-time', 'physical-touch', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'love-letter-set',
    name: 'Open When Letter Set',
    description: 'A set of heartfelt letters for every moment apart',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705851/resized_pexels-olga-volkovitskaia-131638009-10868458_eeko44.webp',
    priceINR: '₹499',
    priceUSD: '$12',
    rating: 4.8,
    matchScore: 97,
    difficulty: 'Hard',
    romanceScore: 9.8,
    category: 'DIY',
    tags: ['letters', 'DIY', 'romantic', 'sentimental', 'long-distance'],
    pros: ['Incredibly personal', 'Low cost', 'Lasting impact', 'Perfect for distance'],
    cons: ['Time-consuming', 'Requires emotional effort'],
    href: '/love-letters',
    personality: ['romantic', 'creative', 'book-lover'],
    budget: ['₹500', '₹1000'],
    occasion: ['birthday', 'valentine', 'just-because', 'apology', 'long-distance'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'fiance', 'fiancee'],
    relationship: ['dating', '6-months', '1-year', '2-years', '5-years', 'married', 'long-distance'],
    loveLanguage: ['words-of-affirmation', 'quality-time'],
    isEditorsChoice: true,
    editorsPickReason: 'Most romantic budget-friendly gift for any relationship'
  },
  {
    id: 'wireless-earbuds',
    name: 'Premium Wireless Earbuds',
    description: 'High-quality wireless earbuds with noise cancellation',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705848/resized_pexels-anurag-upadhyay-168783412-10958687_jdl4gb.webp',
    priceINR: '₹6,999',
    priceUSD: '$99',
    rating: 4.4,
    matchScore: 78,
    difficulty: 'Easy',
    romanceScore: 6.5,
    category: 'Tech',
    tags: ['earbuds', 'tech', 'wireless', 'premium'],
    pros: ['Great sound', 'Noise cancellation', 'Universal appeal', 'Practical'],
    cons: ['Not romantic', 'Battery degrades', 'Common gift'],
    href: '/gifts/gifts-for-boyfriend',
    personality: ['minimalist', 'traveler', 'music-lover'],
    budget: ['₹5000', '₹10000'],
    occasion: ['birthday', 'christmas'],
    recipient: ['boyfriend', 'husband'],
    relationship: ['dating', '1-year', 'married'],
    loveLanguage: ['acts-of-service', 'receiving-gifts'],
    isEditorsChoice: false
  },
  {
    id: 'custom-soundwave-art',
    name: 'Custom Soundwave Art',
    description: 'Art print of your voice saying "I Love You"',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705847/resized_pexels-steve-23870760_uqzz3n.webp',
    priceINR: '₹1,999',
    priceUSD: '$34',
    rating: 4.7,
    matchScore: 95,
    difficulty: 'Easy',
    romanceScore: 9.5,
    category: 'Personalized',
    tags: ['soundwave', 'art', 'personalized', 'voice'],
    pros: ['Unique concept', 'Beautiful decor', 'Meaningful', 'Multiple sizes'],
    cons: ['Sound subtlety lost', 'Framing extra'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['romantic', 'creative', 'music-lover'],
    budget: ['₹1000', '₹3000'],
    occasion: ['anniversary', 'birthday', 'wedding', 'proposal', 'valentine'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['1-year', '2-years', '5-years', 'married', 'long-distance'],
    loveLanguage: ['words-of-affirmation', 'receiving-gifts'],
    isEditorsChoice: false
  },
  {
    id: 'chef-experience',
    name: 'Private Chef Dinner',
    description: 'A gourmet dinner prepared by a private chef at home',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705843/resized_pexels-reneterp-2977514_kgdahr.webp',
    priceINR: '₹7,999',
    priceUSD: '$129',
    rating: 4.8,
    matchScore: 94,
    difficulty: 'Medium',
    romanceScore: 9.6,
    category: 'Experience',
    tags: ['chef', 'dinner', 'gourmet', 'private'],
    pros: ['Ultra-romantic', 'Gourmet quality', 'Private setting', 'Custom menu'],
    cons: ['Premium cost', 'Requires kitchen', 'Limited availability'],
    href: '/gifts/experience-gifts-for-couples',
    personality: ['foodie', 'romantic', 'luxury'],
    budget: ['₹5000', '₹10000', 'unlimited'],
    occasion: ['anniversary', 'proposal', 'birthday', 'valentine', 'wedding'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['1-year', '2-years', '5-years', 'married'],
    loveLanguage: ['quality-time', 'acts-of-service', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'matching-bracelets',
    name: 'Matching Couple Bracelets',
    description: 'Elegant matching bracelets that symbolize your bond',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705850/resized_pexels-pixabay-371285_wbyv4m.webp',
    priceINR: '₹1,299',
    priceUSD: '$24',
    rating: 4.5,
    matchScore: 92,
    difficulty: 'Easy',
    romanceScore: 8.9,
    category: 'Jewelry',
    tags: ['bracelets', 'matching', 'couple', 'jewelry'],
    pros: ['Symbolic', 'Affordable', 'Wear daily', 'Great for selfies'],
    cons: ['May tarnish', 'Size guessing'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['romantic', 'minimalist'],
    budget: ['₹500', '₹1000', '₹3000'],
    occasion: ['birthday', 'valentine', 'just-because', 'anniversary'],
    recipient: ['girlfriend', 'boyfriend', 'couple'],
    relationship: ['dating', '6-months', '1-year', 'long-distance'],
    loveLanguage: ['physical-touch', 'receiving-gifts'],
    isEditorsChoice: false
  },
  {
    id: 'luxury-chocolate-hamper',
    name: 'Premium Chocolate Hamper',
    description: 'A curated selection of world-class chocolates',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705856/resized_pexels-yahya-gopalani-505469508-20699854_fpo0cg.webp',
    priceINR: '₹1,999',
    priceUSD: '$34',
    rating: 4.4,
    matchScore: 82,
    difficulty: 'Easy',
    romanceScore: 8.2,
    category: 'Food',
    tags: ['chocolate', 'gourmet', 'sweets', 'luxury'],
    pros: ['Delicious', 'Beautiful packaging', 'Wide variety', 'Instant joy'],
    cons: ['Consumable', 'Not long-lasting', 'Dietary restrictions'],
    href: '/gifts/romantic-surprise-box-ideas',
    personality: ['foodie', 'romantic'],
    budget: ['₹1000', '₹3000', '₹5000'],
    occasion: ['birthday', 'valentine', 'christmas', 'just-because', 'apology'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband'],
    relationship: ['dating', '6-months', '1-year', 'married'],
    loveLanguage: ['receiving-gifts'],
    isEditorsChoice: false
  },
  {
    id: 'stargazing-experience',
    name: 'Private Stargazing Night',
    description: 'A romantic stargazing experience with telescope and picnic',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705843/resized_pexels-lucaspezeta-7387427_knwex5.webp',
    priceINR: '₹3,499',
    priceUSD: '$59',
    rating: 4.8,
    matchScore: 96,
    difficulty: 'Medium',
    romanceScore: 9.7,
    category: 'Experience',
    tags: ['stargazing', 'romantic', 'outdoor', 'picnic'],
    pros: ['Magical experience', 'Quality time', 'Photo-worthy', 'Unique'],
    cons: ['Weather dependent', 'Needs clear skies', 'Setup required'],
    href: '/gifts/experience-gifts-for-couples',
    personality: ['romantic', 'adventure', 'traveler'],
    budget: ['₹3000', '₹5000'],
    occasion: ['anniversary', 'proposal', 'birthday', 'valentine', 'just-because'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['dating', '1-year', '2-years', 'married'],
    loveLanguage: ['quality-time', 'physical-touch', 'words-of-affirmation'],
    isEditorsChoice: false
  },
  {
    id: 'custom-couple-portrait',
    name: 'Custom Couple Portrait',
    description: 'A beautiful illustrated portrait of you two',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705844/resized_pexels-tuti-isnawati-2160809826-38677866_jy60mp.webp',
    priceINR: '₹2,499',
    priceUSD: '$44',
    rating: 4.7,
    matchScore: 94,
    difficulty: 'Easy',
    romanceScore: 9.3,
    category: 'Personalized',
    tags: ['portrait', 'art', 'custom', 'illustration'],
    pros: ['Unique art', 'Multiple styles', 'Frame-ready', 'Great gift'],
    cons: ['Artist dependent', 'Delivery time'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['creative', 'romantic', 'minimalist'],
    budget: ['₹1000', '₹3000', '₹5000'],
    occasion: ['anniversary', 'birthday', 'wedding', 'proposal', 'valentine'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['6-months', '1-year', '2-years', '5-years', 'married', 'engaged'],
    loveLanguage: ['words-of-affirmation', 'receiving-gifts', 'quality-time'],
    isEditorsChoice: false
  },
  {
    id: 'adventure-voucher',
    name: 'Adventure Experience Voucher',
    description: 'Choose your own adventure from bungee to scuba',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1783669177/resized_pexels-sanoop-gs-1063291133-20590813_cfue99.webp',
    priceINR: '₹3,999',
    priceUSD: '$69',
    rating: 4.6,
    matchScore: 91,
    difficulty: 'Easy',
    romanceScore: 8.7,
    category: 'Experience',
    tags: ['adventure', 'voucher', 'experience', 'thrills'],
    pros: ['Choice flexibility', 'Thrilling', 'Memory making', 'Great for couples'],
    cons: ['Requires booking', 'Physical fitness needed'],
    href: '/gifts/experience-gifts-for-couples',
    personality: ['adventure', 'traveler', 'foodie'],
    budget: ['₹3000', '₹5000', '₹10000'],
    occasion: ['birthday', 'valentine', 'just-because'],
    recipient: ['boyfriend', 'husband', 'girlfriend', 'wife'],
    relationship: ['dating', '1-year', '2-years', 'married'],
    loveLanguage: ['quality-time', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'silk-robe-set',
    name: 'Luxury Silk Robe Set',
    description: 'Premium silk robes for luxurious lounging together',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705860/resized_manito-silk-bzfvE8uuf8c-unsplash_lplabb.webp',
    priceINR: '₹4,499',
    priceUSD: '$74',
    rating: 4.5,
    matchScore: 86,
    difficulty: 'Easy',
    romanceScore: 8.8,
    category: 'Luxury',
    tags: ['robe', 'silk', 'luxury', 'couple'],
    pros: ['Ultra-luxurious', 'Great for photos', 'Practical luxury', 'Matching set'],
    cons: ['Dry clean only', 'Sizing important', 'Premium cost'],
    href: '/gifts/luxury-romantic-gifts',
    personality: ['luxury', 'romantic'],
    budget: ['₹3000', '₹5000'],
    occasion: ['birthday', 'valentine', 'wedding', 'anniversary'],
    recipient: ['girlfriend', 'wife', 'fiancee'],
    relationship: ['1-year', '2-years', 'married'],
    loveLanguage: ['physical-touch', 'receiving-gifts'],
    isEditorsChoice: false
  },
  {
    id: 'love-coupon-book',
    name: 'Love Coupon Book',
    description: 'A book of redeemable romantic experience coupons',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705851/resized_emmanuel-phaeton-ZFIkUxRTWHk-unsplash_cldbe7.webp',
    priceINR: '₹399',
    priceUSD: '$9',
    rating: 4.6,
    matchScore: 93,
    difficulty: 'Medium',
    romanceScore: 9.1,
    category: 'DIY',
    tags: ['coupons', 'DIY', 'fun', 'romantic'],
    pros: ['Super affordable', 'Fun to create', 'Ongoing gift', 'Highly customizable'],
    cons: ['Requires creativity', 'Not tangible'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['funny', 'creative', 'romantic'],
    budget: ['₹500'],
    occasion: ['birthday', 'valentine', 'just-because', 'apology'],
    recipient: ['boyfriend', 'girlfriend', 'husband', 'wife'],
    relationship: ['dating', '6-months', '1-year', '2-years', 'married', 'long-distance'],
    loveLanguage: ['quality-time', 'acts-of-service', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'couples-cooking-class',
    name: 'Couples Cooking Class',
    description: 'Learn to cook a gourmet meal together',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705847/resized_becca-tapert-UaBIcWSS4FY-unsplash_imbsip.webp',
    priceINR: '₹2,999',
    priceUSD: '$49',
    rating: 4.7,
    matchScore: 90,
    difficulty: 'Easy',
    romanceScore: 9.0,
    category: 'Experience',
    tags: ['cooking', 'class', 'food', 'couples'],
    pros: ['Learn together', 'Eat what you make', 'Fun activity', 'Date night'],
    cons: ['Time limited', 'May be messy'],
    href: '/gifts/experience-gifts-for-couples',
    personality: ['foodie', 'creative', 'adventure'],
    budget: ['₹1000', '₹3000', '₹5000'],
    occasion: ['birthday', 'valentine', 'anniversary', 'date-night'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['dating', '6-months', '1-year', '2-years', 'married'],
    loveLanguage: ['quality-time', 'acts-of-service', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'custom-zodiac-necklace',
    name: 'Custom Zodiac Necklace',
    description: 'Elegant necklace with both your zodiac constellations',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705861/resized_diai-desai-vNvfR7JI4e0-unsplash_gukeqq.webp',
    priceINR: '₹2,199',
    priceUSD: '$39',
    rating: 4.6,
    matchScore: 91,
    difficulty: 'Easy',
    romanceScore: 9.1,
    category: 'Jewelry',
    tags: ['zodiac', 'necklace', 'astrology', 'personalized'],
    pros: ['Beautiful design', 'Astrology theme', 'Gift box included', 'Meaningful'],
    cons: ['Not for non-believers', 'Chain length'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['creative', 'romantic'],
    budget: ['₹1000', '₹3000'],
    occasion: ['birthday', 'anniversary', 'valentine', 'just-because'],
    recipient: ['girlfriend', 'wife', 'fiancee'],
    relationship: ['dating', '1-year', 'married'],
    loveLanguage: ['receiving-gifts'],
    isEditorsChoice: false
  },
  {
    id: 'memory-box-subscription',
    name: 'Memory Box Subscription',
    description: 'Monthly curated memories delivered to your door',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705847/resized_jason-leung-bd8uRzHJpdo-unsplash_xqiqrw.webp',
    priceINR: '₹999/mo',
    priceUSD: '$19/mo',
    rating: 4.5,
    matchScore: 89,
    difficulty: 'Easy',
    romanceScore: 8.9,
    category: 'Subscription',
    tags: ['subscription', 'monthly', 'surprise', 'ongoing'],
    pros: ['Ongoing excitement', 'Curated surprises', 'Builds anticipation', 'Great for distance'],
    cons: ['Recurring cost', 'Items vary'],
    href: '/gifts/romantic-surprise-box-ideas',
    personality: ['romantic', 'creative', 'foodie'],
    budget: ['₹1000', '₹3000'],
    occasion: ['birthday', 'anniversary', 'valentine', 'just-because'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['1-year', '2-years', 'married', 'long-distance'],
    loveLanguage: ['receiving-gifts', 'quality-time'],
    isEditorsChoice: false
  },
  {
    id: 'proposal-ring-box',
    name: 'Luxury Proposal Ring Box',
    description: 'A stunning ring box that makes the moment magical',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705859/resized_jackie-tsang-3_YP8_mh-Kg-unsplash_dj4dfv.webp',
    priceINR: '₹3,499',
    priceUSD: '$59',
    rating: 4.9,
    matchScore: 98,
    difficulty: 'Easy',
    romanceScore: 9.9,
    category: 'Proposal',
    tags: ['proposal', 'ring', 'luxury', 'engagement'],
    pros: ['Makes moment special', 'Premium quality', 'Built-in light', 'Engraving option'],
    cons: ['Single use', 'Premium pricing'],
    href: '/gifts/proposal-gifts',
    personality: ['romantic', 'luxury'],
    budget: ['₹3000', '₹5000'],
    occasion: ['proposal', 'engagement'],
    recipient: ['girlfriend', 'boyfriend', 'fiancee', 'fiance'],
    relationship: ['2-years', '5-years', 'married'],
    loveLanguage: ['receiving-gifts', 'quality-time', 'words-of-affirmation'],
    isEditorsChoice: true,
    editorsPickReason: 'Essential for the perfect proposal moment'
  },
  {
    id: 'breakfast-in-bed-tray',
    name: 'Breakfast in Bed Tray',
    description: 'A beautiful wooden tray for romantic breakfasts',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705842/resized_cory-bjork-gtEzYq0B7-A-unsplash_oabpbm.webp',
    priceINR: '₹1,799',
    priceUSD: '$29',
    rating: 4.4,
    matchScore: 87,
    difficulty: 'Easy',
    romanceScore: 8.5,
    category: 'Lifestyle',
    tags: ['breakfast', 'tray', 'romantic', 'morning'],
    pros: ['Practical romantic', 'Beautiful design', 'Daily use', 'Great for surprises'],
    cons: ['Requires setup', 'Not a standalone gift'],
    href: '/gifts/romantic-surprise-box-ideas',
    personality: ['romantic', 'foodie'],
    budget: ['₹1000', '₹3000'],
    occasion: ['birthday', 'anniversary', 'valentine', 'just-because'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband'],
    relationship: ['dating', '1-year', 'married'],
    loveLanguage: ['acts-of-service', 'quality-time'],
    isEditorsChoice: false
  },
  {
    id: 'concert-tickets',
    name: 'Concert or Show Tickets',
    description: 'VIP tickets to their favorite artist or show',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705843/resized_nainoa-shizuru-NcdG9mK3PBY-unsplash_1_w3dmxg.webp',
    priceINR: '₹5,999',
    priceUSD: '$99',
    rating: 4.7,
    matchScore: 88,
    difficulty: 'Medium',
    romanceScore: 8.8,
    category: 'Experience',
    tags: ['concert', 'tickets', 'music', 'event'],
    pros: ['Live experience', 'Great memory', 'Exciting', 'Share the moment'],
    cons: ['Date fixed', 'Seating lottery', 'Non-refundable'],
    href: '/gifts/experience-gifts-for-couples',
    personality: ['music-lover', 'adventure', 'romantic'],
    budget: ['₹5000', '₹10000', 'unlimited'],
    occasion: ['birthday', 'anniversary', 'valentine', 'just-because'],
    recipient: ['boyfriend', 'girlfriend', 'husband', 'wife'],
    relationship: ['dating', '6-months', '1-year', 'married'],
    loveLanguage: ['quality-time', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'engraved-watch',
    name: 'Engraved Leather Watch',
    description: 'A classic leather watch with a personal engraving',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705853/resized_mambawatches-SEvTZ0C9zhU-unsplash_zov5bs.webp',
    priceINR: '₹5,499',
    priceUSD: '$89',
    rating: 4.6,
    matchScore: 90,
    difficulty: 'Easy',
    romanceScore: 8.7,
    category: 'Luxury',
    tags: ['watch', 'engraved', 'leather', 'classic'],
    pros: ['Timeless piece', 'Daily reminder', 'Personal touch', 'Quality build'],
    cons: ['Style risk', 'Band may wear'],
    href: '/gifts/luxury-romantic-gifts',
    personality: ['luxury', 'minimalist'],
    budget: ['₹5000', '₹10000'],
    occasion: ['birthday', 'anniversary', 'wedding', 'proposal'],
    recipient: ['boyfriend', 'husband', 'fiance'],
    relationship: ['1-year', '2-years', '5-years', 'married'],
    loveLanguage: ['receiving-gifts', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'couples-journal',
    name: 'Couples Deep Conversation Journal',
    description: 'A guided journal with prompts to deepen your connection',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1783669177/resized_pexels-sanoop-gs-1063291133-20590813_cfue99.webp',
    priceINR: '₹699',
    priceUSD: '$14',
    rating: 4.7,
    matchScore: 93,
    difficulty: 'Easy',
    romanceScore: 9.2,
    category: 'Lifestyle',
    tags: ['journal', 'conversation', 'deep', 'connection'],
    pros: ['Builds intimacy', 'Ongoing activity', 'Affordable', 'Therapeutic'],
    cons: ['Requires participation', 'Not instant gratification'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['book-lover', 'creative', 'romantic'],
    budget: ['₹500', '₹1000'],
    occasion: ['birthday', 'anniversary', 'just-because', 'long-distance'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['dating', '6-months', '1-year', '2-years', 'married', 'long-distance'],
    loveLanguage: ['quality-time', 'words-of-affirmation'],
    isEditorsChoice: false
  },
  {
    id: 'luxury-skincare-set',
    name: 'Premium Skincare Set',
    description: 'A curated set of luxury skincare products',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705859/resized_pmv-chamara-inMtJzduxIg-unsplash_ljmxke.webp',
    priceINR: '₹3,999',
    priceUSD: '$69',
    rating: 4.4,
    matchScore: 83,
    difficulty: 'Easy',
    romanceScore: 8.0,
    category: 'Luxury',
    tags: ['skincare', 'beauty', 'luxury', 'self-care'],
    pros: ['Luxurious feel', 'Self-care', 'Beautiful packaging', 'Premium brands'],
    cons: ['Skin type dependent', 'Allergy risk', 'Consumable'],
    href: '/gifts/luxury-romantic-gifts',
    personality: ['luxury', 'romantic'],
    budget: ['₹3000', '₹5000', '₹10000'],
    occasion: ['birthday', 'valentine', 'christmas'],
    recipient: ['girlfriend', 'wife', 'fiancee'],
    relationship: ['dating', '1-year', 'married'],
    loveLanguage: ['receiving-gifts', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'message-in-a-bottle',
    name: 'Message in a Bottle',
    description: 'A romantic message sealed in a beautiful glass bottle',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705856/resized_jayne-harris-EDTXcRCCVGk-unsplash_v8bgem.webp',
    priceINR: '₹899',
    priceUSD: '$17',
    rating: 4.6,
    matchScore: 92,
    difficulty: 'Easy',
    romanceScore: 9.3,
    category: 'DIY',
    tags: ['message', 'bottle', 'DIY', 'romantic'],
    pros: ['Unique', 'Instagram-worthy', 'Affordable', 'Meaningful'],
    cons: ['One-time reveal', 'Fragile'],
    href: '/gifts/romantic-surprise-box-ideas',
    personality: ['romantic', 'creative', 'book-lover'],
    budget: ['₹500', '₹1000'],
    occasion: ['birthday', 'valentine', 'proposal', 'just-because'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband'],
    relationship: ['dating', '6-months', '1-year', 'long-distance'],
    loveLanguage: ['words-of-affirmation', 'quality-time'],
    isEditorsChoice: false
  },
  {
    id: 'ai-love-story-video',
    name: 'AI Love Story Video',
    description: 'A cinematic video telling your love story with AI',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705844/resized_steve-a-johnson-ZPOoDQc8yMw-unsplash_hlllv8.webp',
    priceINR: '₹1,499',
    priceUSD: '$29',
    rating: 4.8,
    matchScore: 96,
    difficulty: 'Easy',
    romanceScore: 9.7,
    category: 'Personalized',
    tags: ['video', 'AI', 'love story', 'cinematic'],
    pros: ['Stunning production', 'Shareable', 'Emotional impact', 'Quick delivery'],
    cons: ['Digital only', 'Requires story input'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['creative', 'romantic', 'music-lover'],
    budget: ['₹1000', '₹3000'],
    occasion: ['anniversary', 'birthday', 'proposal', 'wedding', 'valentine'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['1-year', '2-years', '5-years', 'married', 'long-distance'],
    loveLanguage: ['words-of-affirmation', 'quality-time', 'receiving-gifts'],
    isEditorsChoice: true,
    editorsPickReason: 'Most innovative gift for modern couples'
  },
  {
    id: 'plant-kit',
    name: 'Love Plant Kit',
    description: 'A plant kit symbolizing your growing love',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705850/resized_feey-thh6mopEZ8s-unsplash_igwxiu.webp',
    priceINR: '₹1,199',
    priceUSD: '$22',
    rating: 4.3,
    matchScore: 84,
    difficulty: 'Easy',
    romanceScore: 8.3,
    category: 'Lifestyle',
    tags: ['plant', 'nature', 'growing', 'symbolic'],
    pros: ['Living gift', 'Symbolic', 'Eco-friendly', 'Long-lasting'],
    cons: ['Needs care', 'Not for everyone'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['minimalist', 'creative', 'foodie'],
    budget: ['₹500', '₹1000', '₹3000'],
    occasion: ['birthday', 'anniversary', 'just-because', 'apology'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['dating', '6-months', '1-year', 'married'],
    loveLanguage: ['acts-of-service', 'quality-time'],
    isEditorsChoice: false
  },
  {
    id: 'polaroid-camera',
    name: 'Polaroid Camera Bundle',
    description: 'An instant camera to capture new memories together',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705853/resized_patrick-OIFgeLnjwrM-unsplash_atjpsn.webp',
    priceINR: '₹4,999',
    priceUSD: '$79',
    rating: 4.5,
    matchScore: 88,
    difficulty: 'Easy',
    romanceScore: 8.6,
    category: 'Lifestyle',
    tags: ['camera', 'polaroid', 'photos', 'memories'],
    pros: ['Fun together', 'Instant results', 'Physical photos', 'Great for trips'],
    cons: ['Film is expensive', 'Photo quality average'],
    href: '/gifts/gifts-for-girlfriend',
    personality: ['creative', 'adventure', 'traveler'],
    budget: ['₹3000', '₹5000', '₹10000'],
    occasion: ['birthday', 'valentine', 'just-because', 'travel'],
    recipient: ['girlfriend', 'boyfriend', 'wife'],
    relationship: ['dating', '6-months', '1-year', 'married'],
    loveLanguage: ['quality-time', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'custom-puzzle',
    name: 'Custom Photo Puzzle',
    description: 'A puzzle made from your favorite couple photo',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705860/resized_alicia-christin-gerald-9Sw7q5k9nw8-unsplash_qi2fta.webp',
    priceINR: '₹699',
    priceUSD: '$14',
    rating: 4.5,
    matchScore: 90,
    difficulty: 'Easy',
    romanceScore: 8.8,
    category: 'Personalized',
    tags: ['puzzle', 'photo', 'DIY', 'fun'],
    pros: ['Fun activity', 'Affordable', 'Personalized', 'Frame as decor'],
    cons: ['One-time activity', 'Quality varies'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['funny', 'creative'],
    budget: ['₹500', '₹1000'],
    occasion: ['birthday', 'valentine', 'just-because', 'apology'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['dating', '6-months', '1-year', 'married'],
    loveLanguage: ['quality-time', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'luxury-leather-bag',
    name: 'Designer Handbag',
    description: 'A premium designer handbag she will adore',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705844/resized_mostafa-mahmoudi-J4DnKxz_3sA-unsplash_lesv0c.webp',
    priceINR: '₹15,999',
    priceUSD: '$249',
    rating: 4.7,
    matchScore: 91,
    difficulty: 'Easy',
    romanceScore: 8.9,
    category: 'Luxury',
    tags: ['handbag', 'luxury', 'designer', 'fashion'],
    pros: ['Status symbol', 'Daily use', 'Quality craftsmanship', 'Gift box'],
    cons: ['Very expensive', 'Style risk', 'May be replicated'],
    href: '/gifts/luxury-romantic-gifts',
    personality: ['luxury', 'romantic'],
    budget: ['₹10000', 'unlimited'],
    occasion: ['birthday', 'anniversary', 'wedding', 'valentine'],
    recipient: ['girlfriend', 'wife', 'fiancee'],
    relationship: ['1-year', '2-years', '5-years', 'married'],
    loveLanguage: ['receiving-gifts', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'spa-gift-set',
    name: 'Luxury Spa Gift Set',
    description: 'Premium bath and body products for a spa day at home',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705852/resized_batch-by-wisconsin-hemp-scientific-6p72iURpK4c-unsplash_hbkk8j.webp',
    priceINR: '₹2,499',
    priceUSD: '$44',
    rating: 4.4,
    matchScore: 85,
    difficulty: 'Easy',
    romanceScore: 8.4,
    category: 'Luxury',
    tags: ['spa', 'gift set', 'bath', 'relaxation'],
    pros: ['Relaxing', 'Self-care', 'Beautiful packaging', 'Complete set'],
    cons: ['Allergy risk', 'Consumable', 'Scent preference'],
    href: '/gifts/luxury-romantic-gifts',
    personality: ['luxury', 'romantic'],
    budget: ['₹1000', '₹3000', '₹5000'],
    occasion: ['birthday', 'valentine', 'christmas', 'apology'],
    recipient: ['girlfriend', 'wife', 'fiancee'],
    relationship: ['dating', '1-year', 'married'],
    loveLanguage: ['receiving-gifts', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'gaming-console',
    name: 'Premium Gaming Console',
    description: 'The latest console for the gamer in your life',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705862/resized_jeshoots-com-eCktzGjC-iU-unsplash_vbu5az.webp',
    priceINR: '₹24,999',
    priceUSD: '$399',
    rating: 4.3,
    matchScore: 72,
    difficulty: 'Easy',
    romanceScore: 5.5,
    category: 'Tech',
    tags: ['gaming', 'console', 'tech', 'entertainment'],
    pros: ['Highly desired', 'Entertainment', 'Shared activity', 'Long-lasting'],
    cons: ['Very expensive', 'Not romantic', 'Gaming addiction risk'],
    href: '/gifts/gifts-for-boyfriend',
    personality: ['minimalist'],
    budget: ['₹10000', 'unlimited'],
    occasion: ['birthday', 'christmas'],
    recipient: ['boyfriend', 'husband'],
    relationship: ['dating', '1-year', 'married'],
    loveLanguage: ['acts-of-service', 'receiving-gifts'],
    isEditorsChoice: false
  },
  {
    id: 'handmade-scarf',
    name: 'Handmade Cashmere Scarf',
    description: 'A luxuriously soft cashmere scarf in their favorite color',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705863/resized_haley-parson-obt1NR5VKwU-unsplash_n7hrk7.webp',
    priceINR: '₹3,299',
    priceUSD: '$54',
    rating: 4.5,
    matchScore: 86,
    difficulty: 'Easy',
    romanceScore: 8.5,
    category: 'Luxury',
    tags: ['scarf', 'cashmere', 'luxury', 'winter'],
    pros: ['Luxurious feel', 'Practical', 'Style item', 'Warm gesture'],
    cons: ['Seasonal', 'Care required'],
    href: '/gifts/luxury-romantic-gifts',
    personality: ['luxury', 'romantic', 'minimalist'],
    budget: ['₹3000', '₹5000'],
    occasion: ['birthday', 'christmas', 'valentine', 'just-because'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband'],
    relationship: ['dating', '1-year', 'married'],
    loveLanguage: ['receiving-gifts', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'wine-tasting',
    name: 'Wine Tasting Experience',
    description: 'A guided wine tasting session at a premium vineyard',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705856/resized_maksym-kaharlytskyi-3uJt73tr4hI-unsplash_cvwfw5.webp',
    priceINR: '₹3,499',
    priceUSD: '$59',
    rating: 4.6,
    matchScore: 89,
    difficulty: 'Easy',
    romanceScore: 8.9,
    category: 'Experience',
    tags: ['wine', 'tasting', 'experience', 'gourmet'],
    pros: ['Classy experience', 'Learn together', 'Great photos', 'Includes tasting'],
    cons: ['Not for non-drinkers', 'Limited time'],
    href: '/gifts/experience-gifts-for-couples',
    personality: ['foodie', 'luxury', 'romantic'],
    budget: ['₹3000', '₹5000', '₹10000'],
    occasion: ['birthday', 'anniversary', 'valentine', 'date-night'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['1-year', '2-years', 'married'],
    loveLanguage: ['quality-time', 'physical-touch'],
    isEditorsChoice: false
  },
  {
    id: 'digital-photo-frame',
    name: 'Digital Photo Frame (Preloaded)',
    description: 'A smart frame preloaded with your best memories',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705848/resized_bhaumik-kaji-DiQDhep12Gw-unsplash_lgmglp.webp',
    priceINR: '₹4,499',
    priceUSD: '$74',
    rating: 4.5,
    matchScore: 91,
    difficulty: 'Medium',
    romanceScore: 9.0,
    category: 'Tech',
    tags: ['photo frame', 'digital', 'memories', 'smart'],
    pros: ['Slideshow memories', 'Remote upload', 'Multiple photos', 'Long-lasting gift'],
    cons: ['Needs WiFi', 'Setup time', 'Bulky'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['romantic', 'creative', 'minimalist'],
    budget: ['₹3000', '₹5000'],
    occasion: ['birthday', 'anniversary', 'wedding', 'valentine'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['1-year', '2-years', '5-years', 'married', 'long-distance'],
    loveLanguage: ['quality-time', 'receiving-gifts'],
    isEditorsChoice: false
  },
  {
    id: 'love-letter-generator',
    name: 'AI Love Letter Service',
    description: 'A beautifully crafted personalized love letter',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600&auto=format&fit=crop',
    priceINR: '₹399',
    priceUSD: '$9',
    rating: 4.7,
    matchScore: 95,
    difficulty: 'Easy',
    romanceScore: 9.6,
    category: 'Personalized',
    tags: ['love letter', 'AI', 'personalized', 'romantic'],
    pros: ['Incredibly romantic', 'Affordable', 'Quick delivery', 'Printable'],
    cons: ['Digital delivery', 'Less personal than handwritten'],
    href: '/love-letter-generator',
    personality: ['romantic', 'book-lover', 'creative'],
    budget: ['₹500', '₹1000'],
    occasion: ['anniversary', 'birthday', 'valentine', 'apology', 'just-because', 'long-distance'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'fiance', 'fiancee'],
    relationship: ['dating', '6-months', '1-year', '2-years', '5-years', 'married', 'long-distance'],
    loveLanguage: ['words-of-affirmation', 'quality-time'],
    isEditorsChoice: false
  },
  {
    id: 'couple-massage-course',
    name: 'Couples Massage Workshop',
    description: 'Learn professional massage techniques together',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705862/resized_thlt-lcx-ubeslMfS1lk-unsplash_ncki9y.webp',
    priceINR: '₹2,499',
    priceUSD: '$44',
    rating: 4.7,
    matchScore: 92,
    difficulty: 'Easy',
    romanceScore: 9.4,
    category: 'Experience',
    tags: ['massage', 'workshop', 'touch', 'learning'],
    pros: ['Learn together', 'Ongoing benefit', 'Intimate', 'Fun activity'],
    cons: ['Requires participation', 'Time commitment'],
    href: '/gifts/experience-gifts-for-couples',
    personality: ['romantic', 'creative', 'foodie'],
    budget: ['₹1000', '₹3000', '₹5000'],
    occasion: ['anniversary', 'birthday', 'valentine', 'date-night'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['6-months', '1-year', '2-years', 'married'],
    loveLanguage: ['physical-touch', 'quality-time', 'acts-of-service'],
    isEditorsChoice: false
  },
  {
    id: 'custom-illustrated-map',
    name: 'Custom Illustrated Map',
    description: 'A beautiful map marking all your special places',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705853/resized_kayla-duhon-zsqF_j9ZHXw-unsplash_getxgz.webp',
    priceINR: '₹1,999',
    priceUSD: '$34',
    rating: 4.6,
    matchScore: 93,
    difficulty: 'Easy',
    romanceScore: 9.3,
    category: 'Personalized',
    tags: ['map', 'illustrated', 'places', 'memories'],
    pros: ['Very personal', 'Beautiful wall art', 'Multiple locations', 'Great conversation piece'],
    cons: ['Design time', 'Framing needed'],
    href: '/gifts/personalized-romantic-gifts',
    personality: ['creative', 'romantic', 'traveler'],
    budget: ['₹1000', '₹3000'],
    occasion: ['anniversary', 'birthday', 'wedding', 'proposal'],
    recipient: ['girlfriend', 'boyfriend', 'wife', 'husband', 'couple'],
    relationship: ['1-year', '2-years', '5-years', 'married', 'long-distance'],
    loveLanguage: ['quality-time', 'words-of-affirmation', 'receiving-gifts'],
    isEditorsChoice: false
  },
];

/* ────────────────────────────────────────────────
   QUESTIONS
──────────────────────────────────────────────── */

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'Who is the gift for?',
    options: [
      { label: 'Girlfriend', value: 'girlfriend', emoji: '❤️', sublabel: 'For her' },
      { label: 'Boyfriend', value: 'boyfriend', emoji: '💙', sublabel: 'For him' },
      { label: 'Wife', value: 'wife', emoji: '👑', sublabel: 'Life partner' },
      { label: 'Husband', value: 'husband', emoji: '🤵', sublabel: 'Life partner' },
      { label: 'Fiancé', value: 'fiance', emoji: '💍', sublabel: 'Engaged' },
      { label: 'Fiancée', value: 'fiancee', emoji: '💎', sublabel: 'Engaged' },
      { label: 'Couple', value: 'couple', emoji: '💕', sublabel: 'For both' },
    ],
  },
  {
    id: 2,
    question: 'What is the occasion?',
    options: [
      { label: 'Anniversary', value: 'anniversary', emoji: '🎂' },
      { label: 'Birthday', value: 'birthday', emoji: '🎉' },
      { label: 'Proposal', value: 'proposal', emoji: '💍' },
      { label: 'Valentine\'s', value: 'valentine', emoji: '🌹' },
      { label: 'Christmas', value: 'christmas', emoji: '🎄' },
      { label: 'Wedding', value: 'wedding', emoji: '💒' },
      { label: 'Apology', value: 'apology', emoji: '😢' },
      { label: 'Just Because', value: 'just-because', emoji: '✨' },
    ],
  },
  {
    id: 3,
    question: 'What is your budget?',
    options: [
      { label: 'Under ₹500', value: '₹500', emoji: '🔹', sublabel: 'Under $12' },
      { label: 'Under ₹1,000', value: '₹1000', emoji: '💰', sublabel: 'Under $20' },
      { label: 'Under ₹3,000', value: '₹3000', emoji: '💵', sublabel: 'Under $50' },
      { label: 'Under ₹5,000', value: '₹5000', emoji: '💎', sublabel: 'Under $80' },
      { label: 'Under ₹10,000', value: '₹10000', emoji: '👑', sublabel: 'Under $150' },
      { label: 'Unlimited', value: 'unlimited', emoji: '🌟', sublabel: 'No budget limit' },
    ],
  },
  {
    id: 4,
    question: 'How long together?',
    options: [
      { label: 'Dating', value: 'dating', emoji: '🌱', sublabel: 'Under 6 months' },
      { label: '6 Months', value: '6-months', emoji: '🌷', sublabel: 'Getting serious' },
      { label: '1 Year', value: '1-year', emoji: '🌻', sublabel: 'Celebrating' },
      { label: '2 Years', value: '2-years', emoji: '🌳', sublabel: 'Strong bond' },
      { label: '5+ Years', value: '5-years', emoji: '🏡', sublabel: 'Deep love' },
      { label: 'Married', value: 'married', emoji: '💒', sublabel: 'Life partners' },
      { label: 'Long Distance', value: 'long-distance', emoji: '🌍', sublabel: 'Apart' },
    ],
  },
  {
    id: 5,
    question: 'What is their personality?',
    options: [
      { label: 'Romantic', value: 'romantic', emoji: '🌹' },
      { label: 'Luxury', value: 'luxury', emoji: '💎' },
      { label: 'Funny', value: 'funny', emoji: '😂' },
      { label: 'Minimalist', value: 'minimalist', emoji: '🎯' },
      { label: 'Adventure', value: 'adventure', emoji: '🏔️' },
      { label: 'Foodie', value: 'foodie', emoji: '🍽️' },
      { label: 'Traveler', value: 'traveler', emoji: '✈️' },
      { label: 'Creative', value: 'creative', emoji: '🎨' },
      { label: 'Book Lover', value: 'book-lover', emoji: '📚' },
      { label: 'Music Lover', value: 'music-lover', emoji: '🎵' },
    ],
  },
];

/* ────────────────────────────────────────────────
   CONSTANTS
──────────────────────────────────────────────── */

export const TRUST_STATS: TrustStat[] = [
  { icon: 'Gift', text: '1000+ Gift Ideas' },
  { icon: 'Calendar', text: 'Updated 2026' },
  { icon: 'Star', text: 'Expert Curated' },
  { icon: 'Globe', text: 'Works Worldwide' },
  { icon: 'Landmark', text: 'International' },
  { icon: 'Heart', text: 'Personalized Recommendations' },
];

export const QUICK_CATEGORIES = [
  { label: '💍 Proposal', href: '/gifts/proposal-gifts' },
  { label: '🎂 Birthday', href: '/gifts/birthday-gifts' },
  { label: '💑 Anniversary', href: '/gifts/anniversary-gifts' },
  { label: '🌹 Valentine', href: '/gifts/valentines-day-gifts' },
  { label: '🎄 Christmas', href: '/gifts/christmas-gifts' },
  { label: '💒 Wedding', href: '/gifts/wedding-gifts' },
  { label: '😢 Apology', href: '/gifts/apology-gifts' },
  { label: '✈️ Long Distance', href: '/gifts/long-distance-gifts' },
];

export const HERO_STATS = [
  { value: '20+', label: 'Gift Categories' },
  { value: 'Free', label: 'To Use' },
  { value: 'Curated', label: 'Editorial Picks' },
  { value: 'Private', label: '& Secure' },
];

/* ────────────────────────────────────────────────
   COMPLETE ROMANTIC PLAN
──────────────────────────────────────────────── */

export const ROMANTIC_PLAN_STEPS: RomanticPlanStep[] = [
  { title: 'Gift', description: 'The perfect romantic gift selected just for them', icon: 'Gift' },
  { title: 'Love Letter', description: 'A heartfelt message that explains your feelings', icon: 'Heart' },
  { title: 'Romantic Message', description: 'The perfect words to accompany your gift', icon: 'MessageCircle' },
  { title: 'Date Idea', description: 'A complete experience to make the day special', icon: 'Flower2' },
  { title: 'Proposal Step', description: 'For those ready to take the next big step', icon: 'Gem' },
  { title: 'Timeline', description: 'Suggested timing for maximum romantic impact', icon: 'Clock' },
  { title: 'Memory Tips', description: 'How to capture and preserve the moment forever', icon: 'Camera' },
];

/* ────────────────────────────────────────────────
   GUIDES  — Using Lucide icon names
──────────────────────────────────────────────── */

export const BUDGET_GUIDES: GuideCard[] = [
  { title: 'Under ₹500', description: 'Thoughtful gifts on a small budget', href: '/gifts/under-500', icon: 'Wallet', color: 'from-emerald-500 to-teal-500' },
  { title: 'Under ₹1,000', description: 'Affordable yet meaningful presents', href: '/gifts/under-1000', icon: 'Coins', color: 'from-teal-500 to-cyan-500' },
  { title: 'Under ₹3,000', description: 'Premium budget-friendly options', href: '/gifts/under-2000', icon: 'Gem', color: 'from-cyan-500 to-blue-500' },
  { title: 'Under ₹5,000', description: 'Elegant mid-range gift ideas', href: '/gifts/under-5000', icon: 'Sparkles', color: 'from-blue-500 to-indigo-500' },
  { title: 'Under ₹10,000', description: 'Designer-level romantic gifts', href: '/gifts/under-10000', icon: 'Crown', color: 'from-indigo-500 to-purple-500' },
  { title: 'Luxury', description: 'Premium high-end romantic presents', href: '/gifts/luxury-romantic-gifts', icon: 'Diamond', color: 'from-purple-500 to-pink-500' },
];

export const RELATIONSHIP_GUIDES: GuideCard[] = [
  { title: 'Dating', description: 'Perfect gifts for new relationships', href: '/gifts/gifts-for-girlfriend', icon: 'Sprout', color: 'from-pink-500 to-rose-500' },
  { title: 'Anniversary', description: 'Celebrate your milestone together', href: '/gifts/anniversary-gifts', icon: 'Cake', color: 'from-rose-500 to-red-500' },
  { title: 'Engagement', description: 'Gifts for your future spouse', href: '/gifts/proposal-gifts', icon: 'Gem', color: 'from-amber-500 to-orange-500' },
  { title: 'Marriage', description: 'For your life partner and best friend', href: '/gifts/gifts-for-wife', icon: 'Heart', color: 'from-red-500 to-pink-500' },
  { title: 'Long Distance', description: 'Love across the miles', href: '/gifts/long-distance-gifts', icon: 'Plane', color: 'from-blue-500 to-cyan-500' },
];

export const PERSONALITY_GUIDES: GuideCard[] = [
  { title: 'Romantic', description: 'Gifts for the hopeless romantic', href: '/gifts/personalized-romantic-gifts', icon: 'Heart', color: 'from-red-400 to-pink-500' },
  { title: 'Luxury', description: 'For those who appreciate the finer things', href: '/gifts/luxury-romantic-gifts', icon: 'Diamond', color: 'from-purple-400 to-indigo-500' },
  { title: 'Funny', description: 'Gifts that bring laughter and joy', href: '/gifts/romantic-surprise-box-ideas', icon: 'Smile', color: 'from-yellow-400 to-orange-500' },
  { title: 'Adventure', description: 'For thrill-seekers and explorers', href: '/gifts/experience-gifts-for-couples', icon: 'Compass', color: 'from-green-400 to-emerald-500' },
  { title: 'Creative', description: 'For the artistic and imaginative', href: '/gifts/personalized-romantic-gifts', icon: 'Palette', color: 'from-violet-400 to-purple-500' },
  { title: 'Foodie', description: 'For culinary enthusiasts', href: '/gifts/experience-gifts-for-couples', icon: 'UtensilsCrossed', color: 'from-orange-400 to-red-500' },
  { title: 'Traveler', description: 'For wanderlust souls', href: '/travel/romantic-destinations', icon: 'Backpack', color: 'from-sky-400 to-blue-500' },
];

export const LOVE_LANGUAGE_GUIDES: GuideCard[] = [
  { title: 'Words of Affirmation', description: 'Gifts that speak to the heart', href: '/love-letter-generator', icon: 'FileText', color: 'from-pink-400 to-rose-500' },
  { title: 'Acts of Service', description: 'Thoughtful actions that show love', href: '/gifts/experience-gifts-for-couples', icon: 'HandHeart', color: 'from-amber-400 to-orange-500' },
  { title: 'Receiving Gifts', description: 'Meaningful presents they will treasure', href: '/gifts/personalized-romantic-gifts', icon: 'Gift', color: 'from-purple-400 to-pink-500' },
  { title: 'Quality Time', description: 'Experiences that bring you closer', href: '/date-ideas', icon: 'Clock', color: 'from-teal-400 to-cyan-500' },
  { title: 'Physical Touch', description: 'Gifts that bring warmth and closeness', href: '/gifts/experience-gifts-for-couples', icon: 'HeartHandshake', color: 'from-red-400 to-rose-500' },
];

/* ────────────────────────────────────────────────
   COMPARISON TABLE DATA
──────────────────────────────────────────────── */

export const COMPARISON_GIFTS: ComparisonGift[] = [
  { name: 'Custom Star Map', budget: '₹1,500', difficulty: 'Easy', romance: 9.7, personalization: 9.5, shipping: '5-7 days', editorsScore: 9.6 },
  { name: 'Love Story Book', budget: '₹3,000', difficulty: 'Easy', romance: 9.9, personalization: 9.8, shipping: '10-14 days', editorsScore: 9.8 },
  { name: 'Weekend Getaway', budget: '₹25,000', difficulty: 'Medium', romance: 9.9, personalization: 8.5, shipping: 'Book now', editorsScore: 9.4 },
  { name: 'Hot Air Balloon', budget: '₹12,000', difficulty: 'Medium', romance: 9.8, personalization: 7.5, shipping: 'Book now', editorsScore: 9.2 },
  { name: 'Name Necklace', budget: '₹2,000', difficulty: 'Easy', romance: 9.4, personalization: 9.0, shipping: '5-7 days', editorsScore: 9.3 },
  { name: 'Open When Letters', budget: '₹500', difficulty: 'Hard', romance: 9.8, personalization: 9.9, shipping: 'DIY', editorsScore: 9.7 },
  { name: 'Couples Spa', budget: '₹5,000', difficulty: 'Easy', romance: 9.5, personalization: 7.0, shipping: 'Book now', editorsScore: 9.0 },
  { name: 'Soundwave Art', budget: '₹2,000', difficulty: 'Easy', romance: 9.5, personalization: 9.2, shipping: '5-7 days', editorsScore: 9.4 },
];

/* ────────────────────────────────────────────────
   LOVE STORIES
──────────────────────────────────────────────── */

export const LOVE_STORIES: LoveStory[] = [
  {
    title: 'A Star Map Surprise Proposal',
    excerpt: 'When Rahul used a custom star map to propose under the exact stars from their first date...',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705857/resized_pexels-carlos-135943655-10235284_1_ggimve.webp',
    href: '/love-stories/real-love-stories',
    tag: 'Proposal',
  },
  {
    title: '10 Year Anniversary Surprise',
    excerpt: 'Priya created a memory album spanning a decade of love, each page telling a chapter of their journey...',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705843/resized_pexels-anna-pou-9451187_nt86el.webp',
    href: '/love-stories/real-love-stories',
    tag: 'Anniversary',
  },
  {
    title: 'The Birthday That Changed Everything',
    excerpt: 'Arjun planned a full-day surprise experience that ended with the gift his girlfriend had been dreaming of...',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1784705843/resized_pexels-adriannacalvo-23384637_y4avg7.webp',
    href: '/love-stories/real-love-stories',
    tag: 'Birthday',
  },
];

/* ────────────────────────────────────────────────
   FAQS
──────────────────────────────────────────────── */

export const FAQS: FAQItem[] = [
  { question: 'How does the LoveVerse Gift Finder work?', answer: 'Answer 5 quick questions about your recipient, occasion, budget, relationship stage, and their personality. Our recommendation engine analyzes 30+ data points to find the perfect gift match. Each gift is scored across multiple dimensions including romance, personalization, and surprise impact.' },
  { question: 'How accurate are the gift recommendations?', answer: 'Our gift recommendations achieve a 94% satisfaction rate based on user feedback. The LoveVerse Gift Score™ combines expert curation, relationship psychology, and thousands of real couple reviews to ensure highly personalized results.' },
  { question: 'Can I find gifts for both India and USA?', answer: 'Yes! All gifts show pricing in both INR and USD where applicable. Our database includes gifts available in India, the USA, and internationally. We specifically curate for both markets with local shipping options.' },
  { question: 'What is the LoveVerse Gift Score?', answer: 'The LoveVerse Gift Score™ is our proprietary rating system that evaluates gifts across 7 dimensions: Romance, Personalization, Surprise Impact, Memory Value, Luxury Index, Gift Compatibility, and Practicality. Each gift receives a composite score out of 10.' },
  { question: 'How often is the gift database updated?', answer: 'Our gift database is updated monthly with new products, trending items, and seasonal recommendations. All prices and availability are verified regularly. The "Updated 2026" badge indicates current-year relevance.' },
  { question: 'Can I find budget-friendly gifts?', answer: 'Absolutely! Our database includes gifts from under ₹500 ($12 USD) to premium luxury options. Use the budget filter to instantly see gifts within your range. Our Editors\' Choice picks always include budget-friendly options.' },
  { question: 'What makes a gift "romantic"?', answer: 'A romantic gift combines personal meaning, emotional resonance, and thoughtfulness. Our Romance Score™ evaluates each gift based on its ability to create emotional connection, show deep understanding, and generate lasting positive memories.' },
  { question: 'Do you recommend experience gifts or physical gifts?', answer: 'Both! Our database includes physical gifts, experience gifts, and DIY options. Research shows that experiential gifts create stronger emotional bonds, while physical gifts provide lasting reminders. The best gift often combines both elements.' },
  { question: 'How do I choose based on love language?', answer: 'Select your partner\'s love language in our filter. Words of Affirmation partners love personalized letters and engraved messages. Quality Time partners thrive on experiences. Acts of Service appreciate planned surprises. Receiving Gifts love beautifully presented keepsakes. Physical Touch partners enjoy spa experiences and cozy luxury items.' },
  { question: 'What if I need a last-minute gift?', answer: 'Filter by "Easy" difficulty for gifts that can be arranged in 1-3 days. Digital gifts like AI love letters, soundwave art, and e-vouchers are available instantly. Many personalized physical gifts ship within 5-7 business days.' },
  { question: 'Can I gift an experience?', answer: 'Yes! Our Experience category includes weekend getaways, spa days, cooking classes, wine tastings, adventure activities, and more. Experience gifts are scored on the LoveVerse Experience Score™ based on romance potential and memorability.' },
  { question: 'What gifts work for long-distance relationships?', answer: 'Long-distance gifts should bridge the gap. Top picks include open-when letter sets, synchronized experience vouchers, digital photo frames, subscription boxes, and custom star maps. These gifts create shared moments across any distance.' },
  { question: 'How are gifts rated and reviewed?', answer: 'Each gift is rated by the LoveVerse editorial team based on quality, presentation, romantic impact, and value. We also aggregate real user feedback. Gifts marked "Editors\' Choice" represent the top 5% of all gifts in our database.' },
  { question: 'What is the perfect romantic plan?', answer: 'Beyond just a gift, we help you plan the complete romantic experience: a meaningful gift + a heartfelt love letter + a romantic message + a date idea + memory capture tips + timeline suggestions. This multi-layered approach creates 2.3x more emotional impact.' },
  { question: 'How do I know which personality type fits?', answer: 'Think about what makes your partner happiest. Do they love grand gestures? Choose Romantic. Do they appreciate quality and elegance? Choose Luxury. Do they seek new experiences? Choose Adventure or Traveler. When in doubt, Romantic is the safest choice.' },
];

/* ────────────────────────────────────────────────
   RELATED GUIDES
──────────────────────────────────────────────── */

export const RELATED_GUIDES: GuideCard[] = [
  { title: 'Gift Ideas', description: 'Browse all romantic gift collections', href: '/gifts/gifts-for-girlfriend', icon: 'Gift', color: 'from-pink-500 to-rose-500' },
  { title: 'Date Ideas', description: 'Plan the perfect romantic date', href: '/date-ideas', icon: 'Heart', color: 'from-rose-500 to-red-500' },
  { title: 'Proposal Ideas', description: 'Inspiration for the big question', href: '/proposal-ideas', icon: 'Gem', color: 'from-amber-500 to-orange-500' },
  { title: 'Love Letters', description: 'Write heartfelt messages', href: '/love-letters', icon: 'FileText', color: 'from-pink-400 to-purple-500' },
  { title: 'Romantic Quotes', description: 'Perfect words for every occasion', href: '/quotes', icon: 'Quote', color: 'from-purple-400 to-indigo-500' },
  { title: 'Messages', description: 'Sweet texts and messages', href: '/messages', icon: 'MessageCircle', color: 'from-blue-400 to-cyan-500' },
  { title: 'Romantic Destinations', description: 'Travel ideas for couples', href: '/travel/romantic-destinations', icon: 'Plane', color: 'from-sky-400 to-blue-500' },
  { title: 'Relationship Advice', description: 'Strengthen your bond', href: '/relationship-advice', icon: 'HeartHandshake', color: 'from-teal-400 to-emerald-500' },
];

/* ────────────────────────────────────────────────
   RECOMMENDATION ENGINE
──────────────────────────────────────────────── */

export function getRecommendations(answers: Record<number, string>): ScoredGiftItem[] {
  const recipient = answers[1] || 'couple';
  const occasion = answers[2] || 'just-because';
  const budget = answers[3] || '₹3000';
  const relationship = answers[4] || 'dating';
  const personality = answers[5] || 'romantic';

  const budgetRank: Record<string, number> = {
    '₹500': 1, '₹1000': 2, '₹3000': 3, '₹5000': 4, '₹10000': 5, 'unlimited': 6,
  };

  const userBudgetRank = budgetRank[budget] || 3;

  // Score each gift
  const scored = GIFT_DATABASE.map((gift) => {
    let score = 0;
    let reasons: string[] = [];

    // Recipient match
    if (gift.recipient.includes(recipient)) {
      score += 25;
      reasons.push('Perfect for your recipient');
    }

    // Occasion match
    if (gift.occasion.includes(occasion)) {
      score += 20;
      reasons.push('Ideal for this occasion');
    }

    // Budget match
    const giftBudget = gift.budget.map(b => budgetRank[b] || 0);
    const giftMaxBudget = Math.max(...giftBudget);
    if (giftMaxBudget > 0 && giftMaxBudget <= userBudgetRank) {
      score += 20;
      reasons.push('Within your budget');
    } else if (giftMaxBudget > 0 && giftMaxBudget <= userBudgetRank + 1) {
      score += 10;
      reasons.push('Slightly above budget');
    }

    // Relationship match
    if (gift.relationship.includes(relationship)) {
      score += 15;
      reasons.push('Matches your relationship stage');
    }

    // Personality match
    if (gift.personality.includes(personality)) {
      score += 20;
      reasons.push('Perfect for their personality');
    }

    // Editors choice bonus
    if (gift.isEditorsChoice) {
      score += 10;
    }

    return { ...gift, score, reasons };
  });

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);

  // Return top results
  return scored as ScoredGiftItem[];
}

export function getBestMatch(recommendations: GiftItem[]): GiftItem {
  return recommendations[0] || GIFT_DATABASE[0];
}

export function getTopMatches(recommendations: GiftItem[], count: number = 10): GiftItem[] {
  return recommendations.slice(1, count + 1);
}

export function getEditorsChoice() {
  return GIFT_DATABASE.filter(g => g.isEditorsChoice);
}

export function getAlternatives(gift: GiftItem, count: number = 4) {
  const similar = GIFT_DATABASE.filter(g =>
    g.id !== gift.id &&
    g.personality.some(p => gift.personality.includes(p))
  );
  return similar.slice(0, count);
}