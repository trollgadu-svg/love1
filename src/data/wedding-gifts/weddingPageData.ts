export interface WeddingGift {
  id: string;
  name: string;
  shortDescription: string;
  whyItWorks: string;
  bestFor: string;
  budgetInr: string;
  budgetUsd: string;
  giftType: 'Personalized' | 'Practical' | 'Home' | 'Experience' | 'Traditional' | 'Modern';
  presentationIdea: string;
  deliveryConsideration?: string;
  registryNote?: string;
  budgetTier: 'under-1000' | '1000-5000' | '5000-10000' | '10000-25000' | '25000-plus';
  styles: string[];
  formats: Array<'Physical gift' | 'Experience' | 'Cash' | 'Personalized keepsake'>;
}

export interface WeddingFAQ {
  question: string;
  answer: string;
}

export interface WeddingGuide {
  label: string;
  href: string;
  description?: string;
}

export const weddingGifts: WeddingGift[] = [
  {
    id: 'personalized-wedding-photo-album',
    name: 'Personalized Wedding Photo Album',
    shortDescription: 'A beautifully printed record of the wedding day and the people who made it special.',
    whyItWorks: 'It turns a gallery of digital memories into a lasting keepsake the couple can revisit together for years.',
    bestFor: 'Close friends, family and couples who value sentimental heirlooms',
    budgetInr: '₹3,000–₹12,000',
    budgetUsd: '$40–$180',
    giftType: 'Personalized',
    presentationIdea: 'Add a handwritten note on the opening page and choose a linen or textured cover.',
    deliveryConsideration: 'Allow extra time for custom printing and a personalized dedication.',
    registryNote: 'A thoughtful alternative to another general home item.',
    budgetTier: '1000-5000',
    styles: ['Personalized', 'Traditional'],
    formats: ['Physical gift', 'Personalized keepsake'],
  },
  {
    id: 'custom-wedding-date-artwork',
    name: 'Custom Wedding Date Artwork',
    shortDescription: 'A minimal print featuring their wedding date, venue or a meaningful line from their story.',
    whyItWorks: 'It captures the milestone without making assumptions about their home decor or lifestyle.',
    bestFor: 'Design-aware couples and friends who want a tasteful, romantic keepsake',
    budgetInr: '₹1,500–₹8,000',
    budgetUsd: '$25–$120',
    giftType: 'Personalized',
    presentationIdea: 'Frame it in a simple, elegant frame and include the location or a short quote.',
    budgetTier: '1000-5000',
    styles: ['Personalized', 'Modern'],
    formats: ['Physical gift', 'Personalized keepsake'],
  },
  {
    id: 'personalized-serving-board',
    name: 'Personalized Serving Board',
    shortDescription: 'A useful host piece engraved with a name, date or short family message.',
    whyItWorks: 'It fits beautifully into shared hosting rituals and continues to earn its place in a new home.',
    bestFor: 'Friends who enjoy entertaining and couples building a home together',
    budgetInr: '₹1,800–₹6,000',
    budgetUsd: '$30–$90',
    giftType: 'Personalized',
    presentationIdea: 'Pair it with a handwritten note about the first dinner they should host together.',
    budgetTier: '1000-5000',
    styles: ['Personalized', 'Practical'],
    formats: ['Physical gift', 'Personalized keepsake'],
  },
  {
    id: 'premium-dinnerware-set',
    name: 'Premium Dinnerware Set',
    shortDescription: 'A durable, elegant tableware collection for daily meals and future hosting occasions.',
    whyItWorks: 'It is practical, long-lasting and especially relevant as the couple settles into a shared home.',
    bestFor: 'Newlyweds setting up a kitchen and family members buying a substantial present',
    budgetInr: '₹5,000–₹25,000',
    budgetUsd: '$100–$350',
    giftType: 'Home',
    presentationIdea: 'Choose a classic neutral finish that works across everyday meals and special dinners.',
    registryNote: 'A strong option if the couple has a registry or a clear dining preference.',
    budgetTier: '5000-10000',
    styles: ['Practical', 'Traditional'],
    formats: ['Physical gift'],
  },
  {
    id: 'quality-cookware-set',
    name: 'Quality Cookware Set',
    shortDescription: 'A reliable essentials set that helps a newly married couple cook and host with ease.',
    whyItWorks: 'Cookware is useful for everyday life and tends to be appreciated when it matches their cooking style.',
    bestFor: 'Couples moving into a new home and people who know their kitchen preferences',
    budgetInr: '₹7,000–₹35,000',
    budgetUsd: '$150–$600',
    giftType: 'Practical',
    presentationIdea: 'Confirm material preferences such as stainless steel or cast iron before purchase.',
    registryNote: 'Best when aligned with a registry or a known cooking setup.',
    budgetTier: '5000-10000',
    styles: ['Practical', 'Modern'],
    formats: ['Physical gift'],
  },
  {
    id: 'luxury-bedding-set',
    name: 'Luxury Bedding Set',
    shortDescription: 'A premium set of bedding that adds comfort and warmth to their shared home.',
    whyItWorks: 'It is both useful and emotional, making it ideal for family or close-friend gifting.',
    bestFor: 'Family members, siblings and close friends who want a practical luxury gift',
    budgetInr: '₹8,000–₹30,000',
    budgetUsd: '$150–$500',
    giftType: 'Home',
    presentationIdea: 'Check the bed size and colour palette before purchasing to keep it personal and useful.',
    budgetTier: '5000-10000',
    styles: ['Practical', 'Modern'],
    formats: ['Physical gift'],
  },
  {
    id: 'personalized-couple-portrait',
    name: 'Personalized Couple Portrait',
    shortDescription: 'A commissioned illustration or portrait reflecting the couple and their shared story.',
    whyItWorks: 'It creates a visual memory of the wedding and can become a meaningful feature in their home.',
    bestFor: 'Siblings and extended family who want a meaningful and personal wedding gift',
    budgetInr: '₹4,000–₹20,000',
    budgetUsd: '$75–$300',
    giftType: 'Personalized',
    presentationIdea: 'Commission a clean, editorial style using one clear reference photo or their venue details.',
    deliveryConsideration: 'Best ordered early enough for finishing, framing and delivery around the wedding.',
    budgetTier: '1000-5000',
    styles: ['Personalized', 'Modern'],
    formats: ['Physical gift', 'Personalized keepsake'],
  },
  {
    id: 'wedding-memory-box',
    name: 'Wedding Memory Box',
    shortDescription: 'A keepsake box for invitations, flowers, vows, notes, photos and mementos from the celebration.',
    whyItWorks: 'It gives the couple a thoughtful place to store the earliest parts of married life and the wedding itself.',
    bestFor: 'Family, older relatives and anyone looking for an enduring keepsake',
    budgetInr: '₹2,500–₹10,000',
    budgetUsd: '$35–$150',
    giftType: 'Personalized',
    presentationIdea: 'Include a few archival envelopes and a simple note inviting them to add their first-year memories.',
    budgetTier: '1000-5000',
    styles: ['Personalized', 'Traditional'],
    formats: ['Physical gift', 'Personalized keepsake'],
  },
  {
    id: 'engraved-glassware-set',
    name: 'Engraved Glassware Set',
    shortDescription: 'Elegant glasses for toasts, dinners and future gatherings they host together.',
    whyItWorks: 'It feels celebratory and still practical enough for regular use in a home they are building.',
    bestFor: 'Friends, coworkers and guests choosing a tasteful yet useful wedding gift',
    budgetInr: '₹3,000–₹15,000',
    budgetUsd: '$45–$220',
    giftType: 'Traditional',
    presentationIdea: 'Use initials, a wedding date or a short toast phrase to keep the engraving meaningful.',
    budgetTier: '1000-5000',
    styles: ['Traditional', 'Personalized'],
    formats: ['Physical gift', 'Personalized keepsake'],
  },
  {
    id: 'premium-home-fragrance-set',
    name: 'Premium Home Fragrance Set',
    shortDescription: 'A refined fragrance collection for a welcoming new home and calmer evenings together.',
    whyItWorks: 'It works as a practical housewarming piece without requiring exact decor knowledge.',
    bestFor: 'Coworkers, acquaintances and guests who prefer a tasteful, easy-to-use gift',
    budgetInr: '₹2,000–₹8,000',
    budgetUsd: '$35–$120',
    giftType: 'Home',
    presentationIdea: 'Choose subtle notes and include a short card inviting them to enjoy it during their first year together.',
    budgetTier: '1000-5000',
    styles: ['Home', 'Modern'],
    formats: ['Physical gift'],
  },
  {
    id: 'couples-travel-experience',
    name: 'Couple’s Travel Experience',
    shortDescription: 'A guided excursion, food tour, workshop or shared experience built for the newlyweds.',
    whyItWorks: 'It offers a memory they can make together rather than another object to store.',
    bestFor: 'Couples who already have what they need at home and value shared moments',
    budgetInr: '₹5,000–₹30,000',
    budgetUsd: '$100–$450',
    giftType: 'Experience',
    presentationIdea: 'Select a flexible experience and share a note about why it suits their interests.',
    budgetTier: '5000-10000',
    styles: ['Experience', 'Modern'],
    formats: ['Experience'],
  },
  {
    id: 'hotel-or-resort-gift-voucher',
    name: 'Hotel or Resort Gift Voucher',
    shortDescription: 'A flexible credit for a getaway, staycation or weekend that helps the couple recharge.',
    whyItWorks: 'It creates a premium experience while respecting their own schedules and travel preferences.',
    bestFor: 'Close friends, siblings and group gifting situations',
    budgetInr: '₹10,000–₹50,000+',
    budgetUsd: '$200–$750+',
    giftType: 'Experience',
    presentationIdea: 'Confirm expiration dates, blackout dates and redemption rules before presenting it.',
    deliveryConsideration: 'Travel vouchers often need a little flexibility around dates and local hotel policies.',
    budgetTier: '10000-25000',
    styles: ['Experience', 'Modern'],
    formats: ['Experience'],
  },
  {
    id: 'fine-dining-gift-card',
    name: 'Fine Dining Gift Card',
    shortDescription: 'A restaurant gift card for a first date-night or a celebratory meal after the wedding.',
    whyItWorks: 'It is memorable without requiring storage, setup or a registry match.',
    bestFor: 'Friends, coworkers and last-minute wedding gifting',
    budgetInr: '₹2,500–₹15,000',
    budgetUsd: '$50–$250',
    giftType: 'Experience',
    presentationIdea: 'Suggest they save it for a relaxed dinner once the wedding hosting is over.',
    budgetTier: '1000-5000',
    styles: ['Experience', 'Modern'],
    formats: ['Experience'],
  },
  {
    id: 'home-appliance-gift',
    name: 'Home Appliance Gift',
    shortDescription: 'A practical kitchen or home appliance chosen from a known need or wedding registry.',
    whyItWorks: 'Appliances solve a real daily need and can save the couple time once they settle in together.',
    bestFor: 'Family members and close relatives who want a useful, lasting gift',
    budgetInr: '₹5,000–₹40,000',
    budgetUsd: '$100–$650',
    giftType: 'Home',
    presentationIdea: 'Use the registry if one exists and avoid guessing the exact model or finish.',
    registryNote: 'This is easiest to get right when the couple has shared a shortlist or registry.',
    budgetTier: '5000-10000',
    styles: ['Practical', 'Home'],
    formats: ['Physical gift'],
  },
  {
    id: 'cash-wedding-gift',
    name: 'Cash Wedding Gift',
    shortDescription: 'A flexible contribution that can support their home, honeymoon or next chapter together.',
    whyItWorks: 'Cash can be a thoughtful and appropriate wedding gift when it suits the couple, their culture, and your relationship.',
    bestFor: 'Close family, friends, and gifting situations where a registry may not be relevant',
    budgetInr: 'Varies by relationship and comfort',
    budgetUsd: 'Varies by relationship and comfort',
    giftType: 'Traditional',
    presentationIdea: 'Place it in a quality envelope or card with a handwritten note that reflects your wishes for their future.',
    budgetTier: '10000-25000',
    styles: ['Traditional', 'Practical'],
    formats: ['Cash'],
  },
  {
    id: 'wedding-keepsake-box',
    name: 'Wedding Keepsake Box',
    shortDescription: 'A presentation-ready box for vows, cards, notes and the first year of memories together.',
    whyItWorks: 'It gives the couple a beautiful ritual for preserving the earliest chapters of marriage.',
    bestFor: 'Meaningful family gifts and relatives wanting a lasting remembrance',
    budgetInr: '₹3,000–₹12,000',
    budgetUsd: '$50–$180',
    giftType: 'Traditional',
    presentationIdea: 'Add a note for them to open on a future anniversary alongside a few keepsakes.',
    budgetTier: '1000-5000',
    styles: ['Traditional', 'Personalized'],
    formats: ['Physical gift', 'Personalized keepsake'],
  },
  {
    id: 'personalized-new-home-address-sign',
    name: 'Personalized New-Home Address Sign',
    shortDescription: 'A subtle home marker celebrating their first shared address as newlyweds.',
    whyItWorks: 'It bridges the wedding milestone with the beginning of their new life together in a practical way.',
    bestFor: 'Couples starting a new home and family members who want a meaningful keepsake',
    budgetInr: '₹2,000–₹10,000',
    budgetUsd: '$35–$150',
    giftType: 'Personalized',
    presentationIdea: 'Confirm the exact address spelling, material and mounting style before ordering.',
    budgetTier: '1000-5000',
    styles: ['Personalized', 'Modern'],
    formats: ['Physical gift', 'Personalized keepsake'],
  },
  {
    id: 'premium-tea-or-coffee-set',
    name: 'Premium Tea or Coffee Set',
    shortDescription: 'A thoughtful daily ritual with quality beans, leaves and serving pieces.',
    whyItWorks: 'It is portable, useful and appropriate for couples who appreciate quiet routines as much as special occasions.',
    bestFor: 'Coworkers, friends and couples who enjoy a daily ritual together',
    budgetInr: '₹1,500–₹8,000',
    budgetUsd: '$25–$120',
    giftType: 'Practical',
    presentationIdea: 'Choose their known preferred blend or tea and add two mugs or a compact brewer.',
    budgetTier: '1000-5000',
    styles: ['Practical', 'Traditional'],
    formats: ['Physical gift'],
  },
  {
    id: 'newlywed-date-night-experience',
    name: 'Newlywed Date-Night Experience',
    shortDescription: 'A shared class, theatre outing or curated date-night experience for the newly married couple.',
    whyItWorks: 'It gives them a memorable experience after the wedding instead of more household items.',
    bestFor: 'Friends and family wanting a memorable, flexible present',
    budgetInr: '₹3,000–₹18,000',
    budgetUsd: '$60–$275',
    giftType: 'Experience',
    presentationIdea: 'Choose something transferable and leave plenty of room for them to pick the date.',
    budgetTier: '1000-5000',
    styles: ['Experience', 'Modern'],
    formats: ['Experience'],
  },
  {
    id: 'honeymoon-experience-contribution',
    name: 'Honeymoon Experience Contribution',
    shortDescription: 'A contribution toward a memorable honeymoon meal, excursion or upgrade they can enjoy together.',
    whyItWorks: 'It supports one meaningful part of their honeymoon without imposing a complete plan.',
    bestFor: 'Close family, siblings and group gifts for couples who already have a home',
    budgetInr: '₹5,000–₹50,000+',
    budgetUsd: '$100–$750+',
    giftType: 'Experience',
    presentationIdea: 'Frame it as support for a specific trip moment such as a meal, trip, or unforgettable outing.',
    budgetTier: '5000-10000',
    styles: ['Experience', 'Luxury'],
    formats: ['Cash', 'Experience'],
  },
];

export const faqs: WeddingFAQ[] = [
  {
    question: 'What is a good wedding gift for a couple?',
    answer: 'A good wedding gift fits the couple’s life together. If they have a registry, it is a reliable starting point. Otherwise, useful home gifts, a personalized keepsake, a shared experience, or a flexible cash gift can all feel thoughtful when matched to the couple’s needs and your relationship.',
  },
  {
    question: 'What are the best wedding gifts for newlyweds?',
    answer: 'The strongest choices balance usefulness and meaning. Practical home essentials, a memory box, personalized artwork, a premium dining experience, or a contribution toward a trip can all work well, especially when they suit the couple’s life after the wedding.',
  },
  {
    question: 'How much should you spend on a wedding gift?',
    answer: 'There is no universal amount. Budget should depend on your relationship with the couple, local expectations, the event, and what feels comfortable for you. A thoughtful gift that fits your means will be valued more than an expensive item that creates pressure.',
  },
  {
    question: 'What are unique wedding gifts for couples?',
    answer: 'Unique wedding gifts usually give the couple a memory, a useful upgrade, or something deeply tied to their story. Custom date artwork, a carefully selected travel experience, a wedding memory box, or a meaningful contribution toward a honeymoon experience can all feel distinctive without becoming overly personal.',
  },
  {
    question: 'What are thoughtful wedding gifts?',
    answer: 'Thoughtful wedding gifts often show that you understand the couple’s routine, priorities or shared story. A custom keepsake, a gift tied to their registry, or a practical item paired with a warm note often feels more meaningful than a generic luxury item.',
  },
  {
    question: 'What are practical wedding gifts for newlyweds?',
    answer: 'Practical wedding gifts include dinnerware, cookware, bedding, premium tea or coffee sets, and registry-led appliances. They work best when they reflect a real need, not just a broad guess about how the couple should live.',
  },
  {
    question: 'What are good personalized wedding gifts?',
    answer: 'Photo albums, date artwork, serving boards, couple portraits, address signs, engraved glassware, and memory boxes are all great personalized wedding gifts if the personalization feels elegant and true to the couple rather than overly intimate.',
  },
  {
    question: 'What are good wedding gifts for friends?',
    answer: 'Friends can often choose thoughtful but not overly expensive gifts. A personalized serving board, a good dining experience, an album, or an experience they can enjoy together often feels personal without creating financial strain.',
  },
  {
    question: 'What are good last-minute wedding gifts?',
    answer: 'Fine dining gift cards, hotel or resort vouchers, cash in a thoughtful card, a quality tea or coffee set, or a transferable date-night experience can all work well as last-minute wedding gifts. Check local delivery timing, digital delivery options and expiry details before purchase.',
  },
  {
    question: 'Is cash a good wedding gift?',
    answer: 'Cash can be an appropriate wedding gift when it suits the couple, their preferences and your relationship. The presentation matters: a quality card, elegant envelope and a handwritten note help it feel considered rather than impersonal.',
  },
];

export const styleGuidance = [
  {
    title: 'Personalized',
    description: 'The personalized wedding photo album, custom wedding date artwork, couple portrait, memory box and address sign work well when you want the gift to reflect the couple’s shared milestone.',
  },
  {
    title: 'Practical',
    description: 'Dinnerware, cookware, bedding, premium tea or coffee, and a registry-led appliance are the strongest practical wedding gifts because they support the couple’s daily life after the wedding.',
  },
  {
    title: 'Home',
    description: 'A premium dinnerware set, home fragrance set, bedding, or appliance gift suits couples who want a stylish, useful upgrade for the home they are building together.',
  },
  {
    title: 'Experience',
    description: 'The couple’s travel experience, fine dining gift card, hotel voucher, new date-night experience and honeymoon contribution create memories rather than more household items.',
  },
  {
    title: 'Traditional',
    description: 'Dinnerware, glassware, memory boxes, keepsake boxes and cash remain appropriate when you want a classic, respectful wedding gift with clear occasion fit.',
  },
  {
    title: 'Modern',
    description: 'A date artwork, travel voucher, modern home fragrance set or contemporary experience can fit couples who prefer lighter, flexible and understated wedding gifting.',
  },
];

export const relationshipGuidance = [
  {
    title: 'Friends',
    description: 'Friends can lean thoughtful and useful, choosing a personalized serving board, dating experience, photo album or dining gift card that feels personal without being overly formal.',
  },
  {
    title: 'Siblings',
    description: 'Siblings can choose something more personal and lasting, such as a portrait, memory box, travel contribution, or a meaningful home gift that reflects their closeness to the couple.',
  },
  {
    title: 'Family',
    description: 'Family gifts can be more substantial and meaningful, especially for home upgrades, premium bedding, a travel contribution, or a keepsake that marks the beginning of married life.',
  },
  {
    title: 'Coworkers',
    description: 'Coworker gifts should be tasteful, neutral and easy to appreciate. A refined dining experience, tea or coffee set, home fragrance or elegant glassware feels appropriate without overstepping personal boundaries.',
  },
];

export const budgetGuidance = [
  {
    title: 'Under ₹1,000 / Under $50',
    summary: 'Small, thoughtful and easy to personalize.',
    range: 'Typical range: a premium tea or coffee set, a small photo keepsake or a card with a simple cash contribution.',
    note: 'Depending on brand, materials, customization and location.',
  },
  {
    title: '₹1,000–₹5,000 / $50–$150',
    summary: 'This range is excellent for meaningful, useful gifts.',
    range: 'Typical range: personalized serving board, wedding date artwork, quality home fragrance, glassware, or a modest experience.',
    note: 'Experience prices vary by provider.',
  },
  {
    title: '₹5,000–₹10,000 / $150–$300',
    summary: 'A comfortable middle ground for practical and memorable gifting.',
    range: 'Typical range: premium dinnerware, memory box, date-night experience, tea or coffee set or a meaningful contribution toward an outing.',
    note: 'Depending on brand, materials, customization and location.',
  },
  {
    title: '₹10,000–₹25,000 / $300–$750',
    summary: 'This range opens up stronger home, travel and experience-led choices.',
    range: 'Typical range: home appliance, travel voucher, hotel stay, premium bedding or a meaningful honeymoon contribution.',
    note: 'Experience prices vary by provider.',
  },
  {
    title: '₹25,000+ / $750+',
    summary: 'High-value gifts should be clearly relevant and purposeful.',
    range: 'Typical range: substantial home upgrades, larger honeymoon contribution, resort voucher or premium experience tied to the couple’s plan.',
    note: 'Depending on brand, materials, customization and location.',
  },
];

export const relatedGuides: WeddingGuide[] = [
  { label: 'Personalized Gift Ideas', href: '/gifts/personalized-romantic-gifts', description: 'Custom keepsakes with more personal meaning.' },
  { label: 'Luxury Gift Ideas', href: '/gifts/luxury-romantic-gifts', description: 'Refined choices for meaningful milestones.' },
  { label: 'Experience Gifts for Couples', href: '/gifts/experience-gifts-for-couples', description: 'Shared activities that create lasting memories.' },
];
