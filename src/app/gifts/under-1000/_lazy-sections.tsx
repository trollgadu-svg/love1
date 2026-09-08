import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import { ArrowRight, Search } from 'lucide-react';

const internalLinks = [
  { title: 'Luxury Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'Find the perfect premium gift she\'ll cherish forever.' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Celebrate your love with a meaningful anniversary surprise.' },
  { title: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'Custom gifts that show you put thought into every detail.' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'Premium curated gifts for those special milestone moments.' },
  { title: 'Experience Gifts For Couples', href: '/gifts/experience-gifts-for-couples', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/cornelia-ng-zZLhoEwGCeM-unsplash_odptvd.jpg', excerpt: 'Memories you\'ll share are the greatest gifts of all.' },
  { title: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Premium picks for the special man in your life.' },
];

const faqData = [
  { q: 'What is the best romantic gift under ₹1,000 ($12)?', a: 'At this budget level, focus on quality and personalization. Engraved jewelry, premium photo albums, and custom art pieces offer luxury feel with emotional depth. A ₹900 ($10.80) commissioned portrait beats a generic ₹1,000 ($12) item.' },
  { q: 'What can I gift my girlfriend under ₹1,000 ($12)?', a: 'Personalized jewelry, luxury photo albums, custom portraits, or premium skincare sets work beautifully. Choose items she\'ll use or display daily—pieces that integrate into her life with meaning.' },
  { q: 'What can I gift my boyfriend under ₹1,000 ($12)?', a: 'Engraved watches, premium wallets, experience vouchers, or custom board games. Focus on items he\'ll use regularly or experiences you\'ll enjoy together.' },
  { q: 'Is ₹1,000 ($12) enough for a luxury gift?', a: 'Absolutely. Luxury isn\'t just price—it\'s craftsmanship, personalization, and presentation. A ₹800 ($9.60) item beautifully wrapped and thoughtfully chosen feels more luxurious than a rushed ₹2,000 ($24) purchase.' },
  { q: 'What makes gifts under ₹1,000 feel premium?', a: 'Quality materials, personalization, and presentation. Choose leather, wood, quality printing, or professional services. Engraving, custom design, and premium packaging elevate perceived value.' },
  { q: 'Can I combine smaller gifts under ₹1,000?', a: 'Yes. A curated collection of items (luxury candle, monogrammed blanket, engraved photo frame) feels more luxurious as a "collection" than individual items.' },
  { q: 'Are experiences better than physical gifts at this budget?', a: 'Both work brilliantly at ₹1,000 ($12) budget. Experiences create memories; physical gifts become keepsakes. Consider mixing: a premium experience with a meaningful keepsake.' },
  { q: 'Where do I find personalized items under ₹1,000?', a: 'Etsy, artisan platforms, local jewelers, and premium online retailers. Custom commissions offer the best value—unique items crafted specifically for your partner.' },
];

export function FAQSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.35em] text-emerald-600 mb-3 font-medium">Help & Guidance</p>
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Everything you need to know about choosing thoughtful gifts under ₹1,000 ($12).</p>
        <div className="space-y-5">
          {faqData.map((faq) => (
            <details key={faq.q} className="group rounded-2xl border border-emerald-200/80 bg-white/80 backdrop-blur-sm p-6 hover:border-emerald-400/80 transition-all shadow-sm">
              <summary className="cursor-pointer flex items-start gap-4 text-base sm:text-lg font-semibold text-gray-900 list-none">
                <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-emerald-100 text-emerald-700 text-sm font-bold flex-shrink-0 select-none group-open:bg-emerald-700 group-open:text-white transition-all">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
                <span className="pt-1">{faq.q}</span>
              </summary>
              <div className="mt-5 ml-12 text-gray-600 leading-relaxed border-t border-emerald-100 pt-5"><p>{faq.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-emerald-50/30">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Related Gift Guides</h2>
        <p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Continue exploring our curated collection of romantic gift guides.</p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {internalLinks.map((link) => (
            <Link key={link.title} href={link.href} className="group relative rounded-3xl overflow-hidden h-[320px] block shadow-sm hover:shadow-xl transition-all duration-500">
              <SmartImage src={link.image} alt={link.title} fill className="object-cover transition duration-700 group-hover:scale-105" variant="card" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-emerald-200 transition-colors">{link.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">{link.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-emerald-300 text-sm font-medium group-hover:gap-3 transition-all">Read Guide <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GiftFinderLazy() {
  return (
    <GiftFinderBanner heading="Still Not Sure?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift under ₹1,000 based on personality, occasion, and relationship stage." />
  );
}