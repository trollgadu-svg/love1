'use client'

import Link from 'next/link'
import { SmartImage } from '@/components/ui/SmartImage'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#fffaf8]">
      {/* Radial pink glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-radial from-pink-200/40 via-pink-100/20 to-transparent blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-gradient-radial from-rose-200/30 via-rose-100/15 to-transparent blur-3xl" />
        <div className="absolute top-1/3 left-1/2 w-[200px] h-[200px] rounded-full bg-gradient-radial from-pink-300/10 to-transparent blur-2xl" />
      </div>

      {/* Subtle decorative blur circles */}
      <div className="absolute top-20 left-[15%] w-3 h-3 rounded-full bg-pink-300/20 blur-sm pointer-events-none" />
      <div className="absolute top-40 right-[20%] w-4 h-4 rounded-full bg-rose-300/15 blur-sm pointer-events-none" />
      <div className="absolute bottom-1/3 left-[10%] w-2 h-2 rounded-full bg-pink-200/25 blur-sm pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Desktop: split layout. Mobile: stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[600px] lg:min-h-[620px] pt-12 sm:pt-16 lg:pt-0">
          {/* ===== LEFT: TEXT CONTENT ===== */}
          <div className="z-10 flex flex-col justify-center order-2 lg:order-1 pb-10 lg:pb-0">
            {/* Eyebrow */}
            <p className="text-xs sm:text-sm uppercase tracking-[0.4em] text-pink-500 mb-5">
              Luxury Editorial
            </p>

            {/* Headings — different sizes for premium feel */}
            <h1 className="text-[40px] sm:text-5xl md:text-6xl lg:text-[64px] font-black tracking-tight text-[#1a0a0a] leading-[1.05]">
              Luxury Romantic Gifts
            </h1>
            <p className="text-[28px] sm:text-[34px] md:text-[40px] lg:text-[48px] font-semibold tracking-tight text-[#4a3a3a] leading-[1.15] mt-2">
              for Every Love Story
            </p>

            {/* Description */}
            <p className="mt-6 text-base sm:text-lg text-[#6b5a5a] max-w-lg leading-relaxed">
              Editorial photography, premium presentation, and ideas chosen to feel as polished as the moment they create.
            </p>

            {/* Trust badges — cleaner */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5 text-sm text-[#6b5a5a]">
                <span className="text-amber-400 text-base">⭐⭐⭐⭐⭐</span>
                <span className="font-medium text-[#1a0a0a]">4.9</span>
                <span className="text-[#8a7a7a]">Rating</span>
              </div>
              <div className="w-px h-5 bg-pink-200/60" />
              <span className="text-sm text-[#6b5a5a]">100+ Gift Guides</span>
              <div className="w-px h-5 bg-pink-200/60" />
              <span className="text-sm text-[#6b5a5a]">2026 Updated</span>
            </div>

            {/* Buttons — 52px, rounded-xl, Apple style */}
            <div className="mt-8 flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
              <Link
                href="/gifts/luxury-romantic-gifts"
                className="inline-flex items-center justify-center rounded-xl bg-[#1a0a0a] px-7 h-[52px] text-sm sm:text-base font-semibold text-white transition-all hover:bg-[#2d1a1a] hover:shadow-lg hover:-translate-y-0.5 w-full sm:w-auto"
              >
                Explore Collection <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/gift-finder"
                className="inline-flex items-center justify-center rounded-xl border-2 border-[#1a0a0a]/15 bg-white/80 backdrop-blur-sm px-7 h-[52px] text-sm sm:text-base font-semibold text-[#1a0a0a] transition-all hover:bg-white hover:border-[#1a0a0a]/30 hover:shadow-md w-full sm:w-auto"
              >
                <Sparkles className="mr-2 h-4 w-4 text-pink-500" />
                Gift Finder
              </Link>
            </div>

            {/* Popular Categories — decorative chips */}
            <div className="mt-10 flex flex-wrap items-center gap-2.5">
              <span className="text-xs text-[#8a7a7a] uppercase tracking-wider font-medium mr-1">Popular</span>
              {[
                { emoji: '❤️', label: 'Girlfriend' },
                { emoji: '💎', label: 'Luxury' },
                { emoji: '🎂', label: 'Birthday' },
                { emoji: '💍', label: 'Proposal' },
              ].map((cat) => (
                <Link
                  key={cat.label}
                  href={`/gifts/gifts-for-${cat.label.toLowerCase()}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm px-3.5 py-1.5 rounded-full bg-pink-50/80 text-[#4a3a3a] border border-pink-200/50 hover:bg-pink-100 hover:border-pink-300/60 transition-all"
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* ===== RIGHT: LARGE EDITORIAL IMAGE ===== */}
          <div className="relative z-10 flex items-center justify-center order-1 lg:order-2 lg:py-12">
            {/* Gold border glow behind image */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[90%] h-[90%] rounded-3xl bg-gradient-to-br from-pink-200/20 via-amber-100/10 to-rose-200/20 blur-2xl" />
            </div>

            <div className="relative w-full max-w-lg lg:max-w-none rounded-3xl overflow-hidden shadow-[0_20px_70px_-15px_rgba(180,100,120,0.3)] ring-1 ring-white/80">
              <SmartImage
                src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025832/pexels-jill-wellington-1638660-3309877_wkmbve.jpg"
                alt="Editorial luxury gift styling"
                className="object-cover w-full"
                priority
                variant="hero"
                style={{ height: '520px' }}
              />
              {/* Subtle gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/5 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#fffdf9] to-transparent pointer-events-none" />
    </section>
  )
}