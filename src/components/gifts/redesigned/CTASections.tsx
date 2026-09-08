import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function LightweightCTA() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-rose-900 to-pink-800 p-8 sm:p-12 lg:p-16">
          <div className="relative">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-300">LoveVerse</p>
            <h2 className="mt-3 text-xl sm:text-3xl md:text-4xl font-bold text-white leading-tight max-w-2xl">
              Continue Your Love Story
            </h2>
            <p className="mt-4 text-sm sm:text-base text-pink-100 leading-relaxed max-w-xl">
              From romantic gifts to dream proposals, unforgettable dates to love stories that inspire — your journey continues here.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/gifts" className="inline-flex items-center justify-center rounded-full bg-white px-5 h-11 text-sm font-semibold text-pink-700 transition hover:bg-pink-50 shadow-lg">
                Romantic Gifts <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/proposal-ideas" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-5 h-11 text-sm font-semibold text-white transition hover:bg-white/20">
                Proposal Ideas
              </Link>
              <Link href="/love-stories" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-5 h-11 text-sm font-semibold text-white transition hover:bg-white/20">
                Love Stories
              </Link>
              <Link href="/travel" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-5 h-11 text-sm font-semibold text-white transition hover:bg-white/20">
                Couple Travel
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FinalCTA() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1C1B20] via-[#3E0E54] to-[#C32F75] text-white">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-300 mb-4">LoveVerse Editorial</p>
        <h2 className="text-xl sm:text-3xl md:text-4xl font-bold leading-tight">The most memorable gifts are never about price.</h2>
        <p className="mt-6 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto text-pink-100">
          They are about meaning. A carefully chosen gift becomes part of your story. LoveVerse helps you create moments that are remembered forever.
        </p>
        <Link href="/gifts" className="mt-8 inline-flex items-center justify-center rounded-full border border-white bg-white px-7 h-12 text-sm sm:text-base font-semibold text-pink-700 shadow-lg shadow-pink-500/20 transition hover:bg-pink-100 hover:shadow-xl">
          Explore All Gift Guides <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
    </section>
  )
}