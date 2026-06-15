"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FloatingHearts from "@/components/animations/FloatingHearts";

const games = [

   {
    title: "Love Challenge",
    description:
      "Discover how well you truly know your partner with emotional relationship questions.",
    href: "/love-games/love-challenge",
    image: "/game/loveChallenge.png",
    tag: "Viral Romantic Game",
    gradient: "from-pink-500 to-rose-500",
  },

  {
    title: "Love Calculator",
    description:
      "Calculate romantic compatibility, generate shareable love results and discover your soulmate energy.",
    href: "/love-games/love-calculator",
    image: "/game/loveGame.png",
    tag: "Viral Romantic Game",
    gradient: "from-pink-500 to-rose-500",
  },

  {
    title: "Couple Quiz",
    description:
      "Discover how well you truly know your partner with emotional relationship questions.",
    href: "/love-games/couple-quiz",
    image: "/game/coupleGame.png",
    tag: "Couple Favorite",
    gradient: "from-violet-500 to-fuchsia-500",
  },

  {
    title: "Truth Or Dare",
    description:
      "Cute, romantic and emotional truth or dare questions designed for couples.",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1600&auto=format&fit=crop",
    tag: "Coming Soon",
    gradient: "from-orange-400 to-pink-500",
  },
];

export default function LoveGamesPage() {
  return (
    <main className="relative overflow-hidden bg-[#fff9fb] min-h-screen">

      {/* BACKGROUND */}
      <div className="absolute -top-16 -left-10 w-64 h-64 sm:top-0 sm:left-0 sm:w-[500px] sm:h-[500px] bg-pink-200/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-16 -right-10 w-64 h-64 sm:bottom-0 sm:right-0 sm:w-[500px] sm:h-[500px] bg-rose-200/20 blur-[140px] rounded-full pointer-events-none" />

      <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 lg:pt-20 pb-16 sm:pb-24">
        <div className="max-w-[1600px] mx-auto">

          {/* HERO */}
          <div className="text-center max-w-7xl mx-auto mb-12 sm:mb-20">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-xs sm:text-sm font-black uppercase tracking-[0.16em] shadow-sm mb-6 sm:mb-8">
              ♡ Romantic Interactive Games
            </div>

            <h1 className="text-[20px] sm:text-[52px] lg:text-[60px] leading-tight tracking-[-2px] font-black text-[#09122C] mb-6 sm:mb-8">

              Play Beautiful
              <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                Love Games
              </span>

            </h1>

            <p className="text-[15px] sm:text-[18px] leading-relaxed text-[#5b6275] max-w-6xl mx-auto font-medium">

              Discover romantic compatibility games, couple quizzes,
              emotional challenges and interactive relationship experiences
              crafted for modern love stories.

            </p>

          </div>

          {/* GAMES GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">

            {games.map((game, index) => (
              <Link
                key={index}
                href={game.href}
                className="group relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-white border border-pink-100/80 shadow-[0_20px_60px_rgba(255,105,180,0.08)] hover:shadow-[0_30px_90px_rgba(255,105,180,0.16)] transition-all duration-700 hover:-translate-y-2"
              >

                {/* IMAGE */}
                <div className="relative h-64 sm:h-[340px] md:h-[420px] overflow-hidden">

                 <Image
  src={game.image}
  alt={game.title}
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="object-cover"
/>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#09122C]/90 via-[#09122C]/25 to-transparent" />

                  {/* TAG */}
                  <div className="absolute top-4 left-4">

                    <div className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${game.gradient} text-white text-[10px] sm:text-[11px] font-black tracking-[0.12em] uppercase shadow-lg`}>

                      {game.tag}

                    </div>

                  </div>

                  {/* CONTENT */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">

                    <h2 className="text-white text-[24px] sm:text-[32px] md:text-[38px] leading-tight tracking-[-1px] font-black mb-3 sm:mb-4">

                      {game.title}

                    </h2>

                    <p className="text-white/80 text-[14px] sm:text-[15px] md:text-[16px] leading-relaxed font-medium mb-4 sm:mb-6">

                      {game.description}

                    </p>

                    <div className="inline-flex items-center gap-2 sm:gap-3 text-white font-black text-[15px]">

                      Explore Game

                      <ArrowRight
                        className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300"
                        strokeWidth={2.5}
                      />

                    </div>

                  </div>

                </div>

              </Link>
            ))}

          </div>

        </div>
      </section>
    </main>
  );
}