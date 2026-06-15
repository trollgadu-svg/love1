"use client";

import Link from "next/link";
import {
Heart,
Camera,
Gift,
Sparkles,
ArrowRight,
Shield,
Globe,
CheckCircle2,
Check,
Mail,
Video,
Music,
Palette,
Smartphone,
Share2,
} from "lucide-react";

export default function LoveVerseIntroPage() {
return (
    <main className="bg-[#fff8fb] overflow-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff8fb] via-[#fff1f6] to-[#fef7fb] py-20 sm:py-24 lg:py-32">

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-pink-200/20 blur-[128px]" />
          <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-rose-200/20 blur-[120px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-xs font-black uppercase tracking-[0.2em] shadow-sm">
        <Sparkles className="w-4 h-4" />
        LoveVerse Experiences
      </div>

      <h1 className="mt-8 text-[40px] sm:text-[62px] lg:text-[84px] leading-tight tracking-[-0.04em] font-black text-[#09122C]">

        Create Memories that are

        <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
          Worth Remembering
        </span>

      </h1>

      <p className="max-w-3xl mx-auto mt-8 text-base sm:text-lg md:text-xl text-[#5f6675] leading-8">
        Share your love story, showcase romantic moments, and build a luxurious personalized surprise page for your special someone.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full bg-[#09122C] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-pink-200/30 transition hover:bg-slate-900"
        >
          Contact LoveVerse
        </Link>
        <Link
          href="#how-it-works"
          className="inline-flex items-center justify-center rounded-full border border-pink-200 bg-white px-8 py-4 text-base font-semibold text-[#09122C] transition hover:bg-pink-50"
        >
          How It Works
        </Link>
      </div>

    </div>

  </section>

  {/* LOVE STORY */}
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">

    <div className="rounded-[36px] bg-white border border-pink-100 p-8 sm:p-12 lg:p-16 shadow-[0_30px_80px_rgba(255,105,180,0.12)]">

      <div className="flex items-center gap-4 mb-8">

        <Heart className="w-10 h-10 text-pink-500" />

        <h2 className="text-[28px] sm:text-[40px] lg:text-[48px] font-black text-[#09122C]">
          Share Your Love Story
        </h2>

      </div>

      <p className="text-[#5f6675] text-base sm:text-lg leading-8">
        Every love story is unique, beautiful, and worth celebrating. Whether it began in childhood, survived distance, or started with a magical proposal, your story deserves a premium stage.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 mt-12">

        <div className="rounded-3xl bg-[#fff8fb] p-6">
          <Shield className="w-8 h-8 text-pink-500 mb-4" />
          <h3 className="font-black text-[#09122C] mb-2">
            Privacy First
          </h3>
          <p className="text-[#666]">
            Your identity remains secure and anonymous if requested.
          </p>
        </div>

        <div className="rounded-3xl bg-[#fff8fb] p-6">
          <Globe className="w-8 h-8 text-pink-500 mb-4" />
          <h3 className="font-black text-[#09122C] mb-2">
            Inspire Others
          </h3>
          <p className="text-[#666]">
            Your journey may inspire couples around the world.
          </p>
        </div>

        <div className="rounded-3xl bg-[#fff8fb] p-6">
          <CheckCircle2 className="w-8 h-8 text-pink-500 mb-4" />
          <h3 className="font-black text-[#09122C] mb-2">
            Free Submission
          </h3>
          <p className="text-[#666]">
            Submit your story completely free.
          </p>
        </div>

      </div>

      <div className="mt-12">

        <h3 className="font-black text-2xl text-[#09122C] mb-6">
          Submission Guidelines
        </h3>

        <ul className="space-y-4 text-[#5f6675]">
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 flex-none text-pink-500" />
            <span>Minimum 300 words</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 flex-none text-pink-500" />
            <span>Original content only</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 flex-none text-pink-500" />
            <span>Real-life stories preferred</span>
          </li>
          <li className="flex items-start gap-3">
            <Check className="mt-1 h-4 w-4 flex-none text-pink-500" />
            <span>Anonymous publishing available</span>
          </li>
        </ul>

      </div>

      <div className="mt-12 flex flex-col items-center sm:flex-row sm:justify-start sm:gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-sm sm:text-base font-bold text-white shadow-lg shadow-pink-200/40 transition hover:-translate-y-0.5"
        >
          Submit Your Love Story
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

    </div>

  </section>

  {/* SHOWCASE MOMENTS */}
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">

    <div className="rounded-[36px] bg-[#09122C] text-white p-8 sm:p-12 lg:p-16 shadow-[0_40px_120px_rgba(9,18,44,0.18)]">

      <div className="flex items-center gap-4 mb-8">

        <Gift className="w-10 h-10 text-pink-400" />

        <h2 className="
text-[30px]
sm:text-[42px]
lg:text-[56px]
font-black
leading-[1.1]
tracking-[-0.03em]
max-w-4xl
">
  Showcase Your
  <span className="block text-pink-400">
    Special Moments
  </span>
</h2>

      </div>

      <p className="text-white/80 text-lg sm:text-xl leading-[2]">

        Turn proposals, anniversaries, birthdays, and romantic
        surprises into unforgettable digital memories.

      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 max-w-5xl mx-auto">

        <div className="rounded-[28px] bg-white/5 border border-white/10 p-6 sm:p-8 backdrop-blur-xl hover:border-pink-400/30 transition-all">
          <Camera className="w-8 h-8 text-pink-400 mb-4" />

          <h3 className="font-black text-2xl mb-4">
            Image Showcase
          </h3>

          <p className="text-white/70 mb-4">
            Up to 3 Images
          </p>

          <div className="text-3xl sm:text-4xl font-black text-pink-300">
            ₹99
          </div>
        </div>

        <div className="rounded-[28px] bg-white/5 border border-white/10 p-6 sm:p-8 backdrop-blur-xl hover:border-pink-400/30 transition-all">
          <Camera className="w-8 h-8 text-pink-400 mb-4" />

          <h3 className="font-black text-2xl mb-4">
            Video Showcase
          </h3>

          <p className="text-white/70 mb-4">
            1 Video + 2 Images
          </p>

          <div className="text-3xl sm:text-4xl font-black text-pink-300">
            ₹149
          </div>
        </div>

      </div>

      <div className="mt-10 text-pink-300 font-semibold text-base sm:text-lg">
        Only 3 Featured Submissions Accepted Per Day
      </div>

    </div>

  </section>

  {/* PERSONALIZED PAGE */}
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">

    <div className="rounded-[36px] bg-gradient-to-br from-pink-500 to-rose-500 text-white p-8 sm:p-12 lg:p-16">
      <h2 className="text-[30px] sm:text-[44px] lg:text-[60px] font-black leading-[1.05] max-w-4xl mx-auto">
        Create a Beautiful
        <span className="block">
          Personalized Surprise Page
        </span>
      </h2>

      <p className="text-lg sm:text-2xl leading-[2] max-w-4xl">

        A beautiful page designed exclusively for your loved one,
        filled with memories, photos, videos, messages, and
        romantic storytelling.

      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
        <div className="rounded-2xl bg-white/10 border border-white/10 p-5 text-center">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-pink-100">
            <Heart className="h-5 w-5" />
          </div>
          Romantic Storytelling
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/10 p-5 text-center">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-pink-100">
            <Camera className="h-5 w-5" />
          </div>
          Photo Galleries
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/10 p-5 text-center">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-pink-100">
            <Video className="h-5 w-5" />
          </div>
          Videos & Messages
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/10 p-5 text-center">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-pink-100">
            <Music className="h-5 w-5" />
          </div>
          Music Integration
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/10 p-5 text-center">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-pink-100">
            <Mail className="h-5 w-5" />
          </div>
          Love Letters
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/10 p-5 text-center">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-pink-100">
            <Palette className="h-5 w-5" />
          </div>
          Custom Themes
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/10 p-5 text-center">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-pink-100">
            <Smartphone className="h-5 w-5" />
          </div>
          Mobile Friendly
        </div>
        <div className="rounded-2xl bg-white/10 border border-white/10 p-5 text-center">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-pink-100">
            <Share2 className="h-5 w-5" />
          </div>
          Shareable Link
        </div>

      </div>

      <div className="mt-12 flex flex-col items-start gap-3">
        <div className="inline-flex flex-col rounded-[28px] bg-white/10 border border-white/10 px-8 py-6 mt-10">
          <span className="text-sm uppercase tracking-[0.2em]">
            Premium Page
          </span>
          <span className="text-5xl font-black mt-2">
            ₹349
          </span>
          <span className="text-white/70 mt-1">
            $5 International
          </span>
        </div>
      </div>

      <Link
        href="/contact"
        className="mt-10 inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-base font-black text-pink-600 shadow-xl shadow-pink-300/20 transition hover:-translate-y-0.5"
      >
        Start Creating Your Surprise Page
        <ArrowRight className="w-5 h-5" />
      </Link>

    </div>

  </section>

  {/* HOW IT WORKS */}
  <section id="how-it-works" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-20">

    <div className="text-center">

      <h2 className="text-[36px] sm:text-[64px] font-black text-[#09122C] mb-16">
        How It Works
      </h2>

    </div>

    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">

      {[
        "Contact LoveVerse",
        "Share Your Content",
        "We Design Everything",
        "Receive Your Page",
        "Share The Surprise",
      ].map((step, index) => (
        <div
          key={index}
          className="rounded-3xl bg-white border border-pink-100 p-6 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-pink-500 text-white mx-auto flex items-center justify-center font-black mb-4">
            {index + 1}
          </div>

          <p className="font-semibold text-[#09122C]">
            {step}
          </p>
        </div>
      ))}

    </div>

  </section>

  {/* CONTACT CTA */}
  <section className="py-20 text-center bg-white">

    <h2 className="text-[32px] sm:text-[48px] lg:text-[64px] font-black text-[#09122C]">

      Ready To Create Something Beautiful?

    </h2>

    <p className="mt-6 text-[#5f6675] text-lg sm:text-2xl">

      Contact LoveVerse through Gmail or Instagram today.

    </p>

    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

      <a
  href="mailto:loveverse.support@gmail.com?subject=LoveVerse Support Request"
  className="inline-flex items-center gap-2 px-8 h-14 rounded-full bg-[#09122C] text-white font-bold"
>
  <Mail className="w-5 h-5" />
  Gmail
</a>

      <Link
        href="#"
        className="inline-flex items-center justify-center gap-2 px-8 h-14 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold"
      >
        Instagram
      </Link>

    </div>

  </section>

</main>

);
}
