import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';
import { ArrowRight, Search } from 'lucide-react';

const internalLinks = [
  { title: 'Gifts Under ₹500', href: '/gifts/under-500', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025834/pexels-naresh99-5301351_gm69ow.jpg', excerpt: 'Budget-friendly ideas that still feel thoughtful and useful.' },
  { title: 'Gifts Under ₹2,000', href: '/gifts/under-2000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025831/pexels-harold-robles-21433282-13340660_nw8ips.jpg', excerpt: 'Upgrade your budget with a little extra room for better materials and presentation.' },
  { title: 'Gifts Under ₹5,000', href: '/gifts/under-5000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'A smarter range for more premium gifting without losing practicality.' },
  { title: 'Gift Finder', href: '/gift-finder', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg', excerpt: 'Filter by personality, style, and budget to find your best match instantly.' },
  { title: 'Best Gift Bundles Under ₹1,000', href: '/gifts/under-1000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998534/sheilabox-Ibrpih7rb4M-unsplash_cneh5q.jpg', excerpt: 'Curated sets that feel premium, practical, and easy to gift.' },
  { title: 'Thoughtful Budget Gifts', href: '/gifts/under-1000', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025497/sticker-it-E_dvFxEX9XU-unsplash_dnjbvm.jpg', excerpt: 'A refined list of useful picks with a strong value-to-feel ratio.' },
];

const faqData = [
  { q: 'What are the best gifts under ₹1,000?', a: 'The best gifts under ₹1,000 combine usefulness, quality, and good presentation. Great picks often include practical accessories, travel items, home fragrance, photo keepsakes, and curated lifestyle bundles.' },
  { q: 'What are some unique gifts under ₹1,000?', a: 'Unique gifts under ₹1,000 can feel personal without being niche or overly customized. Examples include custom prints, memory albums, premium candle sets, practical organizers, and beautifully packaged home essentials.' },
  { q: 'What can I gift someone under ₹1,000?', a: 'A thoughtful gift under ₹1,000 can be practical or nostalgic. Good examples include leather accessories, journals, desk essentials, home fragrance, book sleeves, wellness kits, and small curated bundles.' },
  { q: 'What are useful gifts under ₹1,000?', a: 'Useful gifts under ₹1,000 are often the strongest options because they fit into real life. Wallets, organizers, fragrance sets, planners, travel accessories, and desk items are especially reliable.' },
  { q: 'What are creative gifts under ₹1,000?', a: 'Creative gifts under ₹1,000 focus on presentation, memory, or function. A curated evening box, photo album, puzzle gift set, or custom print can feel distinctive while staying practical and budget-friendly.' },
  { q: 'What can I gift a couple under ₹1,000?', a: 'For couples, practical yet thoughtful gifts work best: curated evening boxes, home fragrance sets, memory-worthy albums, board games, or cozy home accessories with a clean, premium finish.' },
  { q: 'What are good gifts under ₹1,000 for friends?', a: 'Good gifts under ₹1,000 for friends typically balance usefulness and charm. Travel organizers, fragrance sets, journals, practical desk accessories, or a nicely packaged everyday item all work well.' },
  { q: 'Where can I find gifts under ₹1,000 in India?', a: 'You can find excellent options on Amazon India, Flipkart, Etsy, local artisan stores, and lifestyle retailers. Look for quality materials, clean design, and practical use to get the best value.' },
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
        <p className="text-gray-500 mb-16 max-w-6xl leading-relaxed">Continue exploring our curated collection of budget-friendly gift guides.</p>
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