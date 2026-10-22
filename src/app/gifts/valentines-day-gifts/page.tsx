"use client";
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";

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
  Film,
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
    title: 'Romantic Surprise Ideas',
    description: 'Ideas that feel personal, intentional, and built around the mood you want to create this Valentine’s Day.',
    href: '#best-gifts',
    gradient: 'from-[#111111] to-[#2a2a2a]',
    icon: Heart,
    badge: 'Popular',
  },
  {
    title: 'Date-Night Gift Themes',
    description: 'Thoughtful picks shaped around his or her habits, your shared plans, and the kind of evening you want to remember.',
    href: '#best-gifts',
    gradient: 'from-[#1a1a2e] to-[#16213e]',
    icon: Gift,
    badge: 'Practical',
  },
  {
    title: 'Couple-Focused Celebrations',
    description: 'Shared experiences, cozy rituals, and date-night kits that deepen connection instead of adding clutter.',
    href: '#gifts-for-couples',
    gradient: 'from-[#2d1b00] to-[#3d2b10]',
    icon: Sparkles,
    badge: 'Trending',
  },
  {
    title: 'Unique Valentine’s Gifts',
    description: 'Memorable concepts with a Valentine’s-specific angle, built around attention, memory, and emotional meaning.',
    href: '#unique-gifts',
    gradient: 'from-[#1a0a0a] to-[#2d1515]',
    icon: Star,
    badge: 'Featured',
  },
];

const editorChoice = [
  {
    title: 'Best Overall',
    item: 'Date-Night Letter Set',
    description: 'A thoughtful bundle of handwritten notes, playlist prompts, and a simple plan for a cherished Valentine\'s evening.',
    image: '/LoveVerse.png',
    rating: 9.8,
    bestFor: 'Couples who want meaning over extravagance',
    budget: '₹1,000–₹3,000',
    planningDifficulty: 'Easy',
    timeRequired: '1–2 hours',
    romanceRating: '★★★★★',
    adventureRating: '★★☆☆☆',
  },
  {
    title: 'Best for a New Relationship',
    item: 'Mini Date-Box',
    description: 'A small, low-pressure box built around a shared activity, handwritten note, and a light personal touch.',
    image: '/LoveVerse.png',
    rating: 9.6,
    bestFor: 'New couples looking for thoughtful but balanced gifting',
    budget: '₹800–₹2,500',
    planningDifficulty: 'Easy',
    timeRequired: '1–3 hours',
    romanceRating: '★★★★☆',
    adventureRating: '★★★☆☆',
  },
  {
    title: 'Best Last-Minute Option',
    item: 'Open-When Valentine\'s Card Set',
    description: 'A playful set of letters and tiny prompts that turns a short-notice surprise into a meaningful experience.',
    image: '/LoveVerse.png',
    rating: 9.4,
    bestFor: 'Busy couples or delayed shoppers',
    budget: '₹500–₹1,800',
    planningDifficulty: 'Very Easy',
    timeRequired: '30 minutes',
    romanceRating: '★★★★☆',
    adventureRating: '★☆☆☆☆',
  },
];

const valentinesGiftIdeas = [
  { name: 'Valentine\'s Date-Night Envelope Set', description: 'A set of handwritten notes, a few “open when” prompts, and a simple date-night plan that feels personal and memorable.', bestFor: 'Couples who want a meaningful evening', budget: '₹500–₹2,000', icon: Heart },
  { name: 'Conversation Card Deck for Couples', description: 'Questions designed for deeper connection, playful laughter, and an easy way to build a more intimate Valentine\'s night.', bestFor: 'Couples who enjoy talking and listening', budget: '₹600–₹1,800', icon: BookOpen },
  { name: 'Two-Person Breakfast-in-Bed Kit', description: 'A romantic morning setup with pastries, coffee, a handwritten note, and a quiet early Valentine\'s ritual.', bestFor: 'Slow, intimate mornings', budget: '₹800–₹2,500', icon: Coffee },
  { name: 'Valentine\'s Movie Night Bundle', description: 'A curated movie-night box with snacks, cozy throws, their favorite films, and a note that sets the tone for the evening.', bestFor: 'Low-key but memorable nights in', budget: '₹700–₹2,200', icon: Film },
  { name: 'Open-When Valentine\'s Letter Set', description: 'A beautifully written series of letters for different moments — before the date, after dinner, on a busy week, and for a future day.', bestFor: 'Longer-distance or emotionally expressive partners', budget: '₹600–₹2,000', icon: Gift },
  { name: 'Hidden-Message Chocolate Box', description: 'A themed chocolate box with notes tucked inside, turning a classic treat into a personal keepsake.', bestFor: 'Sweet, playful gifting', budget: '₹500–₹1,500', icon: Sparkle },
  { name: 'Couple\'s Playlist Card', description: 'A physical card listing songs that remind you of each other, paired with a simple listening night or drive together.', bestFor: 'Music-loving couples', budget: '₹300–₹1,000', icon: Music },
  { name: 'Love Coupon Book', description: 'A printable or handmade set of small promises — breakfast date, movie night, back-rub, favorite dessert run — that feel personal and useful.', bestFor: 'Partners who value thoughtful gestures', budget: '₹300–₹1,200', icon: Bookmark },
  { name: 'Valentine\'s Picnic Basket', description: 'A soft picnic setup with snacks, blankets, a handwritten note, and a place to enjoy time together outdoors.', bestFor: 'Couples who prefer relaxed romance', budget: '₹1,000–₹3,500', icon: Compass },
  { name: 'Midnight Dessert Surprise', description: 'A surprise dessert delivery or homemade treats paired with a short note that makes the evening feel intentionally romantic.', bestFor: 'Late-night celebrations', budget: '₹700–₹2,000', icon: Utensils },
  { name: 'Favorite-Memory Card Set', description: 'Cards that highlight your favorite shared memories, small details you love, and what made your relationship feel special.', bestFor: 'Sentimental couples', budget: '₹400–₹1,500', icon: Star },
  { name: 'Two-Person Puzzle Night', description: 'A puzzle, cozy drinks, and a tiny challenge designed to bring you together in an intentionally unhurried way.', bestFor: 'Quiet, interactive evenings', budget: '₹500–₹1,800', icon: CheckSquare },
];

const affordableGiftIdeas = [
  { name: 'Handwritten Love Note Set', description: 'A stack of notes with little reminders of what you love, admire, and hope for together.', bestFor: 'Small but meaningful gifts', budget: '₹300–₹800', icon: Heart },
  { name: 'Mini Date Kit', description: 'A simple kit including snacks, a playlist card, and a tiny planned experience for the evening.', bestFor: 'Budget-conscious romance', budget: '₹500–₹1,200', icon: Gift },
  { name: 'Coffee or Dessert Date Voucher', description: 'A cute card that promises a favorite coffee, dessert, or walk together on a specific date.', bestFor: 'Low-pressure Valentine\'s plans', budget: '₹400–₹1,000', icon: Coffee },
  { name: 'Personalized Bookmark or Keepsake', description: 'A thoughtful small item with your initials, a date, or a short phrase that carries meaning.', bestFor: 'Practical but sentimental gifts', budget: '₹400–₹1,500', icon: Bookmark },
  { name: 'Valentine\'s Care Package', description: 'A small box with their favorite snacks, a soft scent, a note, and a tiny token that feels considered.', bestFor: 'Quick surprise gifting', budget: '₹700–₹1,800', icon: Gift },
];

const bestGifts = valentinesGiftIdeas;
const uniqueGiftIdeas = valentinesGiftIdeas.slice(0, 8);
const herGiftIdeas = [
  { name: 'Valentine\'s Morning Surprise Box', description: 'A small box of her favorite breakfast items, flowers, and a note that makes the start of the day feel intentional.', bestFor: 'Thoughtful, romantic mornings', budget: '₹800–₹2,500', icon: Heart },
  { name: 'Memory Lane Card Set', description: 'Cards that capture your best moments together, from your first date to the little things you now take for granted.', bestFor: 'Sentimental gift givers', budget: '₹500–₹1,800', icon: BookOpen },
  { name: 'Intimate Date-Night Box', description: 'A curated box with a playlist, candle, sweets, and a handwritten plan for the evening ahead.', bestFor: 'Couples who love intentional rituals', budget: '₹1,200–₹3,000', icon: Sparkle },
  { name: 'Weekend-Ready Romantic Kit', description: 'A simple set with a dressy detail, a thoughtful note, and a plan for a memorable evening together.', bestFor: 'Relationship milestones', budget: '₹1,500–₹4,000', icon: Gift },
];
const himGiftIdeas = [
  { name: 'His Favorite Coffee & Notes Kit', description: 'A practical but personal set built around a ritual he enjoys and a few notes about why he matters to you.', bestFor: 'Practical romantics', budget: '₹600–₹1,800', icon: Coffee },
  { name: 'Mini Adventure Date Card', description: 'A small experience card promising a walk, outing, game night, or favorite food plan built around his interests.', bestFor: 'Low-pressure gifting', budget: '₹700–₹2,200', icon: Compass },
  { name: 'Shared Hobby Night Box', description: 'A quiet, useful gift that supports a hobby he already loves, paired with a date-night plan.', bestFor: 'Partners who value effort over flash', budget: '₹1,000–₹3,000', icon: Gift },
  { name: 'Open-When Card Bundle', description: 'A playful set of messages for busy weeks, stressful days, or future date ideas that keep the romance alive.', bestFor: 'Long-term partners', budget: '₹500–₹1,500', icon: Heart },
];
const couplesGiftIdeas = [
  { name: 'Valentine\'s Breakfast Date Kit', description: 'A shared morning ritual with pastries, flowers, and a handwritten note that turns the day into a memory.', bestFor: 'Couples celebrating together', budget: '₹800–₹2,500', icon: Coffee },
  { name: 'At-Home Tasting Night', description: 'A tiny tasting menu of chocolates, desserts, or favorite drinks paired with a quiet evening in.', bestFor: 'Cozy, intimate dates', budget: '₹700–₹2,000', icon: Utensils },
  { name: 'Love-Themed Book Pairing', description: 'Two books or one book and a note that turns reading into a shared ritual with a romantic twist.', bestFor: 'Book lovers', budget: '₹600–₹2,000', icon: BookOpen },
  { name: 'Date-Night Dice or Prompt Jar', description: 'A fun tool for choosing a small gesture, plan, or adventure when you want to keep the evening spontaneous.', bestFor: 'Playful couples', budget: '₹400–₹1,200', icon: Sparkles },
];
const budgetGuide = [
  { title: 'Under ₹1,000', description: 'Simple, heartfelt Valentine\'s gifts such as notes, snacks, small keepsakes and a thoughtful date plan.', icon: Heart },
  { title: '₹1,000–₹2,000', description: 'Great for mini-date kits, memory cards, small boxes and curated at-home experiences.', icon: Gift },
  { title: '₹2,000–₹5,000', description: 'Ideal for meaningful date-night setups, premium care packages and shared memory gifts.', icon: Star },
  { title: '₹5,000+', description: 'Best when the gift is tied to a shared experience, a milestone, or a meaningful keepsake.', icon: Diamond },
];

const relationshipLength = [
  { label: '1 Month', tip: 'Sweet and simple. A handwritten note, a single flower, or a small token that says "I\'m glad we met."', icon: Heart },
  { label: '6 Months', tip: 'A photo from your favorite memory together, a charm with a shared meaning, or an experience that builds on what you\'ve started.', icon: Sparkles },
  { label: '1 Year', tip: 'Celebrate the milestone with a custom keepsake, a romantic dinner, or a piece of jewelry that marks your first year.', icon: Star },
  { label: '5 Years', tip: 'Choose something that honors your journey: a curated memory book, a luxury getaway, or a meaningful upgrade to something they love.', icon: Diamond },
  { label: '10 Years', tip: 'A decade deserves something extraordinary. Consider a legacy gift, a renewal ceremony, or an heirloom-quality piece.', icon: Globe },
];

const personalitySections = [
  { label: 'The Planner', icon: Calendar, items: ['A Valentine’s itinerary', 'A reservation surprise', 'A scheduled date plan'] },
  { label: 'The Homebody', icon: Heart, items: ['Movie-night box', 'Dessert date setup', 'Cozy indoor surprise'] },
  { label: 'The Food Lover', icon: Coffee, items: ['Breakfast surprise', 'Tasting night', 'Favorite dessert pairing'] },
  { label: 'The Sentimental Partner', icon: BookOpen, items: ['Memory cards', 'Love letter set', 'Time capsule moment'] },
  { label: 'The Playful Partner', icon: Sparkles, items: ['Couple challenge', 'Prompt deck', 'Scavenger-hunt date'] },
  { label: 'The Adventurous Partner', icon: Zap, items: ['Surprise outing', 'Day-trip plan', 'Activity challenge'] },
];

const stageSections = [
  { title: 'New Relationship', description: 'Keep it sweet, simple, and sincere. The goal is warmth and comfort rather than pressure or over-commitment.', items: ['A handwritten note', 'A low-key date idea', 'A playful surprise that feels personal'] },
  { title: 'Dating', description: 'Focus on shared rituals and tiny details that make the day feel considered rather than generic.', items: ['A homemade dessert plan', 'A favorite-movie night box', 'A memory card set'] },
  { title: 'Engaged', description: 'Celebrate the excitement of what is next without turning the day into a wedding milestone event.', items: ['A date-night itinerary', 'A keepsake box with future plans', 'A thoughtful surprise dinner'] },
  { title: 'Married', description: 'Lean into comfort, routine, and connection. Valentine’s is a reminder to make an ordinary week feel intentional.', items: ['A slow breakfast surprise', 'An at-home date ritual', 'A handwritten love letter'] },
  { title: 'Long-Term', description: 'Revisit a favorite tradition or create a new one. The best gifts build on the story you already share.', items: ['A memory jar', 'A repeat Valentine’s ritual', 'A future date plan'] },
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
    question: 'What is the best Valentine\'s Day gift?',
    answer:
      'The best Valentine\'s Day gift is one that matches your relationship, feels personal, and reflects a moment or detail only you two share.',
  },
  {
    question: 'What should I gift my girlfriend on Valentine\'s Day?',
    answer:
      'A thoughtful gift for your girlfriend usually combines a personal touch with an experience or shared ritual, such as a handwritten note, date-night kit, or small keepsake tied to your history together.',
  },
  {
    question: 'What should I gift my boyfriend on Valentine\'s Day?',
    answer:
      'A thoughtful gift for your boyfriend can be practical, playful, or experiential — the key is to match his interests and your shared plans without forcing a generic “boyfriend gift” formula.',
  },
  {
    question: 'What are unique Valentine\'s Day gifts?',
    answer:
      'Unique Valentine\'s gifts are often small but highly personal: letter sets, memory cards, a date-night envelope, a playlist card, or a care package built around an inside joke or favorite tradition.',
  },
  {
    question: 'What are good Valentine\'s Day gifts for couples?',
    answer:
      'Couples gifts often work best when they invite time together, such as a movie-night bundle, picnic basket, shared memory kit, or a date experience with a meaningful note attached.',
  },
  {
    question: 'What should I give someone in a new relationship for Valentine\'s Day?',
    answer:
      'Choose something low-pressure, thoughtful, and easy to enjoy together — a mini date kit, short letter set, dessert surprise, or relaxed activity that feels personal without feeling too intense.',
  },
  {
    question: 'What are affordable Valentine\'s Day gifts?',
    answer:
      'Affordable Valentine\'s gifts can still feel meaningful when they are thoughtful and specific. Notes, dessert treats, a planned date, a small keepsake, or a care package often create more emotion than a higher price tag.',
  },
  {
    question: 'What are good last-minute Valentine\'s Day gifts?',
    answer:
      'Last-minute gifts work well when they are simple but intentional: a handwritten card set, a favorite dessert, a movie-night bundle, a same-day date plan, or a small keepsake tied to a shared memory.',
  },
  {
    question: 'How much should I spend on a Valentine\'s Day gift?',
    answer:
      'There is no fixed amount. The most meaningful gifts usually reflect thought, timing, and relevance to your relationship rather than a strict budget rule.',
  },
  {
    question: 'What makes a Valentine\'s Day gift feel meaningful?',
    answer:
      'A meaningfully romantic gift usually includes a personal detail, a shared reference, and a little effort in presentation or planning. Thoughtfulness matters more than price.',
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
  'Set a Valentine\'s budget that feels comfortable and realistic',
  'Think about the kind of moment you want to create — at home, out, or somewhere in between',
  'Choose the gift based on how you know them, not on generic category pressure',
  'Order early if the gift needs delivery, engraving, or special packaging',
  'Plan how you\'ll present it so the timing feels intentional, not rushed',
  'Write a short note that explains why you chose it and what it means to you',
  'Add one small ritual or touch that makes the gift feel distinctly Valentine\'s',
  'Have a backup plan if the main idea falls through at the last minute',
  'Keep the experience simple and personal rather than overly elaborate',
  'Capture the moment so the memory feels part of the story, not just the purchase',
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
    { id: 'unique-gifts', label: 'Unique Picks' },
    { id: 'gifts-for-couples', label: 'For Couples' },
    { id: 'budget-guide', label: 'Budget' },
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

/* Section Separator */
function SectionSeparator() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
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
      '@type': 'CollectionPage',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts',
      url: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
      name: "Best Valentine's Day Gifts (2026): Unique & Thoughtful Ideas | LoveVerse",
      description:
        'Discover thoughtful Valentine\'s Day gift ideas for 2026, including romantic date-night surprises, meaningful keepsakes, and budget-friendly ways to celebrate the season.',
      isPartOf: { '@id': 'https://www.myloveverse.com/#website' },
      about: { '@id': 'https://www.myloveverse.com/#organization' },
      datePublished: '2026-01-01',
      dateModified: '2026-09-15',
      breadcrumb: { '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#breadcrumb' },
      primaryImageOfPage: { '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#hero-image' },
      inLanguage: 'en-US',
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
      headline: "Best Valentine's Day Gifts (2026): Unique & Thoughtful Ideas | LoveVerse",
      description:
        'Discover thoughtful Valentine\'s Day gifts for 2026, including romantic date-night surprises, meaningful keepsakes, and budget-friendly ways to celebrate the season.',
      name: "Best Valentine's Day Gifts (2026)",
      author: [{ '@type': 'Organization', name: 'LoveVerse Editorial Team' }],
      publisher: { '@type': 'Organization', name: 'LoveVerse' },
      url: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
      mainEntityOfPage: 'https://www.myloveverse.com/gifts/valentines-day-gifts',
      image: { '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#hero-image' },
      datePublished: '2026-01-01',
      dateModified: '2026-09-15',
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
      '@type': 'ItemList',
      '@id': 'https://www.myloveverse.com/gifts/valentines-day-gifts/#gift-list',
      itemListElement: valentinesGiftIdeas.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        description: item.description,
        url: `https://www.myloveverse.com/gifts/valentines-day-gifts#best-gifts`,
      })),
      numberOfItems: valentinesGiftIdeas.length,
    },
  ],
};

// ─── PAGE ──────────────────────────────────────────────────────
export default function ValentinesDayGiftsPage() {
  const [decisionState, setDecisionState] = useState<Record<string, string>>({});
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleDecisionChange = useCallback((question: string, value: string) => {
    setDecisionState((prev) => ({ ...prev, [question]: value }));
  }, []);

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

          <div className="relative mx-auto w-full max-w-6xl">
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
                    50 Best Valentines
                    <span className="mt-2 block">Day Gifts for 2026</span>
                  </h1>
                </motion.div>
                <motion.p variants={fadeUp} className="mt-6 max-w-6xl text-2xl font-light leading-relaxed text-white/80">
                  Unique, thoughtful ideas for her, him, couples, and every relationship stage.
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
                      {['Unique', 'Thoughtful', 'Affordable', 'Last-Minute'].map((badge) => (
                        <div key={badge} className="border border-white/10 bg-white/[0.03] px-4 py-3 text-center transition hover:bg-white/[0.06]">
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
                            {badge}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                      <Shield className="h-4 w-4 text-[#C9A96E]" aria-hidden="true" />
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">LoveVerse Editorial Selection · Updated 2026</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── STICKY NAV ─── */}
        <section className="sticky top-0 z-40 border-b border-[#e5ddd0] bg-white/95 backdrop-blur-md py-3" role="navigation" aria-label="Section navigation">
          <div className="mx-auto flex max-w-6xl overflow-x-auto whitespace-nowrap items-center gap-2 px-4 sm:px-6 scrollbar-hide">
            {[
              { label: 'Featured', href: '#featured-collections' },
              { label: "Editor's Choice", href: '#editor-choice' },
              { label: 'Best Gifts', href: '#best-gifts' },
              { label: 'Unique Picks', href: '#unique-gifts' },
              { label: 'For Couples', href: '#gifts-for-couples' },
              { label: 'Budget', href: '#budget-guide' },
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

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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
                <div className="mx-auto max-w-6xl">
                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9A96E]/10">
                        <Award className="h-6 w-6 text-[#C9A96E]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#111111]">Valentine's-first curation</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#666]">We focus on gifts that fit the occasion, a relationship stage, and the kind of moment you want to create.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9A96E]/10">
                        <Shield className="h-6 w-6 text-[#C9A96E]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#111111]">Relationship-focused guidance</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#666]">The best gifts here are chosen for emotional fit, usefulness, and how naturally they fit a real Valentine’s plan.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9A96E]/10">
                        <Calendar className="h-6 w-6 text-[#C9A96E]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#111111]">Updated for 2026</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#666]">This guide is reviewed and refreshed for the current Valentine’s season with relevant, timely ideas.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9A96E]/10">
                        <Users className="h-6 w-6 text-[#C9A96E]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#111111]">Useful, not inflated</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#666]">We keep the focus on meaningful Valentine’s ideas instead of broad, duplicate collections that compete with other gift pages.</p>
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
                    Each pick is chosen to feel memorable, thoughtful, and appropriate for the season — without overcomplicating the gift-giving decision.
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

              {/* ─── UNIQUE GIFTS ─── */}
              <section id="unique-gifts" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Unique Valentine’s Ideas" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Thoughtful gifts that feel personal instead of generic
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    The strongest Valentine’s gifts usually include a memory, a ritual, or a note that says you noticed what matters to them.
                  </motion.p>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {uniqueGiftIdeas.map((gift) => {
                    const Icon = gift.icon;
                    return (
                      <motion.div key={gift.name} variants={fadeUp} className="border border-[#e5ddd0] bg-white p-6 transition hover:border-[#C9A96E] hover:shadow-md">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center bg-[#F7F3ED] text-[#C9A96E]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <h3 className="text-lg font-medium text-[#111111]">{gift.name}</h3>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-[#666]">{gift.description}</p>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </section>

              <SectionSeparator />

              {/* ─── GIFTS BY RECIPIENT ─── */}
              <section id="gifts-for-couples" className="scroll-mt-24 py-20 bg-[#111111] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Valentine’s gift ideas by recipient" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-white sm:text-4xl lg:text-5xl">
                    Choose a gift style that fits the relationship you actually have
                  </motion.h2>
                </motion.div>

                <div className="grid gap-6 lg:grid-cols-3">
                  <div id="gifts-for-her" className="scroll-mt-24 rounded-sm border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">For Her</p>
                    <h3 className="mt-4 text-2xl font-light text-white">Romantic, personal, memorable</h3>
                    <ul className="mt-6 space-y-3 text-sm leading-6 text-white/70">
                      {herGiftIdeas.map((item) => (
                        <li key={item.name} className="flex items-start gap-2">
                          <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="#best-gifts" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
                      Explore Valentine's gift ideas <ChevronRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>

                  <div id="gifts-for-him" className="scroll-mt-24 rounded-sm border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">For Him</p>
                    <h3 className="mt-4 text-2xl font-light text-white">Thoughtful, useful, and personal</h3>
                    <ul className="mt-6 space-y-3 text-sm leading-6 text-white/70">
                      {himGiftIdeas.map((item) => (
                        <li key={item.name} className="flex items-start gap-2">
                          <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="#unique-gifts" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
                      See more unique Valentine’s ideas <ChevronRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>

                  <div id="gifts-for-couples" className="scroll-mt-24 rounded-sm border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">For Couples</p>
                    <h3 className="mt-4 text-2xl font-light text-white">Shared moments over more stuff</h3>
                    <ul className="mt-6 space-y-3 text-sm leading-6 text-white/70">
                      {couplesGiftIdeas.map((item) => (
                        <li key={item.name} className="flex items-start gap-2">
                          <span className="mt-1.5 block h-1.5 w-1.5 bg-[#C9A96E] shrink-0" aria-hidden="true" />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="#budget-guide" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
                      See budget-friendly ideas <ChevronRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </section>

              <SectionSeparator />

              {/* ─── BUDGET GUIDE ─── */}
              <section id="budget-guide" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Budget Guide" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Valentine’s gifts by budget, without sacrificing meaning
                  </motion.h2>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {budgetGuide.map((guide) => {
                    const Icon = guide.icon;
                    return (
                      <motion.div key={guide.title} variants={fadeUp} className="border border-[#e5ddd0] bg-[#F7F3ED] p-6 transition hover:border-[#C9A96E] hover:shadow-md">
                        <div className="flex h-12 w-12 items-center justify-center bg-white text-[#C9A96E]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 text-xl font-medium text-[#111111]">{guide.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#666]">{guide.description}</p>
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
                  className="mx-auto max-w-6xl"
                >
                  <div className="mb-12 text-center">
                    <SectionBadge label="Decision Guide" />
                    <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                      Find the right Valentine’s gift in 4 quick questions
                    </motion.h2>
                    <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                      A few quick answers help narrow the tone, the budget, and the kind of surprise that will land best.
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
                      <Link href="#unique-gifts" className="text-[#C9A96E] underline transition hover:text-[#b8955a]">Unique Picks</Link>
                      {' · '}
                      <Link href="#gifts-for-her" className="text-[#C9A96E] underline transition hover:text-[#b8955a]">For Her</Link>
                      {' · '}
                      <Link href="#gifts-for-him" className="text-[#C9A96E] underline transition hover:text-[#b8955a]">For Him</Link>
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
                    10 steps to a smoother Valentine’s surprise
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    A simple plan helps you choose something that feels personal, timely, and easy to deliver.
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
                aria-label="Gift-giving tips"
              >
                <div className="mb-12 text-center">
                  <SectionBadge label="Quick Tips" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Small details make the biggest difference
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    The most memorable Valentine’s gifts usually feel specific, personal, and easy to enjoy together.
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
                    The common traps to skip this Valentine’s Day
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    Thoughtful gifting works best when it stays specific, relevant, and consistent with how your relationship actually feels.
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

              {/* ─── QUOTE DIVIDER ─── */}
              <motion.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="bg-[#111111] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16"
              >
                <div className="mx-auto max-w-6xl text-center">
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

              {/* ─── VALENTINE STYLE GUIDE ─── */}
              <section id="gift-style-guide" className="scroll-mt-24 py-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="mb-12 text-center"
                >
                  <SectionBadge label="Valentine’s Gift Styles" />
                  <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-light text-[#111111] sm:text-4xl lg:text-5xl">
                    Pick the kind of Valentine’s mood you want to create
                  </motion.h2>
                  <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#555]">
                    A thoughtful Valentine’s gift feels best when it matches the tone of your relationship: quiet, playful, romantic, or full of shared experiences.
                  </motion.p>
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={staggerContainer}
                  className="grid gap-6 lg:grid-cols-3"
                >
                  {[
                    {
                      title: 'Mood: Intimate & Quiet',
                      text: 'Handwritten notes, cozy date-night rituals, and thoughtful small touches often land deeper than expensive goods.',
                    },
                    {
                      title: 'Mood: Playful & Light',
                      text: 'A card deck, dessert date, surprise box, or playful challenge keeps the season feeling genuine and fun.',
                    },
                    {
                      title: 'Mood: Experience-First',
                      text: 'A shared experience, private outing, or date-night plan can be the emotional core of the whole celebration.',
                    },
                  ].map((item) => (
                    <motion.article key={item.title} variants={fadeUp} className="border border-[#e5ddd0] bg-white p-6">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">Valentine mood</p>
                      <h3 className="mt-4 text-2xl font-light text-[#111111]">{item.title}</h3>
                      <p className="mt-4 text-sm leading-relaxed text-[#666]">{item.text}</p>
                    </motion.article>
                  ))}
                </motion.div>

                <motion.div variants={fadeUp} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link href="#best-gifts" className="border border-[#C9A96E] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#C9A96E] hover:text-white text-center">
                    Explore the best gifts
                  </Link>
                  <Link href="#budget-guide" className="border border-[#e5ddd0] bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#555] transition hover:border-[#C9A96E] hover:text-[#111111] text-center">
                    See budget ideas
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
                <div className="mx-auto max-w-6xl text-center">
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
                    { title: 'Date Night Ideas', href: '/date-night-ideas', desc: 'Plan a memorable Valentine’s evening' },
                    { title: 'Love Letters', href: '/love-letters', desc: 'Write the note that makes it personal' },
                    { title: 'Relationship Advice', href: '/relationship-advisor', desc: 'Keep the connection thoughtful and strong' },
                    { title: 'Romantic Quotes', href: '/quotes', desc: 'Add a line that says exactly what you feel' },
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
                      { label: 'Gift Finder', href: '/gift-finder' },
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
                      Every gift featured in this guide is selected for emotional fit, relevance to a Valentine\'s occasion, and how well it suits a specific relationship stage or budget. We prioritize realistic, thoughtful ideas that feel personal rather than generic.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">Our Content Policy</h3>
                    <p className="mt-4 text-sm leading-7 text-[#555]">
                      LoveVerse maintains editorial independence and prioritizes usefulness, clarity, and relevance over inflated category overlap. Our recommendations are shaped by real relationship context and refreshed for the 2026 Valentine's season.
                    </p>
                  </div>
                </div>
                <div className="mt-8 border-t border-[#e5ddd0] pt-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <TrustBadge icon={CheckCircle2} text="LoveVerse Editorial Selection" />
                    <TrustBadge icon={Calendar} text="Updated Sept 2026" />
                    <TrustBadge icon={Users} text="Relationship-focused gifting" />
                    <TrustBadge icon={Shield} text="Independent curation" />
                    <TrustBadge icon={Star} text="Valentine's-first guidance" />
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
                <div className="mx-auto max-w-6xl text-center">
                  <p className="text-xs uppercase tracking-[0.35em] text-[#C9A96E]/60">Make it unforgettable</p>
                  <h2 className="mt-4 text-3xl font-light text-white sm:text-4xl lg:text-5xl">
                    Make this Valentine's Day the one they remember
                  </h2>
                  <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/50">
                    Choose a gift that speaks to your story, your love language, and your shared future. Use LoveVerse to turn Valentine's Day into a celebration of connection, attention, and unforgettable moments.
                  </p>
                  <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link
                      href="#best-gifts"
                      className="group bg-[#C9A96E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#111111] transition hover:bg-[#b8955a]"
                    >
                      <span className="flex items-center gap-2">
                        Explore the best gifts
                        <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                    <Link
                      href="#budget-guide"
                      className="group border border-white/20 px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:border-white/40 hover:bg-white/5"
                    >
                      <span className="flex items-center gap-2">
                        Find gifts by budget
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
      <GiftDecisionNotes category="valentines-day-gifts" /></main>
    </>
  );
}