import { Metadata } from 'next';
import Script from 'next/script';
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import {
  ChevronRight,
  Diamond,
  Sparkles,
  Heart,
  Gift,
  Medal,
  Star,
  Award,
  Zap,
  TrendingUp,
  Shield,
  CheckCircle,
  BookOpen,
  Eye,
  Package,
  MapPin,
  Gem,
  Watch,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Luxury Romantic Gifts (2026) — 101 Premium Ideas & Complete Buying Guide | LoveVerse',
  description:
    'Discover luxury romantic gifts for girlfriends, boyfriends, wives, husbands, anniversaries, proposals, and special occasions. Compare jewelry vs experiences, explore designer brands, learn how to choose the perfect premium gift, and avoid common mistakes. Expert buying guide with 4,000+ words of curated advice.',
  keywords:
    'luxury romantic gifts, premium gift ideas, luxury gifts for wife, luxury gifts for husband, luxury anniversary gifts, luxury proposal gifts, best luxury gifts, luxury jewelry guide, luxury watch guide, designer handbags, luxury travel gifts, gift wrapping ideas, how to choose luxury gifts, luxury vs personalized gifts, experience vs physical gifts',
  alternates: {
    canonical: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts',
  },
  openGraph: {
    title: 'Luxury Romantic Gifts (2026) — 101 Premium Ideas & Complete Buying Guide | LoveVerse',
    description:
      'Discover luxury romantic gifts for every occasion. Compare jewelry vs experiences, explore designer brands, learn how to choose the perfect premium gift, and avoid common mistakes. Expert buying guide with curated advice.',
    url: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts',
    type: 'website',
    siteName: 'LoveVerse',
    images: [
      {
        url: 'https://www.myloveverse.com/og/gifts.jpg',
        width: 1200,
        height: 630,
        alt: 'Luxury Romantic Gifts (2026) — 101 Premium Ideas | LoveVerse',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxury Romantic Gifts (2026) — 101 Premium Ideas | LoveVerse',
    description:
      'Premium gift ideas and curated luxury experiences for couples. Expert buying guide with comparisons, brand coverage, and pro tips.',
    images: ['https://www.myloveverse.com/og/gifts.jpg'],
  },
};

/* ─────────────── DATA ─────────────── */

const editorPicks = [
  {
    title: 'Best Overall Luxury Gift',
    item: 'Private Paris Escape',
    description:
      'An immersive romantic journey filled with designer dinners, Seine views, and unforgettable luxury moments.',
    image:
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1783579943/resized_fabien-maurin-x-S6ZlJ6dP0-unsplash_jr0mqg.webp',
  },
  {
    title: 'Best Luxury Jewelry',
    item: 'Diamond Necklace',
    description:
      'A timeless diamond necklace that combines craftsmanship, sparkle, and heirloom-worthy meaning.',
    image:
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1785134021/resized_pexels-the-glorious-studio-3584518-29245548_wvnuzu.webp',
  },
  {
    title: 'Best Luxury Experience',
    item: 'Maldives Overwater Villa',
    description:
      'A private water villa retreat where romance meets flawless service, ocean views, and memorable indulgence.',
    image:
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811265/resized_darren-lawrence-EpeNGhitrlc-unsplash_wbdnn7.webp',
  },
];

const quickAnswerCards = [
  {
    question: 'Best luxury romantic gift overall?',
    answer:
      'A Private Paris Escape — combining Michelin dining, Seine views, and five-star accommodation creates an unforgettable romantic experience.',
    icon: Award,
  },
  {
    question: 'Best luxury gift for wife?',
    answer:
      'Fine jewelry such as a diamond necklace or custom gemstone ring. It balances emotional meaning with heirloom value.',
    icon: Diamond,
  },
  {
    question: 'Best luxury gift under ₹50,000?',
    answer:
      'A designer watch, premium fragrance set, or a weekend at a luxury resort. These offer high perceived value without the six-figure price tag.',
    icon: Star,
  },
  {
    question: 'Best luxury gift for husband?',
    answer:
      'A premium watch, tailored experience (luxury car experience, private chef dinner), or high-end tech gift curated to his interests.',
    icon: Gift,
  },
];

const byBudget = [
  {
    range: 'Under ₹25,000',
    picks: 'Designer fragrance, premium chocolates, luxury candle set, silk robe',
    icon: '💎',
  },
  {
    range: '₹25,000 – ₹75,000',
    picks: 'Designer watch, weekend getaway, personalized jewelry, premium handbag',
    icon: '✨',
  },
  {
    range: '₹75,000 – ₹2,00,000',
    picks: 'Diamond jewelry, luxury resort stay, custom artwork, designer handbag',
    icon: '👑',
  },
  {
    range: '₹2,00,000+',
    picks: 'International luxury travel, high-end jewelry, private experiences, heirloom pieces',
    icon: '🌟',
  },
];

const byRecipient = [
  {
    recipient: 'Wife',
    topPick: 'Diamond necklace or custom gemstone ring',
    why: 'Combines romance, permanence, and daily wearability',
  },
  {
    recipient: 'Husband',
    topPick: 'Premium watch or luxury experience',
    why: 'Functional luxury that creates lasting memories',
  },
  {
    recipient: 'Girlfriend',
    topPick: 'Designer handbag or fine jewelry',
    why: 'High emotional impact with daily reminder value',
  },
  {
    recipient: 'Boyfriend',
    topPick: 'Tech luxury or watch',
    why: 'Bridges his interests with premium craftsmanship',
  },
];

const byOccasion = [
  {
    occasion: 'Anniversary',
    topPick: 'Custom jewelry or vow renewal trip',
    why: 'Celebrates shared history with a lasting symbol',
  },
  {
    occasion: 'Proposal',
    topPick: 'Engagement ring + surprise experience',
    why: 'The ultimate combination of object and memory',
  },
  {
    occasion: 'Birthday',
    topPick: 'Personalized luxury item',
    why: 'Shows thoughtfulness and intimate knowledge of their taste',
  },
  {
    occasion: 'Just Because',
    topPick: 'Weekend luxury escape',
    why: 'The element of surprise amplifies the emotional impact',
  },
];

const loveverseScores = [
  {
    metric: 'LoveVerse Luxury Score™',
    value: '9.8 / 10',
    description:
      'Measures rarity, craftsmanship, and exclusivity of the gift combined with emotional resonance.',
    icon: Medal,
  },
  {
    metric: 'Emotional Value Rating™',
    value: '9.5 / 10',
    description:
      'How deeply the gift connects with personal memories, shared experiences, and relationship milestones.',
    icon: Heart,
  },
  {
    metric: 'Investment Value',
    value: '9.2 / 10',
    description:
      'Long-term worth — some luxury gifts appreciate or become heirlooms, adding value beyond the initial purchase.',
    icon: TrendingUp,
  },
  {
    metric: 'Surprise Factor',
    value: '9.7 / 10',
    description:
      'The wow moment. Luxury gifts that are unexpected, beautifully presented, and personally tailored score highest.',
    icon: Zap,
  },
  {
    metric: 'Memory Impact',
    value: '9.9 / 10',
    description:
      'How long the gift is remembered and talked about. Experiences paired with objects create the longest-lasting memories.',
    icon: Star,
  },
];

const howToChoose = [
  {
    step: '1. Define Your Budget',
    detail:
      'Luxury is relative. A ₹25,000 gift can feel as premium as a ₹2,00,000 gift when chosen with care. Set your range first, then explore within it.',
  },
  {
    step: '2. Consider The Recipient',
    detail:
      'Their personality, hobbies, and lifestyle matter more than price. A luxury gift should reflect who they are, not just what you want to give.',
  },
  {
    step: '3. Match The Occasion',
    detail:
      'Milestones deserve milestone gifts. Everyday surprises deserve intimate luxury. The occasion determines the scale and tone of the gift.',
  },
  {
    step: '4. Personalize It',
    detail:
      'Engraving, custom packaging, or a handwritten note transforms a luxury item into a keepsake. Personalization is what separates a gift from a transaction.',
  },
  {
    step: '5. Experience vs. Physical',
    detail:
      'Experiences create memories that last a lifetime. Physical gifts provide daily reminders. The best luxury gifts combine both — a necklace worn during a Paris trip, for example.',
  },
];

const luxuryVsPersonalized = [
  {
    aspect: 'Emotional Connection',
    luxury: 'Built through rarity and prestige',
    personalized: 'Built through intimate knowledge of the recipient',
  },
  {
    aspect: 'Longevity',
    luxury: 'Heirloom quality, lasts decades',
    personalized: 'Sentimental value grows over time',
  },
  {
    aspect: 'Perceived Value',
    luxury: 'High — brand cachet and materials',
    personalized: 'High — effort and thoughtfulness',
  },
  {
    aspect: 'Best For',
    luxury: 'Milestones, achievements, grand gestures',
    personalized: 'Anniversaries, inside jokes, personal milestones',
  },
  {
    aspect: 'Price Range',
    luxury: '₹25,000 to ₹10,00,000+',
    personalized: '₹2,000 to ₹1,00,000',
  },
  {
    aspect: 'Memory Factor',
    luxury: 'Impressive in the moment, lasting if iconic',
    personalized: 'Emotionally resonant every time it is seen',
  },
];

const experienceVsPhysical = [
  {
    aspect: 'Memory Lifespan',
    experience: 'Lasts a lifetime — stories retold for years',
    physical: 'Daily reminder, but can be replaced or forgotten',
  },
  {
    aspect: 'Photographic Evidence',
    experience: 'Photos and videos become keepsakes',
    physical: 'The object itself is the evidence',
  },
  {
    aspect: 'Shared vs Solo',
    experience: 'Often shared — strengthens bond',
    physical: 'Can be shared or personal',
  },
  {
    aspect: 'Practicality',
    experience: 'Requires time and coordination',
    physical: 'Immediate and always accessible',
  },
  {
    aspect: 'Best Combination',
    experience: 'Pair with a small physical memento',
    physical: 'Pair with a handwritten note or surprise reveal',
  },
];

const jewelryBuyingGuide = [
  {
    step: 'Understand the 4 Cs',
    detail:
      'Cut, Color, Clarity, and Carat weight determine a diamond\'s quality and price. Cut is the most important for brilliance — never compromise on cut grade.',
  },
  {
    step: 'Choose the Metal',
    detail:
      'Platinum is the most durable and hypoallergenic, ideal for daily wear. 18K gold offers warmth and tradition. Rose gold is romantic and modern. White gold provides a platinum look at a lower price.',
  },
  {
    step: 'Consider Their Style',
    detail:
      'Observe what they already wear. Do they prefer yellow gold or silver? Minimalist or statement pieces? Vintage or contemporary designs? The answer guides your choice.',
  },
  {
    step: 'Verify Authenticity',
    detail:
      'Always buy from certified jewelers. Look for GIA or IGI certification for diamonds. Hallmark stamps on gold (22K, 18K, 14K) and platinum (PT950) ensure quality.',
  },
  {
    step: 'Think Beyond Diamonds',
    detail:
      'Sapphires, emeralds, rubies, and morganite offer color and uniqueness. Birthstones add personal meaning. Pearls are classic and elegant for certain styles.',
  },
];

const watchBuyingGuide = [
  {
    step: 'Understand Movement Types',
    detail:
      'Automatic (self-winding) watches are prized by enthusiasts for their craftsmanship. Quartz offers precision and low maintenance. Mechanical watches are traditional and require manual winding.',
  },
  {
    step: 'Match Their Lifestyle',
    detail:
      'A diver\'s watch suits an active person. A dress watch complements formal wear. A pilot or chronograph watch appeals to professionals. A smartwatch hybrid bridges tech and luxury.',
  },
  {
    step: 'Consider Brand Heritage',
    detail:
      'Swiss brands like Rolex, Omega, and Patek Philippe hold value and prestige. Japanese brands like Grand Seiko offer exceptional craftsmanship. German brands like A. Lange & Söhne represent understated luxury.',
  },
  {
    step: 'Size Matters',
    detail:
      'Case diameter should suit wrist size. 36–40mm is classic for men. 28–34mm is traditional for women, though larger sizes are increasingly popular. Thickness affects comfort under a cuff.',
  },
  {
    step: 'Budget Allocation',
    detail:
      'Entry-level luxury: ₹50,000–₹2,00,000 (Tissot, Hamilton, Longines). Mid-range: ₹2,00,000–₹8,00,000 (Tudor, Omega, Grand Seiko). High-end: ₹8,00,000+ (Rolex, Patek Philippe, Audemars Piguet).',
  },
];

const designerBrands = [
  {
    category: 'Fine Jewelry',
    brands: 'Cartier, Tiffany & Co., Van Cleef & Arpels, Bulgari, Chopard, Graff, Harry Winston',
    tip: 'Look for iconic collections — Cartier Love, Tiffany T, Van Cleef Alhambra — that hold value and are instantly recognizable.',
  },
  {
    category: 'Luxury Watches',
    brands: 'Rolex, Omega, Patek Philippe, Audemars Piguet, Richard Mille, Jaeger-LeCoultre, IWC',
    tip: 'Pre-owned luxury watches from authorized dealers offer better value. Some models appreciate over time.',
  },
  {
    category: 'Designer Handbags',
    brands: 'Hermès, Chanel, Louis Vuitton, Dior, Gucci, Saint Laurent, Bottega Veneta',
    tip: 'Classic styles (Chanel Flap, Hermès Kelly, Louis Vuitton Speedy) are investment pieces that retain or increase in value.',
  },
  {
    category: 'Luxury Fragrances',
    brands: 'Creed, Tom Ford, Maison Francis Kurkdjian, Byredo, Jo Malone, Diptyque, Roja Parfums',
    tip: 'Niche fragrances offer exclusivity. Book a fragrance consultation for a personalized scent experience.',
  },
  {
    category: 'Premium Experiences',
    brands: 'Four Seasons, Aman, Belmond, Orient Express, Michelin-starred restaurants, private jet experiences',
    tip: 'Bespoke travel curated by luxury travel designers adds personalization that standard packages cannot match.',
  },
];

const travelGiftGuide = [
  {
    destination: 'Paris, France',
    bestFor: 'Classic romance, proposals, anniversaries',
    luxuryExperience: 'Private Seine dinner cruise, Ritz Paris stay, Louvre private tour',
    budget: '₹2,00,000 – ₹5,00,000',
  },
  {
    destination: 'Maldives',
    bestFor: 'Honeymoons, tropical luxury, total privacy',
    luxuryExperience: 'Overwater villa, private beach dinner, spa over the ocean',
    budget: '₹3,00,000 – ₹8,00,000',
  },
  {
    destination: 'Santorini, Greece',
    bestFor: 'Sunset romance, wine lovers, photographers',
    luxuryExperience: 'Caldera-view suite, private catamaran cruise, wine estate tour',
    budget: '₹1,50,000 – ₹4,00,000',
  },
  {
    destination: 'Udaipur, India',
    bestFor: 'Royal romance, cultural luxury, destination weddings',
    luxuryExperience: 'Palace hotel stay, private boat ride on Lake Pichola, royal dining experience',
    budget: '₹75,000 – ₹2,50,000',
  },
  {
    destination: 'Swiss Alps',
    bestFor: 'Winter romance, adventure luxury, scenic escapes',
    luxuryExperience: 'Chalet with mountain views, private ski instructor, fondue dinner by the fire',
    budget: '₹2,50,000 – ₹6,00,000',
  },
];

const giftPresentationIdeas = [
  {
    idea: 'The Multi-Layer Reveal',
    detail:
      'Place the gift inside a series of increasingly beautiful boxes. Each layer builds anticipation. The final reveal becomes a moment of shared excitement.',
  },
  {
    idea: 'The Treasure Hunt',
    detail:
      'Hide clues around the house or city that lead to the gift. Each clue references a shared memory. The journey becomes part of the gift itself.',
  },
  {
    idea: 'The Memory Box Presentation',
    detail:
      'Present the gift inside a box filled with photos, ticket stubs, dried flowers, and handwritten notes from your relationship. The gift becomes the centerpiece of a curated memory collection.',
  },
  {
    idea: 'The Destination Reveal',
    detail:
      'For travel gifts, present a small clue (a luggage tag, a map, a phrase in the local language) and reveal the destination through a video or a countdown.',
  },
];

const luxuryWrappingIdeas = [
  {
    style: 'Japanese Furoshiki',
    detail:
      'Wrap the gift in a beautiful silk or cotton cloth using traditional Japanese techniques. The cloth becomes a second gift — a scarf, a wall hanging, or a keepsake.',
  },
  {
    style: 'Ribbon Sculpture',
    detail:
      'Use thick silk ribbon in a contrasting color to create a sculptural bow. The wrapping becomes a work of art that the recipient hesitates to open.',
  },
  {
    style: 'Monochrome Elegance',
    detail:
      'All-white or all-black wrapping with a single sprig of dried lavender or eucalyptus. Minimalist, sophisticated, and photograph-worthy.',
  },
  {
    style: 'Wax Seal Personalization',
    detail:
      'Seal the wrapping paper or envelope with a custom wax stamp featuring your initials, a heart, or a date that matters to your relationship.',
  },
];

const proposalGiftGuide = [
  {
    element: 'The Ring',
    detail:
      'The centerpiece. Choose a diamond or gemstone that reflects her style. Consider a custom design that incorporates elements meaningful to your relationship.',
  },
  {
    element: 'The Setting',
    detail:
      'Location matters. A private rooftop, a beach at sunset, the place you first met, or a luxury hotel suite. The setting frames the memory forever.',
  },
  {
    element: 'The Words',
    detail:
      'Write your proposal. Practice it. The most memorable proposals include personal details — inside jokes, shared dreams, the moment you knew they were the one.',
  },
  {
    element: 'The Surprise Element',
    detail:
      'A hidden photographer, a live musician, a private dinner after. These extras elevate the proposal from a question to an experience.',
  },
  {
    element: 'The Celebration',
    detail:
      'Plan the after — a champagne toast, a reservation at their favorite restaurant, a weekend getaway. The celebration extends the joy of the moment.',
  },
];

const anniversaryLuxuryGuide = [
  {
    year: '1st Anniversary',
    traditional: 'Paper',
    luxuryIdea: 'Custom illustrated love story book, handwritten letter in a leather-bound journal',
  },
  {
    year: '5th Anniversary',
    traditional: 'Wood',
    luxuryIdea: 'Custom wooden jewelry box with engraved message, luxury cabin weekend',
  },
  {
    year: '10th Anniversary',
    traditional: 'Tin / Aluminum',
    luxuryIdea: 'Diamond-accented jewelry, luxury watch, private chef dinner at home',
  },
  {
    year: '15th Anniversary',
    traditional: 'Crystal',
    luxuryIdea: 'Crystal decanter set, Baccarat crystal vase, luxury crystal jewelry',
  },
  {
    year: '25th Anniversary',
    traditional: 'Silver',
    luxuryIdea: 'Silver jewelry, luxury resort stay, silver heirloom piece, vow renewal ceremony',
  },
  {
    year: '50th Anniversary',
    traditional: 'Gold',
    luxuryIdea: 'Gold jewelry, family portrait session, luxury cruise, legacy gift in their name',
  },
];

const mistakesToAvoid = [
  {
    mistake: 'Prioritizing Price Over Meaning',
    detail:
      'The most expensive gift is not always the best gift. A ₹2,00,000 gift that misses their taste feels worse than a ₹25,000 gift that shows you truly know them.',
  },
  {
    mistake: 'Ignoring Their Lifestyle',
    detail:
      'A luxury watch is wasted on someone who never wears one. A designer handbag is impractical for someone who carries a backpack daily. Match the gift to their life, not your idea of luxury.',
  },
  {
    mistake: 'Skipping the Presentation',
    detail:
      'Luxury gifts deserve luxury presentation. Handing over a shopping bag diminishes the experience. Invest time in wrapping, a handwritten note, and a thoughtful reveal.',
  },
  {
    mistake: 'Buying for Yourself',
    detail:
      'It is easy to buy what you would want. The best luxury gifts reflect the recipient\'s taste, not the giver\'s. Observe, listen, and choose accordingly.',
  },
  {
    mistake: 'Forgetting the Receipt',
    detail:
      'Even the most thoughtful gift may need to be exchanged. Always include a gift receipt. It shows confidence and consideration, not doubt.',
  },
  {
    mistake: 'Overlooking Authenticity',
    detail:
      'Counterfeit luxury goods are unfortunately common. Always buy from authorized retailers or trusted resellers. Certification and provenance matter for jewelry, watches, and handbags.',
  },
];

const faqs = [
  {
    question: 'What is considered a luxury romantic gift?',
    answer:
      'A luxury romantic gift is something crafted with premium materials, thoughtful design, and emotional significance. It should feel rare, elegant, and aligned with the recipient\'s taste.',
  },
  {
    question: 'What is the best luxury gift for a wife?',
    answer:
      'The best luxury gift for a wife blends high-end quality with personal meaning — fine jewelry, a custom experience, or a premium travel escape that reflects her interests.',
  },
  {
    question: 'Are experiences better than luxury items?',
    answer:
      'Both have value. The most unforgettable gifts combine them: a luxury item paired with a meaningful experience creates a complete romantic moment.',
  },
  {
    question: 'What luxury gift feels most personal?',
    answer:
      'Personalized luxury items — custom jewelry, engraved keepsakes, tailored experiences — feel the most personal because they reflect the recipient specifically.',
  },
  {
    question: 'What is a luxury gift for someone who has everything?',
    answer:
      'Rare, personalized, or experiential gifts such as bespoke items, once-in-a-lifetime trips, or curated collections tailored to their tastes.',
  },
  {
    question: 'How do I choose between jewelry and a watch?',
    answer:
      'Consider their daily style. Jewelry is often more sentimental and visible. Watches are functional and can be professional. If they wear both, consider a coordinated set.',
  },
  {
    question: 'What luxury brands hold their value?',
    answer:
      'Rolex, Patek Philippe, Hermès, Chanel, and Cartier are known for strong resale value. Limited editions and iconic collections from these brands often appreciate over time.',
  },
  {
    question: 'Is it better to give one big gift or several smaller ones?',
    answer:
      'One carefully chosen luxury gift often has more impact than several smaller items. However, a curated collection of smaller luxury items (a fragrance, a scarf, a journal) can feel equally thoughtful.',
  },
];

const exploreCollections = [
  {
    title: 'Gifts For Wife',
    description:
      'Timeless jewelry and curated experiences for the woman who deserves everything.',
    image:
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781808875/resized_michael-blake-WPMAaIbnhQU-unsplash_tgww5l.webp',
    href: '/gifts/gifts-for-wife',
  },
  {
    title: 'Anniversary Gifts',
    description:
      'Milestone-worthy pieces that celebrate years of love and shared memories.',
    image:
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781808875/resized_eli-pluma-Q87yXLaChXo-unsplash_zyccab.webp',
    href: '/gifts/anniversary-gifts',
  },
  {
    title: 'Romantic Travel',
    description:
      'Curated destinations for the ultimate luxury romantic escape.',
    image:
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781809767/resized_emilipothese-Fz5chaOGADE-unsplash_rhmpcp.webp',
    href: '/travel/romantic-destinations',
  },
  {
    title: 'Proposal Ideas',
    description:
      'Plan the perfect proposal with our curated guides and expert tips.',
    image:
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811260/resized_the-now-time-vFO8pErjlh8-unsplash_jckbao.webp',
    href: '/proposal-ideas',
  },
  {
    title: 'Personalized Gifts',
    description:
      'Custom creations that carry your unique love story in every detail.',
    image:
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781809340/resized_mel-poole-LUPXhXj2ip0-unsplash_pvgq0n.webp',
    href: '/gifts/personalized-romantic-gifts',
  },
  {
    title: 'Experience Gifts',
    description:
      'Moments that become memories — curated experiences for couples.',
    image:
      'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804687/resized_gabrielle-henderson-pL1qsBqCatk-unsplash_dras0t.webp',
    href: '/gifts/experience-gifts-for-couples',
  },
];

const internalLinks = [
  { label: 'Proposal Ideas', href: '/proposal-ideas' },
  { label: 'Anniversary Wishes', href: '/messages' },
  { label: 'Proposal Quotes', href: '/quotes' },
  { label: 'Love Letters', href: '/love-letters' },
  { label: 'Romantic Date Ideas', href: '/love-tools/couple-bucket-list-generator' },
  { label: 'Gift Finder', href: '/gift-finder' },
  { label: 'Relationship Advice', href: '/relationship-advisor' },
  { label: 'Birthday Wishes', href: '/messages' },
  { label: 'Wedding Gifts', href: '/gifts/wedding-gifts' },
  { label: 'Valentine\'s Day Gifts', href: '/gifts/valentines-day-gifts' },
  { label: 'Gifts For Husband', href: '/gifts/gifts-for-husband' },
  { label: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
  { label: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
  { label: 'Apology Gifts', href: '/gifts/apology-gifts' },
  { label: 'Long Distance Gifts', href: '/gifts/long-distance-gifts' },
  { label: 'Romantic Surprise Boxes', href: '/gifts/romantic-surprise-box-ideas' },
];

const giftCategories = [
  { label: 'For Her', href: '/gifts/gifts-for-wife' },
  { label: 'For Him', href: '/gifts/gifts-for-husband' },
  { label: 'Anniversary', href: '/gifts/anniversary-gifts' },
  { label: 'Proposal', href: '/proposal-ideas' },
  { label: 'Personalized', href: '/gifts/personalized-romantic-gifts' },
  { label: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
  { label: 'Wedding', href: '/gifts/wedding-gifts' },
  { label: 'Valentine\'s Day', href: '/gifts/valentines-day-gifts' },
  { label: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples' },
  { label: 'Gift Finder', href: '/gift-finder' },
];

/* ─────────────── COMPONENT ─────────────── */

export default function LuxuryRomanticGiftsPage() {
  const graphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'LoveVerse',
        url: 'https://www.myloveverse.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.myloveverse.com/LoveVerse.png',
        },
        description:
          'LoveVerse helps couples create beautiful romantic moments with curated gift guides, proposal ideas, love letters, and relationship tools.',
        sameAs: [],
      },
      {
        '@type': 'WebSite',
        name: 'LoveVerse',
        url: 'https://www.myloveverse.com',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://www.myloveverse.com/search?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'WebPage',
        name: 'Luxury Romantic Gifts (2026) — 101 Premium Ideas & Complete Buying Guide',
        description:
          'Discover luxury romantic gifts for every occasion. Compare jewelry vs experiences, explore designer brands, learn how to choose the perfect premium gift.',
        url: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts',
        isPartOf: {
          '@type': 'WebSite',
          name: 'LoveVerse',
          url: 'https://www.myloveverse.com',
        },
        about: {
          '@type': 'Thing',
          name: 'Luxury Romantic Gifts',
          description:
            'Premium gift ideas, buying guides, and curated recommendations for luxury romantic gifting.',
        },
      },
      {
        '@type': 'CollectionPage',
        name: 'Luxury Romantic Gifts Collection',
        description:
          'A curated collection of premium romantic gift ideas organized by budget, recipient, occasion, and category.',
        url: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts',
        mainEntity: {
          '@type': 'ItemList',
          name: 'Editor\'s Choice Luxury Gifts',
          description: 'Top luxury romantic gift recommendations curated by LoveVerse editors.',
          itemListOrder: 'http://schema.org/ItemListOrderDescending',
          numberOfItems: editorPicks.length,
          itemListElement: editorPicks.map((pick, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Product',
              name: pick.item,
              description: pick.description,
              category: pick.title,
              image: pick.image,
            },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.myloveverse.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Gifts',
            item: 'https://www.myloveverse.com/gifts',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Luxury Romantic Gifts',
            item: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts',
          },
        ],
      },
      {
        '@type': 'Article',
        headline: 'Luxury Romantic Gifts (2026): 101 Premium Ideas & Complete Buying Guide',
        description:
          'Discover luxury romantic gifts for girlfriends, boyfriends, wives, husbands, anniversaries, proposals, and special occasions. Expert buying guide with comparisons, brand coverage, and pro tips.',
        datePublished: '2025-06-01',
        dateModified: '2026-07-20',
        author: {
          '@type': 'Organization',
          name: 'LoveVerse Editorial Team',
        },
        publisher: {
          '@type': 'Organization',
          name: 'LoveVerse',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.myloveverse.com/LoveVerse.png',
          },
        },
        image: {
          '@type': 'ImageObject',
          url: 'https://www.myloveverse.com/og/gifts.jpg',
          width: 1200,
          height: 630,
        },
      },
      {
        '@type': 'ImageObject',
        name: 'Luxury Romantic Gifts Hero',
        url: 'https://images.unsplash.com/photo-1518893883800-45cd0954574b?auto=format&fit=crop&w=1920&q=80',
        caption: 'Luxury romantic gift collection curated by LoveVerse editors.',
        representativeOfPage: true,
      },
      {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'h2', '.speakable'],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'OfferCatalog',
        name: 'Luxury Romantic Gift Categories',
        description:
          'Curated luxury gift categories organized by budget, recipient, occasion, and gift type.',
        url: 'https://www.myloveverse.com/gifts/luxury-romantic-gifts',
        itemListElement: [
          {
            '@type': 'Product',
            name: 'Fine Jewelry',
            category: 'Jewelry',
            description: 'Diamond necklaces, gemstone rings, and heirloom-quality pieces.',
          },
          {
            '@type': 'Product',
            name: 'Luxury Watches',
            category: 'Watches',
            description: 'Premium timepieces from Swiss, Japanese, and German manufacturers.',
          },
          {
            '@type': 'Product',
            name: 'Designer Handbags',
            category: 'Handbags',
            description: 'Iconic handbags from Hermès, Chanel, Louis Vuitton, and more.',
          },
          {
            '@type': 'Product',
            name: 'Luxury Travel Experiences',
            category: 'Travel',
            description: 'Premium romantic getaways and curated travel experiences.',
          },
          {
            '@type': 'Product',
            name: 'Luxury Fragrances',
            category: 'Fragrance',
            description: 'Niche and designer perfumes for a personalized scent experience.',
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F5EF]">
      {/* Breadcrumb */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto py-4 text-sm text-[#6B6B6B]">
          <nav aria-label="Breadcrumb" className="inline-flex items-center gap-2">
            <Link href="/" className="hover:text-[#C9A96E]">
              Home
            </Link>
            <span>/</span>
            <Link href="/gifts" className="hover:text-[#C9A96E]">
              Gifts
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#111111]">Luxury Romantic Gifts</span>
          </nav>
        </div>
      </section>

      {/* Sticky Table of Contents — Desktop sidebar + Mobile collapsible */}
      <nav
        aria-label="Table of Contents"
        className="sticky top-0 z-40 bg-[#F8F5EF]/95 backdrop-blur-sm border-b border-[#E5D9C5] lg:border-0 lg:bg-transparent lg:backdrop-blur-none"
      >
        <details className="group lg:hidden">
          <summary className="flex items-center justify-between cursor-pointer list-none px-4 sm:px-6 py-3">
            <span className="text-sm font-semibold text-[#111111] uppercase tracking-wider flex items-center gap-2">
              <Menu className="w-4 h-4 text-[#C9A96E]" />
              Jump to Section
            </span>
            <span className="text-[#C9A96E] text-xl font-light transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="px-4 sm:px-6 pb-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { label: 'Quick Answers', href: '#quick-answer' },
              { label: 'By Budget', href: '#comparison' },
              { label: "Editor's Choice", href: '#editors-choice' },
              { label: 'LoveVerse Scores', href: '#loveverse-scores' },
              { label: 'How To Choose', href: '#how-to-choose' },
              { label: 'Luxury vs Personalized', href: '#luxury-vs-personalized' },
              { label: 'Experiences vs Physical', href: '#experience-vs-physical' },
              { label: 'Jewelry Guide', href: '#jewelry-guide' },
              { label: 'Watch Guide', href: '#watch-guide' },
              { label: 'Designer Brands', href: '#designer-brands' },
              { label: 'Travel Guide', href: '#travel-guide' },
              { label: 'Presentation', href: '#gift-presentation' },
              { label: 'Wrapping Ideas', href: '#luxury-wrapping' },
              { label: 'Proposal Guide', href: '#proposal-guide' },
              { label: 'Anniversary Guide', href: '#anniversary-guide' },
              { label: 'Mistakes', href: '#mistakes' },
              { label: 'Our Standards', href: '#our-standards' },
              { label: 'FAQ', href: '#faq' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-[#6B6B6B] hover:text-[#C9A96E] transition-colors py-1.5 px-2 rounded hover:bg-white/50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </details>
        {/* Desktop: fixed left sidebar */}
        <div className="hidden lg:block fixed left-0 top-1/2 -translate-y-1/2 z-40 pl-4">
          <div className="flex flex-col gap-1.5 border-l-2 border-[#E5D9C5] pl-3">
            {[
              { label: 'Quick Answers', href: '#quick-answer' },
              { label: 'By Budget', href: '#comparison' },
              { label: "Editor's Choice", href: '#editors-choice' },
              { label: 'Scores', href: '#loveverse-scores' },
              { label: 'How To Choose', href: '#how-to-choose' },
              { label: 'Comparisons', href: '#luxury-vs-personalized' },
              { label: 'Jewelry', href: '#jewelry-guide' },
              { label: 'Watches', href: '#watch-guide' },
              { label: 'Brands', href: '#designer-brands' },
              { label: 'Travel', href: '#travel-guide' },
              { label: 'Proposal', href: '#proposal-guide' },
              { label: 'Anniversary', href: '#anniversary-guide' },
              { label: 'Mistakes', href: '#mistakes' },
              { label: 'FAQ', href: '#faq' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[10px] uppercase tracking-wider text-[#6B6B6B] hover:text-[#C9A96E] transition-colors leading-tight whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* 1. Hero */}
      <section className="relative h-[55vh] md:h-[60vh] min-h-[400px] overflow-hidden">
        <SmartImage
          src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804688/resized_ender-vatan-vzu-CXpBUTA-unsplash_svuimy.webp"
          alt="Luxury romantic gift collection curated by LoveVerse editors"
          fill
          className="object-cover"
          priority
          variant="hero"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 lg:p-20">
          <div className="max-w-7xl mx-auto">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-4 font-medium">
              Editor's Collection 2026
            </p>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[#C9A96E]/80 text-xs font-light tracking-wide">
                Updated July 2026
              </span>
              <span className="text-white/20">|</span>
              <span className="text-white/40 text-xs">25 min read</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight">
              Luxury Romantic Gifts
            </h1>
            <p className="text-xl sm:text-2xl text-white/80 mb-8 max-w-2xl font-light">
              For Extraordinary Love Stories
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#quick-answer"
                className="inline-flex items-center gap-3 border-2 border-white/30 text-white px-8 py-4 rounded-full text-sm font-semibold tracking-[0.1em] uppercase hover:bg-white hover:text-[#111111] transition-all duration-500"
              >
                Quick Answers <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="#comparison"
                className="inline-flex items-center gap-3 bg-[#C9A96E] text-[#111111] px-8 py-4 rounded-full text-sm font-semibold tracking-[0.1em] uppercase hover:bg-[#B8860B] transition-all duration-500"
              >
                Compare Gifts <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Answer Section */}
      <section id="quick-answer" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Quick Answer
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Best Luxury Romantic Gifts At A Glance
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {quickAnswerCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.question}
                  className="bg-white rounded-2xl p-6 border border-[#E5D9C5] hover:border-[#C9A96E] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center shrink-0 mt-1">
                      <Icon className="w-5 h-5 text-[#C9A96E]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#111111] mb-2">{card.question}</h3>
                      <p className="text-[#6B6B6B] leading-relaxed">{card.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Comparison Tables — Best By Budget */}
      <section id="comparison" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Comparison
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Best Luxury Gifts By Budget
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {byBudget.map((item) => (
              <div
                key={item.range}
                className="bg-[#F8F5EF] rounded-2xl p-6 border border-[#E5D9C5]"
              >
                <span className="text-2xl mb-3 block">{item.icon}</span>
                <h3 className="text-lg font-bold text-[#111111] mb-2">{item.range}</h3>
                <p className="text-[#6B6B6B] text-sm leading-relaxed">{item.picks}</p>
              </div>
            ))}
          </div>

          {/* Best By Recipient */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-[#111111] text-center mb-6">
              Best By Recipient
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#E5D9C5]">
                    <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                      Recipient
                    </th>
                    <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                      Top Pick
                    </th>
                    <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider hidden md:table-cell">
                      Why
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {byRecipient.map((item) => (
                    <tr
                      key={item.recipient}
                      className="border-b border-[#E5D9C5]/50 hover:bg-[#F8F5EF] transition-colors"
                    >
                      <td className="py-3 px-4 font-medium text-[#111111]">{item.recipient}</td>
                      <td className="py-3 px-4 text-[#6B6B6B]">{item.topPick}</td>
                      <td className="py-3 px-4 text-[#6B6B6B] text-sm hidden md:table-cell">
                        {item.why}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Best By Occasion */}
          <div className="mt-10">
            <h3 className="text-2xl font-bold text-[#111111] text-center mb-6">
              Best By Occasion
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#E5D9C5]">
                    <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                      Occasion
                    </th>
                    <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                      Top Pick
                    </th>
                    <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider hidden md:table-cell">
                      Why
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {byOccasion.map((item) => (
                    <tr
                      key={item.occasion}
                      className="border-b border-[#E5D9C5]/50 hover:bg-[#F8F5EF] transition-colors"
                    >
                      <td className="py-3 px-4 font-medium text-[#111111]">{item.occasion}</td>
                      <td className="py-3 px-4 text-[#6B6B6B]">{item.topPick}</td>
                      <td className="py-3 px-4 text-[#6B6B6B] text-sm hidden md:table-cell">
                        {item.why}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Editor's Choice */}
      <section id="editors-choice" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Editor's Choice
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">Curated For You</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {editorPicks.map((pick) => (
              <div
                key={pick.title}
                className="bg-white rounded-2xl overflow-hidden border border-[#E5D9C5] hover:border-[#C9A96E] transition-all duration-300 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <SmartImage
                    src={pick.image}
                    alt={pick.item}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-6">
                  <p className="text-[#C9A96E] uppercase tracking-[0.2em] text-xs mb-2 font-medium">
                    {pick.title}
                  </p>
                  <h3 className="text-xl font-bold text-[#111111] mb-2">{pick.item}</h3>
                  <p className="text-[#6B6B6B] text-sm leading-relaxed">{pick.description}</p>
                  <Link
                    href="/gifts"
                    className="inline-flex items-center gap-1 mt-4 text-[#C9A96E] text-sm font-semibold hover:text-[#B8860B] transition-colors"
                  >
                    Explore Similar <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LoveVerse Proprietary Scoring */}
      <section
        id="loveverse-scores"
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              LoveVerse Framework
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Our Proprietary Scoring System</h2>
            <p className="text-white/60 mt-3 max-w-2xl mx-auto">
              Every luxury gift is evaluated across five dimensions to help you choose with
              confidence.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {loveverseScores.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.metric}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 text-center hover:bg-white/10 transition-all duration-300"
                >
                  <Icon className="w-8 h-8 text-[#C9A96E] mx-auto mb-3" />
                  <div className="text-2xl font-bold text-[#C9A96E] mb-2">{item.value}</div>
                  <h3 className="text-sm font-semibold mb-2">{item.metric}</h3>
                  <p className="text-white/50 text-xs leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. How To Choose — Buying Guide */}
      <section id="how-to-choose" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Buying Guide
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              How To Choose A Luxury Romantic Gift
            </h2>
          </div>
          <div className="space-y-4">
            {howToChoose.map((item) => (
              <details
                key={item.step}
                className="bg-white rounded-xl border border-[#E5D9C5] group overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none px-6 py-4 hover:bg-[#F8F5EF] transition-colors">
                  <span className="text-lg font-semibold text-[#111111]">{item.step}</span>
                  <span className="text-[#C9A96E] text-2xl font-light transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-4 text-[#6B6B6B] leading-relaxed border-t border-[#E5D9C5]/50 pt-3">
                  {item.detail}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Luxury vs Personalized Gifts Comparison */}
      <section id="luxury-vs-personalized" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Comparison
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Luxury vs Personalized Gifts
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              Both approaches have unique strengths. Understanding the difference helps you choose
              the right path for your relationship and occasion.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-[#C9A96E]">
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                    Aspect
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider bg-[#F8F5EF]">
                    Luxury Gift
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider bg-[#FFF8F0]">
                    Personalized Gift
                  </th>
                </tr>
              </thead>
              <tbody>
                {luxuryVsPersonalized.map((item) => (
                  <tr
                    key={item.aspect}
                    className="border-b border-[#E5D9C5]/50 hover:bg-[#F8F5EF] transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-[#111111]">{item.aspect}</td>
                    <td className="py-3 px-4 text-[#6B6B6B] text-sm bg-[#F8F5EF]/50">
                      {item.luxury}
                    </td>
                    <td className="py-3 px-4 text-[#6B6B6B] text-sm bg-[#FFF8F0]/50">
                      {item.personalized}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/gifts/personalized-romantic-gifts"
              className="inline-flex items-center gap-2 text-[#C9A96E] font-semibold hover:text-[#B8860B] transition-colors"
            >
              Explore Personalized Gifts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Experience vs Physical Gifts Comparison */}
      <section id="experience-vs-physical" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Comparison
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Experiences vs Physical Gifts
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              The debate between giving an experience and a physical object is one of the most
              common dilemmas in luxury gifting. Here is how they compare.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-[#C9A96E]">
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                    Aspect
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider bg-[#F0FAF0]">
                    Experience Gift
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider bg-[#FAF5F0]">
                    Physical Gift
                  </th>
                </tr>
              </thead>
              <tbody>
                {experienceVsPhysical.map((item) => (
                  <tr
                    key={item.aspect}
                    className="border-b border-[#E5D9C5]/50 hover:bg-white transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-[#111111]">{item.aspect}</td>
                    <td className="py-3 px-4 text-[#6B6B6B] text-sm bg-[#F0FAF0]/50">
                      {item.experience}
                    </td>
                    <td className="py-3 px-4 text-[#6B6B6B] text-sm bg-[#FAF5F0]/50">
                      {item.physical}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/gifts/experience-gifts-for-couples"
              className="inline-flex items-center gap-2 text-[#C9A96E] font-semibold hover:text-[#B8860B] transition-colors"
            >
              Explore Experience Gifts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Jewelry Buying Guide */}
      <section id="jewelry-guide" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Buying Guide
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Luxury Jewelry Buying Guide
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              Fine jewelry is one of the most meaningful luxury gifts you can give. Here is how to
              choose a piece she will treasure forever.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {jewelryBuyingGuide.map((item) => (
              <div
                key={item.step}
                className="bg-[#F8F5EF] rounded-xl p-6 border border-[#E5D9C5]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Gem className="w-5 h-5 text-[#C9A96E]" />
                  <h3 className="font-semibold text-[#111111]">{item.step}</h3>
                </div>
                <p className="text-[#6B6B6B] text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Watch Buying Guide */}
      <section id="watch-guide" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Buying Guide
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Luxury Watch Buying Guide
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              A luxury watch is more than a timepiece — it is a statement of craftsmanship, style,
              and permanence. Here is how to choose the perfect one.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {watchBuyingGuide.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-xl p-6 border border-[#E5D9C5]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Watch className="w-5 h-5 text-[#C9A96E]" />
                  <h3 className="font-semibold text-[#111111]">{item.step}</h3>
                </div>
                <p className="text-[#6B6B6B] text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Designer Brands Coverage */}
      <section id="designer-brands" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Brands
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Designer Brands & Luxury Categories
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              Understanding the landscape of luxury brands helps you make informed choices. Here are
              the categories and brands that define luxury gifting.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {designerBrands.map((cat) => (
              <div
                key={cat.category}
                className="bg-[#F8F5EF] rounded-2xl p-6 border border-[#E5D9C5] hover:border-[#C9A96E] transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-[#111111] mb-2">{cat.category}</h3>
                <p className="text-[#6B6B6B] text-sm mb-3 leading-relaxed">{cat.brands}</p>
                <div className="flex items-start gap-2 text-xs text-[#C9A96E]">
                  <Lightbulb className="w-3 h-3 mt-0.5 shrink-0" />
                  <span>{cat.tip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Travel Gift Guide */}
      <section id="travel-guide" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Travel
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Luxury Travel Gift Guide
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              A luxury travel experience is one of the most memorable gifts you can give. Here are
              the world's most romantic destinations for an unforgettable escape.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-[#C9A96E]">
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                    Destination
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider hidden sm:table-cell">
                    Best For
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider hidden md:table-cell">
                    Luxury Experience
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                    Budget Range
                  </th>
                </tr>
              </thead>
              <tbody>
                {travelGiftGuide.map((item) => (
                  <tr
                    key={item.destination}
                    className="border-b border-[#E5D9C5]/50 hover:bg-white transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-[#111111]">
                      <span className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#C9A96E]" />
                        {item.destination}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[#6B6B6B] text-sm hidden sm:table-cell">
                      {item.bestFor}
                    </td>
                    <td className="py-3 px-4 text-[#6B6B6B] text-sm hidden md:table-cell">
                      {item.luxuryExperience}
                    </td>
                    <td className="py-3 px-4 text-[#6B6B6B] text-sm">{item.budget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/travel/romantic-destinations"
              className="inline-flex items-center gap-2 text-[#C9A96E] font-semibold hover:text-[#B8860B] transition-colors"
            >
              Explore Romantic Destinations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. Gift Presentation Ideas */}
      <section id="gift-presentation" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Presentation
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Luxury Gift Presentation Ideas
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              How you present a luxury gift is almost as important as the gift itself. These
              creative presentation ideas will make the moment unforgettable.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {giftPresentationIdeas.map((item) => (
              <div
                key={item.idea}
                className="bg-[#F8F5EF] rounded-2xl p-6 border border-[#E5D9C5] hover:border-[#C9A96E] transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Package className="w-5 h-5 text-[#C9A96E]" />
                  <h3 className="font-semibold text-[#111111]">{item.idea}</h3>
                </div>
                <p className="text-[#6B6B6B] text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Luxury Wrapping Ideas */}
      <section id="luxury-wrapping" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Wrapping
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Luxury Wrapping Ideas
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              The wrapping sets the tone before the gift is even opened. These luxury wrapping
              styles elevate the entire gifting experience.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {luxuryWrappingIdeas.map((item) => (
              <div
                key={item.style}
                className="bg-white rounded-2xl p-6 border border-[#E5D9C5] hover:border-[#C9A96E] transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Sparkles className="w-5 h-5 text-[#C9A96E]" />
                  <h3 className="font-semibold text-[#111111]">{item.style}</h3>
                </div>
                <p className="text-[#6B6B6B] text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proposal Gift Guide */}
      <section id="proposal-guide" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Proposal
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Luxury Proposal Gift Guide
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              A proposal is the ultimate luxury romantic gift. Here is how to plan every element for
              a moment she will remember forever.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {proposalGiftGuide.map((item) => (
              <div
                key={item.element}
                className="bg-[#F8F5EF] rounded-xl p-6 border border-[#E5D9C5]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Heart className="w-5 h-5 text-[#C9A96E]" />
                  <h3 className="font-semibold text-[#111111]">{item.element}</h3>
                </div>
                <p className="text-[#6B6B6B] text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/proposal-ideas"
              className="inline-flex items-center gap-2 text-[#C9A96E] font-semibold hover:text-[#B8860B] transition-colors"
            >
              Explore All Proposal Ideas <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. Anniversary Luxury Guide */}
      <section id="anniversary-guide" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Anniversary
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Anniversary Luxury Gift Guide By Year
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              Traditional anniversary gifts meet modern luxury. Here is how to honor each milestone
              with a gift that matches its significance.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-[#C9A96E]">
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                    Year
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                    Traditional
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-[#111111] uppercase tracking-wider">
                    Luxury Gift Idea
                  </th>
                </tr>
              </thead>
              <tbody>
                {anniversaryLuxuryGuide.map((item) => (
                  <tr
                    key={item.year}
                    className="border-b border-[#E5D9C5]/50 hover:bg-white transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-[#111111]">{item.year}</td>
                    <td className="py-3 px-4 text-[#6B6B6B] text-sm">{item.traditional}</td>
                    <td className="py-3 px-4 text-[#6B6B6B] text-sm">{item.luxuryIdea}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/gifts/anniversary-gifts"
              className="inline-flex items-center gap-2 text-[#C9A96E] font-semibold hover:text-[#B8860B] transition-colors"
            >
              Explore Anniversary Gifts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 17. Mistakes To Avoid */}
      <section id="mistakes" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Mistakes
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Common Mistakes When Buying Luxury Gifts
            </h2>
            <p className="text-[#6B6B6B] mt-3 max-w-2xl mx-auto">
              Even with the best intentions, it is easy to make mistakes when buying luxury gifts.
              Avoid these common pitfalls to ensure your gift is as meaningful as it is expensive.
            </p>
          </div>
          <div className="space-y-4">
            {mistakesToAvoid.map((item) => (
              <div
                key={item.mistake}
                className="bg-[#F8F5EF] rounded-xl p-6 border border-[#E5D9C5] flex items-start gap-4"
              >
                <AlertTriangle className="w-5 h-5 text-[#C9A96E] mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-[#111111] mb-2">{item.mistake}</h3>
                  <p className="text-[#6B6B6B] text-sm leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 18. EEAT — Research Methodology & Editorial Standards */}
      <section id="our-standards" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Our Standards
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">How We Research & Recommend</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-5 h-5 text-[#C9A96E]" />
                <h3 className="font-semibold">Reviewed by LoveVerse Editorial Team</h3>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Every gift guide on LoveVerse is reviewed by our editorial team, which includes
                relationship researchers, luxury travel experts, and gifting specialists. Our
                recommendations are independent and based on thorough research.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="w-5 h-5 text-[#C9A96E]" />
                <h3 className="font-semibold">Research Methodology</h3>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                We evaluate gifts across five dimensions: craftsmanship quality, emotional
                resonance, brand reputation, value retention, and user reviews. Our scores are
                updated quarterly to reflect market changes.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-[#C9A96E]" />
                <h3 className="font-semibold">How Products Are Evaluated</h3>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Products are evaluated based on material quality, design excellence, brand heritage,
                customer satisfaction, and expert consensus. We prioritize gifts that combine
                emotional meaning with lasting value.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Eye className="w-5 h-5 text-[#C9A96E]" />
                <h3 className="font-semibold">Editorial Policy</h3>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                LoveVerse does not accept payment for product placement. Our recommendations are
                based solely on merit, research, and alignment with our readers' needs. Sponsored
                content is clearly labeled when present.
              </p>
            </div>
          </div>
          <div className="mt-6 text-center text-white/40 text-xs space-y-1">
            <p>Last Reviewed: July 2026</p>
            <p>Last Updated: July 20, 2026</p>
            <p>This guide is for readers seeking premium romantic gift ideas and buying advice.</p>
          </div>
        </div>
      </section>

      {/* 19. Internal Linking — Content Network */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
            Explore More
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-4">
            LoveVerse Content Network
          </h2>
          <p className="text-[#6B6B6B] mb-8 max-w-2xl mx-auto">
            Discover more guides, tools, and inspiration to make every romantic moment extraordinary.
          </p>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {internalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="border border-[#C9A96E]/30 rounded-full px-5 py-2.5 text-[#6B6B6B] hover:bg-[#C9A96E] hover:text-white hover:border-[#C9A96E] transition-all duration-300 font-medium text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 20. Gift Categories */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
            Find Your Gift
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-4">
            Curated Collections
          </h2>
          <p className="text-[#6B6B6B] mb-8">
            Discover the perfect luxury gift tailored to your relationship
          </p>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {giftCategories.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="border border-[#C9A96E]/30 rounded-full px-6 py-3 text-[#6B6B6B] hover:bg-[#C9A96E] hover:text-white hover:border-[#C9A96E] transition-all duration-300 font-medium text-sm"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 21. FAQ */}
      <section id="faq" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Questions
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="divide-y divide-[#E5D9C5]">
            {faqs.map((faq, index) => (
              <details key={index} className="group py-4">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-medium text-[#111111] pr-4">{faq.question}</span>
                  <span className="text-[#C9A96E] text-2xl font-light transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-3 text-[#6B6B6B] leading-relaxed pr-8 text-sm">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 22. Explore Collections */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-3 font-medium">
              Collections
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111]">
              Explore LoveVerse Collections
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {exploreCollections.map((col) => (
              <Link key={col.title} href={col.href} className="group block">
                <div className="relative h-56 rounded-2xl overflow-hidden mb-3">
                  <SmartImage
                    src={col.image}
                    alt={col.title}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <p className="text-white text-lg font-bold">{col.title}</p>
                  </div>
                </div>
                <p className="text-[#6B6B6B] text-sm leading-relaxed">{col.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 23. Author Section — EEAT */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#E5D9C5]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-14 h-14 rounded-full bg-[#111111] flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-7 h-7 text-[#C9A96E]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <p className="text-[#C9A96E] uppercase tracking-[0.2em] text-xs mb-1 font-medium">
            Written By
          </p>
          <h3 className="text-xl font-bold text-[#111111] mb-1">LoveVerse Editorial Team</h3>
          <p className="text-[#6B6B6B] text-sm">
            Luxury Travel Experts &bull; Relationship Researchers &bull; Gift Specialists
          </p>
          <div className="w-10 h-px bg-[#C9A96E]/40 mx-auto mt-3" />
          <p className="text-[#6B6B6B] text-xs mt-2">Updated July 2026 &bull; 25 min read</p>
        </div>
      </section>

      {/* 24. Dark CTA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#C9A96E] uppercase tracking-[0.3em] text-sm mb-4 font-medium">
            LoveVerse
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
            The Most Valuable Gifts Are The Ones That Tell A Story
          </h2>
          <p className="text-white/60 text-base mb-6 max-w-2xl mx-auto leading-relaxed">
            Whether it's a diamond necklace, a handwritten letter, or a once-in-a-lifetime
            journey, the best luxury gifts create memories that last forever.
          </p>
          <Link
            href="/gifts"
            className="inline-flex items-center gap-3 bg-[#C9A96E] text-[#111111] font-bold py-4 px-8 rounded-full hover:bg-[#B8860B] transition-all"
          >
            Explore All Gift Guides <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Floating Mobile CTA */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <Link
          href="/gifts"
          className="flex items-center justify-center gap-2 bg-[#111111] text-white py-4 px-6 rounded-full shadow-2xl text-sm font-semibold tracking-[0.1em] uppercase hover:bg-[#C9A96E] transition-all duration-300"
        >
          <Sparkles className="w-4 h-4" />
          Explore All Gift Guides
        </Link>
      </div>

      {/* Combined @graph JSON-LD using next/script */}
      <Script
        id="luxury-gifts-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
      />

      {/* Gift Finder */}
      <GiftFinderBanner
        heading="Still Not Sure?"
        description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect luxury gift based on budget, personality, occasion, and relationship stage."
      />
    </main>
  );
}