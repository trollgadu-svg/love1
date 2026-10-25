import type { Metadata } from "next";
import { ChevronDown, HelpCircle, MessageCircle, Sparkles, Heart, BookOpen, Mail, ArrowRight } from "lucide-react"
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export const metadata: Metadata = {
  title:"LoveVerse FAQ | Content, Tools, Custom Surprises & Support",
  description:
    "Find answers to frequently asked questions about LoveVerse, proposal ideas, love quotes, romantic experiences, and premium relationship inspiration.",
  alternates: {
    canonical: "https://www.myloveverse.com/faq",
  },

    openGraph: {
      title: "LoveVerse FAQ | Content, Tools, Custom Surprises & Support",
      description: "Find answers to frequently asked questions about LoveVerse, proposal ideas, love quotes, romantic experiences, and premium relationship inspiration.",
      url: "https://www.myloveverse.com/faq",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/faq.jpg",
          width: 1200,
          height: 630,
          alt: "LoveVerse FAQ | Content, Tools, Custom Surprises & Support",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "LoveVerse FAQ | Content, Tools, Custom Surprises & Support",
      description: "Find answers to frequently asked questions about LoveVerse, proposal ideas, love quotes, romantic experiences, and premium relationship inspiration.",
      images: ["/og/faq.jpg"],
    },
  };

interface FaqItem {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}

const faqs: { category: string; items: FaqItem[] }[] = [
  {
    category: "Getting Started",
    items: [
      {
        question: "What is LoveVerse?",
        answer:
          "LoveVerse is a premium romantic inspiration platform featuring curated proposal ideas, heartfelt love stories, enchanting quotes, relationship inspiration, and unforgettable romantic experiences designed to help couples celebrate their unique love journey.",
      },
      {
        question: "Is LoveVerse free to use?",
        answer:
          "Editorial guides, messages, quotes, and interactive tools are free to access. Optional custom surprise pages are a separate service. Ask about the scope, price, preview, delivery, and any revision or cancellation terms before ordering.",
        link: {"label": "Explore custom surprise pages", "href": "/contact-us-surprise"},
      },
      {
        question: "How often is new content published?",
        answer:
          "We regularly publish fresh proposal ideas, romantic experiences, love stories, quotes, and relationship inspiration throughout the year to keep our content library vibrant and inspiring for every couple's journey.",
      },
    ],
  },
  {
    category: "Content & Usage",
    items: [
      {
        question: "Do quizzes and calculators predict relationship success?",
        answer: "No. These tools offer entertainment or reflection based on the answers or inputs you provide. Scores are not validated predictions, diagnoses, or a substitute for qualified professional advice.",
        link: { label: "Read the Disclaimer", href: "/disclaimer" },
      },
      {
        question: "How is LoveVerse content created?",
        answer:
          "Content is published under the LoveVerse Editorial Team byline, with AI assistance in parts of the workflow. Our Editorial Policy explains standards for sources, attribution, corrections, and tool limitations. A team byline does not imply professional or clinical credentials.",
        link: {
          label: "Read our Editorial Policy",
          href: "/editorial-policy",
        },
      },
      {
        question: "Can I use LoveVerse proposal ideas for my own proposal?",
        answer:
          "Absolutely. Our proposal ideas are thoughtfully designed to inspire your own unique and personal romantic experience. Feel free to adapt, combine, or customize any idea to create the perfect moment for your partner.",
      },
      {
        question: "Can I share LoveVerse content?",
        answer:
          "Share links to our pages and adapt example messages for personal use. Reusing articles, stories, photos, or attributed quotations may require permission from the relevant rights holder. Credit alone does not grant permission.",
      },
      {
        question: "Are the love quotes original?",
        answer:
          "Collections include example wording and attributed quotations. Attribution does not mean LoveVerse owns the underlying quotation or can license it for republication. If you find an incorrect attribution or a rights concern, email support with the page URL and source.",
        link: {"label": "Report an attribution or rights issue", "href": "/contact"},
      },
    ],
  },
  {
    category: "Community & Contributions",
    items: [
      {
        question: "Can I submit my own love story?",
        answer:
          "Read the submission guidelines, then email a short summary of your story. Get permission from anyone identifiable and avoid sensitive personal details. We may ask for more information; submission does not guarantee publication.",
        link: {"label": "Read story submission guidelines", "href": "/love-stories/submit"},
      },
      {
        question: "Can I suggest new content ideas?",
        answer:
          "Absolutely. We love receiving suggestions for proposal ideas, romantic experiences, games, stories, and quotes. Your feedback helps us create content that truly matters to our community.",
      },
      {
        question: "Can I request a custom proposal idea?",
        answer:
          "While we cannot guarantee custom content for every request, we welcome your suggestions and may create related content in future updates based on community interests.",
      },
    ],
  },
  {
    category: "Business & Partnerships",
    items: [
      {
        question: "Do you accept partnership opportunities?",
        answer:
          "Yes. We are open to collaborations, sponsorships, romantic brands, content creators, and meaningful partnership opportunities that align with our mission of celebrating love.",
      },
      {
        question: "Can I advertise on LoveVerse?",
        answer:
          "We carefully review advertising and sponsorship inquiries to ensure they align with our premium brand values and provide genuine value to our audience of couples and romantics.",
      },
    ],
  },
  {
    category: "Privacy & Support",
    items: [
      {
        question: "Does LoveVerse collect personal information?",
        answer:
          "Email inquiries and optional services may involve information you choose to share. Google Analytics sends limited cookieless usage signals by default. Analytics cookies are used only if you allow them through the cookie preference control. See the Privacy Policy for information about services, storage, and your choices.",
        link: {"label": "Read our Privacy Policy", "href": "/privacy-policy"},
      },
      {
        question: "How can I contact LoveVerse?",
        answer:
          "Email loveverse.support@gmail.com for support, corrections, and feedback. Include the page URL if reporting an issue. We aim to respond within 1-2 business days, but response times can vary.",
        link: {"label": "Open contact details", "href": "/contact"},
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F7]">

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F7] via-white to-[#FAF8F7] py-16 sm:py-24 lg:py-32">
        <div className="absolute top-10 right-0 w-[400px] h-[400px] bg-pink-200/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-rose-200/15 rounded-full blur-[100px]" />

        <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
              <HelpCircle className="w-4 h-4 text-[#D16D8A]" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                Help Center
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#E8A0BF]" />
            </div>

            <h1 className="mt-8 text-[28px] min-[400px]:text-[36px] sm:text-[54px] lg:text-[74px] font-black leading-[0.9] tracking-[-0.05em] text-[#09122C] text-center">
              Frequently Asked
              <span className="block mt-2 bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
                Questions
              </span>
            </h1>

            <p className="mt-6 mx-auto text-[15px] sm:text-lg lg:text-xl leading-relaxed sm:leading-8 text-[#5F6675] text-center">
              Everything you need to know about LoveVerse. Can&apos;t find what you&apos;re looking for?
              Feel free to reach out to our team.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#09122C] px-8 py-4 text-white font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
                Contact Support
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F0E6E9] bg-white/80 backdrop-blur-sm px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base hover:bg-white transition-all duration-300"
              >
                <BookOpen className="w-4 h-4 text-[#D16D8A]" />
                Learn About Us
              </Link>
            </div>
          </div>
        </div>
      </section>
      <SectionDivider/>

      {/* ===== QUICK LINKS ===== */}
      <section className="pb-16 lg:pb-20">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {faqs.map((group) => (
              <a
                key={group.category}
                href={`#${group.category.toLowerCase().replace(/\s+/g, "-")}`}
                className="group bg-white rounded-2xl border border-[#F0E6E9] p-4 sm:p-5 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#FAF8F7] border border-[#F0E6E9] flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                  <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#D16D8A]" />
                </div>
                <span className="mt-2 block text-[11px] sm:text-xs font-bold text-[#09122C] uppercase tracking-[0.1em]">
                  {group.category}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ACCORDIONS ===== */}
      <section className="pb-20 sm:pb-28">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
          {faqs.map((group) => (
            <div
              key={group.category}
              id={group.category.toLowerCase().replace(/\s+/g, "-")}
              className="mb-14 sm:mb-16 scroll-mt-24"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-gradient-to-r from-[#D16D8A]/30 to-transparent" />
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] px-5 py-2 shadow-sm mx-auto">
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#D16D8A]">
                    {group.category}
                  </span>
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-[#D16D8A]/30 to-transparent" />
              </div>

              <div className="space-y-4 sm:space-y-5">
                {group.items.map((faq, index) => (
                  <details
                    key={index}
                    className="group rounded-[24px] sm:rounded-[32px] bg-white border border-[#F0E6E9] p-5 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 open:shadow-lg open:border-[#D16D8A]/30"
                  >
                    <summary className="flex min-h-11 cursor-pointer items-center justify-between list-none gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A3C55]">
                      <h2 className="text-[15px] sm:text-lg lg:text-xl font-black text-[#09122C] text-left pr-2">
                        {faq.question}
                      </h2>
                      <div className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FAF8F7] border border-[#F0E6E9] flex items-center justify-center group-open:bg-gradient-to-br group-open:from-[#D16D8A] group-open:to-[#B76E79] transition-all duration-300">
                        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#D16D8A] group-open:text-white transition-all duration-300 group-open:rotate-180" />
                      </div>
                    </summary>
                    <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-[#F0E6E9]">
                      <p className="text-[#5F6675] text-[14px] sm:text-base lg:text-lg leading-[1.8] sm:leading-[1.9]">
                        {faq.answer}
                      </p>
                      {faq.link && (
                        <Link
                          href={faq.link.href}
                          className="mt-3 inline-flex items-center gap-2 text-[#8A3C55] underline underline-offset-4 font-bold text-sm hover:text-[#713047] transition-colors"
                        >
                          {faq.link.label}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <SectionDivider/>

      {/* ===== STILL HAVE QUESTIONS ===== */}
      <section className="pb-24">
        <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-[#09122C] p-8 sm:p-12 lg:p-16 text-center">
            
            <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-[#D16D8A]/10 blur-[120px]" />
            <div className="absolute left-0 bottom-0 w-[250px] h-[250px] bg-[#B76E79]/10 blur-[80px]" />

            <div className="relative max-w-6xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
                <MessageCircle className="w-4 h-4 text-[#E8A0BF]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                  Still Have Questions?
                </span>
              </div>

              <h2 className="mt-6 sm:mt-8 text-white text-[28px] sm:text-[40px] lg:text-[52px] font-black leading-[0.95] tracking-[-0.04em] text-center">
                We&apos;re Here To Help
              </h2>

              <p className="mt-4 sm:mt-6 text-white/60 text-sm sm:text-base lg:text-lg mx-auto leading-7 sm:leading-8 text-center">
                Can&apos;t find the answer you&apos;re looking for? Our team is ready to assist you
                with any questions, concerns, or feedback you may have.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-[#09122C] font-bold text-sm sm:text-base shadow-lg hover:scale-105 transition-all duration-300"
                >
                  <Mail className="w-4 h-4" />
                  Contact Us
                </Link>
                <Link
                  href="/about"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 text-white font-bold text-sm sm:text-base hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  <Heart className="w-4 h-4" />
                  About LoveVerse
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}