"use client";

import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { useState } from 'react';

export default function ClientInteractive(props: any) {
  const {
    luxuryOptions,
    personalityCards,
    featuredGalleryCards,
    loveStories,
    trendingGifts,
    romanticDestinations,
    budgetGifts,
    loveLanguageGifts,
    mistakes,
    pageLayoutProps,
    faqs,
  } = props;

  const [budgetTab, setBudgetTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const editorsChoice = [
    { title: 'Designer Watch', image: featuredGalleryCards[0]?.image, href: '#' },
    { title: 'Luxury Weekend Escape', image: featuredGalleryCards[1]?.image, href: '#' },
    { title: 'Custom Memory Book', image: featuredGalleryCards[2]?.image, href: '#' },
    { title: 'Premium Headphones', image: featuredGalleryCards[3]?.image, href: '#' },
  ];

  return (
    <main className="bg-cream text-slate-900">
      {/* Hero: match gifts-for-girlfriend design (swapped to Boyfriend) */}
      <section className="relative overflow-hidden min-h-[75vh] flex items-center justify-center px-6 bg-gradient-to-br from-[#fff5f7] via-[#fffdfd] to-[#fff1f5]">
        <div className="relative max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center justify-center text-sm uppercase tracking-[0.7em] text-[#c08b52]">
            LOVEVERSE EDITORIAL
          </span>

          <p className="mt-6 text-5xl md:text-7xl lg:text-[8rem] font-extrabold leading-[0.92] tracking-[-0.03em]">
            <span className="block text-gray-700">101 Best Gifts For</span>
            <span className="block text-gray-900">Your Boyfriend</span>
          </p>

          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-gray-600 leading-relaxed">
            A luxe gift guide crafted for romantic moments,
            premium experiences, and thoughtful keepsakes
            that feel cinematic from start to finish.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="#romantic-destinations" className="group relative overflow-hidden rounded-2xl px-8 py-4 font-semibold shadow-2xl transition-all duration-500 hover:-translate-y-1 bg-white/95 text-gray-900 before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent">
              Romantic Travel
            </Link>
            <Link href="#luxury-gifts" className="group relative overflow-hidden rounded-2xl px-8 py-4 font-semibold shadow-2xl transition-all duration-500 hover:-translate-y-1 bg-pink-600 text-white before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent">
              Luxury Gift
            </Link>
          </div>

          <div className="mt-6">
            <span className="inline-flex rounded-full bg-pink-100/80 px-6 py-3 text-sm font-semibold text-pink-700">Couple Moment</span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-20">
        <div className="flex justify-center">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl text-white">
            <div className="text-center rounded-[20px] p-4 backdrop-blur-xl bg-white/10 border border-white/10">
              <div className="text-3xl lg:text-4xl font-bold text-[#C6A87D]">95%</div>
              <div className="text-xs lg:text-sm mt-2 text-white/80">Personalized</div>
            </div>
            <div className="text-center rounded-[20px] p-4 backdrop-blur-xl bg-white/10 border border-white/10">
              <div className="text-3xl lg:text-4xl font-bold text-[#C6A87D]">84%</div>
              <div className="text-xs lg:text-sm mt-2 text-white/80">Experience Gifts</div>
            </div>
            <div className="text-center rounded-[20px] p-4 backdrop-blur-xl bg-white/10 border border-white/10">
              <div className="text-3xl lg:text-4xl font-bold text-[#C6A87D]">90%</div>
              <div className="text-xs lg:text-sm mt-2 text-white/80">Memorable</div>
            </div>
            <div className="text-center rounded-[20px] p-4 backdrop-blur-xl bg-white/10 border border-white/10">
              <div className="text-3xl lg:text-4xl font-bold text-[#C6A87D]">72%</div>
              <div className="text-xs lg:text-sm mt-2 text-white/80">Love Notes</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-20">
        {/* Editor's Choice - premium horizontal cards */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Editor's Choice 2026</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {editorsChoice.map((e) => (
              <Link key={e.title} href={e.href} className="group block overflow-hidden rounded-[24px] shadow-md hover:shadow-lg transition-shadow bg-white">
                <div className="relative h-48">
<SmartImage src={e.image} alt={e.title} fill className="object-cover transition-transform group-hover:scale-105" variant="card" />
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-slate-900">{e.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Signature Gift Collection */}
          <section className="col-span-2">
            <h2 className="text-2xl font-semibold mb-6">Signature Gift Collection</h2>
            <div className="grid grid-cols-12 gap-6">
              {luxuryOptions.map((opt: any, idx: number) => (
                <article
                  key={opt.title}
                  className={
                    idx === 0
                      ? 'col-span-12 lg:col-span-7 rounded-[32px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)] border border-[#E8E0D3] bg-white'
                      : 'col-span-12 lg:col-span-5 rounded-[32px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)] border border-[#E8E0D3] bg-white'
                  }
                >
                  <div className={`${idx === 0 ? 'h-96' : 'h-56'} relative`}>
                    <SmartImage src={featuredGalleryCards[idx % featuredGalleryCards.length].image} alt={opt.title} fill className="object-cover"
          variant="card"
        />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-[#C6A87D] font-semibold">Luxury</div>
                    <h3 className="mt-2 text-xl font-bold">{opt.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{opt.description}</p>
                    <div className="mt-4">
                      <Link href="/gifts/luxury-romantic-gifts" className="text-[#8B6F47] font-medium">Explore →</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Personality Finder */}
          <aside className="col-span-1">
            <h3 className="text-xl font-semibold mb-4">Gift Personality Finder</h3>
            <div className="grid grid-cols-2 gap-4">
              {personalityCards.slice(0,6).map((p: any, i: number) => (
                <div key={p.title} className="relative overflow-hidden rounded-[32px] shadow-[0_20px_80px_rgba(0,0,0,0.06)]">
                  {p.image ? (
                    <div className="relative aspect-[4/3]">
                      <SmartImage src={p.image} alt={p.title} fill className="object-cover"
          variant="card"
        />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] bg-gradient-to-tr from-[#F7F2EA] to-white flex items-center justify-center text-4xl">🎁</div>
                  )}
                  <div className="absolute left-4 bottom-4 text-white">
                    <div className="text-2xl">{p.emoji || '🎁'}</div>
                    <div className="mt-2 font-semibold text-lg">{p.title.replace(/ Boyfriend$/,'')}</div>
                    <div className="text-xs text-white/90">{p.count || 12} Gift Ideas</div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* Luxury Editorial Story */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Luxury Editorial Story</h2>
          <div className="space-y-8">
            {loveStories.map((story: any, idx: number) => (
              <article key={story.slug} className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center rounded-[40px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">
                {idx % 2 === 0 ? (
                  <>
                    <div className="relative h-72 lg:h-[500px]">
                      <SmartImage src={story.image} alt={story.title} fill className="object-cover"
          variant="card"
        />
                    </div>
                    <div className="p-6">
                      <div className="text-sm text-[#C6A87D] font-semibold">Feature</div>
                      <h3 className="mt-2 text-3xl font-bold">{story.title}</h3>
                      <p className="mt-4 text-slate-600">{story.excerpt}</p>
                      <div className="mt-6">
                        <Link href={`/stories/${story.slug}`} className="text-[#8B6F47] font-medium">Read Story →</Link>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="p-6">
                      <div className="text-sm text-[#C6A87D] font-semibold">Feature</div>
                      <h3 className="mt-2 text-3xl font-bold">{story.title}</h3>
                      <p className="mt-4 text-slate-600">{story.excerpt}</p>
                      <div className="mt-6">
                        <Link href={`/stories/${story.slug}`} className="text-[#8B6F47] font-medium">Read Story →</Link>
                      </div>
                    </div>
                    <div className="relative h-72 lg:h-[500px]">
                      <SmartImage src={story.image} alt={story.title} fill className="object-cover"
          variant="card"
        />
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Trending Gifts */}
        <section id="trending" className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Trending Gifts For 2026</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendingGifts.map((tg: any) => (
              <div key={tg.category} className="rounded-[32px] overflow-hidden border border-[#E8E0D3] bg-white p-6 shadow-sm">
                <div className="text-sm text-[#C6A87D] font-semibold">{tg.category}</div>
                <h3 className="mt-2 font-bold text-slate-900">{tg.category} Picks</h3>
                <ul className="mt-4 text-sm text-slate-600 space-y-3">
                  {tg.items.slice(0,5).map((it: string) => <li key={it}>✓ {it}</li>)}
                </ul>
                <div className="mt-6">
                  <Link href="/gifts" className="text-[#8B6F47] font-medium">Explore →</Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Romantic Experience Collection */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Romantic Experience Collection</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {romanticDestinations.map((d: any, idx: number) => (
              <div key={d.title} className={`aspect-4/5 rounded-[32px] overflow-hidden relative ${idx === 0 ? 'lg:col-span-2 lg:row-span-2 min-h-[650px]' : ''}`}>
                <SmartImage src={d.image} alt={d.title} fill className="object-cover"
          variant="card"
        />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent flex items-end p-6">
                  <div>
                    <h3 className="text-white text-xl font-semibold">{d.title}</h3>
                    <p className="text-white/90 text-sm">{d.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gifts By Budget Tabs */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Gifts By Budget</h2>
          <div className="flex gap-3 mb-6 flex-wrap">
            {budgetGifts.map((b: any, i: number) => (
              <button key={b.budget} onClick={() => setBudgetTab(i)} className={`${i===budgetTab? 'bg-[#18181B] text-white':'bg-[#F7F2EA] text-[#18181B]'} px-4 py-2 rounded-[20px] transition-colors`}>{b.budget}</button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {budgetGifts[budgetTab].items.map((it: string) => (
              <div key={it} className="rounded-[28px] p-6 border border-[#E8E0D3] bg-white shadow-sm">
                <h4 className="font-semibold text-slate-900">{it}</h4>
                <p className="text-sm text-slate-600">Handpicked to feel premium within this budget.</p>
              </div>
            ))}
          </div>
        </section>

        {/* Love Language Gift Guide */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Love Language Gift Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loveLanguageGifts.map((lg: any, idx: number) => {
              const giftSuggestions = [
                'Weekend Escape',
                'Self Care Box',
                'Love Letter Set',
                'Personalized Watch',
                'Spa Experience'
              ];
              return (
                <div key={lg.label} className="rounded-[32px] p-6 border border-[#E8E0D3] bg-white shadow-sm">
                  <div className="text-3xl">❤️</div>
                  <h4 className="mt-3 font-semibold text-lg text-slate-900">{lg.label}</h4>
                  <p className="mt-2 text-sm text-slate-600">{lg.advice}</p>
                  <div className="mt-4 text-[#8B6F47] font-medium">Best Gift: {giftSuggestions[idx % giftSuggestions.length]}</div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Common Gift Mistakes */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Common Gift Mistakes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mistakes.map((m: any) => (
              <div key={m.title} className="rounded-[32px] p-6 border border-red-100 bg-[#FFF8F7] shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">⚠️</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{m.title}</h4>
                    <p className="text-sm text-slate-600 mt-2">{m.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LoveVerse Editorial Picks */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">LoveVerse Editorial Picks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredGalleryCards.map((f: any) => (
              <Link key={f.title} href={f.href} className="group relative block overflow-hidden rounded-[32px] shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-[420px]">
                  <SmartImage src={f.image} alt={f.title} fill className="object-cover transition-transform group-hover:scale-105"
          variant="card"
        />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                </div>
                <div className="absolute left-6 bottom-6 text-white">
                  <h3 className="text-xl font-semibold">{f.title}</h3>
                  <p className="text-sm mt-1">{f.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Related Luxury Guides */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Related Luxury Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pageLayoutProps.relatedGuides.map((g: any) => (
              <Link key={g.title} href={g.href} className="rounded-[32px] overflow-hidden relative block group shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-56">
                  <SmartImage src={'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80'} alt={g.title} fill className="object-cover transition-transform group-hover:scale-105"
          variant="card"
        />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-end p-6">
                    <div>
                      <h4 className="font-semibold text-white text-lg">{g.title}</h4>
                      <p className="text-sm text-white/90 mt-1">{g.description}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Premium FAQ Accordion */}
        <section className="mt-12 mb-20">
          <h2 className="text-2xl font-semibold mb-6">Premium FAQ</h2>
          <div className="space-y-4">
            {faqs.slice(0,8).map((f: any, i: number) => (
              <div key={f.question} className="rounded-[32px] border border-[#E8E0D3] bg-white overflow-hidden shadow-sm">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-6 py-4 flex justify-between items-center hover:bg-[#F7F2EA] transition-colors">
                  <span className="font-medium text-slate-900">{f.question}</span>
                  <span className="text-slate-400">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-slate-600 bg-[#F7F2EA]/50">{f.answer}</div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
