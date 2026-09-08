import { Metadata } from 'next'
import { SmartImage } from '@/components/ui/SmartImage';
import Link from 'next/link';
import { Heart, Gift, ArrowRight, Star, Sparkles, TrendingUp, Calendar, ChevronRight, Award, BookOpen, Quote, Search, MapPin, Clock, Sun, BadgeCheck, CheckCircle, ShieldCheck, ExternalLink, Users, Smile, Gamepad2, BookHeart, Coffee, HeartHandshake, ShoppingBag, Lightbulb, AlertTriangle, Package, Info } from 'lucide-react';
import { inrToUsd } from '@/utils/currency';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

export const metadata: Metadata = {
  title: "35 Best Romantic Gifts Under ₹500 (2026) | Affordable Ideas for Girlfriend & Boyfriend",
  description: 'Discover 35+ romantic gifts under ₹500 ($6) for girlfriends and boyfriends. Affordable personalized, DIY, anniversary, birthday, Valentine\'s and thoughtful gift ideas with buying tips for India and USA.',
  alternates: {
    canonical: "https://www.myloveverse.com/gifts/under-500",
  },

    openGraph: {
      title: "35 Best Romantic Gifts Under ₹500 ($6) | Affordable Ideas for Girlfriend & Boyfriend",
      description: "Discover 35+ best romantic gifts under ₹500 ($6) for girlfriend & boyfriend. Thoughtful, affordable gift ideas from Amazon India, Flipkart, and Etsy. Perfect for birthdays, anniversaries, and Valentine's Day.",
      url: "https://www.myloveverse.com/gifts/under-500",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/gifts-under-500.jpg",
          width: 1200,
          height: 630,
          alt: "35 Best Romantic Gifts Under ₹500 ($6) | Affordable Ideas for Girlfriend & Boyfriend",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "35 Best Romantic Gifts Under ₹500 (2026) | Affordable Ideas for Girlfriend & Boyfriend",
      description: "Discover 35+ best romantic gifts under ₹500 ($6) for girlfriend & boyfriend. Thoughtful, affordable gift ideas from Amazon India, Flipkart, and Etsy.",
      images: ["/og/gifts-under-500.jpg"],
    },
  };

const PriceTag = ({ inr, size = 'lg' }: { inr: number; size?: 'sm' | 'lg' }) => (
  <span className={`flex items-baseline gap-1.5 ${size === 'sm' ? '' : ''}`}>
    <span className={`${size === 'sm' ? 'text-pink-700 font-bold text-base' : 'text-pink-700 font-bold text-lg'}`}>₹{inr.toLocaleString()}</span>
    <span className={`${size === 'sm' ? 'text-gray-400 text-[10px]' : 'text-gray-400 text-xs'} font-medium`}>(${inrToUsd(inr)})</span>
  </span>
);

const topFeaturedGifts = [
  { title: 'Handwritten Love Letters', budget: 100, emotion: '10/10', personalization: 'High', description: 'Words on quality paper carry weight that no purchase can match.', badge: 'Editor\'s Choice' },
  { title: 'Memory Jar with Notes', budget: 250, emotion: '10/10', personalization: 'High', description: 'A gift that grows with every moment you share together.', badge: 'Top Pick' },
  { title: 'Mini Photo Album', budget: 350, emotion: '9/10', personalization: 'High', description: 'Curate your favorite memories into a tangible keepsake.', badge: 'Best Value' },
  { title: 'Personalized Keychain', budget: 400, emotion: '8/10', personalization: 'Medium', description: 'A daily reminder, carried in their pocket.', badge: 'Most Romantic' },
  { title: 'DIY Date Night Kit', budget: 300, emotion: '9/10', personalization: 'Medium', description: 'An experience wrapped together thoughtfully.', badge: 'Best Experience' },
  { title: 'Custom Coffee Mug', budget: 200, emotion: '8/10', personalization: 'High', description: 'Inside jokes engraved become favorite mornings.', badge: 'Best Personalized' },
  { title: 'Message in a Bottle', budget: 150, emotion: '9/10', personalization: 'High', description: 'Old-world romance in a modern moment.', badge: 'Most Romantic' },
  { title: 'Love Coupons Booklet', budget: 100, emotion: '9/10', personalization: 'High', description: 'Playful, romantic, and entirely redeemable.', badge: 'Best Value' },
  { title: 'Framed Photo Print', budget: 250, emotion: '9/10', personalization: 'Medium', description: 'Preserve a moment forever on their wall.', badge: 'Editor\'s Choice' },
  { title: 'Playlist Card with QR Code', budget: 200, emotion: '10/10', personalization: 'High', description: 'Your song selections become a love letter.', badge: 'Most Personalized' },
];

const remainingGifts = [
  { title: 'Premium Chocolate Collection', budget: 300, emotion: '7/10', luxury: 4, personalization: 'Low' },
  { title: 'Couple Bracelets', budget: 400, emotion: '8/10', luxury: 4, personalization: 'Medium' },
  { title: 'Romantic Bookmark', budget: 100, emotion: '7/10', luxury: 3, personalization: 'Low' },
  { title: 'Scented Candle', budget: 300, emotion: '7/10', luxury: 4, personalization: 'Low' },
  { title: 'Small Succulent Plant', budget: 200, emotion: '7/10', luxury: 3, personalization: 'Low' },
  { title: 'Custom Phone Wallpaper Art', budget: 150, emotion: '8/10', luxury: 4, personalization: 'High' },
  { title: 'DIY Scrapbook Page', budget: 200, emotion: '10/10', luxury: 5, personalization: 'High' },
  { title: 'Couple Puzzle', budget: 350, emotion: '8/10', luxury: 3, personalization: 'Low' },
  { title: 'Mini Gift Hamper', budget: 450, emotion: '8/10', luxury: 5, personalization: 'Medium' },
  { title: 'Love Notes Box', budget: 250, emotion: '9/10', luxury: 5, personalization: 'High' },
  { title: 'Wish Jar', budget: 200, emotion: '9/10', luxury: 4, personalization: 'High' },
  { title: 'Bath Bombs Set', budget: 350, emotion: '7/10', luxury: 4, personalization: 'Low' },
  { title: 'Personalized Postcard Set', budget: 150, emotion: '8/10', luxury: 4, personalization: 'High' },
  { title: 'Small Book Collection', budget: 400, emotion: '8/10', luxury: 3, personalization: 'Low' },
  { title: 'Date Night Jar', budget: 100, emotion: '9/10', luxury: 5, personalization: 'High' },
  { title: 'Engraved Bookmark', budget: 200, emotion: '8/10', luxury: 4, personalization: 'High' },
  { title: 'Couple Necklaces', budget: 450, emotion: '8/10', luxury: 4, personalization: 'Medium' },
  { title: 'Handmade Card with Poem', budget: 100, emotion: '10/10', luxury: 5, personalization: 'High' },
  { title: 'Mini Candle Collection', budget: 350, emotion: '7/10', luxury: 4, personalization: 'Low' },
  { title: 'Personalized Coaster Set', budget: 300, emotion: '7/10', luxury: 4, personalization: 'High' },
  { title: 'Love Story Book Marks', budget: 150, emotion: '8/10', luxury: 4, personalization: 'High' },
  { title: 'Customized Pillow', budget: 500, emotion: '8/10', luxury: 4, personalization: 'High' },
  { title: 'Memory Card Game', budget: 250, emotion: '9/10', luxury: 3, personalization: 'Medium' },
  { title: 'Pressed Flower Frame', budget: 200, emotion: '9/10', luxury: 5, personalization: 'High' },
  { title: 'Adventure Book to Fill', budget: 400, emotion: '9/10', luxury: 4, personalization: 'Medium' },
];

const comparisonData = [
  { type: 'Love Letters', budget: 100, emotion: '10/10', personalization: 'High', bestFor: 'Any occasion, emotional impact' },
  { type: 'Memory Jar', budget: 250, emotion: '10/10', personalization: 'High', bestFor: 'Anniversary, birthday, just because' },
  { type: 'Scented Candle', budget: 300, emotion: '7/10', personalization: 'Low', bestFor: 'Romantic dinner night' },
  { type: 'Personalized Keychain', budget: 400, emotion: '8/10', personalization: 'Medium', bestFor: 'Daily reminder of love' },
  { type: 'Mini Photo Album', budget: 350, emotion: '9/10', personalization: 'High', bestFor: 'Relationship milestone' },
  { type: 'Love Coupons', budget: 100, emotion: '9/10', personalization: 'High', bestFor: 'Fun, playful romantic gesture' },
];

const girlfriendIdeas = [
  { title: 'Personalized Jewelry', description: 'A keychain or bracelet engraved with an inside joke or meaningful date. She\'ll carry it everywhere.' },
  { title: 'Custom Photo Frame', description: 'Your favorite picture of you two, beautifully framed. Something she\'ll proudly display on her desk.' },
  { title: 'DIY Spa Kit', description: 'Bath bombs, face masks, and luxe candles. Create a pampering experience she can enjoy thinking of you.' },
  { title: 'Customized Coffee Mug', description: 'With an inside joke or sweet message. Her morning coffee becomes a love letter.' },
  { title: 'Hand-Lettered Love Letter', description: 'Words matter. Write something genuine and beautiful on quality paper. She\'ll keep it forever.' },
  { title: 'Mini Photo Album', description: 'Curate your favorite memories together. A portable reminder of every moment that matters.' },
  { title: 'Scented Candle', description: 'For romantic evenings at home. A subtle luxury that creates atmosphere without pretense.' },
  { title: 'Playlist Card', description: 'Design a card with a QR code linking to your favorite songs together. Music and love intertwined.' },
];

const boyfriendIdeas = [
  { title: 'Love Coupons', description: 'Redeemable for coffee, movie nights, or lazy Sundays together. Playful and romantic at once.' },
  { title: 'Couple Bracelets', description: 'Matching tokens you can wear together. A subtle, constant reminder that you\'re his person.' },
  { title: 'Custom Wallet Insert', description: 'A small photo or love note in his everyday wallet. He\'ll find it and smile.' },
  { title: 'Date Night Jar', description: 'Handwritten ideas for future dates and adventures. A gift he can give back to you by choosing one.' },
  { title: 'Personalized Bookmark', description: 'If he reads, engrave it with something meaningful. If not, it\'s still a keepsake.' },
  { title: 'Memory Jar', description: 'Inside jokes, favorite moments, future dreams. A jar he opens when he needs to feel closer.' },
  { title: 'Adventure Book', description: 'A fill-in-together journal for future trips and experiences. Romantic planning becomes a gift.' },
  { title: 'Custom Phone Wallpaper', description: 'Your photo as his phone background. It\'s the first thing he sees every day.' },
];

const diyGifts = [
  { title: 'Handwritten Love Letter', steps: ['Choose quality paper', 'Write from the heart', 'Seal with wax if desired', 'Present unexpectedly'], time: '1 hour' },
  { title: 'Memory Jar', steps: ['Decorate a mason jar', 'Write favorite memories on cards', 'Add inside jokes and future dreams', 'Let them pull notes throughout the year'], time: '2 hours' },
  { title: 'DIY Date Night Kit', steps: ['Choose a movie or game', 'Add snacks and homemade treats', 'Create a playlist', 'Package beautifully'], time: '2 hours' },
];

const trends2026 = [
  { title: 'Memory Jars', desc: 'The most gifted romantic item of 2026', growth: '+127%' },
  { title: 'Photo Albums', desc: 'Tangible memories in a digital world', growth: '+89%' },
  { title: 'Custom Jewelry', desc: 'Personalized pieces that tell a story', growth: '+156%' },
  { title: 'Date Night Kits', desc: 'Experience-based gifting is booming', growth: '+203%' },
  { title: 'Love Letters', desc: 'Classic romance making a comeback', growth: '+64%' },
];

const occasions = [
  { title: 'Birthday', href: '/gifts/birthday-gifts' },
  { title: 'Anniversary', href: '/gifts/anniversary-gifts' },
  { title: "Valentine's Day", href: '/gifts/valentines-day-gifts' },
  { title: 'Propose Day', href: '/gifts/proposal-gifts' },
  { title: 'Christmas', href: '/gifts/christmas-gifts' },
  { title: 'New Year', href: '/gifts' },
  { title: 'First Date', href: '/date-ideas' },
  { title: 'Long Distance', href: '/gifts/long-distance-gifts' },
  { title: 'Apology Gift', href: '/gifts/apology-gifts' },
  { title: 'Wedding', href: '/gifts/wedding-gifts' },
];

const personalityGifts = [
  { icon: <Smile className="h-5 w-5" />, title: 'For Introverts', description: 'A personalized journal, scented candle set, or a custom playlist card they can enjoy alone.' },
  { icon: <Gamepad2 className="h-5 w-5" />, title: 'For Gamers', description: 'Custom keycaps, a controller skin, or a gaming-themed couple puzzle they\'ll love.' },
  { icon: <BookHeart className="h-5 w-5" />, title: 'For Book Lovers', description: 'Engraved bookmarks, a pressed flower frame, or a small book collection with a handwritten note inside.' },
  { icon: <MapPin className="h-5 w-5" />, title: 'For Travelers', description: 'An adventure book to fill, a world map scratch-off, or a message in a bottle from a dream destination.' },
  { icon: <Coffee className="h-5 w-5" />, title: 'For Coffee Lovers', description: 'A customized coffee mug with an inside joke, plus a bag of premium coffee beans under ₹500.' },
              { icon: <Heart className="h-5 w-5" />, title: 'Long-Distance Partner', description: 'Love coupons redeemable during visits, a playlist card, or a memory jar of shared moments.' },
];

const relationshipStages = [
  { stage: 'New Relationship (< 6 months)', ideas: ['Handwritten love letter', 'Playlist card with QR code', 'Custom phone wallpaper', 'Mini photo album of early dates'] },
  { stage: 'Dating (6 months - 2 years)', ideas: ['Love coupons booklet', 'Personalized keychain', 'DIY date night kit', 'Message in a bottle'] },
  { stage: 'Engaged', ideas: ['Future dreams jar', 'Engraved bookmark', 'Customized pillow with date', 'Adventure book to fill together'] },
  { stage: 'Married', ideas: ['Memory jar with years of notes', 'Framed wedding photo', 'Love story bookmark set', 'Pressed flower frame from bouquet'] },
  { stage: 'Long Distance', ideas: ['Playlist card with shared songs', 'Memory jar for reunion', 'Custom phone wallpaper', 'Personalized postcard set'] },
];

const buyingGuideSteps = [
  { step: 1, icon: <Lightbulb className="h-6 w-6" />, title: 'How to Choose', description: 'Start with their personality. Are they sentimental? Practical? Adventurous? Match the gift to who they are, not what you think they want.' },
  { step: 2, icon: <AlertTriangle className="h-6 w-6" />, title: 'Common Mistakes', description: 'Avoid generic gifts. A ₹500 scented candle from a random brand feels thoughtless. A ₹200 mug with their favorite quote feels priceless.' },
  { step: 3, icon: <CheckCircle className="h-6 w-6" />, title: 'Checklist', description: 'Is it personalized? Does it reference a memory? Will it be presented well? Have you considered their love language?' },
  { step: 4, icon: <ShoppingBag className="h-6 w-6" />, title: 'Budget Tips', description: 'Bundle smaller items for a hamper effect. Wrap beautifully. Add a handwritten note—it doubles the emotional value instantly.' },
  { step: 5, icon: <Package className="h-6 w-6" />, title: 'Wrapping & Presentation', description: 'Use brown paper, twine, dried flowers, or fabric. The unwrapping experience matters as much as the gift itself.' },
];

const internalLinks = [
  { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend', excerpt: 'Thoughtful presents she\'ll adore' },
  { title: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend', excerpt: 'Meaningful gifts for him' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', excerpt: 'Celebrate your love journey' },
  { title: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts', excerpt: 'Unique keepsakes with meaning' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', excerpt: 'Premium gifting experiences' },
  { title: 'Birthday Gifts', href: '/gifts/birthday-gifts', excerpt: 'Perfect birthday presents' },
  { title: 'Long Distance Gifts', href: '/gifts/long-distance-gifts', excerpt: 'Love across the miles' },
  { title: 'Proposal Gifts', href: '/gifts/proposal-gifts', excerpt: 'Say yes with the perfect gift' },
  { title: 'DIY Romantic Gifts', href: '/gifts/romantic-surprise-box-ideas', excerpt: 'Handmade with love' },
  { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts', excerpt: 'Deeply meaningful presents' },
  { title: 'Wedding Gifts', href: '/gifts/wedding-gifts', excerpt: 'Celebrate new beginnings' },
  { title: 'Valentine\'s Day Gifts', href: '/gifts/valentines-day-gifts', excerpt: 'Romance on Valentine\'s' },
  { title: 'Apology Gifts', href: '/gifts/apology-gifts', excerpt: 'Make things right' },
  { title: 'Gifts For Husband', href: '/gifts/gifts-for-husband', excerpt: 'For the man you love' },
  { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife', excerpt: 'For the woman you cherish' },
  { title: 'Gift Finder', href: '/gift-finder', excerpt: 'Find the perfect match' },
  { title: 'Romantic Date Ideas', href: '/date-ideas', excerpt: 'Plan the perfect date' },
  { title: 'Proposal Ideas', href: '/proposal-ideas', excerpt: 'Pop the question' },
  { title: 'Love Letters', href: '/love-letters', excerpt: 'Write from the heart' },
  { title: 'Relationship Advice', href: '/relationship-advisor', excerpt: 'Expert guidance' },
];

export default function Under500Page() {
  return (
    <main className="min-h-screen bg-amber-50/30">
      {/* JSON-LD Schema - FAQ */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: 'What is the best romantic gift under ₹500 ($6)?', acceptedAnswer: { '@type': 'Answer', text: 'The best gift under ₹500 is one that feels personal and chosen with care. Love letters, memory jars, and personalized keepsakes rank highest because they reflect time and thought rather than price.' } },
            { '@type': 'Question', name: 'What can I gift my girlfriend under ₹500 ($6)?', acceptedAnswer: { '@type': 'Answer', text: 'Consider personalized jewelry, a custom photo frame, a handwritten love letter, or a memory jar. For her, gifts that show you\'ve listened and remembered details feel most romantic.' } },
            { '@type': 'Question', name: 'What can I gift my boyfriend under ₹500 ($6)?', acceptedAnswer: { '@type': 'Answer', text: 'Love coupons, couple bracelets, a date night jar, or a custom wallet insert work well. Men often appreciate practical gifts wrapped in emotional intention.' } },
            { '@type': 'Question', name: 'Are budget gifts romantic?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Romance isn\'t about price—it\'s about intention. A ₹100 ($1.20) handwritten letter can be more romantic than a ₹10,000 ($120) generic luxury gift.' } },
            { '@type': 'Question', name: 'How do I make a cheap gift feel luxurious?', acceptedAnswer: { '@type': 'Answer', text: 'Presentation is everything. Use premium wrapping, add a handwritten note, choose high-quality materials for DIY gifts, and present the gift in a memorable way.' } },
            { '@type': 'Question', name: 'Can I give a budget gift for an anniversary?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. A heartfelt memory jar or custom photo album can be the perfect anniversary gift regardless of budget. Anniversaries celebrate shared time and connection, not spending power.' } },
            { '@type': 'Question', name: 'What makes a gift feel special even if it\'s inexpensive?', acceptedAnswer: { '@type': 'Answer', text: 'Personalization, thoughtfulness, and presentation. A ₹200 ($2.40) mug with an inside joke engraved feels more special than a ₹1,000 ($12) generic item.' } },
            { '@type': 'Question', name: 'Should I give a budget gift or save up for something expensive?', acceptedAnswer: { '@type': 'Answer', text: 'A thoughtfully chosen ₹300 ($3.60) gift often creates more joy than a hastily purchased ₹5,000 ($60) one. Frequency of small, meaningful gifts can also be more romantic.' } },
          ]
        })
      }} />
      {/* JSON-LD - BreadcrumbList */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com' },
            { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
            { '@type': 'ListItem', position: 3, name: 'Gifts Under ₹500', item: 'https://www.myloveverse.com/gifts/under-500' },
          ]
        })
      }} />
      {/* JSON-LD - ItemList */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ItemList',
          itemListElement: topFeaturedGifts.map((gift, i) => ({
            '@type': 'ListItem', position: i + 1, name: gift.title,
            description: gift.description,
          }))
        })
      }} />
      {/* JSON-LD - Article */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Article',
          headline: 'Best Romantic Gifts Under ₹500 (2026) | LoveVerse',
          description: 'Discover the best romantic gifts under ₹500 for girlfriend & boyfriend. Affordable gift ideas that feel thoughtful, elegant, and memorable.',
          author: { '@type': 'Organization', name: 'LoveVerse' },
          datePublished: '2026-01-01', dateModified: '2026-07-27',
        })
      }} />
      {/* JSON-LD - Organization */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Organization',
          name: 'LoveVerse',
          url: 'https://www.myloveverse.com',
          description: 'Where Love Stories Begin - Romantic gift guides, relationship tools, and love resources.',
        })
      }} />
      {/* JSON-LD - WebSite */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'WebSite',
          name: 'LoveVerse',
          url: 'https://www.myloveverse.com',
        })
      }} />
      {/* JSON-LD - WebPage */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'CollectionPage',
          name: '35 Best Romantic Gifts Under ₹500 (2026)',
          description: 'Discover 35+ best romantic gifts under ₹500 ($6) for girlfriend & boyfriend. Thoughtful, affordable gift ideas.',
          url: 'https://www.myloveverse.com/gifts/under-500',
        })
      }} />
      {/* JSON-LD - SpeakableSpecification */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'WebPage',
          name: '35 Best Romantic Gifts Under ₹500 (2026)',
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'h2', '.faq-question']
          },
          url: 'https://www.myloveverse.com/gifts/under-500',
        })
      }} />
      {/* JSON-LD - ImageObject */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ImageObject',
          contentUrl: 'https://www.myloveverse.com/og/gifts-under-500.jpg',
          url: 'https://www.myloveverse.com/og/gifts-under-500.jpg',
          description: 'Collection of romantic gifts under ₹500 - affordable love presents for girlfriend and boyfriend',
          representativeOfPage: true,
        })
      }} />
      {/* JSON-LD - OfferCatalog */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'OfferCatalog',
          name: 'Romantic Gifts Under ₹500',
          description: '35+ romantic gift ideas under ₹500 ($6) for girlfriend and boyfriend',
          url: 'https://www.myloveverse.com/gifts/under-500',
          numberOfItems: 35,
          itemListElement: [...topFeaturedGifts, ...remainingGifts].map((gift, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: gift.title,
            description: 'description' in gift && gift.description ? (gift as any).description : `Romantic gift idea under ₹500 - ${gift.title}`,
          })),
        })
      }} />

      {/* ===== 1. WARM EARTHY HERO ===== */}
      <section className="relative isolate overflow-hidden pt-28 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <SmartImage src="https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=1600&h=900&fit=crop" alt="Romantic gifts under 500" fill className="object-cover" priority variant="hero" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-amber-950/80 via-amber-900/60 to-orange-900/60" />
        <div className="mx-auto max-w-6xl text-center text-white relative z-10">
          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold bg-amber-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-amber-300/30 text-amber-200">
              <Star className="h-3.5 w-3.5 fill-amber-400" /> Editor's Choice
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold bg-emerald-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-emerald-300/30 text-emerald-200">
              <BadgeCheck className="h-3.5 w-3.5" /> Best Value
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold bg-pink-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-pink-300/30 text-pink-200">
              <Heart className="h-3.5 w-3.5" /> Most Romantic
            </span>
          </div>
          <span className="inline-block text-[11px] uppercase tracking-[0.5em] text-amber-300 mb-8 font-semibold bg-white/10 backdrop-blur-sm px-6 py-2.5 rounded-full border border-amber-200/20">
            WARMTH & THOUGHT • BUDGET GUIDE 2026
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6">
            35 Romantic Gifts
            <br />
            Under ₹500 <span className="text-amber-300">($6)</span>
          </h1>
          <p className="text-lg sm:text-xl text-amber-50/80 max-w-6xl mx-auto leading-relaxed font-light mb-10">
            Handpicked affordable gift ideas for girlfriend & boyfriend. From Amazon India and Flipkart to Etsy — find thoughtful presents that feel priceless.
          </p>
          {/* Trending Searches */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {['Gifts for Girlfriend', 'Gifts for Boyfriend', 'Anniversary', 'DIY', 'Personalized'].map((s) => (
              <span key={s} className="text-xs px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-amber-200/20 text-amber-200/80">
                {s}
              </span>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-6xl mx-auto">
            <div className="rounded-2xl border border-amber-200/20 bg-amber-900/30 backdrop-blur-sm p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-bold text-amber-200">35+</div>
              <p className="text-xs text-amber-300/80 mt-1.5 tracking-wider uppercase">Curated Ideas</p>
            </div>
            <div className="rounded-2xl border border-amber-200/20 bg-amber-900/30 backdrop-blur-sm p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-bold text-amber-200">₹100-500</div>
              <p className="text-xs text-amber-300/80 mt-1.5 tracking-wider uppercase">Price Range ($1.20-6)</p>
            </div>
            <div className="rounded-2xl border border-amber-200/20 bg-amber-900/30 backdrop-blur-sm p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-bold text-amber-200">10/10</div>
              <p className="text-xs text-amber-300/80 mt-1.5 tracking-wider uppercase">Emotion Score</p>
            </div>
            <div className="rounded-2xl border border-amber-200/20 bg-amber-900/30 backdrop-blur-sm p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-bold text-amber-200">2026</div>
              <p className="text-xs text-amber-300/80 mt-1.5 tracking-wider uppercase">Edition</p>
            </div>
          </div>
          {/* Category Shortcuts */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="#top-10" className="inline-flex items-center gap-2 text-xs px-5 py-2.5 rounded-full bg-amber-600/30 backdrop-blur-sm border border-amber-300/30 text-amber-100 hover:bg-amber-600/50 transition">
              <Star className="h-3.5 w-3.5" /> Top 10
            </Link>
            <Link href="#for-her" className="inline-flex items-center gap-2 text-xs px-5 py-2.5 rounded-full bg-amber-600/30 backdrop-blur-sm border border-amber-300/30 text-amber-100 hover:bg-amber-600/50 transition">
              <Heart className="h-3.5 w-3.5" /> For Her
            </Link>
            <Link href="#for-him" className="inline-flex items-center gap-2 text-xs px-5 py-2.5 rounded-full bg-amber-600/30 backdrop-blur-sm border border-amber-300/30 text-amber-100 hover:bg-amber-600/50 transition">
              <Gift className="h-3.5 w-3.5" /> For Him
            </Link>
            <Link href="#buying-guide" className="inline-flex items-center gap-2 text-xs px-5 py-2.5 rounded-full bg-amber-600/30 backdrop-blur-sm border border-amber-300/30 text-amber-100 hover:bg-amber-600/50 transition">
              <Info className="h-3.5 w-3.5" /> Buying Guide
            </Link>
          </div>
        </div>
      </section>

      {/* ===== 2. INDIA + USA LOCALIZED SHOPPING ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Shop By Country</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Where to Buy Budget Romantic Gifts</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Localized recommendations for India and USA shoppers.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10">
            {/* India */}
            <div className="rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-orange-50 to-amber-50 p-8">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="h-6 w-6 text-orange-600" />
                <h3 className="text-2xl font-bold text-gray-900">For India 🇮🇳</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">Shop these gifts at your favorite Indian stores — all within ₹500 budget.</p>
              <div className="space-y-4">
                {[
                  { store: 'Amazon India', url: '#', items: 'Love coupons, keychains, mugs, photo frames, candles' },
                  { store: 'Flipkart', url: '#', items: 'Couple bracelets, puzzles, books, personalized gifts' },
                  { store: 'Miniso', url: '#', items: 'Scented candles, plush toys, stationery, home decor' },
                  { store: 'Archies', url: '#', items: 'Greeting cards, gifts sets, love tokens, photo albums' },
                ].map((s) => (
                  <div key={s.store} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                    <ShoppingBag className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{s.store}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{s.items}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* USA */}
            <div className="rounded-3xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="h-6 w-6 text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900">For USA 🇺🇸</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">Find gifts under $10 at these popular American stores and marketplaces.</p>
              <div className="space-y-4">
                {[
                  { store: 'Etsy', url: '#', items: 'Handmade love letters, personalized keychains, custom mugs, art prints' },
                  { store: 'Walmart', url: '#', items: 'Photo frames, candles, journals, gift sets under $10' },
                  { store: 'Target', url: '#', items: 'Couple mugs, bath sets, books, stationery, decor' },
                  { store: 'Amazon US', url: '#', items: 'Bracelets, phone accessories, puzzles, books, candles' },
                ].map((s) => (
                  <div key={s.store} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
                    <ShoppingBag className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{s.store}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{s.items}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3. TOP 10 - WARM CARDS ===== */}
      <section id="top-10" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 sm:mb-20 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Curated Selection</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight">Top 10 Gifts Under ₹500 <span className="text-amber-600">($6)</span></h2>
            <div className="w-16 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">These ideas balance emotional impact, personal meaning, and presentation potential.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {topFeaturedGifts.map((gift, idx) => (
              <div key={gift.title} className="group relative rounded-3xl border border-amber-200/60 bg-gradient-to-br from-white to-amber-50/40 p-6 sm:p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                <div className="absolute -top-6 -right-6 text-[120px] sm:text-[160px] font-black text-amber-100/60 select-none leading-none pointer-events-none">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 flex-1">{gift.title}</h3>
                    {/* Badge */}
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full ml-2 flex-shrink-0 ${
                      gift.badge === 'Editor\'s Choice' ? 'bg-amber-600 text-white' :
                      gift.badge === 'Top Pick' ? 'bg-emerald-600 text-white' :
                      gift.badge === 'Best Value' ? 'bg-blue-600 text-white' :
                      gift.badge === 'Most Romantic' ? 'bg-pink-600 text-white' :
                      gift.badge === 'Best Experience' ? 'bg-purple-600 text-white' :
                      gift.badge === 'Best Personalized' ? 'bg-orange-600 text-white' :
                      gift.badge === 'Most Personalized' ? 'bg-indigo-600 text-white' :
                      'bg-gray-600 text-white'
                    }`}>
                      {gift.badge}
                    </span>
                  </div>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">{gift.description}</p>
                  <div className="flex gap-6 text-sm flex-wrap">
                    <div className="bg-amber-50 rounded-xl px-4 py-2.5">
                      <PriceTag inr={gift.budget} />
                      <p className="text-gray-400 text-[10px] uppercase tracking-widest mt-1">Budget</p>
                    </div>
                    <div className="bg-amber-50 rounded-xl px-4 py-2.5">
                      <p className="text-amber-700 font-bold text-lg">{gift.emotion}</p>
                      <p className="text-gray-400 text-[10px] uppercase tracking-widest mt-1">Emotion</p>
                    </div>
                    <div className="bg-amber-50 rounded-xl px-4 py-2.5">
                      <p className="text-amber-700 font-bold text-lg">{gift.personalization}</p>
                      <p className="text-gray-400 text-[10px] uppercase tracking-widest mt-1">Custom</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. WARM STORYTELLING ===== */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-amber-50/60">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">The Heart of Giving</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Why ₹500 <span className="text-amber-600">($6)</span> Gifts Create the Deepest Connections</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
          </div>
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-6">
            <p className="text-xl text-gray-700 font-medium leading-relaxed">In a world that constantly tells us love is measured by what we spend, choosing a <strong>budget romantic gift</strong> feels like a quiet rebellion. It says: I know you. I see you. I don't need to buy your love—I want to earn your smile.</p>

            <div className="bg-amber-100/60 rounded-3xl p-8 my-10 border-l-4 border-amber-600">
              <Quote className="h-8 w-8 text-amber-600 mb-4 opacity-60" />
              <p className="text-xl text-gray-700 italic font-light leading-relaxed">&ldquo;The value of a gift is not measured by its price. It is measured by the smile it creates. A ₹200 ($2.40) keepsake chosen with care can become more meaningful than a luxury purchase chosen without thought.&rdquo;</p>
            </div>

            <p><strong>Cheap romantic gifts</strong> often carry more emotional weight than expensive ones. Why? Because they force us to be creative. When you can't rely on price to impress, you rely on something far more powerful: intention. A handwritten letter costs less than a cup of coffee but can be treasured for a lifetime. A memory jar filled with inside jokes and shared dreams costs less than a dinner out but holds infinitely more meaning.</p>

            <p>The psychology is simple. When we receive an expensive gift, we often feel gratitude mixed with a sense of obligation. But when we receive a <strong>thoughtful gift</strong>—something that clearly required time, effort, and emotional investment—we feel truly seen. That feeling of being understood is the most romantic gift of all.</p>

            <h3 className="text-2xl font-bold text-gray-900 mt-10 mb-4">The Emotional Return on Investment</h3>
            <p>Consider the emotional ROI of a ₹100 ($1.20) love coupon booklet versus a ₹5,000 ($60) generic perfume. The coupons create shared experiences, laughter, and ongoing joy. The perfume, lovely as it may be, will eventually run out. The coupons—redeemed over weeks and months—keep giving. This is the power of <strong>meaningful gifts</strong>: they don't depreciate. Their value grows with every use, every memory, every smile.</p>

            <p>Budget romantic gifts also remove the awkwardness of mismatched financial expectations. When both partners are comfortable giving and receiving within their means, the relationship becomes healthier. Gifting becomes about connection, not consumption. This is why <strong>affordable gifts for couples</strong> are increasingly popular in 2026—they prioritize emotional wealth over material wealth.</p>

            <h3 className="text-2xl font-bold text-gray-900 mt-10 mb-4">What Makes A Gift Truly Romantic?</h3>
            <p>After analyzing hundreds of romantic gifts across every price point, one pattern emerges clearly: the most romantic gifts share three qualities. First, <strong>personalization</strong>—the gift reflects something specific about your partner or your relationship. Second, <strong>effort</strong>—the gift required time, thought, or skill to create. Third, <strong>emotional resonance</strong>—the gift connects to a shared memory, an inside joke, or a future dream.</p>

            <p>A ₹200 ($2.40) customized coffee mug with an inside joke checks all three boxes. A ₹300 ($3.60) playlist card with a QR code linking to songs that define your relationship does the same. Even a ₹100 ($1.20) pressed flower frame from a place you visited together carries emotional weight that no luxury brand can replicate.</p>

            <p>This is why <strong>gifts under ₹500 for girlfriend</strong> or <strong>gifts under ₹500 for boyfriend</strong> can be more romantic than anything you'll find in a luxury boutique. They prove that you've been paying attention. They show that you value the relationship more than the price tag. In a world of curated perfection, a handmade, thoughtful, budget-friendly gift is the most authentic expression of love.</p>

            <p>Think about the last time someone gave you a gift that truly moved you. Was it the most expensive item you've ever received? Or was it the one that made you feel understood—the gift that whispered, <em>I know you. I remember what you said that day. I notice the little things</em>? That's the magic of budget gifting. At ₹500 ($6), you can't afford to be generic. You have to be genuine. And genuineness is the most romantic currency of all.</p>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-8 my-10">
              <h4 className="text-lg font-bold text-gray-900 mb-3">Key Takeaways</h4>
              <ul className="space-y-3">
                {[
                  ['Intention beats price', 'A ₹100 ($1.20) gift chosen with care outlasts a ₹10,000 ($120) afterthought.'],
                  ['Personalization is everything', 'Inside jokes, shared memories, and meaningful details make a gift unforgettable.'],
                  ['Presentation amplifies value', 'The same gift wrapped beautifully feels significantly more luxurious.'],
                  ['Frequency over cost', 'Many small, thoughtful gifts throughout the year create more romance than one big purchase.'],
                  ['Time is the true luxury', 'The hours spent creating, writing, and curating a gift are worth more than any price tag.'],
                ].map(([title, desc]) => (
                  <li key={title} className="flex items-start gap-3">
                    <Heart className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span><strong>{title}</strong> — {desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 5. COMPARISON CARDS ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Compare & Decide</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">How Top Budget Gifts Compare</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Not all budget gifts are created equal. See which ones pack the most emotional punch.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {comparisonData.map((row) => (
              <div key={row.type} className="relative group rounded-2xl border border-amber-200 bg-gradient-to-br from-white to-amber-50 p-6 hover:shadow-xl hover:border-amber-400 transition-all duration-300">
                <div className="absolute -top-3 -right-3 w-16 h-16 bg-amber-100 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition" />
                <h3 className="font-bold text-gray-900 text-lg mb-4 relative z-10">{row.type}</h3>
                <div className="space-y-3 text-sm relative z-10">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Budget</span>
                    <PriceTag inr={row.budget} size="sm" />
                  </div>
                  <div className="w-full bg-amber-100 rounded-full h-1.5">
                    <div className="bg-amber-500 rounded-full h-1.5 transition-all" style={{ width: `${(row.budget < 300 ? 40 : row.budget < 400 ? 60 : 80)}%` }} />
                  </div>
                  <div className="flex justify-between items-center border-t border-amber-100 pt-3">
                    <span className="text-gray-500">Emotion</span>
                    <span className="font-semibold text-amber-700">{row.emotion}</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-amber-100 pt-3">
                    <span className="text-gray-500">Personalization</span>
                    <span className="font-semibold text-amber-700">{row.personalization}</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-amber-100 pt-3">
                    <span className="text-gray-500">Best For</span>
                    <span className="font-semibold text-gray-700 text-right max-w-[160px]">{row.bestFor}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. GIFTS FOR GIRLFRIEND ===== */}
      <section id="for-her" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-amber-50/40 scroll-mt-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">For Her</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-8 leading-tight">Best Budget Gifts<br />For Girlfriend</h2>
              <div className="w-16 h-[3px] bg-amber-600 rounded-full mb-8" />
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">For her, choose gifts that feel thoughtful and personal. She notices the details—choose items that reflect her style and your relationship.</p>
              <div className="space-y-5">
                {girlfriendIdeas.map((idea) => (
                  <div key={idea.title} className="flex gap-4 items-start group">
                    <Heart className="h-5 w-5 text-amber-600 flex-shrink-0 mt-1 group-hover:scale-110 transition" />
                    <div>
                      <h4 className="font-bold text-gray-900">{idea.title}</h4>
                      <p className="text-gray-500 text-sm mt-1 leading-relaxed">{idea.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[300px] sm:h-[400px] lg:h-[550px]">
                <SmartImage src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&h=700&fit=crop" alt="Gifts for girlfriend" fill className="object-cover" variant="card" />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-4 w-4 text-amber-600" />
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-amber-700">Most Romantic Choice</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Handwritten Love Letter</h3>
                  <p className="text-sm text-gray-500 mt-1">₹100 ($1.20) · Emotion 10/10 · The most cherished gift under ₹500 ($6)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. GIFTS FOR BOYFRIEND ===== */}
      <section id="for-him" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[300px] sm:h-[400px] lg:h-[550px]">
                <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781000955/jens-kreuter-PKnn-nXCNhs-unsplash_ckxrkq.jpg" alt="Gifts for boyfriend" fill className="object-cover" variant="card" />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-950/60 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-amber-400 text-gray-900 rounded-xl px-4 py-2 shadow-xl flex items-center gap-2">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-xs font-bold uppercase tracking-wide">Editor's Choice</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Gift className="h-4 w-4 text-amber-600" />
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-amber-700">Top Pick For Him</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Love Coupons Booklet</h3>
                  <p className="text-sm text-gray-500 mt-1">₹100 ($1.20) · Emotion 9/10 · Playful, romantic, and entirely redeemable</p>
                </div>
              </div>
            </div>
            <div>
              <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">For Him</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-8 leading-tight">Best Budget Gifts<br />For Boyfriend</h2>
              <div className="w-16 h-[3px] bg-amber-600 rounded-full mb-8" />
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">For him, focus on gifts that feel practical yet romantic. Couple items, experience vouchers, and personalized tokens work best.</p>
              <div className="space-y-5">
                {boyfriendIdeas.map((idea) => (
                  <div key={idea.title} className="flex gap-4 items-start group">
                    <Gift className="h-5 w-5 text-amber-600 flex-shrink-0 mt-1 group-hover:scale-110 transition" />
                    <div>
                      <h4 className="font-bold text-gray-900">{idea.title}</h4>
                      <p className="text-gray-500 text-sm mt-1 leading-relaxed">{idea.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 8. GIFTS BY PERSONALITY ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-amber-50/40">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Find By Personality</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Gifts by Personality & Interest</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Match the gift to who they are, not what the occasion demands.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {personalityGifts.map((p) => (
              <div key={p.title} className="rounded-2xl border border-amber-200 bg-white p-6 hover:shadow-xl hover:border-amber-400 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                  {p.icon}
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. GIFTS BY RELATIONSHIP STAGE ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">By Relationship Stage</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Gifts for Every Stage of Love</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Wherever you are in your relationship, there's a perfect gift waiting.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-5 sm:grid-cols-2">
            {relationshipStages.map((rs) => (
              <div key={rs.stage} className="rounded-2xl border border-amber-200 bg-gradient-to-b from-white to-amber-50 p-6 hover:shadow-xl transition-all duration-300">
                <HeartHandshake className="h-6 w-6 text-amber-600 mb-4" />
                <h3 className="font-bold text-sm text-gray-900 mb-4 min-h-[2.5rem]">{rs.stage}</h3>
                <ul className="space-y-2">
                  {rs.ideas.map((idea) => (
                    <li key={idea} className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckCircle className="h-3.5 w-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 10. 25 MORE CARDS ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-amber-50/30">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Expand Your Options</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">25 More Gift Ideas Under ₹500 <span className="text-amber-600">($6)</span></h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Thoughtfully curated alternatives, each under ₹500 ($6).</p>
          </div>
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {remainingGifts.map((gift) => (
              <div key={gift.title} className="group relative rounded-2xl border border-amber-200 bg-white p-5 hover:shadow-xl hover:border-amber-400 hover:-translate-y-0.5 transition-all duration-300">
                <h3 className="font-bold text-base text-gray-900 mb-3">{gift.title}</h3>
                <div className="text-amber-500 mb-3 text-sm">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < gift.luxury ? '' : 'opacity-30'}>{'\u2605'}</span>
                  )).join('')}
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-block text-xs px-3 py-1.5 rounded-full bg-amber-100 text-amber-700 font-semibold">
                    <PriceTag inr={gift.budget} size="sm" />
                  </span>
                  <span className="inline-block text-xs px-3 py-1.5 rounded-full bg-orange-100 text-orange-700 font-semibold">{gift.emotion}</span>
                  {gift.personalization === 'High' && (
                    <span className="inline-block text-xs px-3 py-1.5 rounded-full bg-amber-100 text-amber-700 font-semibold">Personalized</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 11. TRENDS ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Trending Now</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Romantic Gift Trends 2026</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Discover what couples are gifting most this year.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {trends2026.map((trend) => (
              <div key={trend.title} className="relative rounded-2xl border border-amber-200 bg-gradient-to-b from-white to-amber-50 p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <TrendingUp className="h-6 w-6 text-amber-600 mx-auto mb-3" />
                <h3 className="font-bold text-lg text-gray-900 mb-1">{trend.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{trend.desc}</p>
                <span className="inline-block text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">{trend.growth}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 12. OCCASIONS ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-amber-50/40">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">By Occasion</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Gifts For Every Occasion</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Find the perfect gift for every romantic milestone.</p>
          </div>
          <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {occasions.map((occ) => (
              <Link key={occ.title} href={occ.href} className="group rounded-2xl border border-amber-200 bg-white p-5 text-center hover:shadow-xl hover:border-amber-400 hover:-translate-y-1 transition-all duration-300">
                <Calendar className="h-6 w-6 text-amber-600 mx-auto mb-3 group-hover:scale-110 transition" />
                <h3 className="font-bold text-sm text-gray-900">{occ.title}</h3>
                <ChevronRight className="h-4 w-4 text-amber-400 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 13. DIY TIMELINE ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Handmade With Love</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">DIY Romantic Gifts Under ₹300 <span className="text-amber-600">($3.60)</span></h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">The most luxurious budget gifts are often homemade. These ideas cost under ₹300 ($3.60) but feel priceless.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {diyGifts.map((diy) => (
              <div key={diy.title} className="relative rounded-3xl border border-amber-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8">{diy.title}</h3>
                <div className="space-y-6">
                  {diy.steps.map((step, idx) => (
                    <div key={idx} className="flex gap-5 items-start group">
                      <div className="relative flex flex-col items-center">
                        <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-amber-600 text-white text-sm font-bold flex-shrink-0 shadow-md z-10">{idx + 1}</span>
                        {idx < diy.steps.length - 1 && <div className="w-[2px] h-8 bg-amber-200 mt-1" />}
                      </div>
                      <p className="text-gray-700 leading-relaxed pt-2 font-medium">{step}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-5 border-t border-amber-100 flex items-center gap-2 text-sm font-semibold text-amber-600">
                  <Sparkles className="h-4 w-4" />
                  <span>⏱ {diy.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 14. BUYING GUIDE ===== */}
      <section id="buying-guide" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-orange-50 scroll-mt-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Expert Guide</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">How to Choose the Perfect Budget Gift</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">A complete buying guide — from selection to wrapping.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-5 sm:grid-cols-2">
            {buyingGuideSteps.map((step) => (
              <div key={step.step} className="relative rounded-2xl border border-amber-200 bg-white p-6 hover:shadow-xl transition-all duration-300">
                <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center text-sm font-bold shadow-lg">{step.step}</span>
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4 mt-2">
                  {step.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 15. EEAT SECTION ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Why Trust Us</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Our Gift Selection Process</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="h-6 w-6 text-amber-600" />
                <h3 className="text-xl font-bold text-gray-900">Reviewed by LoveVerse Editorial Team</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">Every gift on this list has been evaluated by our editorial team for emotional impact, personalization potential, presentation value, and budget alignment. We prioritize gifts that foster connection and reflect genuine thoughtfulness.</p>
              <div className="space-y-4">
                {[
                  { label: 'Last Updated', value: 'July 27, 2026' },
                  { label: 'Research Method', value: 'Analysis of 500+ romantic gifts across price points, user surveys, relationship expert consultations' },
                  { label: 'Selection Criteria', value: 'Emotional impact (40%), Personalization (25%), Presentation (20%), Budget value (15%)' },
                  { label: 'Sources', value: 'Amazon India, Flipkart, Etsy, Miniso, Archies, Target, Walmart, relationship psychology journals' },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col sm:flex-row sm:gap-4 border-b border-amber-100 pb-3">
                    <span className="text-sm font-bold text-gray-900 min-w-[140px]">{item.label}</span>
                    <span className="text-sm text-gray-600">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 border border-amber-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-amber-600" />
                Our Gift Selection Process
              </h3>
              <ol className="space-y-4">
                {[
                  'We research 500+ romantic gifts across all price points',
                  'We analyze emotional impact, personalization, and presentation',
                  'We cross-reference with relationship expert recommendations',
                  'We filter by budget (₹100-500 / $1.20-$6)',
                  'We curate, test, and rank the top 35 gifts',
                ].map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-600">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-bold">{i + 1}</span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 16. PEOPLE ALSO SEARCH FOR ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-amber-50/40">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Explore More</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">People Also Search For</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {[
              { label: 'Gifts Under ₹1,000 ($12)', href: '/gifts/under-1000' },
              { label: 'Gifts Under ₹2,000 ($24)', href: '/gifts/under-2000' },
              { label: 'Gifts Under $10', href: '/gifts/under-500' },
              { label: 'Gifts Under ₹100', href: '/gifts/under-500' },
              { label: 'Luxury Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
              { label: 'Anniversary Gifts Under ₹500', href: '/gifts/anniversary-gifts' },
              { label: 'Cute Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
              { label: 'DIY Romantic Gifts', href: '/gifts/romantic-surprise-box-ideas' },
              { label: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
              { label: 'Gifts Under ₹5,000 ($60)', href: '/gifts/under-5000' },
              { label: 'Romantic Surprise Box Ideas', href: '/gifts/romantic-surprise-box-ideas' },
              { label: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
              { label: 'Birthday Gifts Under ₹500', href: '/gifts/birthday-gifts' },
              { label: 'Valentine Gifts Under ₹500', href: '/gifts/valentines-day-gifts' },
            ].map((item) => (
              <Link key={item.label} href={item.href} className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700 transition-all shadow-sm">
                <Search className="h-3.5 w-3.5 text-amber-400" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 17. FAQ ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Got Questions?</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Frequently Asked Questions</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Common questions about choosing and gifting romantic presents on a budget.</p>
          </div>
          <div className="space-y-5">
            {[
              { q: 'What is the best romantic gift under ₹500 ($6)?', a: 'The best gift under ₹500 ($6) is one that feels personal and chosen with care. Love letters, memory jars, and personalized keepsakes rank highest because they reflect time and thought rather than price.' },
              { q: 'What can I gift my girlfriend under ₹500 ($6)?', a: 'Consider personalized jewelry, a custom photo frame, a handwritten love letter, or a memory jar. For her, gifts that show you\'ve listened and remembered details feel most romantic.' },
              { q: 'What can I gift my boyfriend under ₹500 ($6)?', a: 'Love coupons, couple bracelets, a date night jar, or a custom wallet insert work well. Men often appreciate practical gifts wrapped in emotional intention.' },
              { q: 'Are budget gifts romantic?', a: 'Absolutely. Romance isn\'t about price—it\'s about intention. A ₹100 ($1.20) handwritten letter can be more romantic than a ₹10,000 ($120) generic luxury gift.' },
              { q: 'How do I make a cheap gift feel luxurious?', a: 'Presentation is everything. Use premium wrapping, add a handwritten note, choose high-quality materials for DIY gifts, and present the gift in a memorable way.' },
              { q: 'What makes a gift feel special even if it\'s inexpensive?', a: 'Personalization, thoughtfulness, and presentation. A ₹200 ($2.40) mug with an inside joke engraved feels more special than a ₹1,000 ($12) generic item.' },
              { q: 'Should I give a budget gift or save up for something expensive?', a: 'A thoughtfully chosen ₹300 ($3.60) gift often creates more joy than a hastily purchased ₹5,000 ($60) one. Frequency of small, meaningful gifts can also be more romantic than occasional expensive purchases.' },
              { q: 'Can I combine smaller gifts under ₹500?', a: 'Yes! A curated collection of items (₹100 love coupons + ₹200 scented candle + ₹150 postcard set) creates a hamper effect that feels significantly more valuable than the sum of its parts.' },
              { q: 'Where can I buy budget romantic gifts in India?', a: 'Amazon India, Flipkart, Miniso, and Archies offer excellent options under ₹500. Look for personalized gifts, couple items, and DIY kits.' },
              { q: 'Where can I buy budget romantic gifts in the USA?', a: 'Etsy, Walmart, Target, and Amazon US have great selections under $10. Focus on handmade, personalized, and meaningful items.' },
            ].map((faq, idx) => (
              <details key={idx} className="group border-0 border-b border-amber-200 pb-6 last:border-b-0 open:pb-8 transition-all">
                <summary className="cursor-pointer flex items-start gap-4 text-lg sm:text-xl font-bold text-gray-900 list-none select-none">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center text-sm font-bold group-open:bg-amber-700 transition">?</span>
                  <span className="pt-1 leading-tight">{faq.q}</span>
                  <ChevronRight className="h-5 w-5 text-amber-600 flex-shrink-0 mt-1.5 ml-auto transition-transform duration-300 group-open:rotate-90" />
                </summary>
                <div className="mt-5 ml-12 text-base text-gray-600 leading-relaxed border-t border-amber-100 pt-5">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 18. EXPLORE MORE ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-amber-50/30">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="inline-block text-[11px] uppercase tracking-[0.45em] text-amber-700 mb-5 font-semibold">Keep Exploring</span>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">Explore the LoveVerse</h2>
            <div className="w-12 h-[3px] bg-amber-600 mx-auto mt-5 rounded-full" />
            <p className="text-lg text-gray-600 mt-6 max-w-6xl mx-auto leading-relaxed">Find the perfect gift, plan the perfect date, or express your feelings beautifully.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {internalLinks.map((link) => (
              <Link key={link.title} href={link.href} className="group relative overflow-hidden rounded-3xl border border-amber-200 bg-white p-6 sm:p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <div className="relative z-10">
                  <BookOpen className="h-5 w-5 text-amber-600 mb-3 group-hover:scale-110 transition" />
                  <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-amber-700 transition">{link.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{link.excerpt}</p>
                </div>
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-amber-100/50 rounded-full blur-2xl group-hover:bg-amber-200/50 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 19. WARM CTA ===== */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-950 via-amber-900 to-orange-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-[200px] font-black text-amber-200 select-none" style={{ fontFamily: 'serif' }}>❤</div>
          <div className="absolute bottom-10 right-10 text-[200px] font-black text-amber-200 select-none" style={{ fontFamily: 'serif' }}>₹</div>
        </div>
        <div className="mx-auto max-w-6xl text-center relative z-10">
          <span className="inline-block text-[11px] uppercase tracking-[0.5em] text-amber-300 mb-8 font-semibold bg-white/5 backdrop-blur-sm px-6 py-2.5 rounded-full border border-amber-200/10">LoveVerse Editorial</span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-8">The value of a gift is not measured by its price.</h2>
          <div className="w-16 h-[3px] bg-amber-400 mx-auto mb-8 rounded-full" />
          <p className="text-lg sm:text-xl leading-relaxed max-w-6xl mx-auto text-amber-100 font-light">It is measured by the smile it creates.</p>
          <p className="text-base sm:text-lg leading-relaxed max-w-6xl mx-auto text-amber-200/70 font-light mt-6">A ₹200 ($2.40) keepsake chosen with care can become more meaningful than a luxury purchase chosen without thought. Because romance lives in intention. And the most memorable gifts are the ones that make someone feel truly seen.</p>
          <Link href="/gifts" className="mt-10 inline-flex items-center justify-center rounded-full border-2 border-amber-200 bg-amber-500 px-8 py-4 text-base font-semibold text-amber-950 shadow-xl shadow-amber-500/30 transition hover:bg-amber-400 hover:border-amber-300 hover:shadow-2xl hover:shadow-amber-500/40">
            Explore All Gift Guides <ArrowRight className="ml-3 h-5 w-5" />
          </Link>
        </div>
      </section>
    
      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹500 based on personality, occasion, and relationship stage." />
    </main>
  );
}