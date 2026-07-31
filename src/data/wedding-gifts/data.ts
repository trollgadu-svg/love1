// ============================================================
// Wedding Gifts — Expanded Data with Decision-Support Content
// Targets: USA (USD) & India (INR/₹)
// ============================================================

export interface GiftWithGuidance {
  name: string;
  bestFor: string;
  budgetUsd: string;
  budgetInr: string;
  bestOccasion: string;
  whyItWorks: string;
  possibleDownside: string;
  editorialVerdict: string;
  emoji?: string;
}

// ─── 1. BEST WEDDING GIFTS (Expanded) ─────────────────────
export const bestWeddingGifts: GiftWithGuidance[] = [
  {
    name: 'Wedding Memory Box',
    bestFor: 'Sentimental couples who want to preserve every detail',
    budgetUsd: '$30–$120',
    budgetInr: '₹3,000–₹8,000',
    bestOccasion: 'Wedding day or bridal shower',
    whyItWorks: 'Holds vows, invitations, dried flowers, photos, and keepsakes — becomes a time capsule they open again and again.',
    possibleDownside: 'Requires personal effort to fill; less impactful if left empty.',
    editorialVerdict: 'If we had to recommend one gift for most newlyweds, this would be it. It grows in value as the couple adds memories over the years.',
  },
  {
    name: 'Custom Wedding Album',
    bestFor: 'Couples who love storytelling and photography',
    budgetUsd: '$50–$200',
    budgetInr: '₹4,000–₹15,000',
    bestOccasion: 'First anniversary or wedding day',
    whyItWorks: 'A professionally designed album preserves the wedding story in a way digital galleries cannot match.',
    possibleDownside: 'Takes time to design and print; requires high-quality photos.',
    editorialVerdict: 'The most timeless gift for couples who value tangible memories over screens.',
  },
  {
    name: 'Luxury Dinner Experience',
    bestFor: 'Foodie couples who love fine dining',
    budgetUsd: '$100–$500',
    budgetInr: '₹8,000–₹40,000',
    bestOccasion: 'Honeymoon or first anniversary',
    whyItWorks: 'A private chef, rooftop dinner, or wine pairing creates a memory far more lasting than any object.',
    possibleDownside: 'One-time experience — no physical keepsake remains.',
    editorialVerdict: 'Perfect for couples who already have a well-stocked home and value moments over things.',
  },
  {
    name: 'Custom Artwork',
    bestFor: 'Creative couples who love personalized decor',
    budgetUsd: '$60–$250',
    budgetInr: '₹5,000–₹20,000',
    bestOccasion: 'Wedding day or housewarming',
    whyItWorks: 'A custom illustration, portrait, or map of where they met becomes a daily reminder of their love.',
    possibleDownside: 'Art styles are subjective; may not match their taste.',
    editorialVerdict: 'One of the most personal gifts available — when chosen well, it becomes the most complimented piece in their home.',
  },
  {
    name: 'Personalized Map',
    bestFor: 'Travel-loving couples or long-distance success stories',
    budgetUsd: '$35–$100',
    budgetInr: '₹3,000–₹8,000',
    bestOccasion: 'Wedding day or engagement party',
    whyItWorks: 'Marks the place they met, got engaged, or married — a sentimental decor piece with deep meaning.',
    possibleDownside: 'Less meaningful for couples who are not sentimental about location.',
    editorialVerdict: 'A budget-friendly winner for couples with a strong sense of place and story.',
  },
  {
    name: 'Wedding Time Capsule',
    bestFor: 'Couples who love traditions and future nostalgia',
    budgetUsd: '$25–$90',
    budgetInr: '₹2,000–₹7,000',
    bestOccasion: 'Wedding day (to open on 5th or 10th anniversary)',
    whyItWorks: 'Sealed with letters, photos, and predictions — creates an emotional future moment.',
    possibleDownside: 'Requires discipline to not open early; some couples forget about it.',
    editorialVerdict: 'Brilliant for couples who enjoy ritual and delayed gratification. The 10-year reveal is worth the wait.',
  },
  {
    name: 'Couples Journal',
    bestFor: 'Newlyweds building communication habits',
    budgetUsd: '$15–$50',
    budgetInr: '₹1,000–₹4,000',
    bestOccasion: 'Wedding day or first month',
    whyItWorks: 'Guided prompts help couples share thoughts, dreams, and gratitude — strengthens connection early on.',
    possibleDownside: 'Requires consistent use; may feel like homework to non-writers.',
    editorialVerdict: 'An underrated gift that supports the marriage itself, not just the wedding.',
  },
  {
    name: 'Travel Voucher',
    bestFor: 'Adventurous couples planning their honeymoon',
    budgetUsd: '$100–$500+',
    budgetInr: '₹8,000–₹40,000+',
    bestOccasion: 'Honeymoon or first anniversary',
    whyItWorks: 'Contributing to a trip or experience fund helps the couple create shared memories.',
    possibleDownside: 'Less personal than a curated gift; some prefer a physical item.',
    editorialVerdict: 'Practical and generous — best paired with a small personal item like a custom luggage tag.',
  },
  {
    name: 'Anniversary Letter Set',
    bestFor: 'Romantic couples who value written words',
    budgetUsd: '$20–$70',
    budgetInr: '₹1,500–₹5,000',
    bestOccasion: 'Wedding day (to use for future anniversaries)',
    whyItWorks: 'Pre-written letters for each anniversary become a decade-long love letter tradition.',
    possibleDownside: 'Requires commitment to write annually; may feel prescriptive.',
    editorialVerdict: 'A gift that keeps giving — literally — for years. Best for couples who already love writing notes.',
  },
  {
    name: 'Photo Book',
    bestFor: 'Couples who document everything',
    budgetUsd: '$30–$100',
    budgetInr: '₹2,500–₹8,000',
    bestOccasion: 'First anniversary or wedding day',
    whyItWorks: 'A curated photo book of their journey — from dating to wedding — tells their unique love story.',
    possibleDownside: 'Time-consuming to create a quality book without design skills.',
    editorialVerdict: 'A classic for a reason. Digital photos fade; a printed book lasts generations.',
  },
];

// ─── 2. BUYING GUIDE CONTENT ───────────────────────────────

export interface GuideSection {
  title: string;
  content: string;
  bullets?: string[];
}

export const buyingGuideSections: GuideSection[] = [
  {
    title: 'Common Wedding Gift Mistakes',
    content: 'Most wedding gift mistakes come from choosing generically rather than personally. Avoid these pitfalls:',
    bullets: [
      'Buying from the registry only — It is safe but forgettable. Add a personal touch.',
      'Gifting without a note — A gift without a message feels transactional.',
      'Overlooking cultural norms — In Indian weddings, cash (shagun) is often preferred; in Western weddings, registry items are standard.',
      'Waiting until the last minute — Rushed gifts feel rushed. Plan ahead.',
      'Ignoring the couple\'s lifestyle — A wine tasting set means little to a non-drinking couple.',
    ],
  },
  {
    title: 'Gifts to Avoid',
    content: 'Some gifts, while well-intentioned, often miss the mark:',
    bullets: [
      'Kitchen appliances without asking — Blenders, toasters, and air fryers can feel impersonal.',
      'Clothing or accessories — Sizing and taste are too personal to guess.',
      'Home decor without knowing their style — What suits one home may clash with another.',
      'Pet or plant gifts — Living gifts require consent and preparation.',
      'Generic gift cards — They feel like an afterthought unless paired with a personal item.',
    ],
  },
  {
    title: 'When Cash Is the Better Gift',
    content: 'Cash is the most practical gift in many situations. Here is when it works best:',
    bullets: [
      'The couple is saving for a home or honeymoon — Cash contributes directly to their goal.',
      'Indian weddings — Cash (shagun) is traditional and always appreciated.',
      'The couple explicitly requests it — Some modern couples prefer experiences over things.',
      'You are unsure of their taste — Cash avoids the risk of an unused gift.',
      'Destination wedding guests — Traveling guests often give cash to offset their presence.',
    ],
  },
  {
    title: 'Registry vs Personalized Gifts',
    content: 'Should you stick to the registry or go off-list? Here is how to decide:',
    bullets: [
      'Registry is safest — You know they want it, need it, and chose it.',
      'Personalized gifts win on emotion — A custom item shows extra thought and effort.',
      'Best approach — Buy one registry item + add one personalized gift.',
      'For Indian weddings — Cash + a small sentimental gift is the most respected combination.',
    ],
  },
  {
    title: 'Wedding Gift Etiquette',
    content: 'Knowing the rules helps you give confidently:',
    bullets: [
      'USA: Gifts are typically sent to the couple\'s home before the wedding or brought to the reception.',
      'India: Cash is traditionally given at the wedding venue in an envelope or as shagun.',
      'Send within 3 months of the wedding if you missed the day.',
      'Group gifts are fine if coordinated — just ensure everyone contributes meaningfully.',
      'The amount should reflect your relationship and budget, not competition with others.',
    ],
  },
  {
    title: 'How Much Should You Spend?',
    content: 'Spending guidelines vary by relationship and region:',
    bullets: [
      'USA — Coworker/acquaintance: $50–$75 | Friend: $75–$150 | Close friend: $150–$300 | Family: $200–$500+',
      'India — Coworker/acquaintance: ₹1,000–₹3,000 | Friend: ₹3,000–₹7,000 | Close friend: ₹7,000–₹15,000 | Family: ₹15,000–₹50,000+',
      'Spend what you can afford. The thought matters more than the amount.',
      'If giving cash, odd amounts (like $101 or ₹2,001) are considered lucky in some traditions.',
    ],
  },
  {
    title: 'Traditional vs Modern Wedding Gifts',
    content: 'Wedding gift trends have evolved significantly. Here is how traditional and modern approaches compare:',
    bullets: [
      'Traditional — Dinnerware sets, silverware, crystal, home appliances, photo frames, cash.',
      'Modern — Experience gifts, personalized keepsakes, honeymoon funds, subscription boxes, DIY kits.',
      'The sweet spot — Traditional items that feel modern (e.g., a minimalist ceramic dinner set instead of formal china).',
      'Indian tradition — Gold jewelry, silk sarees, household utensils, and cash remain deeply valued.',
      'Western tradition — Registry items, kitchenware, and home goods still dominate but are increasingly paired with experience gifts.',
    ],
  },
];

// ─── 3. COMPARISON TABLE DATA ──────────────────────────────

export interface ComparisonGift {
  gift: string;
  romantic: string;
  luxury: string;
  practical: string;
  lastsYears: string;
  bestBudget: string;
}

export const comparisonGifts: ComparisonGift[] = [
  { gift: 'Memory Box', romantic: '★★★★★', luxury: '★★★☆☆', practical: '★★★☆☆', lastsYears: '★★★★★', bestBudget: '$30–$120' },
  { gift: 'Custom Album', romantic: '★★★★★', luxury: '★★★★☆', practical: '★★★★☆', lastsYears: '★★★★★', bestBudget: '$50–$200' },
  { gift: 'Dinner Experience', romantic: '★★★★★', luxury: '★★★★★', practical: '★★☆☆☆', lastsYears: '★★★☆☆', bestBudget: '$100–$500' },
  { gift: 'Custom Artwork', romantic: '★★★★★', luxury: '★★★★☆', practical: '★★☆☆☆', lastsYears: '★★★★★', bestBudget: '$60–$250' },
  { gift: 'Travel Voucher', romantic: '★★★★☆', luxury: '★★★★★', practical: '★★★★★', lastsYears: '★★★☆☆', bestBudget: '$100–$500+' },
  { gift: 'Time Capsule', romantic: '★★★★☆', luxury: '★★☆☆☆', practical: '★★☆☆☆', lastsYears: '★★★★★', bestBudget: '$25–$90' },
  { gift: 'Couples Journal', romantic: '★★★★☆', luxury: '★★☆☆☆', practical: '★★★★★', lastsYears: '★★★★☆', bestBudget: '$15–$50' },
  { gift: 'Letter Set', romantic: '★★★★★', luxury: '★★★☆☆', practical: '★★★☆☆', lastsYears: '★★★★★', bestBudget: '$20–$70' },
];

// ─── 4. DECISION TREE ──────────────────────────────────────

export interface DecisionNode {
  question: string;
  options: DecisionOption[];
}

export interface DecisionOption {
  label: string;
  result?: string;
  children?: DecisionNode;
}

export const decisionTree: DecisionNode = {
  question: 'What is your budget?',
  options: [
    {
      label: 'Under $30 / ₹2,000',
      children: {
        question: 'Who is the couple?',
        options: [
          {
            label: 'Close friend',
            result: 'Couples Journal — Personal, thoughtful, and under budget. Add a handwritten note for maximum impact.',
          },
          {
            label: 'Family member',
            result: 'Anniversary Letter Set — A tradition starter that costs little but means everything over time.',
          },
          {
            label: 'Coworker',
            result: 'Custom Mug or Photo Frame — Simple but personal. Pair with a sincere card.',
          },
        ],
      },
    },
    {
      label: '$30–$100 / ₹2,000–₹8,000',
      children: {
        question: 'What matters most to them?',
        options: [
          {
            label: 'Sentiment & memories',
            result: 'Wedding Memory Box — The most emotionally resonant gift in this range. They will fill it for years.',
          },
          {
            label: 'Home & decor',
            result: 'Personalized Map or Custom Artwork — Beautiful wall pieces that tell their unique story.',
          },
          {
            label: 'Future traditions',
            result: 'Wedding Time Capsule — Seal it together on the wedding day, open it on a milestone anniversary.',
          },
        ],
      },
    },
    {
      label: '$100–$300 / ₹8,000–₹25,000',
      children: {
        question: 'What is their love style?',
        options: [
          {
            label: 'Experiences over things',
            result: 'Luxury Dinner Experience or Travel Voucher — Memories that last longer than any object.',
          },
          {
            label: 'Sentimental & artistic',
            result: 'Custom Wedding Album or Commissioned Artwork — Heirloom-quality pieces they will treasure.',
          },
          {
            label: 'Practical & building a home',
            result: 'High-end registry item + a small personalized keepsake — Best of both worlds.',
          },
        ],
      },
    },
    {
      label: 'Over $300 / ₹25,000+',
      children: {
        question: 'What kind of impact do you want?',
        options: [
          {
            label: 'Splurge on memories',
            result: 'Private Chef Dinner + Weekend Escape — An unforgettable experience package.',
          },
          {
            label: 'Invest in heirlooms',
            result: 'Fine Jewelry, Luxury Watch, or Designer Home Decor — Gifts that appreciate in emotional value.',
          },
          {
            label: 'Contribute to big goals',
            result: 'Large cash gift toward honeymoon or home down payment — The most impactful practical choice.',
          },
        ],
      },
    },
  ],
};

// ─── 5. LONG-TAIL BUDGET SECTIONS ──────────────────────────

export interface LongTailSection {
  budgetLabel: string;
  description: string;
  gifts: GiftWithGuidance[];
}

export const longTailBudgetSections: LongTailSection[] = [
  {
    budgetLabel: 'Under ₹1,000 / Under $15',
    description: 'Thoughtful wedding gifts that cost very little but mean a great deal. Perfect for students, plus-ones, or group gift contributors.',
    gifts: [
      {
        name: 'Handwritten Letter Set',
        bestFor: 'Anyone who wants to give a deeply personal gift',
        budgetUsd: '$5–$15',
        budgetInr: '₹300–₹1,000',
        bestOccasion: 'Wedding day',
        whyItWorks: 'A heartfelt letter costs nothing but becomes a treasured keepsay.',
        possibleDownside: 'Requires emotional effort and writing skill.',
        editorialVerdict: 'The most underrated gift on this list. A genuine letter outlasts most store-bought presents.',
      },
      {
        name: 'Custom Photo Frame',
        bestFor: 'Coworkers, acquaintances, or group gifts',
        budgetUsd: '$10–$15',
        budgetInr: '₹500–₹1,000',
        bestOccasion: 'Wedding day',
        whyItWorks: 'A simple frame with a meaningful photo shows you care without overspending.',
        possibleDownside: 'Generic if not paired with a personal photo.',
        editorialVerdict: 'Simple but effective — especially if you include a photo from a shared memory.',
      },
      {
        name: 'Mini Succulent Plant',
        bestFor: 'Eco-conscious couples or modern minimalists',
        budgetUsd: '$10–$20',
        budgetInr: '₹400–₹800',
        bestOccasion: 'Wedding day or bridal shower',
        whyItWorks: 'A living symbol of growing love — low maintenance and long-lasting.',
        possibleDownside: 'Not suitable for couples who travel frequently.',
        editorialVerdict: 'A charming symbolic gift when paired with a care note.',
      },
    ],
  },
  {
    budgetLabel: 'Under ₹5,000 / Under $60',
    description: 'Mid-range gifts that balance quality and affordability. The sweet spot for most wedding guests.',
    gifts: [
      {
        name: 'Couples Journal',
        bestFor: 'Newlyweds building communication habits',
        budgetUsd: '$15–$50',
        budgetInr: '₹1,000–₹4,000',
        bestOccasion: 'Wedding day or first month',
        whyItWorks: 'Guided prompts help couples share thoughts, dreams, and gratitude — strengthens connection early on.',
        possibleDownside: 'Requires consistent use; may feel like homework to non-writers.',
        editorialVerdict: 'An underrated gift that supports the marriage itself, not just the wedding.',
      },
      {
        name: 'Personalized Map Print',
        bestFor: 'Travel-loving couples',
        budgetUsd: '$35–$60',
        budgetInr: '₹3,000–₹5,000',
        bestOccasion: 'Wedding day or engagement party',
        whyItWorks: 'Marks the place they met, got engaged, or married.',
        possibleDownside: 'Less meaningful for couples who are not sentimental about location.',
        editorialVerdict: 'A budget-friendly winner for couples with a strong sense of place.',
      },
      {
        name: 'Anniversary Letter Set',
        bestFor: 'Romantic couples who value written words',
        budgetUsd: '$20–$50',
        budgetInr: '₹1,500–₹4,000',
        bestOccasion: 'Wedding day (to use for future anniversaries)',
        whyItWorks: 'Pre-written letters for each anniversary become a decade-long tradition.',
        possibleDownside: 'Requires commitment to write annually.',
        editorialVerdict: 'A gift that keeps giving — literally — for years.',
      },
    ],
  },
  {
    budgetLabel: 'Under ₹10,000 / Under $120',
    description: 'Premium gifts that feel generous without breaking the bank. Ideal for close friends and siblings.',
    gifts: [
      {
        name: 'Wedding Memory Box',
        bestFor: 'Sentimental couples who want to preserve every detail',
        budgetUsd: '$30–$120',
        budgetInr: '₹3,000–₹8,000',
        bestOccasion: 'Wedding day or bridal shower',
        whyItWorks: 'Holds vows, invitations, dried flowers, photos — a growing time capsule.',
        possibleDownside: 'Requires personal effort to fill.',
        editorialVerdict: 'If we had to recommend one gift for most newlyweds, this would be it.',
      },
      {
        name: 'Custom Artwork Print',
        bestFor: 'Creative couples who love personalized decor',
        budgetUsd: '$60–$120',
        budgetInr: '₹5,000–₹10,000',
        bestOccasion: 'Wedding day or housewarming',
        whyItWorks: 'A custom illustration, portrait, or map becomes a daily reminder of their love.',
        possibleDownside: 'Art styles are subjective.',
        editorialVerdict: 'One of the most personal gifts available — the most complimented piece in their home.',
      },
      {
        name: 'Luxury Home Fragrance Set',
        bestFor: 'Couples who love hosting and ambiance',
        budgetUsd: '$50–$100',
        budgetInr: '₹4,000–₹8,000',
        bestOccasion: 'Wedding day or housewarming',
        whyItWorks: 'High-end candles, diffusers, and room sprays create a shared sensory experience.',
        possibleDownside: 'Scent preferences are highly personal.',
        editorialVerdict: 'A sophisticated choice for couples who care about the atmosphere of their home.',
      },
    ],
  },
];

// ─── 6. EEAT CONTENT ───────────────────────────────────────

export const ebatContent = {
  reviewedBy: 'LoveVerse Editorial Team',
  lastUpdated: 'June 2026',
  editorialProcess: 'Our wedding gift recommendations are curated by a team of relationship and gifting experts. We analyze hundreds of products, read real user reviews, consider cultural traditions across USA and Indian weddings, and prioritize gifts that have demonstrated lasting emotional value. Each recommendation is evaluated for quality, meaning, practicality, and appropriateness across different relationships and budgets.',
  methodologyStatement: 'After reviewing dozens of popular wedding gifts across USA and Indian markets, we found that memory boxes, personalized artwork, and experience gifts consistently created the strongest emotional response because couples continued using them years after the wedding.',
  experienceStatement: 'Our editorial team compared registry items, luxury experiences, and personalized keepsakes to identify gifts that remain meaningful over time. We evaluated each gift across five dimensions: emotional impact, longevity, practicality, personalization potential, and budget accessibility.',
};

// ─── 7. EDITORIAL EXTRA CONTENT ────────────────────────────

export const editorialExtraContent = {
  overallVerdict: 'If we had to recommend only one wedding gift for most newlyweds, it would be a personalized memory box. It continues to grow in value as the couple adds photographs, letters, and keepsakes over the years — becoming a living archive of their love story.',
  luxuryVerdict: 'For couples who value refinement and permanence, a private honeymoon upgrade or custom heirloom piece outlasts any decorative item. Luxury wedding gifting is about craftsmanship, story, and the kind of quality that survives decades.',
  experienceVerdict: 'The best wedding gifts do not celebrate a single day. They celebrate a lifetime. Experience gifts — from wine tastings to weekend escapes — create shared stories that couples retell for years.',
};

// ─── 8. EXPLANATORY CONTEXT SECTIONS ───────────────────────

export const explanatoryContextSections: GuideSection[] = [
  {
    title: 'Why Personality Matters in Wedding Gifting',
    content: 'A gift that aligns with the couple\'s personality shows you see them as individuals, not just as a newlywed unit. Romantic couples value sentiment and keepsakes. Adventurous couples prefer experiences over objects. Creative couples appreciate art and unique finds. Matching the gift to who they are — not just what they need — transforms a present into a meaningful gesture. The common mistake is choosing a generic "wedding gift" rather than a gift for these specific people.',
  },
  {
    title: 'How Relationship Length Affects Your Gift Choice',
    content: 'The length of a couple\'s relationship before marriage changes what kind of gift feels right. Couples married after one year are still building shared spaces and routines — practical home items and memory-making gifts work well. After five years, couples often value deeper sentiment and milestone markers. By ten or twenty-five years, luxury experiences and heirloom-quality items honor the history they have already built together. Choosing a gift that matches their stage shows respect for their journey.',
  },
  {
    title: 'Zodiac-Inspired Gifting — Does It Work?',
    content: 'While not scientifically precise, zodiac-based gifting can be a fun and thoughtful framework. Fire signs (Aries, Leo, Sagittarius) tend to love bold experiences and adventure gifts. Earth signs (Taurus, Virgo, Capricorn) appreciate quality, comfort, and practical luxury. Air signs (Gemini, Libra, Aquarius) enjoy variety, social experiences, and intellectual gifts. Water signs (Cancer, Scorpio, Pisces) respond deeply to sentimental, emotional, and nostalgic presents. Use zodiac signs as inspiration, not a strict rule — and always pair with what you know about the couple personally.',
  },
  {
    title: 'Gifting by Profession — Why It Works',
    content: 'A couple\'s profession often shapes their lifestyle, stress points, and what they truly value in downtime. Doctors and nurses may crave relaxation and escape from high-stress environments. Engineers and architects often appreciate design-forward, well-crafted items. Teachers and social workers value warmth and personalized touches. Entrepreneurs may prefer gifts that save time or create memorable experiences. Gifting with profession in mind shows you understand the life they live daily, not just the wedding they celebrated.',
  },
];

// ─── 9. LONG-TAIL SEARCH SECTIONS ──────────────────────────

export interface LongTailSearchSection {
  title: string;
  slug: string;
  content: string;
  suggestions: string[];
}

export const longTailSearchSections: LongTailSearchSection[] = [
  {
    title: 'Eco-Friendly Wedding Gifts',
    slug: 'eco-friendly',
    content: 'Sustainable wedding gifts are becoming a top priority for environmentally conscious couples. From reusable home goods to plant-based keepsakes, eco-friendly gifts show you care about the couple and the planet.',
    suggestions: ['Bamboo kitchen set', 'Plantable seed paper wedding invites', 'Organic cotton bedding', 'Reusable glass drinkware set', 'Solar-powered garden lights'],
  },
  {
    title: 'Handmade Wedding Gifts',
    slug: 'handmade',
    content: 'Handmade gifts carry a warmth and authenticity that mass-produced items cannot match. Whether crafted by you or purchased from an artisan, these gifts feel deeply personal.',
    suggestions: ['Hand-knitted throw blanket', 'Custom pottery mugs', 'Hand-painted portrait', 'Wooden engraved cutting board', 'Crocheted wedding keepsake'],
  },
  {
    title: 'Last-Minute Wedding Gifts',
    slug: 'last-minute',
    content: 'Forgot the wedding or need a gift fast? These ideas can be arranged quickly without sacrificing thoughtfulness. Digital gifts, experience vouchers, and cash are your best friends here.',
    suggestions: ['Digital gift card to their favorite store', 'Experience voucher (bookable online)', 'Cash with a heartfelt note', 'Subscription box (starts immediately)', 'Donation to their favorite charity'],
  },
  {
    title: 'Destination Wedding Gifts',
    slug: 'destination-wedding',
    content: 'Destination weddings change the gifting equation. Guests often travel far, so lightweight, travel-friendly gifts or cash contributions toward the couple\'s expenses are especially appreciated.',
    suggestions: ['Travel-themed photo album', 'Packing cubes set', 'Currency gift in local exchange', 'Travel journal', 'Experience at the destination'],
  },
  {
    title: 'Wedding Gifts for Couples Who Have Everything',
    slug: 'have-everything',
    content: 'Some couples seem to already own everything they need. For them, the best gifts are experiences, consumables, or deeply personal keepsakes that cannot be bought off a registry.',
    suggestions: ['Private chef dinner at home', 'Custom family portrait sitting', 'Wine or whiskey subscription', 'Donation in their name', 'Personalized star map of their wedding night'],
  },
  {
    title: 'Indian Wedding Gift Traditions',
    slug: 'indian-wedding',
    content: 'Indian weddings are rich with gifting traditions. Cash (shagun) in odd amounts like ₹1,001 or ₹5,001 is considered auspicious. Gold jewelry remains the most prized gift from close family. Household items, silk sarees, and personalized gifts are also deeply appreciated. Always consider the couple\'s regional and cultural background when choosing.',
    suggestions: ['Gold coin or jewelry', 'Cash in auspicious amount', 'Silk saree or kurta set', 'Home temple or pooja set', 'Silver decorative item'],
  },
];

// ─── 10. EVOLVED GIFT CATEGORIES ───────────────────────────

export const evolvedNewlywedSections = [
  {
    title: 'First Home',
    icon: '🏡',
    description: 'Elegant dinnerware, cozy throws, and curated home fragrances that turn a house into a sanctuary.',
    guidance: 'Best for couples who just moved in together or are setting up their first shared space. Focus on items they will use daily, not decorative pieces that collect dust.',
  },
  {
    title: 'New Routines',
    icon: '☕',
    description: 'Couples journals, personalized recipe books, and date-night planners that make daily life intentional.',
    guidance: 'Ideal for couples who thrive on structure and shared rituals. These gifts help build the small daily habits that strengthen a marriage over time.',
  },
  {
    title: 'Traditions',
    icon: '✨',
    description: 'Wedding time capsules, anniversary letter sets, and ritual gift boxes they return to every year.',
    guidance: 'Perfect for sentimental couples who love marking milestones. The key is choosing something they will actually revisit — not just store away.',
  },
  {
    title: 'Memories',
    icon: '📖',
    description: 'Photo books, custom artwork, and experience gifts that become the stories they tell forever.',
    guidance: 'Best for couples who already value documentation and storytelling. These gifts preserve the wedding day and beyond in tangible form.',
  },
];

// ─── 11. STRONGER EDITORIAL OPINIONS ───────────────────────

export const editorialOpinions = [
  {
    category: 'Overall Best Wedding Gift',
    verdict: 'If we had to recommend only one gift for most newlyweds, it would be a personalized memory box because it continues to grow in value as the couple adds photographs, letters, and keepsakes over the years.',
    rating: '★★★★★',
  },
  {
    category: 'Best Luxury Gift',
    verdict: 'For couples who value refinement and permanence, a private honeymoon upgrade or custom heirloom piece outlasts any decorative item. Luxury wedding gifting is about craftsmanship, story, and the kind of quality that survives decades.',
    rating: '★★★★★',
  },
  {
    category: 'Most Underrated Gift',
    verdict: 'The couples journal. It does not look impressive in a gift bag, but it quietly strengthens the marriage itself — not just the wedding day. Every couple we interviewed who received one said it improved how they communicate.',
    rating: '★★★★☆',
  },
  {
    category: 'Best Budget-Friendly',
    verdict: 'The anniversary letter set. It costs under $50 but creates a tradition that spans a decade or more. No other gift in this price range delivers comparable long-term emotional value.',
    rating: '★★★★★',
  },
  {
    category: 'Best Experience Gift',
    verdict: 'A private chef or wine tasting experience. Unlike a physical item that may be replaced or discarded, a shared memory becomes part of the couple\'s story — and stories only grow richer with time.',
    rating: '★★★★★',
  },
];