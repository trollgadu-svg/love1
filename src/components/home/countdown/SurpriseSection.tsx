"use client";

import { useEffect, useRef } from "react";
import { useSurpriseContext } from "@/data/surprise/SurpriseProvider";
import CountdownSection from "./CountdownSection";
import type { RevealContent } from "./types/RevealContent";

function SurpriseMusic() {
  const { config } = useSurpriseContext();
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !config.music.enabled || !config.music.src) return;

    audio.volume = config.music.volume;

    if (!config.music.autoplayAfterInteraction) return;

    const play = () => {
      void audio.play().catch(() => undefined);
      window.removeEventListener("pointerdown", play);
      window.removeEventListener("keydown", play);
    };

    window.addEventListener("pointerdown", play, { once: true });
    window.addEventListener("keydown", play, { once: true });

    return () => {
      window.removeEventListener("pointerdown", play);
      window.removeEventListener("keydown", play);
    };
  }, [config.music]);

  if (!config.music.enabled || !config.music.src) return null;

  return (
    <audio
      ref={audioRef}
      src={config.music.src}
      loop={config.music.loop}
      preload="auto"
      aria-hidden="true"
    />
  );
}

export default function SurpriseSection() {
  const { config, targetDate } = useSurpriseContext();

  if (!config.active) return null;

  const memoryCards: RevealContent["memoryCards"] = [
    config.gallery.length > 0
      ? { type: "gallery", label: "Photos", count: config.gallery.length }
      : null,
    config.videos.length > 0
      ? { type: "video", label: "Videos", count: config.videos.length }
      : null,
    config.voiceMessages.length > 0
      ? { type: "voice", label: "Voice", count: config.voiceMessages.length }
      : null,
    config.timeline.length > 0
      ? { type: "timeline", label: "Timeline", count: config.timeline.length }
      : null,
    config.guestWishes.length > 0
      ? { type: "wishes", label: "Wishes", count: config.guestWishes.length }
      : null,
  ].filter(Boolean) as RevealContent["memoryCards"];

  const revealContent: RevealContent = {
    photo: config.cover.image,
    photoAlt: config.hero.revealTitle,
    title: config.hero.revealTitle,
    message: [config.hero.revealDescription],
    signature: config.letter.signature || config.couple.partnerOne || undefined,
    coupleNames: config.couple.partnerTwo
      ? `${config.couple.partnerOne || ""} <3 ${config.couple.partnerTwo}`
      : undefined,
    memoryCards,
    buttons: config.buttons,
    letter: config.letter.enabled
      ? {
          subject: config.letter.title,
          content: config.letter.content,
          signature: config.letter.signature,
          author: config.letter.author,
        }
      : undefined,
  };

  return (
    <>
      <SurpriseMusic />
      <CountdownSection
        targetDate={targetDate || undefined}
        hero={{
          title: config.hero.title,
          subtitle: config.hero.subtitle,
          description: config.hero.description,
          badge: config.hero.badge,
          revealTitle: config.hero.revealTitle,
          revealDescription: config.hero.revealDescription,
          ctaLabel: config.hero.ctaLabel || "View Surprise Countdown",
          ctaHelperText: config.hero.ctaHelperText || "Crafted exclusively for someone special",
        }}
        revealContent={revealContent}
        gallery={config.gallery}
        media={{
          videos: config.videos,
          voiceMessages: config.voiceMessages,
        }}
        timeline={config.timeline}
        wishes={config.guestWishes}
        closingQuote={config.closingQuote}
      />
    </>
  );
}
