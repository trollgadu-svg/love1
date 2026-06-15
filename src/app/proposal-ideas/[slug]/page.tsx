import { proposalIdeas } from "@/data/proposalIdeas";
import type { ProposalIdea } from "@/data/proposalIdeas";

import Image from 'next/image';
import Link from "next/link";

import ReadingProgress from "@/components/ReadingProgress";
import {
  ArrowRight,
  Heart,
} from "lucide-react";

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

function getDefaultDestinationLinks(category: string) {
  const normalized = category.toLowerCase();

  if (normalized.includes("beach")) {
    return [
      { label: "Maldives Proposal Guide", href: "/travel/proposal-destinations/maldives-proposal-guide" },
      { label: "Bali Proposal Guide", href: "/travel/proposal-destinations/bali-proposal-guide" },
      { label: "Santorini Proposal Guide", href: "/travel/proposal-destinations/santorini-proposal-guide" },
      { label: "Goa Proposal Guide", href: "/travel/proposal-destinations/goa-proposal-guide" },
      { label: "Maui Proposal Guide", href: "/travel/proposal-destinations/maui-proposal-guide" },
    ];
  }

  return [
    { label: "Paris Proposal Guide", href: "/travel/proposal-destinations/paris-proposal-guide" },
    { label: "Santorini Proposal Guide", href: "/travel/proposal-destinations/santorini-proposal-guide" },
    { label: "Maldives Proposal Guide", href: "/travel/proposal-destinations/maldives-proposal-guide" },
    { label: "Bali Proposal Guide", href: "/travel/proposal-destinations/bali-proposal-guide" },
    { label: "Venice Proposal Guide", href: "/travel/proposal-destinations/venice-proposal-guide" },
  ];
}

function getDefaultCostGuide() {
  return [
    {
      label: "Budget Option",
      range: "$200-$500",
      details: `A simple beach proposal can be beautiful on a modest budget with a sunset location, basic flowers and a trusted photographer. Focus on atmosphere over extravagance.`,
    },
    {
      label: "Mid Range",
      range: "$1,000-$3,000",
      details: `This level lets you add luxury details such as professional styling, a private dinner setup, better florals and a higher-end photographer. Ideal for a striking beach setup with elevated finishes.`,
    },
    {
      label: "Luxury",
      range: "$5,000-$15,000",
      details: `A luxury proposal includes private access, premium vendors, personalized design, live music and an unforgettable celebration experience. Perfect for couples who want a cinematic beach story.`,
    },
  ];
}

function getDefaultLocationGuide(proposal: ProposalIdea) {
  const normalized = proposal.category.toLowerCase();
  if (normalized.includes("beach")) {
    return [
      "Maldives: Private resort beaches with calm turquoise water.",
      "Bali: Dramatic coastline, luxury villas and sunset cliffs.",
      "Santorini: Whitewashed views with golden hour romance.",
      "Goa: Secluded beaches with local charm and coastal luxury.",
      "Maui: Tropical sunsets, ocean breeze and premium resorts.",
    ];
  }
  return [
    "A private villa terrace with ocean or skyline views.",
    "A luxury hotel rooftop overlooking city lights.",
    "A hidden garden with soft candlelit pathways.",
    "A secluded lakeside dock for peaceful romantic moments.",
    "A private beach cove with dramatic sunset lighting.",
  ];
}

function getDefaultWeatherGuide() {
  return [
    "Always confirm local weather forecasts at least three days ahead.",
    "Have a backup indoor location ready in a villa, resort or hotel suite.",
    "Bring elegant umbrellas, warm throws and covered seating for rainy beach proposals.",
    "Choose times of year with predictable sunsets and lower rainfall for your destination.",
    "Coordinate with vendors so lighting and decor can pivot quickly if the weather shifts.",
  ];
}

function getDefaultRingGuide() {
  return [
    "Choose corrosion-resistant metals like platinum or 18k gold for beach humidity.",
    "Select a cut that shines in natural light, such as round brilliant or cushion. ",
    "Consider a secure ring box or a hidden display that protects the ring until the reveal.",
    "Match the ring style to your partner's everyday jewelry for a seamless look.",
    "Think about comfort and durability if the proposal includes walking on sand or outdoors. ",
  ];
}

function getDefaultCostGuideText(proposal: ProposalIdea) {
  return `How Much Does A ${proposal.title} Cost?

A beach sunset proposal can be designed for nearly any budget. The core cost drivers are location access, photography, florals, setup labor and any celebration elements that follow the proposal. The choice of private beach access, luxury decor, a live musician, or a full production team will move the price between budget, mid-range, luxury and ultra-luxury experiences.

Budget proposals usually focus on atmosphere and emotion rather than extravagant details. For $200-$500, you can choose a scenic stretch of public beach or a resort with a small, simple setup. Use candles, soft lighting and a trusted photographer for a memorable moment that feels intimate, personal and cinematic without high expense.

Mid-range proposals typically run from $500-$2,000. At this level, you can add professional styling, a more polished flower installation, a dedicated photographer or videographer, and a private dining or picnic area. This budget allows for stronger coordination and a smoother overall experience.

A luxury beach sunset proposal, from $2,000 to $10,000, includes private access, premium florals, custom lighting, a refined dining experience and higher-end vendors. This is the range where the proposal feels truly elevated, with details curated to reflect your relationship and the destination.

Ultra-luxury proposals, above $10,000, bring a full concierge-level experience. Think private yacht transfers, bespoke floral architecture, a live musician, a custom chef-prepared meal, and a fully managed evening that feels effortless. The cost is worth it when the goal is a cinematic, unforgettable moment that feels rare and luxurious.

This section is about balancing emotional impact with smart spending. Invest in the details that support the memory — the ring reveal, the sunset view, the photography and the after-proposal celebration — while keeping the experience thoughtful and true to the couple.
`;
}

function getDefaultDestinationGuide(proposal: ProposalIdea) {
  return `The best beaches for a sunset proposal blend privacy, dramatic light and easy access. Choose a location where the shore feels intimate and the horizon creates a cinematic backdrop.

Maldives: Soft white sand, calm turquoise water and private resort beaches make the Maldives a top choice. Many resorts can reserve their shoreline for a private setup, giving the proposal a truly exclusive feel.

Bali: Bali offers dramatic coastlines, luxury villa estates and golden hour sunsets that feel incredible in photos. A private beach club or quiet coastline can deliver both romance and privacy.

Santorini: Known for its iconic sunsets and white architecture, Santorini can also create beautiful beach-adjacent proposal moments with warm sky colors and a peaceful atmosphere.

Goa: Goa offers tropical charm, gentle ocean breezes and a relaxed vibe. Choose a less crowded stretch or a luxury resort beach to keep the proposal quiet and romantic.

Maui: Maui combines lush island scenery with gorgeous sunsets and upscale resorts. The island feels like a luxury destination where a sunset proposal naturally becomes part of an unforgettable getaway.
`;
}

function getDefaultPhotographyGuide(proposal: ProposalIdea) {
  return `Beach proposal photography should capture both the emotion of the moment and the setting that makes it unforgettable. Focus on light, movement, and the details that tell the story.

Start with the arrival. Documentary-style photos of the couple walking toward the setup, hand-in-hand, create a sense of anticipation. The movement of the waves and the warm glow of the sky make these images feel cinematic.

Capture the ring reveal with close-ups and reaction shots. The split second when the ring appears is often the most emotional, so the photographer should be ready to move quietly and capture every expression.

Use silhouettes against the sunset for dramatic imagery. The outline of the couple, with the sky on fire behind them, creates a timeless and romantic final image that looks stunning in every gallery.

Don’t forget the details. Photos of the ring in the sand, the decor elements, the floral pathway and the champagne setup help tell the full story. These supporting images are what make the album feel complete.
`;
}

function getDefaultDecorationGuide(proposal: ProposalIdea) {
  return `Decoration for a beach sunset proposal should feel luxurious, comfortable and natural. The goal is to enhance the location without overpowering it.

A rose petal pathway and soft candle glow create a romantic entrance that feels intentional and elegant. Keep the palette warm with creams, blush and gold accents that complement the sunset light.

A luxury picnic or lounge area with plush pillows, low tables and soft textiles can turn the beach into a relaxing celebration space. The more comfortable the setup, the easier it is to linger after the proposal.

Fairy lights and lanterns add warmth after the sun goes down. Use them sparingly so the proposal remains focused on the couple, but strong enough that the space continues to feel inviting and magical.
`;
}

function getDefaultProposalSpeechExtended(proposal: ProposalIdea) {
  return `A full proposal speech should feel like a conversation, not a script. Begin by naming the qualities that made you certain this person is the one. Mention their kindness, the way they support you, and the small habits that turned ordinary days into meaning.

Use imagery from the beach to anchor the speech. Compare the steady rhythm of the waves to how your love keeps returning, or mention how the sunset feels like the promise of every new day you want to share together.

Then look forward. Talk about the memories you want to create, the adventures ahead, and the ways you will continue to grow as a team. A long speech does not need to be complicated; it needs to feel genuine, hopeful and rooted in the partnership you already have.

Finish by asking the question clearly and lovingly. Say that you want them as your partner for every sunrise and sunset, every quiet evening and every celebration. Let the words flow from your heart and trust that the moment will make them feel how much you care.
`;
}

function getDefaultLuxuryExperience(proposal: ProposalIdea) {
  return `Turning a beach sunset proposal into a luxury experience is about elevated service, thoughtful details and a sense of ease.

A private chef can create a dinner that feels personal and indulgent, with food that tastes as special as the evening feels. A live musician adds an emotional layer without overpowering the moment.

Drone coverage, a private lounge and a dedicated attendant help the evening feel curated. These details make the experience feel high-end while allowing the couple to stay present.
`;
}

function getDefaultMistakesToAvoidGuide(proposal: ProposalIdea) {
  return `Some of the most common mistakes are easy to avoid with a little planning.

Choosing a crowded beach can make the proposal feel less intimate. Pick a private or reserved location instead.

Forgetting the weather backup is risky for outdoor proposals. Prepare an alternate venue so the moment does not depend entirely on the sky.

Ignoring lighting needs can make photos look flat once the sun sets. Add soft lanterns and warm light to keep the scene glowing.
`;
}

function getDefaultAfterProposalGuide(proposal: ProposalIdea) {
  return `After the proposal, the experience should continue with celebration, reflection and comfort.

Celebrate with a toast, a dessert, or a quiet walk along the shoreline. The first minutes after the answer are a chance to savor the new engagement together.

Take photos, call the people who matter, and plan a relaxed finish to the evening. A thoughtful after-proposal plan helps the memory last longer.
`;
}

function getDefaultComparisonIdeas(proposal: ProposalIdea) {
  return [
    `${proposal.title} vs Yacht Proposal`,
    `${proposal.title} vs Rooftop Proposal`,
    `${proposal.title} vs Mountain Proposal`,
    `Beach Proposal vs Garden Proposal`,
    `Private Proposal vs Public Proposal`,
  ];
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
      question: "Can I bring family?",
      answer: "Yes, if your partner prefers a shared celebration. For a surprise proposal, coordinate with family in advance and choose a private area where the reveal can still feel intimate.",
    },
    {
      question: "How long should the speech be?",
      answer: "Aim for one to two minutes of heartfelt words. Focus on your shared journey, why this moment matters and why you want to spend your future together.",
    },
    {
      question: "Is sunset the best time?",
      answer: "Sunset is popular for photography and romance, but golden hour before sunset or early evening after dinner can be equally beautiful and less crowded.",
    },
    {
      question: "How do I keep the proposal a surprise?",
      answer: "Keep planning details limited to trusted vendors and friends. Use a plausible excuse for the outing and keep the ring separate from other bags until the moment arrives.",
    },
    {
      question: "Should I include a celebration after the proposal?",
      answer: "Yes. A small celebration right after the proposal keeps the energy high and lets you savor the moment with champagne, dessert or a private dinner.",
    },
    {
      question: "How do I choose the right proposal location?",
      answer: "Choose a location that feels meaningful to your relationship, offers privacy, and allows you to control the mood with lighting, decor and timing.",
    },
  ];
}

function getDefaultSeoOverview(proposal: ProposalIdea) {
  return `A ${proposal.title.toLowerCase()} needs more than pretty styling. It needs intentional planning that considers timing, weather, budget, photography, music and the partner's true preferences.

For every beach proposal, the location is the first priority. Choose a private stretch of shoreline with strong sunset views and a clear backup plan in case weather changes. Build the rest of the evening around that setting so the experience feels seamless.

A strong proposal also includes emotional preparation. Decide what you want to say, how you want to support the surprise, and which details will make your partner feel understood. The right speech, a thoughtful ring reveal and a welcoming celebration afterward transform a beautiful setup into a truly memorable story.

This page covers the full proposal journey: budget options, location recommendations, weather planning, ring advice, photography tips, timeline steps, comparison ideas and FAQs. Use these sections to move from a generic romantic idea to a detailed strategy that answers search intent and helps couples plan a real, high-value proposal. `;
}

export async function generateMetadata({
  params,
}: Props) {
  const { slug } = await params;

  const proposal = proposalIdeas.find(
    (item) => item.slug === slug
  );

  if (!proposal) {
    return {};
  }

  const url = `https://myloveverse.com/proposal-ideas/${proposal.slug}`;

  return {
    title: `${proposal.title} Proposal Idea | LoveVerse`,
    description: proposal.description,

    keywords: [
      proposal.title,
      proposal.category,
      "Proposal Ideas",
      "Romantic Proposal Ideas",
      "Luxury Proposal Ideas",
      "Proposal Planning",
      "Engagement Ideas",
      "Marriage Proposal",
      "LoveVerse",
    ],

    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title: `${proposal.title} Proposal Idea | LoveVerse`,
      description: proposal.description,
      url,
      siteName: "LoveVerse",
      type: "article",

      images: [
        {
          url: proposal.image,
          width: 1200,
          height: 630,
          alt: proposal.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: proposal.title,
      description: proposal.description,
      images: [proposal.image],
    },
  };
}

export default async function ProposalDetailPage({
  params,
}: Props) {

  const { slug } = await params;

  const proposal = proposalIdeas.find(
    (item) => item.slug === slug
  );
if (!proposal) {
    return (
      <div className="pt-40 text-center">
        Proposal not found
      </div>
    );
  }
  const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: proposal.title,
  description: proposal.description,
  image: proposal.image,
  author: {
    "@type": "Organization",
    name: "LoveVerse",
  },
  publisher: {
    "@type": "Organization",
    name: "LoveVerse",
  },
  mainEntityOfPage: `https://myloveverse.com/proposal-ideas/${proposal.slug}`,
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://myloveverse.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Proposal Ideas",
      item: "https://myloveverse.com/proposal-ideas",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: proposal.title,
      item: `https://myloveverse.com/proposal-ideas/${proposal.slug}`,
    },
  ],
};

  const proposalTimeline: string[] = proposal.timeline ?? [
    "Planning Week",
    "Book Location",
    "Prepare Decorations",
    "Sunset Arrival",
    "Proposal Moment",
    "Celebrate Together",
  ];

  const proposalChecklist = proposal.proposalChecklist ?? [
    "Venue ready and decorated",
    "Ring safely hidden",
    "Photographer confirmed",
    "Backup weather plan",
    "Dinner or celebration booked",
    "Transportation arranged",
  ];

  const budgetBreakdown = proposal.budgetBreakdown ?? [
    { label: "Budget Friendly", range: "$200-$500" },
    { label: "Mid Range", range: "$500-$2000" },
    { label: "Luxury", range: "$2000-$10000+" },
    { label: "Ultra Luxury", range: "$10000+" },
  ];

  const commonMistakes = proposal.commonMistakes ?? [
    "Choosing crowded locations",
    "Ignoring weather forecasts",
    "No backup plan",
    "Bad timing",
    "Poor lighting",
  ];

  const bestForTags = [
    "Luxury Couples",
    proposal.category,
    "Travel Lovers",
    "Intimate Moments",
  ];

  const quickFacts = proposal.quickFacts ?? [
    { label: "Proposal Type", value: proposal.category },
    { label: "Budget", value: "$$$" },
    { label: "Planning", value: "2-3 Weeks" },
    { label: "Best Time", value: "Sunset" },
    { label: "Difficulty", value: "Easy" },
    { label: "Luxury Level", value: "★★★★☆" },
  ];

  const glanceFacts = [
    { label: "BEST FOR", value: "Luxury Couples" },
    { label: "BUDGET", value: quickFacts.find((fact) => fact.label === "Budget")?.value ?? "$$$" },
    { label: "PLANNING", value: quickFacts.find((fact) => fact.label === "Planning")?.value ?? "2-3 Weeks" },
    { label: "BEST TIME", value: quickFacts.find((fact) => fact.label === "Best Time")?.value ?? "Sunset" },
    { label: "LUXURY", value: quickFacts.find((fact) => fact.label === "Luxury Level")?.value ?? "★★★★☆" },
  ];

  const planningGuide = proposal.planningGuide ?? `How To Plan A ${proposal.title}

Start with the location, because the right setting is the foundation of every memorable proposal. Choose a place that feels personal and cinematic, with natural light, privacy and enough space for your decorations, photography and celebration. Whether you are on a beach, rooftop, yacht or mountain top, the setting should feel effortless and add to the story instead of overpowering it.

Timing is everything. Aim for a sunset, golden hour or early evening moment when the light feels romantic and the atmosphere is calm. Book the venue, photographer and any vendors at least two to three weeks in advance. If the location is outdoors, check weather patterns ahead of time and have a backup plan ready so you can move indoors or shift the schedule without losing the emotion.

Weather can make or break the proposal, so prepare carefully. If you are planning a beach, garden or mountain proposal, choose a season with predictable skies. Bring a few weather-friendly extras such as umbrellas, warm shawls or portable heaters when needed. Confirm arrival, setup and vendor windows early so everyone can follow the same timeline with minimal stress.

Photography is part of the memory. Decide whether you want a hidden photographer, an aerial film crew or a guided portrait session after the moment. Share your vision with the photographer before the day, including the key moments you want captured: the arrival, the ring reveal, the reaction and the celebration afterward. Good photography helps the proposal feel cinematic and ensures those emotions are preserved forever.

Decorations should support the mood without overwhelming the moment. Focus on one or two luxury details: candles, rose petals, fairy lights, a lounge area, a private dining table or an elegant floral arch. Keep the styling cohesive and use soft textures, warm tones and premium materials that feel romantic and polished.

Music creates the emotional backdrop. Choose a playlist, live musician or curated soundscape that matches the proposal energy. Soft acoustic songs work beautifully for intimate proposals, while a string quartet or violin can elevate a luxury experience. Make sure the music is audible without overpowering your words.

Backup plans are essential. Every outdoor and travel proposal should include an alternate date or location, backup vendors and a discreet way to communicate changes. A single weather shift should not spoil the moment. Have an easy route back to a restaurant, hotel or covered venue so the evening can continue smoothly no matter what.

In the final days, keep the surprise. Confirm every detail, but avoid overwhelming yourself with last-minute changes. The most unforgettable proposals feel thoughtfully planned, emotionally authentic and beautifully paced. When you create a plan with location, timing, weather, photography, decorations, music and backup options all working together, the result is a cinematic proposal that feels luxurious, personal and unforgettable.`;

  const proposalSpeech = proposal.proposalSpeech ?? {
    short: `The simplest speech can still be the most meaningful. Start with the moment you first knew this was the person you wanted to spend your life with. Mention the details that prove you were paying attention — the way they laugh, the support they give and the small routines that mean the most. Then move smoothly into your intent: sharing the rest of your future, side by side, and asking them to marry you. Keep it honest, sincere and grounded in your shared story.

This short speech works well for a beach proposal because it does not overwhelm the setting. The sound of the waves and the warmth of the sunset will carry your words. Speak slowly, pause when possible, and let the moment breathe so your partner can feel how much this question matters.`,
    romantic: `A romantic speech should feel like a story you are telling about the two of you. Begin by naming the small ordinary moments that became extraordinary because of them — long walks, late-night talks, the way your world became softer and richer over time. Describe how the beach, the sunset and the quiet beauty of this moment mirror the way your love feels: warm, endless and unforgettable.

Then say why you want every future adventure to begin from this day. Use imagery that matches the setting — mention the horizon, the tide and the light. Finish by asking them to keep building this story with you. The goal is to make the proposal feel like the most natural next chapter in the life you already share.`,
    luxury: `A luxury speech should feel elevated but still deeply personal. Begin with the care that went into planning the evening: selecting the perfect location, the flowers, the sunset hour, and the vendors who helped make this feel effortless. Speak about the feeling of being surrounded by beauty and how it honors the life you want to build together.

Then move into why your partner is your favorite part of every luxury moment. Reference the way their presence makes even the most stunning setting feel like home. Share your gratitude for the way they have loved you and the future you see with them by your side. Close by asking them to marry you and promising to make every celebration, no matter how grand, feel just as personal and intimate.`,
    emotional: `An emotional speech dives deeper into the heart of your relationship. Start with a memory that shaped you — a challenge you faced, the first time you said “I love you,” or the way they were there when you needed them most. Describe how those moments made you certain that your lives are better together.

Then share how your partner has changed you and how the idea of forever feels right with them. Your words should reflect vulnerability, honesty and the deep trust you feel. When you ask the question, let the emotion be raw and real. It is okay if your voice breaks. That authenticity is what makes this moment unforgettable, especially against the backdrop of a beautiful sunset and the ocean beyond.`,
  };

  const photographyIdeas = proposal.photographyIdeas ?? [
    "Walking toward setup",
    "Ring reveal moment",
    "Reaction and emotion",
    "Celebration with champagne",
    "Sunset portraits",
    "Couple silhouette with sunset",
    "Ring detail on the sand",
  ];

  const seoContent = proposal.seoContent ?? getDefaultSeoOverview(proposal);
  const costGuideText = proposal.costGuide ?? getDefaultCostGuideText(proposal);
  const destinationGuide = proposal.destinationGuide ?? getDefaultDestinationGuide(proposal);
  const photographyGuide = proposal.photographyGuide ?? getDefaultPhotographyGuide(proposal);
  const decorationGuide = proposal.decorationGuide ?? getDefaultDecorationGuide(proposal);
  const proposalSpeechExtended = proposal.proposalSpeechExtended ?? getDefaultProposalSpeechExtended(proposal);
  const luxuryExperience = proposal.luxuryExperience ?? getDefaultLuxuryExperience(proposal);
  const mistakesToAvoidGuide = proposal.mistakesToAvoidGuide ?? getDefaultMistakesToAvoidGuide(proposal);
  const afterProposalGuide = proposal.afterProposalGuide ?? getDefaultAfterProposalGuide(proposal);
  const locationGuide = proposal.locationGuide ?? getDefaultLocationGuide(proposal);
  const weatherGuide = proposal.weatherGuide ?? getDefaultWeatherGuide();
  const ringGuide = proposal.ringGuide ?? getDefaultRingGuide();
  const destinationLinks = proposal.destinationLinks ?? getDefaultDestinationLinks(proposal.category);
  const comparisonIdeas = proposal.comparisonIdeas ?? getDefaultComparisonIdeas(proposal);

  const faqItems = [
    ...(proposal.faqs ?? getDefaultFaqItems()),
    ...(proposal.faqExtended ?? []),
  ];

  const bestSeasons = proposal.bestSeasons ?? [
    `${proposal.category} In Summer`,
    `${proposal.category} In Winter`,
    `${proposal.category} In Monsoon`,
    `${proposal.category} At Sunset`,
  ];

  const bestTimes = proposal.bestTimes ?? [
    "Golden Hour",
    "Sunset",
    "Early Evening",
    "After Dinner",
  ];

  const luxuryUpgrades = proposal.luxuryUpgrades ?? [
    "Private violinist",
    "Drone photography",
    "Luxury picnic setup",
    "Champagne celebration",
    "Private fireworks",
  ];

  const realLoveStory = proposal.realLoveStory ?? `When a couple chose this proposal style, they arrived quietly just before sunset and felt the moment shift from ordinary to extraordinary. Every detail had been arranged with care: soft candlelight, warm fabrics, personalized notes and a secluded location that made the evening feel entirely theirs.

The proposal itself was simple, honest and full of emotion. As the ring was revealed, the world around them softened and the only thing that mattered was the life they were choosing together. Tears came naturally, laughter followed, and the quiet embrace afterward felt like the beginning of a new chapter.

Afterward, they walked through the setup hand in hand, savoring the glow of the lights and the sounds of the evening. The photographs captured the moment perfectly — the surprise, the joy and the grace of two people agreeing to build the future together.

This story reminds us that the most powerful proposals are not defined by extravagance, but by thoughtful details, deep connection and a feeling of being fully present. When every element supports the emotion, the experience becomes unforgettable and the memory stays with you forever.`;

  const galleryImages = proposal.gallery.length
    ? proposal.gallery.slice(0, 3)
    : [proposal.image];

  const storyParagraphs = proposal.longStory?.split("\n\n") ?? [];
  const storyPullQuote =
    storyParagraphs.length > 1
      ? storyParagraphs[1]
      : storyParagraphs[0] ?? proposal.description;

  const whyItems = [
    {
      title: "Private atmosphere",
      description: "A romantic proposal is strongest when the setting feels intimate and intentional.",
    },
    {
      title: "Cinematic pacing",
      description: "Timing, lighting and small details create a natural rhythm that feels effortless.",
    },
    {
      title: "Thoughtful storytelling",
      description: "Every detail reinforces the couple’s story instead of distracting from the moment.",
    },
  ];

  const speechTabs = [
    { id: "short", label: "Short", text: proposalSpeech.short },
    { id: "romantic", label: "Romantic", text: proposalSpeech.romantic },
    { id: "luxury", label: "Luxury", text: proposalSpeech.luxury },
    { id: "emotional", label: "Emotional", text: proposalSpeech.emotional },
  ];

  const costFactors = [
    "Location access and privacy fees",
    "Photography and videography",
    "Floral styling and decor",
    "Dinner, entertainment and celebration details",
  ];

  const whereToSave = [
    "Choose a naturally beautiful location with fewer decoration needs.",
    "Keep your guest list small for a more intimate, cost-efficient setup.",
    "Use local florals and minimal fabrication for a refined look without excess.",
  ];

  const whereToSpend = [
    "Invest in photography to preserve the moment and share it later.",
    "Choose a premium location or private access for a truly memorable setting.",
    "Prioritize lighting, music and atmosphere over large production elements.",
  ];

  const faqSchema = faqItems.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(135deg,#faf7f5_0%,#fcfbfa_30%,#f7f6fb_60%,#ffffff_100%)] pt-[120px] pb-32"
    >
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(articleSchema),
  }}
/>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(breadcrumbSchema),
  }}
/>

{faqSchema && (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema),
    }}
  />
)}

      {/* BACKGROUND BLUR */}
      <div
        className="absolute left-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-[#ead8df]/30 blur-[140px]"
      />

      <div
        className="absolute bottom-[-120px] right-[-120px] h-[420px] w-[420px] rounded-full bg-[#ddd8e7]/30 blur-[140px]"
      />

      <div
        className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-14"
      >

       {/* HERO */}

      <div className="mt-6 overflow-hidden rounded-[24px] sm:rounded-[32px] lg:rounded-[42px] border border-[#eee5e9] bg-slate-950 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
        <div className="relative h-[230px] sm:h-[300px] lg:h-[360px]">
          <Image
            src={proposal.image}
            alt={proposal.title}
            fill
            sizes="(min-width: 1024px) 1100px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 mx-auto flex h-full max-w-[1100px] flex-col items-center justify-center px-6 sm:px-8 lg:px-14 text-center text-white">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.3em] text-[#f4c9d6] backdrop-blur-sm">
              <Heart size={15} />
              {proposal.category}
            </div>

            <h1 className="mt-6 max-w-[900px] text-[30px] sm:text-[38px] lg:text-[48px] font-black leading-[1.0] tracking-[-0.04em] text-white">
              {proposal.title}
            </h1>

            <p className="mt-4 max-w-[720px] text-[16px] sm:text-[17px] leading-[1.9] text-[#f1e8ec]">
              {proposal.content}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
              {proposal.atmosphere.split("•").map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[12px] font-semibold text-[#fde7f2] backdrop-blur-sm"
                >
                  {item.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ReadingProgress />

<section id="proposal-at-a-glance" className="mt-10 px-4 sm:px-6 lg:px-14">
  <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-[#f2e6eb] bg-white/95 p-4 shadow-[0_20px_60px_rgba(20,10,20,0.08)] sm:p-6 lg:p-8">
    <div className="grid gap-4 sm:grid-cols-5">
      {glanceFacts.map((fact, index) => (
        <div key={fact.label} className="rounded-[28px] bg-[#faf3f5] px-5 py-6 text-center sm:text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">
            {fact.label}
          </p>
          <p className="mt-4 text-[24px] font-black leading-tight text-[#5E3B4B] sm:text-[26px]">
            {fact.value}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

<section id="quick-facts" className="mt-10 px-4 sm:px-6 lg:px-14">
  <div className="mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-white shadow-[0_18px_70px_rgba(20,10,20,0.06)]">
    <div className="grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
      <div className="p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Proposal Snapshot</p>
        <h2 className="mt-4 text-[38px] sm:text-[44px] font-black tracking-[-0.06em] text-[#5E3B4B]">
          The luxury details that matter most
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {quickFacts.slice(0, 4).map((fact) => (
            <div key={fact.label} className="rounded-[24px] bg-[#faf5f6] px-6 py-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">{fact.label}</p>
              <p className="mt-4 text-[20px] font-black text-[#5E3B4B]">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
      <aside className="rounded-tr-[36px] rounded-br-[36px] bg-[#fff4f7] p-10">
        <div className="rounded-[32px] border border-[#f0d9df] bg-white p-8 shadow-[0_20px_60px_rgba(20,10,20,0.05)]">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#9b5c72]">Why this idea works</p>
          <p className="mt-5 text-[17px] leading-[1.9] text-[#5f4b57]">
            {proposal.title} is designed to feel romantic, memorable and effortless. The combination of private atmosphere, elegant planning and cinematic details makes it a proposal format that works for couples who want both luxury and emotion.
          </p>
          <div className="mt-8 space-y-3">
            {bestForTags.map((item) => (
              <span key={item} className="block rounded-full bg-[#fff7fb] px-4 py-3 text-sm font-semibold text-[#6d4c5f]">
                ✓ {item}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  </div>
</section>

<div className="mt-10 px-4 sm:px-6 lg:px-14">
  <div className="mx-auto flex flex-wrap items-center justify-center gap-3 rounded-full bg-white/70 px-4 py-3 text-sm font-semibold text-[#5f3f52] shadow-sm backdrop-blur-xl border border-white/70 sticky top-20 z-20">
    {[
      { href: "#story", label: "Story" },
      { href: "#planning-guide", label: "Planning" },
      { href: "#cost-guide", label: "Budget" },
      { href: "#destination-guide", label: "Destinations" },
      { href: "#proposal-timeline", label: "Timeline" },
      { href: "#proposal-speech", label: "Speech" },
      { href: "#faq", label: "FAQ" },
    ].map((link) => (
      <a key={link.href} href={link.href} className="rounded-full border border-[#f5dfe6] bg-white px-4 py-2 transition hover:border-[#ddb8c6] hover:bg-[#fff5f8]">
        {link.label}
      </a>
    ))}
  </div>
</div>

{/* STORY SECTION */}

<section id="story" className="mt-24 px-4 sm:px-6 lg:px-14">
  <div className="mx-auto max-w-4xl">
    <div className="space-y-10">
      <div className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Story Experience</p>
        <h2 className="text-[30px] md:text-[42px] font-black tracking-[-0.04em] text-[#5E3B4B]">
          A luxury proposal story with editorial rhythm
        </h2>
        <p className="text-[17px] leading-[1.95] text-[#6d5a65]">
          The strongest proposal ideas feel like a magazine feature: carefully paced, beautifully written and designed to highlight the emotional moment.
        </p>
      </div>

      {storyParagraphs.length > 0 && (
        <p className="text-[17px] leading-[1.95] text-[#5f4b57]">
          {storyParagraphs[0]}
        </p>
      )}

      {storyParagraphs.length > 1 && (
        <blockquote className="rounded-[28px] border border-[#d89a9f] bg-[#fff5f7] p-8 text-[22px] leading-[1.6] text-[#3d2d38]">
          “{storyPullQuote}”
        </blockquote>
      )}

     <div className="relative h-[420px] overflow-hidden rounded-[28px] border border-[#f0dde2] shadow-[0_10px_40px_rgba(20,10,20,0.05)]">
  <Image
    src={galleryImages[1] ?? proposal.image}
    alt="Proposal scene"
    fill
    sizes="(min-width: 1024px) 900px, 100vw"
    className="object-cover"
  />
</div>

      {storyParagraphs.slice(1, 4).map((paragraph, index) => (
        <p key={index} className="text-[17px] leading-[1.95] text-[#5f4b57]">
          {paragraph}
        </p>
      ))}

      <div className="rounded-[28px] bg-[#fff5f7] px-8 py-8">
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#9b5c72]">Story Highlights</p>
        <p className="mt-4 text-[18px] font-black text-[#5E3B4B]">What makes this proposal feel premium</p>
        <p className="mt-4 text-[17px] leading-[1.95] text-[#5f4b57]">
          {proposal.perfectFor}
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {proposal.atmosphere.split("•").map((item) => (
            <span key={item} className="inline-flex items-center rounded-full bg-white px-4 py-3 text-[15px] font-semibold text-[#5f4b57]">
              {item.trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
</section>

<div className="mt-24 h-px bg-gradient-to-r from-transparent via-[#e8d4d8] to-transparent" />

<section id="gallery" className="mt-24 px-4 sm:px-6 lg:px-14">
  <div className="mx-auto max-w-7xl">
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className="relative h-[420px] overflow-hidden rounded-[36px] bg-slate-100 shadow-[0_20px_60px_rgba(20,10,20,0.08)]">
        <Image src={galleryImages[0]} alt={proposal.title} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
      </div>
      <div className="grid gap-6">
        <div className="relative overflow-hidden rounded-[36px] bg-slate-100 shadow-[0_20px_60px_rgba(20,10,20,0.08)] h-[240px]">
          <Image src={galleryImages[1] ?? galleryImages[0]} alt={`${proposal.title} detail`} fill sizes="(min-width: 1024px) 320px, 100vw" className="object-cover" />
        </div>
        <div className="relative overflow-hidden rounded-[36px] bg-slate-100 shadow-[0_20px_60px_rgba(20,10,20,0.08)] h-[240px]">
          <Image src={galleryImages[2] ?? galleryImages[0]} alt={`${proposal.title} moment`} fill sizes="(min-width: 1024px) 320px, 100vw" className="object-cover" />
        </div>
      </div>
    </div>
  </div>
</section>

<section id="why-it-works" className="mt-24 bg-[#fff4f7] px-4 sm:px-6 lg:px-14">
  <div className="mx-auto max-w-4xl py-16 space-y-10">
    <div className="space-y-6">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Why It Works</p>
      <h2 className="text-[30px] md:text-[42px] font-black text-[#5E3B4B]">Why this proposal feels premium</h2>
      <div className="space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
        {seoContent.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>

    <div className="grid gap-6 sm:grid-cols-2">
      {whyItems.map((item) => (
        <div key={item.title} className="rounded-[28px] bg-white p-6 shadow-[0_10px_30px_rgba(20,10,20,0.06)]">
          <p className="text-[16px] font-black text-[#5E3B4B]">{item.title}</p>
          <p className="mt-3 text-[15px] leading-[1.9] text-[#5f4b57]">{item.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>

<section id="cost-guide" className="mt-24 bg-[#fff8fb] px-4 sm:px-6 lg:px-14">
  <div className="mx-auto max-w-4xl py-16 space-y-10">
    <div className="space-y-6">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Cost Guide</p>
      <h2 className="text-[30px] md:text-[42px] font-black text-[#5E3B4B]">Budget tiers and smart spending</h2>
      <div className="space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
        {costGuideText.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>

    <div className="grid gap-6 sm:grid-cols-2">
      {budgetBreakdown.map((item) => (
        <div key={item.label} className="rounded-[28px] bg-white p-6 shadow-[0_10px_30px_rgba(20,10,20,0.06)]">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#9b5c72]">{item.label}</p>
          <p className="mt-4 text-[20px] font-black text-[#5E3B4B]">{item.range}</p>
          <p className="mt-3 text-[15px] leading-[1.9] text-[#5f4b57]">{item.details}</p>
        </div>
      ))}
    </div>

    <div className="rounded-[28px] bg-[#fff7fa] p-6 shadow-[0_10px_30px_rgba(20,10,20,0.06)]">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Cost Factors</p>
      <ul className="mt-6 space-y-3 text-[17px] leading-[1.9] text-[#5f4b57]">
        {costFactors.map((item) => (
          <li key={item} className="rounded-[20px] bg-white px-4 py-3">{item}</li>
        ))}
      </ul>
    </div>

    <div className="grid gap-6 sm:grid-cols-2">
      <div className="rounded-[28px] bg-white p-6 shadow-[0_10px_30px_rgba(20,10,20,0.06)]">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Where To Save</p>
        <ul className="mt-6 space-y-3 text-[17px] leading-[1.9] text-[#5f4b57]">
          {whereToSave.map((item) => (
            <li key={item} className="rounded-[20px] bg-[#fff7fb] px-4 py-3">{item}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-[28px] bg-white p-6 shadow-[0_10px_30px_rgba(20,10,20,0.06)]">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Where To Spend</p>
        <ul className="mt-6 space-y-3 text-[17px] leading-[1.9] text-[#5f4b57]">
          {whereToSpend.map((item) => (
            <li key={item} className="rounded-[20px] bg-[#fff7fb] px-4 py-3">{item}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
</section>

<section id="destination-guide" className="mt-24 px-4 sm:px-6 lg:px-14 bg-[#fff5f7]">
  <div className="mx-auto max-w-4xl py-16 space-y-10">
    <div className="space-y-6">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Destination Guide</p>
      <h2 className="text-[30px] md:text-[42px] font-black text-[#5E3B4B]">Best places for a {proposal.category}</h2>
      <div className="space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
        {destinationGuide.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl">
      {locationGuide.map((item) => (
        <div key={item} className="rounded-[28px] bg-white p-6 shadow-[0_10px_30px_rgba(20,10,20,0.06)]">
          <p className="text-[16px] font-semibold text-[#5E3B4B] leading-[1.7]">{item}</p>
        </div>
      ))}
    </div>
  </div>
</section>

<section id="weather-guide" className="mt-24 rounded-[42px] border border-[#ece4e8] bg-white/90 p-7 sm:p-10 lg:p-14 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
  <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
        Weather Planning
      </p>
      <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#5E3B4B]">
        What If It Rains?
      </h2>
      <p className="mt-6 max-w-[620px] text-[17px] leading-[1.95] text-[#6d5a65]">
        Every outdoor proposal needs a weather backup plan. These practical steps help you keep the moment romantic even if weather changes unexpectedly.
      </p>
    </div>
    <div className="space-y-4">
      {weatherGuide.map((item) => (
        <div key={item} className="rounded-[32px] border border-[#f1e7eb] bg-[#fff7fa] p-7">
          <p className="text-[17px] font-semibold text-[#5E3B4B]">{item}</p>
        </div>
      ))}
    </div>
  </div>
</section>

<section id="ring-guide" className="mt-24 rounded-[42px] border border-[#ece4e8] bg-[#fff8fb] p-7 sm:p-10 lg:p-14 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
  <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
        Ring Guide
      </p>
      <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#5E3B4B]">
        Best Engagement Rings For A {proposal.category}
      </h2>
      <p className="mt-6 max-w-[620px] text-[17px] leading-[1.95] text-[#6d5a65]">
        Choose a ring that suits the setting, the season and your partner&apos;s everyday style. These tips are ideal for beach and luxury proposals where comfort and shine both matter.
      </p>
    </div>
    <div className="space-y-4">
      {ringGuide.map((item) => (
        <div key={item} className="rounded-[32px] border border-[#f1e7eb] bg-white p-7">
          <p className="text-[17px] font-semibold text-[#5E3B4B]">{item}</p>
        </div>
      ))}
    </div>
  </div>
</section>

<section id="destination-links" className="mt-24 px-4 sm:px-6 lg:px-14 bg-white">
  <div className="mx-auto max-w-7xl py-16 rounded-[36px] border border-[#ece4e8] bg-[#fff7fb] p-10 shadow-[0_18px_70px_rgba(20,10,20,0.08)]">
    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Destination Cards</p>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {destinationLinks.map((link) => (
        <Link key={link.href} href={link.href} className="rounded-[28px] bg-white px-6 py-6 text-[16px] font-semibold text-[#5f4b57] shadow-[0_15px_40px_rgba(20,10,20,0.06)] transition hover:-translate-y-1 hover:bg-[#fdf1f5]">
          {link.label}
        </Link>
      ))}
    </div>
  </div>
</section>

<section id="comparison-guide" className="mt-24 px-4 sm:px-6 lg:px-14 bg-[#fff5f7]">
  <div className="mx-auto max-w-7xl py-16 rounded-[36px] border border-[#ece4e8] bg-white p-10 shadow-[0_18px_70px_rgba(20,10,20,0.08)]">
    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">Proposal Comparisons</p>
    <h2 className="mt-4 text-[34px] font-black text-[#5E3B4B]">Compare proposal styles</h2>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {comparisonIdeas.map((item) => (
        <div key={item} className="rounded-[28px] bg-[#fff7fb] px-6 py-6 text-[17px] font-semibold text-[#5f4b57] shadow-[0_15px_40px_rgba(20,10,20,0.06)]">
          {item}
        </div>
      ))}
    </div>
  </div>
</section>

<section
  id="proposal-timeline"
  className="mt-24 px-4 sm:px-6 lg:px-14"
>
  <div className="mx-auto max-w-6xl space-y-8">
    <div className="space-y-4">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#9b5c72]">
        Proposal Timeline
      </p>
      <h2 className="text-[30px] md:text-[42px] font-black tracking-[-0.04em] text-[#5E3B4B]">
        The perfect proposal sequence
      </h2>
      <p className="max-w-3xl text-[17px] leading-[1.95] text-[#6d5a65]">
        A step-by-step romantic timeline helps the proposal feel effortless, cinematic and beautifully paced.
      </p>
    </div>

    <div className="overflow-hidden rounded-[28px] bg-[#faf7f8] p-6 shadow-[0_10px_30px_rgba(20,10,20,0.06)]">
      <div className="relative overflow-x-auto">
        <div className="min-w-[720px] py-8">
          <div className="relative">
            <div className="absolute left-6 right-6 top-1/2 h-[2px] bg-[#e9d7db]" />
            <div className="flex min-w-[720px] items-center justify-between gap-8">
              {proposalTimeline.map((step, index) => (
                <div key={step} className="relative flex min-w-[140px] flex-col items-center text-center">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#8c2548] to-[#d95d7d] text-base font-black text-white shadow-[0_10px_30px_rgba(140,37,72,0.3)]">
                    {index + 1}
                  </div>
                  <div className="mt-4 text-[15px] font-semibold text-[#5E3B4B] leading-[1.4]">
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section
  id="planning-guide"
  className="mt-24 rounded-[42px] border border-[#ece4e8] bg-white/90 p-7 sm:p-10 lg:p-14 shadow-[0_10px_60px_rgba(20,10,20,0.04)]"
>
  <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
        Planning Guide
      </p>
      <h2 className="mt-4 text-[42px] sm:text-[52px] font-black tracking-[-0.06em] text-[#5E3B4B]">
        How To Plan A {proposal.title}
      </h2>
      <p className="mt-6 max-w-[580px] text-[17px] leading-[1.9] text-[#6d5a65]">
        Follow this complete plan to create a proposal that feels natural, romantic and fully thought-through. From location to logistics, every step is designed to help you deliver an unforgettable experience.
      </p>
    </div>

    <div className="space-y-5 rounded-[32px] border border-[#f1e7eb] bg-[#fff7fa] p-7">
      {quickFacts.slice(0, 3).map((fact) => (
        <div key={fact.label} className="rounded-[24px] bg-white px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b5c72]">
            {fact.label}
          </p>
          <p className="mt-3 text-[18px] font-black text-[#5E3B4B]">
            {fact.value}
          </p>
        </div>
      ))}
    </div>
  </div>

  <div className="mt-10 space-y-8 text-[16px] leading-[1.95] text-[#5f4b57]">
    {planningGuide.split("\n\n").map((paragraph, index) => (
      <p key={index}>{paragraph}</p>
    ))}
  </div>
</section>

<section id="proposal-checklist" className="mt-24 max-w-[1140px] px-4 sm:px-6 lg:px-0">
  <div className="mx-auto space-y-8">
    <div className="rounded-[32px] border border-[#ece4e8] bg-white p-8 shadow-[0_10px_40px_rgba(20,10,20,0.04)]">
      <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
        Proposal Checklist
      </p>
      <h3 className="mt-4 text-[26px] sm:text-[30px] font-black text-[#5E3B4B]">
        Ready Every Moment
      </h3>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {proposalChecklist.map((item) => (
          <li key={item} className="rounded-[24px] border border-[#f1e7eb] bg-[#fcfafb] px-5 py-4 text-[17px] font-semibold text-[#5f4b57]">
            {item}
          </li>
        ))}
      </ul>
    </div>

    <div className="rounded-[32px] border border-[#ece4e8] bg-white p-8 shadow-[0_10px_40px_rgba(20,10,20,0.04)]">
      <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
        Budget Breakdown
      </p>
      <h3 className="mt-4 text-[26px] sm:text-[30px] font-black text-[#5E3B4B]">
        Planning for every style
      </h3>
      <div className="mt-8 space-y-4">
        {budgetBreakdown.map((item) => (
          <div key={item.label} className="flex items-center justify-between rounded-[24px] border border-[#f2e7eb] bg-[#fff7fb] px-5 py-4">
            <p className="font-semibold text-[#4f4048]">{item.label}</p>
            <p className="text-base font-bold text-[#5E3B4B]">{item.range}</p>
          </div>
        ))}
      </div>
    </div>

    <div id="common-mistakes" className="rounded-[32px] border border-[#ece4e8] bg-[#fff7fa] p-8 shadow-[0_10px_40px_rgba(20,10,20,0.04)]">
      <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
        Mistakes To Avoid
      </p>
      <h3 className="mt-4 text-[26px] sm:text-[30px] font-black text-[#5E3B4B]">
        Keep the moment flawless
      </h3>
      <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
        {mistakesToAvoidGuide.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {commonMistakes.map((item) => (
          <li key={item} className="rounded-[24px] bg-white px-5 py-4 text-[16px] font-semibold text-[#5f4b57] shadow-[0_8px_20px_rgba(20,10,20,0.03)]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  </div>
</section>

<section id="proposal-speech" className="mt-24 max-w-5xl">
  <div className="rounded-[42px] border border-[#ece4e8] bg-white p-10 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
      Proposal Speech Ideas
    </p>
    <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#5E3B4B]">
      What To Say During A {proposal.category}
    </h2>
    <div className="mt-10 grid gap-4">
      {speechTabs.map((tab) => (
        <div key={tab.id} className="rounded-[32px] border border-[#f1e7eb] bg-[#fff7fb] p-4 shadow-sm transition-all duration-300 hover:border-[#d95d7d] hover:bg-white">
          <input
            id={`speech-tab-${tab.id}`}
            type="radio"
            name="speech-tab"
            className="sr-only peer"
            defaultChecked={tab.id === "short"}
          />
          <label
            htmlFor={`speech-tab-${tab.id}`}
            className="flex cursor-pointer items-center justify-between gap-4 px-3 py-4 text-[15px] font-semibold uppercase tracking-[0.25em] text-[#8c2548] transition-colors duration-300 peer-checked:bg-[#8c2548] peer-checked:text-white peer-checked:shadow-[0_10px_30px_rgba(140,37,72,0.18)]"
          >
            {tab.label}
            <span className="rounded-full border border-[#8c2548] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em]">
              Tap to view
            </span>
          </label>
          <div className="mt-5 hidden rounded-[24px] border border-[#f1e7eb] bg-[#fcfafb] p-6 text-[17px] leading-[1.95] text-[#5f4b57] peer-checked:block">
            {tab.text}
          </div>
        </div>
      ))}
    </div>
    {proposalSpeechExtended && (
      <div className="mt-10 rounded-[32px] border border-[#f1e7eb] bg-[#fcfafb] p-10">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b5c72]">
          Full Proposal Speech
        </p>
        <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
          {proposalSpeechExtended.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    )}
  </div>
</section>

<section id="photography-ideas" className="mt-24 max-w-5xl">
  <div className="rounded-[42px] border border-[#ece4e8] bg-[#fff7fa] p-10 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
      Photography Ideas
    </p>
    <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#5E3B4B]">
      Best Photos To Capture
    </h2>
    {photographyGuide && (
      <div className="mt-8 space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
        {photographyGuide.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    )}
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photographyIdeas.map((item) => (
        <div key={item} className="rounded-[32px] border border-[#f1e7eb] bg-white px-6 py-6 text-[17px] font-semibold text-[#5f4b57] shadow-[0_10px_30px_rgba(20,10,20,0.04)]">
          {item}
        </div>
      ))}
    </div>
  </div>
</section>

<section id="decoration-guide" className="mt-24 max-w-5xl">
  <div className="rounded-[42px] border border-[#ece4e8] bg-white p-10 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
      Decoration Guide
    </p>
    <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#5E3B4B]">
      Beach Decoration Ideas
    </h2>
    <div className="mt-10 space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
      {decorationGuide.split("\n\n").map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  </div>
</section>

<section id="best-season" className="mt-24 max-w-5xl">
  <div className="rounded-[42px] border border-[#ece4e8] bg-white p-10 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
      Best Season
    </p>
    <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#5E3B4B]">
      Seasonal Proposal Inspiration
    </h2>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {bestSeasons.map((season) => (
        <div key={season} className="rounded-[32px] border border-[#f1e7eb] bg-[#fff7fb] px-6 py-6 text-[17px] font-semibold text-[#5f4b57]">
          {season}
        </div>
      ))}
    </div>
  </div>
</section>

<section id="best-time" className="mt-24 max-w-5xl">
  <div className="rounded-[42px] border border-[#ece4e8] bg-[#fff7fa] p-10 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
      Best Time Of Day
    </p>
    <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#5E3B4B]">
      When This Proposal Shines Most
    </h2>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {bestTimes.map((time) => (
        <div key={time} className="rounded-[32px] border border-[#f1e7eb] bg-white px-6 py-6 text-[17px] font-semibold text-[#5f4b57]">
          {time}
        </div>
      ))}
    </div>
  </div>
</section>

<section id="luxury-upgrades" className="mt-24 max-w-5xl">
  <div className="rounded-[42px] border border-[#00000014] bg-[#12090f] p-10 shadow-[0_10px_60px_rgba(0,0,0,0.25)]">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#d7c18b]">
      Luxury Upgrade Ideas
    </p>
    <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#f9e7b9]">
      Premium Details That Elevate The Moment
    </h2>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {luxuryUpgrades.map((item) => (
        <div key={item} className="rounded-[32px] border border-[#3d2b1f] bg-[#1f161f] px-6 py-6 text-[17px] font-semibold text-[#f5e4b9] shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
          {item}
        </div>
      ))}
    </div>
  </div>
</section>

<section id="luxury-experience" className="mt-24 max-w-5xl">
  <div className="rounded-[42px] border border-[#ece4e8] bg-white p-10 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
      Luxury Experience
    </p>
    <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#5E3B4B]">
      How To Turn This Into A Luxury Proposal
    </h2>
    <div className="mt-10 space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
      {luxuryExperience.split("\n\n").map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  </div>
</section>

<section id="real-love-story" className="mt-24 max-w-5xl">
  <div className="rounded-[42px] border border-[#ece4e8] bg-white p-10 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
      Real Couple Inspiration
    </p>
    <h2 className="mt-4 text-[42px] sm:text-[52px] font-black tracking-[-0.06em] text-[#5E3B4B]">
      A Real Love Story That Brings It To Life
    </h2>
    <div className="mt-10 space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
      {realLoveStory.split("\n\n").map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  </div>
</section>

{afterProposalGuide && (
  <section id="after-proposal" className="mt-24 max-w-5xl">
    <div className="rounded-[42px] border border-[#ece4e8] bg-[#fff8fb] p-10 shadow-[0_10px_60px_rgba(20,10,20,0.04)]">
      <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
        After Proposal Guide
      </p>
      <h2 className="mt-4 text-[42px] sm:text-[52px] font-black tracking-[-0.06em] text-[#5E3B4B]">
        What To Do After The Proposal
      </h2>
      <div className="mt-10 space-y-6 text-[17px] leading-[1.95] text-[#5f4b57]">
        {afterProposalGuide.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  </section>
)}

<section className="mt-24 overflow-hidden rounded-[42px] border border-[#ece4e8] bg-white shadow-[0_10px_80px_rgba(20,10,20,0.04)] lg:flex lg:items-center">
  <div className="relative h-[420px] lg:w-1/2 lg:h-full">
    <div className="absolute inset-0">
      <Image
        src={galleryImages[0]}
        alt="Editorial moment"
        fill
        sizes="(min-width: 1024px) 720px, 100vw"
        className="object-cover"
      />
    </div>
  </div>
  <div className="space-y-6 p-10 lg:w-1/2">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
      Editorial Insight
    </p>
    <h2 className="text-[30px] sm:text-[38px] lg:text-[48px] font-black tracking-[-0.06em] text-[#5E3B4B]">
      The Art Of Romantic Timing
    </h2>
    <p className="text-[17px] leading-[1.95] text-[#6d5a65]">
      Luxury proposal design is not only about beautiful details; it is about the rhythm of each moment, the quiet pause before the question and the joy that follows. This editorial perspective helps you craft a proposal that feels cinematic, effortless and unmistakably yours.
    </p>
    <div className="rounded-[32px] border border-[#f0e5eb] bg-[#fff7fd] p-8">
      <p className="text-[16px] italic leading-[1.9] text-[#5f4b57]">
        “The perfect proposal isn&apos;t about perfection. It&apos;s about creating a moment that feels unmistakably yours.”
      </p>
      <p className="mt-6 text-sm uppercase tracking-[0.35em] text-[#9b5c72]">
        — LoveVerse
      </p>
    </div>
  </div>
</section>

<section className="mt-24">
  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
        Luxury Inspiration
      </p>
      <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[48px] font-black leading-[0.92] tracking-[-0.07em] text-[#5E3B4B]">
        Romantic Visual
        <span className="block bg-gradient-to-r from-[#7c2144] via-[#b53b68] to-[#ff7f81] bg-clip-text text-transparent">
          Gallery
        </span>
      </h2>
    </div>
    <p className="max-w-[520px] text-[17px] leading-[1.9] text-[#6d5a65]">
      Elegant visual inspiration beautifully curated to help couples imagine unforgettable proposal experiences and cinematic romantic moments.
    </p>
  </div>

  <div className="mt-14 grid gap-7 lg:grid-cols-[1.45fr_0.85fr]">
    <div className="group relative overflow-hidden rounded-[36px] border border-[#eee5e9] bg-white shadow-[0_10px_40px_rgba(20,10,20,0.04)]">
      <div className="relative h-[520px] w-full overflow-hidden">
        <Image
          src={galleryImages[0]}
          alt={proposal.title}
          fill
          sizes="(min-width: 1024px) 720px, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
    </div>
    <div className="grid gap-7">
      {galleryImages.slice(1).map((image, index) => (
        <div
          key={index}
          className="group relative overflow-hidden rounded-[36px] border border-[#eee5e9] bg-white shadow-[0_10px_40px_rgba(20,10,20,0.04)]"
        >
          <div className="relative h-[250px] overflow-hidden">
            <Image
              src={image}
              alt={proposal.title}
              fill
              sizes="(min-width: 1024px) 320px, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
        </div>
      ))}
    </div>
  </div>

</section>

<section id="faq" className="mt-28 max-w-5xl">
  <div className="rounded-[34px] border border-[#ece4e8] bg-white p-8 shadow-[0_10px_40px_rgba(20,10,20,0.04)]">
    <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
      Proposal FAQs
    </p>
    <h2 className="mt-4 text-[40px] sm:text-[52px] font-black tracking-[-0.06em] text-[#5E3B4B]">
      Everything couples ask before they pop the question
    </h2>
    <div className="mt-10 space-y-4">
      {faqItems.map((faq) => (
        <details key={faq.question} className="group overflow-hidden rounded-[28px] border border-[#f1e7eb] bg-[#fcfafb] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(20,10,20,0.08)]">
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-[18px] font-semibold text-[#5E3B4B] marker:hidden">
            {faq.question}
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e9d2d9] bg-white text-[#8c2548] transition-transform duration-300 group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="border-t border-[#f1e7eb] bg-white/80 px-6 py-5 text-[16px] leading-[1.9] text-[#5f4b57]">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  </div>
</section>

{/* RELATED PROPOSALS */}

<section id="related-ideas" className="mt-40">

  {/* HEADER */}

  <div
    className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
  >

    {/* LEFT */}

    <div className="max-w-[720px]">

      <p
        className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]"
      >
        More Inspiration
      </p>

      <h2
        className="mt-4 text-[38px] sm:text-[52px] lg:text-[64px] font-black leading-[0.95] tracking-[-0.06em] text-[#5E3B4B]"
      >
        Related Proposal

        <span
          className="block bg-gradient-to-r from-[#7c2144] via-[#b53b68] to-[#ff7f81] bg-clip-text text-transparent"
        >
          Ideas
        </span>
      </h2>

    </div>

    {/* RIGHT */}

    <p
      className="max-w-[500px] text-[16px] sm:text-[17px] leading-[1.9] text-[#6d5a65]"
    >
      Discover more luxury proposal concepts,
      cinematic romantic experiences and
      unforgettable storytelling moments
      beautifully curated by LoveVerse.
    </p>

  </div>

  {/* CARDS */}

  <div
    className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3"
  >

    {proposalIdeas
      .filter(
  (item) =>
    item.slug !== proposal.slug &&
    item.category === proposal.category
)
.slice(0, 3)
      .map((item) => (

        <Link
          key={item.slug}
          href={`/proposal-ideas/${item.slug}`}
          className="group overflow-hidden rounded-[34px] border border-[#ece3e7] bg-white shadow-[0_10px_35px_rgba(20,10,20,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(20,10,20,0.08)]"
        >

          {/* IMAGE */}

          <div className="relative h-[240px] w-full overflow-hidden">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(min-width: 768px) 340px, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>

          {/* CONTENT */}

          <div className="p-7">

            <p
              className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#9b5c72]"
            >
              {item.category}
            </p>

            <h3
              className="mt-4 text-[28px] sm:text-[32px] font-black leading-[1] tracking-[-0.05em] text-[#5E3B4B]"
            >
              {item.title}
            </h3>

            <p
              className="mt-5 line-clamp-3 text-[16px] leading-[1.8] text-[#655560]"
            >
              {item.description}
            </p>

            {/* CTA */}

            <div
              className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#8c2548]"
            >
              Explore Story

              <ArrowRight
                size={16}
                className="transition duration-300 group-hover:translate-x-1"
              />

            </div>

          </div>

        </Link>

    ))}

  </div>

</section>

<section className="mt-14 rounded-[32px] border border-[#e9dde2] bg-white p-8 shadow-[0_10px_40px_rgba(20,10,20,0.04)]">
  <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]">
    Explore Related Guides
  </p>
  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {[
      { href: "/travel/proposal-destinations", label: "Proposal Destinations" },
      { href: "/gifts", label: "Proposal Gifts" },
      { href: "/gifts/luxury-romantic-gifts", label: "Luxury Romantic Gifts" },
      { href: "/travel", label: "Travel Guides" },
      { href: "/love-stories", label: "Love Stories" },
      { href: "/gifts/soulmate-gifts", label: "Soulmate Gifts" },
      { href: "/wedding", label: "Wedding Ideas" },
    ].map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className="rounded-[24px] border border-[#f0e6ec] bg-[#fff7fb] px-5 py-4 text-sm font-semibold text-[#5e3d4c] transition hover:bg-[#fdf1f5]"
      >
        {link.label}
      </Link>
    ))}
  </div>
</section>

        {/* TIPS */}
      {/* PROPOSAL TIPS */}

<section id="proposal-tips" className="mt-36">

  {/* HEADER */}

  <div
    className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
  >

    <div>

      <p
        className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]"
      >
        Expert Inspiration
      </p>

      <h2
        className="mt-4 text-[40px] sm:text-[56px] lg:text-[68px] font-black leading-[0.95] tracking-[-0.06em] text-[#5E3B4B]"
      >
        Proposal

        <span
          className="block bg-gradient-to-r from-[#7c2144] via-[#b53b68] to-[#ff7f81] bg-clip-text text-transparent"
        >
          Tips
        </span>
      </h2>

    </div>

    <p
      className="max-w-[520px] text-[16px] sm:text-[17px] leading-[1.9] text-[#6d5a65]"
    >
      Luxury proposal experiences feel most unforgettable when emotion, atmosphere and meaningful details blend together naturally.
    </p>

  </div>

  {/* TIPS GRID */}

  <div
    className="mt-14 grid gap-6 md:grid-cols-2"
  >

    {proposal.tips.map((tip, index) => (

      <div
        key={tip}
        className="rounded-[34px] border border-[#ece4e8] bg-white p-8 shadow-[0_10px_35px_rgba(20,10,20,0.04)]"
      >

        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#7c2144] via-[#b53b68] to-[#ff7f81] text-xl font-black text-white">
          {index + 1}
        </div>

        <h3 className="mt-6 text-[22px] font-black text-[#5E3B4B]">
          {tip}
        </h3>

        <p className="mt-4 text-[16px] leading-[1.9] text-[#6d5a65]">
          This premium detail helps your proposal feel more confident, cinematic and fully planned.
        </p>

      </div>

    ))}

  </div>

</section>
<Link href="/travel/proposal-destinations">
Best Proposal Destinations
</Link>

<Link href="/travel/honeymoon-destinations">
Honeymoon Guides
</Link>

<Link href="/love-stories">
Love Stories
</Link>

{/* FINAL CTA */}

<section className="mt-40">

  <div
    className="relative overflow-hidden rounded-[48px] border border-[#eadfe4] bg-gradient-to-br from-[#fff8fa] via-white to-[#fff4f7] px-8 py-20 sm:px-14 lg:px-20 lg:py-24 text-center shadow-[0_20px_80px_rgba(20,10,20,0.05)]"
  >

    {/* BACKGROUND BLUR */}

    <div
      className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff7fa3]/20 blur-3xl"
    />

    {/* CONTENT */}

    <div className="relative z-10">

      <p
        className="text-sm font-bold uppercase tracking-[0.35em] text-[#9b5c72]"
      >
        Create Your Own Story
      </p>

      <h2
        className="mx-auto mt-6 max-w-[900px] text-[30px] sm:text-[44px] lg:text-[72px] font-black leading-[0.94] tracking-[-0.07em] text-[#5E3B4B]"
      >
        Design Your Dream

        <span
          className="block bg-gradient-to-r from-[#7c2144] via-[#b53b68] to-[#ff7f81] bg-clip-text text-transparent"
        >
          Proposal Experience
        </span>
      </h2>

      <p
        className="mx-auto mt-8 max-w-[760px] text-[16px] sm:text-[18px] leading-[2] text-[#6a5863]"
      >
        Transform your proposal into a cinematic
        romantic experience beautifully crafted
        with luxury storytelling, unforgettable
        visuals and emotionally immersive moments.
      </p>

      {/* BUTTONS */}

      <div
        className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
      >

        <Link
          href="/create"
          className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#7c2144] via-[#b53b68] to-[#ff7f81] px-9 py-5 text-lg font-bold text-white shadow-[0_15px_40px_rgba(181,59,104,0.35)] transition-all duration-300 hover:-translate-y-1"
        >
          Start Your Story

          <ArrowRight size={20} />
        </Link>

        <Link
          href="/proposal-ideas"
          className="inline-flex items-center gap-3 rounded-full border border-[#eadfe4] bg-white px-7 py-4 text-base font-semibold text-[#5c4a54] transition-all duration-300 hover:bg-[#fff7fa]"
        >
          Explore More Ideas
        </Link>

      </div>

    </div>

  </div>

</section>

      </div>

    </section>
  );
}