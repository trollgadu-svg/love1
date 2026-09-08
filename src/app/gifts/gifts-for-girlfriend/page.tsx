const pageUrl = "https://www.myloveverse.com/gifts/gifts-for-girlfriend";

import { Metadata } from 'next';
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

export const metadata: Metadata = {
  title: '101 Best Gifts For Girlfriend (2026): Unique Gift Ideas',
  description: 'The ultimate gifts-for-girlfriend guide. Compare 101 ideas by budget (₹1K–luxury), personality type, and occasion. Expert tips, buying mistakes to avoid, and a selection checklist.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: '101 Best Gifts For Girlfriend (2026): Expert Guide For Every Budget & Occasion',
    description: 'The ultimate gifts-for-girlfriend guide. Compare 101 ideas by budget, personality type, and occasion. Expert tips, buying mistakes to avoid, and a selection checklist.',
    url: pageUrl,
    images: [{
      url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025835/pexels-pecapslight-7413284_vnqbus.jpg',
      width: 1200,
      height: 630,
      alt: 'Best Gifts For Girlfriend 2026 - LoveVerse Expert Guide',
    }],
  },
  twitter: { card: 'summary_large_image' },
};

/* ── Static data (never recreated on render) ── */

const SECTION_SUBTITLE = "text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90 mb-4";

const TOP_GIFTS = [
  { title: 'Love Letter Collection', score: 96, desc: 'Handwritten letters that grow more valuable over time. Costs under ₹500 ($10), delivers maximum emotional return.' },
  { title: 'Memory Scrapbook', score: 94, desc: 'Photo-led timeline of your relationship. Each page triggers a shared memory. Best for anniversaries.' },
  { title: 'Couple Star Map', score: 91, desc: 'Custom star alignment from your special date. Unique wall art that starts conversations.' },
  { title: 'Personalized Jewelry', score: 97, desc: 'Engraved necklace or bracelet she can wear daily. Highest repeat-use value of any gift category.' },
  { title: 'Romantic Getaway', score: 93, desc: 'Shared experience that creates memories lasting years. Best for milestone celebrations.' },
];

const LUXURY_OPTIONS = [
  { category: 'Designer Jewelry', items: ['Diamond Necklace', 'Gold Bracelet', 'Luxury Watch', 'Birthstone Jewelry'] },
  { category: 'Luxury Travel', items: ['Paris Getaway', 'Maldives Escape', 'Santorini Vacation', 'Private Villa'] },
  { category: 'Designer Fashion', items: ['Luxury Handbags', 'Designer Shoes', 'Premium Perfumes', 'Silk Sets'] },
];

const ROMANTIC_DESTINATIONS = [
  { label: 'Paris', href: '/travel/romantic-destinations/paris-for-couples', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg' },
  { label: 'Maldives', href: '/travel/romantic-destinations/maldives-honeymoon-guide', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947431/rumman-amin-6iSZzFMKQbs-unsplash_mxhebc.jpg' },
  { label: 'Bali', href: '/travel/romantic-destinations/bali-for-couples', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg' },
  { label: 'Santorini', href: '/travel/romantic-destinations/santorini-romance-guide', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781076409/pexels-diego-f-parra-33199-15532995_viqiq8.jpg' },
  { label: 'Venice', href: '/travel/romantic-destinations/venice-for-couples', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781076407/pexels-gryziu-36406197_o2us9x.jpg' },
  { label: 'Kyoto', href: '/travel/romantic-destinations/kyoto-romance-guide', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947422/david-edelstein-N4DbvTUDikw-unsplash_vvfckj.jpg' },
];

const FAQS = [
  { q: 'What gift makes a girl happiest?', a: 'The happiest gifts feel personal and thoughtful. A meaningful experience paired with a small keepsake creates the strongest emotional reaction.' },
  { q: 'What is the most romantic gift?', a: 'One that reflects your shared story: personalized jewelry, a surprise trip, a curated memory book, or a handwritten letter.' },
  { q: 'What can I gift my girlfriend with low budget?', a: 'Love letters, photo collages, DIY memory jars, and curated date-night kits feel incredibly special when presented with intention.' },
  { q: 'Are experience gifts better than physical gifts?', a: 'Shared experiences create stronger memories; physical gifts offer a daily reminder. The best gifts combine both.' },
  { q: 'How do I find the right gift for a girlfriend who has everything?', a: 'Choose something tied to a memory, a shared future plan, or a personal interest rather than matching what she owns.' },
  { q: 'What gift is good for a girlfriend who loves travel?', a: 'Custom maps, getaway itineraries, travel jewelry, or a surprise trip are perfect for a travel-loving girlfriend.' },
];

const BUDGET_TABLE = [
  { range: 'Under ₹1,000($15)', best: 'Thoughtful keepsakes, handwritten letters', ex: 'Love letter set, memory jar', link: '/gifts/under-1000' },
  { range: '₹1K($25) – ₹5K($60)', best: 'Personalized jewelry, experience vouchers', ex: 'Initial necklace, couple photoshoot', link: '/gifts/under-5000' },
  { range: '₹5K($60) – ₹10K($100)', best: 'Designer accessories, weekend getaways', ex: 'Designer perfume, boutique hotel stay', link: '/gifts/under-10000' },
  { range: '₹10K+($100+)', best: 'Luxury jewelry, international travel', ex: 'Diamond necklace, Maldives trip', link: '/gifts/luxury-romantic-gifts' },
];

const PERSONALITY = [
  { type: 'The Romantic', gift: 'Love letters, star maps, memory books', why: 'Values sentiment above all.' },
  { type: 'The Adventurer', gift: 'Travel experiences, surprise getaways', why: 'Craves new experiences.' },
  { type: 'The Fashionista', gift: 'Designer accessories, luxury bags', why: 'Appreciates timeless style.' },
  { type: 'The Homebody', gift: 'Luxury loungewear, spa kits', why: 'Loves comfort and self-care.' },
  { type: 'The Foodie', gift: 'Cooking classes, gourmet hampers', why: 'Connects through taste.' },
  { type: 'The Sentimentalist', gift: 'Photo books, engraved jewelry', why: 'Treasures keepsakes.' },
];

const OCCASIONS = [
  { occ: 'Birthday', idea: 'Personalized jewelry + surprise experience', budget: '₹2K – ₹15K', link: '/gifts' },
  { occ: 'Anniversary', idea: 'Star map + engraved watch + love letter', budget: '₹3K – ₹25K', link: '/gifts/anniversary-gifts' },
  { occ: "Valentine's", idea: 'Preserved roses + heart jewelry + dinner', budget: '₹1.5K – ₹10K', link: '/gifts/valentines-day-gifts' },
  { occ: 'Christmas', idea: 'Cashmere blanket + fragrance set + gift box', budget: '₹2K – ₹12K', link: '/gifts' },
  { occ: 'Just Because', idea: 'Handwritten note + flowers + small keepsake', budget: '₹500 – ₹3K', link: '/gifts' },
];

const MISTAKES = [
  { m: 'Buying generic gifts', f: 'Choose something tied to her specific interests.' },
  { m: 'Ignoring her taste', f: 'Note brands, styles, colors she gravitates toward.' },
  { m: 'Over-spending without thought', f: 'A ₹500 gift with deep meaning beats ₹5K with none.' },
  { m: 'Last-minute shopping', f: 'Start 2 weeks early for personalization and shipping.' },
];

const TIPS = [
  'Match the gift to her love language — words, time, touch, or acts of service.',
  'Use the "observe, note, act" method: note what she mentions, then gift based on real data.',
  'Layer gifts: main item + sentimental touch + handwritten note for maximum impact.',
  'Apply the 5-senses rule: sight (wrapping), sound (playlist), smell (flowers), touch (texture), taste (treat).',
];

const RELATED = [
  { label: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
  { label: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
  { label: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
  { label: 'Romantic Surprise Box Ideas', href: '/gifts/romantic-surprise-box-ideas' },
  { label: 'Wedding Gifts Guide', href: '/gifts/wedding-gifts' },
  { label: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
];

const TOC_ITEMS = [
  { label: 'Best Picks', href: '#picks' },
  { label: 'By Budget', href: '#budget' },
  { label: 'By Personality', href: '#personality' },
  { label: 'By Occasion', href: '#occasion' },
  { label: 'Practical advice', href: '#advice' },
  { label: 'Checklist', href: '#checklist' },
  { label: 'Luxury', href: '#luxury' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'FAQs', href: '#faqs' },
];

/* ── JSON-LD (single merged @graph) ── */

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": pageUrl, name: "101 Best Gifts For Girlfriend (2026): Expert Guide", description: "The ultimate gifts-for-girlfriend guide. Compare 101 ideas by budget, personality type, and occasion.", url: pageUrl, breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com/" }, { "@type": "ListItem", position: 2, name: "Gifts", item: "https://www.myloveverse.com/gifts" }, { "@type": "ListItem", position: 3, name: "Gifts For Girlfriend", item: pageUrl }] } },
    { "@type": "Article", headline: "101 Best Gifts For Girlfriend (2026): Expert Guide", description: "The ultimate gifts-for-girlfriend guide.", datePublished: "2026-06-01", dateModified: "2026-06-12", author: { "@type": "Organization", name: "LoveVerse Editorial Team" }, publisher: { "@type": "Organization", name: "LoveVerse", logo: { "@type": "ImageObject", url: "https://www.myloveverse.com/logo.png" } }, mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl } },
    { "@type": "FAQPage", mainEntity: FAQS.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@type": "ItemList", name: "Top Gifts For Girlfriend", numberOfItems: TOP_GIFTS.length, itemListElement: TOP_GIFTS.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.title, description: g.desc })) },
    { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png" },
  ],
};

/* ── Component ── */

export default function GiftsForGirlfriendPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EF]">
      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden min-h-[65vh] flex items-center justify-center px-6" aria-label="Hero">
        <div className="absolute inset-0">
          <SmartImage src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025835/pexels-pecapslight-7413284_vnqbus.jpg" alt="Best gifts for girlfriend hero - luxury jewelry and romantic presents" fill className="object-cover" priority variant="hero" />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30" />
        </div>
        <div className="relative max-w-6xl mx-auto text-center">
          <span className="text-sm uppercase tracking-[0.45em] text-[#C9A96E]">LOVEVERSE EDITORIAL</span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-[-0.02em] text-white">
            <span className="block">101 Best Gifts For</span>
            <span className="block mt-2 text-[#C9A96E]">Your Girlfriend</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-white/80 leading-relaxed">
            A complete guide sorted by budget, personality, and occasion. Expert tips, buying mistakes to avoid, and a selection checklist — all in one place.
          </p>
          {/* Trust row */}
          <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-xs text-white/60">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />Updated monthly</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />editorially reviewed</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />101 curated ideas</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />₹500 to luxury</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />Personality-matched</span>
          </div>
          <nav className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Quick links">
            <a href="#picks" className="rounded-full px-5 py-2.5 bg-[#C9A96E] text-[#111111] text-sm font-semibold transition-all duration-300 hover:bg-white">Explore Gifts</a>
            <a href="#budget" className="rounded-full px-5 py-2.5 bg-white/10 text-white text-sm font-medium border border-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">By Budget</a>
            <a href="#personality" className="rounded-full px-5 py-2.5 bg-white/10 text-white text-sm font-medium border border-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">By Personality</a>
            <a href="#faqs" className="rounded-full px-5 py-2.5 bg-white/10 text-white text-sm font-medium border border-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">FAQs</a>
          </nav>
        </div>
      </section>

      {/* ═══ STICKY TOC ═══ */}
      <nav className="sticky top-0 z-50 py-2.5 px-4 bg-white/95 backdrop-blur-md border-b border-[#111111]/5 shadow-sm" aria-label="Page sections">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs sm:text-sm">
          {TOC_ITEMS.map(i => (
            <a key={i.href} href={i.href} className="text-[#111111]/60 hover:text-[#C9A96E] transition-colors font-medium whitespace-nowrap">{i.label}</a>
          ))}
        </div>
      </nav>

      {/* ═══ QUICK ANSWER + BEST PICKS ═══ */}
      <section id="picks" className="py-16 px-4 sm:px-6 lg:px-8 bg-white" aria-label="Best picks">
        <div className="max-w-6xl mx-auto">
          <p className={SECTION_SUBTITLE}>LOVEVERSE QUICK ANSWER</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111]">
            What Is The Best Gift For Your Girlfriend?
          </h2>
          <div className="mt-5 p-5 sm:p-6 rounded-[20px] bg-[#F8F5EF] border-l-4 border-[#C9A96E]">
            <p className="text-base sm:text-lg text-[#111111]/80 leading-relaxed">
              <strong className="text-[#111111]">The best gift for your girlfriend reflects her personality, your shared history, and the occasion.</strong>{' '}
              If she&rsquo;s sentimental, choose personalized jewelry. If she loves adventure, plan a surprise getaway.
              On a budget? A handwritten love letter costs under ₹500($6) but can mean more than any store-bought item.
              <em className="text-[#C9A96E]"> Observe what she loves, then gift accordingly.</em>
            </p>
          </div>

          <div className="mt-8">
            <p className="text-sm font-semibold text-[#111111]/60 mb-4">Top 5 Picks Ranked by <span className="text-[#C9A96E]">LoveVerse Gift Score™</span></p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {TOP_GIFTS.map((g, i) => (
                <div key={g.title} className="p-4 rounded-[16px] bg-[#F8F5EF] border border-[#111111]/5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#C9A96E]">#{i + 1}</span>
                    <span className="text-xs font-bold text-[#111111]/60">{g.score}<span className="text-[#C9A96E]">/100</span></span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#111111]">{g.title}</h3>
                  <p className="mt-1 text-xs text-[#111111]/60 leading-relaxed">{g.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BUDGET TABLE ═══ */}
      <section id="budget" className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]" aria-label="Gifts by budget">
        <div className="max-w-5xl mx-auto">
          <p className={SECTION_SUBTITLE}>LOVEVERSE BUDGET GUIDE</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111]">Gifts For Girlfriend By Budget</h2>
          <p className="mt-3 text-base text-[#111111]/70">The perfect gift isn&rsquo;t about how much you spend — it&rsquo;s about how much thought you put in.</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {BUDGET_TABLE.map(row => (
              <Link key={row.range} href={row.link} className="block p-5 rounded-[16px] bg-white border border-[#111111]/5 hover:shadow-md hover:border-[#C9A96E]/30 transition-all duration-200">
                <span className="text-xs font-bold text-[#C9A96E] uppercase tracking-wider">{row.range}</span>
                <p className="mt-2 text-sm font-medium text-[#111111]">{row.best}</p>
                <p className="mt-1 text-xs text-[#111111]/60">{row.ex}</p>
                <span className="mt-3 inline-block text-xs text-[#C9A96E] font-medium">Browse →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PERSONALITY + OCCASION (side-by-side) ═══ */}
      <section id="personality" className="py-16 px-4 sm:px-6 lg:px-8 bg-white" aria-label="Gifts by personality and occasion">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <p className={SECTION_SUBTITLE}>LOVEVERSE PERSONALITY</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111]">By Personality</h2>
            <p className="mt-3 text-base text-[#111111]/70">Match the gift to her personality for maximum emotional impact.</p>
            <div className="mt-6 space-y-2">
              {PERSONALITY.map(p => (
                <div key={p.type} className="flex items-start gap-3 p-3 rounded-[12px] bg-[#F8F5EF]">
                  <span className="shrink-0 w-2 h-2 rounded-full bg-[#C9A96E] mt-1.5" />
                  <div>
                    <span className="text-xs font-semibold text-[#C9A96E]">{p.type}</span>
                    <p className="text-sm text-[#111111]/80">{p.gift} — <span className="text-[#111111]/60">{p.why}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className={SECTION_SUBTITLE}>LOVEVERSE OCCASIONS</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111]">By Occasion</h2>
            <p className="mt-3 text-base text-[#111111]/70">Every celebration deserves a gift that matches the moment.</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm border-collapse" role="table" aria-label="Gifts by occasion">
                <thead>
                  <tr className="border-b-2 border-[#C9A96E]/30">
                    <th className="p-3 text-left font-semibold text-[#111111]">Occasion</th>
                    <th className="p-3 text-left font-semibold text-[#111111]">Idea</th>
                    <th className="p-3 text-left font-semibold text-[#111111]">Budget</th>
                    <th className="p-3" />
                  </tr>
                </thead>
                <tbody>
                  {OCCASIONS.map((row, i) => (
                    <tr key={row.occ} className={`border-b border-[#111111]/5 ${i % 2 === 0 ? 'bg-[#F8F5EF]' : 'bg-white'}`}>
                      <td className="p-3 font-medium text-[#111111]">{row.occ}</td>
                      <td className="p-3 text-[#111111]/70">{row.idea}</td>
                      <td className="p-3 text-[#111111]/70">{row.budget}</td>
                      <td className="p-3 text-right"><Link href={row.link} className="text-[#C9A96E] hover:underline text-xs font-medium">Ideas →</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Practical advice (Mistakes + Tips merged) ═══ */}
      <section id="advice" className="py-16 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white" aria-label="Practical advice">
        <div className="max-w-6xl mx-auto">
          <p className={SECTION_SUBTITLE}>LOVEVERSE Practical advice</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em]">Practical advice & Buying Mistakes</h2>
          <p className="mt-3 text-base text-white/60">Pro strategies from relationship experts — and what to avoid.</p>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-[#C9A96E] mb-4">4 Mistakes To Avoid</h3>
              <div className="space-y-3">
                {MISTAKES.map(m => (
                  <div key={m.m} className="flex items-start gap-3 p-3 rounded-[12px] bg-white/5 border border-white/10">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-xs font-bold">✕</span>
                    <div>
                      <p className="text-sm font-medium text-white">{m.m}</p>
                      <p className="text-xs text-white/60 mt-0.5">{m.f}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#C9A96E] mb-4">4 Expert Tips</h3>
              <div className="space-y-3">
                {TIPS.map((t, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-[12px] bg-white/5 border border-white/10">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-[#C9A96E]/20 text-[#C9A96E] flex items-center justify-center text-xs font-bold">{i + 1}</span>
                    <p className="text-sm text-white/80">{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CHECKLIST ═══ */}
      <section id="checklist" className="py-16 px-4 sm:px-6 lg:px-8 bg-white" aria-label="Gift selection checklist">
        <div className="max-w-3xl mx-auto">
          <p className={SECTION_SUBTITLE}>LOVEVERSE CHECKLIST</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111]">Gift Selection Checklist</h2>
          <p className="mt-3 text-base text-[#111111]/70">Before buying, run through these 8 checks.</p>
          <div className="mt-6 p-5 sm:p-6 rounded-[20px] bg-[#F8F5EF] border border-[#111111]/5">
            <ul className="space-y-3 text-sm text-[#111111]/80">
              {[
                'Have I observed what she recently mentioned liking?',
                'Does this gift match her personality type?',
                'Is the occasion right for this gift?',
                'Have I added a personal touch (note, engraving)?',
                'Is the presentation planned (wrapping, reveal)?',
                'Does this align with her love language?',
                'Have I allowed time for delivery/personalization?',
                'Would she genuinely use or treasure this?',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="shrink-0 w-4 h-4 rounded-full border-2 border-[#C9A96E] flex items-center justify-center mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══ LUXURY ═══ */}
      <section id="luxury" className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden" aria-label="Luxury gifts">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1A1A1A] via-[#111111] to-[#0D0D0D]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,169,110,0.1),transparent_50%)]" />
        <div className="relative max-w-6xl mx-auto text-white">
          <p className={SECTION_SUBTITLE}>LOVEVERSE LUXURY</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em]">Luxury Gifts For Girlfriend</h2>
          <p className="mt-3 text-base text-white/60">Exclusivity, craftsmanship, and unforgettable presentation for the woman who appreciates the finest things.</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {LUXURY_OPTIONS.map(o => (
              <div key={o.category} className="p-5 rounded-[16px] border border-white/10 bg-white/[0.04]">
                <h3 className="text-base font-semibold text-[#C9A96E] mb-3">{o.category}</h3>
                <ul className="space-y-1.5 text-sm text-white/60">
                  {o.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A96E]/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/gifts/luxury-romantic-gifts" className="inline-block rounded-full px-7 py-2.5 bg-[#C9A96E] text-[#111111] text-sm font-semibold transition-all duration-300 hover:bg-white">
              Explore Luxury Gifts
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ DESTINATIONS ═══ */}
      <section id="destinations" className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]" aria-label="Romantic destinations">
        <div className="max-w-6xl mx-auto">
          <p className={SECTION_SUBTITLE}>LOVEVERSE TRAVEL</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111]">Romantic Destinations</h2>
          <p className="mt-3 text-base text-[#111111]/70">Pair your gift with a surprise getaway for the ultimate romantic gesture.</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ROMANTIC_DESTINATIONS.map(dest => (
              <Link key={dest.label} href={dest.href} className="group relative h-[220px] overflow-hidden rounded-[20px] bg-[#111111] shadow-md" aria-label={`Romantic destination: ${dest.label}`}>
                <SmartImage src={dest.image} alt={`${dest.label} - romantic destination for couples`} fill className="object-cover transition duration-500 group-hover:scale-105" variant="card" />
                <div className="absolute inset-0 bg-black/35 transition duration-500 group-hover:bg-black/45" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-0.5 text-[10px] uppercase tracking-[0.3em] text-white/80 backdrop-blur-sm">Destination</span>
                  <h3 className="mt-1.5 text-xl font-semibold text-white">{dest.label}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faqs" className="py-16 px-4 sm:px-6 lg:px-8 bg-white" aria-label="Frequently asked questions">
        <div className="max-w-3xl mx-auto">
          <p className={SECTION_SUBTITLE}>LOVEVERSE FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111]">Frequently Asked Questions</h2>
          <div className="mt-8 divide-y divide-[#111111]/10">
            {FAQS.map((faq, i) => (
              <details key={i} className="group py-4">
                <summary className="cursor-pointer text-sm font-semibold text-[#111111] list-none flex items-center justify-between" aria-expanded="false">
                  {faq.q}
                  <span className="ml-4 text-lg text-[#C9A96E] transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-2 text-sm text-[#111111]/70 leading-relaxed pr-8">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ GIFT FINDER ═══ */}
      <GiftFinderBanner heading="Still Not Sure What to Get Her?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift for your girlfriend based on her personality, your budget, and the occasion." />

      {/* ═══ RELATED ═══ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F5EF]" aria-label="Related guides">
        <div className="max-w-6xl mx-auto">
          <p className={SECTION_SUBTITLE}>LOVEVERSE GUIDES</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111]">Related Gift Guides</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {RELATED.map(g => (
              <Link key={g.href} href={g.href} className="p-4 rounded-[16px] bg-white border border-[#111111]/5 hover:shadow-md hover:border-[#C9A96E]/30 transition-all duration-200 text-center">
                <span className="text-sm font-medium text-[#111111]">{g.label}</span>
                <span className="block mt-1 text-xs text-[#C9A96E]">Read Guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white text-center" aria-label="Final call to action">
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold">Ready To Find The Perfect Gift?</h2>
          <p className="mt-3 text-sm text-white/60">Use the checklist, avoid common mistakes, and choose a gift that makes her feel truly seen.</p>
          <Link href="/gifts" className="mt-6 inline-block rounded-full px-8 py-3.5 bg-[#C9A96E] text-[#111111] font-semibold shadow-xl transition-transform duration-300 hover:scale-105">
            Explore All Gift Categories
          </Link>
        </div>
      </section>

      {/* ═══ JSON-LD ═══ */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}