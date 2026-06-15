"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import {
  Heart,
  Sparkles,
  Share2,
  ArrowRight,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import FloatingHearts from "@/components/animations/FloatingHearts";
import API from "@/services/api";
export default function LoveResultPage() {

  const params = useParams();

  const shareId = params.shareId;

  const [loading, setLoading] = useState(true);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [result, setResult] = useState<any>(null);

  const fetchResult = async () => {

    try {

      const response = await API.get(`/love-calculator/${shareId}`);

      setResult(response.data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  };

   
  useEffect(() => {
    fetchResult();
  }, []);

  const shareResult = async () => {

    try {

      await navigator.share({
        title: "LoveVerse Love Calculator ❤️",
        text: `Our Love Score is ${result.percentage}% ❤️`,
        url: window.location.href,
      });

    } catch (error) {

      console.log(error);

    }
  };

  if (loading) {

    return (

      <main className="min-h-screen flex items-center justify-center bg-[#fff7fb]">

        <div className="text-center">

          <div className="w-16 h-16 border-4 border-pink-300 border-t-pink-500 rounded-full animate-spin mx-auto mb-6" />

          <h2 className="text-2xl font-bold text-pink-500">
            Loading Love Result...
          </h2>

        </div>

      </main>

    );
  }

  return (
    <main className="relative overflow-hidden min-h-screen bg-[#fff7fb] text-[#1b1325]">

      <FloatingHearts />
      <Navbar />

      {/* BACKGROUND */}
      <div className="absolute inset-0">

        <div className="absolute inset-0 bg-gradient-to-br from-[#fff7fb] via-[#fff0f6] to-[#ffe7f1]" />

        <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-pink-300/30 blur-[130px] rounded-full" />

        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-rose-200/40 blur-[130px] rounded-full" />

      </div>

      <section className="relative px-4 sm:px-6 lg:px-10 pt-12 pb-24">

        <div className="max-w-5xl mx-auto text-center">

          {/* TOP BADGE */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-100 border border-pink-200 text-pink-600 text-xs sm:text-sm font-black tracking-[0.2em] uppercase mb-10">

            ♡ LoveVerse Compatibility Result

          </div>

          {/* MAIN CARD */}
          <div className="relative overflow-hidden rounded-[42px] border border-pink-100 bg-white/90 backdrop-blur-2xl shadow-[0_30px_80px_rgba(255,105,180,0.15)] p-6 sm:p-10">

            {/* GLOW */}
            <div className="absolute top-0 right-0 w-[320px] h-[320px] bg-pink-300/20 blur-[120px] rounded-full" />

            {/* HEART SCORE */}
            <div className="relative flex flex-col items-center">

              <div className="relative mb-10">

                <div className="w-44 h-44 sm:w-[240px] sm:h-[240px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center shadow-[0_30px_80px_rgba(255,105,180,0.35)] mb-4 sm:mb-10">

                  <div className="w-36 h-36 sm:w-[200px] sm:h-[200px] rounded-full bg-white flex flex-col items-center justify-center">

                    <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-pink-500 fill-pink-500 mb-2 sm:mb-3" />

                    <h1 className="text-[36px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">

                      {result?.percentage}%

                    </h1>

                  </div>

                </div>

              </div>

              {/* NAMES */}
              <h2 className="text-[20px] sm:text-[34px] md:text-[48px] leading-tight tracking-[-1px] font-black mb-4 sm:mb-5 text-[#1b1325]">

                {result?.yourName} ❤️ {result?.partnerName}

              </h2>

              {/* MESSAGE */}
              <p className="text-[#6b6575] text-[16px] sm:text-[18px] leading-relaxed max-w-3xl mx-auto mb-8 sm:mb-12 font-medium">

                {result?.message}

              </p>

              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-2xl sm:rounded-[34px] border border-pink-100 bg-white shadow-[0_20px_60px_rgba(255,105,180,0.15)] mb-8 sm:mb-12">

                <Image
                  src="/game/loveGame.png"
                  alt="Love Game"
                  width={800}
                  height={500}
                  className="w-full max-w-full h-auto object-cover"
                />

              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">

                {/* PLAY AGAIN */}
                <Link
                  href="/love-games/love-calculator"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-6 sm:px-10 h-12 sm:h-[70px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_50px_rgba(255,105,180,0.25)] hover:scale-[1.03] transition-all duration-300"
                >

                  <Heart className="w-5 h-5 fill-white" />

                  Play Again

                </Link>

                {/* SHARE */}
                <button
                  onClick={shareResult}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-6 sm:px-10 h-12 sm:h-[70px] rounded-full border border-pink-200 bg-white text-[#1b1325] font-black tracking-[0.08em] uppercase hover:bg-pink-50 transition-all duration-300"
                >

                  <Share2 className="w-5 h-5" />

                  Share Result

                </button>

              </div>

            </div>

          </div>

          {/* PLAY LOVE GAMES SECTION */}
          <div className="mt-20">

            <div className="relative overflow-hidden rounded-[42px] border border-pink-100 bg-white/80 backdrop-blur-2xl shadow-[0_25px_70px_rgba(255,105,180,0.12)] p-8 sm:p-12">

              <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-pink-300/20 blur-[100px] rounded-full" />

              <div className="relative">

                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center mx-auto mb-8 shadow-[0_20px_50px_rgba(255,105,180,0.3)]">

                  <Sparkles className="w-9 h-9 text-white" />

                </div>

                <h2 className="text-[38px] sm:text-[52px] leading-[1.1] tracking-[-3px] font-black text-[#1b1325] mb-6">

                  Wanna Play More
                  <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                    Love Games?
                  </span>

                </h2>

                <p className="text-[#6b6575] text-[18px] sm:text-[22px] leading-[2] max-w-3xl mx-auto mb-12 font-medium">

                  Explore romantic couple games, fun compatibility
                  challenges, relationship quizzes and unforgettable
                  love experiences only on LoveVerse.

                </p>

                {/* PLAY BUTTON */}
                <Link
                  href="/love-games"
                  className="inline-flex items-center justify-center gap-3 px-12 h-[74px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(255,105,180,0.25)] hover:scale-[1.03] transition-all duration-300"
                >

                  Explore Love Games

                  <ArrowRight className="w-5 h-5" />

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}