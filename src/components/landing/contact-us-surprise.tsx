"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Heart,
  Gift,
  Sparkles,
  PartyPopper,
  Mail,
  Check,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";

const surpriseTypes = [
  {
    title: "Proposal Surprise",
    description:
      "Create an unforgettable proposal page with your love story, heartfelt vows, and cinematic presentation.",
    image:
      "https://images.unsplash.com/photo-1542286777-b6499aa99a0a?q=80&w=1600&auto=format&fit=crop",
    tag: "Most Romantic",
    gradient: "from-pink-500 to-rose-500",
    icon: Heart,
  },
  {
    title: "Birthday Wishes",
    description:
      "Celebrate with premium birthday messages, elegant visuals, and a surprise display for someone special.",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1600&auto=format&fit=crop",
    tag: "Trending",
    gradient: "from-violet-500 to-fuchsia-500",
    icon: Gift,
  },
  {
    title: "Anniversary Wishes",
    description:
      "Honor your milestone with a luxury anniversary page that captures your journey and shared memories.",
    image:
      "https://images.unsplash.com/photo-1529519195486-16945f0fb37f?q=80&w=1600&auto=format&fit=crop",
    tag: "Luxury Love",
    gradient: "from-orange-400 to-pink-500",
    icon: PartyPopper,
  },
];

const steps = [
  "Send your message or surprise idea",
  "LoveVerse designs your luxury page",
  "We publish it beautifully on our website",
  "Share it with your loved one forever",
];

export default function ContactSurprisePage() {
  return (
    <main className="relative overflow-hidden bg-[#fff8fb] min-h-screen">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[420px] h-[420px] bg-pink-200/35 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-rose-200/35 blur-[140px] rounded-full" />
      </div>

      <section className="relative px-4 sm:px-6 lg:px-10 pt-20 pb-24">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-[11px] sm:text-xs font-black tracking-[0.2em] uppercase shadow-sm mb-8 mx-auto lg:mx-0">
                <Sparkles className="w-4 h-4" />
                Featured On LoveVerse
              </div>

              <h1
                className="mx-auto max-w-[340px] sm:max-w-[600px] lg:max-w-none text-center lg:text-left text-[40px] sm:text-[56px] md:text-[72px] lg:text-[92px] xl:text-[108px] leading-[0.95] tracking-[-2px] font-black text-[#09122C] mb-8"
              >
                Surprise
                <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                  Someone Beautifully
                </span>
              </h1>

              <p
                className="mx-auto lg:mx-0 max-w-[360px] sm:max-w-xl text-center lg:text-left text-[#5d6472] text-base sm:text-lg md:text-xl leading-8 font-medium mb-10"
              >
                Send your romantic wishes, birthday messages, anniversary stories, or proposal ideas — LoveVerse will transform them into a luxury cinematic experience crafted to delight and inspire.
              </p>

              <div className="space-y-4 mb-10 max-w-[420px] mx-auto lg:mx-0">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-start gap-4 justify-start text-left">
                    <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-rose-500 shadow-lg shrink-0">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-[#09122C] text-base sm:text-[18px] font-semibold leading-7">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="flex flex-col gap-4 items-center sm:flex-row sm:justify-center lg:justify-start"
              >
                <a
                  href="mailto:loveverse.support@gmail.com"
                  className="group inline-flex w-full max-w-[340px] sm:w-auto items-center justify-center gap-3 px-8 sm:px-12 h-[64px] rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 text-white font-black tracking-[0.12em] uppercase shadow-[0_25px_80px_rgba(255,105,180,0.28)] hover:scale-[1.03] transition-all duration-300"
                >
                  <Mail className="w-5 h-5" />
                  Contact Through Email
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                </a>

                <a
                  href="https://www.instagram.com/myloveverseofficial/"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex w-full max-w-[340px] sm:w-auto items-center justify-center gap-3 px-8 sm:px-12 h-[64px] rounded-full border border-pink-100 bg-white text-[#09122C] font-black tracking-[0.12em] uppercase hover:bg-pink-50 transition-all duration-300 shadow-sm"
                >
                  <FaInstagram className="w-5 h-5" />
                  Instagram DM
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[700px]">
              <div className="relative overflow-hidden rounded-[40px] shadow-[0_30px_120px_rgba(255,105,180,0.18)]">
                <div className="relative h-[320px] sm:h-[420px] md:h-[520px] lg:h-[600px] xl:h-[680px] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1600&auto=format&fit=crop"
                    alt="Romantic surprise on LoveVerse"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09122C]/92 via-[#09122C]/20 to-transparent" />

                  <div className="absolute left-4 right-4 bottom-4 sm:left-8 sm:right-8 sm:bottom-8">
                    <div className="overflow-hidden rounded-[32px] border border-white/15 bg-white/10 backdrop-blur-2xl p-6 sm:p-8">
                      <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-pink-500/20 border border-pink-300/20 text-pink-200 text-[11px] font-black tracking-[0.16em] uppercase mb-4">
                        ❤️ Public Love Stories
                      </div>
                      <h2 className="text-white text-3xl sm:text-[38px] leading-tight tracking-[-1px] font-black mb-4">
                        Your Story Deserves To Be Seen
                      </h2>
                      <p className="text-white/80 text-base sm:text-lg leading-7 font-medium mb-6">
                        LoveVerse turns your emotional words into unforgettable public surprise pages designed beautifully for your special person.
                      </p>
                      <Link href="/proposal-ideas" className="inline-flex items-center gap-2 text-pink-300 font-black text-sm tracking-[0.1em] uppercase">
                        Explore Romantic Pages
                        <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-pink-500/20 blur-3xl" />
              <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-rose-500/20 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-4 sm:px-6 lg:px-10 pb-28">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-[11px] sm:text-xs font-black tracking-[0.2em] uppercase shadow-sm mb-6">
              ♡ Popular Romantic Experiences
            </div>
            <h2 className="text-[36px] sm:text-[48px] md:text-[62px] leading-[0.92] tracking-[-2px] font-black text-[#09122C] mb-5">
              Moments Published
              <span className="block text-pink-500">On LoveVerse</span>
            </h2>
            <p className="text-[#5d6472] text-base sm:text-lg leading-8 font-medium">
              Romantic stories, public wishes and unforgettable memories crafted beautifully for couples around the world.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {surpriseTypes.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-[32px] bg-white border border-pink-100/70 shadow-[0_20px_60px_rgba(255,105,180,0.08)] hover:shadow-[0_30px_90px_rgba(255,105,180,0.14)] transition-all duration-700 hover:-translate-y-1"
                >
                  <div className="relative h-[420px] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-[1400ms]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09122C]/95 via-[#09122C]/35 to-transparent" />
                    <div className="absolute top-5 left-5">
                      <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${item.gradient} text-white text-[10px] sm:text-[11px] font-black tracking-[0.15em] uppercase shadow-lg`}>
                        {item.tag}
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <div className={`w-14 h-14 rounded-3xl bg-gradient-to-r ${item.gradient} flex items-center justify-center shadow-xl mb-5`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-white text-[30px] sm:text-[34px] leading-[1.02] tracking-[-1.5px] font-black mb-4">
                        {item.title}
                      </h3>
                      <p className="text-white/80 text-sm sm:text-[15px] leading-7 font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}