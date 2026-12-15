
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const pageUrl = 'https://www.myloveverse.com/gifts/experience-gifts';

export const metadata: Metadata = {
  title: 'Best Experience Gifts: 20 Memorable Ideas for 2026 | LoveVerse',
  description:
    'Discover the best experience gifts for 2026, from private dinners and cooking classes to creative workshops, outdoor adventures, wellness experiences and memorable activities for two.',
  keywords: [
    'experience gifts',
    'experience gift ideas',
    'best experience gifts',
    'unique experience gifts',
    'romantic experience gifts',
    'experience gifts for couples',
    'experience gifts for two',
    'memorable experience gifts',
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Best Experience Gifts: 20 Memorable Ideas for 2026 | LoveVerse',
    description:
      'Explore memorable experience gifts including dining, creative activities, outdoor adventures, wellness experiences and activities for two.',
    url: pageUrl,
    type: 'website',
    siteName: 'LoveVerse',
    images: [{ url: '/og/gifts.jpg', width: 1200, height: 630, alt: 'Best experience gifts from LoveVerse' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Experience Gifts: 20 Memorable Ideas for 2026 | LoveVerse',
    description:
      'Explore memorable experience gifts including dining, creative activities, outdoor adventures, wellness experiences and activities for two.',
    images: ['/og/gifts.jpg'],
  },
};

const gifts = [
  { number: '01', title: 'Private Chef Dinner', description: 'A private chef dinner brings a restaurant-style meal into a more intimate setting. It is a strong choice for couples, food lovers or anyone who would appreciate an evening built around good food and conversation. Ask about dietary needs, menu preferences and whether the chef supplies tableware before booking.', bestFor: 'Food lovers and intimate evenings', planning: 'Medium', budget: '$$$' },
  { number: '02', title: 'Couples Spa Day', description: 'A couples spa day creates unhurried time to relax together. Look for a package that combines treatments with access to a quiet lounge, pool or sauna, rather than choosing on treatment length alone. Confirm whether both guests can be scheduled at the same time and check accessibility before gifting it.', bestFor: 'Relaxation seekers and shared downtime', planning: 'Easy', budget: '$$' },
  { number: '03', title: 'Hot Air Balloon Ride', description: 'A hot air balloon ride offers a calm way to see a familiar landscape from a new perspective. Weather can affect the schedule, so choose a provider with clear rescheduling terms and give the recipient several possible dates. Early starts, transport and clothing suitable for changing temperatures are worth planning.', bestFor: 'Scenic views and milestone moments', planning: 'Medium', budget: '$$$' },
  { number: '04', title: 'Cooking Class', description: 'A cooking class turns a meal into something you make together. Choose a class that matches the recipient, whether that means regional cuisine, baking, pasta or plant-based cooking. Check class size, take-home food and the level of hands-on participation so the experience feels engaging rather than like a demonstration.', bestFor: 'Food lovers and curious beginners', planning: 'Easy', budget: '$$' },
  { number: '05', title: 'Wine Tasting', description: 'A wine tasting is a polished experience gift for someone who enjoys flavor, conversation and learning at an easy pace. A local vineyard, specialist shop or guided tasting can work equally well. Confirm non-alcoholic options if needed, and consider arranging transport so the recipient can enjoy the experience without logistics getting in the way.', bestFor: 'Curious food and drink enthusiasts', planning: 'Easy', budget: '$$' },
  { number: '06', title: 'Sunset Sailing Experience', description: 'A sunset sailing experience combines an outing with a memorable setting and works well for two people or a small group. Check what is included, from refreshments to weather protection, and whether the route is suitable for anyone prone to motion sickness. A flexible booking date makes this gift much easier to enjoy.', bestFor: 'People who love water and views', planning: 'Medium', budget: '$$$' },
  { number: '07', title: 'Photography Session', description: 'A photography session gives someone an experience and a set of images they can keep. Find a photographer whose style matches the recipient and ask how many edited images are included. Share location, clothing and privacy preferences in advance so the session feels natural instead of overly staged.', bestFor: 'People who value photographs and creativity', planning: 'Medium', budget: '$$$' },
  { number: '08', title: 'Pottery Workshop', description: 'A pottery workshop is a tactile, low-pressure way to try something new. Beginners can usually make a small piece under guidance, with glazing and firing handled later by the studio. Check the collection timeline, clothing guidance and whether the session is wheel-based or hand-building before choosing the class.', bestFor: 'Creative people and hands-on learners', planning: 'Easy', budget: '$$' },
  { number: '09', title: 'Concert or Live Show', description: 'Tickets to a concert, theatre production, comedy show or dance performance turn an evening into a shared event. Choose the artist or genre carefully, then check the venue, seating, date and transport. When the event is not announced yet, a flexible voucher can be more thoughtful than guessing the recipient\'s availability.', bestFor: 'Music, theatre and entertainment fans', planning: 'Easy', budget: '$$' },
  { number: '10', title: 'Scenic Helicopter Ride', description: 'A scenic helicopter ride is a short, high-impact experience for someone who enjoys unusual views and a little adventure. Compare flight times, passenger restrictions and weather policies, and make sure the departure point is practical. It is especially useful as a shared experience gift when the recipient prefers memorable outings to physical objects.', bestFor: 'Aerial views and once-in-a-while adventures', planning: 'Medium', budget: '$$$$' },
  { number: '11', title: 'Outdoor Adventure', description: 'An outdoor adventure can mean kayaking, climbing, canyoning, a guided hike or another activity that fits the recipient\'s comfort level. Select a reputable provider, ask about equipment and confirm the required fitness level. A date with a backup plan helps keep the gift enjoyable when conditions change.', bestFor: 'Active people and new challenges', planning: 'Medium', budget: '$$–$$$' },
  { number: '12', title: 'Food Tour', description: 'A food tour makes a city, neighborhood or market part of the present. Smaller groups often allow more conversation with the guide, while a private tour can better accommodate dietary needs. Check walking distance, tasting inclusions and the meeting point so the recipient knows what kind of afternoon to expect.', bestFor: 'Local explorers and serious eaters', planning: 'Easy', budget: '$$' },
  { number: '13', title: 'Weekend Getaway Experience', description: 'A weekend getaway experience gives someone protected time away from ordinary routines. Keep the planning considerate by checking dates, travel preferences and the pace they enjoy before booking. A well-chosen stay can be simple: a comfortable room, one meaningful activity and enough open time to feel restorative.', bestFor: 'People who need a change of pace', planning: 'High', budget: '$$$–$$$$' },
  { number: '14', title: 'Stargazing Experience', description: 'A stargazing experience can be as simple as a guided night-sky walk or as curated as an observatory visit with a telescope. Choose a location with a weather alternative and consider warmth, transport and accessibility. It is a memorable experience gift for someone who appreciates quiet, wonder and unhurried conversation.', bestFor: 'Quiet evenings and astronomy fans', planning: 'Medium', budget: '$' },
  { number: '15', title: 'Dance Class', description: 'A dance class is a playful way to learn something together without needing prior experience. Salsa, swing, ballroom and contemporary workshops all create different moods, so match the style to the recipient. Look for beginner-friendly language, a clear class length and an option to continue only if they enjoy it.', bestFor: 'Playful people and active couples', planning: 'Easy', budget: '$$' },
  { number: '16', title: 'Sunset Picnic Experience', description: 'A sunset picnic experience can be simple or carefully catered, depending on the setting and the recipient. Plan a comfortable place to sit, food they genuinely like and a weather backup. The strongest version is not about extravagance; it is about making time feel intentional and giving the evening room to unfold.', bestFor: 'Slow evenings and thoughtful simplicity', planning: 'Easy', budget: '$' },
  { number: '17', title: 'Cultural Experience', description: 'A cultural experience might be a museum evening, heritage walk, live traditional performance or guided visit to a meaningful local site. Choose something with a strong connection to the recipient\'s interests rather than relying on a generic attraction. Check opening hours, language options and whether tickets need to be booked ahead.', bestFor: 'Learners and curious travelers', planning: 'Easy', budget: '$–$$' },
  { number: '18', title: 'Wellness Retreat Day', description: 'A wellness retreat day offers a fuller reset than a single treatment, often combining movement, quiet spaces, nourishing food or guided relaxation. Read the schedule carefully and choose a pace the recipient will actually enjoy. Confirm what is included, what to bring and whether the program allows enough unstructured time.', bestFor: 'People who enjoy restorative routines', planning: 'Medium', budget: '$$$' },
  { number: '19', title: 'Horseback Riding Experience', description: 'A guided horseback riding experience can make an ordinary day feel distinct, especially on a scenic route or at sunset. Choose a stable with qualified guides and honest information about rider ability. Ask about helmets, footwear, weather policies and the length of the ride so the recipient feels prepared.', bestFor: 'Animal lovers and outdoor explorers', planning: 'Medium', budget: '$$–$$$' },
  { number: '20', title: 'Memory-Making Day', description: 'A memory-making day is a flexible itinerary built around several things the recipient already loves: a favorite breakfast, a new activity, a meaningful place and time to talk. It works when a single booking does not fit. Keep the schedule spacious, include their preferences and handle the practical details so the day feels generous.', bestFor: 'People who value personal time together', planning: 'High', budget: '$$–$$$' },
];

const irisGalerieUrl = 'https://irisgalerie.com/en/concept?utm_source=myloveverse&utm_medium=referral&utm_campaign=sponsorise-2026&utm_content=experience-gifts';
const irisGalerieImages = [
  { src: '/images/iris-galerie/solo-or-together.webp', alt: 'Two irises combined into one Iris Galerie artwork', width: 1600, height: 1600 },
  { src: '/images/iris-galerie/at-home.webp', alt: 'Iris artwork displayed above a sofa at home', width: 1600, height: 679 },
  { src: '/images/iris-galerie/jewelry.webp', alt: 'Personalized iris jewelry worn close to the eye', width: 1600, height: 837 },
  { src: '/images/iris-galerie/gallery-experience.webp', alt: 'A visitor having an iris photographed at Iris Galerie', width: 1247, height: 820 },
];

const comparisons = [
  ['Private Chef Dinner', '$$$', '2–3 hours', 'Low', 'Moderate'],
  ['Cooking Class', '$$', '2–3 hours', 'Low', 'Easy'],
  ['Hot Air Balloon Ride', '$$$', '2–4 hours', 'Low', 'Moderate'],
  ['Pottery Workshop', '$$', '2–3 hours', 'Low', 'Easy'],
  ['Outdoor Adventure', '$$–$$$', '2–6 hours', 'High', 'Moderate'],
  ['Sunset Sailing Experience', '$$$', '2–3 hours', 'Low', 'Moderate'],
  ['Food Tour', '$$', '2–4 hours', 'Moderate', 'Easy'],
  ['Photography Session', '$$$', '1–2 hours', 'Low', 'Moderate'],
  ['Wellness Retreat Day', '$$$', '4–8 hours', 'Low', 'Moderate'],
  ['Concert or Live Show', '$$–$$$', '2–4 hours', 'Low', 'Easy'],
];

const faqs = [
  ['What are experience gifts?', 'Experience gifts are activities, events, outings, classes, meals or memorable moments given instead of a physical object. They can be planned for one person, two people or a small group, from a cooking class and private dinner to a cultural visit or outdoor adventure. The best choice reflects the recipient\'s interests, schedule and comfort level.'],
  ['What is a good experience gift?', 'A good experience gift is specific enough to feel considered but flexible enough to be genuinely useful. A cooking class suits someone curious about food, while a spa day may suit someone who needs downtime. Look at the recipient\'s interests, available dates, preferred pace and location before choosing the activity itself.'],
  ['What are the best experience gifts?', 'The best experience gifts are the ones the recipient will realistically enjoy and remember. Private dining, cooking classes, creative workshops, live shows, food tours, sailing and wellness experiences are strong starting points. For a more adventurous person, consider a balloon ride, guided outdoor activity or horseback riding experience with clear practical planning.'],
  ['What are unique experience gift ideas?', 'Unique experience gift ideas do not need to be extreme or expensive. A pottery workshop, guided stargazing evening, photography session, cultural experience or carefully planned memory-making day can feel distinctive because it matches the person. Look for a local activity they have mentioned but never made time to try.'],
  ['What are good experience gifts for couples?', 'Good experience gifts for couples create comfortable time together without forcing a particular kind of romance. Private chef dinners, sunset sailing, cooking classes, spa days, food tours and live shows are versatile options. For experience gifts for two, check both people\'s schedules, food preferences, mobility needs and appetite for activity.'],
  ['What are affordable experience gifts?', 'Affordable experience gifts include a sunset picnic, stargazing, a local cultural activity, a beginner dance class or a community workshop. A thoughtful itinerary can matter more than a high price. Check local listings, off-peak dates and small independent providers, and make sure any voucher has clear validity and booking terms.'],
  ['How do I choose an experience gift?', 'Start with five questions: what does the recipient enjoy, when are they free, where should it happen, how active do they want to be and how much flexibility will they need? Then compare the provider\'s cancellation policy, accessibility, inclusions and practical requirements. The right experience gift should feel exciting rather than like another obligation.'],
  ['Can experience gifts be given for any occasion?', 'Yes. Experience gifts can suit birthdays, anniversaries, weddings, holidays, milestones or an ordinary day when you want to create time together. They are especially useful when someone has enough possessions or prefers shared memories. Match the scale to the occasion, from a picnic or show to a full weekend getaway experience.'],
];

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'LoveVerse',
  url: 'https://www.myloveverse.com',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'LoveVerse',
  url: 'https://www.myloveverse.com',
};

const webpageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Best Experience Gifts: 20 Memorable Ideas for 2026',
  description: metadata.description,
  url: pageUrl,
  isPartOf: { '@type': 'WebSite', name: 'LoveVerse', url: 'https://www.myloveverse.com' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
    { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
    { '@type': 'ListItem', position: 3, name: 'Experience Gifts', item: pageUrl },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Best Experience Gifts: 20 Memorable Ideas for 2026',
  description: metadata.description,
  url: pageUrl,
  author: { '@type': 'Organization', name: 'LoveVerse' },
  publisher: organizationSchema,
  mainEntityOfPage: pageUrl,
};

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '20 Best Experience Gifts',
  itemListElement: gifts.map((gift, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: gift.title,
    url: `${pageUrl}#gift-${String(index + 1).padStart(2, '0')}`,
  })),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

const schemaData = [organizationSchema, websiteSchema, webpageSchema, breadcrumbSchema, articleSchema, itemListSchema, faqSchema];

const sectionHeading = 'font-serif text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl';
const sectionShell = 'mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20';

const getBudgetLabel = (budget?: string) => (budget && budget.trim() ? budget : 'Budget varies by provider and location');

export default function ExperienceGiftsPage() {
  return (
    <main className="bg-[#F8F5EF] text-[#111111]">
      {schemaData.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="border-b border-[#111111]/10 bg-[#F8F5EF]">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
          <nav aria-label="Breadcrumb" className="mb-12 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#111111]/55">
            <Link href="/" className="transition-colors hover:text-[#C9A96E]">Home</Link><span>/</span>
            <Link href="/gifts" className="transition-colors hover:text-[#C9A96E]">Gifts</Link><span>/</span>
            <span className="text-[#111111]">Experience Gifts</span>
          </nav>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#9b7740]">LoveVerse Experience Gift Guide</p>
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h1 className="max-w-4xl font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">Best Experience Gifts: 20 Memorable Ideas for 2026</h1>
            </div>
            <div className="max-w-xl lg:pb-1">
              <p className="text-base leading-8 text-[#111111]/70 sm:text-lg">Give someone more than a physical gift. Discover experience gifts that turn time together into memorable moments - from private dining and creative workshops to outdoor adventures and relaxing wellness experiences.</p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a href="#experience-gifts" className="inline-flex items-center rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C9A96E]">Explore Experience Gifts <span className="ml-3" aria-hidden="true">→</span></a>
                <span className="text-sm text-[#111111]/55">Thoughtful experiences for memorable moments.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="quick-answer">
        <div className={sectionShell}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b7740]">A quick answer</p>
          <h2 id="quick-answer" className={sectionHeading}>What Are the Best Experience Gifts?</h2>
          <p className="mt-6 max-w-4xl text-base leading-8 text-[#111111]/70">The best experience gifts give someone an activity, event, outing, class, meal or memorable moment instead of another physical object. A private dinner creates an intimate evening, while a cooking class makes the recipient part of the experience. A spa experience, hot air balloon ride, sailing trip, photography session, art workshop, food tour, live show or outdoor adventure can all work beautifully when they match the person receiving them. For experience gifts for two, consider how both people like to spend time together and how much planning they will enjoy. A memorable experience gift does not have to be elaborate or expensive; it simply needs to feel intentional, practical and connected to a genuine interest. For more <Link href="/gifts" className="underline decoration-[#C9A96E] underline-offset-4">gift ideas</Link>, browse the LoveVerse gifts hub.</p>
        </div>
      </section>

      <section aria-labelledby="what-makes-special">
        <div className={sectionShell}>
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b7740]">The meaning behind the gift</p>
            <h2 id="what-makes-special" className={sectionHeading}>What Makes Experience Gifts Special?</h2>
            <p className="mt-6 text-base leading-8 text-[#111111]/70">Experience gifts create shared time, invite someone to try something new and make space for memories that do not arrive in a box. They can interrupt routine, reflect a person&apos;s interests and give two people a story to revisit. Choosing an activity instead of another physical item is often the most thoughtful way to celebrate how someone actually likes to spend their time. When a personal detail matters as much as the activity, compare these ideas with our <Link href="/gifts/personalized-romantic-gifts" className="underline decoration-[#C9A96E] underline-offset-4">personalized romantic gifts</Link> guide.</p>
          </div>
        </div>
      </section>

      <section id="experience-gifts" className="bg-white" aria-labelledby="gift-list-heading">
        <div className={sectionShell}>
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b7740]">The curated list</p>
            <h2 id="gift-list-heading" className={sectionHeading}>20 Best Experience Gifts for 2026</h2>
            <p className="mt-5 text-base leading-8 text-[#111111]/65">These are important, distinct experience gift ideas chosen for their usefulness, variety and ability to create time worth remembering.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="min-w-0 rounded-2xl border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-7" aria-label="Sponsored recommendation from Iris Galerie">
              <div className="flex items-center justify-between gap-4 border-b border-[#111111]/10 pb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b7740]">Sponsored</p>
                <Image src="/images/iris-galerie/logo.webp" alt="Iris Galerie logo" width={890} height={358} unoptimized className="h-10 w-auto rounded-sm" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold">
                <a href={irisGalerieUrl} target="_blank" rel="sponsored noopener noreferrer" className="underline decoration-[#C9A96E] underline-offset-4 transition-colors hover:text-[#9b7740]">Iris Galerie</a>
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#111111]/70">Iris Galerie reveals the unique beauty of your iris and turns it into a piece of art: an art print, an acrylic block or a piece of jewelry. You can choose your iris alone, or combine it with your partner&apos;s (up to six irises on a single creation). Discovering your iris in one of our galleries is free, and every creation is made in Europe and delivered within 21 days.</p>
              <figure className="mt-6 border-t border-[#111111]/10 pt-5">
                <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9b7740]" role="region" aria-label="Iris Galerie artwork and gallery photographs" tabIndex={0}>
                  {irisGalerieImages.map((photo) => (
                    <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized className="h-44 w-auto max-w-none flex-none snap-start rounded-xl sm:h-48" />
                  ))}
                </div>
                <figcaption className="mt-2 text-xs text-[#111111]/50">© Iris Galerie</figcaption>
              </figure>
            </article>
            {gifts.map((gift) => (
              <article key={gift.number} id={`gift-${gift.number}`} className="rounded-2xl border border-[#111111]/10 bg-[#F8F5EF] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-5 border-b border-[#111111]/10 pb-5">
                  <p className="text-xs font-semibold tracking-[0.22em] text-[#9b7740]">{gift.number}</p>
                  <p className="text-sm font-medium text-[#111111]/55">{getBudgetLabel(gift.budget)}</p>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold">{gift.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#111111]/70">{gift.description}</p>
                {gift.number === '13' && <p className="mt-3 text-sm leading-7 text-[#111111]/70">For more destination inspiration, browse the LoveVerse <Link href="/travel" className="underline decoration-[#C9A96E] underline-offset-4">travel guides</Link>.</p>}
                <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#111111]/10 pt-5 text-xs sm:grid-cols-3">
                  <div><dt className="uppercase tracking-[0.16em] text-[#111111]/45">Best for</dt><dd className="mt-1 leading-5 text-[#111111]/80">{gift.bestFor}</dd></div>
                  <div><dt className="uppercase tracking-[0.16em] text-[#111111]/45">Planning</dt><dd className="mt-1 text-[#111111]/80">{gift.planning}</dd></div>
                  <div><dt className="uppercase tracking-[0.16em] text-[#111111]/45">Budget</dt><dd className="mt-1 text-[#111111]/80">{getBudgetLabel(gift.budget)}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-7 text-sm text-[#111111]/55">Budget guide: $ = lower cost, $$ = moderate, $$$ = premium, $$$$ = luxury. Actual prices vary by location and provider.</p>
        </div>
      </section>

      <section aria-labelledby="how-to-choose">
        <div className={sectionShell}>
          <h2 id="how-to-choose" className={sectionHeading}>How to Choose the Right Experience Gift</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[['01', 'Interests', 'Start with what they already enjoy, then look for a fresh version of it.'], ['02', 'Time', 'Check their calendar and choose an experience that fits their natural pace.'], ['03', 'Location', 'Keep travel practical, or make the setting part of the adventure.'], ['04', 'Activity level', 'Match the physical effort and sensory intensity to their comfort level.'], ['05', 'Flexibility', 'Prefer providers with clear booking, cancellation and rescheduling terms.']].map(([number, title, text]) => (
              <div key={number} className="border-t-2 border-[#C9A96E] pt-5"><p className="text-xs tracking-[0.2em] text-[#9b7740]">{number}</p><h3 className="mt-3 font-serif text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-[#111111]/65">{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="comparison-heading">
        <div className={sectionShell}>
          <h2 id="comparison-heading" className={sectionHeading}>Compare Experience Gifts</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#111111]/10">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="bg-[#111111] text-white"><tr>{['Experience', 'Budget', 'Duration', 'Activity Level', 'Planning'].map((heading) => <th key={heading} className="px-5 py-4 font-medium">{heading}</th>)}</tr></thead>
              <tbody>{comparisons.map((row, index) => <tr key={row[0]} className={index % 2 ? 'bg-[#F8F5EF]' : 'bg-white'}>{row.map((cell, cellIndex) => <td key={`${row[0]}-${cellIndex}`} className="border-t border-[#111111]/10 px-5 py-4 text-[#111111]/75">{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-5 text-sm text-[#111111]/55">Budget, duration and availability vary by location and provider.</p>
        </div>
      </section>

      <section aria-labelledby="types-heading">
        <div className={sectionShell}>
          <h2 id="types-heading" className={sectionHeading}>Types of Experience Gifts</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[['Romantic Experiences', 'Private dinners, sunset sailing and intimate activities.'], ['Food Experiences', 'Cooking classes, wine tasting and food tours.'], ['Creative Experiences', 'Pottery, photography and hands-on workshops.'], ['Adventure Experiences', 'Outdoor activities, horseback riding and balloon rides.'], ['Wellness Experiences', 'Spa days, wellness sessions and relaxing retreats.'], ['Entertainment Experiences', 'Concerts, theatre, live shows and cultural events.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-[#111111]/10 bg-white p-6"><h3 className="font-serif text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-[#111111]/65">{text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="budget-heading">
        <div className={sectionShell}>
          <h2 id="budget-heading" className={sectionHeading}>Experience Gifts by Budget</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[['Under ₹2,000 / Under $25', 'Picnic, stargazing, local cultural activity.'], ['₹2,000–₹5,000 / $25–$100', 'Cooking class, pottery workshop, dance class, food tour.'], ['₹5,000–₹15,000 / $100–$300', 'Spa day, photography session, sailing, premium dining.'], ['₹15,000+ / $300+', 'Hot air balloon, helicopter experience, premium getaway.']].map(([title, text]) => <div key={title} className="border-l-2 border-[#C9A96E] px-5 py-2"><h3 className="font-serif text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-[#111111]/65">{text}</p></div>)}
          </div>
          <p className="mt-8 text-sm text-[#111111]/55">These are general planning ranges. Actual prices vary by location, provider and experience. For a separate look at elevated physical and experiential gifting, see our <Link href="/gifts/luxury-romantic-gifts" className="underline decoration-[#C9A96E] underline-offset-4">luxury romantic gifts</Link> guide.</p>
        </div>
      </section>

      <section aria-labelledby="interests-heading">
        <div className={sectionShell}>
          <h2 id="interests-heading" className={sectionHeading}>Choose an Experience Based on Their Interests</h2>
          <div className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
            {[['Food Lovers', 'Cooking classes, wine tasting and food tours.'], ['Creative People', 'Pottery, art and photography workshops.'], ['Adventure Seekers', 'Outdoor adventures, sailing and horseback riding.'], ['Relaxation Seekers', 'Spa days and wellness experiences.'], ['Couples Who Love Exploring', 'Cultural experiences and weekend getaways.']].map(([title, text]) => <div key={title}><h3 className="font-serif text-xl font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#111111]/65">{text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="faq-heading">
        <div className={sectionShell}>
          <h2 id="faq-heading" className={sectionHeading}>Experience Gifts: Frequently Asked Questions</h2>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-[#111111]/65">For occasion-specific planning beyond shared activities, see the LoveVerse <Link href="/gifts/proposal-gifts" className="underline decoration-[#C9A96E] underline-offset-4">proposal gifts</Link> and <Link href="/gifts/wedding-gifts" className="underline decoration-[#C9A96E] underline-offset-4">wedding gift guide</Link>.</p>
          <div className="mt-8 divide-y divide-[#111111]/10 border-y border-[#111111]/10">
            {faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-lg font-semibold marker:hidden"><span>{question}</span><span className="text-2xl font-light text-[#C9A96E] transition-transform group-open:rotate-45" aria-hidden="true">+</span></summary><p className="max-w-3xl pt-4 text-sm leading-7 text-[#111111]/70">{answer}</p></details>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="related-heading">
        <div className={sectionShell}>
          <h2 id="related-heading" className={sectionHeading}>More LoveVerse Gift Guides</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[['Personalized Romantic Gifts', '/gifts/personalized-romantic-gifts'], ['Luxury Romantic Gifts', '/gifts/luxury-romantic-gifts'], ['Proposal Gifts', '/gifts/proposal-gifts'], ['Wedding Gifts', '/gifts/wedding-gifts']].map(([title, href]) => <Link key={href} href={href} className="rounded-xl border border-[#111111]/10 bg-white px-5 py-4 text-sm font-medium transition-colors hover:border-[#C9A96E] hover:text-[#9b7740]">{title}<span className="ml-2" aria-hidden="true">→</span></Link>)}
          </div>
        </div>
      </section>

      <section className="bg-[#111111] text-white" aria-labelledby="final-cta">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A96E]">Make time memorable</p><h2 id="final-cta" className="max-w-2xl font-serif text-3xl font-semibold sm:text-5xl">Give Them a Moment to Remember</h2><p className="mt-5 max-w-2xl text-base leading-8 text-white/65">Choose an experience that matches their interests, time and budget - and turn an ordinary day into something worth remembering.</p></div>
            <div className="flex flex-wrap gap-3"><Link href="/gifts" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#C9A96E]">Explore More Gifts</Link><Link href="/date-ideas" className="rounded-full border border-white/35 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]">Discover Date Ideas</Link></div>
          </div>
        </div>
      </section>
    <GiftDecisionNotes category="experience-gifts" /></main>
  );
}
