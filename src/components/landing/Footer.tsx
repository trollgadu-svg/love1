import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import {
  Instagram,
  Mail,
} from "lucide-react";
import FooterNewsletter from "./FooterNewsletter";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#050816] to-[#03050f]">

      {/* TOP DIVIDER */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />

      {/* GLOWS */}
      <div className="absolute top-0 left-[-150px] h-[350px] w-[350px] rounded-full bg-pink-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-[-150px] h-[350px] w-[350px] rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="relative z-10 max-w-[1900px] mx-auto px-4 sm:px-6 lg:px-16 xl:px-24">

        {/* TOP */}
        <div className="py-8 sm:py-12 lg:py-16 border-b border-white/10">

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8 xl:grid-cols-[2fr_1fr_1fr_1.3fr] lg:gap-14 xl:gap-20">

            {/* BRAND */}
            <div className="text-center lg:text-left">

              <div className="flex items-center justify-center lg:justify-start gap-3">

              <SmartImage
        src="/logo.png"
        alt="LoveVerse"
        width={60}
        height={60}
        className="w-[36px] h-[36px] sm:w-[48px] sm:h-[48px] lg:w-[60px] lg:h-[60px] object-contain shrink-0"
      />


                <div>

                  <h3 className="text-white font-black text-xl sm:text-2xl">
                    LoveVerse
                  </h3>

                  <p className="text-pink-300 text-xs uppercase tracking-[0.25em]">
                    Romantic Experiences
                  </p>

                </div>

              </div>

              <p className="mt-3 max-w-[420px] mx-auto lg:mx-0 text-white/60 leading-relaxed text-sm">

                Create unforgettable proposal ideas,
                romantic stories, love quotes and beautiful
                experiences for every love story worth remembering.

              </p>

              {/* SOCIALS */}
              <div className="mt-5 flex justify-center lg:justify-start gap-2">

                <Link
                  href="https://www.instagram.com/myloveverseofficial/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow LoveVerse on Instagram"
                  title="Follow LoveVerse on Instagram"
                  className="h-10 w-10 sm:h-11 sm:w-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-white/70 hover:text-pink-400 hover:border-pink-500/30 transition"
                >
                  <Instagram className="w-5 h-5" />
                </Link>

                <Link
                  href="/contact"
                  aria-label="Contact LoveVerse"
                  title="Contact LoveVerse"
                  className="h-10 w-10 sm:h-11 sm:w-11 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-white/70 hover:text-pink-400 hover:border-pink-500/30 transition"
                >
                  <Mail className="w-5 h-5" />
                </Link>

              </div>

            </div>

            {/* EXPLORE + COMPANY — side by side on mobile */}
            <div className="grid grid-cols-2 gap-6">

              <div className="text-center lg:text-left">

                <h4 className="text-white font-bold text-lg mb-4">
                  Explore
                </h4>

                <div className="flex flex-col gap-3">

                   <Link
                    href="/relationship-advice"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Relationship Advice
                  </Link>

                   <Link
                    href="/love-tools"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Love Tools
                  </Link>
                      
                      <Link
                    href="/love-letters"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Love Letters
                  </Link>
                  
                  <Link
                    href="/proposal-ideas"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Proposal Ideas
                  </Link>

                  <Link
                    href="/quotes/romantic-love-quotes"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Love Quotes
                  </Link>


                  <Link
                    href="/love-stories"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Love Stories
                  </Link>

                </div>

              </div>

              <div className="text-center lg:text-left">

                <h4 className="text-white font-bold text-lg mb-4">
                  Company
                </h4>

                <div className="flex flex-col gap-3">

                  <Link
                    href="/about"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    About Us
                  </Link>

                  <Link
                    href="/company"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Company
                  </Link>

                  <Link
                    href="/authors/loveverse-editorial-team"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Authors
                  </Link>

                  <Link
                    href="/editorial-policy"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Editorial Policy
                  </Link>

                  <Link
                    href="/affiliate-disclosure"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Affiliate Disclosure
                  </Link>

                  <Link
                    href="/contact"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Contact
                  </Link>

                  <Link
                    href="/privacy-policy"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Privacy Policy
                  </Link>

                  <Link
                    href="/terms-and-conditions"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Terms & Conditions
                  </Link>

                  <Link
                    href="/disclaimer"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Disclaimer
                  </Link>

                  <Link
                    href="/faq"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    FAQ
                  </Link>

                  <Link
                    href="/sitemap"
                    className="text-sm text-white/60 hover:text-pink-400 transition"
                  >
                    Sitemap
                  </Link>

                </div>

              </div>

            </div>

            {/* NEWSLETTER */}
            <div className="text-center lg:text-left">

              <h4 className="text-white font-bold text-lg">
                Stay Inspired
              </h4>

              <p className="mt-3 text-white/60 text-sm leading-relaxed">

                Get romantic ideas, proposal inspiration,
                and beautiful love stories.

              </p>

              <FooterNewsletter />

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="py-4 flex flex-col items-center justify-center gap-3 text-center lg:flex-row lg:justify-between lg:text-left">

          <p className="text-white/50 text-xs sm:text-sm">

            © {new Date().getFullYear()} LoveVerse.
            For every love story worth remembering.

          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <Link
              href="/privacy-policy"
              className="text-white/50 text-xs sm:text-sm hover:text-pink-400 transition"
            >
              Privacy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="text-white/50 text-xs sm:text-sm hover:text-pink-400 transition"
            >
              Terms
            </Link>

            <Link
              href="/contact"
              className="text-white/50 text-xs sm:text-sm hover:text-pink-400 transition"
            >
              Contact
            </Link>

            {/* Adsterra Smartlink (monetized offer link). This is a plain
                hyperlink — Adsterra supplies a URL to be used with standard
                anchor tags, NOT a script tag, so it must not go in <head>.
                `rel="noopener noreferrer"` matches the external-link
                convention used for the Instagram link above. */}
            <a
              href="https://www.profitableratecpmnetwork.com/gfk56kjx3?key=eb59f8ccfe551f7d0406a8bf952faf5e"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="text-white/50 text-xs sm:text-sm hover:text-pink-400 transition"
            >
              Featured Offer
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}