"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { useParams } from "next/navigation";

import {
  Heart,
  Share2,
  ArrowRight,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import FloatingHearts from "@/components/animations/FloatingHearts";

import {
  getQuizResultByShareId
} from "@/services/coupleQuizService";

export default function CoupleQuizResultPage() {

  const params = useParams();

  const shareId =
    params.shareId as string;

  const [loading, setLoading] =
    useState(true);

   
  const [result, setResult] =
    useState<any>(null);

  const fetchResult = async () => {

    try {

      const response = await getQuizResultByShareId(shareId);

      setResult(response);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);
    }
  };

   
  useEffect(() => {
    fetchResult();
  }, []);

  if (loading) {

    return (
      <main className="min-h-screen flex items-center justify-center bg-[#fff7fb]">

        <h1 className="text-3xl font-black text-pink-500">
          Loading...
        </h1>

      </main>
    );
  }

  return (
    <main className="relative overflow-hidden min-h-screen bg-[#fff7fb] text-[#1b1325]">

      <FloatingHearts />
      <Navbar />

      <section className="relative px-4 sm:px-6 lg:px-10 pt-12 pb-24">

        <div className="max-w-5xl mx-auto text-center">

          {/* RESULT CARD */}
          <div className="rounded-[42px] border border-pink-100 bg-white/90 p-6 sm:p-10 shadow-[0_30px_80px_rgba(255,105,180,0.15)]">

            {/* SCORE */}
            <div className="w-40 h-40 sm:w-[220px] sm:h-[220px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center mx-auto mb-8 sm:mb-10">

              <div className="w-36 h-36 sm:w-[180px] sm:h-[180px] rounded-full bg-white flex flex-col items-center justify-center">

                <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-pink-500 fill-pink-500 mb-2 sm:mb-3" />

                <h1 className="text-[36px] sm:text-[58px] font-black bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">

                  {result.compatibilityScore}%

                </h1>

              </div>

            </div>

            {/* TITLE */}
            <h2 className="text-[24px] sm:text-[40px] md:text-[58px] leading-tight tracking-[-2px] font-black mb-4 sm:mb-5">

              {result.resultTitle}

            </h2>

            {/* NAMES */}
            <h3 className="text-[20px] sm:text-[28px] md:text-[40px] font-black mb-5 text-pink-500">

              {result.yourName} ❤️ {result.partnerName}

            </h3>

            {/* MESSAGE */}
            <p className="text-[#6b6575] text-[16px] sm:text-[18px] leading-relaxed max-w-3xl mx-auto mb-8 sm:mb-12 font-medium">

              {result.resultMessage}

            </p>

            {/* IMAGE */}
            <div className="relative overflow-hidden rounded-[28px] border border-pink-100 bg-white shadow-[0_20px_60px_rgba(255,105,180,0.15)] mb-8 sm:mb-12">

              <Image
                src="/game/coupleGame.png"
                alt="Couple Quiz"
                width={800}
                height={500}
                className="w-full max-w-full h-auto object-cover"
              />

            </div>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">

              <Link
                href="/love-games/couple-quiz"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-6 sm:px-10 h-12 sm:h-[70px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black uppercase"
              >

                <Heart className="w-5 h-5 fill-white" />

                Play Again

              </Link>

              <button
                onClick={() =>
                  navigator.share({
                    title:
                      "LoveVerse Couple Quiz 💕",
                    text:
                      "Check our romantic compatibility ❤️",
                    url:
                      window.location.href,
                  })
                }
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-6 sm:px-10 h-12 sm:h-[70px] rounded-full border border-pink-200 bg-white text-[#1b1325] font-black uppercase"
              >

                <Share2 className="w-5 h-5" />

                Share Result

              </button>

            </div>

          </div>

          {/* MORE GAMES */}
          <div className="mt-12">

            <Link
              href="/love-games"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-6 sm:px-12 h-12 sm:h-[74px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black uppercase shadow-[0_20px_60px_rgba(255,105,180,0.25)]"
            >

              Explore More Love Games

              <ArrowRight className="w-5 h-5" />

            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}