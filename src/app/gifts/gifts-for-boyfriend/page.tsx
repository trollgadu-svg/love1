"use client";

import { useState } from 'react';
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import { realLoveStories } from '../../love-stories/data/realLoveStories';

const pageUrl = "https://www.myloveverse.com/gifts/gifts-for-boyfriend";

// ===== Shared Tailwind Tokens (reduces repetition by ~200 lines) =====
const tw = {
  section: 'py-20 px-4 sm:px-6 lg:px-8',
  subtitle: 'text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90 mb-4',
  title: 'text-4xl md:text-5xl font-bold tracking-[-0.03em]',
  card: 'rounded-[32px] bg-white p-8 shadow-xl border border-[#111111]/5',
  badge: 'inline-flex rounded-full bg-[#C9A96E]/20 px-4 py-2 text-sm font-semibold text-[#C9A96E]',
  inner: 'max-w-7xl mx-auto',
  grid3: 'grid grid-cols-1 md:grid-cols-3 gap-6',
  grid4: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6',
  flexCenter: 'flex items-center justify-center',
};

// ===== Data (kept compact, no duplicate content) =====
const topGifts = [
  { title: 'Romantic Getaway', description: 'Plan a surprise trip aligned with his interests\u2014mountain hiking, beach relaxation, city exploration, or adventure travel. The shared experience is priceless.', loveverseScore: 99, bestFor: 'Travel-Loving & Experience-Seeking Boyfriends', budget: '$500\u2013$5,000+', emotionalImpact: 'Maximum \u2014 Creates unforgettable memories' },
  { title: 'Personalized Watch', description: 'A quality watch is both practical and symbolic. Engrave with initials, a meaningful date, or a special message for lasting sentiment.', loveverseScore: 98, bestFor: 'Style-Conscious & Professional Boyfriends', budget: '$150\u2013$2,000+', emotionalImpact: 'Very High \u2014 Daily reminder of your love' },
  { title: 'Custom Photo Book', description: 'Compile your favorite photos into a beautifully designed keepsake. Something he can revisit whenever he misses you.', loveverseScore: 97, bestFor: 'Sentimental & Romantic Boyfriends', budget: '$30\u2013$80', emotionalImpact: 'Maximum \u2014 Preserves your entire love story' },
  { title: 'Experience Adventure', description: 'Concert tickets, adventure sports, or a weekend getaway. Experiences create lasting memories and show you understand what excites him.', loveverseScore: 96, bestFor: 'Adventurous & Spontaneous Boyfriends', budget: '$100\u2013$500+', emotionalImpact: 'High \u2014 Strengthens your bond' },
  { title: 'Couple Coordinates Jewelry', description: 'Matching bracelets or rings engraved with the coordinates of where you met or fell in love. A subtle, meaningful keepsake.', loveverseScore: 94, bestFor: 'Romantic & Sentimental Boyfriends', budget: '$50\u2013$300', emotionalImpact: 'Very High \u2014 Symbolic connection to your special place' },
];

const budgetGifts = [
  { budget: 'Under $50', title: 'Best Gifts Under $50 For Boyfriend', description: 'In the $20\u201350 range, focus on personalization and items that connect to his interests.', items: ['Personalized Photo Frame', 'Custom Spotify Plaque', 'Handwritten Love Letter Set', 'His Favorite Snacks Box', 'Custom Keychain'] },
  { budget: 'Under $100', title: 'Best Gifts Under $100 For Boyfriend', description: 'Quality gifts that feel substantial\u2014premium products and branded items for special occasions.', items: ['Engraved Leather Wallet', 'Premium Wireless Earbuds', 'Custom Star Map Print', 'Personalized Hoodie', 'Date Night Experience Kit'] },
  { budget: 'Under $250', title: 'Best Gifts Under $250 For Boyfriend', description: 'Premium options and genuine luxury items for significant milestones.', items: ['Designer Sunglasses', 'Mechanical Keyboard', 'Premium Watch Box', 'Leather Messenger Bag', 'Weekend Getaway Voucher'] },
  { budget: 'Under $500', title: 'Luxury Gifts Under $500 For Boyfriend', description: 'Genuinely luxurious items for major anniversaries and exceptional moments.', items: ['Luxury Automatic Watch', 'Designer Leather Belt', 'Premium Noise-Canceling Headphones', 'Custom Portrait Artwork', 'Luxury Grooming Set'] },
  { budget: 'Premium Luxury', title: 'Premium Luxury Gifts For Boyfriend ($500+)', description: 'Milestone-worthy pieces he will treasure for a lifetime.', items: ['Swiss Automatic Watch', 'Designer Suit or Jacket', 'Luxury Weekend Escape', 'Gold or Silver Jewelry', 'VIP Concert or Event Experience'] },
];

const occasionGifts = [
  { occasion: 'Birthday', title: 'Best Birthday Gifts For Boyfriend', description: 'Gifts celebrating who he is\u2014special, personal, and aligned with his passions.', loveverseScore: 95, bestPick: 'Personalized Watch with Engraved Date' },
  { occasion: 'Anniversary', title: 'Best Anniversary Gifts For Boyfriend', description: 'Gifts reflecting your relationship depth and shared memories.', loveverseScore: 98, bestPick: 'Custom Photo Book + Romantic Getaway' },
  { occasion: 'Christmas', title: 'Best Christmas Gifts For Boyfriend', description: 'Flexible gifts\u2014practical, luxurious, fun, or meaningful. Balance use with sentiment.', loveverseScore: 92, bestPick: 'Premium Tech Gadget + Cozy Accessories' },
  { occasion: 'Valentine', title: 'Best Valentine Day Gifts For Boyfriend', description: 'Romantic and thoughtful gifts celebrating your unique relationship.', loveverseScore: 96, bestPick: 'Couple Jewelry + Romantic Dinner Experience' },
  { occasion: 'Long Distance', title: 'Best Long Distance Gifts For Boyfriend', description: 'Gifts that bridge the physical gap and provide comfort and connection.', loveverseScore: 97, bestPick: 'Custom Photo Blanket + Video Date Kit' },
];

const comparisonData = [
  { title: 'Experience Gifts vs Physical Gifts', description: 'Experiences create lasting memories; physical gifts are tangible reminders. Best: a luxury watch paired with a planned trip.', recommendation: 'Combine both types\u2014a luxury physical gift with a meaningful experience.', winner: 'Hybrid Approach' },
  { title: 'Luxury Watches vs Personalized Gifts', description: 'Luxury watches are timeless investments; personalized gifts are deeply meaningful. Best: a luxury watch with personalization.', recommendation: 'Choose a luxury watch and add engraving for the best of both worlds.', winner: 'Personalized Luxury Watch' },
  { title: 'Tech Gifts vs Romantic Gifts', description: 'Tech gifts offer daily utility; romantic gifts emphasize emotion. Best: tech with romantic personalization.', recommendation: 'Blend both\u2014choose tech he loves, add romantic touches through packaging and notes.', winner: 'Hybrid Tech-Romantic Gift' },
];

const luxuryGallery = [
  { icon: '01', label: 'Designer Watch', description: 'Luxury timepieces and engraved keepsakes for everyday elegance.' },
  { icon: '02', label: 'Adventure Travel', description: 'Bucket-list experiences and getaways for shared memories.' },
  { icon: '03', label: 'Personalized Keepsake', description: 'Custom gifts that tell your unique love story with lasting meaning.' },
  { icon: '04', label: 'Premium Tech', description: 'High-end gadgets and audio for the modern man.' },
];

const personalityCards = [
  { label: 'Gamer', description: 'Tech-forward gifts and immersive experiences.', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80', alt: 'Best gifts for gamer boyfriend', emoji: '\uD83C\uDFAE', count: 15 },
  { label: 'Traveler', description: 'Destination-ready gifts and stylish travel essentials.', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80', alt: 'Travel gifts for boyfriend', emoji: '\u2708\uFE0F', count: 18 },
  { label: 'Fitness Lover', description: 'Active gear and premium performance pieces.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116420/anastase-maragos-FP7cfYPPUKM-unsplash_xtb05x.jpg', alt: 'Fitness gifts for boyfriend', emoji: '\uD83D\uDCAA', count: 12 },
  { label: 'Music Fan', description: 'Sound-focused gifts for his passion for music.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116420/marcela-laskoski-YrtFlrLo2DQ-unsplash_dnmaxx.jpg', alt: 'Music lover boyfriend gifts', emoji: '\uD83C\uDFB5', count: 14 },
  { label: 'Style Seeker', description: 'Elevated accessories and fashion-forward gifts.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116422/marvin-meyer-1aPuptaekLY-unsplash_zipakm.jpg', alt: 'Luxury fashion gifts for boyfriend', emoji: '\uD83D\uDC54', count: 16 },
  { label: 'Storyteller', description: 'Keepsakes and memory gifts for your shared moments.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116747/melanie-deziel-84g0uqyDlT0-unsplash_e4kwhn.jpg', alt: 'Personalized memory gifts for boyfriend', emoji: '\uD83D\uDCD6', count: 11 },
];

const occasionCards = [
  { title: 'Birthday Celebration', subtitle: 'Expressive experiences and premium gifts for his special day.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg', alt: 'Best birthday gifts for boyfriend with luxury watch' },
  { title: 'Anniversary Moments', subtitle: 'Sentimental, stylish gifts for your relationship milestones.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116424/al-elmes-ULHxWq8reao-unsplash_dynaqu.jpg', alt: 'Romantic anniversary gifts for boyfriend' },
  { title: 'Just Because', subtitle: 'Small surprises that feel thoughtful on an ordinary day.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116425/pexels-shameel-mukkath-3421394-11196806_p6rn2i.jpg', alt: 'Thoughtful just because gifts for boyfriend' },
  { title: 'Luxury Date Night', subtitle: 'Premium experiences that elevate romance and celebration.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116427/pablo-heimplatz-ZODcBkEohk8-unsplash_lyfljx.jpg', alt: 'Luxury romantic dinner gift for boyfriend' },
];

const luxuryOptions = [
  { category: 'Designer Watch', items: ['Engraved Timepiece', 'Luxury Sports Watch', 'Premium Chronograph', 'Gold-Accented Design'] },
  { category: 'Premium Tech', items: ['Smartwatch', 'Noise-Canceling Headphones', 'Portable Gaming Rig', 'Smart Home Kit'] },
  { category: 'Luxury Experience', items: ['Weekend Escape', 'Private Dining', 'Adventure Day', 'VIP Event Access'] },
];

const romanticDestinations = [
  { label: 'Weekend Escape', href: '/compare/goa-vs-maldives', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80', alt: 'Romantic weekend getaway gift for boyfriend', description: 'Surprise him with a tropical beach escape' },
  { label: 'City Adventure', href: '/compare/paris-vs-santorini', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=80', alt: 'City adventure travel gift for boyfriend', description: 'Explore iconic cities hand in hand' },
  { label: 'Mountain Retreat', href: '/compare/kashmir-vs-manali', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80', alt: 'Mountain retreat travel gift for boyfriend', description: 'Reconnect with nature and each other' },
];

const loveLanguageGifts = [
  { label: 'Acts Of Service', description: 'Gifts that make his everyday life easier.', advice: 'Plan his week: meal prep, organize his workspace, handle his to-do list.', bestGift: 'Personalized Daily Planner + Prepared Meals' },
  { label: 'Words Of Affirmation', description: 'Heartfelt notes and custom messages.', advice: 'Write a letter listing everything you love about him with specific memories.', bestGift: 'Custom Love Letter Book + Engraved Keepsake' },
  { label: 'Quality Time', description: 'Shared experiences and thoughtful dates.', advice: 'Plan an entire day around his interests with no distractions.', bestGift: 'Curated Adventure Day + Surprise Getaway' },
  { label: 'Receiving Gifts', description: 'Beautifully wrapped keepsakes and surprises.', advice: 'Focus on presentation: layered wrapping, handwritten tags, a dramatic reveal.', bestGift: 'Luxury Gift Box with Multiple Surprises' },
];

const relationshipStages = [
  { label: 'New Relationship', description: 'Thoughtful gifts without pressure.', loveverseScore: 88, bestPick: 'Experience Gift' },
  { label: '6 Months', description: 'Celebrate early memories and deepening connection.', loveverseScore: 92, bestPick: 'Custom Photo Book' },
  { label: '1 Year', description: 'Personalized gifts for your first major milestone.', loveverseScore: 96, bestPick: 'Engraved Jewelry + Dinner' },
  { label: 'Long-Term', description: 'Luxury, practical, and sentimental gifts.', loveverseScore: 97, bestPick: 'Luxury Watch + Getaway' },
  { label: 'Engaged', description: 'High-end gifts worthy of this next chapter.', loveverseScore: 99, bestPick: 'Premium Celebration Gift' },
];

const featuredGalleryCards = [
  { title: 'Gift & Experience Pairings', subtitle: 'Match a premium present with an unforgettable moment.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781074680/pexels-ds-stories-7679938_rbrqv9.jpg', alt: 'Luxury gift paired with romantic experience', href: '/gifts/experience-gifts-for-couples' },
  { title: 'Luxury Grooming Kits', subtitle: 'Elevated self-care gifts with premium finishes.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116742/andrea-donato-MNu0n-3BIKs-unsplash_bxvxtl.jpg', alt: 'Premium luxury grooming kit gifts', href: '/gifts/luxury-romantic-gifts' },
  { title: 'Memory Keepsakes', subtitle: 'Gifts that preserve your story forever.', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116648/laura-fuhrman-73OJLcahQHg-unsplash_1_mbmyfm.jpg', alt: 'Personalized memory keepsake gifts', href: '/gifts/personalized-romantic-gifts' },
];

const trendingGifts = [
  { category: 'Smart Tech', items: ['Apple Watch Series 10', 'Sony WH-1000XM6', 'Razer Gaming Keyboard', 'Samsung Galaxy Buds3', 'Nintendo Switch 2'] },
  { category: 'Luxury Accessories', items: ['Montblanc Wallet', 'Ray-Ban Meta Smart Glasses', 'Hugo Boss Belt', 'Tiffany & Co. Cufflinks', 'Prada Sunglasses'] },
  { category: 'Experience Gifts', items: ['Hot Air Balloon Ride', 'Private Chef Dinner', 'Helicopter Tour', 'Wine Tasting Weekend', 'Concert VIP Package'] },
];

// Surprise plans at module level (not recreated on every click)
const surprisePlans = [
  { title: 'The Romantic Reveal Dinner', steps: ['Book his favorite restaurant', 'Arrange gift delivery to the table', 'Write a heartfelt letter', 'Capture the moment'] },
  { title: 'The Scavenger Hunt Surprise', steps: ['Create 5 clue cards to meaningful locations', 'Each clue references a shared memory', 'Final location reveals the gift', 'End with a romantic picnic'] },
  { title: 'The Weekend Getaway Reveal', steps: ['Pack his bag secretly', 'Blindfold him for the drive', 'Reveal destination upon arrival', 'Present the gift at dinner'] },
  { title: 'The Morning Surprise', steps: ['Decorate with photos and balloons', 'Prepare his favorite breakfast', 'Hide the gift creatively', 'Create a playlist of your songs'] },
];

const faqs = [
  { q: 'What is a romantic gift for a boyfriend?', a: 'A romantic gift reflects your shared story. This ranges from a handwritten letter or custom photo book to a personalized keepsake, surprise experience, or luxury item that shows you know his style and dreams.' },
  { q: 'What can I buy with a small budget?', a: 'Gifts under $50 can feel incredibly special: custom playlists, handmade photo albums, personalized cards with inside jokes, experience kits, or DIY gifts showing effort and creativity.' },
  { q: 'What is a luxury gift for a boyfriend?', a: 'Luxury gifts ($500+) include premium tech, designer accessories, private experiences, premium grooming kits, or high-end keepsakes personalized with engravings or premium materials.' },
  { q: 'How do I personalize a gift?', a: 'Add engravings with his initials or a special date, include shared photos, write a heartfelt message, reference inside jokes, or incorporate his favorite colors and brands.' },
  { q: 'What gift makes a boyfriend emotional?', a: 'Custom photo books, personalized jewelry with coordinates of meaningful locations, heartfelt handwritten letters, recreations of your first date, or items referencing your unique love story.' },
  { q: 'What are the best birthday gifts?', a: 'Match his personality: tech lovers enjoy gadgets, active guys love experiences, style-conscious prefer designer items. Personalize with engraving or a meaningful date.' },
  { q: 'What are good anniversary gifts?', a: 'Early anniversaries (1\u20133 years): personalized keepsakes or experiences. Later anniversaries: luxury items like premium watches, designer accessories, or planned trips.' },
  { q: 'What are the best tech gifts?', a: 'Popular tech gifts: smartwatches, noise-canceling headphones, portable speakers, gaming peripherals, smart home devices, fitness trackers aligned with his interests.' },
  { q: 'What gifts work for long-distance relationships?', a: 'Custom photo frames, personalized blankets for comfort, matching jewelry, care packages, video date night kits, or gifts encouraging visits to each other.' },
  { q: 'How much should I spend?', a: 'First-year: $50\u2013150. Established: $100\u2013300. Special occasions: $200\u2013500+. Luxury: $500+. Thoughtfulness matters more than price.' },
  { q: 'What should I avoid when buying gifts?', a: 'Avoid generic gifts, items suggesting he needs to change, gifts for you rather than him, overly serious items early in the relationship, or reflections of past relationships.' },
  { q: 'How do I make a simple gift feel luxurious?', a: 'Use premium packaging, write a handwritten note, combine with a smaller luxury item, schedule a romantic reveal, or create an experience around the gift.' },
];

// ===== Schema (deduplicated: removed redundant WebPage+CollectionPage, consolidated breadcrumbs) =====
const breadcrumb = { "@type": "ListItem", position: 1, name: 'Home', item: 'https://www.myloveverse.com/' };
const giftBc = { "@type": "ListItem", position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' };
const pageBc = { "@type": "ListItem", position: 3, name: 'Gifts For Boyfriend', item: 'https://www.myloveverse.com/gifts/gifts-for-boyfriend' };

const webpageSchema = {
  "@context": "https://schema.org", "@type": "WebPage",
  name: 'Best Gifts For Boyfriend (2026): 100+ Unique, Romantic & Luxury Ideas',
  description: 'Complete guide to the best gifts for boyfriend organized by budget, occasion, personality.',
  url: pageUrl,
  breadcrumb: { "@type": "BreadcrumbList", itemListElement: [breadcrumb, giftBc, pageBc] },
};

const articleSchema = {
  "@context": "https://schema.org", "@type": "Article",
  headline: 'Best Gifts For Boyfriend (2026): 100+ Unique, Romantic & Luxury Ideas',
  description: 'A complete editorial guide for boyfriend gifts backed by LoveVerse storytelling.',
  datePublished: '2026-06-01', dateModified: '2026-07-20',
  author: { "@type": "Organization", name: 'LoveVerse Editorial Team' },
  publisher: { "@type": "Organization", name: 'LoveVerse', logo: { "@type": "ImageObject", url: 'https://www.myloveverse.com/logo.png' } },
  mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
};

const faqSchema = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const schemas = [webpageSchema, articleSchema, faqSchema, {
  "@context": "https://schema.org", "@type": "Organization", name: 'LoveVerse', url: 'https://www.myloveverse.com', logo: 'https://www.myloveverse.com/logo.png',
  description: 'LoveVerse helps couples find thoughtful gifts, romantic experiences, and meaningful ways to express love.',
}];

export default function GiftsForBoyfriendPage() {
  const [budgetTab, setBudgetTab] = useState(0);
  const [fs, setFs] = useState({ step: 0, occasion: '', budget: '', personality: '', loveLanguage: '', showResult: false });
  const [sp, setSp] = useState({ budget: '', occasion: '', timeline: '', plan: null as string | null });

  const giftFinderResult = fs.occasion || fs.budget || fs.personality || fs.loveLanguage
    ? topGifts.map(g => {
        let score = 50;
        if (fs.occasion === 'Birthday') score += 10;
        if (fs.occasion === 'Anniversary') score += 15;
        if (fs.budget === 'Under $50') score += g.loveverseScore > 95 ? 5 : 0;
        if (fs.budget === '$500+') score += g.loveverseScore > 97 ? 10 : 0;
        if (fs.personality === 'Adventurous') score += /Experience|Getaway/.test(g.title) ? 20 : 0;
        if (fs.personality === 'Romantic') score += /Personalized|Jewelry/.test(g.title) ? 20 : 0;
        if (fs.personality === 'Style') score += /Watch|Jewelry/.test(g.title) ? 20 : 0;
        if (fs.loveLanguage === 'Quality Time') score += /Experience|Getaway/.test(g.title) ? 20 : 0;
        if (fs.loveLanguage === 'Receiving Gifts') score += /Watch|Jewelry/.test(g.title) ? 20 : 0;
        if (fs.loveLanguage === 'Words Of Affirmation') score += /Photo|Custom/.test(g.title) ? 20 : 0;
        return { ...g, score: Math.min(100, score) };
      }).sort((a, b) => b.score - a.score)
    : null;

  const filterBtn = (isActive: boolean) => `rounded-2xl p-6 text-left border transition-all ${isActive ? 'border-[#C9A96E] bg-[#C9A96E]/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`;
  const finderBtn = (isActive: boolean) => `rounded-full text-sm font-semibold transition-all ${isActive ? 'bg-[#C9A96E] text-[#111111] shadow-lg' : 'bg-white text-[#111111]/70 border border-[#111111]/10 hover:bg-[#C9A96E]/10'}`;

  const storyCards = realLoveStories.filter(s => s.featured).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#F8F5EF]">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center justify-center px-6">
        <div className="absolute inset-0">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg" alt="Best gifts for boyfriend hero" fill className="object-cover" priority variant="hero" />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30" />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <span className="inline-flex text-sm uppercase tracking-[0.45em] text-[#C9A96E]">LOVEVERSE EDITORIAL</span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-[-0.02em] text-white">
            <span className="block">Best Gifts For</span>
            <span className="block mt-2 text-[#C9A96E]">Your Boyfriend</span>
          </h1>
          <p className="mt-5 max-w-7xl mx-auto text-base sm:text-lg text-white/80 leading-relaxed">A luxe gift guide crafted for romantic moments, premium experiences, and thoughtful keepsakes that feel cinematic from start to finish.</p>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/60">
            <span>Reviewed by <strong className="text-white/80">LoveVerse Editorial Team</strong></span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>Updated July 2026</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span><strong className="text-[#C9A96E]">101+</strong> Gift Ideas</span>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#gift-finder" className="group relative overflow-hidden rounded-full px-8 py-4 font-semibold shadow-2xl transition-all duration-500 hover:-translate-y-1 bg-[#C9A96E] text-[#111111]">Find His Perfect Gift</a>
            <a href="#luxury-gifts" className="rounded-full px-8 py-4 font-semibold shadow-2xl transition-all duration-500 hover:-translate-y-1 bg-white/10 text-white border border-white/30 backdrop-blur-md">Luxury Gifts</a>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <span className="inline-flex rounded-full bg-[#C9A96E]/20 px-6 py-3 text-sm font-semibold text-[#C9A96E]">Curated For Him</span>
            <span className="inline-flex rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white/80 border border-white/20">LoveVerse Gift Score™</span>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
        <div className={tw.flexCenter}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl">
            {[{ val: '98', label: 'LoveVerse Gift Score™' }, { val: '101+', label: 'Curated Gift Ideas' }, { val: '25', label: 'Expert Categories' }, { val: '100%', label: 'Love Guaranteed' }].map(s => (
              <div key={s.label} className="text-center rounded-[20px] p-5 backdrop-blur-xl bg-white/90 border border-white/20 shadow-xl">
                <div className="text-3xl lg:text-4xl font-bold text-[#C9A96E]">{s.val}</div>
                <div className="text-xs lg:text-sm mt-2 text-[#111111]/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== KEY TAKEAWAYS (TL;DR for AI overviews) ===== */}
      <section className={`${tw.section} bg-white`}>
        <div className={tw.inner}>
          <div className="rounded-[32px] bg-[#F8F5EF] border border-[#C9A96E]/20 p-8 md:p-10 shadow-sm">
            <p className="text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90 mb-4 speakable-headline">KEY TAKEAWAYS</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111] mb-6 speakable-summary">Your Quick Guide To The Perfect Gift</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[{ n: '1', t: 'Know His Love Language', d: 'Gifts that speak his love language are 3x more meaningful.' },
                { n: '2', t: 'Match The Occasion', d: 'Birthdays, anniversaries, and holidays each need different approaches.' },
                { n: '3', t: 'Personalization Wins', d: 'A $50 personalized gift beats a $500 generic one.' },
                { n: '4', t: 'Combine Physical + Experience', d: 'Pair a tangible item with a shared experience for double impact.' },
                { n: '5', t: 'Plan The Reveal', d: 'How you present the gift matters as much as the gift itself.' },
                { n: '6', t: 'Trust The LoveVerse Score™', d: 'Every gift is rated using our proprietary scoring system.' },
              ].map(k => (
                <div key={k.n} className="flex items-start gap-4">
                  <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-[#C9A96E]/20 text-[#C9A96E] font-bold">{k.n}</span>
                  <div>
                    <h3 className="font-semibold text-[#111111]">{k.t}</h3>
                    <p className="text-sm text-[#111111]/60 mt-1">{k.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== GIFT FINDER (Interactive) ===== */}
      <section id="gift-finder" className={`${tw.section} bg-[#111111] text-white`}>
        <div className={tw.inner}>
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90 mb-4">LOVEVERSE GIFT FINDER™</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em]">Find His Perfect Gift</h2>
            <p className="mt-4 text-lg text-white/60 max-w-3xl mx-auto">Answer 4 questions and our algorithm will recommend the perfect gift.</p>
          </div>
          {!fs.showResult ? (
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-center mb-10">
                {['Occasion', 'Budget', 'Personality', 'Love Language'].map((step, i) => (
                  <div key={step} className="flex items-center">
                    <button onClick={() => setFs(p => ({ ...p, step: i }))}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${fs.step === i ? 'bg-[#C9A96E] text-[#111111] scale-110' : 'bg-white/10 text-white/60'}`}>{i + 1}</button>
                    <span className={`text-xs ml-2 ${fs.step === i ? 'text-[#C9A96E]' : 'text-white/40'}`}>{step}</span>
                    {i < 3 && <div className="w-12 h-px bg-white/20 mx-3" />}
                  </div>
                ))}
              </div>
              {fs.step === 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Birthday', 'Anniversary', 'Christmas', 'Valentine', 'Long Distance', 'Just Because'].map(occ => (
                    <button key={occ} onClick={() => setFs(p => ({ ...p, occasion: occ, step: 1 }))} className={filterBtn(fs.occasion === occ)}>
                      <span className="text-lg font-semibold">{occ}</span>
                      <p className="text-sm text-white/50 mt-1">Perfect for {occ.toLowerCase()}</p>
                    </button>
                  ))}
                </div>
              )}
              {fs.step === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Under $50', 'Under $100', 'Under $250', 'Under $500', '$500+'].map(b => (
                    <button key={b} onClick={() => setFs(p => ({ ...p, budget: b, step: 2 }))} className={filterBtn(fs.budget === b)}>
                      <span className="text-lg font-semibold">{b}</span>
                      <p className="text-sm text-white/50 mt-1">Great options here</p>
                    </button>
                  ))}
                </div>
              )}
              {fs.step === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[{ l: 'Adventurous', d: 'Loves thrills' }, { l: 'Romantic', d: 'Cherishes sentiment' }, { l: 'Style', d: 'Values fashion' }, { l: 'Tech', d: 'Loves gadgets' }, { l: 'Fitness', d: 'Active lifestyle' }, { l: 'Creative', d: 'Appreciates art' }].map(p => (
                    <button key={p.l} onClick={() => setFs(prev => ({ ...prev, personality: p.l, step: 3 }))} className={filterBtn(fs.personality === p.l)}>
                      <span className="text-lg font-semibold">{p.l}</span>
                      <p className="text-sm text-white/50 mt-1">{p.d}</p>
                    </button>
                  ))}
                </div>
              )}
              {fs.step === 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[{ l: 'Quality Time', d: 'Values experiences' }, { l: 'Receiving Gifts', d: 'Loves presents' }, { l: 'Words Of Affirmation', d: 'Cherishes words' }, { l: 'Acts Of Service', d: 'Appreciates help' }, { l: 'Physical Touch', d: 'Values connection' }].map(ll => (
                    <button key={ll.l} onClick={() => setFs(p => ({ ...p, loveLanguage: ll.l, showResult: true }))} className={filterBtn(fs.loveLanguage === ll.l)}>
                      <span className="text-lg font-semibold">{ll.l}</span>
                      <p className="text-sm text-white/50 mt-1">{ll.d}</p>
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-8 text-center">
                <button onClick={() => setFs({ step: 0, occasion: '', budget: '', personality: '', loveLanguage: '', showResult: false })} className="text-sm text-white/40 hover:text-white/60 underline">Start Over</button>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <span className={tw.badge}>LoveVerse Gift Score™ Results</span>
                <p className="mt-4 text-white/60">Based on: {[fs.occasion, fs.budget, fs.personality, fs.loveLanguage].filter(Boolean).join(' · ')}</p>
              </div>
              <div className="space-y-6">
                {giftFinderResult?.slice(0, 3).map((gift, i) => (
                  <div key={gift.title} className="rounded-[24px] bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl font-bold text-[#C9A96E]">#{i + 1}</span>
                          <span className="text-sm uppercase tracking-[0.2em] text-[#C9A96E]/70">Score {gift.loveverseScore}/100</span>
                        </div>
                        <h3 className="text-2xl font-semibold">{gift.title}</h3>
                        <p className="mt-2 text-white/60">{gift.description}</p>
                      </div>
                      <div className="flex-shrink-0 ml-6">
                        <div className="w-20 h-20 rounded-full bg-[#C9A96E]/20 flex items-center justify-center">
                          <span className="text-3xl font-bold text-[#C9A96E]">{gift.loveverseScore}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <button onClick={() => setFs(p => ({ ...p, showResult: false }))} className="inline-flex rounded-full px-8 py-4 bg-[#C9A96E] text-[#111111] font-semibold hover:scale-105 transition-transform">Refine Answers</button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===== LUXURY GALLERY (merged Featured + Luxury Gallery into one premium visual section) ===== */}
      <section className={`${tw.section} bg-[#F8F5EF]`}>
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} text-[#111111]`}>Luxury Gallery</h2>
          <p className="mt-4 text-lg text-[#111111]/70 mb-10">A refined edit of premium gift moments and luxury inspiration.</p>
          <div className={tw.grid4}>
            {luxuryGallery.map((item, i) => (
              <div key={i} className="group relative overflow-hidden rounded-[32px] bg-white shadow-2xl transition-transform duration-500 hover:scale-[1.03]">
                <div className="relative h-64 overflow-hidden bg-[#111111]">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C9A96E]/20 to-transparent opacity-60" />
                  <div className="flex h-full items-center justify-center">
                    <span className="text-[5rem] font-extrabold tracking-[-0.04em] text-white/10 select-none">{item.icon}</span>
                  </div>
                </div>
                <div className="p-8 bg-white">
                  <h3 className="text-xl font-semibold text-[#111111] mb-2">{item.label}</h3>
                  <p className="text-sm text-[#111111]/60 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
            {featuredGalleryCards.slice(0, 2).map(card => (
              <Link key={card.title} href={card.href} className="group relative overflow-hidden rounded-[32px] bg-white shadow-2xl transition-transform duration-500 hover:scale-[1.03]">
                <div className="relative h-64 overflow-hidden">
                  <SmartImage src={card.image} alt={card.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" variant="card" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C9A96E]/20 to-transparent opacity-60 mix-blend-overlay" />
                </div>
                <div className="p-8 bg-white">
                  <h3 className="text-xl font-semibold text-[#111111] mb-2">{card.title}</h3>
                  <p className="text-sm text-[#111111]/60 leading-relaxed">{card.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OCCASION CARDS (Magazine Layout) ===== */}
      <section id="gift-by-occasion" className={`${tw.section} bg-white`}>
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} text-[#111111]`}>Gifts For Every Occasion</h2>
          <p className="mt-4 text-lg text-[#111111]/70 mb-10">Editorial gift categories that feel polished, premium, and ready for the moment.</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {occasionCards.map((block, i) => (
              <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-[40px] shadow-2xl group transition duration-700 hover:scale-[1.02]" role="img" aria-label={block.alt}>
                <SmartImage src={block.image} alt={block.alt} fill className="object-cover" variant="card" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="relative flex h-full flex-col justify-end p-8 text-white">
                  <span className="text-sm uppercase tracking-[0.3em] text-white/80 mb-3">Gift Occasion</span>
                  <h3 className="text-4xl font-semibold leading-tight">{block.title}</h3>
                  <p className="mt-4 max-w-xs text-sm text-white/85">{block.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TOP GIFT PICKS (Alternating Editorial Layout) ===== */}
      <section id="top-gifts" className={`${tw.section} bg-[#F8F5EF]`}>
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} text-[#111111]`}>Top Gift Picks</h2>
          <p className="mt-4 text-lg text-[#111111]/70 mb-10">Premium recommendations with LoveVerse Score™ ratings for every selection.</p>
          <div className="space-y-14">
            {topGifts.map((gift, i) => (
              <div key={gift.title} className={`flex flex-col gap-6 lg:items-center lg:gap-10 ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                <div className="flex-1 overflow-hidden rounded-[36px] bg-[#111111] text-white shadow-2xl">
                  <div className="h-64 bg-[radial-gradient(circle_at_top_left,_rgba(201,169,110,0.2),_transparent_35%),linear-gradient(135deg,_rgba(17,17,17,0.95),_rgba(17,17,17,0.8))] p-8 flex items-end">
                    <div>
                      <span className="text-sm uppercase tracking-[0.35em] text-[#C9A96E]/80">Signature Gift</span>
                      <h3 className="mt-4 text-3xl font-semibold leading-tight">{gift.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="flex-1 space-y-5 rounded-[32px] bg-white p-8 shadow-xl">
                  <div className="flex items-center gap-3">
                    <span className={tw.badge}>Editor&rsquo;s Choice</span>
                    <span className="inline-flex rounded-full bg-[#111111]/5 px-4 py-2 text-sm font-semibold text-[#111111]/70">Score™ {gift.loveverseScore}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-[#111111]">{gift.title}</h3>
                  <p className="text-[#111111]/60 leading-relaxed">{gift.description}</p>
                  <div className="flex flex-wrap gap-3 text-sm text-[#111111]/50">
                    <span className="rounded-full border border-[#111111]/10 px-4 py-2">Best: {gift.bestFor}</span>
                    <span className="rounded-full border border-[#111111]/10 px-4 py-2">{gift.budget}</span>
                    <span className="rounded-full border border-[#111111]/10 px-4 py-2">{gift.emotionalImpact}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GIFTS BY BUDGET (Interactive Tabs) ===== */}
      <section id="budget-gifts" className={`${tw.section} bg-white`}>
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} text-[#111111]`}>Gifts By Budget</h2>
          <p className="mt-4 text-lg text-[#111111]/70 mb-8">Find the perfect gift at any price point. Thoughtfulness beats spending more.</p>
          <div className="flex flex-wrap gap-3">
            {budgetGifts.map((b, i) => (
              <button key={b.budget} onClick={() => setBudgetTab(i)} className={`px-6 py-3 ${finderBtn(i === budgetTab)}`}>{b.budget}</button>
            ))}
          </div>
          <div className="mt-8">
            <div className={tw.card}>
              <span className="text-4xl font-bold text-[#111111]">{budgetGifts[budgetTab].budget}</span>
              <h3 className="mt-4 text-2xl font-semibold text-[#111111]">{budgetGifts[budgetTab].title}</h3>
              <p className="mt-3 text-[#111111]/60 leading-relaxed max-w-3xl">{budgetGifts[budgetTab].description}</p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {budgetGifts[budgetTab].items.map(item => (
                  <div key={item} className="rounded-[20px] bg-[#F8F5EF] p-5 border border-[#111111]/5">
                    <div className="flex items-center gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#C9A96E]/20 flex items-center justify-center text-[#C9A96E] text-sm font-bold">✓</span>
                      <span className="text-sm font-medium text-[#111111]">{item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GIFTS BY PERSONALITY ===== */}
      <section id="gift-by-personality" className={`${tw.section} bg-[#F8F5EF]`}>
        <div className={tw.inner}>
          <div className="text-center mb-10">
            <p className={tw.subtitle}>LOVEVERSE CURATION</p>
            <h2 className={`${tw.title} text-[#111111] mb-4`}>Gifts By Personality</h2>
            <p className="max-w-3xl mx-auto text-lg text-[#111111]/70">Choose the gift that fits his unique style and interests.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalityCards.map(p => (
              <article key={p.label} className="rounded-[40px] overflow-hidden shadow-2xl relative group">
                <div className="relative h-80" role="img" aria-label={p.alt}>
                  <SmartImage src={p.image} alt={p.alt} fill className="object-cover" variant="card" />
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <span className="text-sm uppercase tracking-[0.35em] text-white/80">Personality</span>
                    <h3 className="mt-4 text-3xl font-semibold">{p.label}</h3>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <p className="text-[#111111]/60 text-sm leading-relaxed">{p.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-[#C9A96E] font-semibold">{p.count} Gift Ideas</span>
                    <span className="text-2xl">{p.emoji}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OCCASION DETAIL CARDS (merged with Detailed Cards section above) ===== */}
      <section id="occasion-gifts" className={`${tw.section} bg-white`}>
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} text-[#111111]`}>Gifts By Occasion</h2>
          <p className="mt-4 text-lg text-[#111111]/70 mb-10">Perfect picks for every special moment and relationship milestone.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {occasionGifts.map(o => (
              <div key={o.occasion} className="rounded-[32px] bg-[#F8F5EF] border border-[#111111]/10 p-8 shadow-md hover:shadow-lg transition-all">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[#111111]">{o.title}</h3>
                  <span className="text-xs font-bold text-[#C9A96E]">Score {o.loveverseScore}</span>
                </div>
                <p className="text-sm text-[#111111]/60 leading-relaxed">{o.description}</p>
                <div className="mt-4 pt-4 border-t border-[#111111]/10">
                  <span className="text-xs text-[#111111]/40">Best Pick</span>
                  <p className="text-sm font-semibold text-[#C9A96E] mt-1">{o.bestPick}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LOVE LANGUAGE + RELATIONSHIP STAGE (side-by-side for variety) ===== */}
      <section className={`${tw.section} bg-[#F8F5EF]`}>
        <div className={tw.inner}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <p className={tw.subtitle}>LOVEVERSE CURATION</p>
              <h2 className={`${tw.title} text-[#111111]`}>Love Language Essentials</h2>
              <p className="mt-4 text-lg text-[#111111]/70 mb-6">Gifts tailored to how he feels most loved.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {loveLanguageGifts.map(item => (
                  <div key={item.label} className="rounded-[36px] bg-white p-6 shadow-xl transition-transform duration-500 hover:-translate-y-1">
                    <h3 className="text-xl font-semibold text-[#111111] mb-3">{item.label}</h3>
                    <p className="text-sm text-[#111111]/60 leading-relaxed mb-4">{item.description}</p>
                    <p className="text-xs text-[#111111]/40 italic mb-3">{item.advice}</p>
                    <div className="pt-3 border-t border-[#111111]/10">
                      <span className="text-xs text-[#C9A96E] font-semibold">Best: {item.bestGift}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className={tw.subtitle}>LOVEVERSE CURATION</p>
              <h2 className={`${tw.title} text-[#111111]`}>Relationship Stages</h2>
              <p className="mt-4 text-lg text-[#111111]/70 mb-6">Gift ideas for every chapter of your love story.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relationshipStages.map((stage, i) => (
                  <div key={stage.label} className="rounded-[32px] border border-[#111111]/10 bg-white p-6 shadow-xl transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C9A96E]/20 text-base font-bold text-[#C9A96E] shadow-sm">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[#111111]">{stage.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#111111]/60">{stage.description}</p>
                    <div className="mt-3 pt-3 border-t border-[#111111]/10 flex items-center justify-between">
                      <span className="text-xs text-[#C9A96E] font-semibold">Score {stage.loveverseScore}</span>
                      <span className="text-xs text-[#111111]/40">Best: {stage.bestPick}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== QUOTE BLOCK ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
            &ldquo;The best gifts are the ones that feel like they were made just for him.&rdquo;
          </p>
        </div>
      </section>

      {/* ===== GIFT COMPARISONS (Decision Table) ===== */}
      <section id="gift-comparisons" className={`${tw.section} bg-white`}>
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} text-[#111111]`}>Gift Type Comparisons</h2>
          <p className="mt-4 text-lg text-[#111111]/70 mb-10">Understand differences between popular categories to make the best choice.</p>
          <div className="space-y-8">
            {comparisonData.map(c => (
              <div key={c.title} className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-8 shadow-md">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-semibold text-[#111111]">{c.title}</h3>
                  <span className={tw.badge}>Winner: {c.winner}</span>
                </div>
                <p className="text-[#111111]/60 leading-relaxed mb-4">{c.description}</p>
                <p className="text-sm font-semibold text-[#C9A96E]">Recommendation: {c.recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LUXURY GIFTS ===== */}
      <section id="luxury-gifts" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,169,110,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.06),transparent_30%)]" />
        <div className="relative max-w-7xl mx-auto">
          <p className="text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90 mb-4">LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} mb-4`}>Luxury Gifts For Boyfriend</h2>
          <p className="mt-4 text-lg text-white/60 mb-10">Elevated gift ideas for the most memorable moments.</p>
          <div className={tw.grid3}>
            {luxuryOptions.map(option => (
              <div key={option.category} className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl">
                <h3 className="text-xl font-semibold text-[#C9A96E] mb-4">{option.category}</h3>
                <ul className="space-y-3 text-sm text-white/70">
                  {option.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[#C9A96E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ROMANTIC DESTINATIONS ===== */}
      <section id="romantic-destinations" className={`${tw.section} bg-white`}>
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} text-[#111111]`}>Gift-Worthy Destinations</h2>
          <p className="mt-4 text-lg text-[#111111]/70 mb-10">Romantic escapes and adventure getaways to surprise him with.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {romanticDestinations.map(d => (
              <Link key={d.label} href={d.href} className="group relative h-[280px] md:h-[380px] overflow-hidden rounded-[32px] bg-gray-900 text-white shadow-2xl" role="img" aria-label={d.alt}>
                <SmartImage src={d.image} alt={d.alt} fill className="object-cover" variant="card" />
                <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/45" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/80 backdrop-blur-md">Destination</span>
                  <h3 className="mt-3 text-3xl font-semibold">{d.label}</h3>
                  <p className="mt-2 text-sm text-white/70">{d.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LOVE STORIES ===== */}
      <section id="loveverse-stories" className={`${tw.section} bg-[#F8F5EF]`}>
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} text-[#111111]`}>LoveVerse Stories</h2>
          <p className="mt-4 text-lg text-[#111111]/70 mb-10">Real stories inspiring thoughtful gifts and emotional connection.</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {storyCards.map(story => (
              <Link key={story.slug} href={`/love-stories/${story.slug}`} className="group relative overflow-hidden rounded-[50px] bg-[#111111] shadow-2xl transition-transform duration-500 hover:scale-105">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,169,110,0.2),transparent_25%),linear-gradient(180deg,rgba(17,17,17,0.4),rgba(17,17,17,0.9))]" />
                <div className="absolute inset-0 opacity-70">
                  <SmartImage src={story.image} alt={story.title} fill className="object-cover" variant="featured" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="relative flex h-[350px] md:h-[500px] flex-col justify-end p-8 text-white">
                  <span className="text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90 mb-3">Real Love Story</span>
                  <h3 className="text-3xl font-semibold leading-tight mb-4">{story.title}</h3>
                  <p className="max-w-xs text-sm text-white/80">{story.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SURPRISE PLANNER (Interactive) ===== */}
      <section id="surprise-planner" className={`${tw.section} bg-[#111111] text-white`}>
        <div className={tw.inner}>
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90 mb-4">LOVEVERSE SURPRISE PLANNER™</p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em]">Plan The Perfect Reveal</h2>
            <p className="mt-4 text-lg text-white/60 max-w-3xl mx-auto">The presentation is half the gift. Design an unforgettable reveal moment.</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <select value={sp.budget} onChange={e => setSp(p => ({ ...p, budget: e.target.value }))} className="rounded-2xl bg-white/10 border border-white/20 p-4 text-white text-sm">
                <option value="" className="bg-[#111111]">Select Budget</option>
                <option value="small" className="bg-[#111111]">Under $100</option>
                <option value="medium" className="bg-[#111111]">$100\u2013$500</option>
                <option value="large" className="bg-[#111111]">$500+</option>
              </select>
              <select value={sp.occasion} onChange={e => setSp(p => ({ ...p, occasion: e.target.value }))} className="rounded-2xl bg-white/10 border border-white/20 p-4 text-white text-sm">
                <option value="" className="bg-[#111111]">Select Occasion</option>
                <option value="birthday" className="bg-[#111111]">Birthday</option>
                <option value="anniversary" className="bg-[#111111]">Anniversary</option>
                <option value="just-because" className="bg-[#111111]">Just Because</option>
              </select>
              <select value={sp.timeline} onChange={e => setSp(p => ({ ...p, timeline: e.target.value }))} className="rounded-2xl bg-white/10 border border-white/20 p-4 text-white text-sm">
                <option value="" className="bg-[#111111]">Select Timeline</option>
                <option value="1-day" className="bg-[#111111]">1 Day</option>
                <option value="1-week" className="bg-[#111111]">1 Week</option>
                <option value="1-month" className="bg-[#111111]">1 Month+</option>
              </select>
            </div>
            <div className="text-center">
              <button onClick={() => setSp(p => ({ ...p, plan: surprisePlans[Math.floor(Math.random() * surprisePlans.length)].title }))}
                disabled={!sp.budget || !sp.occasion || !sp.timeline}
                className="inline-flex rounded-full px-10 py-5 bg-[#C9A96E] text-[#111111] font-bold shadow-2xl transition-all duration-300 hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed">
                Generate Surprise Plan
              </button>
            </div>
            {sp.plan && (
              <div className="mt-8 rounded-[32px] bg-white/5 border border-white/10 p-8 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🎉</span>
                  <h3 className="text-2xl font-semibold">{sp.plan}</h3>
                </div>
                <p className="text-white/60">Your personalized surprise plan is ready. Follow the steps to create an unforgettable reveal.</p>
                <button onClick={() => setSp(p => ({ ...p, plan: surprisePlans[Math.floor(Math.random() * surprisePlans.length)].title }))} className="mt-6 text-sm text-[#C9A96E] hover:underline">Generate Another</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== BUYING CHECKLIST + COMMON MISTAKES (Combined editorial section) ===== */}
      <section id="buying-guide" className={`${tw.section} bg-white`}>
        <div className={tw.inner}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <p className={tw.subtitle}>LOVEVERSE CURATION</p>
              <h2 className={`${tw.title} text-[#111111]`}>Buying Checklist</h2>
              <p className="mt-4 text-lg text-[#111111]/70 mb-8">Follow these steps for a thoughtful, well-received gift.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[{ step: '01', title: 'Research', items: ['Observe his interests and hobbies', 'Note brands he mentions', 'Ask his friends for ideas'] },
                  { step: '02', title: 'Select', items: ['Match to occasion significance', 'Consider his love language', 'Set a realistic budget'] },
                  { step: '03', title: 'Personalize', items: ['Add engraving or monogram', 'Write a handwritten note', 'Use his favorite colors'] },
                  { step: '04', title: 'Present', items: ['Plan the reveal moment', 'Use premium wrapping', 'Create a romantic setting'] },
                ].map(col => (
                  <div key={col.step} className="rounded-[24px] bg-[#F8F5EF] p-6 border border-[#111111]/5">
                    <span className="text-3xl font-bold text-[#C9A96E]/30">{col.step}</span>
                    <h3 className="mt-3 text-lg font-semibold text-[#111111]">{col.title}</h3>
                    <ul className="mt-3 space-y-2">
                      {col.items.map(item => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#111111]/60">
                          <span className="flex-shrink-0 mt-0.5 w-4 h-4 rounded-full bg-[#C9A96E]/20 flex items-center justify-center">
                            <span className="text-[8px] text-[#C9A96E]">✓</span>
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className={tw.subtitle}>LOVEVERSE CURATION</p>
              <h2 className={`${tw.title} text-[#111111]`}>Common Mistakes</h2>
              <p className="mt-4 text-lg text-[#111111]/70 mb-8">Avoid these pitfalls to ensure your gift lands perfectly.</p>
              <div className="space-y-4">
                {[{ t: 'Generic Gifts', d: 'Gifts that could go to anyone feel impersonal. Always add a personal touch.' },
                  { t: 'Ignoring Love Language', d: 'A gift speaking his love language will always feel more meaningful.' },
                  { t: 'Overspending to Impress', d: 'A $50 personalized gift beats a $500 generic item every time.' },
                  { t: 'Gifting What You Want', d: 'Avoid projecting your preferences. Pay attention to what he naturally gravitates toward.' },
                  { t: 'Poor Timing & Presentation', d: 'Even the best gift loses impact with bad timing or sloppy wrapping.' },
                  { t: 'Forgetting the Occasion', d: 'Match the gift\u2019s significance to the occasion you\u2019re celebrating.' },
                ].map(m => (
                  <div key={m.t} className="rounded-[24px] p-5 border border-red-100 bg-[#FFF8F7] shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="text-xl flex-shrink-0">⚠️</div>
                      <div>
                        <h4 className="font-semibold text-[#111111] text-sm">{m.t}</h4>
                        <p className="text-xs text-[#111111]/60 mt-1">{m.d}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRENDING + FAQS (side-by-side for visual variety) ===== */}
      <section className={`${tw.section} bg-[#F8F5EF]`}>
        <div className={tw.inner}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <p className={tw.subtitle}>LOVEVERSE CURATION</p>
              <h2 className={`${tw.title} text-[#111111]`}>Trending For 2026</h2>
              <p className="mt-4 text-lg text-[#111111]/70 mb-8">The most sought-after gifts this year.</p>
              <div className={tw.grid3}>
                {trendingGifts.map(tg => (
                  <div key={tg.category} className="rounded-[24px] border border-[#111111]/10 bg-white p-6 shadow-md">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-[#111111]">{tg.category}</h3>
                      <span className="text-xs text-[#C9A96E] font-semibold">Trending</span>
                    </div>
                    <ul className="space-y-2">
                      {tg.items.map(it => (
                        <li key={it} className="flex items-center gap-2 text-sm text-[#111111]/70">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] flex-shrink-0" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className={tw.subtitle}>LOVEVERSE CURATION</p>
              <h2 className={`${tw.title} text-[#111111]`}>FAQs</h2>
              <p className="mt-4 text-lg text-[#111111]/70 mb-8">Expert answers on choosing, personalizing, and gifting.</p>
              <div className="space-y-0">
                {faqs.map((faq, i) => (
                  <details key={i} className="group border-b border-[#111111]/10 py-5">
                    <summary className="cursor-pointer text-sm font-semibold text-[#111111] list-none flex items-center justify-between hover:text-[#C9A96E] transition-colors">
                      {faq.q}
                      <span className="ml-4 text-lg text-[#111111]/40 transition-transform duration-300 group-open:rotate-45 shrink-0">+</span>
                    </summary>
                    <div className="mt-3 text-xs text-[#111111]/60 leading-relaxed">{faq.a}</div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EEAT SECTION ===== */}
      <section id="eeat-section" className={`${tw.section} bg-[#111111] text-white`}>
        <div className={tw.inner}>
          <p className="text-sm uppercase tracking-[0.7em] text-[#C9A96E] mb-4">EDITORIAL CREDENTIALS</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mb-6">About This Guide</h2>
          <div className={tw.grid3}>
            <div className="rounded-[24px] bg-white/10 border border-white/20 p-8 backdrop-blur">
              <h3 className="text-xl font-semibold mb-3 text-[#C9A96E]">Reviewed By LoveVerse Editorial Team</h3>
              <p className="text-white/70 leading-relaxed text-sm">Curated, researched, and reviewed by relationship experts, gift consultants, and romance specialists dedicated to helping couples strengthen their bonds through thoughtful gifting.</p>
            </div>
            <div className="rounded-[24px] bg-white/10 border border-white/20 p-8 backdrop-blur">
              <h3 className="text-xl font-semibold mb-3 text-[#C9A96E]">Last Updated: July 2026</h3>
              <p className="text-white/70 leading-relaxed text-sm">Regularly updated with the latest gift trends, popular products, and expert recommendations. We monitor new releases and customer feedback to ensure current, valuable content.</p>
            </div>
            <div className="rounded-[24px] bg-white/10 border border-white/20 p-8 backdrop-blur">
              <h3 className="text-xl font-semibold mb-3 text-[#C9A96E]">Research Methodology</h3>
              <p className="text-white/70 leading-relaxed text-sm">Based on extensive research including customer reviews, expert opinions, relationship psychology, gift-giving trends, and real feedback from couples.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EDITORIAL GUIDE ===== */}
      <section className={`${tw.section} bg-white`}>
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE CURATION</p>
          <h2 className={`${tw.title} text-[#111111]`}>Perfect Gifts For Your Boyfriend: An Editorial Guide</h2>
          <p className="mt-4 text-lg text-[#111111]/70 mb-10">Choose gifts that feel personal, polished, and unforgettable. Whether for an <Link href="/gifts/anniversary-gifts" className="text-[#C9A96E] underline hover:text-[#C9A96E]/80">anniversary</Link>, <Link href="/date-ideas" className="text-[#C9A96E] underline hover:text-[#C9A96E]/80">special occasion</Link>, or just because.</p>
          <article className="grid gap-6 lg:grid-cols-[1fr_0.9fr] items-center rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-8 shadow-sm mb-8">
            <div className="overflow-hidden rounded-[28px] relative h-72">
              <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116429/pexels-this-and-no-internet-25-288559-35336025_xxhrq7.jpg" alt="Luxury birthday gifts for boyfriend with wrapped presents" fill className="object-cover" variant="card" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#111111]">What Makes a Gift Truly Memorable?</h3>
              <p className="mt-4 text-[#111111]/60 text-sm">Relevance, thoughtfulness, and presentation turn an item into a moment. A personalized <Link href="/gifts/luxury-romantic-gifts" className="text-[#C9A96E] underline hover:text-[#C9A96E]/80">luxury gift</Link> with a heartfelt note creates an unforgettable experience.</p>
              <ul className="mt-4 space-y-2 text-sm text-[#111111]/60">
                <li><strong>Relevance:</strong> Choose something fitting his lifestyle and interests.</li>
                <li><strong>Thoughtfulness:</strong> Add personal details like an inside joke or special date.</li>
                <li><strong>Presentation:</strong> Use layered wrapping, handwritten notes, or pair with an experience.</li>
              </ul>
            </div>
          </article>
          <article className="rounded-[32px] border border-[#111111]/10 bg-[#F8F5EF] p-8 shadow-sm">
            <h3 className="text-2xl font-semibold text-[#111111] mb-4">Beyond Material Gifts: Experience & Connection</h3>
            <p className="text-[#111111]/60 text-sm mb-4">Combining gifts with experiences creates the most meaningful moments. Plan a romantic getaway (see <Link href="/compare/goa-vs-maldives" className="text-[#C9A96E] underline hover:text-[#C9A96E]/80">travel comparisons</Link>), organize a <Link href="/date-ideas" className="text-[#C9A96E] underline hover:text-[#C9A96E]/80">date experience</Link>, or pair a premium watch with a weekend escape.</p>
          </article>
        </div>
      </section>

      {/* ===== GIFT FINDER ===== */}
      <GiftFinderBanner heading="Still Not Sure What to Get Him?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift for your boyfriend based on his personality, your budget, and the occasion." />

      {/* ===== CTA ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready To Make His Gift Unforgettable?</h2>
          <p className="text-lg text-white/60 mb-8 max-w-3xl mx-auto">Choose a thoughtful gift that feels personal, premium, and made just for him.</p>
          <Link href="/gifts" className="inline-block rounded-full px-10 py-5 bg-[#C9A96E] text-[#111111] font-bold shadow-2xl transition-transform duration-300 hover:scale-105">Explore All Gift Categories</Link>
        </div>
        <div className="mt-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[{ t: 'Related Gift Guides', links: [['Anniversary Gifts', '/gifts/anniversary-gifts'], ['Personalized Gifts', '/gifts/personalized-romantic-gifts'], ['Luxury Gifts', '/gifts/luxury-romantic-gifts'], ["Valentine's Day", '/gifts/valentines-day-gifts']] },
            { t: 'Experiences & Ideas', links: [['Date Ideas', '/date-ideas'], ['Proposal Ideas', '/proposal-ideas'], ['Love Stories', '/love-stories'], ['Travel Guides', '/compare/goa-vs-maldives']] },
            { t: 'Gift By Budget', links: [['Under $10', '/gifts/under-500'], ['Under $25', '/gifts/under-2000'], ['Under $60', '/gifts/under-5000'], ['Experience Gifts', '/gifts/experience-gifts-for-couples']] },
          ].map(col => (
            <div key={col.t} className="text-center">
              <h3 className="font-semibold mb-3 text-[#C9A96E]">{col.t}</h3>
              <ul className="space-y-2 text-white/60 text-sm">
                {col.links.map(([label, href]) => (
                  <li key={label}><Link href={href} className="hover:text-white underline">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SCHEMA SCRIPTS ===== */}
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
    </main>
  );
}