"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  Heart,
  Sparkles,
  Send,
  Laugh,
  Flame,
  Stars,
} from "lucide-react";


import API from "@/services/api";

export default function LoveChallengeCreatePage() {

  const router = useRouter();

  const [yourName, setYourName] =
    useState("");

  const [partnerName, setPartnerName] =
    useState("");

  const [question, setQuestion] =
    useState("");

  const [yesText, setYesText] =
    useState("Yes ❤️");

  const [noText, setNoText] =
    useState("No 😒");

  const [loading, setLoading] =
    useState(false);

  const [funnyText, setFunnyText] =
    useState("");

  /*
  ----------------------------------
  FUNNY AI MESSAGES
  ----------------------------------
  */

  const funnyMessages = [

    "Warning: This game causes relationships 💘",

    "99% people click YES eventually 😈",

    "Impossible to escape love ❤️",

    "Certified by LoveVerse AI 🤖",

    "Cute couples only allowed 💕",

    "This game is dangerously romantic 😭",

  ];

  useEffect(() => {

    const interval = setInterval(() => {

      const random =
        funnyMessages[
          Math.floor(
            Math.random() *
            funnyMessages.length
          )
        ];

      setFunnyText(random);

    }, 2500);

    return () =>
      clearInterval(interval);

  }, []);

  /*
  ----------------------------------
  CREATE GAME
  ----------------------------------
  */

  const createGame = async () => {

    if (
      !yourName ||
      !partnerName ||
      !question
    ) return;

    try {

      setLoading(true);

      const response =
        await API.post(
          "/love-challenge/create",
          {
            yourName,
            partnerName,
            question,
            yesText,
            noText,
          }
        );

      router.push(
        `/love-games/love-challenge/${response.data.shareId}`
      );

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);
    }
  };

  return (
    <main className="relative overflow-hidden bg-[#070b14] min-h-screen text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0">

        <Image
          src="/game/loveChallenge.png"
          alt="Background"
          fill
          sizes="100vw"
          className="object-cover opacity-10"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/95 via-[#070b14]/90 to-[#070b14]" />

      </div>

      {/* GLOW */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-pink-500/20 blur-[120px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-rose-500/20 blur-[120px] rounded-full" />

      <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 lg:pt-20 pb-16 sm:pb-24">

        <div className="max-w-7xl mx-auto">

          {/* HERO */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl text-pink-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase mb-8">

              <Flame className="w-4 h-4" />

              Viral Funny Love Challenge

            </div>

            <h1 className="text-[40px] sm:text-[72px] lg:text-[120px] leading-tight tracking-[-4px] font-black mb-6 sm:mb-8">

              Love
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                Challenge
              </span>

            </h1>

            <p className="text-white/70 text-[18px] sm:text-[22px] leading-[2] max-w-3xl mx-auto font-medium">

              Create funny romantic games,
              troll your crush playfully and
              make impossible-to-click NO buttons 😂❤️

            </p>

          </div>

          {/* CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

            {/* LEFT IMAGE */}
            <div className="flex justify-center">

              <div className="relative overflow-hidden rounded-2xl sm:rounded-[34px] border border-white/10 bg-white/5 shadow-[0_20px_80px_rgba(255,105,180,0.12)]">

                <Image
                  src="/game/loveChallenge.png"
                  alt="Love Challenge"
                  width={700}
                  height={700}
                  priority
                  className="w-full max-w-[360px] sm:max-w-[520px] object-cover"
                />

                {/* BADGES */}
                <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-white text-xs font-black uppercase tracking-[0.15em] border border-white/10">

                  <Stars className="w-4 h-4 text-pink-400" />

                  Trending Game

                </div>

                <div className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-pink-500/20 backdrop-blur-xl px-4 py-2 text-pink-100 text-xs font-black uppercase tracking-[0.15em] border border-pink-500/20">

                  <Laugh className="w-4 h-4" />

                  Funny Reactions

                </div>

              </div>

            </div>

            {/* FORM */}
            <div>

              <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 sm:p-10 shadow-[0_30px_80px_rgba(255,105,180,0.12)]">

                {/* GLOW */}
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-pink-500/10 blur-[100px] rounded-full" />

                <div className="relative">

                  {/* AI MESSAGE */}
                  <div className="mb-8">

                    <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-sm font-bold">

                      <Sparkles className="w-4 h-4" />

                      {funnyText}

                    </div>

                  </div>

                  {/* INPUTS */}
                  <div className="space-y-4 mb-8">

                    <input
                      type="text"
                      placeholder="Your Name"
                      value={yourName}
                      onChange={(e) =>
                        setYourName(
                          e.target.value
                        )
                      }
                      className="w-full h-14 sm:h-[72px] rounded-2xl bg-white/10 border border-white/10 px-4 sm:px-6 text-base sm:text-lg text-white placeholder:text-white/40 outline-none focus:border-pink-400 transition-all font-medium"
                    />

                    <input
                      type="text"
                      placeholder="Partner Name"
                      value={partnerName}
                      onChange={(e) =>
                        setPartnerName(
                          e.target.value
                        )
                      }
                      className="w-full h-[72px] rounded-2xl bg-white/10 border border-white/10 px-6 text-white placeholder:text-white/40 outline-none focus:border-pink-400 transition-all text-lg font-medium"
                    />

                    <textarea
                      placeholder="Ask your funny romantic question..."
                      value={question}
                      onChange={(e) =>
                        setQuestion(
                          e.target.value
                        )
                      }
                      rows={4}
                      className="w-full rounded-2xl bg-white/10 border border-white/10 p-4 sm:p-6 text-base sm:text-lg text-white placeholder:text-white/40 outline-none focus:border-pink-400 transition-all font-medium resize-none"
                    />

                    {/* OPTIONS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                      <input
                        type="text"
                        placeholder="YES Option"
                        value={yesText}
                        onChange={(e) =>
                          setYesText(
                            e.target.value
                          )
                        }
                        className="w-full h-14 sm:h-[72px] rounded-2xl bg-pink-500/10 border border-pink-500/20 px-4 sm:px-6 text-base sm:text-lg text-white placeholder:text-white/40 outline-none focus:border-pink-400 transition-all font-medium"
                      />

                      <input
                        type="text"
                        placeholder="NO Option"
                        value={noText}
                        onChange={(e) =>
                          setNoText(
                            e.target.value
                          )
                        }
                        className="w-full h-[72px] rounded-2xl bg-white/10 border border-white/10 px-6 text-white placeholder:text-white/40 outline-none focus:border-pink-400 transition-all text-lg font-medium"
                      />

                    </div>

                  </div>

                  {/* FUNNY FEATURES */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">

                      <h3 className="font-black text-pink-300 mb-2">

                        😂 Funny Reactions

                      </h3>

                      <p className="text-white/60 text-sm leading-[1.8]">

                        Cute emotional reactions
                        when NO is clicked.

                      </p>

                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">

                      <h3 className="font-black text-pink-300 mb-2">

                        😈 Escaping NO Button

                      </h3>

                      <p className="text-white/60 text-sm leading-[1.8]">

                        NO button runs away
                        and becomes impossible.

                      </p>

                    </div>

                  </div>

                  {/* BUTTON */}
                    <button
                    onClick={createGame}
                    disabled={loading}
                    className="group relative w-full h-14 sm:h-[78px] rounded-full overflow-hidden bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-[16px] sm:text-[17px] tracking-[0.12em] uppercase shadow-[0_20px_60px_rgba(255,105,180,0.25)] hover:scale-[1.02] transition-all duration-500"
                  >

                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative flex items-center justify-center gap-3">

                      <Send className="w-5 h-5" />

                      {loading
                        ? "Creating Viral Game..."
                        : "Create Love Challenge"}

                    </div>

                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}