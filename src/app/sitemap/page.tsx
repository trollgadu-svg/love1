import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react"
import { getSEOTitle } from '@/lib/seo-utils';;

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "LoveVerse Sitemap | All Pages & Resources – All Pages & Resources | LoveVerse",
  description:
    "Browse all major LoveVerse pages including relationship advice, proposal ideas, love quotes, romantic stories, games, and legal pages.",
  alternates: {
    canonical: "https://www.myloveverse.com/sitemap",
  },
  openGraph: {
    title: "LoveVerse Sitemap | All Pages & Resources",
    description:
      "Browse all major LoveVerse pages including relationship advice, proposal ideas, love quotes, romantic stories, games, and legal pages.",
    type: "website",
    locale: "en_US",
    siteName: "LoveVerse",
    url: "https://www.myloveverse.com/sitemap",
    images: [{ url: "/og/loveverse-og.jpg", width: 1200, height: 630, alt: "LoveVerse" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LoveVerse Sitemap | All Pages & Resources – All Pages & Resources | LoveVerse",
    description:
      "Browse all major LoveVerse pages including relationship advice, proposal ideas, love quotes, romantic stories, games, and legal pages.",
    images: ["/og/loveverse-og.jpg"],
  },
};

const sections = [
  {
    title: "Romantic Content",
    links: [
      { name: "Relationship Advice", href: "/relationship-advice" },
      { name: "Proposal Ideas", href: "/proposal-ideas"},
      { name: "Love Quotes", href: "/quotes" },
      { name: "Love Letters", href: "/love-letters" },
      { name: "Love Stories", href: "/love-stories" },
      { name: "Date Ideas", href: "/date-ideas" },
      { name: "Questions for Couples", href: "/questions-for-couples" },
      { name: "Gifts", href: "/gifts" },
      { name: "Travel", href: "/travel" },
    ],
  },
  {
    title: "Tools & Games",
    links: [
      { name: "Love Games", href: "/love-games" },
      { name: "Love Tools", href: "/love-tools" },
      { name: "Couple Quiz Challenge", href: "/love-games/couple-quiz" },
      { name: "Soulmate Calculator", href: "/love-tools/soulmate-calculator" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Company Info", href: "/company" },
      { name: "Authors", href: "/authors/loveverse-editorial-team" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal & Editorial",
    links: [
      { name: "Editorial Policy", href: "/editorial-policy" },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms & Conditions", href: "/terms-and-conditions" },
      { name: "Disclaimer", href: "/disclaimer" },
      { name: "Affiliate Disclosure", href: "/affiliate-disclosure" },
      { name: "FAQ", href: "/faq" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <main className="min-h-screen bg-[#faf7fb]">

      {/* HERO */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-b from-[#fff7fa] via-white to-[#faf7fb]" />

        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center">

          <div className="inline-flex items-center rounded-full border border-pink-100 bg-white px-5 py-3 text-xs font-black tracking-[0.2em] uppercase text-pink-600 shadow-sm">
            Site Navigation
          </div>

          <h1 className="mt-8 text-[36px] sm:text-[64px] lg:text-[84px] font-black leading-[0.92] tracking-[-0.04em] text-[#09122C]">
            LoveVerse
            <span className="block bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
              Sitemap
            </span>
          </h1>

          <p className="mt-6 max-w-[700px] mx-auto text-[#5d6472] text-[16px] sm:text-[20px] leading-[1.8]">
            Explore all major sections, pages, and resources available on LoveVerse.
          </p>

        </div>

      </section>

      {/* CONTENT */}
      <section className="pb-20 sm:pb-28">

        <div className="max-w-6xl mx-auto px-5 sm:px-8">

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {sections.map((section) => (
              <div
                key={section.title}
                className="rounded-[30px] bg-white border border-pink-100 p-8 shadow-[0_15px_40px_rgba(236,72,153,0.06)]"
              >

                <h2 className="text-2xl font-black text-[#09122C]">
                  {section.title}
                </h2>

                <div className="mt-6 flex flex-col gap-4">

                  {section.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="group flex items-center justify-between rounded-2xl border border-pink-50 px-4 py-4 hover:border-pink-200 hover:bg-pink-50/40 transition"
                    >
                      <span className="font-medium text-[#09122C]">
                        {link.name}
                      </span>

                      <ArrowRight className="w-4 h-4 text-pink-500 transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

    </main>
  );
}
