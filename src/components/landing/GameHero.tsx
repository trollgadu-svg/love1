
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Heart,
  Sparkles,
  Flame,
} from "lucide-react";

const featuredGames = [
    {
    title: "Love Challenge",
    description:
      "Cute romantic couple challenges  for unforgettable moments.",
    href: "/love-games/love-challenge",
    image:
      "/game/loveChallenge.png",
    icon: Flame,
    tag: "Trending",
    gradient: "from-orange-400 to-pink-500",
  },
  {
    title: "Love Calculator",
    description:
      "Discover romantic compatibility and generate beautiful shareable soulmate results.",
    href: "/love-games/love-calculator",
    image: "/game/loveGame.png",
    icon: Heart,
    tag: "Most Viral",
    gradient: "from-pink-500 to-rose-500",
  },

  {
    title: "Couple Quiz",
    description:
      "Challenge your relationship and discover how deeply you know each other.",
    href: "/love-games/couple-quiz",
    image:"/game/coupleGame.png",
    icon: Sparkles,
    tag: "Couple Favorite",
    gradient: "from-violet-500 to-fuchsia-500",
  },

  
];

const stats = [
  {
    value: "250K+",
    label: "Love Results Generated",
  },
  {
    value: "90K+",
    label: "Couples Shared Results",
  },
  {
    value: "120+",
    label: "Romantic Experiences",
  },
];

export default function LoveGamesHomePage() {
  return (
    <section className="relative overflow-hidden bg-[#070b14] text-white rounded-[28px] sm:rounded-[40px] lg:rounded-[52px] mx-3 sm:mx-6 lg:mx-10 my-12 sm:my-20 lg:my-24">

      {/* BACKGROUND */}
      <div className="absolute inset-0">

        <Image
          src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2000&auto=format&fit=crop"
          alt="LoveVerse Games"
          fill
          sizes="100vw"
          className="object-cover opacity-20"
          priority
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/95 via-[#070b14]/88 to-[#070b14]" />

      </div>

      {/* GLOW */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-500/20 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-500/20 blur-[140px] rounded-full" />

      {/* HERO */}
      <div className="relative px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-28">

        <div className="max-w-[1600px] mx-auto">

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

            {/* LEFT */}
           <div className="text-center lg:text-left">

              {/* BADGE */}
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl text-pink-300 text-[11px] sm:text-xs font-black tracking-[0.2em] uppercase mb-8">

                ♡ Interactive Romantic Experiences

              </div>

              {/* TITLE */}
              <h2 className="text-[36px] sm:text-[70px] lg:text-[92px] xl:text-[120px] leading-[0.88] tracking-[-2px] sm:tracking-[-4px] lg:tracking-[-6px] font-black mb-8">

                Play
                <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                  Love Games
                </span>

              </h2>

              {/* DESCRIPTION */}
              <p className="text-white/70 text-[15px] sm:text-[18px] lg:text-[22px] leading-[2] max-w-2xl font-medium mb-12">

                Discover luxury romantic games, soulmate compatibility
                experiences and emotional couple challenges crafted for
                unforgettable modern love stories.

              </p>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full">

                <Link
                  href="/love-games"
                  className="inline-flex items-center justify-center gap-4 px-11 pr-14 h-[76px] rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 text-white font-black tracking-[0.12em] uppercase shadow-[0_25px_70px_rgba(255,105,180,0.30)]"
                >

                  <div className="absolute inset-0 bg-white/10 " />

                  <Heart className="w-5 h-5 fill-white shrink-0" />

                  <span className="relative whitespace-nowrap">
                    Start Playing
                  </span>

                  <ArrowRight
                    className="relative w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 shrink-0"
                    strokeWidth={2.5}
                  />

                </Link>

                <Link
                  href="/quotes"
                  className="inline-flex items-center justify-center gap-4 px-11 pr-14 h-[76px] rounded-full border border-white/10 bg-white/5 text-white font-black tracking-[0.12em] uppercase"
                >

                  <span className="relative whitespace-nowrap">
                    Explore Romance
                  </span>

                  <ArrowRight
                    className="relative w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 shrink-0"
                    strokeWidth={2.5}
                  />

                </Link>

              </div>

              {/* STATS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-8 mt-12 sm:mt-16">

                {stats.map((item, index) => (
                  <div
  key={index}
  className="rounded-2xl bg-white/5 border border-white/10 p-3 sm:p-0 sm:bg-transparent sm:border-0"
>

                    <h3 className="text-[34px] sm:text-[36px] leading-none font-black bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-3">

                      {item.value}

                    </h3>

                    <p className="text-white/50 text-sm sm:text-base leading-[1.7] font-medium">

                      {item.label}

                    </p>

                  </div>
                ))}

              </div>

            </div>

            {/* RIGHT */}
            <div className="relative">

              <div className="relative overflow-hidden rounded-[42px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_30px_100px_rgba(255,105,180,0.18)]">

                {/* IMAGE */}
                <div className="relative h-[420px] sm:h-[560px] lg:h-[720px] overflow-hidden">

                  <Image
                    src="/game/LoveSection.png"
                    alt="Love Calculator"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/20 to-transparent" />

                {/* FLOATING CARD */}
<div className="hidden lg:block absolute bottom-10 left-10 right-10">
                    <div className="overflow-hidden rounded-[26px] sm:rounded-[34px] border border-white/10 bg-white/10 backdrop-blur-2xl p-4 sm:p-8">

                    <div className="lg:hidden text-center mb-4">
  <p className="text-white/40 text-xs">
    Swipe to explore →
  </p>
</div>
                      <div className="flex items-center gap-3 mb-6">

                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center shadow-lg">

                          <Heart className="w-7 h-7 fill-white text-white" />

                        </div>

                        <div>

                          <p className="text-white text-xl font-black">
                            Love Calculator
                          </p>

                          <p className="text-white/60 text-sm">
                            Viral Compatibility Game
                          </p>

                        </div>

                      </div>

                      <h3 className="text-[34px] sm:text-[36px] lg:text-[52px] leading-[1] tracking-[-3px] font-black mb-5">

                        98%

                      </h3>

                      <p className="text-white/70 text-lg leading-[1.9] font-medium mb-8">

                        Soulmate Energy ❤️
                        Your hearts are deeply connected and emotionally aligned.

                      </p>

                      <Link
                        href="/love-games/love-calculator"
                        className="inline-flex items-center gap-4 pr-4 text-pink-300 font-black text-[15px] tracking-[0.08em] uppercase"
                      >

                        Try Now

                        <ArrowRight
                  className="w-5 h-5"
                        />

                      </Link>

                    </div>

                  </div>

                </div>

              </div>

              {/* DECOR */}
              <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-pink-500/20 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-rose-500/20 blur-3xl" />

            </div>

          </div>

        </div>

      </div>

      {/* FEATURED GAMES */}
      <div className="relative px-4 sm:px-6 lg:px-10 pb-24 sm:pb-32 lg:pb-40">

        <div className="max-w-[1600px] mx-auto">

          {/* HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-8 sm:mb-12 lg:mb-16">

            <div>

              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-pink-300 text-[11px] sm:text-xs font-black tracking-[0.2em] uppercase mb-8">

                ♡ Featured Romantic Experiences

              </div>

              <h3 className="text-[34px] sm:text-[54px] lg:text-[76px] leading-[0.92] tracking-[-4px] font-black mb-6">

                Designed For
                <span className="block text-pink-400">
                  Modern Love Stories
                </span>

              </h3>

            </div>

            <p className="text-white/60 text-sm sm:text-base lg:text-lg leading-[1.9] max-w-xl font-medium">

              Explore immersive romantic experiences crafted to make every
              relationship moment unforgettable.

            </p>

          </div>

          {/* GRID */}
              <div
  className="grid grid-cols-1 lg:grid-cols-3 gap-6"
  style={{
    WebkitOverflowScrolling: "touch",
  }}
>

            {featuredGames.map((game, index) => {
              const Icon = game.icon;

              return (
              <Link
  key={index}
  href={game.href}
  className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#0d1018] shadow-[0_20px_80px_rgba(0,0,0,0.45)] transition-all duration-500 hover:-translate-y-2 hover:border-pink-500/30 hover:shadow-[0_25px_100px_rgba(236,72,153,0.20)] w-full"
>


                 <div className="relative h-[260px] sm:h-[300px] lg:h-[320px] overflow-hidden rounded-t-[32px]">

                 <Image
  src={game.image}
  alt={game.title}
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
  className="object-cover object-center"
/>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>

<div className="p-6 sm:p-7 bg-[#0d1018]">

  <div
    className={`inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r ${game.gradient} text-white text-[10px] font-bold uppercase tracking-[0.15em] mb-4`}
  >
    {game.tag}
  </div>

  <h4 className="text-white text-[24px] font-extrabold leading-tight mb-3">
    {game.title}
  </h4>

  <p className="text-white/60 text-[13px] leading-6 mb-5">
    {game.description}
  </p>

  <div className="inline-flex items-center gap-2 text-pink-400 font-semibold text-sm">
    Play Now
    <ArrowRight className="w-4 h-4" />
  </div>

</div>

                </Link>
              );
            })}

          </div>

        </div>

      </div>
{/* FINAL CTA */}
<div className="hidden lg:block relative px-4 sm:px-6 lg:px-10 pb-28">

        <div className="max-w-[1600px] mx-auto">

          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[38px] lg:rounded-[48px] border border-white/10 bg-gradient-to-r from-pink-500/10 to-rose-500/10 backdrop-blur-2xl px-5 py-10 sm:p-14 lg:p-20">

            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-pink-500/10 blur-[120px] rounded-full" />

            <div className="relative text-center max-w-3xl mx-auto">

             

              <h3 className="text-[28px] sm:text-[46px] lg:text-[72px] leading-[1.05] tracking-[-1px] font-black mb-8">

                Every Relationship
                <span className="block text-pink-400">
                  Deserves Magic
                </span>

              </h3>

              <p className="text-white/70 text-[15px] sm:text-[18px] lg:text-[22px] leading-[2] max-w-3xl mx-auto font-medium mb-12">

                Create unforgettable romantic moments with luxury interactive
                experiences designed for modern couples.

              </p>

              <Link
                href="/love-games/love-calculator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-10 lg:px-12 h-[64px] sm:h-[72px] lg:h-[78px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black tracking-[0.1em] uppercase shadow-[0_20px_60px_rgba(255,105,180,0.25)]"
              >

                <Heart className="w-5 h-5 fill-white" />

                Start Your Love Story

                <ArrowRight
                  className="w-5 h-5"
                  strokeWidth={2.5}
                />

              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}