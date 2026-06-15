"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import {

  Heart,
  Laugh,
  PartyPopper,
  Sparkles,
  ShieldAlert,
  Flame,
  Ghost,
  BadgeAlert,
  HeartHandshake,

} from "lucide-react";

import Navbar from "@/components/layout/Navbar";

import {

  getLoveChallenge,
  yesClick,
  noClick,

} from "@/services/loveChallengeService";

export default function LoveChallengeGamePage() {

  const params = useParams();

  const shareId =
    params.shareId as string;

   
  const [game, setGame] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const [noCount, setNoCount] =
    useState(0);

  const [yesScale, setYesScale] =
    useState(1);

  const [reaction, setReaction] =
    useState("");

  const [gameCompleted, setGameCompleted] =
    useState(false);

  const [shake, setShake] =
    useState(false);

  const [noPosition, setNoPosition] =
    useState({
      top: 0,
      left: 0,
    });

  /*
  -----------------------------------
  FETCH GAME
  -----------------------------------
  */

  const fetchGame = async () => {

    try {

      const response = await getLoveChallenge(shareId);

      setGame(response);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);
    }
  };

   
  useEffect(() => {
    fetchGame();
  }, []);

  /*
  -----------------------------------
  REACTIONS
  -----------------------------------
  */

 const reactions = [

  "Really sure about NO? 👀",

  "That button feels illegal 😭",

  "Love detector says WRONG ❌",

  "Hmm... try again 😂",

  "NO button getting nervous 😳",

  "Why are you chasing NO 😭",

  "This challenge is unbeatable 😈",

  "Okay stop pressing NO now 😂",

];

  /*
  -----------------------------------
  NO CLICK
  -----------------------------------
  */

 const handleNo = async () => {

  try {

    await noClick(shareId);

  } catch (error) {

    console.error(error);
  }

  const next = noCount + 1;

  setNoCount(next);

  setReaction(

    reactions[
      Math.min(
        next - 1,
        reactions.length - 1
      )
    ]

  );

  /*
  YES BUTTON GROWS
  */

  setYesScale((prev) =>
    Math.min(prev + 0.12, 2)
  );

  /*
  SHAKE EFFECT
  */

  setShake(true);

  setTimeout(() => {

    setShake(false);

  }, 300);

  /*
  MOVE NO BUTTON
  */

  setNoPosition({

    top:
      Math.random() * 120 - 60,

    left:
      Math.random() * 160 - 80,

  });
};

  /*
  -----------------------------------
  YES CLICK
  -----------------------------------
  */

  const handleYes = async () => {

    try {

      await yesClick(shareId);

    } catch (error) {

      console.error(error);
    }

    setGameCompleted(true);
  };

  /*
  -----------------------------------
  LOADING
  -----------------------------------
  */

  if (loading) {

    return (

      <main className="min-h-screen bg-[#070b14] flex items-center justify-center text-white">

        <div className="text-center">

          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-6" />

          <h1 className="text-4xl font-black">

            Loading Love Trap...

          </h1>

        </div>

      </main>
    );
  }

  /*
  -----------------------------------
  SUCCESS SCREEN
  -----------------------------------
  */

  if (gameCompleted) {

    return (

      <main className="relative overflow-hidden min-h-screen bg-[#070b14] text-white">

        {/* GLOW */}
        <div className="absolute -top-16 -left-16 w-56 h-56 sm:w-[500px] sm:h-[500px] bg-pink-500/30 blur-[140px] rounded-full pointer-events-none" />

        <div className="absolute -bottom-16 -right-16 w-56 h-56 sm:w-[500px] sm:h-[500px] bg-rose-500/30 blur-[140px] rounded-full pointer-events-none" />

        <Navbar />

        <section className="relative flex items-center justify-center min-h-screen px-4">

          <div className="max-w-4xl mx-auto text-center">

            {/* HEART */}
            <div className="mb-8 flex justify-center">

              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center shadow-[0_20px_80px_rgba(255,0,100,0.45)] animate-pulse">

                <HeartHandshake className="w-16 h-16 sm:w-20 sm:h-20 text-white" />

              </div>

            </div>

            <h1 className="text-[32px] sm:text-[70px] leading-tight tracking-[-4px] font-black mb-6 sm:mb-8">

              SHE SAID
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">

                YES ❤️

              </span>

            </h1>

            <p className="text-white/70 text-[16px] sm:text-[22px] leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-12">

              {game.partnerName} accepted {game.yourName}’s challenge 😭💕

            </p>

            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 font-black uppercase tracking-[0.12em]">

              <PartyPopper className="w-5 h-5" />

              LOVE MISSION COMPLETE

            </div>

          </div>

        </section>

      </main>
    );
  }

  return (

    <main className="relative overflow-hidden min-h-screen bg-[#070b14] text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-[-200px] left-[-120px] w-[500px] h-[500px] bg-pink-500/20 blur-[140px] rounded-full" />

        <div className="absolute bottom-[-200px] right-[-120px] w-[500px] h-[500px] bg-rose-500/20 blur-[140px] rounded-full" />

      </div>

      <Navbar />

      <section className="relative px-4 sm:px-6 lg:px-10 pt-10 pb-24">

        <div className="max-w-7xl mx-auto">

          {/* TOP BADGE */}
          <div className="flex justify-center mb-12">

            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-pink-300 text-sm font-black tracking-[0.18em] uppercase">

              <Laugh className="w-4 h-4" />

              Viral Funny Couple Challenge

            </div>

          </div>

          {/* MAIN GAME CARD */}
          <div className={`relative overflow-hidden rounded-[42px] border border-white/10 bg-white/5 backdrop-blur-2xl transition-all duration-300 ${shake
            ? "scale-[1.01]"
            : ""
            }`}>

            {/* INNER GLOW */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-pink-500/10 blur-[140px] rounded-full" />

            <div className="relative w-full flex flex-col items-center justify-center text-center px-4 sm:px-10 py-12 sm:py-16">

              {/* ICON */}
              <div className="mb-6">

                <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center shadow-[0_20px_80px_rgba(255,0,100,0.4)] animate-pulse">

                  <Flame className="w-12 h-12 sm:w-14 sm:h-14 text-white" />

                </div>

              </div>

              {/* TITLE */}
              <div className="mb-8 px-2 sm:px-0">

                <h2 className="text-pink-300 text-xs sm:text-sm font-black uppercase tracking-[0.18em] mb-3">

                  Dangerous Love Challenge

                </h2>

                <h1 className="text-[22px] sm:text-[36px] md:text-[48px] leading-tight tracking-[-1px] font-black max-w-4xl mx-auto">

                  {game.question}

                </h1>

              </div>

              {/* USERS */}
              <div className="flex items-center gap-3 flex-wrap justify-center mb-8">

                <div className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 font-black text-sm sm:text-lg">

                  {game.yourName}

                </div>

                <Heart className="w-5 h-5 text-pink-500 fill-pink-500 animate-pulse" />

                <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white font-black text-sm sm:text-lg">

                  {game.partnerName}

                </div>

              </div>

              {/* REACTION */}
              <div className="min-h-[60px] mb-8">

                {reaction && (

                  <div className="inline-flex items-center gap-3 px-7 py-4 rounded-3xl bg-gradient-to-r from-pink-500/10 to-rose-500/10 border border-pink-500/20 text-pink-300 text-xl font-black">

                    <BadgeAlert className="w-5 h-5" />

                    {reaction}

                  </div>

                )}

              </div>

              {/* BUTTON AREA */}
<div className="relative w-full max-w-3xl sm:max-w-5xl h-auto sm:h-[420px] flex items-center justify-center overflow-hidden rounded-[28px] border border-white/10 bg-[#0b1020] p-6 sm:p-0">

  {/* CENTER CONTAINER */}
  <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 w-full">

    {/* YES BUTTON */}
    <button
      onClick={handleYes}
      style={{
        transform: `scale(${yesScale})`,
      }}
      className="relative z-10 transition-all duration-300 w-full sm:w-auto"
    >

      <div className="relative overflow-hidden rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 shadow-[0_20px_60px_rgba(255,0,120,0.35)]">

        <div className="relative px-6 sm:px-10 py-3 sm:py-5 flex items-center gap-3 sm:gap-4 justify-center">

          <Heart className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-white animate-pulse" />

          <span className="text-[18px] sm:text-[28px] font-black text-white tracking-[-1px]">

            {game.yesText}

          </span>

          <Heart className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-white animate-pulse" />

        </div>

      </div>

    </button>

    {/* NO BUTTON */}
    <button
      onClick={handleNo}
      onMouseEnter={
        noCount >= 3
          ? handleNo
          : undefined
      }
      style={{
        transform: `translate(${noPosition.left}px, ${noPosition.top}px)`,
      }}
      className="relative z-20 transition-all duration-300 w-full sm:w-auto"
    >

      <div className="px-5 py-3 rounded-full bg-white border border-white/10 shadow-[0_10px_40px_rgba(255,255,255,0.08)] hover:scale-110 flex items-center justify-center">

        <span className="text-[#09122C] text-base sm:text-xl font-black">

          {game.noText}

        </span>

      </div>

    </button>

  </div>

  {/* REACTION TEXT */}
  {reaction && (

    <div className="absolute bottom-8 left-1/2 -translate-x-1/2">

      <div className="px-6 py-3 rounded-full bg-pink-500/10 border border-pink-500/20 backdrop-blur-xl">

        <p className="text-pink-300 text-lg font-black tracking-wide">

          {reaction}

        </p>

      </div>

    </div>

  )}

</div>

              {/* LEVEL */}
              <div className="mt-12 flex items-center gap-3 text-white/60 text-sm font-black uppercase tracking-[0.15em]">

                <ShieldAlert className="w-4 h-4" />

                NO Escape Level:
                {" "}
                {noCount}/8

              </div>

              {/* FINAL WARNING */}
              {noCount >= 5 && (

                <div className="mt-8">

                  <div className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 font-black text-lg">

                    <Ghost className="w-5 h-5" />

                    You can't catch NO anymore 😂

                  </div>

                </div>

              )}

            </div>

          </div>

        </div>
        

      </section>

    </main>
  );
}