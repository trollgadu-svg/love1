
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import { Metadata } from 'next';
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  Gift,
  Heart,
  MessageCircle,
  Shield,
  Sparkles,
  User,
} from 'lucide-react';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

const BUILD_DATE = 'September 14, 2026';
const PUBLISHED_DATE = '2026-01-15';
const MODIFIED_DATE = '2026-09-14';
const BASE_URL = 'https://www.myloveverse.com';

const FAQS = [
  {
    question: 'What is the best apology gift?',
    answer:
      'The best apology gift is personal, practical, and sincere. It helps you acknowledge the hurt, show that you understand the impact, and offer a meaningful gesture that supports repair rather than hiding the issue.',
  },
  {
    question: 'How do I apologize with a gift?',
    answer:
      'Use the gift as a supporting gesture, not a replacement for the apology. Say what happened, take responsibility, and choose a gift that reflects care, effort, and a real plan to change the behavior that caused the hurt.',
  },
  {
    question: 'What are the best apology gifts after a fight?',
    answer:
      'Apology gifts after an argument can include a handwritten letter, a small personal keepsake, a planned dinner, or a memory-based gift. The goal is calm repair and acknowledgment, not a dramatic gesture meant to erase the conflict.',
  },
  {
    question: 'What apology gifts for girlfriend feel personal?',
    answer:
      'A custom photo book, a meaningful jewelry piece, a handwritten letter, or a planned date can feel far more personal than a generic bouquet. The strongest choices show that you understand what matters to her and the context behind the apology.',
  },
  {
    question: 'What apology gifts for boyfriend are thoughtful but not cheesy?',
    answer:
      'A thoughtful letter, a gift tied to his interests, or a meaningful shared experience usually works better than a flashy item. When you’re apologizing to your boyfriend, a gift that reflects understanding and respect will feel more genuine than one chosen for sentimentality alone.',
  },
  {
    question: 'What apology gifts for wife reflect accountability?',
    answer:
      'When you’re apologizing to your wife, choose a gift that honors the relationship and the seriousness of the repair. A thoughtful note, a keepsake tied to your shared life, or a planned reconnecting moment can make the apology feel grounded and sincere.',
  },
  {
    question: 'What apology gifts for husband feel genuine?',
    answer:
      'When you’re apologizing to your husband, a practical yet thoughtful gift paired with honest communication can feel genuine. Choose something aligned with his values or interests and pair it with a note that clearly owns the hurt and your intent to do better.',
  },
  {
    question: 'What are cheap apology gifts?',
    answer:
      'A handwritten letter, a favorite snack bundle, a small item tied to a memory, or a heartfelt card can be more meaningful than an expensive but impersonal gift. Thoughtfulness matters more than price.',
  },
  {
    question: 'What are last-minute apology gifts?',
    answer:
      'A note, a favorite dessert, a photo print, a same-day outing, or a small care package can all be effective if they are paired with a sincere apology and a clear acknowledgment of the issue.',
  },
  {
    question: "What are good apology gifts that aren't flowers?",
    answer:
      "Apology gifts that aren't flowers can include a memory box, a favorite book, a planned outing, a custom keepsake, or a thoughtful care package. These can be more meaningful when the goal is repair instead of romance.",
  },
  {
    question: "What are good apology gifts that aren't chocolate?",
    answer:
      "Apology gifts that aren't chocolate can include a letter, a restored memory item, a playlist, a planned date, or a personalized small gift. These often carry more emotional value when the issue is serious or repeated.",
  },
  {
    question: 'What are long-distance apology gifts?',
    answer:
      'A handwritten letter, a care package, a surprise delivery, a memory card, or a planned future visit can all help bridge the emotional distance while keeping the focus on accountability and repair.',
  },
  {
    question: 'What should I write with an apology gift?',
    answer:
      'Name what happened, take responsibility without excuses, acknowledge the hurt, and say what you will do differently. Avoid demanding forgiveness. Let the note be honest, specific, and rooted in change.',
  },
  {
    question: 'Can a gift fix a relationship?',
    answer:
      'No. A gift can help open the door to repair and show sincere effort, but real healing takes accountability, changed behavior, and time. The gift is a support, not a substitute.',
  },
  {
    question: 'When should I not give an apology gift?',
    answer:
      'If the other person asked for space, the issue was serious enough to require a different form of repair, or the gift is simply a way to avoid accountability, it may be better to delay the gesture and focus on action instead.',
  },
];

const TOC_SECTIONS = [
  { id: 'quick-answer', label: 'Quick Answer' },
  { id: 'how-to-choose', label: 'How to Choose' },
  { id: 'what-makes-it-meaningful', label: 'Why It Matters' },
  { id: 'apology-vs-romantic', label: 'Apology vs. Romantic' },
  { id: 'after-a-fight', label: 'After a Fight' },
  { id: 'gifts-for-girlfriend', label: 'For Girlfriend' },
  { id: 'gifts-for-boyfriend', label: 'For Boyfriend' },
  { id: 'gifts-for-wife', label: 'For Wife' },
  { id: 'gifts-for-husband', label: 'For Husband' },
  { id: 'what-to-write', label: 'What to Write' },
  { id: 'best-ideas', label: '20 Best Ideas' },
  { id: 'faq', label: 'FAQs' },
];

const QUICK_FACTS = [
  { icon: Gift, label: 'Best for a sincere apology', copy: 'Thoughtful, not performative.' },
  { icon: Clock, label: 'Best after a disagreement', copy: 'Helpful when emotions need a calm reset.' },
  { icon: MessageCircle, label: 'Best when words are hard', copy: 'A gesture can open the conversation.' },
  { icon: Heart, label: 'Best for repair', copy: 'It should support healing, not hide the issue.' },
];

const bestIdeas = [
  {
    title: 'Handwritten accountability letter',
    description: 'A specific note that acknowledges what happened, takes responsibility, and explains what you intend to change. Keep the focus on their experience rather than defending your own intentions, and let the letter stand without asking them to forgive you immediately.',
  },
  {
    title: 'Personalized photo print',
    description: 'Choose a photograph connected to a genuinely happy memory and add a short message about why that moment matters. This works best when the image supports a sincere conversation instead of suggesting that a good memory should erase the hurt.',
  },
  {
    title: 'Memory repair box',
    description: 'Gather a few small items connected to your shared history, such as ticket stubs, printed photos, or notes. Include one honest explanation of what you value about the relationship and one concrete promise about how you will handle the situation differently.',
  },
  {
    title: 'Favorite book with a note',
    description: 'Give a book that reflects the recipient’s interests or a theme you have discussed together, then write a personal note inside the cover. Avoid using the book as a coded message; say plainly what you regret and why you chose it.',
  },
  {
    title: 'Shared meal or date night',
    description: 'Plan a low-pressure meal or evening around what helps the other person feel comfortable and cared for. Take responsibility before the activity begins, and do not make the experience dependent on receiving an immediate emotional response.',
  },
  {
    title: 'Favorite treat care package',
    description: 'Put together a small bundle of favorite snacks, drinks, or comfort items that shows you pay attention. Add a note that keeps the gesture grounded in accountability, since a care package should communicate care without trying to buy your way out of the conversation.',
  },
  {
    title: 'Custom keepsake tied to a memory',
    description: 'A small engraved, printed, or personalized keepsake can feel meaningful when it relates to a shared place, phrase, or milestone. Choose something restrained and specific, then pair it with words that acknowledge the present issue rather than only celebrating the past.',
  },
  {
    title: 'Thoughtful playlist and note',
    description: 'Create a short playlist with songs that reflect a shared memory, a feeling you are trying to express, or a calmer moment you hope to rebuild. Explain the choices briefly and avoid using lyrics to say what you need to say directly.',
  },
  {
    title: 'Replacement of a meaningful item',
    description: 'If your actions damaged, lost, or neglected something important, replacing or repairing it can be a practical act of accountability. Be clear that the replacement does not undo the impact, and follow it with the behavioral change the situation requires.',
  },
  {
    title: 'Quality-time day plan',
    description: 'Design a simple day that gives the relationship room to reconnect without packing it with grand gestures. Include activities the other person actually enjoys, keep the schedule flexible, and make space for listening instead of treating the day as a reset button.',
  },
  {
    title: 'Custom jewelry or charm',
    description: 'A modest piece of jewelry or a charm can be personal when it reflects a meaningful symbol, place, or shared milestone. It should complement a direct apology, not carry the emotional burden by itself or create pressure to accept the gesture.',
  },
  {
    title: 'Spa or relaxation gift',
    description: 'A massage, bath set, or relaxation experience can offer care after an emotionally tiring disagreement. Choose it only if the recipient enjoys this kind of gift, and make sure your apology addresses the issue instead of framing relaxation as the solution.',
  },
  {
    title: 'Concert or event tickets',
    description: 'Tickets can give you both a future point of connection and show that you remember what excites the other person. Check that the timing feels welcome before committing, and do not assume a planned event replaces the conversation that still needs to happen.',
  },
  {
    title: 'Relationship journal',
    description: 'A shared journal can create a gentler way to reflect on communication, needs, and hopes for the relationship. Introduce it as an invitation rather than an assignment, and use it alongside honest dialogue and consistent follow-through.',
  },
  {
    title: 'Planning a future trip or outing',
    description: 'A carefully planned future outing can show that you still want to invest in the relationship. Keep the plan realistic and collaborative, and make sure it does not become a promise that distracts from the immediate responsibility of repairing trust.',
  },
  {
    title: 'Framed memory or family photo',
    description: 'A framed photo can honor a meaningful chapter you share, especially when the picture reflects something the recipient genuinely values. Add a short note about the relationship, but do not imply that shared history requires them to move past current hurt quickly.',
  },
  {
    title: 'Gift box with their favorite things',
    description: 'A carefully chosen box of familiar favorites can communicate attention without overspending. Select items based on what they actually use or enjoy, and include a direct apology so the gesture feels thoughtful rather than like a generic peace offering.',
  },
  {
    title: 'A small but specific act of service',
    description: 'Take care of a task that would genuinely make the recipient’s day easier, such as repairing something, preparing a meal, or handling an overdue errand. Explain why you are doing it and follow through consistently instead of treating one act as proof that everything is fixed.',
  },
  {
    title: 'Long-distance care package',
    description: 'For a relationship across distance, combine familiar treats, a printed photo, a handwritten letter, and one small item that can be kept nearby. The package can reduce the feeling of distance, but the apology should still be direct and the next conversation should be planned.',
  },
  {
    title: 'Meaningful “make it right” gift set',
    description: 'Combine a sincere note with one personal item and one action that addresses the situation, such as a repaired belonging or a planned conversation. This format works because it connects feeling, thought, and follow-through instead of relying on one expensive object.',
  },
];

const SectionDivider = () => (
  <div className="mx-auto my-16 flex items-center justify-center gap-4 text-sm uppercase tracking-[0.45em] text-[#b28a4a]">
    <span className="inline-block h-px w-16 bg-[#d7bd91]" aria-hidden="true" />
    <span aria-hidden="true">♥</span>
    <span className="inline-block h-px w-16 bg-[#d7bd91]" aria-hidden="true" />
  </div>
);

function getStructuredData() {
  const pageUrl = `${BASE_URL}/gifts/apology-gifts`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': pageUrl,
        url: pageUrl,
        name: 'Best Apology Gifts for Her & Girlfriend: Thoughtful Ways to Say Sorry | LoveVerse',
        description:
          'Find thoughtful apology gifts for her, including a girlfriend, wife, boyfriend, or husband. Explore meaningful ways to say sorry after a fight, with advice on repair and accountability.',
        inLanguage: 'en-US',
        isPartOf: {
          '@type': 'WebSite',
          name: 'LoveVerse',
          url: BASE_URL,
        },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        datePublished: PUBLISHED_DATE,
        dateModified: MODIFIED_DATE,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: `${BASE_URL}/gifts` },
          { '@type': 'ListItem', position: 3, name: 'Apology Gifts', item: pageUrl },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: 'Best Apology Gifts for Her and Girlfriend',
        description:
          'A practical guide to apology gifts for her, a girlfriend, boyfriend, wife, or husband. Learn how to choose a thoughtful gift that supports accountability and repair.',
        image:
          'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
        author: {
          '@type': 'Organization',
          name: 'LoveVerse Editorial Team',
          url: `${BASE_URL}/authors/loveverse-editorial-team`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'LoveVerse',
          logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/logo.png' },
        },
        datePublished: PUBLISHED_DATE,
        dateModified: MODIFIED_DATE,
        mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: 'LoveVerse',
        url: BASE_URL,
        logo: 'https://www.myloveverse.com/logo.png',
        description: 'LoveVerse creates relationship guides, gift inspiration, and practical tools for couples.',
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: 'LoveVerse',
        url: BASE_URL,
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#itemlist`,
        name: 'Best Apology Gift Ideas',
        description: 'Curated apology gifts featured on this page.',
        url: pageUrl,
        numberOfItems: bestIdeas.length,
        itemListElement: bestIdeas.map((idea, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: idea.title,
        })),
      },
    ],
  };
}

export const metadata: Metadata = {
  title: 'Best Apology Gifts for Her & Girlfriend | Thoughtful Sorry Gifts | LoveVerse',
  description:
    'Find the best apology gifts for her, a girlfriend, boyfriend, wife, or husband. Explore thoughtful sorry gifts for after a fight, including personal gestures that support an honest apology and repair.',
  keywords: [
    'apology gifts',
    'best apology gifts',
    'best apology gift for girlfriend',
    'best apology gifts for her',
    'apology gifts for her',
    'gifts to apologize to your girlfriend',
    'best gift to apologize to girlfriend',
    'apology gifts for girlfriend',
    'apology gift for girlfriend',
    'sorry gifts',
    'sorry gift for boyfriend long distance',
    'gift ideas to say sorry',
    'apology gift ideas',
    'meaningful apology gifts',
    'thoughtful apology gifts',
    'apology gifts for boyfriend',
    'apology gifts for wife',
    'apology gifts for husband',
    'apology gifts after a fight',
    'apology gifts after hurting someone',
    'apology gifts after an argument',
    "apology gifts that aren't flowers",
    "apology gifts that aren't chocolate",
    'gift after an argument',
    'cheap apology gifts',
    'last minute apology gifts',
    'long distance apology gifts',
  ],
  openGraph: {
    title: 'Best Apology Gifts for Her & Girlfriend | LoveVerse',
    description:
      'Find thoughtful apology gifts for her, a girlfriend, boyfriend, wife, or husband, with meaningful sorry gift ideas for after a fight.',
    url: 'https://www.myloveverse.com/gifts/apology-gifts',
    siteName: 'LoveVerse',
    images: [
      {
        url: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
        width: 1200,
        height: 630,
        alt: 'Apology gifts that help you say sorry',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Apology Gifts for Her & Girlfriend | LoveVerse',
    description:
      'Explore thoughtful apology gifts for her, a girlfriend, boyfriend, wife, or husband, plus practical advice for making a sincere apology.',
    images: ['https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg'],
  },
  alternates: { canonical: 'https://www.myloveverse.com/gifts/apology-gifts' },
};

export default function ApologyGiftsPage() {
  return (
    <main className="min-h-screen bg-[#f7f2eb] text-[#29231f]">
      <section className="relative isolate flex min-h-130 items-end overflow-hidden md:min-h-155">
        <div className="absolute inset-0 -z-10">
          <SmartImage
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg"
            alt="Thoughtful apology gift and heartfelt note"
            fill
            priority
            variant="hero"
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#201510]/20 via-[#201510]/20 to-[#201510]/85" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#201510]/60 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.42em] text-[#e8c987] sm:text-xs">LoveVerse / The Gifting Edit</p>
            <h1 className="font-serif text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-[#fffaf4] sm:text-6xl lg:text-7xl">
            Best Apology Gifts for Her and Girlfriend
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[#f5e9db] sm:text-lg">
            Looking for the best apology gift for your girlfriend or a thoughtful sorry gift for her? Find personal ideas for her, him, and long-distance relationships, paired with advice for making your apology sincere.
            </p>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="#quick-answer"
              className="inline-flex h-12 w-full items-center justify-center bg-[#f6e8d2] px-7 text-sm font-semibold uppercase tracking-[0.12em] text-[#5d2333] transition-colors hover:bg-white sm:w-auto"
            >
              Explore gift ideas <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/gifts"
              className="inline-flex h-12 w-full items-center justify-center border border-[#f6e8d2]/45 bg-[#201510]/20 px-7 text-sm font-semibold uppercase tracking-[0.12em] text-[#fffaf4] backdrop-blur-sm transition-colors hover:bg-[#201510]/40 sm:w-auto"
            >
              All gift guides
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#c9a96e]/20 bg-[#211a17]">
        <div className="mx-auto max-w-6xl px-5 py-5 md:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.08em] text-[#cdbca9]">
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-[#d2a85d]" aria-hidden="true" />
              <span>Updated: {BUILD_DATE}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} className="text-[#d2a85d]" aria-hidden="true" />
              <span>Original publish date: {PUBLISHED_DATE}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <User size={13} className="text-[#d2a85d]" aria-hidden="true" />
              <Link href="/authors/loveverse-editorial-team" className="text-[#e8c987] hover:text-white">
                LoveVerse Editorial Team
              </Link>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle size={13} className="text-emerald-400" aria-hidden="true" />
              <span>Reviewed for sincerity and repair</span>
            </span>
          </div>
        </div>
      </section>

      <section id="quick-answer" className="border-b border-[#e4d8ca] bg-[#fffaf4] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#8b3a5a] sm:text-sm">The short answer</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#29231f] sm:text-4xl md:text-5xl">What makes a good apology gift?</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {QUICK_FACTS.map(({ icon: Icon, label, copy }) => (
              <div key={label} className="flex items-start gap-3 border border-[#eadcca] bg-[#f6eee5] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ead7bd] text-[#7b304a]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="sticky top-0 z-40 border-b border-[#dfd2c3] bg-[#f7f2eb]/95 shadow-sm backdrop-blur-md" aria-label="Table of contents">
        <div className="mx-auto max-w-6xl overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 whitespace-nowrap text-sm sm:gap-2">
            <span className="mr-2 hidden text-xs font-semibold uppercase tracking-[0.18em] text-[#8b7d70] sm:inline">Jump to:</span>
            {TOC_SECTIONS.map((section) => (
              <Link
                key={section.id}
                href={`#${section.id}`}
                className="flex-shrink-0 border border-transparent bg-[#eee4d8] px-3 py-1.5 text-xs font-medium text-[#6f6257] transition-colors hover:border-[#c9a96e] hover:bg-[#fffaf4] hover:text-[#5d2333] sm:text-sm"
              >
                {section.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <section id="how-to-choose" className="bg-[#f7f2eb] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#8b3a5a] sm:text-sm">A considered gesture</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#29231f] sm:text-4xl md:text-5xl">How to choose an apology gift</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-700">1</div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">Start with the apology itself</h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    A gift should clarify your regret, not distract from it. Say what happened, own your part, and acknowledge the impact before presenting anything material.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-700">2</div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">Make it specific and personal</h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    The right apology gift feels connected to the relationship, not like a random store purchase. A personalized keepsake, favorite book, or planned date is often more meaningful than something generic.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-700">3</div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">Pair it with a clear note</h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    A note should be honest and specific. Name the issue, take responsibility, acknowledge the hurt, and say what you plan to do differently next time.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-rose-100 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">Important reminder</p>
              <h3 className="mt-4 text-2xl font-bold text-gray-900">An apology gift is not forgiveness</h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                The strongest apology gift is one that supports repair without pretending the hurt never happened. It should make the conversation easier, not hide the work that still needs to happen.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2"><span className="mt-1 text-rose-500">•</span> Acknowledge the impact</li>
                <li className="flex items-start gap-2"><span className="mt-1 text-rose-500">•</span> Be specific about what changed</li>
                <li className="flex items-start gap-2"><span className="mt-1 text-rose-500">•</span> Respect their timing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="what-makes-it-meaningful" className="bg-[#fffaf4] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#8b3a5a] sm:text-sm">The meaning behind it</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#29231f] sm:text-4xl md:text-5xl">What makes an apology gift meaningful?</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="border border-[#e5d8c9] bg-[#f4ece2] p-7">
              <BookOpen className="mb-4 h-7 w-7 text-[#8b3a5a]" aria-hidden="true" />
              <h3 className="mb-3 font-serif text-2xl font-medium text-[#29231f]">It acknowledges the hurt</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                A meaningful apology gift does not act like the issue was small. It honors the fact that someone felt hurt and shows you understand the impact.
              </p>
            </div>
            <div className="border border-[#e5d8c9] bg-[#f4ece2] p-7">
              <Sparkles className="mb-4 h-7 w-7 text-[#8b3a5a]" aria-hidden="true" />
              <h3 className="mb-3 font-serif text-2xl font-medium text-[#29231f]">It matches the relationship</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Some people respond best to words, some to quality time, and some to a concrete object. The strongest gift reflects the emotional situation and the person receiving it.
              </p>
            </div>
            <div className="border border-[#e5d8c9] bg-[#f4ece2] p-7">
              <Shield className="mb-4 h-7 w-7 text-[#8b3a5a]" aria-hidden="true" />
              <h3 className="mb-3 font-serif text-2xl font-medium text-[#29231f]">It supports change</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                A good apology gift is paired with changed behavior. It is part of repair, not a substitute for it. For more practical relationship guidance, explore our <Link href="/love-tools/categories/relationship-health" className="font-semibold text-rose-700 underline decoration-rose-200 underline-offset-2 hover:text-rose-900">relationship health tools</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="apology-vs-romantic" className="bg-[#f7f2eb] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#8b3a5a] sm:text-sm">Choose with intention</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#29231f] sm:text-4xl">Apology gifts vs. romantic gifts</h2>
          </div>
          <div className="mx-auto max-w-3xl border border-[#decdb8] bg-[#fffaf4] p-6 shadow-[0_18px_50px_rgba(71,45,25,0.08)] sm:p-8">
            <p className="text-sm leading-relaxed text-gray-600">
              Romantic gifts are usually about celebrating affection, an occasion, or the relationship itself. An apology gift has a different purpose: acknowledging hurt, taking responsibility, and showing that you want to repair what happened. The best apology gift therefore is not necessarily the most expensive or romantic option. It is the one that makes sense for the situation and supports a sincere apology. After hurting someone, a personal letter, repaired item, thoughtful care package, or planned conversation may communicate more than a grand surprise. After an argument, choose something that respects the other person’s timing and leaves room for an honest discussion rather than pressuring them to move on. The same item can serve either purpose; the difference is the context, the words that accompany it, and whether your behavior changes afterward. For broader inspiration, browse our <Link href="/gifts/personalized-romantic-gifts" className="font-semibold text-rose-700 underline decoration-rose-200 underline-offset-2 hover:text-rose-900">personalized romantic gifts</Link>, but keep the gesture grounded in accountability when you are saying sorry.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="after-a-fight" className="bg-[#fffdf9] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-rose-600 sm:text-sm">After a fight</p>
            <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-4xl md:text-5xl">Apology gifts after a fight</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-xl font-bold text-gray-900">What to choose based on the situation</h3>
              <ul className="space-y-4 text-sm leading-relaxed text-gray-600">
                <li><span className="font-semibold text-gray-900">Small disagreement:</span> a thoughtful note, their favorite treat, or a quiet quality-time gesture can lower tension without forcing closure.</li>
                <li><span className="font-semibold text-gray-900">Heated argument:</span> a calmer option like a planned meal or shared activity helps both of you reset without pretending the conflict did not happen.</li>
                <li><span className="font-semibold text-gray-900">Broken promise:</span> replace something meaningful or offer a clear plan to follow through, which can matter more than a flashy gift.</li>
                <li><span className="font-semibold text-gray-900">Hurtful words:</span> a note and a meaningful item can show that you understand the impact, but the apology must address the words directly.</li>
                <li><span className="font-semibold text-gray-900">Recurring conflict:</span> a journal, a communication tool, or a planned activity paired with honest conversation may be more useful than a one-off object.</li>
              </ul>
            </div>
            <div className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900">The key principle</h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                A gift after a fight should support accountability and changed behavior. It is not a shortcut around repair. It is one way to say, “I see the hurt, I am sorry, and I want to do better.” When you need a shorter message to open the conversation, browse these <Link href="/messages/apology-messages" className="font-semibold text-rose-700 underline decoration-rose-200 underline-offset-2 hover:text-rose-900">apology message ideas</Link>.
              </p>
              <div className="mt-6 space-y-3 rounded-2xl bg-rose-50 p-4 text-sm text-gray-700">
                <p><span className="font-semibold text-gray-900">Good:</span> apology + specific action + thoughtful gift</p>
                <p><span className="font-semibold text-gray-900">Not good:</span> gift as a substitute for accountability</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="gifts-for-girlfriend" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-600 sm:text-sm">Recipient guide</p>
          <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-4xl md:text-5xl">Apology gifts for girlfriend</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-xl font-bold text-gray-900">Focus on acknowledgment, not just sentiment</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                When you’re apologizing to your girlfriend, choose a gift that shows you understand what hurt her rather than reaching for a generic romantic gesture. The most meaningful options feel personal and connected to your relationship.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                A custom photo book, handwritten letter, favorite treat bundle, or a planned date can work beautifully when the apology is honest and specific. A <Link href="/love-letters/apology-love-letters" className="font-semibold text-rose-700 underline decoration-rose-200 underline-offset-2 hover:text-rose-900">personal apology letter</Link> can help when the right words are difficult to say aloud.
              </p>
            </div>
            <div className="rounded-[28px] border border-rose-100 bg-rose-50/60 p-6">
              <h3 className="text-xl font-bold text-gray-900">Good examples</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li>• Handwritten letter with a clear acknowledgment of the hurt</li>
                <li>• Custom photo print or memory box</li>
                <li>• Favorite-treat care package with a sincere note</li>
                <li>• Planned evening built around what helps her feel seen</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="gifts-for-boyfriend" className="bg-[#faf7f2] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-600 sm:text-sm">Recipient guide</p>
          <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-4xl md:text-5xl">Apology gifts for boyfriend</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-xl font-bold text-gray-900">Think in terms of respect and understanding</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                When you’re apologizing to your boyfriend, choose an item or experience that reflects his interests rather than a dramatic or expensive gesture. Practical thoughtfulness often feels more genuine than a grand but generic move.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                A letter, a book he would actually read, or a planned experience tied to his hobbies can show that you are listening and trying to repair the dynamic, not just smooth over it.
              </p>
            </div>
            <div className="rounded-[28px] border border-rose-100 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900">Good examples</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li>• A meaningful item based on his interests</li>
                <li>• Tickets or a planned event he would enjoy</li>
                <li>• Personal note that takes responsibility without defensiveness</li>
                <li>• A low-pressure gift paired with a calm conversation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="gifts-for-wife" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-600 sm:text-sm">Recipient guide</p>
          <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-4xl md:text-5xl">Apology gifts for wife</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-xl font-bold text-gray-900">The focus should be accountability and repair</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                When you’re apologizing to your wife, choose a gift that honors the relationship and the seriousness of the repair. This is not the moment for a casual gesture or a quick distraction.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                A meaningful note, custom keepsake, or quiet reconnection plan can work well when paired with honest acknowledgment of the issue and a real effort to change.
              </p>
            </div>
            <div className="rounded-[28px] border border-rose-100 bg-rose-50/60 p-6">
              <h3 className="text-xl font-bold text-gray-900">Good examples</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li>• Personalized keepsake linked to a shared memory</li>
                <li>• Reconnection plan or quality-time gesture</li>
                <li>• Letter that names the hurt and your commitment to improve</li>
                <li>• Thoughtful item that reflects what you are trying to protect</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="gifts-for-husband" className="bg-[#faf7f2] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-600 sm:text-sm">Recipient guide</p>
          <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-4xl md:text-5xl">Apology gifts for husband</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-xl font-bold text-gray-900">Show understanding, not just effort</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                When you’re apologizing to your husband, choose a thoughtful gift that reflects what he values, whether that is time, quality, practicality, or a meaningful gesture tied to your shared life.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                Pair a practical or meaningful item with a sincere discussion. It should feel like a respectful attempt to repair the dynamic, not a dramatic reset meant to end the conversation.
              </p>
            </div>
            <div className="rounded-[28px] border border-rose-100 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900">Good examples</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li>• An item aligned with his interests or habits</li>
                <li>• A calm, planned quality-time experience</li>
                <li>• A note that acknowledges and owns the hurt</li>
                <li>• A follow-through gesture that supports real change</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="what-to-write" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-rose-600 sm:text-sm">What to write</p>
            <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-4xl md:text-5xl">What to write with an apology gift</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-5">
              {[1, 2, 3, 4, 5, 6].map((step) => (
                <div key={step} className="flex gap-4 rounded-[22px] border border-gray-200 bg-stone-50 p-5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-700">{step}</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {step === 1 && 'Say what you are sorry for'}
                      {step === 2 && 'Take responsibility'}
                      {step === 3 && 'Avoid excuses'}
                      {step === 4 && 'Acknowledge the hurt'}
                      {step === 5 && 'State what will change'}
                      {step === 6 && 'Do not demand instant forgiveness'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {step === 1 && 'Name the exact behavior or moment instead of speaking in broad terms.'}
                      {step === 2 && 'Own your part without minimizing the impact or turning it into someone else’s fault.'}
                      {step === 3 && 'A real apology is not a defense case. Do not explain away the issue.'}
                      {step === 4 && 'Show that you understand how the words or actions affected the other person.'}
                      {step === 5 && 'Give one clear example of how you will do better next time.'}
                      {step === 6 && 'Let trust rebuild over time. A healthy apology leaves space for healing without pressure.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-[28px] border border-rose-100 bg-rose-50/60 p-6 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900">Sample wording</h3>
              <p className="mt-5 rounded-2xl bg-white p-5 text-sm leading-relaxed text-gray-700">“I am sorry for the way I handled this and for the hurt it caused you. I understand my actions were unfair, and I want to take responsibility for that. I am committed to listening better and changing how I respond moving forward.”</p>
              <p className="mt-6 text-sm leading-relaxed text-gray-600">This is stronger than a dramatic gift because it keeps the apology grounded in accountability and change.</p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">For a relationship across distance, pair the note with ideas from our <Link href="/gifts/long-distance-gifts" className="font-semibold text-rose-700 underline decoration-rose-200 underline-offset-2 hover:text-rose-900">long-distance gift guide</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="best-ideas" className="bg-[#f7f2eb] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#8b3a5a] sm:text-sm">The considered edit</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#29231f] sm:text-4xl md:text-5xl">20 best apology gift ideas</h2>
          </div>
          <div className="mx-auto max-w-4xl">
            <ul className="grid gap-4 sm:grid-cols-2">
              {bestIdeas.map((idea, index) => (
                <li key={idea.title} className="border border-[#e5d8c9] bg-[#fffaf4] p-5 shadow-[0_10px_30px_rgba(71,45,25,0.04)] transition-all hover:border-[#c9a96e] hover:shadow-[0_16px_36px_rgba(71,45,25,0.1)]">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ead7bd] text-sm font-semibold text-[#7b304a]">{index + 1}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">{idea.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">{idea.description}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-rose-600 sm:text-sm">Use caution</p>
            <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-4xl md:text-5xl">When an apology gift is not the right move</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[24px] border border-red-100 bg-red-50/50 p-6 text-sm leading-relaxed text-gray-700">
              <p>• The other person asked for space and needs time before any gesture.</p>
              <p className="mt-3">• The gift is being used to avoid accountability or end the conversation.</p>
              <p className="mt-3">• The issue involved serious harm and the focus should be on repair, boundaries, and safety.</p>
            </div>
            <div className="rounded-[24px] border border-red-100 bg-red-50/50 p-6 text-sm leading-relaxed text-gray-700">
              <p>• The other person may feel pressured to forgive because of the gift.</p>
              <p className="mt-3">• The gesture is being used instead of changed behavior or follow-through.</p>
              <p className="mt-3">• You are trying to compensate for a repeated pattern instead of addressing the root issue.</p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="faq" className="bg-[#fffaf4] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-[#8b3a5a] sm:text-sm">A little clarity</p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#29231f] sm:text-4xl md:text-5xl">Apology gift FAQs</h2>
          </div>
          <div className="mx-auto max-w-6xl space-y-4">
            {FAQS.map((faq, index) => (
              <details key={faq.question} className="group overflow-hidden border border-[#e5d8c9] bg-[#f7f2eb] shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between p-5 sm:p-6">
                  <span className="pr-4 text-base font-semibold text-gray-900 sm:text-lg">{index + 1}. {faq.question}</span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ead7bd] text-[#7b304a] transition-transform group-open:rotate-180">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </summary>
                <div className="px-5 pb-5 text-sm leading-relaxed text-gray-600 sm:px-6 sm:pb-6">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#211a17] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-[#e8c987] sm:text-sm">The final note</p>
          <h2 className="mt-6 font-serif text-3xl font-medium leading-tight text-[#fffaf4] sm:text-5xl md:text-6xl">The best apology is sincere words followed by meaningful action.</h2>
          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-[#d8c9ba] sm:text-lg">A thoughtful gift can help open the conversation, but real repair requires honesty, accountability, and changed behavior.</p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="#best-ideas" className="inline-flex h-12 items-center justify-center bg-[#f6e8d2] px-8 text-sm font-semibold uppercase tracking-[0.12em] text-[#5d2333] transition hover:bg-white">See best ideas <ArrowRight className="ml-2 h-5 w-5" /></Link>
            <Link href="/gifts" className="inline-flex h-12 items-center justify-center border border-[#f6e8d2]/40 bg-white/5 px-8 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-white/10">All gift guides</Link>
          </div>
        </div>
      </section>

      <nav aria-label="Breadcrumb" className="mx-auto hidden max-w-6xl px-5 py-4 text-sm text-gray-600 md:block">
        <Link href="/" className="hover:text-rose-700">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/gifts" className="hover:text-rose-700">Gifts</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Apology Gifts</span>
      </nav>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData()) }} />

      <GiftFinderBanner
        heading="Still not sure?"
        description="Answer a few quick questions and we will suggest an apology gift based on the situation, relationship, and budget."
      />
    <GiftDecisionNotes category="apology-gifts" /></main>
  );
}
