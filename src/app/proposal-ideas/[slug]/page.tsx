import { proposalIdeas } from "@/data/proposalIdeas";
import type { ProposalIdea } from "@/data/proposalIdeas";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Heart, Clock } from "lucide-react";
import ProposalDestinations from "@/components/proposal/ProposalDestinations";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return proposalIdeas.map((proposal) => ({
    slug: proposal.slug,
  }));
}

function getDefaultFaqItems() {
  return [
    {
      question: "When should I plan my proposal?",
      answer: "Plan your proposal at least three weeks in advance to secure the location, vendors and backup options. This gives you enough time to coordinate details without rushing the experience.",
    },
    {
      question: "How much does a proposal cost?",
      answer: "Costs range widely depending on the setting, vendors and luxury level. Budget proposals can be under $500, mid range can run $1,000 to $3,000, while luxury experiences often exceed $5,000.",
    },
    {
      question: "What if it rains?",
      answer: "Always have an indoor backup plan, such as a resort suite, villa room or private covered dining area. Keep vendors ready to move the schedule if weather becomes unpredictable.",
    },
    {
      question: "Should I hire a photographer?",
      answer: "A photographer captures the emotion and details you might miss in the moment. Hidden or discreet photographers are ideal for preserving the surprise while still delivering cinematic images.",
    },
    {
      question: "How do I hide the ring?",
      answer: "Keep the ring with a trusted helper, in a secure box or inside a meaningful object. Avoid hiding it in bags that may be opened accidentally or in locations that might leak or shift.",
    },
    {
      question: "What should I wear?",
      answer: "Choose outfits that are elegant, comfortable and weather-appropriate. Light layers work well for beach proposals, while formal attire suits rooftop and luxury locations.",
    },
    {
      question: "How long should the speech be?",
      answer: "Aim for one to two minutes of heartfelt words. Focus on your shared journey, why this moment matters and why you want to spend your future together.",
    },
    {
      question: "Is sunset the best time?",
      answer: "Sunset is popular for photography and romance, but golden hour before sunset or early evening after dinner can be equally beautiful and less crowded.",
    },
  ];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const proposal = proposalIdeas.find((item) => item.slug === slug);
  if (!proposal) return {};

  const url = `https://myloveverse.com/proposal-ideas/${proposal.slug}`;

  return {
    title: `${proposal.title} Proposal Idea | LoveVerse`,
    description: proposal.description,
    keywords: [proposal.title, proposal.category, "Proposal Ideas", "Romantic Proposal Ideas", "Luxury Proposal Ideas", "Proposal Planning", "Engagement Ideas", "Marriage Proposal", "LoveVerse"],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${proposal.title} Proposal Idea | LoveVerse`,
      description: proposal.description,
      url,
      siteName: "LoveVerse",
      type: "article",
      images: [{ url: proposal.image, width: 1200, height: 630, alt: proposal.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: proposal.title,
      description: proposal.description,
      images: [proposal.image],
    },
  };
}

export default async function ProposalDetailPage({ params }: Props) {
  const { slug } = await params;
  const proposal = proposalIdeas.find((item) => item.slug === slug);

  if (!proposal) {
    return <div className="pt-40 text-center font-['Playfair_Display'] text-2xl text-[#B76E79]">Proposal not found</div>;
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: proposal.title,
    description: proposal.description,
    image: proposal.image,
    author: { "@type": "Organization", name: "LoveVerse" },
    publisher: { "@type": "Organization", name: "LoveVerse" },
    mainEntityOfPage: `https://myloveverse.com/proposal-ideas/${proposal.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://myloveverse.com/proposal-ideas" },
      { "@type": "ListItem", position: 3, name: proposal.title, item: `https://myloveverse.com/proposal-ideas/${proposal.slug}` },
    ],
  };

  const storyParagraphs = proposal.longStory?.split("\n\n") ?? [];
  const storyPullQuote = storyParagraphs.length > 1 ? storyParagraphs[1] : storyParagraphs[0] ?? proposal.description;
  const galleryImages = proposal.gallery.length ? proposal.gallery.slice(0, 4) : [proposal.image, proposal.image, proposal.image, proposal.image];

  const proposalTimeline = proposal.timeline ?? [
    "Planning Week", "Book Location", "Prepare Decorations", "Sunset Arrival", "Proposal Moment", "Celebrate Together",
  ];

  const budgetBreakdown = proposal.budgetBreakdown ?? [
    { label: "Budget Friendly", range: "$200-$500" },
    { label: "Mid Range", range: "$500-$2000" },
    { label: "Luxury", range: "$2000-$10000+" },
    { label: "Ultra Luxury", range: "$10000+" },
  ];

  const planningGuide = proposal.planningGuide ?? `How To Plan A ${proposal.title}

Start with the location, because the right setting is the foundation of every memorable proposal. Choose a place that feels personal and cinematic, with natural light, privacy and enough space for your decorations, photography and celebration. Whether you are on a beach, rooftop, yacht or mountain top, the setting should feel effortless and add to the story instead of overpowering it.

Timing is everything. Aim for a sunset, golden hour or early evening moment when the light feels romantic and the atmosphere is calm. Book the venue, photographer and any vendors at least two to three weeks in advance. If the location is outdoors, check weather patterns ahead of time and have a backup plan ready so you can move indoors or shift the schedule without losing the emotion.

Photography is part of the memory. Decide whether you want a hidden photographer, an aerial film crew or a guided portrait session after the moment. Share your vision with the photographer before the day, including the key moments you want captured: the arrival, the ring reveal, the reaction and the celebration afterward.

Decorations should support the mood without overwhelming the moment. Focus on one or two luxury details: candles, rose petals, fairy lights, a lounge area, a private dining table or an elegant floral arch. Keep the styling cohesive and use soft textures, warm tones and premium materials that feel romantic and polished.`;

  const proposalSpeech = proposal.proposalSpeech ?? {
    short: `The simplest speech can still be the most meaningful. Start with the moment you first knew this was the person you wanted to spend your life with. Mention the details that prove you were paying attention — the way they laugh, the support they give and the small routines that mean the most. Then move smoothly into your intent: sharing the rest of your future, side by side, and asking them to marry you. Keep it honest, sincere and grounded in your shared story.`,
    romantic: `A romantic speech should feel like a story you are telling about the two of you. Begin by naming the small ordinary moments that became extraordinary because of them — long walks, late-night talks, the way your world became softer and richer over time. Describe how the beach, the sunset and the quiet beauty of this moment mirror the way your love feels: warm, endless and unforgettable.`,
    luxury: `A luxury speech should feel elevated but still deeply personal. Begin with the care that went into planning the evening: selecting the perfect location, the flowers, the sunset hour, and the vendors who helped make this feel effortless. Speak about the feeling of being surrounded by beauty and how it honors the life you want to build together.`,
    emotional: `An emotional speech dives deeper into the heart of your relationship. Start with a memory that shaped you — a challenge you faced, the first time you said "I love you," or the way they were there when you needed them most. Describe how those moments made you certain that your lives are better together.`,
  };

  const speechTabs = [
    { id: "short", label: "Short", text: proposalSpeech.short },
    { id: "romantic", label: "Romantic", text: proposalSpeech.romantic },
    { id: "luxury", label: "Luxury", text: proposalSpeech.luxury },
    { id: "emotional", label: "Emotional", text: proposalSpeech.emotional },
  ];

  const faqItems = proposal.faqs ?? getDefaultFaqItems();

  const faqSchema = faqItems.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  const relatedProposals = proposalIdeas
    .filter((item) => item.slug !== proposal.slug && item.category === proposal.category)
    .slice(0, 3);

  const glanceFacts = [
    { label: "BEST FOR", value: "Luxury Couples" },
    { label: "PLANNING", value: "2-3 Weeks" },
    { label: "BUDGET", value: "$$$" },
    { label: "LUXURY", value: "★★★★☆" },
  ];

  const luxuryTips = proposal.luxuryUpgrades ?? [
    "Private violinist for the moment you pop the question",
    "Drone photography to capture the full cinematic scene",
    "Luxury picnic setup with champagne and gourmet bites",
    "Private fireworks or sparkler send-off after the yes",
    "Personalized vow books or love letter exchange",
  ];

  const tocItems = [
    { id: "story", label: "Story" },
    { id: "at-a-glance", label: "At A Glance" },
    { id: "planning-guide", label: "Planning" },
    { id: "luxury-tips", label: "Luxury Tips" },
    { id: "timeline", label: "Timeline" },
    { id: "budget", label: "Budget" },
    { id: "speech", label: "Speech" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <section className="bg-[#FFFDF9] pt-[120px] pb-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* ===== HERO ===== */}
        <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7]">
          <Image
            src={proposal.image}
            alt={proposal.title}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-6 sm:px-8 max-w-[800px]">
              <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
                <Heart size={10} />
                LoveVerse Editorial Premium
              </div>
              <h1 className="font-['Playfair_Display'] mt-5 text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                {proposal.title}
              </h1>
              <p className="font-['Poppins'] mt-3 max-w-[600px] mx-auto text-[14px] leading-[1.7] text-white/50">
                {proposal.content}
              </p>
            </div>
          </div>
        </div>

        {/* ===== LAYOUT: TOC SIDEBAR + CONTENT ===== */}
        <div className="mt-16 flex gap-12 lg:gap-20">
          {/* TOC SIDEBAR - Desktop only */}
          <aside className="hidden lg:block w-[200px] shrink-0">
            <div className="sticky top-28 space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/50 pb-4">
                On this page
              </p>
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block py-2 text-[12px] font-medium text-[#171717]/40 transition-colors duration-200 hover:text-[#B76E79] border-l-2 border-transparent hover:border-[#B76E79] pl-4"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 min-w-0 max-w-[820px]">

            {/* ===== STORY SECTION with Drop Cap ===== */}
            <section id="story">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                The Story
              </p>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a] drop-cap">
                {storyParagraphs.length > 0 ? (
                  storyParagraphs.slice(0, 2).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))
                ) : (
                  <p>{proposal.description}</p>
                )}
              </div>

              {/* PULL QUOTE */}
              <blockquote className="font-['Playfair_Display'] mt-16 text-[28px] sm:text-[36px] lg:text-[42px] font-bold italic leading-[1.2] tracking-[-0.02em] text-[#B76E79] text-center max-w-[640px] mx-auto">
                &ldquo;Luxury is not extravagance. Luxury is thoughtfulness.&rdquo;
              </blockquote>

              {storyParagraphs.slice(2, 4).map((paragraph, index) => (
                <p key={index + 2} className="mt-8 text-[17px] leading-[1.95] text-[#4a4a4a]">
                  {paragraph}
                </p>
              ))}
            </section>

            {/* ===== LARGE IMAGE BREAK ===== */}
            <div className="mt-20 h-[400px] sm:h-[500px] lg:h-[550px] overflow-hidden bg-[#F6EEE7]">
              <Image
                src={galleryImages[1] ?? proposal.image}
                alt={proposal.title}
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>

            {/* ===== AT A GLANCE ===== */}
            <section id="at-a-glance" className="mt-20">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                At A Glance
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Everything you need to know
              </h2>

              <div className="mt-10 border-t border-b border-[#171717]/10 py-8 space-y-6">
                {glanceFacts.map((fact) => (
                  <div key={fact.label} className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/60">{fact.label}</span>
                    <span className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{fact.value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== EDITORIAL GALLERY ===== */}
            <section className="mt-20">
              <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
                <div className="relative h-[500px] overflow-hidden bg-[#F6EEE7]">
                  <Image src={galleryImages[0]} alt={proposal.title} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                </div>
                <div className="grid gap-4">
                  <div className="relative h-[240px] overflow-hidden bg-[#F6EEE7]">
                    <Image src={galleryImages[2] ?? galleryImages[0]} alt={`${proposal.title} detail`} fill sizes="(min-width: 1024px) 300px, 100vw" className="object-cover" />
                  </div>
                  <div className="relative h-[240px] overflow-hidden bg-[#F6EEE7]">
                    <Image src={galleryImages[3] ?? galleryImages[0]} alt={`${proposal.title} moment`} fill sizes="(min-width: 1024px) 300px, 100vw" className="object-cover" />
                  </div>
                </div>
              </div>
            </section>

            {/* ===== PLANNING GUIDE ===== */}
            <section id="planning-guide" className="mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Expert Planning Guide
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                How to plan a {proposal.title}
              </h2>
              <div className="mt-8 space-y-6 text-[16px] leading-[1.95] text-[#4a4a4a]">
                {planningGuide.split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* ===== LUXURY TIPS ===== */}
            <section id="luxury-tips" className="mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Luxury Experience
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Premium details that elevate the moment
              </h2>
              <div className="mt-10 space-y-6">
                {luxuryTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-5 border-b border-[#171717]/5 pb-6">
                    <span className="font-['Playfair_Display'] text-[32px] font-bold text-[#B76E79]/30 leading-none shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[16px] leading-[1.8] text-[#4a4a4a]">{tip}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== TIMELINE ===== */}
            <section id="timeline" className="mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Timeline
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                The perfect proposal sequence
              </h2>
              <div className="mt-10 space-y-0">
                {proposalTimeline.map((step, index) => (
                  <div key={step} className="flex items-start gap-6 border-l-2 border-[#B76E79]/20 pb-8 pl-8 relative last:pb-0">
                    <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-[#B76E79]" />
                    <span className="font-['Playfair_Display'] text-[14px] font-bold text-[#B76E79] shrink-0 w-8">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[16px] font-medium text-[#171717]">{step}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== BUDGET ===== */}
            <section id="budget" className="mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Budget Guide
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Planning for every style
              </h2>
              <div className="mt-10 space-y-4">
                {budgetBreakdown.map((item) => (
                  <div key={item.label} className="flex items-center justify-between border-b border-[#171717]/10 py-5">
                    <span className="text-[14px] font-medium text-[#4a4a4a]">{item.label}</span>
                    <span className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{item.range}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== SPEECH ===== */}
            <section id="speech" className="mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Speech
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                What to say during a {proposal.category}
              </h2>
              <div className="mt-10 space-y-4">
                {speechTabs.map((tab) => (
                  <details key={tab.id} className="group border-b border-[#171717]/10 pb-4">
                    <summary className="flex cursor-pointer items-center justify-between py-3 text-[14px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] marker:hidden">
                      {tab.label}
                      <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <div className="mt-4 text-[15px] leading-[1.9] text-[#4a4a4a]">
                      {tab.text}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* ===== FAQ ===== */}
            <section id="faq" className="mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Frequently Asked Questions
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Everything couples ask before they pop the question
              </h2>
              <div className="mt-10 space-y-4">
                {faqItems.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#171717]/10 pb-4">
                    <summary className="flex cursor-pointer items-center justify-between py-3 text-[16px] font-medium text-[#171717] marker:hidden">
                      {faq.question}
                      <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <div className="mt-2 text-[15px] leading-[1.9] text-[#4a4a4a]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* ===== BEST ROMANTIC DESTINATIONS ===== */}
            <ProposalDestinations category={proposal.category} />

            {/* ===== RELATED ARTICLES ===== */}
            <section id="related-articles" className="mt-32">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  More Inspiration
                </p>
                <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Related Proposal Ideas
                </h2>
              </div>

              <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProposals.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/proposal-ideas/${item.slug}`}
                    className="group block"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-[#F6EEE7]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={400}
                        height={500}
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-5 space-y-2">
                      <h3 className="font-['Playfair_Display'] text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[#B76E79]/50">
                        <Clock size={11} />
                        <span>7 min read</span>
                      </div>
                      <div className="inline-flex items-center gap-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/30 transition-colors duration-300 group-hover:text-[#B76E79]">
                        Read Story
                        <ArrowRight size={11} />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

          </div>
        </div>

        {/* ===== LUXURY CTA ===== */}
        <section className="mt-40 relative overflow-hidden bg-[#171717] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/10 via-transparent to-[#5D2333]/20" />
          <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[#B76E79]/5 blur-[120px]" />
          <div className="absolute bottom-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-[#5D2333]/10 blur-[120px]" />

          <div className="relative z-10 py-24 sm:py-32 lg:py-40 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Create Your Story
            </p>
            <h2 className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              Ready To Create
              <span className="block italic text-[#B76E79]">Your Perfect Proposal?</span>
            </h2>
            <p className="font-['Poppins'] mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              Explore 200+ luxury proposal experiences, curated for modern couples who believe in extraordinary love stories.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/proposal-ideas"
                className="inline-flex items-center gap-3 border-b-2 border-[#B76E79] pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:text-[#B76E79]"
              >
                Explore Ideas
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </section>
  );
}