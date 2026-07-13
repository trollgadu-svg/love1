"use client";

import React, { useState, useRef, useEffect } from "react";
import { SmartImage } from "@/components/ui/SmartImage";

import {
  Share2,
  Heart,
  Clock3,
  Eye,
  Copy,
} from "lucide-react";

interface Props {
  story: any;
}

export default function StoryContent({
  story,
}: Props) {

  const [showShareMenu, setShowShareMenu] = useState(false);
  const shareRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (!shareRef.current) return;
      if (!shareRef.current.contains(e.target as Node)) {
        setShowShareMenu(false);
      }
    }

    document.addEventListener("click", handleOutside);
    return () => document.removeEventListener("click", handleOutside);
  }, []);

  const sharePayload = {
    title: story?.title || "LoveVerse Story",
    text: story?.excerpt || story?.title || "Read this beautiful story on LoveVerse.",
    url: typeof window !== "undefined" ? window.location.href : "",
  };

  async function handleShareClick() {
    // Try native Web Share API first (mobile friendly)
    if (typeof navigator !== "undefined" && (navigator as any).share) {
      try {
        await (navigator as any).share(sharePayload);
        return;
      } catch (err) {
        // user cancelled or failed — fall back to menu
      }
    }

    setShowShareMenu((s) => !s);
  }

  function copyLink() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(sharePayload.url || "").then(() => {
        setShowShareMenu(false);
        // small visual feedback could be added
      });
    }
  }

  function openInstagram() {
    // Attempt to open native Instagram app via URL scheme; fallback to instagram web
    const urlScheme = `instagram://library?AssetPath=${encodeURIComponent(sharePayload.url)}`;
    const webFallback = "https://www.instagram.com/";
    // Try to open scheme
    window.location.href = urlScheme;
    setTimeout(() => {
      window.open(webFallback, "_blank");
    }, 800);
    setShowShareMenu(false);
  }

  function openWhatsApp() {
    const text = `${sharePayload.title} - ${sharePayload.url}`;
    const wa = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(wa, "_blank");
    setShowShareMenu(false);
  }

  function openTelegram() {
    const text = `${sharePayload.title} - ${sharePayload.url}`;
    const tg = `https://t.me/share/url?url=${encodeURIComponent(sharePayload.url)}&text=${encodeURIComponent(sharePayload.title)}`;
    window.open(tg, "_blank");
    setShowShareMenu(false);
  }

  function openFacebook() {
    const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(sharePayload.url)}`;
    window.open(fb, "_blank");
    setShowShareMenu(false);
  }


  const sections = story.sections || [];

  return (

    <section
  className="
  relative
  overflow-hidden
  bg-[#fff8fb]
  py-10
  sm:py-16
  lg:py-28
"
>

      {/* SMOOTH GLACIER BACKGROUND (SVG blobs for soft curves) */}
      <div className="absolute inset-0 pointer-events-none">

        <svg className="absolute -top-36 -left-36 w-[320px]
h-[320px]
sm:w-[640px]
sm:h-[640px] opacity-80 sm:opacity-70" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0%" stopColor="#e6f7ff" />
              <stop offset="100%" stopColor="#f7f0ff" />
            </linearGradient>
            <filter id="b1" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="60" result="blur" />
            </filter>
          </defs>
          <g filter="url(#b1)">
            <path d="M120 40C220 -20 420 20 480 120C540 220 420 360 300 420C180 480 40 340 60 220C80 100 60 100 120 40Z" fill="url(#g1)" />
          </g>
        </svg>

        <svg className="absolute -bottom-40 -right-28 w-[350px]
h-[350px]
sm:w-[720px]
sm:h-[720px] opacity-75 sm:opacity-60" viewBox="0 0 700 700" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g2" x1="0" x2="1">
              <stop offset="0%" stopColor="#fff1f8" />
              <stop offset="100%" stopColor="#e8f7ff" />
            </linearGradient>
            <filter id="b2" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="70" result="blur" />
            </filter>
          </defs>
          <g filter="url(#b2)">
            <path d="M80 260C40 140 150 40 280 60C420 80 560 200 560 320C560 440 420 560 280 560C140 560 120 420 80 320C40 220 120 380 80 260Z" fill="url(#g2)" />
          </g>
        </svg>

        <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-transparent opacity-30" />

      </div>

      <div className="relative max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10">

        <div className="grid grid-cols-1
lg:grid-cols-[180px_minmax(0,760px)_220px]
gap-4
sm:gap-6justify-center">

          {/* LEFT SIDEBAR */}
          <aside className="hidden lg:block">
            <div className="sticky top-20">
              <div className="rounded-[28px] bg-white/40 backdrop-blur-[22px] p-6 shadow-[0_20px_60px_rgba(99,102,241,0.06)]">

                {/* TITLE */}
                <h3 className="text-[#09122C] text-[22px] sm:text-[26px] leading-none mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Story Journey
                </h3>

                {/* STORY POINTS */}
                <div className="space-y-6">

                  {sections.map(
                    (
                      item: any,
                      index: number
                    ) => (

                      <div key={index} className="flex gap-4 items-start group cursor-pointer">
                        <div className="relative pt-1">
                          <div className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                          {index !== sections.length - 1 && (
                            <div className="absolute top-4 left-[4px] w-[1px] h-12 bg-pink-50/60" />
                          )}
                        </div>

                        <p className="text-[#5f6675] text-[15px] leading-[1.6] group-hover:text-pink-500 transition-colors duration-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                          {item.title}
                        </p>
                      </div>
                    )
                  )}

                </div>

                {/* SHARE */}
                <div className="mt-12 pt-8">

                  <p
                    className="
                      text-[#09122C]
                      text-[18px]
                      mb-5
                    "
                    style={{
                      fontFamily:
                        "'Playfair Display', serif",
                    }}
                  >

                    Share Story

                  </p>

                  <div className="relative" ref={shareRef}>
                    <button onClick={handleShareClick} className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white flex items-center justify-center shadow-[0_12px_40px_rgba(255,105,180,0.14)] hover:scale-105 transition-transform duration-300">
                      <Share2 className="w-4 h-4" />
                    </button>

                    {showShareMenu && (
                      <div className="absolute top-full mt-3 right-0 w-[180px]
sm:w-[220px] bg-white/95 rounded-xl shadow-[0_12px_40px_rgba(17,24,39,0.12)] p-3 z-50">
                        <button onClick={openWhatsApp} className="w-full text-left px-3 py-2 rounded hover:bg-pink-50">WhatsApp</button>
                        <button onClick={openTelegram} className="w-full text-left px-3 py-2 rounded hover:bg-pink-50">Telegram</button>
                        <button onClick={openFacebook} className="w-full text-left px-3 py-2 rounded hover:bg-pink-50">Facebook</button>
                        <button onClick={openInstagram} className="w-full text-left px-3 py-2 rounded hover:bg-pink-50">Instagram</button>
                        <div className="border-t border-pink-50 my-2" />
                        <button onClick={copyLink} className="w-full text-left px-3 py-2 rounded flex items-center gap-2 hover:bg-pink-50"><Copy className="w-4 h-4" /> Copy link</button>
                      </div>
                    )}
                  </div>

                </div>

              </div>

            </div>

          </aside>

          {/* MAIN STORY */}
          <main className="lg:col-span-1">
            <div className="lg:hidden mb-6">

  <button
    onClick={handleShareClick}
    className="
      w-full
      h-12
      rounded-full
      bg-gradient-to-r
      from-pink-500
      to-rose-500
      text-white
      font-semibold
      flex
      items-center
      justify-center
      gap-2
    "
  >
    <Share2 className="w-4 h-4" />
    Share Story
  </button>

</div>
            <div className="py-6 lg:py-12">
              <div className="max-w-[760px]
mx-auto
px-1
sm:px-4">

                {sections.map(
                  (
                    section: any,
                    index: number
                  ) => {

                    const paragraphs =
                      section.content
                        .split("\n")
                        .filter(
                          (
                            paragraph: string
                          ) =>
                            paragraph.trim() !== ""
                        );

                    return (

                      <article
                        key={index}
                        className="mb-16 sm:mb-24 lg:mb-32"
                      >

                        {/* SECTION TITLE */}
                        <h2 className="text-[#09122C] text-[22px]
sm:text-[30px]
lg:text-[48px] leading-[1.05] tracking-[-0.02em] mb-6
sm:mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>
                          {section.title}
                        </h2>

                        {/* FEATURE IMAGE */}
                        {section.image && (

                          <div className="relative h-[220px]
sm:h-[320px]
lg:h-[520px] overflow-hidden rounded-[20px] sm:rounded-[28px] mb-8
sm:mb-14 group">

                            <SmartImage
                              src={section.image}
                              alt={section.title}
                              fill
                              sizes="100vw"
                              className="
                                object-cover
                                group-hover:scale-[1.03]
                                transition-transform
                                duration-[2500ms]
                              "
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-30" />

                          </div>
                        )}

                        {/* STORY CONTENT */}
                        <div className="space-y-10">

                          {paragraphs.map(
                            (
                              paragraph: string,
                              paragraphIndex: number
                            ) => {

                              const cleanParagraph =
                                paragraph.trim();

                              const wordCount =
                                cleanParagraph
                                  .split(" ")
                                  .filter(Boolean).length;

                              /* DIALOGUE */
                              const isDialogue =
                                cleanParagraph.startsWith('"') ||
                                cleanParagraph.startsWith("“");

                              /* SHORT LINE */
                              const isShortLine =
                                wordCount <= 5;

                              /* CINEMATIC MOMENT */
                              const isCinematic =
                                !isDialogue &&
                                wordCount >= 8 &&
                                wordCount <= 16 &&
                                cleanParagraph.length < 120 &&
                                paragraphIndex % 12 === 0;

                              return (

                                <div key={paragraphIndex}>

                                  {/* CINEMATIC MOMENT */}
                                  {isCinematic ? (
                                    <div className="py-6
sm:py-10">
                                      <div className="max-w-3xl">
                                        <div className="h-[2px] w-16 bg-gradient-to-r from-pink-200 to-rose-200 mb-6 rounded" />
                                        <p className="text-[#09122C] text-[18px]
sm:text-[26px]
lg:text-[40px] leading-[1.3]" style={{ fontFamily: "'Playfair Display', serif" }}>
                                          {cleanParagraph}
                                        </p>
                                        <div className="h-[2px] w-16 bg-gradient-to-r from-pink-200 to-rose-200 mt-6 rounded" />
                                      </div>
                                    </div>
                                  ) : isDialogue ? (

                                    /* DIALOGUE */

                                    <div className="py-4">
                                      <blockquote className="max-w-3xl bg-white/40 rounded-r-[20px] py-4 px-4
sm:px-5">
                                        <p className="text-pink-500 italic text-[16px]
sm:text-[22px]
lg:text-[24px] leading-[1.8]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                          {cleanParagraph}
                                        </p>
                                      </blockquote>
                                    </div>

                                  ) : isShortLine ? (

                                    /* SHORT EMOTIONAL LINE */

                                    <div className="py-2">
                                      <p className="text-[#6b7280] text-[15px]
sm:text-[17px] italic leading-[1.8]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                        {cleanParagraph}
                                      </p>
                                    </div>

                                  ) : (

                                    /* NORMAL PARAGRAPH */

                                    <div className="max-w-3xl">
                                      <p className="text-[#374151] text-[14px]
sm:text-[18px]
lg:text-[20px]
leading-[1.9]
sm:leading-[2] tracking-[0.01em] font-normal" style={{ fontFamily: "'Cormorant Garamond', serif", textRendering: "optimizeLegibility" }}>
                                        {cleanParagraph}
                                      </p>
                                    </div>

                                  )}

                                </div>
                              );
                            }
                          )}

                        </div>

                      </article>
                    );
                  }
                )}

              </div>

            </div>

          </main>

          {/* RIGHT SIDEBAR */}
          <aside className="hidden xl:block">

            <div className="sticky top-28">

              <div
                className="
                  rounded-[32px]
                  bg-white/35
                  backdrop-blur-[20px]
                  border
                  border-white/50
                  p-7
                  shadow-[0_10px_40px_rgba(255,105,180,0.04)]
                "
              >

                {/* HEADER */}
                <div className="flex items-center gap-4 mb-7">

                  <div className="w-11 h-11 rounded-full bg-pink-500 text-white flex items-center justify-center">

                    <Heart className="w-4 h-4 fill-white" />

                  </div>

                  <h3
                    className="
                      text-[#09122C]
                      text-[26px]
                    "
                    style={{
                      fontFamily:
                        "'Playfair Display', serif",
                    }}
                  >

                    About Story

                  </h3>

                </div>

                {/* TEXT */}
                <p
                  className="
                    text-[#5f6675]
                    text-[16px]
                    leading-[1.9]
                  "
                  style={{
                    fontFamily:
                      "'Cormorant Garamond', serif",
                  }}
                >

                  A cinematic emotional storytelling
                  experience crafted to make readers
                  feel every scene, silence, and heartbeat
                  deeply.

                </p>

                {/* META */}
                <div className="mt-8 pt-8 border-t border-pink-100/60 space-y-5">

                  <div className="flex items-center gap-4">

                    <Clock3 className="w-5 h-5 text-pink-500" />

                    <span className="text-[#5f6675] text-[15px]">

                      {story.readingTime}

                    </span>

                  </div>

                  <div className="flex items-center gap-4">

                    <Eye className="w-5 h-5 text-pink-500" />

                    <span className="text-[#5f6675] text-[15px]">

                      {story.views} Views

                    </span>

                  </div>

                </div>

              </div>

            </div>

          </aside>

        </div>

      </div>

    </section>
  );
}