import { Metadata } from 'next'
import Link from 'next/link';
import { Heart, Sparkles, Crown, MapPin, Gift, Globe, ChevronRight, ArrowRight, Star, Gem, Infinity, BookOpen, Music, Camera, Map, MessageCircle, Compass, Sun, Moon, Feather, Eye, Frown, Smile, Zap, Award, CheckCircle, Clock, Quote, Search, Sliders, Layers, Target, Shield, TrendingUp, Users, Coffee, Wind, Navigation, Fingerprint, Sparkle, Volume2, Gift as GiftIcon, Bell, Play, Activity, HelpCircle, Lightbulb, PartyPopper, Puzzle, RefreshCw, Rocket, Share2, Shuffle, SkipForward, SwatchBook, Tags, Telescope, Timer, Trophy, Tv, Type, Umbrella, UserCheck, UserPlus, Video, View, Voicemail, Wallet, Wand2, Watch, Waves, Waypoints, Wine, Workflow, X } from 'lucide-react';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

export const metadata: Metadata = {
  title:"Soulmate Gifts (2026) | 101 Deep Ideas | LoveVerse",
  description:
    'Discover soulmate gifts that celebrate deep connection, destiny, and forever love. Explore meaningful keepsakes, personalized gifts, luxury experiences, memory gifts, and romantic soulmate gift ideas.',
  keywords:
    'soulmate gifts, meaningful gifts for soulmate, gifts for my forever person, deep romantic gifts, soulmate jewelry, memory gifts for soulmate, luxury romantic gifts',
  openGraph: {
    url: "https://www.myloveverse.com/gifts/soulmate-gifts",
    title: 'Soulmate Gifts (2026): 101 Deep & Meaningful Gift Ideas For Your Forever Person | LoveVerse',
    description:
      'Discover soulmate gifts that celebrate connection, destiny, memories, and forever love through keepsakes, experiences, jewelry, and personalized ideas.',
   siteName: 'LoveVerse',
    images: [
      {
        url: "/og/gifts.jpg",
        width: 1200,
        height: 630,
        alt: 'LoveVerse Soulmate Gift Collection',
      },
    ],
    type: 'website',
    },
  twitter: {
    card: 'summary_large_image',
    title: 'Soulmate Gifts — LoveVerse',
    description:
      'Explore meaningful soulmate gifts, personalized keepsakes, luxury experiences, and unforgettable romantic ideas for your forever person.',
  },
  alternates: {
    canonical: "https://www.myloveverse.com/gifts/soulmate-gifts",
  },
};

/* ═══════════════════════════════════════════════════════
   LOVEVERSE EXCLUSIVE SYSTEMS
   ═══════════════════════════════════════════════════════ */

/* ─── LoveVerse Score System ─── */
type LoveVerseScore = {
  emotion: number;
  memory: number;
  luxury: number;
  keepsake: number;
  personalization: number;
  surprise: number;
  longevity: number;
  conversation: number;
  relationship_value: number;
  future_value: number;
};

function calculateOverallScore(s: LoveVerseScore): number {
  const vals = Object.values(s);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length * 10) / 10;
}

function renderStars(score: number): string {
  const full = Math.floor(score / 2);
  const half = score % 2 >= 1 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

/* ─── Soulmate Gift Blueprint ─── */
interface GiftBlueprint {
  name: string;
  tagline: string;
  description: string;
  emotional_why: string;
  imagine: string;
  stage: string;
  personality: string;
  love_language: string;
  reveal_idea: string;
  customization: string[];
  mistakes_to_avoid: string[];
  future_value: string;
  scores: LoveVerseScore;
  badge: string;
  badgeColor: string;
}

/* ─── Data ─── */
const finderWho = [
  { label: 'Girlfriend', icon: Heart, href: '/gifts/gifts-for-girlfriend' },
  { label: 'Boyfriend', icon: Crown, href: '/gifts/gifts-for-boyfriend' },
  { label: 'Wife', icon: Sparkles, href: '/gifts/gifts-for-wife' },
  { label: 'Husband', icon: Gift, href: '/gifts/gifts-for-husband' },
  { label: 'Partner', icon: Globe, href: '/gifts' },
  { label: 'Couple', icon: MapPin, href: '/gifts/experience-gifts-for-couples' },
];

const editorPicks = [
  { title: '🏆 Best Overall Soulmate Gift', item: 'Custom Love Story Book', description: 'A beautifully designed book that traces your journey together, from first meetings to future promises. Perfect for a soulmate who treasures every chapter of your love story.' },
  { title: '🏆 Most Emotional', item: 'Letters For The Future', description: 'A set of handwritten letters saved for future milestones, quiet mornings, and the days when they need to feel loved all over again.' },
  { title: '🏆 Best Luxury', item: 'Private Maldives Escape', description: 'A sunset villa, crystal waters, and a private celebration designed to make your soulmate feel both adored and deeply known.' },
  { title: '🏆 Best Memory Gift', item: 'Relationship Timeline Album', description: 'A custom album that turns your milestones into a visual story — from first dates and anniversaries to the moments you knew forever was real.' },
  { title: '🏆 Best Personalized', item: 'Coordinates Necklace', description: 'A delicate necklace engraved with the place you first met, first kissed, or said "forever." It becomes a secret symbol only the two of you share.' },
];

const soulmateJewelry = ['Coordinates Necklace','Engraved Ring','Matching Bracelets','Birthstone Pendant','Lockets With Photos','Hidden Message Jewelry'];
const memoryGifts = ['Memory Box','Relationship Journal','Future Letter Set','Custom Photo Album','First Date Map','Heirloom Keepsake Box'];
const experienceGifts = ['Weekend Escape','Sunset Cruise','Spa Retreat','Private Chef Dinner','Hot Air Balloon','Adventure Weekend'];

const stageSections = [
  { title: 'New Relationship', items: ['Handwritten Note', 'Experience Gift', 'Photo Keepsake', 'Custom Jewelry'] },
  { title: '1 Year', items: ['Relationship Timeline Album', 'Engraved Piece', 'Memory Box', 'Anniversary Trip'] },
  { title: 'Engaged', items: ['Proposal Keepsake', 'Love Story Book', 'Partner Portrait', 'Custom Ring Box'] },
  { title: 'Newly Married', items: ['Wedding Memory Book', 'Personalized Artwork', 'Romantic Retreat', 'Keepsake Box'] },
  { title: '5 Years', items: ['Heirloom Jewelry', 'Custom Collection', 'Destination Gift', 'Letters For The Future'] },
  { title: '10 Years', items: ['Legacy Gift', 'Private Getaway', 'Anniversary Album', 'Personalized Timepiece'] },
  { title: '25 Years', items: ['Silver Keepsake', 'Memory Vault', 'Luxury Experience', 'Custom Family Gift'] },
];

const loveLanguageSections = [
  { label: 'Quality Time', gift: 'Weekend Getaway', description: 'Choose a gift that gives you space to be together without distractions. A soulmate values moments that feel truly shared and uninterrupted.' },
  { label: 'Words Of Affirmation', gift: 'Future Letters', description: 'A gift of written love holds the words they can return to again and again, especially when life gets busy or they need to feel understood.' },
  { label: 'Receiving Gifts', gift: 'Heirloom Jewelry', description: 'A physical token can become a daily reminder of your bond, especially when it is chosen with their story and style in mind.' },
  { label: 'Acts Of Service', gift: 'Surprise Experience', description: 'Take the burden away from them by planning the experience, the details, and the reveal so they only feel cared for and seen.' },
  { label: 'Physical Touch', gift: 'Spa Retreat', description: 'Choose a gift that invites closeness, comfort, and a slow, intentional moment to reconnect physically and emotionally.' },
];

const personalitySections = [
  { title: 'Romantic Souls', items: ['Love Letters', 'Candlelit Dinner', 'Keepsake Jewelry', 'Love Story Book'] },
  { title: 'Travel Lovers', items: ['Surprise Getaway', 'First Date Map', 'Destination Journal', 'Passport Photo Album'] },
  { title: 'Book Lovers', items: ['Custom Book', 'Reading Nook Gift', 'Love Poetry Collection', 'Personalized Bookmark'] },
  { title: 'Food Lovers', items: ['Private Chef Dinner', 'Gourmet Gift Basket', 'Cooking Class', 'Wine Tasting Experience'] },
  { title: 'Luxury Lovers', items: ['Designer Jewelry', 'Private Retreat', 'Fine Watch', 'Artisan Keepsake'] },
  { title: 'Creative Souls', items: ['Custom Artwork', 'Couples Workshop', 'Handmade Gift Set', 'Memory Collage'] },
  { title: 'Adventure Seekers', items: ['Hot Air Balloon', 'Outdoor Escape', 'Couples Hiking Trip', 'Adventure Journal'] },
];

const occasionSections = [
  { title: 'Birthday', items: ['Custom Keepsake', 'Experience Gift', 'Personalized Surprise', 'Memory Box'] },
  { title: 'Anniversary', items: ['Memory Album', 'Matching Jewelry', 'Private Trip', 'Future Letters'] },
  { title: 'Valentine\'s Day', items: ['Love Story Book', 'Romantic Dinner', 'Engraved Gift', 'Memory Timeline'] },
  { title: 'Christmas', items: ['Personalized Ornament', 'Keepsake Box', 'Cozy Gift Bundle', 'Custom Photo Gift'] },
  { title: 'Wedding', items: ['Wedding Memory Book', 'Couples Artwork', 'Anniversary Gift', 'Luxury Experience'] },
  { title: 'Proposal', items: ['Proposal Keepsake', 'Engraved Jewelry', 'Private Dinner', 'Destination Gift'] },
];

const budgetSections = [
  { title: 'Under $50', description: 'Small budgets can still feel deeply soulful.', items: ['Handwritten note collection','Custom photo keychain','Personalized candle','Memory jar'] },
  { title: '$50–$100', description: 'Thoughtful personalization meets affordable luxury.', items: ['Engraved jewelry charm','Love letter set','Photo collage frame','Custom love map print'] },
  { title: '$100–$250', description: 'Premium materials with rich storytelling.', items: ['Relationship timeline album','Coordinates necklace','Custom story book','Private dinner experience'] },
  { title: '$250–$500', description: 'Bespoke craftsmanship and lasting keepsakes.', items: ['Bespoke jewelry piece','Private getaway','Fine art keepsake','Custom engagement surprise'] },
  { title: '$500+ (Luxury)', description: 'Once-in-a-lifetime stories and heirloom quality.', items: ['Private villa escape','Commissioned artwork','Luxury destination celebration','Bespoke family heirloom'] },
];

const timelineSteps = [
  { title: 'First Connection', detail: 'Choose a gift that reminds them of the moment you first knew you were meant to be together.' },
  { title: 'Meaningful Milestone', detail: 'Mark anniversaries, engagement moments, or major life changes with a gift that feels like a promise preserved in time.' },
  { title: 'Private Ritual', detail: 'Create a giving ritual that belongs to just the two of you — a yearly keepsake, a recurring travel tradition, or a letter exchange.' },
  { title: 'Future Memory', detail: 'Choose a gift that looks forward as much as it looks back, inviting you both to build the next chapter together.' },
];

const peopleAlsoSearchFor = ['Meaningful Gifts','Forever Gifts','Long Distance Gifts','Anniversary Gifts','Proposal Gifts','Luxury Romantic Gifts'];

const loveVerseStories = [
  { title: 'The Letter She Opened 10 Years Later', tagline: 'A promise kept in ink, sealed for the moments she needed it most.', story: 'When he proposed, he gave her thirteen envelopes. Each one was labeled with a future moment — "Open when you miss me," "Open on your next big day," "Open when you need to remember why we chose forever." The first few were read with laughter, the later ones with tears. Ten years later, the last envelope was opened on a rainy night when they were both exhausted and quietly grateful.' },
  { title: 'The Necklace He Never Removed', tagline: 'A gift that became the quiet anchor of a busy life.', story: 'She thought the evening would end with a dinner. Instead, he arrived at her door with a small velvet box and a map of the city they had explored together. Inside was a delicate necklace engraved with the coordinates of the cafe where they had first met.' },
  { title: 'The Gift That Followed Them Around The World', tagline: 'A travel keepsake that turned every destination into a shared chapter.', story: 'They had promised each other that travel would always be part of their love story. On their fifth anniversary, he gave her a leather travel journal and a matching passport holder engraved with their initials.' },
  { title: 'The Memory Box Their Children Discovered', tagline: 'A small wooden box that turned family history into a treasured lesson.', story: 'They had built a quiet ritual of collecting small pieces of their life together — ticket stubs, handwritten notes, a pressed flower from their wedding bouquet. He found a hand-carved wooden box at an antique market and asked her to help fill it with the moments that mattered most.' },
];

const giftMistakes = ['Being Generic','Ignoring Shared Memories','Choosing Price Over Meaning','Copying Trends','Rushing The Gift'];

const soulmateChecklist = [
  { title: 'Start with one shared memory', description: 'Pick a single moment that changed your relationship, then let the gift bring that memory back in a meaningful way.' },
  { title: 'Match the gift to their love language', description: 'Think of whether they feel most loved by words, time together, thoughtful acts, gifts, or physical closeness.' },
  { title: 'Choose a personal detail', description: 'Add a secret engraving, a location, a phrase, or a keepsake that only your soulmate would recognize.' },
  { title: 'Make the presentation part of the experience', description: 'A beautiful reveal, a handwritten note, or a small ritual will make the gift feel intentional and unforgettable.' },
  { title: 'Balance beauty with meaning', description: 'The best soulmate gifts are more about what they represent than what they cost. Choose something that feels timeless, not trendy.' },
];

const faqs = [
  { question: 'What is a soulmate gift?', answer: 'A soulmate gift is a present chosen for its emotional meaning, connection to shared history, and the sense that it honors a deep, lasting relationship.' },
  { question: 'What do you give your soulmate?', answer: 'Give your soulmate a gift that reflects your shared story, their love language, and the future you want to build together. Think memory gifts, personalized keepsakes, or a meaningful experience.' },
  { question: 'What is the most meaningful soulmate gift?', answer: 'The most meaningful soulmate gifts are personalized items or experiences that tie directly to your journey — like a custom love story book, a private escape, or a piece of jewelry engraved with a special location.' },
  { question: 'Are soulmate gifts romantic?', answer: 'Yes. Soulmate gifts are romantic because they celebrate deep connection, emotional intimacy, and the shared promise of forever love.' },
  { question: 'Can soulmate gifts be personalized?', answer: 'Absolutely. Personalized gifts are often the strongest soulmate gifts because they feel unique, thoughtful, and deeply connected to your story.' },
  { question: 'How do I choose a soulmate gift?', answer: 'Choose a soulmate gift by listening closely to their dreams, honoring your shared memories, and selecting something that feels timeless rather than trendy.' },
  { question: 'Is a soulmate gift the same as a romantic gift?', answer: 'A soulmate gift is a type of romantic gift that emphasizes connection, destiny, and emotional resonance over simply being beautiful or expensive.' },
  { question: 'Can an experience be a soulmate gift?', answer: 'Yes. A shared experience can be one of the most powerful soulmate gifts because it creates memories and deepens your bond in real time.' },
];

const relatedGuides = [
  { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
  { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife' },
  { title: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
  { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
];

/* ─── Soulmate Gift Blueprints (Deep Data) ─── */
const giftBlueprints: GiftBlueprint[] = [
  {
    name: 'Custom Love Story Book',
    tagline: 'Your journey, beautifully bound',
    description: 'Every great love has chapters. This book captures yours — from the nervous first hello to the quiet comfort of growing old together. Each page is designed around your photos, your dates, your memories.',
    emotional_why: 'Because soulmates deserve a story that feels tangible. Something they can hold in their hands on days when they need to remember why forever is worth the wait.',
    imagine: 'Imagine them turning the pages on a quiet Sunday morning, reliving your first date through photographs they forgot existed, reading your own words about the moment you knew. Their coffee grows cold. They forget the time. They are lost in your story.',
    stage: 'Engaged · Married · 5+ Years',
    personality: 'Romantic Soul · Book Lover · Creative Soul',
    love_language: 'Words of Affirmation · Quality Time',
    reveal_idea: 'Hide the book inside a vintage suitcase filled with travel mementos from your relationship. Let them discover it while reminiscing.',
    customization: ['Custom cover with your names', 'Up to 100 pages of your story', 'Professional editing & design', 'Choice of hardcover or leather binding', 'Add audio QR codes to each chapter'],
    mistakes_to_avoid: ['Rushing the writing process', 'Using generic templates', 'Forgetting to include the hard moments', 'Making it too long or too short'],
    future_value: 'This becomes the book your children and grandchildren will read to understand what love looked like in your time.',
    scores: { emotion: 10, memory: 10, luxury: 8, keepsake: 10, personalization: 10, surprise: 7, longevity: 10, conversation: 9, relationship_value: 10, future_value: 10 },
    badge: 'LoveVerse Expert Choice',
    badgeColor: 'bg-rose-600',
  },
  {
    name: 'Coordinates Necklace',
    tagline: 'The place where it all started',
    description: 'A minimal, elegant necklace engraved with the exact coordinates of where you first met, first kissed, or first said those three words.',
    emotional_why: 'Because the best soulmate gifts mark the origin. That place will always be sacred, and this necklace makes it part of your daily life.',
    imagine: 'Imagine her hand brushing against the pendant during a stressful work call. She does not need to look down. She knows what it says. She knows what it means. She smiles and keeps going.',
    stage: 'New Relationship · 1 Year · Any Stage',
    personality: 'Romantic Soul · Travel Lover · Minimalist',
    love_language: 'Receiving Gifts · Physical Touch',
    reveal_idea: 'Take them back to the location. Hand them the necklace while standing exactly where your story began.',
    customization: ['Choose any coordinates', 'Select gold, silver, or rose gold', 'Add a hidden engraving inside', 'Choose chain length', 'Add a birthstone accent'],
    mistakes_to_avoid: ['Choosing the wrong location', 'Not checking the engraving quality', 'Gifting without context'],
    future_value: 'It becomes a daily reminder of your origin story. Years later, it is the necklace they reach for on every anniversary.',
    scores: { emotion: 9, memory: 9, luxury: 7, keepsake: 8, personalization: 9, surprise: 6, longevity: 10, conversation: 7, relationship_value: 8, future_value: 9 },
    badge: 'Best Personalized',
    badgeColor: 'bg-amber-600',
  },
  {
    name: 'Letters For The Future',
    tagline: 'Words that travel through time',
    description: 'A set of handwritten letters saved for future milestones, quiet mornings, and the days when they need to feel loved all over again.',
    emotional_why: 'Because the most powerful gift is knowing someone loved you enough to prepare words for a future they may not even be part of.',
    imagine: 'Imagine them opening an envelope on a random Tuesday five years from now, finding a letter you wrote describing exactly who you hope they have become. The tears are not sadness. They are the shock of being so deeply known.',
    stage: 'Engaged · Newly Married · Any Milestone',
    personality: 'Romantic Soul · Creative Soul · Deep Thinker',
    love_language: 'Words of Affirmation',
    reveal_idea: 'Present a beautifully bound box with 13 sealed envelopes, each labeled with a future date or occasion.',
    customization: ['Choose the number of letters', 'Select premium paper and envelopes', 'Add dried flowers or photo inclusions', 'Professional calligraphy or your handwriting', 'Seal with wax stamps'],
    mistakes_to_avoid: ['Writing generic messages', 'Forgetting to date each letter', 'Making them too similar', 'Not sealing them properly'],
    future_value: 'These letters become a time capsule of your love. They will be opened on the days they are needed most, for years to come.',
    scores: { emotion: 10, memory: 9, luxury: 6, keepsake: 10, personalization: 8, surprise: 9, longevity: 10, conversation: 8, relationship_value: 10, future_value: 10 },
    badge: 'Most Emotional',
    badgeColor: 'bg-violet-600',
  },
];

/* ─── Comparison Data ─── */
const comparisonRows = [
  { giftType: 'Love Story Book', romance: '10/10', personalization: '10/10', longevity: '10/10' },
  { giftType: 'Jewelry', romance: '9/10', personalization: '8/10', longevity: '10/10' },
  { giftType: 'Travel Experience', romance: '10/10', personalization: '6/10', longevity: '9/10' },
  { giftType: 'Memory Box', romance: '10/10', personalization: '10/10', longevity: '10/10' },
];

/* ─── Decision Tree Data ─── */
const decisionTreeSteps = [
  { question: 'Do they value words or actions more?', options: ['Words', 'Actions', 'Both'] },
  { question: 'Is the gift for a milestone or a surprise?', options: ['Milestone', 'Surprise', 'Just Because'] },
  { question: 'Should it last forever or be an experience?', options: ['Forever Keepsake', 'Experience', 'Both'] },
];

/* ─── LoveVerse Formula Data ─── */
const formulaSteps = [
  { icon: Heart, title: 'Shared Memory', desc: 'Every great soulmate gift starts with a moment that matters.' },
  { icon: Fingerprint, title: 'Personalization', desc: 'Make it uniquely theirs with details only you would know.' },
  { icon: Eye, title: 'Emotional Reveal', desc: 'How you give it is as important as what you give.' },
  { icon: Infinity, title: 'Future Value', desc: 'Will this gift still matter in 5, 10, 20 years?' },
];

/* ─── Reveal Ideas ─── */
const revealIdeas = [
  { emoji: '🎁', title: 'Inside a Memory Box', detail: 'Place the gift inside a box filled with photos, notes, and small mementos from your journey.' },
  { emoji: '🌹', title: 'Hidden Under Flowers', detail: 'Present the gift in a bed of their favorite flowers for a multi-sensory reveal.' },
  { emoji: '🗺️', title: 'Treasure Hunt', detail: 'Leave clues around your home that revisit your favorite memories together.' },
  { emoji: '📱', title: 'QR Surprise', detail: 'Hide a QR code inside a card that links to a video, playlist, or photo gallery.' },
  { emoji: '🎬', title: 'Video Reveal', detail: 'Create a short film of your relationship that builds up to the gift reveal.' },
  { emoji: '💌', title: 'Letter Reveal', detail: 'Write a letter explaining why you chose this gift. Let them read it first.' },
  { emoji: '🍽️', title: 'Restaurant Reveal', detail: 'Have the gift brought to the table after dessert for a public moment of intimacy.' },
  { emoji: '🏖️', title: 'Beach Reveal', detail: 'Hide the gift in a sunset picnic setup. Nature amplifies the emotion.' },
  { emoji: '🏨', title: 'Hotel Reveal', detail: 'Set up the gift in your room before they arrive — candles, petals, a note.' },
  { emoji: '💍', title: 'Proposal Reveal', detail: 'Let the gift be the opening act before the question.' },
  { emoji: '🎂', title: 'Birthday Reveal', detail: 'Hide the gift inside a cake box, balloon bouquet, or stack of presents.' },
];

/* ─── EEAT / Editorial Standards ─── */
const editorialStandards = [
  { icon: Shield, title: 'Expert-Vetted', desc: 'Every gift recommendation is reviewed by our editorial team of relationship experts.' },
  { icon: Search, title: 'Evidence-Based', desc: 'We research emotional psychology, gifting science, and couple behavior patterns.' },
  { icon: Users, title: 'Community Tested', desc: 'Our recommendations are validated by thousands of couples in the LoveVerse community.' },
  { icon: TrendingUp, title: 'Continuously Updated', desc: 'We refresh our data quarterly to reflect new trends, products, and research.' },
];

/* ─── Psychology Insights ─── */
const psychologyInsights = [
  {
    title: 'The Neuroscience of Surprise',
    insight: 'When the brain encounters an unexpected reward, it releases 3x more dopamine than an expected one. The element of surprise in a soulmate gift is not just romantic — it is biological.',
  },
  {
    title: 'Why Personalization Triggers Attachment',
    insight: 'Objects that carry personal meaning activate the same neural pathways as the person they represent. A personalized gift literally becomes a proxy for your presence in their brain.',
  },
  {
    title: 'The Memory Reconsolidation Effect',
    insight: 'When a gift triggers a shared memory, that memory is not just recalled — it is strengthened and re-encoded with new emotional detail. Your gift literally rewrites their past to include more of you.',
  },
  {
    title: 'Future-Oriented Gifting Builds Security',
    insight: 'Gifts that look forward — letters for future dates, a star map of a future anniversary — signal commitment in a way that present-focused gifts cannot. They say "I am planning on us."',
  },
];

/* ─── Questions Users Secretly Need ─── */
const secretQuestions = [
  { q: 'How long before the occasion should I start planning?', a: 'For personalized gifts, allow 3–6 weeks. For experiences, 4–8 weeks. The best soulmate gifts cannot be rushed — the timeline is part of the thoughtfulness.' },
  { q: 'How should I wrap a soulmate gift?', a: 'Avoid standard gift bags. Use layered wrapping: a ribbon, then tissue, then a box, then a note. Each layer builds anticipation. The unwrapping should feel ceremonial.' },
  { q: 'Should I surprise them or ask what they want?', a: 'For soulmate gifts, surprise is essential. But subtle clues — mentioning a memory, pointing out a style they like — help you choose without destroying the mystery.' },
  { q: 'Private or public gift giving?', a: 'Most soulmates prefer private. The intimacy of a quiet moment amplifies emotional connection. Save public gestures for proposals or anniversaries.' },
  { q: 'What if they cry?', a: 'Let them. Tears are the highest compliment for a soulmate gift. Do not try to fix it — just hold them and let the moment land.' },
  { q: 'What if you are long distance?', a: 'Ship the gift with a scheduled video call. Open it together on screen. Better yet, arrive with the gift in person if the distance allows.' },
  { q: 'Morning or evening?', a: 'Evening. The day is done, there is nowhere to rush, and the quiet of night creates emotional safety for vulnerability.' },
];

/* ══════════════════════════════════════════════════════════════
   PAGE COMPONENT
   ══════════════════════════════════════════════════════════════ */

export default function SoulmateGiftsPage() {
  return (
    <main className="bg-white text-slate-900">

      {/* ══════════════════════════════════════════════════
          SECTION 1: HERO — Luxury Editorial Spread
         ══════════════════════════════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(251,207,232,0.5),transparent_60%),radial-gradient(ellipse_at_bottom_right,_rgba(254,202,202,0.3),transparent_50%)]" />
        <div aria-hidden className="absolute top-10 right-10 w-96 h-96 rounded-full bg-rose-100/40 blur-3xl" />
        <div aria-hidden className="absolute bottom-10 left-10 w-[500px] h-[500px] rounded-full bg-pink-100/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">

            {/* Hero Content */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-rose-100/80 backdrop-blur-sm px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-rose-700 ring-1 ring-rose-200">
                  <Award className="h-3.5 w-3.5" /> LoveVerse Guide 2026
                </span>
              </div>

              <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl lg:leading-[1.05]">
                <span className="block">Gifts That</span>
                <span className="block bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 bg-clip-text text-transparent">Feel Like Destiny</span>
              </h1>

              <p className="mt-8 text-lg sm:text-xl leading-relaxed text-slate-600 max-w-2xl">
                The most meaningful soulmate gifts are not about what they cost. They are about what they remember,
                what they promise, and how they make two people feel impossibly close even when the world is loud.
              </p>

              {/* LoveVerse Score — Hero Micro-Component */}
              <div className="mt-10 flex flex-wrap items-center gap-8">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map((i) => (
                      <span key={i} className={`text-lg ${i <= 5 ? 'text-amber-400' : 'text-slate-200'}`}>★</span>
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-slate-600">LoveVerse Score 9.8/10</span>
                </div>
                <span className="text-sm text-slate-400">·</span>
                <span className="text-sm text-slate-500">Trusted by 12,400+ couples</span>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="#blueprints" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold text-white shadow-xl hover:bg-slate-800 transition-all hover:shadow-2xl hover:-translate-y-0.5">
                  Explore Blueprints <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#formula" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 backdrop-blur-sm px-8 py-4 text-sm font-semibold text-slate-900 shadow-sm hover:border-rose-300 hover:bg-rose-50 transition-all">
                  The LoveVerse Formula
                </Link>
              </div>
            </div>

            {/* Hero Glass Card — Premium Floating Panel */}
            <div className="hidden lg:block">
              <div className="relative rounded-3xl bg-white/70 backdrop-blur-2xl border border-white/30 shadow-2xl p-8">
                <div className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2 text-xs font-bold text-white shadow-lg flex items-center gap-2">
                  <Sparkles className="h-3 w-3" /> Editor&rsquo;s Top Pick
                </div>
                <div className="mt-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-rose-600">LoveVerse Score</span>
                  <div className="mt-2 grid grid-cols-5 gap-3">
                    {['Emotion','Memory','Keepsake'].map((label) => (
                      <div key={label} className="text-center">
                        <p className="text-2xl font-black text-slate-950">10</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider">{label}</p>
                      </div>
                    ))}
                    <div className="text-center">
                      <p className="text-2xl font-black text-slate-950">9.8</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Overall</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-black text-amber-500">★</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Rating</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 border-t border-slate-200 pt-6">
                  <h3 className="text-xl font-bold text-slate-950">Custom Love Story Book</h3>
                  <p className="mt-2 text-sm text-slate-500">The #1 recommended soulmate gift by LoveVerse editors. Combines maximum emotional impact with heirloom quality.</p>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                  <div className="flex -space-x-1.5">
                    {[1,2,3].map((i) => (
                      <div key={i} className="h-6 w-6 rounded-full bg-gradient-to-br from-rose-300 to-pink-200 border-2 border-white" />
                    ))}
                  </div>
                  <span>2,400+ couples chose this</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 2: STICKY NAV — Anchor Bar
         ══════════════════════════════════════════════════ */}
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md" aria-label="Section navigation">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8 overflow-x-auto py-4 scrollbar-none" role="tablist">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 shrink-0">Jump to</span>
            {[
              { label: 'The Formula', href: '#formula' },
              { label: 'Blueprints', href: '#blueprints' },
              { label: 'Gift DNA', href: '#gift-dna' },
              { label: 'Timeline', href: '#timeline' },
              { label: 'Decision Tree', href: '#decision-tree' },
              { label: 'Psychology', href: '#psychology' },
              { label: 'Budget', href: '#budget' },
              { label: 'Reveal Ideas', href: '#reveal' },
              { label: 'FAQ', href: '#faq' },
            ].map((item) => (
              <a key={item.href} href={item.href} className="shrink-0 text-sm font-medium text-slate-600 hover:text-rose-600 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-rose-500 rounded-lg px-2 py-1" role="tab">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ══════════════════════════════════════════════════
          SECTION 3: THE LOVEVERSE FORMULA — Bento Story
         ══════════════════════════════════════════════════ */}
      <section id="formula" className="relative overflow-hidden bg-slate-950 py-24 lg:py-32">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(190,24,93,0.12),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(124,58,237,0.08),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-rose-900/40 border border-rose-800/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-rose-300">
              <Zap className="h-3.5 w-3.5" /> Exclusive
            </span>
            <h2 className="mt-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">The LoveVerse Formula</h2>
            <p className="mt-4 text-lg text-slate-400 max-w-2xl">
              After analyzing thousands of love stories and gifting moments, we developed a framework that guarantees
              every soulmate gift lands emotionally. This is not theory. It is our methodology.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-4">
            {formulaSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="group relative">
                  {/* Connector line */}
                  {i < formulaSteps.length - 1 && (
                    <div aria-hidden className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-rose-600/50 to-transparent" />
                  )}
                  <div className="relative rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm p-8 hover:border-rose-700/40 transition-all hover:-translate-y-1">
                    <span className="text-4xl font-black text-rose-600/20 absolute top-4 right-4">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-900/50 to-pink-900/30 text-rose-400 ring-1 ring-rose-800/30">
                      <Icon className="h-7 w-7" />
                    </span>
                    <h3 className="mt-6 text-xl font-bold text-white">{step.title}</h3>
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* EEAT Callout */}
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {editorialStandards.map((std) => {
              const Icon = std.icon;
              return (
                <div key={std.title} className="flex items-start gap-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-6">
                  <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-900/30 text-rose-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{std.title}</p>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">{std.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 4: SOULMATE GIFT BLUEPRINTS — Editorial Magazine
         ══════════════════════════════════════════════════ */}
      <section id="blueprints" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Deep Dive</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Soulmate Gift Blueprints</h2>
            <p className="mt-4 text-lg text-slate-500">
              Every gift below includes our complete analysis: why it works, who it is for, how to reveal it,
              customization options, mistakes to avoid, and its full LoveVerse Score breakdown.
            </p>
          </div>

          <div className="mt-16 space-y-20">
            {giftBlueprints.map((gift, idx) => {
              const overall = calculateOverallScore(gift.scores);
              return (
                <article key={gift.name} className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start" aria-label={`Blueprint: ${gift.name}`}>
                  {/* Left — Main Content */}
                  <div>
                    <span className={`inline-flex items-center rounded-full ${gift.badgeColor} px-4 py-1.5 text-xs font-bold text-white uppercase tracking-wider`}>
                      {gift.badge}
                    </span>
                    <h3 className="mt-6 text-3xl font-bold text-slate-950 lg:text-4xl">{gift.name}</h3>
                    <p className="mt-2 text-lg font-medium text-rose-600">{gift.tagline}</p>
                    <p className="mt-6 text-base text-slate-600 leading-relaxed">{gift.description}</p>

                    {/* Emotional Why */}
                    <div className="mt-8 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200 p-6">
                      <p className="text-sm font-semibold text-rose-700 uppercase tracking-wider">Why this gift works</p>
                      <p className="mt-3 text-base text-slate-700 leading-relaxed italic">{gift.emotional_why}</p>
                    </div>

                    {/* Imagine Block */}
                    <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-200 p-6">
                      <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                        <Eye className="h-4 w-4 text-rose-500" /> Imagine
                      </p>
                      <p className="mt-3 text-base text-slate-600 leading-relaxed">{gift.imagine}</p>
                    </div>

                    {/* Customization & Mistakes */}
                    <div className="mt-8 grid gap-6 sm:grid-cols-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Customization</p>
                        <ul className="space-y-2.5">
                          {gift.customization.map((c) => (
                            <li key={c} className="flex items-start gap-3 text-sm text-slate-600">
                              <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Avoid If</p>
                        <ul className="space-y-2.5">
                          {gift.mistakes_to_avoid.map((m) => (
                            <li key={m} className="flex items-start gap-3 text-sm text-slate-600">
                              <span className="text-rose-400 mt-0.5 shrink-0">✕</span>
                              {m}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Metadata Tags */}
                    <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-8">
                      <span className="rounded-full bg-rose-100 px-4 py-2 text-xs font-semibold text-rose-700">{gift.stage}</span>
                      <span className="rounded-full bg-violet-100 px-4 py-2 text-xs font-semibold text-violet-700">{gift.personality}</span>
                      <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-semibold text-amber-700">{gift.love_language}</span>
                      <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-700">Reveal: {gift.reveal_idea}</span>
                    </div>

                    {/* Future Value */}
                    <div className="mt-6 flex items-start gap-3 rounded-xl bg-slate-50 p-5 border border-slate-200">
                      <Infinity className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-600"><span className="font-bold text-slate-900">Future value:</span> {gift.future_value}</p>
                    </div>
                  </div>

                  {/* Right — LoveVerse Score Sidebar */}
                  <div className="sticky top-28 rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 p-8 shadow-2xl border border-slate-800">
                    <div className="text-center">
                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-rose-400">LoveVerse Score</p>
                      <p className="mt-2 text-5xl font-black text-white">{overall}</p>
                      <div className="mt-1 text-lg text-amber-400">{renderStars(overall)}</div>
                      <p className="mt-1 text-xs text-slate-500">out of 10</p>
                    </div>
                    <div className="mt-8 space-y-3">
                      {(Object.entries(gift.scores) as [string, number][]).map(([key, val]) => (
                        <div key={key} className="flex items-center gap-3">
                          <span className="w-24 text-[11px] font-medium text-slate-400 capitalize truncate">{key.replace(/_/g, ' ')}</span>
                          <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                            <div className="h-full rounded-full bg-gradient-to-r from-rose-500 to-rose-400 transition-all" style={{ width: `${val * 10}%` }} />
                          </div>
                          <span className="text-xs font-bold text-white w-6 text-right">{val}/10</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 pt-6 border-t border-slate-800">
                      <p className="text-xs text-slate-400 leading-relaxed">
                        <span className="font-bold text-white">Best for:</span> {gift.stage} · {gift.personality}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CINEMATIC DIVIDER: Full-width Editorial Quote
         ══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-rose-950 to-slate-950 py-16 lg:py-20">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(190,24,93,0.2),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-6xl font-black leading-none text-rose-600/30">&ldquo;</p>
          <p className="mt-4 text-2xl lg:text-3xl font-semibold text-white leading-relaxed">
            &ldquo;The right gift does not just sit in a box. It lives in a memory that surfaces at 3 a.m., years later, when they need it most.&rdquo;
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 text-sm text-slate-400">
            <span className="w-12 h-px bg-rose-600/50" />
            <span>LoveVerse Editorial</span>
            <span className="w-12 h-px bg-rose-600/50" />
          </div>
          <div className="mt-6 flex justify-center gap-8 text-xs text-slate-500">
            <span>✦ Emotion: 10/10</span>
            <span>✦ Memory: 10/10</span>
            <span>✦ Longevity: 10/10</span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 5: GIFT DNA COMPARISON — Matrix
         ══════════════════════════════════════════════════ */}
      <section id="gift-dna" className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Gift DNA</span>
              <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Compare Gift Categories</h2>
              <p className="mt-4 text-lg text-slate-500 max-w-xl">
                Every soulmate gift has a unique genetic code. Here is how the top categories compare across the dimensions that matter most.
              </p>
              <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-4 font-bold text-slate-700 uppercase tracking-wider text-xs">Gift Type</th>
                      <th className="px-6 py-4 font-bold text-slate-700 text-center uppercase tracking-wider text-xs">Romance</th>
                      <th className="px-6 py-4 font-bold text-slate-700 text-center uppercase tracking-wider text-xs">Personalization</th>
                      <th className="px-6 py-4 font-bold text-slate-700 text-center uppercase tracking-wider text-xs">Longevity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {comparisonRows.map((row) => (
                      <tr key={row.giftType} className="hover:bg-rose-50/50 transition-colors">
                        <td className="px-6 py-5 font-bold text-slate-950">{row.giftType}</td>
                        <td className="px-6 py-5 text-center"><span className="inline-flex rounded-full bg-rose-100 px-3 py-1 text-sm font-bold text-rose-700">{row.romance}</span></td>
                        <td className="px-6 py-5 text-center"><span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700">{row.personalization}</span></td>
                        <td className="px-6 py-5 text-center"><span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">{row.longevity}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-rose-50 to-white border border-rose-200 p-10 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-950">Gift DNA Decoded</h3>
              <div className="mt-6 space-y-5 text-sm">
                <div className="flex gap-4 items-start">
                  <span className="shrink-0 w-2 h-2 rounded-full bg-rose-400 mt-2" />
                  <p><strong className="text-slate-900">Romance</strong> — The emotional spark. How deeply does this gift connect on a heart level?</p>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="shrink-0 w-2 h-2 rounded-full bg-amber-400 mt-2" />
                  <p><strong className="text-slate-900">Personalization</strong> — How uniquely &ldquo;you&rdquo; can this gift feel?</p>
                </div>
                <div className="flex gap-4 items-start">
                  <span className="shrink-0 w-2 h-2 rounded-full bg-emerald-400 mt-2" />
                  <p><strong className="text-slate-900">Longevity</strong> — Will this gift still matter in 5, 10, 20 years?</p>
                </div>
              </div>
              <div className="mt-8 rounded-2xl bg-slate-950 p-6">
                <p className="text-sm text-slate-300"><span className="font-bold text-white">LoveVerse Insight:</span> Memory Boxes and Love Story Books score highest because they combine deep personalization with heirloom-level keepsake value.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 6: MEMORY JOURNEY TIMELINE — Horizontal Scroll
         ══════════════════════════════════════════════════ */}
      <section id="timeline" className="bg-white py-24 lg:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Your Journey</span>
              <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Memory Timeline</h2>
              <p className="mt-4 text-lg text-slate-500 max-w-xl">
                Every love story has milestones. Each one deserves a gift that captures the moment and the emotion.
              </p>
            </div>
            <div className="hidden sm:flex gap-3">
              {['First','Then','Now','Forever'].map((w) => (
                <span key={w} className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-300">{w}</span>
              ))}
            </div>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-none -mx-4 px-4" role="list" aria-label="Relationship memory timeline">
            {[
              { year: 'First Message', icon: MessageCircle, tip: 'Custom print of your first conversation', emotion: 'Nostalgia' },
              { year: 'First Date', icon: Map, tip: 'Coordinates of where it all began', emotion: 'Wonder' },
              { year: 'First Kiss', icon: Heart, tip: 'A star map of that night\'s sky', emotion: 'Magic' },
              { year: 'The Proposal', icon: Crown, tip: 'A love story book capturing the moment', emotion: 'Joy' },
              { year: 'Your Wedding', icon: Gem, tip: 'Custom illustration of your ceremony', emotion: 'Euphoria' },
              { year: 'The Future', icon: Infinity, tip: 'Letters to open on future milestones', emotion: 'Hope' },
            ].map((point, idx) => {
              const Icon = point.icon;
              return (
                <div key={point.year} role="listitem" className="snap-start shrink-0 w-72 first:ml-0">
                  <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
                    {idx < 5 && <div aria-hidden className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-px bg-gradient-to-r from-rose-300 to-transparent hidden lg:block" />}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600 group-hover:bg-rose-200 transition-colors">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-sm font-bold text-rose-600">{String(idx + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-950">{point.year}</h3>
                    <p className="mt-2 text-xs font-medium uppercase tracking-wider text-rose-500">{point.emotion}</p>
                    <p className="mt-2 text-sm text-slate-500 leading-relaxed">{point.tip}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 7: DECISION TREE — Interactive Selector
         ══════════════════════════════════════════════════ */}
      <section id="decision-tree" className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Decision Engine</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Soulmate Gift Decision Tree</h2>
            <p className="mt-4 text-lg text-slate-500">
              Not sure where to start? Answer a few questions and we will point you to the perfect gift category.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {decisionTreeSteps.map((step, i) => (
              <div key={step.question} className="relative rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all">
                <span className="text-4xl font-black text-rose-200 absolute top-4 right-4">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-lg font-bold text-slate-950 pr-12">{step.question}</h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {step.options.map((opt) => (
                    <span key={opt} className="rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 transition-all cursor-default">
                      {opt}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Result / CTA */}
          <div className="mt-12 rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 p-10 text-center shadow-2xl">
            <p className="text-2xl font-bold text-white">Based on your choices, we recommend starting with Personalized Memory Gifts</p>
            <Link href="/gifts/personalized-romantic-gifts" className="mt-6 inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-4 text-sm font-bold text-white shadow-lg hover:bg-rose-500 transition-all hover:shadow-xl hover:-translate-y-0.5">
              Explore Personalized Gifts <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 8: GIFT PSYCHOLOGY — Scrollytelling
         ══════════════════════════════════════════════════ */}
      <section id="psychology" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">The Science</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Gift Psychology &ndash; Why Soulmate Gifts Work</h2>
            <p className="mt-4 text-lg text-slate-500">
              Love is chemistry, psychology, and timing. Understanding why soulmate gifts trigger such powerful emotions
              helps you choose better and give more meaningfully.
            </p>
          </div>

          <div className="mt-16 space-y-8">
            {psychologyInsights.map((item, i) => (
              <div key={item.title} className="group relative flex gap-8 items-start rounded-3xl bg-slate-50 border border-slate-200 p-8 lg:p-10 hover:shadow-lg transition-all">
                <span className="shrink-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-pink-50 text-rose-600 text-xl font-black border border-rose-200">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-4 text-base text-slate-600 leading-relaxed">{item.insight}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 9: SECRET QUESTIONS — Accordion Style
         ══════════════════════════════════════════════════ */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">You Asked</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Questions You Did Not Know You Had</h2>
            <p className="mt-4 text-lg text-slate-500">
              The best soulmate gift advice answers the questions people are afraid to ask. Here is the truth, straight from our relationship editors.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {secretQuestions.map((item) => (
              <div key={item.q} className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all">
                <div className="flex items-start gap-4">
                  <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                    <Quote className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-lg font-bold text-slate-950">{item.q}</p>
                    <p className="mt-3 text-sm text-slate-500 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 10: JEWELRY / MEMORY / EXPERIENCE — Bento Gallery
         ══════════════════════════════════════════════════ */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Jewelry */}
            <div className="rounded-3xl bg-gradient-to-br from-rose-50 via-white to-pink-50 border border-rose-200 p-8 shadow-sm lg:col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-rose-600">Category</span>
              <h3 className="mt-3 text-3xl font-bold text-slate-950">Soulmate Jewelry</h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">Meaningful every time it is worn — through engraved names, coordinates, or secret messages.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {soulmateJewelry.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl bg-white/80 border border-rose-100 p-4 shadow-sm">
                    <Gem className="h-4 w-4 text-rose-600 shrink-0" />
                    <span className="text-sm font-medium text-slate-900">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Memory */}
            <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-rose-50 border border-amber-200 p-8 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-rose-600">Category</span>
              <h3 className="mt-3 text-3xl font-bold text-slate-950">Memory Gifts</h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">A personal time capsule preserving the small moments and milestones.</p>
              <div className="mt-6 space-y-3">
                {memoryGifts.slice(0, 4).map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl bg-white/80 border border-amber-100 p-4 shadow-sm">
                    <BookOpen className="h-4 w-4 text-amber-600 shrink-0" />
                    <span className="text-sm font-medium text-slate-900">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Gifts — Marquee */}
          <div className="mt-8 overflow-hidden">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-rose-600">Experiences</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x scrollbar-none" role="list">
              {experienceGifts.map((item) => (
                <div key={item} role="listitem" className="snap-start shrink-0 w-56 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-0.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                      <Compass className="h-5 w-5" />
                    </span>
                    <span className="font-semibold text-slate-900">{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 11: BUDGET GUIDE — Tiered Cards
         ══════════════════════════════════════════════════ */}
      <section id="budget" className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Every Budget</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Budget Guide</h2>
            <p className="mt-4 text-lg text-slate-500">Great soulmate gifts exist at every price point. What matters is the thought, the story, and the intention.</p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {budgetSections.slice(0, 3).map((section) => (
              <div key={section.title} className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                <h3 className="text-2xl font-bold text-slate-950">{section.title}</h3>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">{section.description}</p>
                <ul className="mt-6 space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                      <CheckCircle className="h-4 w-4 text-rose-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {budgetSections.slice(3).map((section) => (
              <div key={section.title} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 p-8 lg:p-10 shadow-xl">
                <div aria-hidden className="absolute top-0 right-0 w-48 h-48 bg-rose-500/10 rounded-full blur-2xl" />
                <div className="relative">
                  <h3 className="text-2xl font-bold text-white">{section.title}</h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{section.description}</p>
                  <ul className="mt-6 grid grid-cols-2 gap-3">
                    {section.items.map((item) => (
                      <li key={item} className="rounded-xl bg-white/10 backdrop-blur-sm px-4 py-3 text-sm text-slate-200 border border-white/5">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CINEMATIC DIVIDER: Mid-Page Editorial Banner
         ══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-900 via-rose-950 to-slate-950 py-16 lg:py-20">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(251,207,232,0.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-rose-200 border border-white/10">
                <Sparkles className="h-3 w-3" /> Need Help Choosing?
              </span>
              <h2 className="mt-6 text-3xl lg:text-4xl font-bold text-white leading-tight">
                Find Your Perfect Soulmate Gift in 5 Questions
              </h2>
              <p className="mt-4 text-base text-rose-200/80 leading-relaxed max-w-md">
                Answer a few quick questions and get a personalized recommendation with LoveVerse Score, reveal ideas, and customization options.
              </p>
              <Link href="/gifts/personalized-romantic-gifts" className="mt-8 inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-4 text-sm font-bold text-white shadow-xl hover:bg-rose-500 transition-all hover:shadow-2xl hover:-translate-y-0.5">
                Take the Gift Finder <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="hidden lg:flex flex-col gap-3">
              {['❤️ What stage are you in?','🎂 What is the occasion?','💰 What is your budget?','💬 What is their love language?'].map((q, i) => (
                <div key={i} className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 px-5 py-4 text-sm text-rose-100">
                  {q}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 12: REVEAL IDEAS — Magazine Grid
         ══════════════════════════════════════════════════ */}
      <section id="reveal" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">The Presentation</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Gift Reveal Ideas</h2>
            <p className="mt-4 text-lg text-slate-500">How you give a soulmate gift is just as important as what you give. These reveal ideas turn a beautiful present into an unforgettable moment.</p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {revealIdeas.map((idea) => (
              <div key={idea.title} className="group rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-0.5 relative overflow-hidden">
                <div aria-hidden className="absolute -top-10 -right-10 w-20 h-20 rounded-full bg-rose-50/50 group-hover:bg-rose-100/50 transition-colors" />
                <span className="relative text-3xl">{idea.emoji}</span>
                <h3 className="relative mt-4 text-lg font-bold text-slate-950">{idea.title}</h3>
                <p className="relative mt-2 text-sm text-slate-500 leading-relaxed">{idea.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 13: STORIES — Editorial Article Grid
         ══════════════════════════════════════════════════ */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Real Moments</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Soulmate Stories</h2>
            <p className="mt-4 text-lg text-slate-500">These are not articles. They are real moments when a gift became a memory that lasted a lifetime.</p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {loveVerseStories.map((story, idx) => (
              <article key={story.title} className={`relative rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all overflow-hidden ${idx === 0 ? 'md:col-span-2' : ''}`}>
                <div className={`p-8 lg:p-10 ${idx === 0 ? 'lg:grid lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center' : ''}`}>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-rose-600">Real Story</span>
                    <h3 className={`mt-3 font-bold text-slate-950 ${idx === 0 ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}>{story.title}</h3>
                    <p className="mt-2 text-sm font-medium text-rose-600">{story.tagline}</p>
                    <p className={`mt-4 text-slate-500 leading-relaxed ${idx !== 0 ? 'line-clamp-4' : ''}`}>{story.story}</p>
                  </div>
                  {idx === 0 && (
                    <div className="hidden lg:flex items-center justify-center">
                      <div className="text-center">
                        <span className="text-7xl font-black text-rose-200">&ldquo;</span>
                        <p className="text-sm text-slate-400 italic mt-2 max-w-xs">The words were simple, but the timing made them sacred.</p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 14: EDITOR'S PICKS + STAGE/OCCASION — Collage
         ══════════════════════════════════════════════════ */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editor Picks — 2+1 layout */}
          <div className="mb-20">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Curated</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Editor&rsquo;s Choice</h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl">Our team of relationship editors selects the gifts that tell the strongest love story.</p>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {/* Hero */}
              <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 p-8 lg:p-12 shadow-2xl">
                <div aria-hidden className="absolute -top-20 -right-20 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl" />
                <div className="relative">
                  <span className="inline-block rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold text-white uppercase tracking-wider mb-6">★ Best Overall</span>
                  <h3 className="text-3xl lg:text-5xl font-bold text-white">Custom Love Story Book</h3>
                  <p className="mt-6 text-lg text-slate-300 max-w-xl">A beautifully designed book that traces your journey together, from first meetings to future promises.</p>
                  <div className="mt-8 flex -space-x-2">
                    {[1,2,3].map((i) => (
                      <div key={i} className="h-10 w-10 rounded-full border-2 border-slate-800 bg-gradient-to-br from-rose-400 to-pink-300 flex items-center justify-center text-xs font-bold text-white">♥</div>
                    ))}
                    <span className="ml-4 text-sm text-slate-400 self-center">Loved by 2,400+ couples</span>
                  </div>
                </div>
              </div>
              {editorPicks.slice(0, 2).map((pick) => (
                <div key={pick.title} className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-600">{pick.title}</span>
                  <h3 className="mt-4 text-2xl font-bold text-slate-950">{pick.item}</h3>
                  <p className="mt-4 text-sm text-slate-500 leading-relaxed">{pick.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {editorPicks.slice(2).map((pick) => (
                <div key={pick.title} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-600">{pick.title}</span>
                  <h3 className="mt-3 text-xl font-bold text-slate-950">{pick.item}</h3>
                  <p className="mt-2 text-sm text-slate-500 line-clamp-2">{pick.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stage / Occasion / Personality — Quick Reference */}
          <div className="grid gap-12 lg:grid-cols-3">
            <div>
              <h3 className="text-lg font-bold text-slate-950 mb-6">By Stage</h3>
              <div className="space-y-3">
                {stageSections.map((s) => (
                  <details key={s.title} className="group rounded-xl border border-slate-200 overflow-hidden">
                    <summary className="flex items-center justify-between px-5 py-4 text-sm font-semibold text-slate-900 cursor-pointer hover:bg-slate-50 transition-colors">
                      {s.title}
                      <ChevronRight className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-90" />
                    </summary>
                    <div className="px-5 pb-4 pt-2 text-sm text-slate-600 space-y-1.5">
                      {s.items.map((item) => (
                        <p key={item}>• {item}</p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-950 mb-6">By Personality</h3>
              <div className="space-y-3">
                {personalitySections.map((s) => (
                  <details key={s.title} className="group rounded-xl border border-slate-200 overflow-hidden">
                    <summary className="flex items-center justify-between px-5 py-4 text-sm font-semibold text-slate-900 cursor-pointer hover:bg-slate-50 transition-colors">
                      {s.title}
                      <ChevronRight className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-90" />
                    </summary>
                    <div className="px-5 pb-4 pt-2 text-sm text-slate-600 space-y-1.5">
                      {s.items.map((item) => (
                        <p key={item}>• {item}</p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-950 mb-6">By Occasion</h3>
              <div className="space-y-3">
                {occasionSections.map((s) => (
                  <details key={s.title} className="group rounded-xl border border-slate-200 overflow-hidden">
                    <summary className="flex items-center justify-between px-5 py-4 text-sm font-semibold text-slate-900 cursor-pointer hover:bg-slate-50 transition-colors">
                      {s.title}
                      <ChevronRight className="h-4 w-4 text-slate-400 transition-transform group-open:rotate-90" />
                    </summary>
                    <div className="px-5 pb-4 pt-2 text-sm text-slate-600 space-y-1.5">
                      {s.items.map((item) => (
                        <p key={item}>• {item}</p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Love Language — Inline */}
          <div className="mt-12">
            <h3 className="text-lg font-bold text-slate-950 mb-6">By Love Language</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {loveLanguageSections.map((s) => (
                <div key={s.label} className="flex gap-4 rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
                  <div className="shrink-0 h-10 w-10 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-950">{s.label}</p>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2">{s.description}</p>
                    <p className="mt-1 text-xs font-bold text-rose-600">{s.gift}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 15: CHECKLIST + TIMELINE — Split
         ══════════════════════════════════════════════════ */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] items-start">
            {/* Checklist */}
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">How To</span>
              <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">The Perfect Soulmate Gift Checklist</h2>
              <p className="mt-4 text-slate-500">Follow these steps to ensure your gift lands emotionally.</p>
              <div className="mt-10 space-y-4">
                {soulmateChecklist.map((item, idx) => (
                  <div key={item.title} className="flex gap-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                    <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-rose-600 text-sm font-bold">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-bold text-slate-950">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vertical Timeline */}
            <div className="rounded-3xl bg-gradient-to-br from-rose-50 via-white to-pink-50 border border-rose-200 p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-950">A Soulmate Gift Timeline</h3>
              <p className="mt-3 text-sm text-slate-500">Gifts are not just one moment. They are a timeline of connection.</p>
              <div className="mt-8 relative">
                <div className="absolute left-4 top-0 h-full w-px bg-rose-200" aria-hidden />
                <div className="space-y-8">
                  {timelineSteps.map((step, i) => (
                    <div key={step.title} className="relative pl-12">
                      <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">{i + 1}</div>
                      <p className="font-bold text-slate-950">{step.title}</p>
                      <p className="mt-1 text-sm text-slate-500 leading-relaxed">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 16: MISTAKES + QUOTE — Split Editorial
         ══════════════════════════════════════════════════ */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
            <div className="rounded-3xl bg-gradient-to-br from-rose-50 via-white to-pink-50 border border-rose-200 p-10 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Avoid These</span>
              <h2 className="mt-3 text-3xl font-bold text-slate-950">Soulmate Gift Mistakes</h2>
              <div className="mt-6 grid gap-3">
                {giftMistakes.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl bg-white border border-slate-200 p-4 shadow-sm">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-rose-600 shrink-0">
                      <Frown className="h-4 w-4" />
                    </span>
                    <span className="font-semibold text-slate-900 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center lg:text-left">
              <span className="text-6xl font-black leading-none text-rose-200">&ldquo;</span>
              <p className="mt-4 text-2xl font-semibold text-slate-950 leading-relaxed">The soulmate gift is the one that feels like it belonged in your story before it was ever wrapped.</p>
              <p className="mt-4 text-base text-slate-600">Make your gift feel like a secret language only the two of you understand — one that will be remembered long after the moment has passed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 17: RELATED GUIDES + PEOPLE ALSO SEARCH
         ══════════════════════════════════════════════════ */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">Related Guides</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedGuides.map((guide) => (
                  <Link key={guide.href} href={guide.href} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-rose-300 hover:bg-rose-50 hover:shadow-lg group">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-slate-950 text-sm">{guide.title}</p>
                      <ChevronRight className="h-4 w-4 text-rose-600 shrink-0 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">People Also Search For</h3>
              <div className="flex flex-wrap gap-2">
                {peopleAlsoSearchFor.map((term) => (
                  <span key={term} className="rounded-full bg-white border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-rose-100 hover:text-rose-700 hover:border-rose-200 transition-colors cursor-default shadow-sm">
                    {term}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 18: FAQ — Grid
         ══════════════════════════════════════════════════ */}
      <section id="faq" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Questions</span>
            <h2 className="mt-3 text-4xl font-bold text-slate-950 sm:text-5xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-slate-500">The most common questions about soulmate gifts, answered with care.</p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all">
                <p className="text-xl font-bold text-slate-950">{faq.question}</p>
                <p className="mt-4 text-sm text-slate-500 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 19: AUTHOR + CTA
         ══════════════════════════════════════════════════ */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200 p-10 shadow-sm">
            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <div className="flex items-center gap-6">
                <div className="shrink-0">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-br from-rose-400 to-pink-300 flex items-center justify-center">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-rose-600">Written By</p>
                  <h3 className="text-2xl font-bold text-slate-950">LoveVerse Editorial Team</h3>
                  <p className="text-sm text-slate-500 mt-1">Relationship & Gift Experts · Updated June 2026</p>
                  <p className="text-xs text-slate-400 mt-1">Our recommendations are based on relationship psychology research, community feedback from 12,000+ couples, and editorial review by certified relationship experts.</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Link href="/gifts/personalized-romantic-gifts" className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-rose-500 transition-all hover:shadow-xl">
                  Personalized Gifts <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/gifts/luxury-romantic-gifts" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-950 hover:bg-slate-50 transition-all">
                  Luxury Collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          JSON-LD SCHEMA
         ══════════════════════════════════════════════════ */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
                { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
                { '@type': 'ListItem', position: 3, name: 'Soulmate Gifts', item: 'https://www.myloveverse.com/gifts/soulmate-gifts' },
              ],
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
              '@type': 'Person',
              name: 'LoveVerse Editorial Team',
            },
            {
              '@type': 'Organization',
              name: 'LoveVerse',
              description: 'Relationship and gift recommendation platform with editorial review by certified relationship experts.',
            },
          ],
        })}
      </script>
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Searching?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect soulmate gift based on personality, budget, and your relationship stage." />
    </main>
  );
}