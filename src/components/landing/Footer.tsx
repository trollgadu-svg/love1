"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  Users,
  Mail,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#050816] to-[#03050f]">

      {/* TOP DIVIDER */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />

      {/* GLOWS */}
      <div className="absolute top-0 left-[-150px] h-[350px] w-[350px] rounded-full bg-pink-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-[-150px] h-[350px] w-[350px] rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="relative z-10 max-w-[1900px] mx-auto px-6 lg:px-16 xl:px-24">

        {/* TOP */}
        <div className="py-12 sm:py-16 border-b border-white/10">

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 xl:grid-cols-[2.2fr_1fr_1fr_1.5fr] lg:gap-20 xl:gap-28">

            {/* BRAND */}
            <div className="text-center lg:text-left">

              <div className="flex items-center justify-center lg:justify-start gap-3">

              <Image
        src="/Favicon.png"
        alt="LoveVerse"
        width={70}
        height={70}
        className="w-[40px] h-[40px] sm:w-[56px] sm:h-[56px] lg:w-[66px] lg:h-[66px] object-contain shrink-0"
      />


                <div>

                  <h3 className="text-white font-black text-2xl">
                    LoveVerse
                  </h3>

                  <p className="text-pink-300 text-xs uppercase tracking-[0.25em]">
                    Romantic Experiences
                  </p>

                </div>

              </div>

              <p className="mt-4 max-w-[460px] mx-auto lg:mx-0 text-white/60 leading-relaxed text-[14px] sm:text-[15px] lg:text-[16px]">

                Create unforgettable proposal ideas,
                romantic stories, love quotes and beautiful
                experiences for every love story worth remembering.

              </p>

              {/* SOCIALS */}
              <div className="mt-8 flex justify-center lg:justify-start gap-3">

                <Link
                  href="#"
                  className="h-11 w-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-white/70 hover:text-pink-400 hover:border-pink-500/30 transition"
                >
                  <Camera className="w-5 h-5" />
                </Link>

                <Link
                  href="#"
                  className="h-11 w-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-white/70 hover:text-pink-400 hover:border-pink-500/30 transition"
                >
                  <Users className="w-5 h-5" />
                </Link>

                <Link
                  href="/contact"
                  className="h-11 w-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-white/70 hover:text-pink-400 hover:border-pink-500/30 transition"
                >
                  <Mail className="w-5 h-5" />
                </Link>

              </div>

            </div>

         {/* EXPLORE */}
<div className="text-center lg:text-left">

  <h4 className="text-white font-black text-xl mb-6">
    Explore
  </h4>

  <div className="flex flex-col gap-4">

    <Link
      href="/proposal-ideas"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      Proposal Ideas
    </Link>

    <Link
      href="/love-quotes"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      Love Quotes
    </Link>

    <Link
      href="/love-games"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      Love Games
    </Link>

    <Link
      href="/love-stories"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      Love Stories
    </Link>

  </div>

</div>

{/* COMPANY */}
<div className="text-center lg:text-left">

  <h4 className="text-white font-black text-xl mb-6">
    Company
  </h4>

  <div className="flex flex-col gap-4">

    <Link
      href="/about"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      About Us
    </Link>

    <Link
      href="/contact"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      Contact
    </Link>

    <Link
      href="/privacy-policy"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      Privacy Policy
    </Link>

    <Link
      href="/terms-and-conditions"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      Terms & Conditions
    </Link>

    <Link
      href="/disclaimer"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      Disclaimer
    </Link>

    <Link
      href="/faq"
      className="text-white/60 hover:text-pink-400 transition duration-300"
    >
      FAQ
    </Link>

  </div>

</div>

            {/* NEWSLETTER */}
            <div className="text-center lg:text-left">

              <h4 className="text-white font-black text-lg">
                Stay Inspired
              </h4>

              <p className="mt-4 text-white/60 text-sm leading-relaxed">

                Get romantic ideas, proposal inspiration,
                and beautiful love stories.

              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 overflow-hidden rounded-full border border-white/10 bg-white/5 backdrop-blur-xl max-w-[340px] w-full mx-auto sm:max-w-[480px] lg:mx-0 px-2 py-2">

                <input
                  type="email"
                  placeholder="Your Email"
                  className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white outline-none placeholder:text-white/40"
                />

                <button
                  className="h-12 w-12 flex-shrink-0 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white"
                >
                  <ArrowRight className="w-5 h-5 text-white" />
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="py-6 flex flex-col items-center justify-center gap-4 text-center lg:flex-row lg:justify-between lg:text-left">

          <p className="text-white/50 text-sm">

            © {new Date().getFullYear()} LoveVerse.
            For every love story worth remembering.

          </p>

          <div className="flex flex-wrap justify-center gap-5">

            <Link
              href="/privacy-policy"
              className="text-white/50 text-sm hover:text-pink-400 transition"
            >
              Privacy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="text-white/50 text-sm hover:text-pink-400 transition"
            >
              Terms
            </Link>

            <Link
              href="/contact"
              className="text-white/50 text-sm hover:text-pink-400 transition"
            >
              Contact
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}