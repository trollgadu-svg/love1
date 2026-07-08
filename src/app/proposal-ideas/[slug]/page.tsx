import { proposalIdeas } from "@/data/proposalIdeas";
import type { ProposalIdea } from "@/data/proposalIdeas";

import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";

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

function getDefaultFaqItems(proposal: ProposalIdea) {
  return [
    {
      question: `What makes a ${proposal.title} romantic?`,
      answer: `A ${proposal.title} proposal is romantic because it combines a stunning natural or architectural setting with intimate, personal touches. The ambiance, lighting and exclusivity of the location create a cinematic backdrop that elevates the emotional weight of the moment, making it feel both luxurious and deeply meaningful.`,
    },
    {
      question: `How much does a ${proposal.title} cost?`,
      answer: `Costs for a ${proposal.title} proposal range widely depending on the setting, vendors and luxury level. Budget-friendly options can be under $500, mid-range experiences run $1,000 to $3,000, while luxury ${proposal.title} proposals often exceed $5,000 including photography, decorations, catering and premium upgrades.`,
    },
    {
      question: `What should I wear for a ${proposal.title}?`,
      answer: `For a ${proposal.title} proposal, choose elegant, weather-appropriate attire that complements the setting. Light layers work well for outdoor settings, while formal or semi-formal attire suits luxury venues. Neutral tones and soft fabrics photograph beautifully and keep the focus on the moment.`,
    },
    {
      question: `Can I do a ${proposal.title} on a budget?`,
      answer: `Absolutely. A ${proposal.title} proposal can be executed on a budget by choosing public locations, DIY decorations, and relying on natural lighting instead of hired vendors. Focus on the emotional elements — a heartfelt speech, meaningful location and the ring — rather than expensive add-ons.`,
    },
    {
      question: `Do I need a photographer for a ${proposal.title}?`,
      answer: `A photographer is highly recommended for a ${proposal.title} proposal. Hidden or discreet photographers capture the surprise reaction and cinematic wide shots of the setting. Professional photos preserve the memory far better than smartphone shots and give you high-quality images for announcements and albums.`,
    },
    {
      question: `What is the best season for a ${proposal.title}?`,
      answer: `The best season for a ${proposal.title} proposal depends on the climate of your chosen location. Generally, late spring through early fall offers warm weather, longer daylight hours and golden sunsets. For tropical or indoor settings, any season works with proper planning and weather backups.`,
    },
  ];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const proposal = proposalIdeas.find((item) => item.slug === slug);
  if (!proposal) return {};

  const url = `https://myloveverse.com/proposal-ideas/${proposal.slug}`;
  const seoTitle = `${proposal.title} Proposal Ideas (2026): How To Plan The Perfect Proposal | LoveVerse`;
  const seoDescription = `${proposal.description} Discover planning tips, proposal speeches, budgets, timelines, photography ideas and luxury upgrades for an unforgettable engagement moment.`;

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: [
      proposal.title,
      `${proposal.title} proposal ideas`,
      `${proposal.title} engagement ideas`,
      `${proposal.title} proposal planning`,
      "proposal ideas",
      "romantic proposal ideas",
      "marriage proposal ideas",
      "engagement proposal ideas",
      "luxury proposal ideas",
      "proposal speech ideas",
      "proposal planning guide",
      "proposal decorations",
      "proposal photography",
      "proposal checklist",
      "LoveVerse",
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url,
      siteName: "LoveVerse",
      type: "article",
      images: [{ url: proposal.image, width: 1200, height: 630, alt: proposal.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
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
    headline: `${proposal.title} Proposal Ideas (2026): How To Plan The Perfect Proposal`,
    description: `${proposal.description} Discover planning tips, proposal speeches, budgets, timelines, photography ideas and luxury upgrades for an unforgettable engagement moment.`,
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
      { "@type": "ListItem", position: 3, name: `${proposal.title} Proposal Ideas`, item: `https://myloveverse.com/proposal-ideas/${proposal.slug}` },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Proposal Planning Steps",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Choose Location" },
      { "@type": "ListItem", position: 2, name: "Book Photographer" },
      { "@type": "ListItem", position: 3, name: "Prepare Proposal Speech" },
      { "@type": "ListItem", position: 4, name: "Arrange Decorations" },
      { "@type": "ListItem", position: 5, name: "Plan The Timeline" },
      { "@type": "ListItem", position: 6, name: "Celebrate Together" },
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

  const faqItems = proposal.faqs ?? getDefaultFaqItems(proposal);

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
    { id: "why-perfect", label: "Why It's Perfect" },
    { id: "best-time", label: "Best Time" },
    { id: "photography-tips", label: "Photography Tips" },
    { id: "luxury-tips", label: "Luxury Tips" },
    { id: "timeline", label: "Timeline" },
    { id: "budget", label: "Budget" },
    { id: "speech", label: "Speech" },
    { id: "faq", label: "FAQ" },
  ];

  const topicalLinks = [
    { href: "/proposal-ideas", label: "All Proposal Ideas" },
    { href: "/gifts/proposal-gifts", label: "Proposal Gifts" },
    { href: "/gifts/luxury-romantic-gifts", label: "Luxury Romantic Gifts" },
    { href: "/gifts/personalized-romantic-gifts", label: "Personalized Romantic Gifts" },
    { href: "/gifts/soulmate-gifts", label: "Soulmate Gifts" },
  ];

  return (
    <section className="bg-[#FFFDF9] pt-[120px] pb-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* ===== HERO ===== */}
        <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7]">
          <SmartImage
            src={proposal.image}
            alt={proposal.title}
            className="object-cover"
            priority
            variant="hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-6 sm:px-8 max-w-[800px]">
              <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
                <Heart size={10} />
                LoveVerse Editorial Premium
              </div>
              <h1 className="font-['Playfair_Display'] mt-5 text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                {proposal.title} Proposal Ideas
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
              <SmartImage
                src={galleryImages[1] ?? proposal.image}
                alt={proposal.title}
                className="h-full w-full object-cover"
                aspectRatio="16/9"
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
                  <SmartImage src={galleryImages[0]} alt={proposal.title} className="object-cover" aspectRatio="4/3" sizes="(min-width: 1024px) 600px, 100vw" />
                </div>
                <div className="grid gap-4">
                  <div className="relative h-[240px] overflow-hidden bg-[#F6EEE7]">
                    <SmartImage src={galleryImages[2] ?? galleryImages[0]} alt={`${proposal.title} detail`} className="object-cover" aspectRatio="4/3" sizes="(min-width: 1024px) 300px, 100vw" />
                  </div>
                  <div className="relative h-[240px] overflow-hidden bg-[#F6EEE7]">
                    <SmartImage src={galleryImages[3] ?? galleryImages[0]} alt={`${proposal.title} moment`} className="object-cover" aspectRatio="4/3" sizes="(min-width: 1024px) 300px, 100vw" />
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

            {/* ===== WHY {proposal.title} IS A PERFECT PROPOSAL IDEA ===== */}
            <section id="why-perfect" className="mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Why Choose This
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Why {proposal.title} Is A Perfect Proposal Idea
              </h2>
              <div className="mt-8 space-y-6 text-[16px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  {proposal.title} remains one of the most romantic proposal ideas because it combines breathtaking natural beauty with an intimate, personal atmosphere. The setting itself creates a sense of occasion — the open sky, the sound of waves or the panoramic views instantly elevate the emotional weight of the moment. Unlike indoor venues, a {proposal.title} proposal feels expansive, freeing and deeply connected to the world around you, which makes the experience feel both grand and deeply personal.
                </p>
                <p>
                  What makes {proposal.title} truly special is the versatility it offers. Whether you prefer a sunrise ceremony with just the two of you, a sunset celebration with a hidden photographer capturing every angle, or a fully styled luxury setup with candles, flowers and a private dinner, the location adapts to your vision. The natural elements — golden light, open horizons and serene surroundings — do half the work of creating a romantic atmosphere, leaving you free to focus on the moment that matters most.
                </p>
                <p>
                  For couples who value both adventure and intimacy, a {proposal.title} proposal strikes the perfect balance. It offers a sense of discovery and spontaneity while still allowing for meticulous planning. The result is a proposal that feels effortless, cinematic and unforgettable — exactly the kind of memory that sets the tone for a lifetime together.
                </p>
              </div>
            </section>

            {/* ===== BEST TIME FOR A {proposal.title} ===== */}
            <section id="best-time" className="mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Timing
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Best Time For A {proposal.title}
              </h2>
              <div className="mt-8 space-y-6 text-[16px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  The ideal time for a {proposal.title} proposal is during golden hour — roughly one hour before sunset — when the light is warm, soft and flattering for both photography and the overall ambiance. This window typically offers the most dramatic skies, longest shadows and a naturally romantic glow that requires no artificial lighting. For beach or waterfront proposals, golden hour also means calmer winds and more reflective water surfaces, creating a mirror-like effect that enhances the scenery.
                </p>
                <p>
                  If golden hour is not feasible, early morning sunrise proposals are an excellent alternative. The light is similarly soft, locations are less crowded and the quiet stillness of dawn adds a layer of intimacy that sunset sometimes lacks. For luxury rooftop or cityscape proposals, evening twilight — the blue hour after sunset — creates a sophisticated, moody backdrop with city lights beginning to twinkle in the distance.
                </p>
                <p>
                  Seasonally, late spring through early fall offers the most reliable weather for {proposal.title} proposals, with longer daylight hours and milder temperatures. However, each season brings its own charm: spring offers blooming flowers and fresh greenery, summer provides long warm evenings, fall delivers rich golden and amber tones, and winter can offer dramatic, moody skies or snow-dusted landscapes for a truly unique proposal aesthetic.
                </p>
              </div>
            </section>

            {/* ===== PHOTOGRAPHY TIPS FOR {proposal.title} ===== */}
            <section id="photography-tips" className="mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Photography
              </p>
              <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Photography Tips For {proposal.title}
              </h2>
              <div className="mt-8 space-y-6 text-[16px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  Capturing a {proposal.title} proposal requires a photographer who understands both the setting and the emotional stakes. Wide shots are essential to showcase the scale and beauty of the location — the horizon, the open sky, the surrounding landscape. These establishing shots set the scene and give context to the proposal story. At the same time, tight close-ups of the ring reveal, the reaction on your partner&rsquo;s face and the embrace afterward are what make the gallery feel personal and cinematic.
                </p>
                <p>
                  For the best results, work with a photographer who specializes in surprise proposals and hidden camera techniques. A photographer positioned at a distance with a telephoto lens can capture the genuine, unposed reaction without being noticed. After the proposal, transition into a guided portrait session where you can take full advantage of the golden hour light and the stunning backdrop. Drone photography adds an extra dimension, capturing sweeping aerial views that make the proposal location look truly spectacular.
                </p>
                <p>
                  Lighting is everything in {proposal.title} photography. Position yourselves so the sun is behind or to the side of the photographer, creating a soft, even glow on your faces. Avoid harsh midday sun, which creates unflattering shadows and squinting. If proposing in the evening, consider subtle artificial lighting — string lights, candles or a small LED panel — to keep the subjects well-lit without overpowering the natural ambiance of the setting.
                </p>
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
                Marriage Proposal Speech Examples For A {proposal.title}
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

            {/* ===== TOPICAL AUTHORITY CLUSTER ===== */}
            <section className="mt-24">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Explore More
                </p>
                <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Proposal Ideas & Romantic Gifts
                </h2>
                <p className="mt-4 text-[16px] leading-[1.8] text-[#4a4a4a] max-w-[600px]">
                  Discover more inspiration across our proposal and gift ecosystem to plan the perfect romantic experience.
                </p>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {topicalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                  >
                    <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                      {link.label}
                    </span>
                    <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </section>

            {/* ===== RELATED ARTICLES ===== */}
            <section id="related-articles" className="mt-24">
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
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                        width={400}
                        height={500}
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

            {/* ===== ADDITIONAL INTERNAL LINKS ===== */}
            <section className="mt-24">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  More LoveVerse
                </p>
                <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Plan Your Perfect Love Story
                </h2>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <Link
                  href="/proposal-ideas"
                  className="group block rounded-xl border border-[#171717]/10 p-8 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <h3 className="font-['Playfair_Display'] text-[22px] font-bold text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                    All Proposal Ideas
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]">
                    Browse 200+ curated proposal ideas for every style, budget and destination.
                  </p>
                </Link>
                <Link
                  href="/gifts/proposal-gifts"
                  className="group block rounded-xl border border-[#171717]/10 p-8 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <h3 className="font-['Playfair_Display'] text-[22px] font-bold text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                    Proposal Gifts
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]">
                    Find the perfect engagement gift to complement your proposal moment.
                  </p>
                </Link>
                <Link
                  href="/love-stories"
                  className="group block rounded-xl border border-[#171717]/10 p-8 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <h3 className="font-['Playfair_Display'] text-[22px] font-bold text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                    Love Stories
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]">
                    Read real and inspiring love stories from couples around the world.
                  </p>
                </Link>
                <Link
                  href="/gifts/luxury-romantic-gifts"
                  className="group block rounded-xl border border-[#171717]/10 p-8 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                >
                  <h3 className="font-['Playfair_Display'] text-[22px] font-bold text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                    Luxury Romantic Gifts
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]">
                    Discover premium romantic gifts for life&rsquo;s most special moments.
                  </p>
                </Link>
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