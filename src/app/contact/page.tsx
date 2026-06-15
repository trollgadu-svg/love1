import type { Metadata } from "next";
import { Mail, MessageCircle, Heart, Sparkles, Clock, ArrowRight, HelpCircle, BookOpen, Share2, Star, Shield, CheckCircle, Users, Award, Globe, HeadphonesIcon, ExternalLink } from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

export const metadata: Metadata = {
  title: "Contact Us | LoveVerse - Get In Touch",
  description:
    "Get in touch with LoveVerse for questions, feedback, partnerships, or support. Our team typically responds within 1-2 hours.",
};

const contactInfo = [
  {
    icon: Mail,
    label: "General Inquiries",
    value: "loveverse.support@gmail.com",
    gradient: "from-pink-500 to-rose-500",
    link: "mailto:loveverse.support@gmail.com",
  },
  {
    icon: Star,
    label: "Partnerships",
    value: "partnerships@loveverse.com",
    gradient: "from-purple-500 to-pink-500",
    link: "mailto:partnerships@loveverse.com",
  },
  {
    icon: HeadphonesIcon,
    label: "Support",
    value: "help@loveverse.com",
    gradient: "from-rose-500 to-fuchsia-500",
    link: "mailto:help@loveverse.com",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 1-2 Hours",
    gradient: "from-amber-500 to-pink-500",
    link: null,
  },
];

const trustIndicators = [
  {
    icon: Shield,
    title: "100% Privacy Guaranteed",
    description: "Your information is kept strictly confidential and never shared with third parties.",
  },
  {
    icon: CheckCircle,
    title: "Fast Response Time",
    description: "Our team typically responds within 1-2 hours during business hours.",
  },
  {
    icon: Users,
    title: "50K+ Happy Visitors",
    description: "Trusted by thousands of couples seeking romantic inspiration worldwide.",
  },
  {
    icon: Award,
    title: "Premium Quality Support",
    description: "Dedicated support team committed to providing exceptional assistance.",
  },
];

const faqs = [
  {
    question: "How quickly do you respond?",
    answer: "Most messages receive a reply within 1-2 hours during business hours.",
  },
  {
    question: "Can I suggest new content?",
    answer: "Absolutely. We love hearing ideas, proposal stories, and romantic inspiration from our community.",
  },
  {
    question: "Can I submit my own love story?",
    answer: "Yes. We welcome heartfelt stories and memorable relationship experiences from our readers.",
  },
  {
    question: "Do you accept partnership requests?",
    answer: "Yes. Brands, creators, and businesses can contact us regarding collaboration opportunities.",
  },
  {
    question: "Can I share LoveVerse content on social media?",
    answer: "Yes. You're welcome to share our content with proper credit and attribution.",
  },
  {
    question: "Is LoveVerse free to use?",
    answer: "Yes. Our romantic ideas, stories, and inspiration are freely accessible to all visitors.",
  },
  {
    question: "Can I request a custom proposal idea?",
    answer: "We love hearing unique proposal concepts and may feature them in future content.",
  },
  {
    question: "How can I report an issue on the website?",
    answer: "Simply use the contact form above and provide as much detail as possible.",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#faf7fb]">

      {/* ===== HERO ===== */}
      <section className="relative min-h-[55vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff0f5] via-white to-[#faf7fb]" />
        <div className="absolute top-10 right-0 w-[500px] h-[500px] bg-pink-200/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-rose-200/20 rounded-full blur-[120px]" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 lg:py-32">
          <div className="text-center max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-3 rounded-full border border-pink-200/60 bg-white/80 backdrop-blur-sm px-6 py-2.5 shadow-sm mx-auto">
              <MessageCircle className="w-4 h-4 text-pink-500" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-pink-600">
                Contact LoveVerse
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </div>

            <h1 className="mt-8 text-[28px] min-[400px]:text-[36px] sm:text-[56px] lg:text-[80px] xl:text-[90px] font-black leading-[0.9] tracking-[-0.05em] text-[#09122C] text-center">
              We'd Love To
              <span className="block mt-2 bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 bg-clip-text text-transparent">
                Hear From You
              </span>
            </h1>

            <p className="mt-6 mx-auto text-[15px] sm:text-lg lg:text-xl leading-relaxed text-[#5d6472] text-center max-w-7xl">
              Have a question, suggestion, partnership opportunity, or just want to say hello? 
              We're here to help and typically respond within 1-2 hours.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
              {["Premium Support", "Fast Response", "100% Free", "Trusted Platform"].map((badge, i) => (
                <div key={i} className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-pink-100 px-4 py-2 shadow-sm">
                  <CheckCircle className="w-3.5 h-3.5 text-pink-500" />
                  <span className="text-[10px] sm:text-xs font-bold text-[#09122C]">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#faf7fb] to-transparent" />
      </section>
      <SectionDivider/>

      {/* ===== TRUST INDICATORS BAR ===== */}
      <section className="pb-16 lg:pb-20">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8">
          <div className="bg-white rounded-[32px] border border-pink-100 p-6 sm:p-8 shadow-lg">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {trustIndicators.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="text-center group">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 flex items-center justify-center mx-auto group-hover:bg-gradient-to-br group-hover:from-pink-500 group-hover:to-rose-500 transition-all duration-300">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="mt-3 text-xs sm:text-sm font-black text-[#09122C]">{item.title}</h3>
                    <p className="mt-1 text-[11px] sm:text-xs text-[#8a8f9b] leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <SectionDivider/>

      {/* ===== CONTACT INFO SECTION ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-50 border border-pink-100 px-5 py-2 shadow-sm mx-auto">
              <MessageCircle className="w-4 h-4 text-pink-500" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-pink-600">
                Get In Touch
              </span>
            </div>
            <h2 className="mt-4 text-[28px] sm:text-[40px] lg:text-[48px] font-black text-[#09122C] tracking-[-0.04em] text-center">
              We're Here For You
            </h2>
            <p className="mt-3 text-[#5d6472] text-sm sm:text-base max-w-7xl mx-auto text-center">
              Reach out to us directly through any of the following channels.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Contact Info Cards */}
            <div className="space-y-5">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-[24px] border border-pink-100 p-5 sm:p-6 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${info.gradient} flex items-center justify-center shadow-lg shrink-0`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] sm:text-xs font-bold tracking-[0.15em] uppercase text-[#8a8f9b]">
                          {info.label}
                        </p>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="mt-0.5 font-bold text-sm sm:text-base text-[#09122C] break-all hover:text-pink-500 transition-colors inline-flex items-center gap-2"
                          >
                            {info.value}
                            <ExternalLink className="w-3 h-3 text-pink-400 shrink-0" />
                          </a>
                        ) : (
                          <p className="mt-0.5 font-bold text-sm sm:text-base text-[#09122C]">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Stats + Direct Email CTA */}
            <div className="space-y-5">
              {/* Quick Stats */}
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-[24px] p-6 sm:p-8 shadow-lg">
                <div className="text-center">
                  <p className="text-white/80 text-xs font-bold tracking-[0.15em] uppercase mb-5">LoveVerse By The Numbers</p>
                  <div className="grid grid-cols-3 gap-4 sm:gap-6">
                    <div className="text-center">
                      <p className="text-white text-3xl sm:text-4xl font-black">50K+</p>
                      <p className="text-white/70 text-[10px] sm:text-xs font-bold mt-1">Monthly Readers</p>
                    </div>
                    <div className="text-center">
                      <p className="text-white text-3xl sm:text-4xl font-black">1K+</p>
                      <p className="text-white/70 text-[10px] sm:text-xs font-bold mt-1">Proposal Ideas</p>
                    </div>
                    <div className="text-center">
                      <p className="text-white text-3xl sm:text-4xl font-black">500+</p>
                      <p className="text-white/70 text-[10px] sm:text-xs font-bold mt-1">Love Stories</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-white/20 text-center">
                  <p className="text-white/80 text-xs sm:text-sm">
                    Send us an email and we'll get back to you within 1-2 hours
                  </p>
                </div>
              </div>

              {/* Direct Email CTA */}
              <div className="bg-white rounded-[24px] border border-pink-100 p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-100 to-rose-100 border border-pink-200 flex items-center justify-center mx-auto">
                  <Mail className="w-7 h-7 text-pink-500" />
                </div>
                <h3 className="mt-4 text-xl font-black text-[#09122C]">Email Us Directly</h3>
                <p className="mt-2 text-[#5d6472] text-sm leading-relaxed max-w-sm mx-auto">
                  Prefer writing directly? Click below to send us an email. We typically respond within 1-2 hours.
                </p>
                <a
                  href="mailto:loveverse.support@gmail.com"
                  className="mt-5 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-white font-bold text-sm shadow-lg shadow-pink-200/50 hover:shadow-xl hover:shadow-pink-300/50 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Mail className="w-4 h-4" />
                  loveverse.support@gmail.com
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SectionDivider/>

      {/* ===== ALTERNATIVE CONTACT METHODS ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-50 border border-pink-100 px-5 py-2 shadow-sm mx-auto">
              <Globe className="w-4 h-4 text-pink-500" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-pink-600">
                More Ways To Connect
              </span>
            </div>
            <h2 className="mt-4 text-[24px] sm:text-[36px] lg:text-[44px] font-black text-[#09122C] tracking-[-0.04em] text-center">
              Reach Us Through These Channels
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            <div className="bg-white rounded-[28px] border border-pink-100 p-8 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center mx-auto shadow-lg">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="mt-5 text-xl font-black text-[#09122C]">Email Us Directly</h3>
              <p className="mt-2 text-[#5d6472] text-sm leading-relaxed">
                Prefer writing directly? Send us an email and we'll respond within 1-2 hours.
              </p>
              <a href="mailto:loveverse.support@gmail.com" className="mt-4 inline-flex items-center gap-2 text-pink-500 font-bold text-sm hover:text-pink-600 transition-colors">
                loveverse.support@gmail.com
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white rounded-[28px] border border-pink-100 p-8 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto shadow-lg">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="mt-5 text-xl font-black text-[#09122C]">Email Support</h3>
              <p className="mt-2 text-[#5d6472] text-sm leading-relaxed">
                For technical support or account-related inquiries.
              </p>
              <a href="mailto:help@loveverse.com" className="mt-4 inline-flex items-center gap-2 text-pink-500 font-bold text-sm hover:text-pink-600 transition-colors">
                help@loveverse.com
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white rounded-[28px] border border-pink-100 p-8 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-fuchsia-500 flex items-center justify-center mx-auto shadow-lg">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <h3 className="mt-5 text-xl font-black text-[#09122C]">Help Center</h3>
              <p className="mt-2 text-[#5d6472] text-sm leading-relaxed">
                Browse our comprehensive FAQ section for quick answers to common questions.
              </p>
              <Link href="/faq" className="mt-4 inline-flex items-center gap-2 text-pink-500 font-bold text-sm hover:text-pink-600 transition-colors">
                Visit FAQ
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
<SectionDivider/>
      {/* ===== FAQ SECTION ===== */}
      <section className="pb-20 lg:pb-28">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8">
          
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-50 border border-pink-100 px-5 py-2 shadow-sm mx-auto">
              <HelpCircle className="w-4 h-4 text-pink-500" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-pink-600">
                Quick Answers
              </span>
            </div>
            <h2 className="mt-4 text-[28px] sm:text-[40px] lg:text-[48px] font-black text-[#09122C] tracking-[-0.04em] text-center">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[#5d6472] text-sm sm:text-base text-center">
              Find instant answers to the most common questions about LoveVerse.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-[24px] border border-pink-100 p-6 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 flex items-center justify-center shrink-0 mt-0.5">
                    <HelpCircle className="w-4 h-4 text-pink-500" />
                  </div>
                  <div>
                    <h3 className="font-black text-[#09122C] text-base sm:text-lg">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-[#5d6472] text-sm sm:text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-pink-500 font-bold text-sm hover:text-pink-600 transition-colors"
            >
              View All FAQs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
<SectionDivider/>
      {/* ===== CTA ===== */}
      <section className="pb-24">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-gradient-to-br from-[#0a0a1a] via-[#120A24] to-[#1A0D2E] p-8 sm:p-12 lg:p-16 text-center">
            <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-pink-500/10 blur-[120px]" />
            <div className="absolute left-0 bottom-0 w-[300px] h-[300px] bg-purple-500/10 blur-[100px]" />
            
            <div className="absolute top-10 right-10 opacity-20">
              <Heart className="w-12 h-12 text-pink-400" />
            </div>
            <div className="absolute bottom-10 left-10 opacity-20">
              <Heart className="w-8 h-8 text-pink-400" />
            </div>

            <div className="relative max-w-7xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-2.5 shadow-sm mx-auto">
                <Share2 className="w-4 h-4 text-amber-400" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                  Stay Connected
                </span>
              </div>

              <h2 className="mt-6 sm:mt-8 text-white text-[24px] sm:text-[38px] lg:text-[52px] font-black leading-[0.95] tracking-[-0.04em] text-center">
                Let's Create Something Beautiful Together
              </h2>

              <p className="mt-4 text-white/60 text-sm sm:text-base lg:text-lg mx-auto text-center max-w-7xl">
                Whether you have a question, an idea, or just want to share your love story — 
                we're always here to listen and help. Your journey matters to us.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/about"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Heart className="w-4 h-4" />
                  About LoveVerse
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/faq"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 text-white font-bold text-sm sm:text-base hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  <BookOpen className="w-4 h-4" />
                  Visit FAQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
<SectionDivider/>
    </main>
  );
}