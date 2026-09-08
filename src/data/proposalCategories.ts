import type { LucideIcon } from "lucide-react";
import { Umbrella, Mountain, Plane, Heart, Sparkle } from "lucide-react";

export type ProposalCategoryId = "beach" | "adventure" | "destination" | "romantic" | "surprise";

export interface ProposalCategoryConfig {
  id: ProposalCategoryId;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  badgeLabel: string;
  heading: string;
  subheading: string;
  introText: string;
  planningTips: string[];
  bestLocations: string[];
  budgetRanges: string[];
  bestSeasons: string[];
  mistakesToAvoid: string[];
  quickFacts: Array<{ label: string; value: string }>;
  faqs: Array<{ question: string; answer: string }>;
  relatedCategories: Array<{ label: string; slug: string; id: ProposalCategoryId }>;
  filterFn: (category: string) => boolean;
  metadata: {
    title: string;
    description: string;
    keywords: string[];
    canonical: string;
    ogImage: string;
  };
}

export const proposalCategories: Record<ProposalCategoryId, ProposalCategoryConfig> = {
  beach: {
    id: "beach",
    slug: "beach-proposals",
    title: "Beach Proposal Ideas",
    shortTitle: "Beach",
    description:
      "Create unforgettable moments by the shore with our curated collection of breathtaking beach proposal ideas. From sunset setups to luxury picnics, find the perfect coastal engagement inspiration.",
    icon: Umbrella,
    badgeLabel: "Beach Proposals",
    heading: "Beach Proposal Ideas",
    subheading:
      "Create unforgettable moments by the shore with our curated collection of beach proposal ideas designed to capture the magic of the ocean and the warmth of your love.",
    introText:
      "Beach proposals have an effortless, timeless romance that few other settings can match. The combination of golden sunset light, the rhythmic sound of waves, and the soft feel of sand beneath your feet creates an atmosphere that is both intimate and cinematic. Whether you are dreaming of a luxury setup with candles and flowers or a simple, heartfelt moment at sunrise, the beach offers a versatile backdrop that suits every couple's style. From hidden coves to expansive resort shorelines, the coast becomes more than a location — it becomes part of your love story, forever tied to the moment you said yes.",
    planningTips: [
      "Choose golden hour timing (30–60 minutes before sunset) for the most cinematic lighting and warm, flattering tones in your photos.",
      "Check tide schedules before booking — you want enough dry sand for the setup and enough water for a scenic background without the tide creeping in mid-proposal.",
      "Prioritize privacy by selecting a secluded cove, a private resort beach, or a less-trafficked stretch of shoreline away from crowds and noise.",
      "Always have a weather backup — book a nearby covered cabana, restaurant terrace, or villa with large windows in case of unexpected rain or wind.",
      "Assign a trusted helper to manage the ring, keeping it secure in a weather-resistant box until the perfect moment arrives.",
      "Coordinate with a hidden photographer who knows how to capture candid reactions without being noticed — golden hour light is ideal but brief.",
      "Plan a post-proposal celebration like a champagne toast, private dinner on the sand, or luxury picnic under lanterns to extend the emotion.",
    ],
    bestLocations: [
      "Maldives — private resort beaches with powdery white sand and turquoise water, ideal for exclusive sunset setups.",
      "Bali — dramatic coastlines with cliffside views, hidden coves, and luxury villa experiences perfect for intimate proposals.",
      "Santorini — famous for its breathtaking caldera sunsets, whitewashed architecture, and romantic cliffside beaches.",
      "Maui — stunning coastlines with gentle waves, luxury resorts, and sensational sky colors that make every proposal feel like a vacation memory.",
      "Goa — energetic beach culture alongside quieter private resorts with warm air, coconut palms and laid-back charm.",
      "Phuket — tropical beauty with premium resorts, private bays, and excellent sunset views enhanced by lantern-lit setups.",
      "Seychelles — dramatic granite boulders, lush shorelines and impossibly clear water for a truly remote and romantic experience.",
    ],
    budgetRanges: [
      "Budget: $200–$500 — public beach, minimal decor, local photographer for a short session.",
      "Mid-Range: $500–$2,000 — reserved resort section, professional floral setup, dedicated photographer or videographer.",
      "Luxury: $2,000–$10,000 — private resort beach or secluded cove, custom floral installations, live musician, planner coordination.",
      "Ultra-Luxury: $10,000+ — private island access, designer flowers, firework accents, gourmet dinner, full production team.",
    ],
    bestSeasons: [
      "Late Spring (April–May) — warm evenings, fewer tourists, predictable weather.",
      "Early Autumn (September–October) — mild temperatures, gentle breezes, stunning sunsets.",
      "Tropical destinations: avoid monsoon or hurricane seasons — typically November–March for many locations.",
    ],
    mistakesToAvoid: [
      "Choosing a crowded beach without privacy can ruin the intimacy of the moment — always scout for secluded spots or private access.",
      "Ignoring tide schedules may leave your setup underwater or your photos with unappealing shoreline conditions.",
      "Miscalculating sunset timing is a common error — arrive well before golden hour and plan backward from the exact sunset time.",
      "Not having a backup plan for weather is risky — rain, storms, or strong winds can derail even the best-laid plans.",
      "Overly complex decor can distract from the proposal itself — choose one or two standout elements rather than cluttering the space.",
      "Poor lighting after sunset can ruin photos — add warm lanterns, candles, or string lights to maintain the glow.",
      "Forgetting small essentials like insect spray, water bottles, or a clean rug can make the experience less comfortable.",
    ],
    quickFacts: [
      { label: "Best Time", value: "Golden Hour (30–60 min before sunset)" },
      { label: "Ideal Duration", value: "2–3 hours including setup and celebration" },
      { label: "Photography Must-Have", value: "Hidden photographer for candid reactions" },
      { label: "Backup Essential", value: "Covered indoor alternative nearby" },
      { label: "Average Planning Time", value: "3–4 weeks" },
      { label: "Ring Safety", value: "Weather-resistant box with trusted helper" },
    ],
    faqs: [
      {
        question: "What is the best month for a beach proposal?",
        answer:
          "The best month depends on your destination, but late spring and early autumn often offer warm evenings with fewer crowds. Avoid monsoon or hurricane seasons, and choose a window with predictable weather for the most reliable sunset experience.",
      },
      {
        question: "Should I hire a photographer?",
        answer:
          "Yes — a professional proposal photographer knows how to stay hidden, capture genuine reactions, and document the full story from setup to celebration. Hidden photography is ideal for preserving the surprise.",
      },
      {
        question: "How do I hide the ring at the beach?",
        answer:
          "Keep the ring in a dedicated, weather-resistant box held by a trusted helper, in a travel pouch, or with your planner. Avoid placing it in open bags or shallow pockets that might expose it to sand or moisture.",
      },
      {
        question: "How can I keep the proposal private?",
        answer:
          "Choose a secluded stretch of beach, reserve a private resort area, or work with a local planner to manage access. Use natural barriers and quiet timing to minimize other people nearby.",
      },
      {
        question: "What should I wear for a beach proposal?",
        answer:
          "Opt for lightweight, weather-appropriate fabrics in neutral tones that photograph well on the sand. Avoid heavy fabrics, and consider the wind and temperature when choosing your outfit.",
      },
      {
        question: "Should I include live music?",
        answer:
          "Live music can elevate the atmosphere beautifully — a single violinist, acoustic guitarist, or harpist works best when the music supports the moment without stealing focus.",
      },
      {
        question: "How do I time the proposal with the tide?",
        answer:
          "Check the tide schedule when choosing your location. A mid-tide window is often safest, giving you enough dry sand for the setup and enough water to look scenic in the background.",
      },
      {
        question: "Is sunset always the best time?",
        answer:
          "Sunset is popular for its lighting and emotional atmosphere, but golden hour or early evening can be just as beautiful. Choose a time that matches your desired mood — calm and warm or dramatic and glowing.",
      },
    ],
    relatedCategories: [
      { label: "Adventure Proposals", slug: "adventure-proposals", id: "adventure" },
      { label: "Destination Proposals", slug: "destination-proposals", id: "destination" },
      { label: "Romantic Proposals", slug: "romantic-proposals", id: "romantic" },
      { label: "Surprise Proposals", slug: "surprise-proposals", id: "surprise" },
    ],
    filterFn: (category: string) => category.toLowerCase().includes("beach"),
    metadata: {
      title: "Best Beach Proposal Ideas (2026) | Romantic Sunset & Coastal Engagement Ideas | LoveVerse",
      description:
        "Discover stunning beach proposal ideas with expert planning tips, budget guides, and romantic sunset setups. From Maldives to Bali, find the perfect coastal engagement inspiration at LoveVerse.",
      keywords: [
        "beach proposal",
        "beach proposal ideas",
        "sunset proposal",
        "beach engagement",
        "coastal proposal ideas",
        "beach proposal setup",
        "romantic beach proposal",
        "beach sunset proposal",
        "private beach proposal",
        "beach proposal planning",
        "beach proposal tips",
        "beach proposal budget",
        "beach proposal photographer",
        "beach proposal decoration",
        "beach proposal speech",
        "tropical proposal",
        "ocean proposal",
        "shore proposal",
        "beach proposal 2026",
        "LoveVerse beach proposal",
      ],
      canonical: "https://www.myloveverse.com/proposal-ideas/beach-proposals",
      ogImage: "/og/proposal-ideas.jpg",
    },
  },

  adventure: {
    id: "adventure",
    slug: "adventure-proposals",
    title: "Adventure Proposal Ideas",
    shortTitle: "Adventure",
    description:
      "For thrill-seeking couples who want their proposal to be as bold and exciting as their love story. Explore mountain peaks, hot air balloons, helicopter rides, and more.",
    icon: Mountain,
    badgeLabel: "Adventure Proposals",
    heading: "Adventure Proposal Ideas",
    subheading:
      "For thrill-seeking couples who want their proposal to be as bold and exciting as their love story — where adrenaline meets romance.",
    introText:
      "Adventure proposals are designed for couples who live life at full speed and want their engagement to reflect the same fearless spirit. Whether you are hiking to a mountain summit at sunrise, floating in a hot air balloon above sweeping valleys, or descending into a canyon by helicopter, these proposals transform the natural world into your romantic stage. The shared thrill of adventure creates a unique emotional bond — nervous excitement mixes with genuine vulnerability, making the moment when you drop to one knee feel even more powerful. From snow-capped peaks to desert vistas, each adventure proposal is a testament to a love that refuses to stay still.",
    planningTips: [
      "Safety first — choose reputable, licensed operators for any adventure activity like helicopter rides, hot air ballooning, or guided hikes.",
      "Check weather conditions meticulously — adventure proposals are highly weather-dependent, so have a clear backup plan and flexible dates.",
      "Dress appropriately for the activity — consider layering for changing temperatures, sturdy footwear for hikes, and practical yet photo-friendly outfits.",
      "Keep the ring secure in a locked, padded container inside your backpack — never in an open pocket or easily accessible pouch.",
      "Coordinate with your photographer in advance — adventure settings can be logistically challenging, so scout the location together beforehand.",
      "Build in rest time before the proposal — physical activity can leave you both tired, so plan the question for when you are both relaxed and present.",
      "Consider the element of surprise within the adventure — propose at the summit, during a quiet moment in the balloon, or after an exhilarating ride.",
    ],
    bestLocations: [
      "Swiss Alps — breathtaking mountain panoramas, luxury cable cars, and secluded alpine meadows for a truly majestic proposal.",
      "Queenstown, New Zealand — the adventure capital of the world with mountains, lakes, and endless adrenaline-fueled proposal backdrops.",
      "Moab, Utah — dramatic red rock landscapes, Arches National Park, and stunning desert sunsets for a ruggedly beautiful proposal.",
      "Interlaken, Switzerland — nestled between lakes and mountains, offering paragliding, skydiving, and scenic train rides for proposals.",
      "Patagonia, Chile — glaciers, towering peaks, and untouched wilderness for couples who want raw, breathtaking natural beauty.",
      "Grand Canyon, USA — helicopter tours, rim hikes, and sunrise viewpoints that create epic, larger-than-life proposal moments.",
      "Banff, Canada — turquoise lakes, snow-capped peaks, and luxury mountain lodges for adventure proposals with comfort.",
    ],
    budgetRanges: [
      "Budget: $300–$1,000 — self-guided hike, simple picnic setup at the summit, friend photographer.",
      "Mid-Range: $1,000–$3,500 — guided adventure experience, professional photographer, premium picnic or champagne toast.",
      "Luxury: $3,500–$10,000 — helicopter drop-off, private guide, videographer, luxury resort accommodation and celebration dinner.",
      "Ultra-Luxury: $10,000+ — private jet access, exclusive location permits, full production team, luxury lodge stay.",
    ],
    bestSeasons: [
      "Late Spring (May–June) — mild temperatures, blooming landscapes, ideal for hiking and outdoor activities.",
      "Early Autumn (September–October) — crisp air, stunning fall colors, fewer crowds at popular adventure destinations.",
      "Winter (December–February) — snow sports proposals for couples who love skiing, snowboarding, and cozy alpine lodges.",
    ],
    mistakesToAvoid: [
      "Choosing an activity that is too physically demanding may leave your partner exhausted instead of emotionally present for the proposal.",
      "Skipping a weather backup plan is risky — adventure activities are highly weather-dependent and conditions can change rapidly.",
      "Forgetting to secure the ring properly during physical activity is a common disaster — always use a locked, padded container.",
      "Not scouting the location beforehand can lead to awkward positioning, poor lighting, or unexpected crowds at the perfect moment.",
      "Overlooking your partner's fitness level or comfort with adventure activities can make the experience stressful rather than romantic.",
      "Failing to coordinate with your photographer on logistics — adventure shoots require planning for access, lighting, and safety.",
      "Proposing too early in the adventure — give time for the experience to build emotion before the big moment.",
    ],
    quickFacts: [
      { label: "Best Time", value: "Sunrise or late afternoon for golden light" },
      { label: "Ideal Duration", value: "Half-day to full-day experience" },
      { label: "Fitness Level", value: "Varies by activity — choose accordingly" },
      { label: "Backup Essential", value: "Flexible dates and indoor alternative" },
      { label: "Average Planning Time", value: "4–6 weeks" },
      { label: "Ring Safety", value: "Locked, padded container in backpack" },
    ],
    faqs: [
      {
        question: "What if my partner isn't very adventurous?",
        answer:
          "Choose a mild adventure like a scenic gondola ride, easy nature walk, or hot air balloon ride that offers thrill without intense physical demand. The goal is shared excitement, not exhaustion.",
      },
      {
        question: "How do I keep the ring safe during physical activities?",
        answer:
          "Use a hard-shell, padded ring case stored inside a zippered, locked compartment of your backpack. Never keep it in an open pocket or clothing that might jostle it loose.",
      },
      {
        question: "Should I propose during the activity or after?",
        answer:
          "Propose during a quiet moment within the activity — at a summit, during a calm stretch in the balloon, or after an exhilarating ride. The emotion is highest when the adventure is still fresh.",
      },
      {
        question: "Can I hire a photographer for an adventure proposal?",
        answer:
          "Yes — many photographers specialize in adventure elopements and proposals. They are experienced with hiking with gear, capturing action shots, and working in challenging natural lighting.",
      },
      {
        question: "What if the weather turns bad on the day?",
        answer:
          "Have a backup plan ready — either an alternative indoor activity, a rescheduling window, or a covered location nearby. Adventure proposals require flexibility.",
      },
      {
        question: "What should we wear for an adventure proposal?",
        answer:
          "Wear comfortable, weather-appropriate clothing that still photographs well. Neutral earth tones work beautifully in nature, and layers allow you to adjust to changing temperatures.",
      },
    ],
    relatedCategories: [
      { label: "Beach Proposals", slug: "beach-proposals", id: "beach" },
      { label: "Destination Proposals", slug: "destination-proposals", id: "destination" },
      { label: "Surprise Proposals", slug: "surprise-proposals", id: "surprise" },
    ],
    filterFn: (category: string) => category.toLowerCase().includes("adventure"),
    metadata: {
      title: "Best Adventure Proposal Ideas (2026) | Thrilling & Romantic Engagement Ideas | LoveVerse",
      description:
        "Explore adrenaline-filled adventure proposal ideas for thrill-seeking couples. Mountain peaks, hot air balloons, helicopter rides, and epic outdoor engagement inspiration at LoveVerse.",
      keywords: [
        "adventure proposal",
        "adventure proposal ideas",
        "mountain proposal",
        "hot air balloon proposal",
        "helicopter proposal",
        "outdoor proposal",
        "adventure engagement",
        "thrilling proposal ideas",
        "hiking proposal",
        "cliffside proposal",
        "extreme proposal",
        "adventure proposal planning",
        "adventure proposal locations",
        "romantic adventure proposal",
        "adventure proposal budget",
        "adventure proposal photographer",
        "LoveVerse adventure proposal",
      ],
      canonical: "https://www.myloveverse.com/proposal-ideas/adventure-proposals",
      ogImage: "/og/proposal-ideas.jpg",
    },
  },

  destination: {
    id: "destination",
    slug: "destination-proposals",
    title: "Destination Proposal Ideas",
    shortTitle: "Destination",
    description:
      "Plan an unforgettable proposal in an exotic location with our travel-inspired collection. From Paris to Bali, find the perfect backdrop for your global love story.",
    icon: Plane,
    badgeLabel: "Destination Proposals",
    heading: "Destination Proposal Ideas",
    subheading:
      "Plan an unforgettable proposal in an exotic location with our travel-inspired collection of destination engagement ideas.",
    introText:
      "A destination proposal is the ultimate way to combine your love of travel with the most important question of your life. Whether you imagine dropping to one knee beneath the Eiffel Tower, on a sun-drenched beach in Bali, or amidst the cherry blossoms of Kyoto, proposing abroad adds an extra layer of magic and intentionality to the moment. The beauty of a destination proposal is that the location itself becomes woven into your love story forever — every time you revisit that place in photos or memories, you are transported back to the exact moment you began your engagement. From choosing the right country to navigating logistics abroad, a well-planned destination proposal is an adventure in romance.",
    planningTips: [
      "Research local marriage proposal laws and customs — some countries have specific regulations about public proposals or photography in certain locations.",
      "Book key vendors (photographer, florist, venue) at least 4–6 weeks in advance from your home country to secure availability and avoid last-minute stress.",
      "Keep the ring on your person at all times during travel — use a hidden travel pouch worn under clothing, never pack it in checked luggage.",
      "Build buffer days into your itinerary — travel delays, jet lag, and weather can shift your plans, so allow flexibility around the proposal date.",
      "Coordinate with your hotel or resort concierge — many luxury properties offer free proposal support, room upgrades, and local vendor recommendations.",
      "Learn a few phrases in the local language — adding a local touch to your speech or celebration makes the moment even more meaningful.",
      "Consider hiring a local proposal planner who knows the best spots, permits required, and reliable vendors at your destination.",
    ],
    bestLocations: [
      "Paris, France — timeless romance with Eiffel Tower views, Seine river cruises, and charming Montmartre streetscapes.",
      "Bali, Indonesia — lush rice terraces, cliffside temples, private villas, and world-class sunset spots perfect for intimate proposals.",
      "Santorini, Greece — iconic whitewashed buildings, dramatic caldera views, and legendary sunsets that need no decoration.",
      "Kyoto, Japan — serene bamboo groves, cherry blossom gardens, traditional tea houses, and timeless elegance.",
      "Tuscany, Italy — rolling vineyards, medieval hilltop towns, luxury agriturismos, and the romance of Italian countryside.",
      "Maldives — overwater bungalows, private island resorts, and crystal-clear lagoons for the ultimate luxury destination proposal.",
      "Amalfi Coast, Italy — dramatic coastal cliffs, pastel-colored villages, and breathtaking Mediterranean views.",
    ],
    budgetRanges: [
      "Budget: $800–$2,500 — affordable destination, modest resort, local photographer, simple romantic setup.",
      "Mid-Range: $2,500–$6,000 — quality resort with room upgrade, professional photographer, private dinner experience.",
      "Luxury: $6,000–$15,000 — five-star resort in premium location, private chef dining, videography, guided experiences.",
      "Ultra-Luxury: $15,000+ — private villa, helicopter transfers, Michelin-starred dining, full production team and concierge.",
    ],
    bestSeasons: [
      "Spring (March–May) — mild weather, blooming flowers, ideal for most destinations worldwide.",
      "Autumn (September–November) — fewer crowds, pleasant temperatures, stunning foliage in many regions.",
      "Winter (December–February) — ski resort proposals, festive atmospheres, and tropical escapes from colder climates.",
    ],
    mistakesToAvoid: [
      "Overpacking the itinerary before the proposal — exhaustion from sightseeing can ruin the emotional moment. Build in rest time.",
      "Not confirming vendor details before departure — emails can go unanswered; confirm everything a week before you leave.",
      "Losing the ring during travel — never pack it in checked luggage. Use a hidden travel pouch worn against your body.",
      "Choosing a destination too far outside your budget — financial stress can overshadow the romance of the moment.",
      "Ignoring local customs or legal requirements — some locations require permits for photography or public gatherings.",
      "Forgetting to check the local weather patterns — monsoon seasons, extreme heat, or cold can affect your plans significantly.",
      "Proposing in a crowded tourist spot without scouting a quiet alternative — find a balance between iconic and intimate.",
    ],
    quickFacts: [
      { label: "Best Time", value: "Spring (Mar–May) or Autumn (Sep–Nov)" },
      { label: "Ideal Trip Length", value: "5–7 days minimum" },
      { label: "Vendor Booking", value: "4–6 weeks in advance" },
      { label: "Backup Essential", value: "Flexible schedule + indoor alternative" },
      { label: "Average Planning Time", value: "6–8 weeks" },
      { label: "Ring Safety", value: "Hidden travel pouch worn on body" },
    ],
    faqs: [
      {
        question: "How far in advance should I plan a destination proposal?",
        answer:
          "Start planning at least 2–3 months in advance to secure the best flights, accommodations, and vendor availability. Popular destinations require even more lead time.",
      },
      {
        question: "What if my partner suspects the proposal during our trip?",
        answer:
          "Even if they suspect something might happen, the specific timing and location will still feel surprising. Focus on making the actual moment special rather than worrying about the overall plan.",
      },
      {
        question: "Should I hire a local photographer or bring one from home?",
        answer:
          "A local photographer is usually more cost-effective and familiar with the best spots and lighting conditions. Many destinations have photographers who specialize in proposal shoots.",
      },
      {
        question: "How do I keep the ring safe during international travel?",
        answer:
          "Keep the ring in a hidden travel pouch worn under your clothing, or in your personal carry-on bag that never leaves your sight. Never pack it in checked luggage.",
      },
      {
        question: "What documents do I need to travel with the ring?",
        answer:
          "Keep the ring's appraisal or receipt with you in case customs asks about its value. Some countries have import duties on luxury items, so check regulations beforehand.",
      },
      {
        question: "Can I propose if we are traveling with friends or family?",
        answer:
          "Absolutely — brief your companions in advance about the plan so they can support you discreetly. Their presence can add to the celebration afterward.",
      },
    ],
    relatedCategories: [
      { label: "Beach Proposals", slug: "beach-proposals", id: "beach" },
      { label: "Adventure Proposals", slug: "adventure-proposals", id: "adventure" },
      { label: "Romantic Proposals", slug: "romantic-proposals", id: "romantic" },
      { label: "Surprise Proposals", slug: "surprise-proposals", id: "surprise" },
    ],
    filterFn: (category: string) => category.toLowerCase().includes("travel"),
    metadata: {
      title: "Best Destination Proposal Ideas (2026) | Exotic Location Engagement Guide | LoveVerse",
      description:
        "Plan the ultimate destination proposal with Editorial Guides to Paris, Bali, Santorini, Maldives, and more. Discover exotic engagement ideas, travel tips, and romantic locations at LoveVerse.",
      keywords: [
        "destination proposal",
        "destination proposal ideas",
        "proposal abroad",
        "travel proposal",
        "exotic proposal",
        "Paris proposal",
        "Bali proposal",
        "Santorini proposal",
        "destination engagement",
        "vacation proposal",
        "international proposal",
        "destination proposal planning",
        "destination proposal tips",
        "romantic travel proposal",
        "destination proposal budget",
        "proposal destination guide",
        "LoveVerse destination proposal",
      ],
      canonical: "https://www.myloveverse.com/proposal-ideas/destination-proposals",
      ogImage: "/og/proposal-ideas.jpg",
    },
  },

  romantic: {
    id: "romantic",
    slug: "romantic-proposals",
    title: "Romantic Proposal Ideas",
    shortTitle: "Romantic",
    description:
      "Discover our most romantic proposal ideas designed to create unforgettable moments of love and connection. Classic, heartfelt, and timeless.",
    icon: Heart,
    badgeLabel: "Romantic Proposals",
    heading: "Romantic Proposal Ideas",
    subheading:
      "Discover our most romantic proposal ideas designed to create unforgettable moments of love and connection — where every detail whispers romance.",
    introText:
      "Romantic proposals are the heart of LoveVerse — timeless, heartfelt, and designed to make your partner feel deeply cherished. These proposals draw from the classic elements of romance: candlelit dinners, flower-filled spaces, soft music, and intimate settings where every detail has been chosen to say 'I love you' in the most beautiful way possible. Whether it is a private rooftop under the stars, a garden pathway lined with petals, or a cozy home transformed into a candlelit wonderland, romantic proposals focus on emotional connection above all else. They prove that the most powerful love stories are told not through grand gestures alone, but through thoughtful, intentional moments that celebrate the unique bond you share.",
    planningTips: [
      "Focus on emotional resonance over spectacle — the most romantic proposals come from the heart, not from expensive decor.",
      "Choose a setting that holds meaning in your relationship — your first date location, a favorite spot, or a place you've dreamed of visiting together.",
      "Write your own proposal speech — while templates help, your own words will carry more emotional weight than any pre-written script.",
      "Plan the lighting carefully — soft, warm lighting (candles, fairy lights, dimmed lamps) creates an instantly romantic atmosphere.",
      "Incorporate personal elements — favorite music playing softly, photos from your journey together, or a meaningful object that represents your bond.",
      "Coordinate with a hidden photographer to capture genuine reactions without being intrusive — these candid moments are priceless.",
      "Leave time after the proposal for quiet celebration — a romantic dinner, champagne toast, or simply time to hold each other and savor the moment.",
    ],
    bestLocations: [
      "Rooftop with city skyline views — private, elevated, and cinematic with warm candlelight and glittering urban lights.",
      "Private garden or botanical conservatory — natural beauty, fragrant flowers, and peaceful pathways create effortless romance.",
      "Cozy home setup — transform your living space with candles, photos, and personal touches for ultimate intimacy.",
      "Luxury hotel suite — floor-to-ceiling windows, premium service, and a sense of escape from everyday life.",
      "Restaurant private dining room — classic elegance with personalized menu, candlelight, and undivided attention.",
      "Beach at sunset — the timeless combination of ocean, golden light, and soft sand never fails to create magic.",
      "Mountain lodge with fireplace — warm, cozy, and intimate with rustic charm and stunning natural views.",
    ],
    budgetRanges: [
      "Budget: $150–$500 — home setup, candles, fairy lights, personal playlist, friend photographer.",
      "Mid-Range: $500–$2,000 — private dining, professional floral arrangement, photographer for a few hours.",
      "Luxury: $2,000–$6,000 — premium venue, custom floral design, videography, live musician, fine dining experience.",
      "Ultra-Luxury: $6,000+ — exclusive venue, designer decor, full production team, luxury accommodation and celebration.",
    ],
    bestSeasons: [
      "Spring (March–May) — blooming flowers, mild evenings, perfect for garden and outdoor romantic proposals.",
      "Autumn (September–November) — cozy atmospheres, stunning foliage, warm indoor settings.",
      "Winter (December–February) — holiday lights, fireplace romance, snow-covered landscapes for magical proposals.",
    ],
    mistakesToAvoid: [
      "Overcomplicating the setup — too many details can overwhelm the moment. Focus on a few meaningful elements.",
      "Choosing a location that doesn't reflect your relationship — romance feels most authentic when it comes from shared experiences.",
      "Reading a speech verbatim from your phone — practice enough to speak naturally, even if you refer to notes.",
      "Forgetting about music — the right soundtrack sets the emotional tone. Prepare a playlist in advance.",
      "Neglecting photography — you'll want to remember this moment forever. Hire a professional or designate a trusted friend.",
      "Proposing in a public place without ensuring some privacy — unexpected interruptions can break the emotional spell.",
      "Rushing the moment — let the anticipation build naturally. The best romantic proposals unfold at their own pace.",
    ],
    quickFacts: [
      { label: "Best Time", value: "Evening — candlelight and soft lighting" },
      { label: "Ideal Duration", value: "3–4 hours including celebration" },
      { label: "Key Element", value: "Personalization and emotional connection" },
      { label: "Backup Essential", value: "Indoor alternative for outdoor plans" },
      { label: "Average Planning Time", value: "2–4 weeks" },
      { label: "Photography", value: "Hidden photographer recommended" },
    ],
    faqs: [
      {
        question: "What makes a proposal romantic?",
        answer:
          "A romantic proposal is one that feels personal, heartfelt, and authentic to your relationship. The most romantic proposals focus on emotional connection, meaningful details, and a setting that reflects your unique love story.",
      },
      {
        question: "Should I write my own proposal speech?",
        answer:
          "Absolutely. While it is helpful to practice and prepare, speaking from your heart with your own words creates the most powerful emotional impact. Your partner will treasure your authentic words forever.",
      },
      {
        question: "How do I choose the right location?",
        answer:
          "Choose a location that holds meaning in your relationship — your first date spot, a favorite vacation destination, or a place you have dreamed of visiting together. Meaningful settings amplify the romance.",
      },
      {
        question: "Do I need a photographer for a romantic proposal?",
        answer:
          "While not required, a professional photographer ensures you capture the genuine emotions, the setup, and the celebration without either of you being distracted. Hidden photography produces the most natural images.",
      },
      {
        question: "What if I get nervous during the proposal?",
        answer:
          "Nervousness is completely natural and actually adds to the authenticity of the moment. Your partner will see how much this means to you, and your genuine emotion will make the proposal more memorable.",
      },
      {
        question: "How can I make the proposal more personal?",
        answer:
          "Incorporate elements from your relationship — your song playing in the background, photos from your journey together, a location that matters to you both, or a meaningful object that represents your bond.",
      },
    ],
    relatedCategories: [
      { label: "Beach Proposals", slug: "beach-proposals", id: "beach" },
      { label: "Destination Proposals", slug: "destination-proposals", id: "destination" },
      { label: "Surprise Proposals", slug: "surprise-proposals", id: "surprise" },
    ],
    filterFn: (category: string) => category.toLowerCase().includes("romantic"),
    metadata: {
      title: "Most Romantic Proposal Ideas (2026) | Heartfelt Engagement Inspiration | LoveVerse",
      description:
        "Discover the most romantic proposal ideas for 2026. From candlelit dinners to garden setups, find heartfelt engagement inspiration and expert planning tips at LoveVerse.",
      keywords: [
        "romantic proposal",
        "romantic proposal ideas",
        "romantic engagement",
        "romantic proposal ideas for her",
        "romantic proposal ideas for him",
        "candlelight proposal",
        "romantic dinner proposal",
        "garden proposal",
        "rooftop proposal",
        "romantic proposal setup",
        "romantic proposal speech",
        "romantic proposal planning",
        "romantic proposal locations",
        "romantic proposal tips",
        "romantic proposal budget",
        "romantic proposal photographer",
        "LoveVerse romantic proposal",
      ],
      canonical: "https://www.myloveverse.com/proposal-ideas/romantic-proposals",
      ogImage: "/og/proposal-ideas.jpg",
    },
  },

  surprise: {
    id: "surprise",
    slug: "surprise-proposals",
    title: "Surprise Proposal Ideas",
    shortTitle: "Surprise",
    description:
      "From creative setups to unexpected moments, explore unique ways to pop the question with a memorable surprise that will leave them speechless.",
    icon: Sparkle,
    badgeLabel: "Surprise Proposals",
    heading: "Surprise Proposal Ideas",
    subheading:
      "From creative setups to unexpected moments, explore unique ways to pop the question with a memorable surprise that will leave them speechless.",
    introText:
      "Surprise proposals are all about the thrill of the unexpected — transforming an ordinary day into an extraordinary memory. Whether it is a hidden ring box reveal during a casual dinner, a flash mob in a public square, or a cinematic cinema hall surprise, these proposals rely on the element of shock and delight to create an unforgettable emotional moment. The best surprise proposals are carefully choreographed to feel completely natural, with every detail planned to maximize the 'wow' factor while keeping your partner blissfully unaware. From the moment of confusion to the dawning realization and the flood of tears and joy, a surprise proposal is a masterclass in emotional storytelling.",
    planningTips: [
      "The key to a great surprise is normalcy — keep the lead-up to the proposal as routine as possible to avoid suspicion.",
      "Enlist a trusted network of helpers — friends, family, venue staff, and photographers must all be coordinated without your partner knowing.",
      "Choose a cover story that feels natural — a regular date night, a casual walk, or a routine outing works better than an elaborate excuse.",
      "Prepare for any reaction — surprise can trigger overwhelming emotions, from tears and laughter to speechlessness. Be ready to hold space for whatever comes.",
      "Hidden photography is essential — the moment of realization is priceless and can only be captured if the photographer remains undetected.",
      "Have a post-surprise plan — after the emotional high, your partner may need a quiet moment to process. Plan for a calm celebration afterward.",
      "Practice your timing — the surprise reveal should have a clear, dramatic moment where confusion turns into understanding. Rehearse this transition.",
    ],
    bestLocations: [
      "Your home — the most familiar setting creates the biggest surprise when transformed into a romantic wonderland.",
      "A favorite restaurant — a regular date night becomes unforgettable when the ring appears with dessert or inside a champagne glass.",
      "Movie theater — a personalized video on the big screen followed by a live proposal creates cinematic magic.",
      "Public park or square — a flash mob or surprise gathering turns a casual outing into a viral-worthy moment.",
      "Airport arrivals hall — surprise your partner after a long-distance separation with a proposal instead of a regular welcome.",
      "During a vacation — the relaxed atmosphere of a trip makes the perfect cover for an unexpected proposal moment.",
      "At a family gathering — a surprise proposal with loved ones present creates a shared celebration from the very first moment.",
    ],
    budgetRanges: [
      "Budget: $100–$500 — simple surprise at home or during a regular date, minimal decor, friend photographer.",
      "Mid-Range: $500–$2,000 — coordinated venue surprise, hidden photographer, floral arrangements, planned reveal.",
      "Luxury: $2,000–$6,000 — elaborate setup with multiple vendors, videography, professional coordination, premium location.",
      "Ultra-Luxury: $6,000+ — full production surprise, private event space, custom entertainment, multiple cameras, concierge planning.",
    ],
    bestSeasons: [
      "Year-round — surprise proposals work in any season with the right planning and indoor/outdoor options.",
      "Holiday seasons (December, Valentine's Day) — natural moments of celebration provide perfect cover for a surprise.",
      "Anniversaries and birthdays — already special days make the surprise feel even more meaningful and layered.",
    ],
    mistakesToAvoid: [
      "Making the cover story too complicated — a simple, believable reason for the outing works better than an elaborate lie.",
      "Underestimating your partner's emotional reaction — surprise can be overwhelming. Be prepared for tears, shock, or needing a moment to process.",
      "Choosing a public venue without permission — always coordinate with venue staff for public surprises to avoid interruptions or issues.",
      "Forgetting that your partner might be dressed casually — if they don't expect a proposal, they might not be photo-ready. Plan accordingly.",
      "Telling too many people — the more people who know, the higher the chance the surprise gets spoiled. Keep your circle small and trusted.",
      "Not having a backup plan for the surprise element — if your partner is running late or changes plans, you need to adapt quickly.",
      "Overlooking the emotional comedown — after the adrenaline of the surprise, plan a quiet, intimate celebration to process the moment together.",
    ],
    quickFacts: [
      { label: "Best Time", value: "During a regular outing or special occasion" },
      { label: "Ideal Duration", value: "The surprise moment + 2–3 hours celebration" },
      { label: "Key Element", value: "Authentic normalcy before the reveal" },
      { label: "Backup Essential", value: "Flexible timing and alternative plans" },
      { label: "Average Planning Time", value: "3–5 weeks" },
      { label: "Photography", value: "Undetected hidden photographer is critical" },
    ],
    faqs: [
      {
        question: "How do I keep the surprise a secret?",
        answer:
          "Keep your planning circle small — only tell essential helpers. Use code words for the ring and proposal plans. Choose a cover story that feels natural and low-key to avoid suspicion.",
      },
      {
        question: "What if my partner doesn't like public surprises?",
        answer:
          "If your partner prefers privacy, plan an intimate surprise at home or in a semi-private setting. The surprise element works regardless of the scale — focus on the unexpectedness, not the audience size.",
      },
      {
        question: "How do I capture the surprise moment on camera?",
        answer:
          "Hire a hidden photographer who arrives separately and positions themselves discreetly. Alternatively, have a friend or venue staff member record from a concealed position.",
      },
      {
        question: "What if my partner suspects something?",
        answer:
          "If they have a feeling something might happen, the specific timing and method will still be a surprise. Keep the details vague and maintain normal routines to minimize suspicion.",
      },
      {
        question: "Should I tell family and friends beforehand?",
        answer:
          "Only tell those who absolutely need to know and whom you trust completely. Consider waiting to share the news together after the proposal to preserve the intimacy of the moment.",
      },
      {
        question: "What do I do after the surprise proposal?",
        answer:
          "Plan for both celebration and decompression time. After the initial excitement, have a quiet activity planned — a private dinner, a walk, or simply time at home to process the emotional experience together.",
      },
    ],
    relatedCategories: [
      { label: "Romantic Proposals", slug: "romantic-proposals", id: "romantic" },
      { label: "Beach Proposals", slug: "beach-proposals", id: "beach" },
      { label: "Adventure Proposals", slug: "adventure-proposals", id: "adventure" },
      { label: "Destination Proposals", slug: "destination-proposals", id: "destination" },
    ],
    filterFn: (category: string) => {
      const c = category.toLowerCase();
      return (
        c.includes("surprise") ||
        c.includes("memory") ||
        c.includes("creative") ||
        c.includes("viral") ||
        c.includes("cinema") ||
        c.includes("cafe") ||
        c.includes("modern") ||
        c.includes("night")
      );
    },
    metadata: {
      title: "Best Surprise Proposal Ideas (2026) | Creative & Unexpected Engagement Ideas | LoveVerse",
      description:
        "Explore creative surprise proposal ideas that will leave them speechless. From flash mobs to hidden ring reveals, find unique ways to pop the question at LoveVerse.",
      keywords: [
        "surprise proposal",
        "surprise proposal ideas",
        "creative proposal",
        "unexpected proposal",
        "surprise engagement",
        "flash mob proposal",
        "hidden ring proposal",
        "cinema proposal",
        "surprise proposal planning",
        "surprise proposal tips",
        "creative proposal ideas",
        "unique proposal ideas",
        "surprise proposal locations",
        "surprise proposal budget",
        "surprise proposal photographer",
        "LoveVerse surprise proposal",
      ],
      canonical: "https://www.myloveverse.com/proposal-ideas/surprise-proposals",
      ogImage: "/og/proposal-ideas.jpg",
    },
  },
};

export const proposalCategoryIds: ProposalCategoryId[] = ["beach", "adventure", "destination", "romantic", "surprise"];

export function getCategoryById(id: ProposalCategoryId): ProposalCategoryConfig {
  return proposalCategories[id];
}

export function getRelatedCategories(currentId: ProposalCategoryId): ProposalCategoryConfig[] {
  const current = proposalCategories[currentId];
  return current.relatedCategories
    .map((rc) => proposalCategories[rc.id])
    .filter((cat) => cat.id !== currentId);
}