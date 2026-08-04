'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  Sparkles,
  Star,
  Gift,
  Diamond,
  MapPin,
  Compass,
  BookOpen,
  Clock3,
  DollarSign,
  Lightbulb,
  Globe,
  ChevronRight,
  Flag,
  Moon,
  Sun,
  Zap,
  Plane,
  Coffee,
  Cpu,
  Briefcase,
  GraduationCap,
  Stethoscope,
  Wrench,
  Shield,
  Award,
  CheckCircle2,
  Quote,
  ArrowUp,
  Menu,
  Search,
  X,
  ChevronDown,
  ChevronLeft,
  Scale,
  ThumbsUp,
  Users,
  Calendar,
  CheckSquare,
  AlertCircle,
  HelpCircle,
  ExternalLink,
  Bookmark,
  Infinity,
  Gem,
  Gift as GiftIcon,
  Camera,
  Music,
  Palette,
  TreePine,
  Utensils,
  Tent,
  Sailboat,
  Bath,
  Sparkle,
  ArrowRight,
} from 'lucide-react';

// ─── FRAMER MOTION ───────────────────────────────────────────
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback, useRef } from 'react';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

// ─── EASING ─────────────────────────────────────────────────
const easeOut = [0.25, 0.1, 0.25, 1] as const;

// ─── TYPOGRAPHY VARIANTS ─────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: easeOut },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

// ─── DATA ─────────────────────────────────────────────────────
const featuredCollections = [
  {
    title: 'Luxury Gifts',
    description: 'Indulgent, timeless pieces crafted for those who appreciate the finest things in life.',
    href: '#luxury-gifts',
    gradient: 'from-[#111111] to-[#2a2a2a]',
    icon: Diamond,
    badge: 'Premium',
  },
  {
    title: 'Romantic Experiences',
    description: 'Shared moments that become cherished memories — from candlelit dinners to weekend escapes.',
    href: '#experience-gifts',
    gradient: 'from-[#1a1a2e] to-[#16213e]',
    icon: Heart,
    badge: 'Popular',
  },
  {
    title: 'Personalized Keepsakes',
    description: 'Custom treasures that tell your unique love story through every engraved detail.',
    href: '#personalized-gifts',
    gradient: 'from-[#2d1b00] to-[#3d2b10]',
    icon: Star,
    badge: 'Trending',
  },
  {
    title: 'Proposal Gifts',
    description: 'Extraordinary gestures designed for the moment you ask the question that changes everything.',
    href: '#gifts-for-couples',
    gradient: 'from-[#1a0a0a] to-[#2d1515]',
    icon: Gift,
    badge: 'Featured',
  },
];

const editorChoice = [
  {
    title: 'Best Overall',
    item: 'Love Story Keepsake Box',
    description: 'A curated box of handwritten notes, photos, and mementos that tells your relationship story in a way that feels intimate and unforgettable.',
    image: '/LoveVerse.png',
    rating: 9.8,
    bestFor: 'Couples celebrating milestones',
    budget: '$50–$150',
    planningDifficulty: 'Easy',
    timeRequired: '1–2 hours',
    romanceRating: '★★★★★',
    adventureRating: '★★☆☆☆',
  },
  {
    title: 'Best Luxury',
    item: 'Private Romantic Getaway',
    description: 'A carefully planned escape with a private dinner, luxury accommodations, and the space to celebrate your love without distractions.',
    image: '/LoveVerse.png',
    rating: 9.6,
    bestFor: 'Established couples seeking quality time',
    budget: '$500–$3,000',
    planningDifficulty: 'Medium',
    timeRequired: '3–7 days',
    romanceRating: '★★★★★',
    adventureRating: '★★★★☆',
  },
  {
    title: 'Best Personalized',
    item: 'Custom Star Map',
    description: 'A framed star map showing the exact night the two of you met, first said I love you, or shared your favorite moment together.',
    image: '/LoveVerse.png',
    rating: 9.4,
    bestFor: 'Sentimental partners and milestone anniversaries',
    budget: '$30–$120',
    planningDifficulty: 'Easy',
    timeRequired: '30 minutes to order',
    romanceRating: '★★★★★',
    adventureRating: '★☆☆☆☆',
  },
];

const bestGifts = [
  { name: 'Love Story Book', description: 'A professionally bound book of your relationship — photos, letters, and milestones in one beautiful volume.', bestFor: 'Anniversaries & long-term couples', budget: '$40–$90', icon: BookOpen },
  { name: 'Custom Jewelry', description: 'Engraved necklaces, coordinate bracelets, or birthstone rings that carry meaning close to the heart.', bestFor: 'Romantic partners at any stage', budget: '$50–$500', icon: Diamond },
  { name: 'Memory Box', description: 'A curated collection of keepsakes — ticket stubs, notes, photos — that capture your journey together.', bestFor: 'Sentimental partners', budget: '$25–$80', icon: Gift },
  { name: 'Romantic Getaway', description: 'An escape to a cozy cabin, beach resort, or mountain retreat designed for connection.', bestFor: 'Adventurous couples', budget: '$300–$2,500', icon: Plane },
  { name: 'Custom Portrait', description: 'An illustrated or painted portrait of the two of you, capturing a favorite moment or style.', bestFor: 'Creative partners', budget: '$50–$200', icon: Palette },
  { name: 'Love Letter Collection', description: 'A set of heartfelt handwritten letters — or a premium printed collection — expressing your feelings.', bestFor: 'Deeply romantic souls', budget: '$15–$60', icon: Heart },
  { name: 'Star Map', description: 'A celestial chart of the night sky from your most meaningful date.', bestFor: 'Dreamers & stargazers', budget: '$30–$120', icon: Sparkles },
  { name: 'Experience Voucher', description: 'A ticket to a shared adventure — cooking class, hot air balloon, spa day, or concert.', bestFor: 'Experience-seekers', budget: '$50–$500', icon: Compass },
  { name: 'Photo Album', description: 'A beautifully designed album documenting your favorite memories together.', bestFor: 'Visual storytellers', budget: '$25–$100', icon: Camera },
  { name: 'Luxury Watch', description: 'A timeless timepiece with a personal engraving that marks your anniversary.', bestFor: 'Style-conscious partners', budget: '$200–$2,000', icon: Clock3 },
];

const luxuryItems = [
  { name: 'Luxury Jewelry', description: 'Designer necklaces, diamond studs, or custom gemstone pieces that last a lifetime.', bestFor: 'Elegant partners', budget: '$500–$5,000', icon: Diamond },
  { name: 'Private Dinner', description: 'A chef-curated dining experience at home or an exclusive restaurant with a personal menu.', bestFor: 'Foodie couples', budget: '$200–$1,000', icon: Utensils },
  { name: 'Luxury Resort', description: 'A 5-star weekend escape with spa access, fine dining, and breathtaking views.', bestFor: 'Relaxation seekers', budget: '$800–$4,000', icon: Bath },
  { name: 'Designer Accessories', description: 'Handbags, scarves, belts, or shoes from the world\'s most celebrated fashion houses.', bestFor: 'Fashion lovers', budget: '$300–$3,000', icon: Gem },
  { name: 'Fine Fragrance Collection', description: 'A curated set of niche perfumes or colognes that become their signature scent.', bestFor: 'Scent-driven romantics', budget: '$100–$500', icon: Sparkle },
];

const personalizedItems = [
  { name: 'Custom Star Map', description: 'A framed print of the stars from your most meaningful night together.', bestFor: 'Dreamers', budget: '$30–$120', icon: Star },
  { name: 'Coordinates Jewelry', description: 'Necklace or bracelet engraved with the GPS coordinates of where you met, got engaged, or married.', bestFor: 'Minimalist romantics', budget: '$40–$200', icon: MapPin },
  { name: 'Photo Album', description: 'A premium lay-flat album printed on archival paper with your story in pictures.', bestFor: 'Memory keepers', budget: '$35–$150', icon: Camera },
  { name: 'Custom Portrait', description: 'An original illustration or watercolor of the two of you by a commissioned artist.', bestFor: 'Art lovers', budget: '$50–$250', icon: Palette },
  { name: 'Memory Book', description: 'A fill-in-the-blank keepsake book that captures your relationship timeline.', bestFor: 'Journaling couples', budget: '$20–$60', icon: BookOpen },
];

const experienceItems = [
  { name: 'Private Dinner', description: 'An intimate candlelit dinner with a personal chef and custom menu.', bestFor: 'Romantic evenings', budget: '$150–$600', icon: Heart },
  { name: 'Weekend Escape', description: 'A two-day retreat to a charming bed & breakfast or luxury glampsite.', bestFor: 'Busy couples needing recharge', budget: '$400–$1,500', icon: Tent },
  { name: 'Spa Day', description: 'Couples massage, facials, and wellness treatments at a premier spa.', bestFor: 'Stress relief', budget: '$200–$800', icon: Bath },
  { name: 'Hot Air Balloon', description: 'A sunrise or sunset balloon ride with champagne and panoramic views.', bestFor: 'Adventurous spirits', budget: '$250–$600', icon: Sailboat },
  { name: 'Wine Tasting', description: 'A guided tour of vineyards with curated wine and cheese pairings.', bestFor: 'Connoisseurs', budget: '$80–$250', icon: Coffee },
  { name: 'Cooking Class', description: 'A couples cooking class where you learn to make a romantic meal together.', bestFor: 'Hands-on learners', budget: '$60–$200', icon: Utensils },
];

const relationshipLength = [
  { label: '1 Month', tip: 'Sweet and simple. A handwritten note, a single flower, or a small token that says "I\'m glad we met."', icon: Heart },
  { label: '6 Months', tip: 'A photo from your favorite memory together, a charm with a shared meaning, or an experience that builds on what you\'ve started.', icon: Sparkles },
  { label: '1 Year', tip: 'Celebrate the milestone with a custom keepsake, a romantic dinner, or a piece of jewelry that marks your first year.', icon: Star },
  { label: '5 Years', tip: 'Choose something that honors your journey: a curated memory book, a luxury getaway, or a meaningful upgrade to something they love.', icon: Diamond },
  { label: '10 Years', tip: 'A decade deserves something extraordinary. Consider a legacy gift, a renewal ceremony, or an heirloom-quality piece.', icon: Globe },
];

const personalitySections = [
  { label: 'Romantic', icon: Heart, items: ['Candles & Roses', 'Love Letter Set', 'Satin Robe'] },
  { label: 'Luxury', icon: Diamond, items: ['Designer Jewelry', 'Private Suite', 'Curated Gift Box'] },
  { label: 'Adventure', icon: Zap, items: ['Hot Air Balloon', 'Weekend Escape', 'Adventure Tour'] },
  { label: 'Travel', icon: Plane, items: ['Travel Journal', 'Couples Passport Holder', 'Photo Travel Map'] },
  { label: 'Foodie', icon: Coffee, items: ['Wine Tasting', 'Private Cooking Class', 'Charcuterie Gift Set'] },
  { label: 'Creative', icon: Lightbulb, items: ['DIY Keepsake Kit', 'Custom Art Print', 'Scrapbook'] },
];

const zodiacSections = [
  { sign: 'Aries', element: 'Fire', gift: 'Adventure experience, bold red jewelry, or a spontaneous weekend trip.' },
  { sign: 'Taurus', element: 'Earth', gift: 'Luxury spa set, gourmet gift basket, or a high-quality cashmere throw.' },
  { sign: 'Gemini', element: 'Air', gift: 'A witty custom book, tech gadget, or tickets to a show or event.' },
  { sign: 'Cancer', element: 'Water', gift: 'A sentimental memory box, custom family portrait, or a cozy home experience.' },
  { sign: 'Leo', element: 'Fire', gift: 'Designer accessories, a statement watch, or a glamorous photoshoot experience.' },
  { sign: 'Virgo', element: 'Earth', gift: 'A curated self-care kit, personalized planner, or a high-quality leather journal.' },
  { sign: 'Libra', element: 'Air', gift: 'Beautiful art piece, luxury perfume, or a couples painting class.' },
  { sign: 'Scorpio', element: 'Water', gift: 'A deep, personal letter set, a private intimate dinner, or a mystery getaway.' },
  { sign: 'Sagittarius', element: 'Fire', gift: 'Travel gear, an adventure voucher, or a bucket list journal for two.' },
  { sign: 'Capricorn', element: 'Earth', gift: 'A timeless watch, investment jewelry, or a luxury business accessory.' },
  { sign: 'Aquarius', element: 'Air', gift: 'A unique tech gift, subscription to a creative service, or a donation in their name.' },
  { sign: 'Pisces', element: 'Water', gift: 'A dreamy star map, music box, or a romantic beach escape.' },
];

const occupationSections = [
  { role: 'Doctors', icon: Stethoscope, gift: 'A premium stethoscope engraving, spa recovery kit, or a luxury watch for the wrist that saves lives.' },
  { role: 'Teachers', icon: GraduationCap, gift: 'A personalized classroom plaque, a weekend retreat, or a curated relaxation box for after-school hours.' },
  { role: 'Engineers', icon: Cpu, gift: 'A high-end gadget, a custom mechanical keyboard, or a subscription to a premium tech service.' },
  { role: 'Entrepreneurs', icon: Briefcase, gift: 'A leather-bound planner, a networking experience, or a luxury desk accessory that inspires.' },
];

const stageSections = [
  { title: 'New Relationship', description: 'Keep it sweet, simple, and sincere. Choose gifts that show you care without overwhelming them.', items: ['A handwritten letter', 'A custom charm', 'A coffee date voucher'] },
  { title: 'Dating', description: 'Focus on shared experiences and personal details that show you know each other well.', items: ['A couples cookbook', 'A photo memory book', 'A date night package'] },
  { title: 'Engaged', description: 'Choose keepsakes that honor the promise ahead and the story you are building together.', items: ['A proposal keepsake box', 'Personalized rings', 'Plan a mini celebration retreat'] },
  { title: 'Married', description: 'Celebrate the strength of your bond with gifts that feel timeless and thoughtful.', items: ['A custom anniversary book', 'Luxury bedding', 'A private dinner'] },
  { title: 'Long-Term', description: 'Choose gifts that honor the comfort, history, and shared routine of your partnership.', items: ['A memory jar', 'Anniversary tradition kit', 'A customized travel map'] },
];

const loveVerseStories = [
  {
    title: 'The Letter She Opened Ten Years Later',
    summary: 'A hidden note that waited until the right anniversary became a gift more powerful than any bouquet or jewelry box.',
    copy:
      'On their first Valentine\'s Day together, he made a decision that would echo through a decade of marriage. He wrote her a letter — not a greeting card, but a deeply personal message about who she was to him in that moment, what he hoped their future would hold, and the specific ways she had already changed his life. He sealed it in an envelope, wrote "Open on our 10th Valentine\'s Day" in careful handwriting, and placed it in a lockbox with instructions in his will about its safekeeping.\n\nFor ten years, that letter sat untouched. They moved twice, switched jobs, navigated the beautiful chaos of building a life together — the mundane and magical moments that make up a real relationship. There were years where Valentine\'s Day was celebrated with flowers and dinner, and years where it was acknowledged quietly between work deadlines and life\'s complications.\n\nOn the morning of their tenth Valentine\'s Day, he presented the lockbox. She knew what it was immediately. Her hands shook as she opened it and unfolded the letter — pages of his handwriting describing a woman he had loved so completely, even then.\n\nWhat moved her most wasn\'t the romance of those early promises. It was realizing how many of them had quietly come true. He had written about wanting to build something that lasted, and they had. He had written about wanting to see her become braver, stronger, happier — and she had grown in ways neither of them could have predicted. The letter felt like a conversation across time, proof that real love isn\'t a moment frozen in perfection. It\'s a choice renewed again and again, year after year. That letter is now framed in their bedroom, a reminder that the best gifts are sometimes those we give to the people we\'re not yet sure about — faith that they\'ll still be there when we finally need them.',
    author: 'LoveVerse Editorial',
    readTime: '5 min',
  },
  {
    title: 'The Valentine\'s Gift Hidden In A Book',
    summary: 'A thoughtfully chosen novel contained a surprise that turned a quiet night into a moment of wonder.',
    copy:
      'She had mentioned the book casually — one winter evening, scrolling through a literary magazine, pointing out a novel by her favorite author and saying, "I\'ve been meaning to read this one." He listened the way people do when they\'re paying real attention. Not just to her words, but to the longing in her voice.\n\nFor Valentine\'s Day, he wanted to do something that felt personal, not performative. He found a beautiful hardcover edition of the book and spent an evening with a jeweler\'s saw and an enormous amount of patience, carefully hollowing out a section of pages deep in the novel. Inside the cavity, he placed a delicate gold necklace with coordinates — the exact location where they met, displayed as numbers that looked like poetry to anyone who knew their story.\n\nWhen she opened the package and saw the book, there was genuine delight. She loved physical books, loved holding them, loved that specific experience of opening a new story. He sat across from her, watching as she examined the cover, read the back, and began to settle into the couch with her Valentine\'s Day gift. Twenty minutes passed. Thirty. She was completely absorbed in the narrative.\n\nThen her fingers found the hollowed section. At first, she didn\'t understand what she was feeling — a gap in the pages where there shouldn\'t be one. She investigated carefully, almost reverently, the way you do when you\'ve discovered something precious. When she pulled out the necklace and saw the coordinates, she cried in a way that surprised both of them. Not overwhelmed tears, but the quiet kind that come when you\'ve just realized someone was paying such close attention to who you are.\n\nShe now reads that book every Valentine\'s Day, always remembering the moment she discovered the gift hidden inside. And every time, it reminds her that love isn\'t always about grand gestures. Sometimes it\'s about knowing someone well enough to hide treasures in the exact place they\'ll look while being completely lost in wonder.',
    author: 'LoveVerse Editorial',
    readTime: '4 min',
  },
  {
    title: 'The Surprise Box That Started A Tradition',
    summary: 'A single surprise box became the start of an annual tradition that their whole family now celebrates.',
    copy:
      'That first year of being engaged, Valentine\'s Day felt different. She wanted to mark it, but in a way that felt authentic to them — not the typical expensive dinner or generic chocolate. So he created a box. Not a fancy container, just a beautiful wooden box wrapped in deep red ribbon.\n\nInside was an assortment of things that told their story: a printed email from the year they met (before they were dating), a screenshot of the first text that made her laugh, a handwritten note describing the specific moment he knew he wanted to marry her, a playlist with 14 songs that represented different stages of their relationship, a photograph of them from last summer on the hiking trail where he proposed, a small jar filled with folded pieces of paper — each one a reason he loved her, written in his handwriting.\n\nAt the bottom was a single promise: "Next year, we\'ll do this again. Together. And I promise to make it even more surprising than this one."\n\nWhat he didn\'t realize was how much she would treasure that box. How she would open it throughout the year, reading his love notes, listening to the playlist, revisiting the screenshots that captured the beginning of their love. When the next Valentine\'s Day came, they created a new box together, combining their stories even more deeply — her contributions, her voice, her vision mixed with his.\n\nFast forward five years and three children later. The tradition evolved. Now, the family makes multiple boxes. The kids create smaller versions for each parent, filling them with drawings and stories about why they love them. The boxes sit under the tree each February 14th, not just as gifts, but as an annual check-in with what their family is becoming.\n\nOn their most recent Valentine\'s Day, their oldest daughter asked if she could start making a box for her boyfriend. That moment made him realize something profound: the gift wasn\'t just the box. It was the tradition. It was proving, year after year, that love is built through consistent, intentional effort — through remembering, documenting, and celebrating the small details that make a relationship real. The boxes sit on a shelf in their bedroom now, a physical record of ten Valentine\'s Days and all the ways their love has grown, deepened, and become something big enough to teach their children what real devotion looks like.',
    author: 'LoveVerse Editorial',
    readTime: '6 min',
  },
];

const faqItems = [
  {
    question: 'What is the best Valentine\'s Day gift for her?',
    answer:
      'The best gift is one that feels personal and thoughtful — something that reflects her personality, your shared story, and the moments that matter most to both of you.',
  },
  {
    question: 'How do I choose a last minute Valentine\'s gift?',
    answer:
      'Opt for digital gifts, experience vouchers, printable keepsakes, or same-day delivery items that still feel curated and meaningful. Presentation and a thoughtful note make last-minute gifts feel intentional.',
  },
  {
    question: 'What is a romantic Valentine\'s gift for a boyfriend?',
    answer:
      'Romantic gifts for boyfriends can include personalized keepsakes, adventure experiences, luxury accessories, or a gift tied to a shared memory or goal.',
  },
  {
    question: 'Why are personalized Valentine\'s gifts so powerful?',
    answer:
      'Personalized gifts show that you invested time and attention in choosing something unique. They feel more memorable because they reflect a connection only the two of you share.',
  },
  {
    question: 'Can DIY gifts be better than store-bought presents?',
    answer:
      'Yes, when done with care. DIY gifts that celebrate your relationship story and add a thoughtful touch often feel more emotional and memorable than something generic from a shelf.',
  },
  {
    question: 'How much should I spend on a Valentine\'s Day gift?',
    answer:
      'There is no fixed rule, but thoughtful spending matters more than the amount. A $30 gift chosen with care can mean more than a $300 gift chosen without thought. Focus on meaning over price.',
  },
  {
    question: 'What are the most popular Valentine\'s Day gifts in 2026?',
    answer:
      'Personalized keepsakes, experience-based gifts like cooking classes or weekend getaways, luxury self-care items, and custom jewelry lead the trends for 2026.',
  },
];

const expertTips = [
  'Listen for clues throughout the year — your partner often mentions what they love in casual conversation.',
  'Pair a physical gift with an experience for maximum impact (e.g., jewelry + a private dinner).',
  'Presentation matters: beautiful wrapping, a handwritten note, and thoughtful timing elevate any gift.',
  'Consider their love language — words of affirmation, quality time, gifts, acts of service, or physical touch.',
  'Don\'t wait until the last week. The best gifts are often the ones that took time to source or create.',
  'A gift that references an inside joke or shared memory creates an emotional bond no store-bought item can match.',
];

const commonMistakes = [
  'Buying generic gifts that show no personal thought or connection.',
  'Over-spending to compensate for lack of personal meaning.',
  'Ignoring their stated preferences or wish list hints.',
  'Focusing on the gift itself rather than the experience surrounding it.',
  'Waiting until the last minute and settling for convenience over thoughtfulness.',
  'Assuming expensive automatically equals better.',
];

const decisionGuide = [
  { question: 'What\'s your budget?', options: ['Under $50', '$50–$200', '$200–$500', 'Over $500'] },
  { question: 'How long have you been together?', options: ['Less than 6 months', '6 months–2 years', '2–5 years', '5+ years'] },
  { question: 'What\'s their love language?', options: ['Words of affirmation', 'Quality time', 'Gifts', 'Acts of service', 'Physical touch'] },
  { question: 'What\'s their personality?', options: ['Romantic', 'Adventurous', 'Practical', 'Luxury-oriented', 'Creative'] },
];

const planningChecklist = [
  'Set a budget for the gift and any accompanying experience',
  'Listen for hints or note their wish list items',
  'Research and select the perfect gift at least 2 weeks in advance',
  'Order early to avoid shipping delays',
  'Plan how you\'ll present the gift (wrapping, setting, timing)',
  'Write a heartfelt note to accompany the gift',
  'Arrange any complementary experiences (dinner, outing)',
  'Prepare a backup plan if the main gift is delayed',
  'Test any tech or personalized items before the day',
  'Document the moment — take a photo or video of the gift giving',
];

// ─── COMPONENTS ───────────────────────────────────────────────

/* Reading Progress Bar */
function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-[#C9A96E] via-[#d4b87a] to-[#C9A96E]"
      style={{ scaleX }}
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
    />
  );
}

/* Floating CTA */
function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Link
            href="#featured-collections"
            className="flex items-center gap-2 rounded-full bg-[#C9A96E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] shadow-lg shadow-[#C9A96E]/25 transition hover:bg-[#b8955a] hover:shadow-xl hover:shadow-[#C9A96E]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
            aria-label="Jump to featured collections"
          >
            <Gift className="h-4 w-4" />
            Explore Gifts
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Back To Top */
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 1200);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#1a1a1a]/90 text-white backdrop-blur-md transition hover:bg-[#C9A96E] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
          aria-label="Scroll to top of page"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* Accordion Item for FAQ */
function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-[#e5ddd0] overflow-hidden transition-all duration-300">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between bg-white px-6 py-5 text-left transition hover:bg-[#F7F3ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${question.replace(/\s+/g, '-').toLowerCase().slice(0, 30)}`}
      >
        <span className="text-base font-medium text-[#111111] pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown className="h-5 w-5 text-[#C9A96E]" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-answer-${question.replace(/\s+/g, '-').toLowerCase().slice(0, 30)}`}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#e5ddd0] bg-[#F7F3ED] px-6 py-5">
              <p className="text-sm leading-7 text-[#555]">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Section Badge */
function SectionBadge({ label }: { label: string }) {
  return (
    <motion.p
      variants={fadeUp}
      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#C9A96E]"
    >
      <span className="h-px w-6 bg-[#C9A96E]" />
      {label}
    </motion.p>
  );
}

/* Trust Badge */
function TrustBadge({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) {
  return (
    <div className="flex items-center gap-2 text-xs text-[#666]">
      <Icon className="h-4 w-4 text-[#C9A96E]" />
      <span>{text}</span>
    </div>
  );
}

/* Decision Guide Select */
function DecisionGuideSelect({ question, options, value, onChange }: {
  question: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[#111111]">{question}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-[#e5ddd0] bg-white px-4 py-3 text-sm text-[#555] transition focus:border-[#C9A96E] focus:outline-none focus:ring-1 focus:ring-[#C9A96E]"
        aria-label={question}
      >
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

/* Comparison Table */
function ComparisonTable({ data }: {
  data: Array<{ name: string; description: string; bestFor: string; budget: string; icon: React.ComponentType<{ className?: string }> }>;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] border-collapse text-sm" role="table" aria-label="Gift comparison table">
        <thead>
          <tr className="border-b-2 border-[#C9A96E] bg-[#111111]">
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.15em] text-[#C9A96E]" scope="col">Gift</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.15em] text-[#C9A96E] hidden sm:table-cell" scope="col">Best For</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.15em] text-[#C9A96E]" scope="col">Budget</th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.15em] text-[#C9A96E] hidden md:table-cell" scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr
              key={item.name}
              className={`border-b border-[#e5ddd0] transition hover:bg-[#F7F3ED] ${idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F3ED]/50'}`}
            >
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center bg-[#C9A96E]/10 text-[#C9A96E]">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <span className="font-medium text-[#111111]">{item.name}</span>
                </div>
              </td>
              <td className="px-4 py-4 text-[#555] hidden sm:table-cell">{item.bestFor}</td>
              <td className="px-4 py-4">
                <span className="rounded-sm bg-[#C9A96E]/10 px-2 py-1 text-xs font-medium text-[#C9A96E]">{item.budget}</span>
              </td>
              <td className="px-4 py-4 text-[#555] text-xs hidden md:table-cell max-w-[200px]">{item.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Sticky TOC */
function TableOfContents() {
  const sections = [
    { id: 'featured-collections', label: 'Collections' },
    { id: 'editor-choice', label: 'Editor\'s Choice' },
    { id: 'best-gifts', label: 'Best Gifts' },
    { id: 'comparison-guide', label: 'Compare' },
    { id: 'luxury-gifts', label: 'Luxury' },
    { id: 'personalized-gifts', label: 'Personalized' },
    { id: 'experience-gifts', label: 'Experiences' },
    { id: 'decision-guide', label: 'Decision Guide' },
    { id: 'by-personality', label: 'By Personality' },
    { id: 'gifts-for-girlfriend', label: 'For Her' },
    { id: 'gifts-for-boyfriend', label: 'For Him' },
    { id: 'faq', label: 'FAQ' },
  ];

  const [activeId, setActiveId] = useState('');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <nav className="sticky top-20 z-30 hidden lg:block" aria-label="Table of contents">
      <div className="border border-[#e5ddd0] bg-white/90 backdrop-blur-sm p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C9A96E] mb-3">On this page</p>
        <ul className="space-y-1">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`block py-1 text-xs transition ${
                  activeId === s.id
                    ? 'text-[#C9A96E] font-medium'
                    : 'text-[#555] hover:text-[#111111]'
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/* Skeleton Loader */
function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-[#e5ddd0]/50 rounded-sm ${className}`} aria-hidden="true" />
  );
}

function GiftCardSkeleton() {
  return (
    <div className="border border-[#e5ddd0] bg-white p-6">
      <div className="flex items-center gap-4">
        <Skeleton className="h-10 w-10" />
        <Skeleton className="h-5 w-32" />
      </div>
      <Skeleton className="h-12 w-full mt-4" />
    </div>
  );
}

/* Section Separator */
function SectionSeparator() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="relative py-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#e5ddd0]" />
        </div>
        <div className="relative flex justify-center">
          <div className="flex h-6 w-6 items-center justify-center bg-[#F7F3ED]">
            <Heart className="h-3 w-3 text-[#C9A96E]" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SCHEMA ────────────────────────────────────────────────────
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts',
      url: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
      name: "101 Best Valentine's Day Gifts (2026): Romantic, Luxury & Personalized Ideas | LoveVerse",
      description:
        'Discover 101 curated Valentine\'s Day gifts for every relationship. Expert-recommended romantic, luxury, personalized & experience-based ideas.',
      isPartOf: { '@id': 'https://www.myloveverse.com/#website' },
      about: { '@id': 'https://www.myloveverse.com/#organization' },
      datePublished: '2026-01-01',
      dateModified: '2026-07-21',
      breadcrumb: { '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#breadcrumb' },
      primaryImageOfPage: { '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#hero-image' },
      inLanguage: 'en-US',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'h2', '#editor-choice .item-description'],
      },
    },
    {
      '@type': 'ImageObject',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#hero-image',
      url: 'https://www.myloveverse.com/og/gifts.jpg',
      width: 1200,
      height: 630,
      caption: "Valentine's Day Gifts - LoveVerse",
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.myloveverse.com/#organization',
      name: 'LoveVerse',
      url: 'https://www.myloveverse.com',
      logo: 'https://www.myloveverse.com/LoveVerse.png',
      description: 'Premium romantic gift ideas, love stories, and relationship inspiration.',
      sameAs: [
        'https://facebook.com/loveverse',
        'https://instagram.com/loveverse',
        'https://pinterest.com/loveverse',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
        { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
        { '@type': 'ListItem', position: 3, name: "Valentine's Day Gifts", item: 'https://www.myloveverse.com/gifts/valentines-day-gifts' },
      ],
    },
    {
      '@type': 'Article',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#article',
      headline: "101 Best Valentine's Day Gifts (2026): Romantic, Luxury & Personalized Ideas | LoveVerse",
      description:
        'Discover 101 curated Valentine\'s Day gifts for every relationship. Expert-recommended romantic, luxury, personalized & experience-based ideas.',
      name: "101 Best Valentine's Day Gifts (2026)",
      author: [{ '@type': 'Organization', name: 'LoveVerse Editorial Team' }],
      publisher: { '@type': 'Organization', name: 'LoveVerse' },
      url: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
      mainEntityOfPage: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
      image: { '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#hero-image' },
      datePublished: '2026-01-01',
      dateModified: '2026-07-21',
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#faq',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
    {
      '@type': 'HowTo',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#howto',
      name: 'How to Choose the Perfect Valentine\'s Day Gift',
      description: 'A step-by-step guide to selecting a Valentine\'s Day gift that feels personal and meaningful.',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Set your budget', text: 'Determine how much you want to spend.' },
        { '@type': 'HowToStep', position: 2, name: 'Consider their personality', text: 'Think about what they love and value.' },
        { '@type': 'HowToStep', position: 3, name: 'Choose a gift category', text: 'Luxury, personalized, experience, or sentimental.' },
        { '@type': 'HowToStep', position: 4, name: 'Add a personal touch', text: 'Include a handwritten note or custom detail.' },
        { '@type': 'HowToStep', position: 5, name: 'Plan the presentation', text: 'Wrap beautifully and choose the right moment.' },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#gift-list',
      itemListElement: bestGifts.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        description: item.description,
        url: `https://www.myloveverse.com/gifts/valentines-day-gifts#best-gifts`,
      })),
      numberOfItems: bestGifts.length,
    },
    {
      '@type': 'Review',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#review',
      itemReviewed: {
        '@type': 'CreativeWork',
        name: "LoveVerse Valentine's Day Gift Guide 2026",
      },
      author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '4.8',
        bestRating: '5',
        worstRating: '1',
      },
      reviewBody: 'Comprehensive Valentine\'s Day gift guide covering 101 curated ideas across luxury, personalized, experience, and sentimental categories with expert recommendations.',
      datePublished: '2026-01-01',
    },
  ],
};

// ─── PAGE ──────────────────────────────────────────────────────
export default function ValentinesDayGiftsPage() {
  const [mounted, setMounted] = useState(false);
  const [decisionState, setDecisionState] = useState<Record<string, string>>({});
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDecisionChange = useCallback((question: string, value: string) => {
    setDecisionState((prev) => ({ ...prev, [question]: value }));
  }, []);

  if (!mounted) {
    return (
      <main className="bg-[#F7F3ED]">
        <div className="min-h-[85vh] flex items-center justify-center px-4">
          <div className="space-y-4 w-full max-w-4xl">
            <Skeleton className="h-10 w-48 mx-auto" />
            <Skeleton className="h-16 w-full mx-auto" />
            <Skeleton className="h-8 w-72 mx-auto" />
            <div className="grid gap-6 md:grid-cols-2 mt-8">
              {[1, 2, 3, 4].map((i) => (
                <GiftCardSkeleton key={i} />
              ))}
            </div>
          </div>
        </div>
      
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect Valentine's Day gift based on personality, budget, and relationship stage." />
    </main>
    );
  }

  return (
    <>
      <ReadingProgressBar />
      <FloatingCTA />
      <BackToTop />

      <main className="bg-[#F7F3ED]">
        {/* ─── LUXURY HERO ─── */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#111111] px-4 sm:px-6 lg:px-8" id="hero">
          <div className="absolute inset-0 bg-[url('/LoveVerse.png')] bg-cover bg-center opacity-5" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#111111] via-[#1a1a1a] to-[#0d0d0d]" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,169,110,0.06),transparent_50%)]" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,169,110,0.04),transparent_50%)]" aria-hidden="true" />

          <div className="relative mx-auto w-full max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[1.3fr_0.8fr] lg:items-center">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
              >
                <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.35em] text-[#C9A96E]">
                  LoveVerse Curated · 2026 Edition
                </motion.p>
                <motion.div variants={fadeUp} className="mt-6 space-y-2">
                  <h1 className="text-6xl font-light tracking-tight text-white sm:text-7xl lg:text-8xl">
                    VALENTINE'S
                  </h1>
                  <p className="text-6xl font-light tracking-tight text-white sm:text-7xl lg:text-8xl">
                    DAY GIFTS
                  </p>
                </motion.div>
                <motion.p variants={fadeUp} className="mt-6 max-w-7xl text-2xl font-light leading-relaxed text-white/80">
                  101 Romantic, Luxury &<br />
                  Personalized Gift Ideas
                </motion.p>
                <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
                  The gifts they remember are never the most expensive. They're the ones that say:&nbsp;
                  <em className="text-white/80">I know you. I remember. I chose this for you.</em>
                </motion.p>
                <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
                  <a
                    href="#featured-collections"
                    className="inline-flex items-center gap-2 bg-[#C9A96E] px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#b8955a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
                  >
                    Explore Collection
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#editor-choice"
                    className="inline-flex items-center gap-2 border border-white/20 px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:border-white/40 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Editor's Picks
                  </a>
                </motion.div>
              </motion.div>

              {/* Hero Sidebar */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="hidden lg:block"
              >
                <div className="rounded-sm border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                  <div className="space-y-6">
                    <div className="border-b border-white/10 pb-4">
                      <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A96E]">Featured</p>
                      <p className="mt-2 text-sm text-white/60">Curated collection of the finest Valentine's selections for every love story.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {['Luxury', 'Personalized', 'Experiences', 'Keepsakes'].map((badge) => (
                        <div key={badge} className="border border-white/10 bg-white/[0.03] px-4 py-3 text-center transition hover:bg-white/[0.06]">
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
                            {badge}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                      <Shield className="h-4 w-4 text-[#C9A96E]" aria-hidden="true" />
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Expert Curated · Updated 2026</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── STICKY NAV ─── */}
        <section className="sticky top-0 z-40 border-b border-[#e5ddd0] bg-white/95 backdrop-blur-md py-3" role="navigation" aria-label="Section navigation">
          <div className="mx-auto flex max-w-7xl overflow-x-auto whitespace-nowrap items-center gap-2 px-4 sm:px-6 scrollbar-hide">
            {[
              { label: 'Featured', href: '#featured-collections' },
              { label: "Editor's Choice", href: '#editor-choice' },
              { label: 'Best Gifts', href: '#best-gifts' },
              { label: 'Compare', href: '#comparison-guide' },
              { label: 'By Length', href: '#relationship-length' },
              { label: 'By Personality', href: '#by-personality' },
              { label: 'Luxury', href: '#luxury-gifts' },
              { label: 'For Her', href: '#gifts-for-girlfriend' },
              { label: 'For Him', href: '#gifts-for-boyfriend' },
              { label: 'Stories', href: '#stories' },
              { label: 'FAQ', href: '#faq' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex shrink-0 rounded-sm border border-[#e5ddd0] bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#C9A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {/* Sidebar TOC */}
            <aside className="hidden lg:block w-56 shrink-0 pt-20">
              <TableOfContents />
            </aside>

            {/* Main Content */}
            <div className="min-w-0 flex-1">
              {/* ─── FEATURED COLLECTIONS ─── */}
              <section id="featured-collections" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Featured Valentine's Collection" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Curated for the ones who matter most
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    Discover our handpicked selection of the finest Valentine's gifts, each chosen for its ability to transform a moment into a memory.
                  </motion.p>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-6 md:grid-cols-2"
                >
                  {featuredCollections.map((col) => {
                    const Icon = col.icon;
                    return (
                      <motion.a
                        key={col.title}
                        href={col.href}
                        variants={fadeUp}
                        whileHover="hover"
                        className={`group relative flex min-h-[300px] items-end overflow-hidden bg-gradient-to-br ${col.gradient} p-8 transition duration-500`}
                        aria-label={`Explore ${col.title} collection`}
                      >
                        {/* Decorative icon */}
                        <div className="absolute top-6 right-6 text-white/10 transition group-hover:scale-110 group-hover:text-white/20" aria-hidden="true">
                          <Icon className="h-16 w-16" />
                        </div>
                        {/* Badge */}
                        <span className="absolute top-6 left-6 rounded-sm bg-[#C9A96E]/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9A96E] backdrop-blur-sm">
                          {col.badge}
                        </span>
                        <div className="relative">
                          <p className="text-xs uppercase tracking-[0.35em] text-[#C9A96E]">Collection</p>
                          <h3 className="mt-3 text-3xl font-light text-white">{col.title}</h3>
                          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
                            {col.description}
                          </p>
                          <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C9A96E] opacity-0 transition group-hover:opacity-100">
                            Explore
                            <ChevronRight className="h-3 w-3" aria-hidden="true" />
                          </span>
                        </div>
                      </motion.a>
                    );
                  })}
                </motion.div>
              </section>

              {/* ─── EEAT: WHY TRUST US ─── */}
              <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="bg-white -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12 border-y border-[#e5ddd0]"
                aria-label="Editorial trust information"
              >
                <div className="mx-auto max-w-7xl">
                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9A96E]/10">
                        <Award className="h-6 w-6 text-[#C9A96E]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#111111]">Expert Curation</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#666]">Every gift is reviewed by our editorial team for quality, meaning, and emotional impact.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9A96E]/10">
                        <Shield className="h-6 w-6 text-[#C9A96E]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#111111]">Trusted Recommendations</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#666]">We only recommend gifts we believe in. No paid placements in our curated lists.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9A96E]/10">
                        <Calendar className="h-6 w-6 text-[#C9A96E]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#111111]">Updated for 2026</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#666]">This guide is refreshed annually with the latest trends, products, and expert insights.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9A96E]/10">
                        <Users className="h-6 w-6 text-[#C9A96E]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#111111]">Community Driven</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#666]">Our recommendations are shaped by thousands of real couples and real love stories.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* ─── EDITOR'S CHOICE ─── */}
              <section id="editor-choice" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Editor's Choice" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Standout selections our editors trust
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#555]">
                    Each pick is tested, reviewed, and chosen for its ability to deliver an unforgettable Valentine's moment.
                    <br />Last updated: July 2026
                  </motion.p>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-6 lg:grid-cols-3"
                >
                  {editorChoice.map((card) => (
                    <motion.article
                      key={card.item}
                      variants={fadeUp}
                      className="group overflow-hidden bg-white shadow-sm transition hover:shadow-lg"
                      aria-label={`Editor's choice: ${card.item}`}
                    >
                      <div className="aspect-[4/5] overflow-hidden bg-[#111111] relative">
                        {/* Rating badge */}
                        <div className="absolute top-4 left-4 z-10 flex items-center gap-1 rounded-sm bg-black/60 px-2.5 py-1 backdrop-blur-sm">
                          <Star className="h-3 w-3 text-[#C9A96E]" aria-hidden="true" />
                          <span className="text-xs font-semibold text-white">{card.rating}</span>
                        </div>
                        <div className="flex h-full items-center justify-center p-8 text-center">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C9A96E]">{card.title}</p>
                            <h3 className="mt-4 text-2xl font-light text-white">{card.item}</h3>
                            <p className="mx-auto mt-4 max-w-xs text-xs leading-relaxed text-white/50 item-description">
                              {card.description}
                            </p>
                            {/* Quick stats */}
                            <div className="mt-6 space-y-1.5 text-[10px] text-white/40 text-left max-w-[200px] mx-auto">
                              <p><span className="text-[#C9A96E]">Best for:</span> {card.bestFor}</p>
                              <p><span className="text-[#C9A96E]">Budget:</span> {card.budget}</p>
                              <p><span className="text-[#C9A96E]">Difficulty:</span> {card.planningDifficulty}</p>
                              <p><span className="text-[#C9A96E]">Time:</span> {card.timeRequired}</p>
                              <p><span className="text-[#C9A96E]">Romance:</span> {card.romanceRating}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── BEST GIFTS ─── */}
              <section id="best-gifts" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Best Valentine's Day Gifts" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Gift ideas that blend romance, surprise, and meaning
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    Each recommendation includes budget, best use case, and planning difficulty so you can choose with confidence.
                  </motion.p>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {bestGifts.map((gift) => {
                    const Icon = gift.icon;
                    return (
                      <motion.div
                        key={gift.name}
                        variants={fadeUp}
                        className="border border-[#e5ddd0] bg-white p-6 transition hover:border-[#C9A96E] hover:shadow-md"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center bg-[#F7F3ED] text-[#C9A96E]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <h3 className="text-lg font-medium text-[#111111]">{gift.name}</h3>
                          </div>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-[#666]">{gift.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="rounded-sm bg-[#C9A96E]/10 px-2 py-1 text-[10px] font-medium text-[#C9A96E]">{gift.budget}</span>
                          <span className="rounded-sm bg-[#111111]/5 px-2 py-1 text-[10px] font-medium text-[#555]">{gift.bestFor}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── COMPARISON TABLE ─── */}
              <section id="comparison-guide" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Gift Comparison Guide" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Compare top Valentine's gifts side by side
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    Use our comparison table to evaluate budget, best use, and suitability at a glance.
                  </motion.p>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  className="bg-white border border-[#e5ddd0] p-4 sm:p-6"
                >
                  <ComparisonTable data={bestGifts} />
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── LUXURY GIFTS ─── */}
              <section id="luxury-gifts" className="scroll-mt-24 bg-[#111111] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Luxury Valentine's Gifts" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-white sm:text-4xl lg:text-5xl">
                    Indulgent, timeless, unforgettable
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/50">
                    For those who believe the best things in life are both beautiful and meaningful.
                  </motion.p>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {luxuryItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.name}
                        variants={fadeUp}
                        className="border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#C9A96E]/50 hover:bg-white/[0.06]"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center bg-[#C9A96E]/10 text-[#C9A96E]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <h3 className="text-lg font-medium text-white">{item.name}</h3>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-white/50">{item.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="rounded-sm bg-[#C9A96E]/20 px-2 py-1 text-[10px] font-medium text-[#C9A96E]">{item.budget}</span>
                          <span className="rounded-sm bg-white/10 px-2 py-1 text-[10px] font-medium text-white/50">{item.bestFor}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
                <motion.div variants={fadeUp} className="mt-12 text-center">
                  <Link href="/gifts/luxury-romantic-gifts" className="group inline-flex items-center gap-2 border border-[#C9A96E] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E] transition hover:bg-[#C9A96E] hover:text-[#111111]">
                    Explore luxury romantic gifts
                    <ChevronRight className="h-3 w-3 transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </motion.div>
              </section>

              {/* ─── PERSONALIZED GIFTS ─── */}
              <section id="personalized-gifts" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Personalized Valentine's Gifts" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Custom keepsakes for the love story only you know
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    Personalized gifts show you invested time and attention. They become treasures that last far beyond February 14th.
                  </motion.p>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {personalizedItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.name}
                        variants={fadeUp}
                        className="border border-[#e5ddd0] bg-[#F7F3ED] p-6 transition hover:border-[#C9A96E] hover:shadow-md"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center bg-white text-[#C9A96E]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <h3 className="text-lg font-medium text-[#111111]">{item.name}</h3>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-[#666]">{item.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="rounded-sm bg-[#C9A96E]/10 px-2 py-1 text-[10px] font-medium text-[#C9A96E]">{item.budget}</span>
                          <span className="rounded-sm bg-[#111111]/5 px-2 py-1 text-[10px] font-medium text-[#555]">{item.bestFor}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
                <motion.div variants={fadeUp} className="mt-12 text-center">
                  <Link href="/gifts/personalized-romantic-gifts" className="group inline-flex items-center gap-2 border border-[#111111] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] transition hover:bg-[#111111] hover:text-white">
                    Discover personalized romantic gifts
                    <ChevronRight className="h-3 w-3 transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── EXPERIENCE GIFTS ─── */}
              <section id="experience-gifts" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Experience Valentine's Gifts" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    The best gifts are the memories you make together
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    Shared experiences create stronger emotional bonds than material possessions. Here are the experiences couples cherish most.
                  </motion.p>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {experienceItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.name}
                        variants={fadeUp}
                        className="border border-[#e5ddd0] bg-white p-6 transition hover:border-[#C9A96E] hover:shadow-md"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center bg-[#F7F3ED] text-[#C9A96E]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <h3 className="text-lg font-medium text-[#111111]">{item.name}</h3>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-[#666]">{item.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="rounded-sm bg-[#C9A96E]/10 px-2 py-1 text-[10px] font-medium text-[#C9A96E]">{item.budget}</span>
                          <span className="rounded-sm bg-[#111111]/5 px-2 py-1 text-[10px] font-medium text-[#555]">{item.bestFor}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── DECISION GUIDE ─── */}
              <section id="decision-guide" className="scroll-mt-24 py-20 bg-white -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 border-y border-[#e5ddd0]">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mx-auto max-w-7xl"
                >
                  <div className="mb-12 text-center">
                    <SectionBadge label="Decision Guide" />
                    <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                      Find the perfect gift in 4 questions
                    </motion.h2>
                    <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                      Answer a few quick questions and we'll help narrow down the best gift category for your Valentine.
                    </motion.p>
                  </div>
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid gap-6 sm:grid-cols-2 max-w-2xl mx-auto"
                  >
                    {decisionGuide.map((item) => (
                      <DecisionGuideSelect
                        key={item.question}
                        question={item.question}
                        options={item.options}
                        value={decisionState[item.question] || ''}
                        onChange={(v) => handleDecisionChange(item.question, v)}
                      />
                    ))}
                  </motion.div>
                  <motion.div variants={fadeUp} className="mt-8 text-center">
                    <p className="text-sm text-[#666]">
                      Based on your answers, consider browsing:{' '}
                      <Link href="#best-gifts" className="text-[#C9A96E] underline transition hover:text-[#b8955a]">Best Gifts</Link>
                      {' · '}
                      <Link href="#luxury-gifts" className="text-[#C9A96E] underline transition hover:text-[#b8955a]">Luxury</Link>
                      {' · '}
                      <Link href="#personalized-gifts" className="text-[#C9A96E] underline transition hover:text-[#b8955a]">Personalized</Link>
                      {' · '}
                      <Link href="#experience-gifts" className="text-[#C9A96E] underline transition hover:text-[#b8955a]">Experiences</Link>
                    </p>
                  </motion.div>
                </motion.div>
              </section>

              {/* ─── PLANNING CHECKLIST ─── */}
              <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={staggerContainer}
                className="py-20"
                aria-label="Gift planning checklist"
              >
                <div className="mb-12 text-center">
                  <SectionBadge label="Planning Checklist" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    10 steps to the perfect Valentine's gift
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    Follow this checklist to ensure your Valentine's gift is thoughtful, well-timed, and unforgettable.
                  </motion.p>
                </div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={staggerContainer}
                  className="max-w-2xl mx-auto space-y-3"
                >
                  {planningChecklist.map((item) => (
                    <motion.div
                      key={item}
                      variants={slideInLeft}
                      className="flex items-start gap-4 border border-[#e5ddd0] bg-white p-4"
                    >
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C9A96E]/10 text-[#C9A96E]">
                        <CheckSquare className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <p className="text-sm leading-relaxed text-[#555]">{item}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.section>

              <SectionSeparator />

              {/* ─── EXPERT TIPS ─── */}
              <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={staggerContainer}
                className="py-20"
                aria-label="Expert gift-giving tips"
              >
                <div className="mb-12 text-center">
                  <SectionBadge label="Expert Tips" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Pro advice from LoveVerse gift experts
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    These insider tips separate a good gift from an unforgettable one.
                  </motion.p>
                </div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {expertTips.map((tip) => (
                    <motion.div
                      key={tip}
                      variants={fadeUp}
                      className="border border-[#e5ddd0] bg-white p-6"
                    >
                      <div className="flex items-start gap-3">
                        <Lightbulb className="h-5 w-5 shrink-0 text-[#C9A96E] mt-0.5" aria-hidden="true" />
                        <p className="text-sm leading-relaxed text-[#555]">{tip}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.section>

              <SectionSeparator />

              {/* ─── COMMON MISTAKES ─── */}
              <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={staggerContainer}
                className="py-20"
                aria-label="Common Valentine's gift mistakes to avoid"
              >
                <div className="mb-12 text-center">
                  <SectionBadge label="Mistakes to Avoid" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Don't let these common errors ruin your Valentine's surprise
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    Avoid these pitfalls that even well-meaning gift-givers fall into.
                  </motion.p>
                </div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 max-w-3xl mx-auto"
                >
                  {commonMistakes.map((mistake) => (
                    <motion.div
                      key={mistake}
                      variants={fadeUp}
                      className="flex items-start gap-3 border border-[#e5ddd0] bg-white p-5"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 text-[#C9A96E] mt-0.5" aria-hidden="true" />
                      <p className="text-sm leading-relaxed text-[#555]">{mistake}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.section>

              <SectionSeparator />

              {/* ─── BY RELATIONSHIP STAGE ─── */}
              <section id="relationship-stage" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Gifts By Relationship Stage" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    The right gift depends on where you are together
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {stageSections.map((stage) => (
                    <motion.div key={stage.title} variants={fadeUp} className="border border-[#e5ddd0] bg-[#F7F3ED] p-6 transition hover:shadow-md">
                      <h3 className="text-xl font-medium text-[#111111]">{stage.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#666]">{stage.description}</p>
                      <ul className="mt-4 space-y-2 text-sm text-[#555]">
                        {stage.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── BY RELATIONSHIP LENGTH ─── */}
              <section id="relationship-length" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Gifts By Relationship Length" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Every stage of love deserves the perfect expression
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
                >
                  {relationshipLength.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div key={item.label} variants={fadeUp} className="border border-[#e5ddd0] bg-white p-6 transition hover:border-[#C9A96E] hover:shadow-md">
                        <div className="flex h-10 w-10 items-center justify-center bg-[#F7F3ED] text-[#C9A96E]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 text-lg font-medium text-[#111111]">{item.label}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#666]">{item.tip}</p>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── BY PERSONALITY ─── */}
              <section id="by-personality" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Gifts By Personality" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Match the gift to the person, not the moment
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {personalitySections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <motion.div key={section.label} variants={fadeUp} className="border border-[#e5ddd0] bg-[#F7F3ED] p-6 transition hover:border-[#C9A96E] hover:shadow-md">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center bg-white text-[#C9A96E]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <h3 className="text-xl font-medium text-[#111111]">{section.label}</h3>
                        </div>
                        <ul className="mt-4 space-y-2 text-sm text-[#555]">
                          {section.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E]" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── BY ZODIAC SIGN ─── */}
              <section id="zodiac" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Valentine's Gifts By Zodiac Sign" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    The stars know what they'll love
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {zodiacSections.map((z) => (
                    <motion.div key={z.sign} variants={fadeUp} className="border border-[#e5ddd0] bg-white p-6 transition hover:border-[#C9A96E] hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-medium text-[#111111]">{z.sign}</h3>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">{z.element}</span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#666]">{z.gift}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── BY OCCUPATION ─── */}
              <section id="occupation" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Gifts By Occupation" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Thoughtful gifts for the professionals in your life
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {occupationSections.map((occ) => {
                    const Icon = occ.icon;
                    return (
                      <motion.div key={occ.role} variants={fadeUp} className="border border-[#e5ddd0] bg-[#F7F3ED] p-6 transition hover:border-[#C9A96E] hover:shadow-md">
                        <div className="flex h-10 w-10 items-center justify-center bg-white text-[#C9A96E]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 text-lg font-medium text-[#111111]">{occ.role}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#666]">{occ.gift}</p>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── QUOTE DIVIDER ─── */}
              <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="bg-[#111111] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16"
              >
                <div className="mx-auto max-w-7xl text-center">
                  <Quote className="mx-auto h-8 w-8 text-[#C9A96E]/30 mb-4" aria-hidden="true" />
                  <blockquote className="text-2xl font-light text-white/90 italic">
                    &ldquo;The best Valentine's gifts are reminders that someone was paying attention to the small details of who you are.&rdquo;
                  </blockquote>
                  <p className="mt-4 text-xs uppercase tracking-[0.35em] text-[#C9A96E]">&mdash; LoveVerse</p>
                </div>
              </motion.section>

              {/* ─── WHY VALENTINE'S GIFTS MATTER ─── */}
              <section className="py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-12 lg:grid-cols-2 lg:items-start"
                >
                  <div>
                    <SectionBadge label="Why Valentine's Gifts Matter" />
                    <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                      A Valentine's gift should feel like a message more than a purchase
                    </motion.h2>
                    <motion.p variants={fadeUp} className="mt-6 text-base leading-8 text-[#555]">
                      The strongest Valentine's gifts are not the most expensive; they are the ones that carry meaning, attention, and intention. A well-chosen present shows that you notice the details, cherish the shared history, and are invested in the person behind the gift.
                    </motion.p>
                    <motion.p variants={fadeUp} className="mt-6 text-base leading-8 text-[#555]">
                      Whether you are shopping for a girlfriend, boyfriend, wife, or husband, the best gestures blend romance with personal relevance. Gifts that tell a story — about a first date, a favorite song, or a dream you share — become reminders of connection for years to come.
                    </motion.p>
                  </div>
                  <motion.div
                    variants={staggerContainer}
                    className="space-y-6"
                  >
                    {[
                      {
                        title: 'Emotional resonance beats trendiness',
                        text: 'Romance is built on feeling seen. A gift that acknowledges your partner\'s personality, passions, and comfort level will land far better than something flashy without context.',
                      },
                      {
                        title: 'Memories make gifts timeless',
                        text: 'Choices like a photo album, a love letter collection, or a custom star map become part of your shared story. They are gifts that can be revisited and remembered long after Valentine\'s Day has passed.',
                      },
                      {
                        title: 'Pair an item with an experience',
                        text: 'Great Valentine\'s moments often combine a physical gift with a private dinner, a weekend getaway, or a surprise outing. Experiences amplify the meaning of any present.',
                      },
                    ].map((item) => (
                      <motion.div key={item.title} variants={slideInRight} className="border border-[#e5ddd0] bg-[#F7F3ED] p-6 transition hover:shadow-md">
                        <h3 className="text-lg font-medium text-[#111111]">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#666]">{item.text}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── GIFTS FOR GIRLFRIEND ─── */}
              <section id="gifts-for-girlfriend" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                >
                  <SectionBadge label="Valentine's Gifts For Girlfriend" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Romantic, thoughtful gifts she will adore
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-8 lg:grid-cols-2 mt-8"
                >
                  <div className="text-sm leading-8 text-[#555] space-y-4">
                    <p>
                      The best gifts for girlfriends are the ones that feel personal, romantic, and thoughtfully chosen. On Valentine's Day, she wants to feel noticed — not just for what she likes, but for who she is. That means blending the unexpected with the familiar, the heartfelt with the beautiful.
                    </p>
                    <p>
                      Start with the story of your relationship. A keepsake that recalls your first date, your favorite song, or your shared dreams can become the kind of gift she returns to again and again. From elegant jewelry and custom portraits to experiences that bring you closer, there are endless ways to say I love you.
                    </p>
                  </div>
                  <div className="text-sm leading-8 text-[#555] space-y-4">
                    <p>
                      If you are looking for a guide to gifts for girlfriend, consider these categories: romantic surprises, luxury statements, personalized treasures, and cozy experiences. Each of these can be tailored to the stage of your relationship, whether you are just starting out or celebrating many years together.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Custom jewelry</strong> — initials, coordinates, or a hidden message make a piece feel intimate and wearable.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Memory albums</strong> — a photo book of your best moments turns your history into a present she can revisit.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Private experiences</strong> — a candlelit dinner, a weekend getaway, or a wellness day shows that you value time together.</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
                <motion.div variants={fadeUp} className="mt-10 grid gap-4 sm:grid-cols-3">
                  <Link href="/gifts/gifts-for-girlfriend" className="border border-[#C9A96E] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#C9A96E] hover:text-white text-center">
                    Explore more gifts for girlfriend
                  </Link>
                  <Link href="/gifts/personalized-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
                    Personalized Valentine's gifts
                  </Link>
                  <Link href="/gifts/luxury-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
                    Luxury gift ideas for her
                  </Link>
                </motion.div>
              </section>

              {/* ─── GIFTS FOR BOYFRIEND ─── */}
              <section id="gifts-for-boyfriend" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                >
                  <SectionBadge label="Valentine's Gifts For Boyfriend" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Meaningful gifts that feel thoughtful and masculine
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-8 lg:grid-cols-2 mt-8"
                >
                  <div className="text-sm leading-8 text-[#555] space-y-4">
                    <p>
                      Gifts for boyfriends should strike a balance between emotion and practicality. The most memorable presents are those that feel like they were chosen specifically for him — a nod to his interests, his style, or a story only the two of you share.
                    </p>
                    <p>
                      Whether he loves tech, travel, style, or shared experiences, Valentine's Day is a chance to give something he can keep close and look back on as a reminder of your care. For boyfriend gifts, consider premium versions of everyday favorites: a leather wallet with a hidden engraving, a custom watch strap, or a curated date night kit.
                    </p>
                  </div>
                  <div className="text-sm leading-8 text-[#555] space-y-4">
                    <p>
                      The strongest boyfriend gifts come from paying attention to his everyday life. If he enjoys coffee, surprise him with a personalized espresso cup. If he collects keepsakes, give him a photo book that documents your adventures. If he loves adventure, book a weekend escape that becomes your next memory together.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Experience vouchers</strong> — a brewery tour, food tasting, or outdoor adventure can become a shared memory.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Custom gear</strong> — engraved tools, monogrammed travel accessories, or personalized tech items feel useful and personal.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Sentimental keepsakes</strong> — a scrapbook of your story, a message in a bottle, or a star map of your first date adds emotional weight.</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
                <motion.div variants={fadeUp} className="mt-10 grid gap-4 sm:grid-cols-3">
                  <Link href="/gifts/gifts-for-boyfriend" className="border border-[#C9A96E] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#C9A96E] hover:text-white text-center">
                    Browse more boyfriend gift ideas
                  </Link>
                  <Link href="/gifts/romantic-surprise-box-ideas" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
                    Surprise box gift ideas
                  </Link>
                  <Link href="/gifts/proposal-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
                    Gift ideas for proposals
                  </Link>
                </motion.div>
              </section>

              {/* ─── GIFTS FOR WIFE ─── */}
              <section id="gifts-for-wife" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                >
                  <SectionBadge label="Valentine's Gifts For Wife" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Timeless, elegant gifts for the woman you married
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-8 lg:grid-cols-2 mt-8"
                >
                  <div className="text-sm leading-8 text-[#555] space-y-4">
                    <p>
                      Valentine's Day for wives is a chance to honor the life you share and the future you are building. The best wife gifts are those that feel luxurious, memorable, and rooted in the depth of your relationship.
                    </p>
                    <p>
                      Choose gifts that feel like an elevated celebration of your partnership: a classic jewelry piece with meaning, a private experience for two, or a personalized keepsake that reflects your story. Presentation matters here too — beautiful packaging adds to the ceremony of the moment.
                    </p>
                  </div>
                  <div className="text-sm leading-8 text-[#555] space-y-4">
                    <p>
                      For a wife who values romance, gifts like a custom love story book, an engraved heirloom piece, or a private dinner with a personal menu can feel especially meaningful.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Luxury jewelry</strong> — a necklace, bracelet, or ring with a hidden engraving or birthstone.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Shared experiences</strong> — a curated spa day, a private concert, or a romantic getaway.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Heirloom keepsakes</strong> — a memory box, a wedding timeline canvas, or a custom art piece.</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
                <motion.div variants={fadeUp} className="mt-10 grid gap-4 sm:grid-cols-3">
                  <Link href="/gifts/gifts-for-wife" className="border border-[#C9A96E] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#C9A96E] hover:text-white text-center">
                    See more gift ideas for wife
                  </Link>
                  <Link href="/gifts/wedding-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
                    Wedding & anniversary gift ideas
                  </Link>
                  <Link href="/gifts/luxury-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
                    Luxury romantic gifts
                  </Link>
                </motion.div>
              </section>

              {/* ─── GIFTS FOR HUSBAND ─── */}
              <section id="gifts-for-husband" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                >
                  <SectionBadge label="Valentine's Gifts For Husband" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Rich, thoughtful gifts for the man you love
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-8 lg:grid-cols-2 mt-8"
                >
                  <div className="text-sm leading-8 text-[#555] space-y-4">
                    <p>
                      Gifts for husbands should celebrate the partnership you have built. Whether your husband values luxury, practicality, or sentiment, Valentine's Day is the occasion to choose something that feels special and intentional.
                    </p>
                    <p>
                      Consider gifts that acknowledge his role in your life and your shared future. A custom timepiece, a private experience together, or a high-quality accessory with a personal detail can all feel more meaningful than something bought without thought.
                    </p>
                  </div>
                  <div className="text-sm leading-8 text-[#555] space-y-4">
                    <p>
                      The strongest husband gifts are rooted in your story. Choose something that speaks to your journey.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Luxury accessories</strong> — a designer wallet, premium watch, or custom leather piece.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Personalized keepsakes</strong> — engraved cufflinks, a custom travel bag, or a monogrammed item.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                        <span><strong>Shared adventures</strong> — a weekend escape, private dinner, or experience gift for two.</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
                <motion.div variants={fadeUp} className="mt-10 grid gap-4 sm:grid-cols-3">
                  <Link href="/gifts/gifts-for-husband" className="border border-[#C9A96E] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#C9A96E] hover:text-white text-center">
                    Browse husband gift ideas
                  </Link>
                  <Link href="/gifts/luxury-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
                    Luxury Valentine's gifts for him
                  </Link>
                  <Link href="/gifts/personalized-romantic-gifts" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
                    Personalized Valentine's keepsakes
                  </Link>
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── STORIES ─── */}
              <section id="stories" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="LoveVerse Stories" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Real moments that make Valentine's unforgettable
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-8 lg:grid-cols-3"
                >
                  {loveVerseStories.map((story) => (
                    <motion.article
                      key={story.title}
                      variants={fadeUp}
                      className="border border-[#e5ddd0] bg-white p-8 transition hover:shadow-lg"
                    >
                      <h3 className="text-xl font-medium text-[#111111]">{story.title}</h3>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">{story.summary}</p>
                      <div className="mt-4 max-h-60 overflow-y-auto text-sm leading-7 text-[#555] scrollbar-thin">
                        <p>{story.copy}</p>
                      </div>
                      <div className="mt-4 flex items-center gap-3 border-t border-[#e5ddd0] pt-4 text-[10px] uppercase tracking-[0.15em] text-[#999]">
                        <span>{story.author}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.readTime} read</span>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── QUOTE DIVIDER ─── */}
              <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="bg-[#111111] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16"
              >
                <div className="mx-auto max-w-7xl text-center">
                  <Quote className="mx-auto h-8 w-8 text-[#C9A96E]/30 mb-4" aria-hidden="true" />
                  <blockquote className="text-2xl font-light text-white/90 italic">
                    &ldquo;The most valuable Valentine's gift is your partner knowing that you see them — completely, honestly, and with intention.&rdquo;
                  </blockquote>
                  <p className="mt-4 text-xs uppercase tracking-[0.35em] text-[#C9A96E]">&mdash; LoveVerse</p>
                </div>
              </motion.section>

              {/* ─── FAQ ─── */}
              <section id="faq" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="FAQ" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Valentine's gift questions answered
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mx-auto max-w-3xl space-y-3"
                >
                  {faqItems.map((item, idx) => (
                    <AccordionItem
                      key={item.question}
                      question={item.question}
                      answer={item.answer}
                      isOpen={openFaqIndex === idx}
                      onToggle={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    />
                  ))}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── RELATED GUIDES ─── */}
              <section id="related-guides" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Related Guides" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Explore more LoveVerse gift inspiration
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {[
                    { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts', desc: 'Gifts for your cosmic match' },
                    { title: 'Proposal Gifts', href: '/gifts/proposal-gifts', desc: 'For the question that matters most' },
                    { title: 'Wedding Gifts', href: '/gifts/wedding-gifts', desc: 'Celebrate their new chapter' },
                    { title: 'Romantic Surprise Boxes', href: '/gifts/romantic-surprise-box-ideas', desc: 'Curated boxes of love' },
                  ].map((guide) => (
                    <motion.div key={guide.href} variants={fadeUp}>
                      <Link
                        href={guide.href}
                        className="group block border border-[#e5ddd0] bg-white px-6 py-8 transition hover:border-[#C9A96E] hover:shadow-md"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C9A96E]">Guide</p>
                        <p className="mt-4 text-xl font-medium text-[#111111] group-hover:text-[#C9A96E] transition-colors">{guide.title}</p>
                        <p className="mt-2 text-xs text-[#666]">{guide.desc}</p>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>

                {/* People Also Read */}
                <motion.div variants={fadeUp} className="mt-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C9A96E] mb-4 text-center">People Also Read</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {[
                      { label: 'Date Ideas', href: '/proposal-ideas' },
                      { label: 'Love Letters', href: '/love-letters' },
                      { label: 'Relationship Advice', href: '/relationship-advisor' },
                      { label: 'Romantic Quotes', href: '/quotes' },
                      { label: 'Love Messages', href: '/messages' },
                      { label: 'Love Tools', href: '/love-tools' },
                      { label: 'Gift Comparison', href: '/compare' },
                      { label: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#e5ddd0] bg-white px-4 py-2 text-xs text-[#555] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                      >
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </section>

              {/* ─── EEAT: HOW WE SELECTED & CONTENT POLICY ─── */}
              <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={staggerContainer}
                className="bg-[#F7F3ED] border border-[#e5ddd0] p-8 my-12"
                aria-label="Editorial methodology"
              >
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">How We Selected</h3>
                    <p className="mt-4 text-sm leading-7 text-[#555]">
                      Every gift featured in this guide has been evaluated against five criteria: emotional impact, personalization potential, quality and craftsmanship, value for money, and alignment with relationship stage. Our editorial team reviews hundreds of products annually, consulting relationship experts, professional gift curators, and real user feedback to ensure each recommendation meets our standards.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">Our Content Policy</h3>
                    <p className="mt-4 text-sm leading-7 text-[#555]">
                      LoveVerse maintains strict editorial independence. We do not accept payment for inclusion in our curated gift lists. Any affiliate relationships are clearly disclosed. Our recommendations are driven by quality, meaning, and user trust — never by commercial incentives. This guide is reviewed and updated at minimum annually, with the most recent update in July 2026.
                    </p>
                  </div>
                </div>
                <div className="mt-8 border-t border-[#e5ddd0] pt-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <TrustBadge icon={CheckCircle2} text="Editorially reviewed" />
                    <TrustBadge icon={Calendar} text="Updated July 2026" />
                    <TrustBadge icon={Users} text="10K+ couples served" />
                    <TrustBadge icon={Shield} text="Independent curation" />
                    <TrustBadge icon={Star} text="4.8/5 average rating" />
                  </div>
                </div>
              </motion.section>

              {/* ─── FINAL CTA ─── */}
              <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="bg-[#111111] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-20"
              >
                <div className="mx-auto max-w-7xl text-center">
                  <p className="text-xs uppercase tracking-[0.35em] text-[#C9A96E]/60">Make it unforgettable</p>
                  <h2 className="mt-4 text-3xl font-light text-white sm:text-4xl lg:text-5xl">
                    Make this Valentine's Day the one they remember
                  </h2>
                  <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/50">
                    Choose a gift that speaks to your story, your love language, and your shared future. Use LoveVerse to turn Valentine's Day into a celebration of connection, attention, and unforgettable moments.
                  </p>
                  <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                      href="/gifts/luxury-romantic-gifts"
                      className="group bg-[#C9A96E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#b8955a]"
                    >
                      <span className="flex items-center gap-2">
                        Discover luxury gifts
                        <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                    <Link
                      href="/gifts/personalized-romantic-gifts"
                      className="group border border-white/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:border-white/40 hover:bg-white/5"
                    >
                      <span className="flex items-center gap-2">
                        Shop personalized gifts
                        <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.section>
            </div>
          </div>
        </div>

        {/* ─── JSON-LD SCHEMA ─── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </main>
    </>
  );
}