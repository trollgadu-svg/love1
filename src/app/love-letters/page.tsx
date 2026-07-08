import Link from "next/link";
import Image from "next/image";
import { SmartImage } from "@/components/ui/SmartImage";
import { loveLetterCategories } from "@/data/loveLetters";
import {
  Heart,
  Clock3,
  Gift,
  ArrowRight,
  Star,
  Wand2,
  Users,
  Gem,
  Flower2,
  Moon,
  Sun,
  Globe,
  Frown,
  HeartHandshake,
  Infinity,
  ChevronDown,
  TrendingUp,
  Quote,
  Sparkles,
  MessageSquareHeart,
  BookOpen,
  Feather,
  ScrollText,
  PenLine,
  BookMarked,
  Lightbulb,
  FileText,
  CheckCircle2,
  Shield,
  Award,
  PenTool,
  HeartPulse,
  BookmarkCheck,
  type LucideIcon,
} from "lucide-react";

export const metadata = {
  title: "100+ Love Letters For Him, Her & Couples (2026) | LoveVerse",
  description:
    "Discover 100+ romantic love letters, deep emotional letters, anniversary letters, missing you messages, long distance love letters, apology letters, and heartfelt relationship messages for every special moment.",
  keywords: [
    "love letters",
    "romantic love letters",
    "love letters for girlfriend",
    "love letters for boyfriend",
    "anniversary love letters",
    "missing you letters",
    "long distance love letters",
    "good morning love letters",
    "romantic messages",
    "LoveVerse",
  ],
  alternates: {
    canonical: "https://myloveverse.com/love-letters",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "100+ Love Letters For Him, Her & Couples (2026)",
    description:
      "Discover 100+ romantic love letters, deep emotional letters, anniversary letters, missing you messages, and heartfelt relationship messages.",
    url: "https://myloveverse.com/love-letters",
    siteName: "LoveVerse",
    type: "website",
    images: ["https://myloveverse.com/og/love-letters.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "100+ Love Letters For Him, Her & Couples (2026)",
    description:
      "Discover 100+ romantic love letters, deep emotional letters, and heartfelt messages for every special moment.",
    images: ["https://myloveverse.com/og/love-letters.jpg"],
  },
};

const categories = loveLetterCategories;

const featuredCollections = [
  {
    title: "For The Hopeless Romantic",
    subtitle: "50 Letters",
    href: "/love-letters/romantic-love-letters",
  },
  {
    title: "For Milestone Moments",
    subtitle: "66 Letters",
    href: "/love-letters/anniversary-love-letters",
  },
  {
    title: "When Miles Separate Hearts",
    subtitle: "76 Letters",
    href: "/love-letters/long-distance-love-letters",
  },
];

const trendingLetters = [
  {
    number: "#01",
    title: "Letter To My Girlfriend",
    reads: "4.2K READERS",
    href: "/love-letters/love-letters-for-girlfriend",
  },
  {
    number: "#02",
    title: "Anniversary Letter",
    reads: "3.8K READERS",
    href: "/love-letters/anniversary-love-letters",
  },
  {
    number: "#03",
    title: "Long Distance Letter",
    reads: "2.9K READERS",
    href: "/love-letters/long-distance-love-letters",
  },
  {
    number: "#04",
    title: "Good Morning Letter",
    reads: "2.7K READERS",
    href: "/love-letters/good-morning-love-letters",
  },
];

const popularLetters = [
  {
    number: "01",
    title: "Letter To My Girlfriend",
    readTime: "4 min read",
    excerpt: "A heartfelt letter expressing your deepest feelings for the one who makes your world brighter.",
    href: "/love-letters/love-letters-for-girlfriend",
  },
  {
    number: "02",
    title: "Missing You Letter",
    readTime: "3 min read",
    excerpt: "When distance makes the heart ache, let these words bridge the miles between you.",
    href: "/love-letters/missing-you-love-letters",
  },
  {
    number: "03",
    title: "Anniversary Letter",
    readTime: "5 min read",
    excerpt: "Celebrate your journey together with words that capture the beauty of your love story.",
    href: "/love-letters/anniversary-love-letters",
  },
  {
    number: "04",
    title: "Good Morning Letter",
    readTime: "2 min read",
    excerpt: "Start their day with warmth and love — a beautiful morning message from the heart.",
    href: "/love-letters/good-morning-love-letters",
  },
  {
    number: "05",
    title: "Long Distance Love Letter",
    readTime: "4 min read",
    excerpt: "Love that knows no distance — powerful words for the one who's far but always close in heart.",
    href: "/love-letters/long-distance-love-letters",
  },
];

const categoryNavigator = [
  { icon: Heart, label: "Romantic", href: "/love-letters/romantic-love-letters" },
  { icon: Globe, label: "Long Distance", href: "/love-letters/long-distance-love-letters" },
  { icon: Gift, label: "Anniversary", href: "/love-letters/anniversary-love-letters" },
  { icon: HeartHandshake, label: "Apology", href: "/love-letters/apology-love-letters" },
  { icon: Gem, label: "Marriage", href: "/love-letters/love-letters-for-wife" },
  { icon: Star, label: "Birthday", href: "/love-letters/birthday-love-letters" },
  { icon: Infinity, label: "Deep Love", href: "/love-letters/deep-love-letters" },
  { icon: Sun, label: "Morning", href: "/love-letters/good-morning-love-letters" },
  { icon: Moon, label: "Night", href: "/love-letters/good-night-love-letters" },
];

const minimalCategories = [
  { icon: Heart, label: "Romantic", count: "145 Letters", href: "/love-letters/romantic-love-letters" },
  { icon: Gift, label: "Anniversary", count: "98 Letters", href: "/love-letters/anniversary-love-letters" },
  { icon: Star, label: "Birthday", count: "76 Letters", href: "/love-letters/birthday-love-letters" },
  { icon: Gem, label: "Proposal", count: "64 Letters", href: "/love-letters/proposal-love-letters" },
  { icon: Globe, label: "Long Distance", count: "82 Letters", href: "/love-letters/long-distance-love-letters" },
  { icon: Frown, label: "Missing You", count: "71 Letters", href: "/love-letters/missing-you-love-letters" },
  { icon: HeartHandshake, label: "Apology", count: "58 Letters", href: "/love-letters/apology-love-letters" },
  { icon: Infinity, label: "Deep Love", count: "89 Letters", href: "/love-letters/deep-love-letters" },
];

const testimonials = [
  {
    quote: "After 10 years of marriage, I still struggled to put my feelings into words. LoveVerse helped me create the most meaningful anniversary letter I have ever given my wife. She kept it on her nightstand for months.",
    author: "Michael T.",
    role: "Married 10 years",
    featured: true,
  },
  {
    quote: "I wanted to write something that truly captured how much she means to me, but every draft felt generic. The templates here gave me the structure I needed while letting my real voice shine through. She said it was the most beautiful thing anyone has ever written to her.",
    author: "David R.",
    role: "Together 5 years",
    featured: false,
  },
  {
    quote: "Being deployed overseas, I needed a way to make her feel close even when I was thousands of miles away. The long distance love letter I found here helped me express what distance was doing to my heart. It brought us closer together.",
    author: "James K.",
    role: "Long distance relationship",
    featured: false,
  },
];

const faqItems = [
  {
    q: "How do I write a romantic love letter?",
    a: "Start by choosing a quiet moment to reflect on your feelings. Be genuine and specific — mention memories, qualities you love, and how your partner makes you feel. Use one of our templates as inspiration and personalize it with your own experiences. The most important thing is sincerity.",
  },
  {
    q: "What should I include in a love letter?",
    a: "Include a warm greeting, specific reasons why you love them, a favorite memory, how they've changed your life, and your hopes for your future together. End with a loving closing and your signature.",
  },
  {
    q: "How long should a love letter be?",
    a: "A good love letter is typically 300-500 words, but there's no strict rule. Write enough to express your feelings genuinely but keep it engaging. The most important thing is that it comes from the heart.",
  },
  {
    q: "Can I send a love letter digitally?",
    a: "Absolutely! While handwritten letters have a special charm, digital love letters can be just as meaningful. Email, notes apps, or even a thoughtful message can carry your feelings beautifully. The medium matters less than the message.",
  },
  {
    q: "What is the best anniversary love letter?",
    a: "The best anniversary love letter reflects on your journey together — the memories you've created, challenges you've overcome, and your hopes for the future. Be specific about what the past year meant to you and why you're excited for many more.",
  },
];

const seoContent = {
  sections: [
    {
      heading: "Love Letters That Create Meaningful Connections",
      type: "text",
      content:
        "In a world dominated by instant messages and fleeting digital communication, love letters stand as timeless treasures of heartfelt expression. A beautifully written love letter has the power to capture emotions that spoken words often fail to convey. Whether you're looking to express your deepest feelings to your partner, apologize after a misunderstanding, or celebrate a special milestone, the right words can create a connection that lasts a lifetime. At LoveVerse, we believe that everyone deserves to express their love in the most beautiful way possible. Our collection of 100+ love letters spans every emotion, every relationship, and every occasion — from romantic love letters for your girlfriend to heartfelt messages for your husband, from anniversary letters that celebrate your journey to long distance love letters that bridge any gap.",
    },
    {
      heading: "How To Write A Romantic Love Letter",
      type: "text",
      content:
        "Writing a romantic love letter is an art that anyone can master with the right guidance. The key is authenticity — your partner will treasure your words not because they're perfect, but because they're real. Start by setting the mood: find a quiet space where you can reflect on your feelings without distractions. Begin with a warm salutation that feels natural to your relationship. The best love letters are specific: mention particular moments, inside jokes, and qualities you genuinely admire. Don't just say 'I love you' — explain why. Describe how they make your life better, what you notice about them, and what your future together means to you. End with a closing that feels true to your voice, whether that's 'Forever yours,' 'With all my heart,' or something uniquely yours.",
    },
    {
      heading: "Love Letters For Girlfriend",
      type: "text",
      content:
        "Writing love letters for your girlfriend is one of the most powerful ways to deepen your connection and make her feel truly cherished. The best love letters for a girlfriend celebrate her unique qualities — her laugh that lights up a room, the way she thinks deeply about the world, her kindness that extends to everyone she meets. Be specific about what makes her different from anyone else you've known. Mention the small moments that matter: the way she hums when she cooks, how she holds your hand during movies, the sound of her voice when she talks about something she loves. A great love letter for your girlfriend acknowledges her dreams and supports her ambitions. Tell her you believe in her, that you're proud of her, and that you'll be there through every triumph and challenge. Whether you're celebrating a birthday, an anniversary, or just a random Tuesday, a heartfelt letter shows her that she's always on your mind.",
    },
    {
      heading: "Love Letters For Boyfriend",
      type: "text",
      content:
        "Men often don't receive enough verbal appreciation, which makes love letters for him especially meaningful. Whether you're writing to your boyfriend or husband, your words can have a profound impact on his heart. Love letters for him should acknowledge his strength while also showing vulnerability. Let him know that you see his efforts, appreciate his sacrifices, and admire the man he is. The best love letters for a boyfriend recognize the things he does that often go unnoticed — the way he fixes things around the house, how he listens even when he's tired, the quiet ways he shows up for you. Tell him how safe you feel with him, how his presence makes you braver, and how his love has changed your life for the better. Be genuine about what you admire — whether it's his humor, his dedication, his kindness, or the way he makes you laugh even on difficult days.",
    },
    {
      heading: "Love Letters For Wife",
      type: "text",
      content:
        "After years of marriage, it's easy to assume your wife knows how you feel — but saying it out loud, in writing, carries a power that daily life can't match. Love letters for your wife should reflect the depth of a shared history: the home you've built together, the challenges you've overcome as a team, the quiet intimacy of ordinary moments that have become extraordinary. The best love letters for a wife acknowledge her role not just as a partner, but as your best friend, confidante, and the person who knows you better than anyone else. Write about specific memories — your wedding day, the birth of your children, the time you got lost on vacation and laughed about it for years. Tell her that choosing her, every day, remains the easiest and most meaningful decision you've ever made.",
    },
    {
      heading: "Love Letters For Husband",
      type: "text",
      content:
        "Writing to your husband is an opportunity to celebrate the man who chose you, who has stood beside you through life's ups and downs, and who continues to show up for you every single day. Love letters for your husband should be honest, warm, and deeply personal. Acknowledge the things he does that often go unspoken: how he supports your dreams, the way he makes you feel safe, the little gestures that prove he's thinking about you. The best love letters for a husband recognize that love grows and changes over time — it's not just the passionate romance of early days, but the deeper, richer connection that comes from building a life together. Tell him that you still choose him, that you admire the man he's become, and that being his wife is one of your greatest joys.",
    },
    {
      heading: "Birthday Love Letters",
      type: "text",
      content:
        "A birthday is the perfect occasion to put your feelings into words that your loved one can revisit long after the candles are blown out. Birthday love letters combine celebration with intimacy — you're not just wishing them a happy birthday, you're honoring another year of their existence and the gift they are to everyone who knows them. The best birthday love letters reflect on the past year together: the memories you've created, the challenges you've navigated, and the ways they've grown. Express your hopes for the year ahead and your excitement to continue building a life together. Whether you're writing to a girlfriend, boyfriend, wife, or husband, a birthday love letter shows that you see them, value them, and celebrate every chapter of their journey.",
    },
    {
      heading: "Missing You Love Letters",
      type: "text-quote",
      content:
        "When distance separates you from the person you love, words become a bridge that spans the miles between you. Missing you love letters capture the ache of absence while reminding your partner that they are always with you in spirit. These letters are especially powerful in long distance relationships, where physical presence is replaced by emotional connection.",
      quote: "I carry you in my heart every moment, and distance is just a number that can't measure how much I love you. — LoveVerse",
    },
    {
      heading: "Proposal Love Letters",
      type: "text",
      content:
        "A proposal love letter is more than a prelude to 'Will you marry me?' — it's a declaration of everything you've built together and everything you envision for your future. The best proposal letters are deeply personal, weaving together your shared history with your hopes for what comes next. Tell the story of how you fell in love, the moments that made you certain, and the reasons you want to spend forever with them. A proposal love letter should acknowledge that marriage is a choice you're making not just on one day, but every day. It should express your commitment to showing up, to growing together, and to building something beautiful that outlasts both of you.",
    },
    {
      heading: "Apology Love Letters",
      type: "text",
      content:
        "Apology love letters are among the most vulnerable and important letters you'll ever write. They require honesty, accountability, and a genuine desire to make things right. The best apology letters don't make excuses — they acknowledge the hurt you've caused, take responsibility for your actions, and express a clear commitment to doing better. Be specific about what you're sorry for and why it mattered. Don't just say 'I'm sorry' — explain that you understand how your actions affected them, that you recognize the trust that was broken, and that you're committed to rebuilding that trust through consistent action. An apology love letter should also express your love and commitment to the relationship, making it clear that you're not just sorry — you're invested in making things work.",
    },
    {
      heading: "Long Distance Love Letters",
      type: "text",
      content:
        "Long distance relationships require extraordinary love, trust, and commitment. Long distance love letters are a lifeline that keeps your connection strong when miles separate you. These letters should acknowledge the difficulty of distance while celebrating the strength of your bond. Write about the small, everyday moments you wish you could share — the coffee you're drinking, the song that reminded you of them, the sunset you wish they could see. Long distance love letters should also look forward: talk about the day you'll be together again, the plans you're making, and the future you're building. Distance is temporary, but the love you share is permanent. Let your letters be a reminder of that truth.",
    },
    {
      heading: "Love Letter Writing Masterclass",
      type: "text",
      content:
        "Mastering the art of love letter writing transforms ordinary messages into extraordinary expressions of love. Whether you're writing your first love letter or your fiftieth, these timeless techniques will help you create letters that touch the heart and stand the test of time.",
    },
    {
      heading: "How To Start A Love Letter",
      type: "text",
      content:
        "The opening of your love letter sets the tone for everything that follows. Start with a salutation that feels natural to your relationship — whether that's 'My Dearest Love,' 'To My Favorite Person,' or something uniquely yours. Avoid generic openings and instead draw from your shared history. Reference a memory, a nickname, or a moment that defines your connection. The best openings immediately signal: this letter is for you, and only you.",
    },
    {
      heading: "How To End A Love Letter",
      type: "text",
      content:
        "The closing of your love letter is your final impression — make it count. End with a signature that reflects your relationship and your voice. It could be traditional ('Forever yours,' 'With all my love') or something playful and personal that only the two of you would understand. The best closings leave your partner feeling loved, valued, and eagerly anticipating your next letter.",
    },
    {
      heading: "Best Romantic Openings",
      type: "text",
      content:
        "The most memorable love letters begin with openings that immediately capture attention and emotion. Try opening with a specific memory: 'I still remember the first time I saw you across that crowded room...' Or acknowledge a moment of gratitude: 'Today I found myself thinking about how lucky I am...' The key is to be specific and personal — your partner should know within the first sentence that this letter was written for them, not for anyone else.",
    },
    {
      heading: "Best Romantic Closings",
      type: "text",
      content:
        "A powerful closing reinforces everything you've written and leaves a lasting emotional impression. Beyond the classic 'Forever yours,' consider closings that reflect your unique bond: 'Until we're old and gray,' 'My always,' 'Yours in every lifetime.' The best closings feel like a promise and a reminder — they say 'I love you' without simply repeating those three words.",
    },
    {
      heading: "Common Mistakes To Avoid",
      type: "text",
      content:
        "Even the most well-intentioned love letters can fall flat if they fall into common traps. Avoid being too generic — your partner wants to feel seen, not like they're reading a template. Don't focus only on physical appearance; acknowledge their mind, spirit, and the qualities that make them uniquely them. Avoid over-the-top declarations that don't feel authentic to your relationship. And never write a love letter when you're angry or hurt — wait until you can write from a place of genuine love and clarity.",
    },
    {
      heading: "Handwritten vs Digital Letters",
      type: "text",
      content:
        "The debate between handwritten and digital love letters is less about which is 'better' and more about which serves your relationship best. Handwritten letters carry a tangible, personal quality — the pressure of your pen, the smudge of ink, the paper you chose — that makes them feel like keepsakes. Digital letters offer convenience, the ability to include photos or links, and instant delivery. The most important factor isn't the medium, but the message. A heartfelt digital letter will always mean more than a rushed handwritten note. Consider your partner's preferences and the occasion when choosing your format.",
    },
    {
      heading: "Examples That Work",
      type: "text",
      content:
        "The best love letters share common qualities: specificity, authenticity, and emotional honesty. They don't rely on clichés or generic phrases. Instead, they paint pictures with words — describing moments, expressing gratitude, and painting a picture of a shared future. Study the letters in our collection to see how different approaches work for different relationships and occasions. Notice how the most powerful letters balance romance with realism, passion with partnership, and grand gestures with quiet, everyday appreciation.",
    },
    {
      heading: "Frequently Asked Love Letter Questions",
      type: "text",
      content:
        "Many people have questions about writing the perfect love letter. How long should it be? What should you include? Should you handwrite or type it? The truth is, there are no strict rules — the best love letter is one that comes from your heart. However, a few guidelines can help: aim for 300-500 words, include specific memories and qualities you love, and always be genuine. The length matters less than the sincerity — a short, honest letter will always mean more than a long, generic one.",
    },
  ],
};

const internalLinks = [
  { label: "Love Letters For Girlfriend", href: "/love-letters/love-letters-for-girlfriend", icon: Heart },
  { label: "Love Letters For Boyfriend", href: "/love-letters/love-letters-for-boyfriend", icon: Users },
  { label: "Love Letters For Wife", href: "/love-letters/love-letters-for-wife", icon: Gem },
  { label: "Love Letters For Husband", href: "/love-letters/love-letters-for-husband", icon: Flower2 },
  { label: "Romantic Love Letters", href: "/love-letters/romantic-love-letters", icon: Heart },
  { label: "Deep Love Letters", href: "/love-letters/deep-love-letters", icon: Infinity },
  { label: "Long Distance Love Letters", href: "/love-letters/long-distance-love-letters", icon: Globe },
  { label: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters", icon: Gift },
  { label: "Birthday Love Letters", href: "/love-letters/birthday-love-letters", icon: Star },
  { label: "Proposal Love Letters", href: "/love-letters/proposal-love-letters", icon: Gem },
  { label: "Apology Love Letters", href: "/love-letters/apology-love-letters", icon: HeartHandshake },
  { label: "Good Morning Love Letters", href: "/love-letters/good-morning-love-letters", icon: Sun },
  { label: "Good Night Love Letters", href: "/love-letters/good-night-love-letters", icon: Moon },
];

export default function LoveLettersHub() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Love Letters Collection",
    description:
      "Discover 100+ romantic love letters, deep emotional letters, anniversary letters, missing you messages, long distance love letters, apology letters, and heartfelt relationship messages for every special moment.",
    url: "https://myloveverse.com/love-letters",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Love Letters", item: "https://myloveverse.com/love-letters" },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Love Letters Collection",
    description: "All love letter categories on LoveVerse",
    url: "https://myloveverse.com/love-letters",
    numberOfItems: categories.length,
    itemListElement: categories.map((cat, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CollectionPage",
        name: cat.title,
        url: `https://myloveverse.com/love-letters/${cat.slug}`,
      },
    })),
  };

  return (
    <main className="bg-[#FAF7F2] min-h-screen">
      {/* SCHEMA */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />

      {/* ============================================================ */}
      {/* HERO — Luxury Editorial Layout */}
      {/* ============================================================ */}
  <section className="relative overflow-hidden py-4">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-white to-[#FAF7F2]" />
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-20 w-80 h-80 bg-[#8B1538] rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 lg:px-10 py-2">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 xl:gap-20 items-center">
            {/* Left — Editorial Typography */}
            <div className="text-center lg:text-left">
              {/* Gold foil LOVEVERSE logo */}
              <div className="inline-flex items-center gap-3 mb-4 lg:mb-8">
                <div className="w-px h-6 bg-[#D4AF37]" />
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#D4AF37] font-semibold">
                  LOVEVERSE
                </span>
                <div className="w-px h-6 bg-[#D4AF37]" />
              </div>

              <h1 className="text-[44px] sm:text-[52px] lg:text-[76px] font-bold text-[#111827] font-playfair leading-[0.95] tracking-[-0.05em] mb-4 lg:mb-6 max-w-[700px]">
                Some Feelings
                <br />
                <span className="bg-gradient-to-r from-[#8B1538] via-[#BE185D] to-[#8B1538] bg-clip-text text-transparent">
                  Deserve More
                </span>
                <br />
                Than A Text Message
              </h1>

              <p className="text-base sm:text-lg text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-poppins mb-4 lg:mb-8 max-w-[480px]">
                Discover beautifully written love letters, anniversary messages, and heartfelt words for every chapter of your love story.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link
                  href="/love-letter-generator"
                  className="px-8 py-4 bg-[#8B1538] text-white rounded-2xl font-medium text-sm hover:bg-[#6E112D] transition-all duration-300 shadow-xl shadow-[#8B1538]/20 inline-flex items-center gap-2"
                >
                  <Wand2 className="w-4 h-4" />
                  Generate AI Letter
                </Link>
                <Link
                  href="#categories"
                  className="px-8 py-4 bg-white border border-[#D4AF37]/30 text-[#111827] rounded-2xl font-medium text-sm hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300 shadow-sm inline-flex items-center gap-2"
                >
                  Browse Letters
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Mobile Letter Preview — visible only on mobile */}
              <div className="lg:hidden max-w-sm mx-auto mt-8">
                <div className="h-[420px] rounded-[24px] bg-gradient-to-br from-white to-[#F8F4EC] border border-[#D4AF37]/20 p-5 shadow-xl relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-4 h-2 rounded-full bg-[#D4AF37] flex items-center justify-center">
                      <Heart className="w-2 h-2 text-white" fill="currentColor" />
                    </div>
                    <span className="text-[7px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">LOVE LETTER</span>
                  </div>
                  <div className="h-[330px] overflow-y-auto pr-1 scrollbar-hide">
                    <p className="text-[8px] uppercase tracking-[0.25em] text-[#8B1538] font-semibold mb-2">A Love Letter</p>
                    <h3 className="text-base font-bold text-[#111827] font-playfair mb-2 leading-tight">My Dearest Love,</h3>
                    <p className="text-gray-500 leading-relaxed text-xs italic">Every day with you feels like a beautiful chapter in a story I never want to end. Your presence turns ordinary moments into memories worth keeping, and even the simplest days become extraordinary because they are shared with you.</p>
                    <p className="text-gray-500 leading-relaxed text-xs italic mt-2">When the world feels loud and uncertain, you are the calm I return to. In your smile I find comfort, in your laughter I find joy, and in your love I find a home that no distance or passing season could ever replace.</p>                    <div className="border-t border-[#D4AF37]/20 pt-2 mt-3 flex items-center justify-between">
                      <div>
                        <p className="text-[8px] text-gray-400">Love,</p>
                        <p className="text-sm text-[#111827]" style={{ fontFamily: "'Brush Script MT', 'Great Vibes', cursive" }}>Forever Yours</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#8B1538] border-2 border-[#F7F1E8] flex items-center justify-center shadow-lg">
                    <Heart className="w-3.5 h-3.5 text-[#F7F1E8]" fill="currentColor" />
                  </div>
                </div>
              </div>

              {/* Luxury Statistics Row — No cards, just editorial */}
              <div className="grid grid-cols-3 gap-4 mt-6 lg:mt-10 pt-4 lg:pt-8 border-t border-[#D4AF37]/20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#8B1538] font-playfair">100K+</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider mt-1">Monthly Readers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#8B1538] font-playfair">18+</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider mt-1">Letter Categories</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#8B1538] font-playfair">10M+</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider mt-1">Words Written</div>
                </div>
              </div>
            </div>

            {/* Right — Luxury Envelope with Hover Effect */}
            <div className="hidden lg:flex justify-center items-center max-w-[480px] h-[340px] mx-auto w-full">
              <div className="group relative w-full h-full perspective-[1000px]">
                {/* Background paper layer (bottom) */}
                <div className="absolute inset-0 rounded-[32px] rotate-[-3deg] origin-center transition-all duration-700 group-hover:rotate-[-5deg] group-hover:translate-y-2"
                  style={{
                    background: "linear-gradient(160deg, #f5efe6, #ede4d3)",
                    border: "1px solid rgba(212,175,55,0.15)",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
                  }}
                />

                {/* Middle paper layer */}
                <div className="absolute inset-0 rounded-[32px] rotate-[1deg] origin-center transition-all duration-500 group-hover:rotate-[2deg] group-hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(145deg, #faf5eb, #f0e8d8)",
                    border: "1px solid rgba(212,175,55,0.12)",
                    boxShadow: "0 25px 80px rgba(0,0,0,0.06)",
                  }}
                />

                {/* Main envelope/card */}
                <div className="relative z-10 w-full h-full rounded-[32px] p-6 overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-3"
                  style={{
                    background: "linear-gradient(145deg, #fffdf9, #f8f4ec)",
                    border: "1px solid rgba(212,175,55,0.2)",
                    boxShadow: "0 40px 120px rgba(0,0,0,0.12)",
                  }}
                >
                  {/* Subtle paper texture overlay */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "repeat",
                  }} />

                  {/* Gold corner ornaments */}
                  <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none" style={{
                    background: "linear-gradient(225deg, rgba(212,175,55,0.12) 0%, transparent 50%)",
                  }} />
                  <div className="absolute bottom-0 left-0 w-24 h-24 pointer-events-none bg-gradient-to-tr from-[#D4AF37]/8 to-transparent rounded-tr-full" />

                  {/* Embossed LoveVerse monogram */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center shadow-lg">
                          <Heart className="w-3 h-3 text-white" fill="currentColor" />
                        </div>
                        {/* Embossed ring effect */}
                        <div className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/30 scale-110" />
                      </div>
                      <span className="text-[8px] uppercase tracking-[0.35em] text-[#D4AF37] font-bold">LoveVerse</span>
                    </div>
                    <div className="text-[7px] uppercase tracking-[0.2em] text-[#8B1538]/60 font-semibold">Est. 2024</div>
                  </div>

                {/* Letter content - clean, no scroll */}
                  <div className="relative h-full flex flex-col">
                    <div className="rounded-2xl p-5 relative" style={{
                      background: "linear-gradient(135deg, #FFFDF7 0%, #FFF8F0 100%)",
                      border: "1px solid rgba(212,175,55,0.15)",
                      boxShadow: "inset 0 2px 4px rgba(0,0,0,0.02), 0 1px 2px rgba(212,175,55,0.08)",
                    }}>
                      {/* Decorative top border with gold accent */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-12 h-px bg-gradient-to-r from-[#D4AF37] to-transparent" />
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40" />
                      </div>

                      <p className="text-[8px] uppercase tracking-[0.3em] text-[#8B1538] font-bold mb-2">A Love Letter</p>

                      <h3 className="text-base font-bold text-[#111827] font-playfair mb-2 leading-tight">
                        My Dearest Love,
                      </h3>

                      <p className="text-gray-600 leading-relaxed text-[11px]" style={{ fontStyle: "italic" }}>
                        Every day with you feels like a beautiful chapter in a story I never want to end. Your presence turns ordinary moments into memories worth keeping, and even the simplest days become extraordinary because they are shared with you.
                      </p>
                      <p className="text-gray-600 leading-relaxed text-[11px] italic mt-2">When the world feels loud and uncertain, you are the calm I return to. In your smile I find comfort, in your laughter I find joy, and in your love I find a home that no distance or passing season could ever replace.</p>

                      {/* Signature with handwritten font */}
                      <div className="mt-4 pt-3 border-t border-[#D4AF37]/25 flex items-end justify-between">
                        <div>
                          <p className="text-[10px] text-gray-500 font-poppins mb-1">Forever Yours,</p>
                          <p className="text-sm text-[#111827] italic" style={{ fontFamily: "'Brush Script MT', 'Great Vibes', cursive", color: "#8B1538" }}>
                            With All My Heart
                          </p>
                        </div>
                        {/* Small heart accent */}
                        <Heart className="w-4 h-4 text-[#D4AF37]/40" fill="currentColor" />
                      </div>
                    </div>

                    {/* Animated wax seal with glow effect */}
                    <div className="absolute bottom-6 right-6 z-20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
                      <div className="relative">
                        {/* Glow effect */}
                        <div className="absolute inset-0 rounded-full bg-[#8B1538] opacity-40 blur-md animate-pulse" />
                        {/* Main seal */}
                        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#8B1538] to-[#6E112D] shadow-2xl border-2 border-[#F7F1E8] flex items-center justify-center" style={{
                          boxShadow: "0 8px 32px rgba(139,21,56,0.4), inset 0 2px 4px rgba(255,255,255,0.1)",
                        }}>
                          <Heart className="w-5 h-5 text-[#F7F1E8]" fill="currentColor" />
                        </div>
                        {/* Highlight ring */}
                        <div className="absolute inset-0 rounded-full border border-white/20 scale-110 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* EDITORIAL MANIFESTO — Replaces Brand Story */}
      {/* ============================================================ */}
      <section className="py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-8" />
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] font-playfair leading-[1.05] tracking-[-0.03em] mb-8">
            Words become memories.
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl text-gray-400 font-playfair leading-[1.15] tracking-[-0.02em] max-w-6xl mx-auto">
            A single letter can be read
            <br />
            in five minutes and remembered
            <br />
            for fifty years.
          </p>
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mt-8" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* QUICK CATEGORY NAVIGATOR — Editorial Tabs */}
      {/* ============================================================ */}
      <section id="categories" className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-16">
        <div className="flex items-center gap-1 border-b border-[#D4AF37]/20 pb-0 overflow-x-auto scrollbar-hide">
          {categoryNavigator.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Link
                key={i}
                href={cat.href}
                className="inline-flex items-center gap-2 px-5 py-4 text-xs font-medium text-gray-500 hover:text-[#8B1538] transition-colors border-b-2 border-transparent hover:border-[#8B1538] whitespace-nowrap flex-shrink-0"
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* FEATURED COLLECTIONS — Magazine Style */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Curated For You</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Featured Collections
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            Our most beloved letter collections, handpicked for every kind of love story.
          </p>
        </div>

        {/* Magazine layout: Big feature + 2 smaller */}
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Big Feature — For The Hopeless Romantic */}
          <Link
            href={featuredCollections[0].href}
            className="lg:col-span-2 group relative overflow-hidden rounded-none lg:rounded-[32px] min-h-[280px] lg:min-h-[400px] flex flex-col justify-end transition-all duration-500 hover:shadow-2xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135985/pexels-inspiredimages-133616_zfn34u.jpg"
              alt="Romantic couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
            <div className="absolute top-6 right-6">
              <Heart className="w-8 h-8 text-white/20" />
            </div>
                <div className="relative p-6 sm:p-10 lg:p-14">
              <div className="w-10 h-px bg-[#D4AF37]/60 mb-6" />
              <h3 className="text-3xl sm:text-4xl font-bold text-white font-playfair leading-tight mb-3">
                {featuredCollections[0].title}
              </h3>
              <p className="text-white/60 text-sm mb-4">{featuredCollections[0].subtitle}</p>
              <div className="flex items-center gap-2 text-sm font-medium text-[#D4AF37]">
                Explore collection <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>

          {/* Smaller collections */}
          {featuredCollections.slice(1).map((col, i) => (
            <Link
              key={i}
              href={col.href}
              className="group rounded-none lg:rounded-[32px] border p-6 sm:p-10 transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5 bg-white border-[#D4AF37]/10 min-h-[160px] lg:min-h-[200px] flex flex-col justify-end"
            >
              <div className="w-8 h-px bg-[#D4AF37]/40 mb-5" />
              <h3 className="text-xl sm:text-2xl font-bold text-[#111827] font-playfair leading-tight mb-2 group-hover:text-[#8B1538] transition-colors">
                {col.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">{col.subtitle}</p>
              <div className="flex items-center gap-1 text-sm font-medium text-[#8B1538]">
                Explore <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* TRENDING — Editorial Ranking List */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Trending</span>
          <div className="h-px flex-1 bg-[#D4AF37]/20" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
          Most Loved This Week
        </h2>
        <p className="text-gray-400 text-sm mb-10 max-w-xl">
          The most-read letters on LoveVerse right now.
        </p>

        <div className="divide-y divide-[#D4AF37]/10 border-t border-[#D4AF37]/10">
          {trendingLetters.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-8 py-6 sm:py-8 transition-all duration-300 hover:bg-white hover:shadow-md -mx-4 sm:-mx-6 px-4 sm:px-6 rounded-2xl"
            >
              <span className="text-3xl sm:text-6xl font-bold text-[#8B1538]/10 font-playfair min-w-[50px] sm:min-w-[80px] leading-none tracking-tight">
                {item.number}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl sm:text-3xl font-bold text-[#111827] font-playfair group-hover:text-[#8B1538] transition-colors leading-tight">
                  {item.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#8B1538] flex-shrink-0 tracking-wider">
                <TrendingUp className="w-4 h-4" />
                {item.reads}
              </div>
              <ArrowRight className="hidden sm:block w-5 h-5 text-[#8B1538] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 flex-shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* CATEGORY GRID — Bento Layout with Mixed Colors */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Browse All</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            All Categories
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            Find the perfect words for every relationship and occasion.
          </p>
        </div>

        {/* Bento Grid — Mixed colors: Burgundy, Ivory, Gold, Dark Navy */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
          {/* Girlfriend — Burgundy (large) */}
          <Link
            href="/love-letters/love-letters-for-girlfriend"
            className="lg:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-[32px] min-h-[260px] lg:min-h-[340px] flex flex-col justify-end transition-all duration-500 hover:shadow-2xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811267/resized_upgraded-points-xjTp2RjWg3A-unsplash_myzx45.webp"
              alt="Romantic couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <Heart className="w-10 h-10 text-white mb-4 relative z-10 ml-8" />
            <h3 className="text-2xl font-bold text-white font-playfair relative z-10 ml-8">For Girlfriend</h3>
            <p className="text-rose-200/70 text-sm mt-1 relative z-10 ml-8 pb-8">Romantic letters that make her heart skip a beat</p>
          </Link>

          {/* Boyfriend — Dark Navy */}
          <Link
            href="/love-letters/love-letters-for-boyfriend"
            className="group relative overflow-hidden rounded-[32px] min-h-[200px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135599/pexels-alleksana-7430730_d80cql.jpg"
              alt="Couple together"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/40 to-transparent" />
            <Users className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-8" />
            <h3 className="text-lg font-bold text-white font-playfair group-hover:text-[#D4AF37] transition-colors relative z-10 ml-8">For Boyfriend</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-8 pb-8">Heartfelt words for him</p>
          </Link>

          {/* Wife — Gold accent */}
          <Link
            href="/love-letters/love-letters-for-wife"
            className="group relative overflow-hidden rounded-[32px] min-h-[200px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135570/pexels-leeloothefirst-6675840_elppxz.jpg"
              alt="Happy couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#8B1538]/85 via-[#8B1538]/20 to-transparent" />
            <Gem className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-8" />
            <h3 className="text-lg font-bold text-white font-playfair relative z-10 ml-8">For Wife</h3>
            <p className="text-white/70 text-xs mt-1 relative z-10 ml-8 pb-8">Cherish your bond</p>
          </Link>

          {/* Husband — Ivory */}
          <Link
            href="/love-letters/love-letters-for-husband"
            className="group relative overflow-hidden rounded-[32px] min-h-[200px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135574/pexels-rdne-8963448_uaanlg.jpg"
              alt="Romantic moment"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/20 to-transparent" />
            <Flower2 className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-8" />
            <h3 className="text-lg font-bold text-white font-playfair relative z-10 ml-8">For Husband</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-8 pb-8">Love notes for him</p>
          </Link>
        </div>

        {/* Minimal categories — all ivory/white, no gradients */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {minimalCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Link
                key={i}
                href={cat.href}
                className="group bg-[#FAF7F2] rounded-2xl border border-[#D4AF37]/10 p-5 flex flex-col gap-2 transition-all duration-300 hover:shadow-md hover:border-[#D4AF37]/30 hover:bg-white"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-[#8B1538] flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-[#8B1538] transition-colors">
                    {cat.label}
                  </span>
                </div>
                <span className="text-xs text-gray-400 font-poppins pl-8">{cat.count}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* MOST POPULAR LETTERS — Editorial Ranking */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Most Read</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Most Popular Letters
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            The letters our readers love most — timeless words for every heart.
          </p>
        </div>

        <div className="divide-y divide-[#D4AF37]/10 border-t border-[#D4AF37]/10">
          {popularLetters.map((letter, i) => (
            <Link
              key={i}
              href={letter.href}
              className="group flex items-start gap-6 py-7 transition-all duration-300 hover:bg-white hover:shadow-md -mx-6 rounded-2xl"
            >
              <span className="text-3xl sm:text-5xl font-bold text-[#8B1538]/10 font-playfair min-w-[50px] sm:min-w-[60px] leading-none">
                {letter.number}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-[#111827] font-playfair group-hover:text-[#8B1538] transition-colors mb-1.5">
                  {letter.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-2">
                  {letter.excerpt}
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Clock3 className="w-3.5 h-3.5" />
                  {letter.readTime}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#8B1538] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 flex-shrink-0 mt-2" />
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* LOVEVERSE SIGNATURE SECTION — The Art Of Letter Writing */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24 py-32">
        <div className="text-center mb-16">
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] font-playfair leading-tight">
            The Art Of Letter Writing
          </h2>
          <p className="text-gray-400 text-sm mt-4 max-w-xl mx-auto">
            Three timeless virtues that make love letters unforgettable.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Remember */}
          <div className="text-center group">
            <div className="w-16 h-16 rounded-full bg-[#8B1538]/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#8B1538]/10 transition-colors">
              <BookOpen className="w-7 h-7 text-[#8B1538]" />
            </div>
            <h3 className="text-xl font-bold text-[#111827] font-playfair mb-3">Remember</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
              Meaningful memories preserved in ink — moments that would otherwise fade, captured forever in your own words.
            </p>
          </div>

          {/* Express */}
          <div className="text-center group">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#D4AF37]/20 transition-colors">
              <Feather className="w-7 h-7 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-bold text-[#111827] font-playfair mb-3">Express</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
              Authentic emotions given form — the feelings too big for casual conversation, given the dignity they deserve.
            </p>
          </div>

          {/* Preserve */}
          <div className="text-center group">
            <div className="w-16 h-16 rounded-full bg-[#111827]/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#111827]/10 transition-colors">
              <ScrollText className="w-7 h-7 text-[#111827]" />
            </div>
            <h3 className="text-xl font-bold text-[#111827] font-playfair mb-3">Preserve</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
              Love that lasts forever — a written testament to your bond that can be revisited and treasured for years to come.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* TESTIMONIALS — Featured Quote + Smaller */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">What Readers Say</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Real Words From Real Readers
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            Thousands of couples use LoveVerse to express their feelings every month.
          </p>
        </div>

        {/* Featured large quote */}
        <div className="mb-12">
          <div className="max-w-7xl mx-auto text-center bg-white rounded-[32px] border border-[#D4AF37]/10 p-10 sm:p-14 shadow-lg">
            <Quote className="w-12 h-12 text-[#D4AF37]/20 mx-auto mb-6" />
            <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] font-playfair leading-[1.1] mb-6">
              &ldquo;She cried when she read it.&rdquo;
            </p>
            <div className="w-8 h-px bg-[#D4AF37]/30 mx-auto mb-4" />
            <p className="text-sm font-semibold text-[#111827]">&mdash; Sarah M.</p>
            <p className="text-xs text-gray-400">LoveVerse reader since 2024</p>
          </div>
        </div>

        {/* Smaller quotes */}
        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.filter(t => !t.featured).map((t, i) => (
            <div key={i} className="bg-[#FAF7F2] rounded-2xl border border-[#D4AF37]/10 p-8">
              <Quote className="w-6 h-6 text-[#8B1538]/20 mb-3" />
              <p className="text-base sm:text-lg leading-relaxed text-[#111827] font-playfair italic mb-4">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold text-[#111827]">&mdash; {t.author}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* BROWSE BY EMOTION — Bento with mixed colors */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">By Feeling</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Browse By Emotion
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            Find the perfect letter that matches exactly how you feel.
          </p>
        </div>

        <div className="grid sm:grid-cols-4 gap-4">
          {/* Large — Romantic (Burgundy) */}
          <Link
            href="/love-letters/romantic-love-letters"
            className="sm:col-span-2 sm:row-span-2 group relative overflow-hidden rounded-[32px] min-h-[320px] flex flex-col justify-end transition-all duration-500 hover:shadow-2xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932645/aziz-acharki-z3V1VKhWd_M-unsplash_zdc7xp.jpg"
              alt="Romantic sunset couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />            <Heart className="w-12 h-12 text-white mb-4 relative z-10 ml-8 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-2xl font-bold text-white font-playfair relative z-10 ml-8">Romantic</h3>
            <p className="text-white/70 text-sm mt-2 relative z-10 ml-8 max-w-xs pb-8">
              Passionate letters that make hearts race and love bloom.
            </p>
          </Link>

          {/* Missing You — Dark Navy */}
          <Link
            href="/love-letters/missing-you-love-letters"
            className="sm:col-span-2 group relative overflow-hidden rounded-[32px] min-h-[200px] flex flex-col justify-end transition-all duration-500 hover:shadow-2xl hover:-translate-y-0.5"
          >
            <Image
              src="https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=600&q=80"
              alt="Longing couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/20 to-transparent" />
            <Frown className="w-10 h-10 text-[#D4AF37] mb-3 relative z-10 ml-8 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-8">Missing You</h3>
            <p className="text-gray-300 text-sm mt-1 relative z-10 ml-8 pb-8">When your heart aches for them</p>
          </Link>

          {/* Small — all with images */}
          <Link
            href="/love-letters/good-night-love-letters"
            className="group relative overflow-hidden rounded-2xl min-h-[140px] flex flex-col justify-end transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-6_xts8hy.webp"
              alt="Night sky"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/70 to-transparent" />
            <Moon className="w-5 h-5 text-white mb-1 relative z-10 ml-5" />
            <h3 className="text-sm font-bold text-white font-playfair relative z-10 ml-5 pb-5">Good Night</h3>
          </Link>

          <Link
            href="/love-letters/good-morning-love-letters"
            className="group relative overflow-hidden rounded-2xl min-h-[140px] flex flex-col justify-end transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804187/resized_michael-niessl-KraoHdRYrRE-unsplash_h24tr8.webp"
              alt="Morning sunrise"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#8B1538]/60 to-transparent" />
            <Sun className="w-5 h-5 text-white mb-1 relative z-10 ml-5" />
            <h3 className="text-sm font-bold text-white font-playfair relative z-10 ml-5 pb-5">Good Morning</h3>
          </Link>

          <Link
            href="/love-letters/deep-love-letters"
            className="group relative overflow-hidden rounded-2xl min-h-[140px] flex flex-col justify-end transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135574/micah-sammie-chaffin-W8AFpkcdhHw-unsplash_reg1jc.jpg"
              alt="Deep connection"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/70 to-transparent" />
            <Infinity className="w-5 h-5 text-[#D4AF37] mb-1 relative z-10 ml-5" />
            <h3 className="text-sm font-bold text-white font-playfair relative z-10 ml-5 pb-5">Deep Love</h3>
          </Link>

          <Link
            href="/love-letters/apology-love-letters"
            className="group relative overflow-hidden rounded-2xl min-h-[140px] flex flex-col justify-end transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135566/pexels-pixabay-326612_uren31.jpg"
              alt="Heartfelt apology"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#8B1538]/60 to-transparent" />
            <HeartHandshake className="w-5 h-5 text-white mb-1 relative z-10 ml-5" />
            <h3 className="text-sm font-bold text-white font-playfair relative z-10 ml-5 pb-5">Apology</h3>
          </Link>
        </div>
      </section>

      {/* ============================================================ */}
      {/* AI LETTER GENERATOR — Luxury Dark Studio */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 lg:px-10 pb-24">
        <div className="relative overflow-hidden rounded-[32px] bg-[#0F172A] p-10 sm:p-14">
          {/* Gold accent glow */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#8B1538]/5 rounded-full blur-3xl" />

          <div className="relative grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-px h-4 bg-[#D4AF37]" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">AI WRITING STUDIO</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-playfair mb-4 leading-tight">
                Luxury AI
                <br />
                Love Letter Generator
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed text-sm">
                Describe your relationship, the occasion, and your preferred tone — and receive a personalized, beautifully crafted love letter in seconds.
              </p>
              <Link
                href="/love-letter-generator"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4AF37] text-[#0F172A] rounded-2xl font-semibold text-sm hover:bg-[#C5A032] transition-all shadow-xl shadow-[#D4AF37]/20 hover:shadow-2xl"
              >
                <Wand2 className="w-4 h-4" />
                Generate Your Letter
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Live letter preview */}
              <div className="bg-[#1A2332] rounded-2xl border border-[#D4AF37]/10 p-6 space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-[#D4AF37]/10">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#0F172A]" />
                  </div>
                  <span className="text-sm font-semibold text-white">Letter Preview</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Recipient:</span>
                    <span className="text-white font-medium">My Wife</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Tone:</span>
                    <span className="text-[#D4AF37] font-medium">Deep Romantic</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Length:</span>
                    <span className="text-white font-medium">Long (700 words)</span>
                  </div>
                </div>

                <div className="bg-[#0F172A] rounded-xl p-4 border border-[#D4AF37]/10">
                  <p className="text-xs text-gray-400 italic leading-relaxed">
                    &ldquo;My Dearest Love, every moment with you has been a beautiful chapter in the story of my life...&rdquo;
                  </p>
                </div>

                {/* Social Proof Row */}
                <div className="pt-4 border-t border-[#D4AF37]/10">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="text-lg font-bold text-[#D4AF37] font-playfair">500K+</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider">Letters Generated</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#D4AF37] font-playfair">18+</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider">Letter Categories</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#D4AF37] font-playfair">4.9/5</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider">Reader Rating</div>
                    </div>
                  </div>
                </div>

                <Link
                  href="/love-letter-generator"
                  className="block text-center text-sm font-medium text-[#D4AF37] hover:text-[#C5A032] transition-colors"
                >
                  Try it now &rarr;
                </Link>
              </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SEO CONTENT — Editorial Article Layout */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        {/* Table of Contents */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Contents</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <div className="space-y-2">
            {seoContent.sections.map((section, i) => (
              <a
                key={i}
                href={`#seo-section-${i}`}
                className="block text-sm text-gray-500 hover:text-[#8B1538] transition-colors py-1.5 border-b border-[#D4AF37]/5 last:border-0"
              >
                {i + 1}. {section.heading}
              </a>
            ))}
          </div>
        </div>

        {seoContent.sections.map((section, i) => (
          <div key={i} id={`seo-section-${i}`} className="mb-12 last:mb-0">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111827] font-playfair mb-4">
              {section.heading}
            </h2>

            {section.type === "text" && (
              <p className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base">
                {section.content}
              </p>
            )}

            {section.type === "text-quote" && (
              <div>
                <p className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base mb-6">
                  {section.content}
                </p>
                <div className="bg-[#FAF7F2] rounded-2xl border border-[#D4AF37]/10 p-6">
                  <Quote className="w-6 h-6 text-[#D4AF37]/20 mb-3" />
                  <p className="text-lg font-playfair italic text-[#111827] leading-relaxed">
                    &ldquo;{section.quote}&rdquo;
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* ============================================================ */}
      {/* INTERNAL LINKS */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-16">
        <div className="text-left mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Explore</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h3 className="text-2xl font-bold text-[#111827] font-playfair">
            Explore More Love Letters
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {internalLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <Link
                key={i}
                href={link.href}
                className="group flex items-center gap-3 bg-white rounded-xl border border-[#D4AF37]/10 p-4 transition-all duration-300 hover:shadow-md hover:border-[#8B1538]/20"
              >
                <Icon className="w-4 h-4 text-[#8B1538] flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700 group-hover:text-[#8B1538] transition-colors flex-1">
                  {link.label}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#8B1538] transition-colors flex-shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* CONTINUE YOUR LOVE STORY — Cross-Silo Links */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-24">
        <div className="text-left mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Continue Your Love Story</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h3 className="text-2xl font-bold text-[#111827] font-playfair">
            Explore More Of LoveVerse
          </h3>
          <p className="text-gray-400 text-sm mt-2 max-w-xl">
            Love letters are just the beginning. Discover more ways to celebrate love across every chapter of your relationship.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/love-stories"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807073/valentina-kondrasyuk-z_xjvBFgjRw-unsplash_o64k3t.jpg"
              alt="Romantic couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <Heart className="w-8 h-8 text-white mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Love Stories</h3>
            <p className="text-white/70 text-xs mt-1 relative z-10 ml-6 pb-6">Real stories of love, heartbreak, and happily ever after</p>
          </Link>

          <Link
            href="/date-ideas"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804688/resized_ender-vatan-vzu-CXpBUTA-unsplash_svuimy.webp"
              alt="Romantic date"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/40 to-transparent" />
            <Heart className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Date Ideas</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-6 pb-6">Curated date ideas for every occasion and budget</p>
          </Link>

          <Link
            href="/proposal-ideas"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932088/vows-on-the-move-p0vZplFhKYI-unsplash_sq5daj.jpg"
              alt="Proposal moment"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <Gem className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Proposal Ideas</h3>
            <p className="text-white/70 text-xs mt-1 relative z-10 ml-6 pb-6"> unforgettable proposals that will make them say yes</p>
          </Link>

          <Link
            href="/relationship-advice"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781720411/resized_pexels-asyafilmco-19717358_nnsgvq.webp"
              alt="Relationship advice"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/40 to-transparent" />
            <HeartHandshake className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Relationship Advice</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-6 pb-6">Expert guidance for building lasting love</p>
          </Link>

          <Link
            href="/romantic-quotes"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804190/resized_aurora-k-tLSO-XNGLOw-unsplash_pbm7hm.webp"
              alt="Romantic quotes"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#8B1538]/90 via-[#8B1538]/40 to-transparent" />
            <Quote className="w-8 h-8 text-white mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Romantic Quotes</h3>
            <p className="text-white/70 text-xs mt-1 relative z-10 ml-6 pb-6">Beautiful words for every romantic moment</p>
          </Link>

          <Link
            href="/love-letter-generator"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
             <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781808874/resized_thought-catalog-r9RmKAe65to-unsplash_pvpigq.webp"
              alt="Letter Generator"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />            <Sparkles className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Love Letter Generator</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-6 pb-6">AI-powered letters crafted in seconds</p>
          </Link>
        </div>
      </section>

      {/* ============================================================ */}
      {/* EMOTIONAL TRANSITION */}
      {/* ============================================================ */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] font-playfair leading-tight mb-4">
            A handwritten letter
            may be read in minutes,
          </h2>
          <div className="w-12 h-px bg-[#D4AF37] mx-auto my-6" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] font-playfair leading-tight">
            but remembered
            for a lifetime.
          </h2>
        </div>
      </section>

      {/* ============================================================ */}
      {/* E-E-A-T — Editorial Trust Signal */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        <div className="bg-white rounded-[32px] border border-[#D4AF37]/10 p-8 sm:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#111827] font-playfair">Reviewed By LoveVerse Editorial Team</h3>
              <p className="text-xs text-gray-400">Quality you can trust</p>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base max-w-6xl">
            Our relationship writers and romance content specialists review every template and guide to ensure authenticity and emotional quality. Each love letter in our collection has been carefully crafted to resonate with real emotions, genuine experiences, and the timeless art of expressing love through words. We're committed to providing content that helps you create meaningful connections with the people you love most.
          </p>
          <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-[#D4AF37]/10">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#8B1538]" />
              <span className="text-xs font-medium text-gray-700">Editorially Reviewed</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#8B1538]" />
              <span className="text-xs font-medium text-gray-700">100+ Curated Letters</span>
            </div>
            <div className="flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-[#8B1538]" />
              <span className="text-xs font-medium text-gray-700">Relationship Expert Approved</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FAQ */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        <div className="text-left mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Help Center</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 max-w-6xl text-sm">
            Everything you need to know about writing the perfect love letter.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <details
              key={i}
              className="group bg-white rounded-[24px] border border-[#D4AF37]/10 overflow-hidden transition-all duration-300 hover:border-[#8B1538]/20"
            >
              <summary className="px-6 py-5 cursor-pointer flex items-center justify-between text-[#111827] font-medium font-poppins text-sm">
                <span>{item.q}</span>
                <ChevronDown className="w-5 h-5 text-[#8B1538] transition-transform duration-300 group-open:rotate-180 flex-shrink-0 ml-4" />
              </summary>
              <div className="px-6 pb-5 text-gray-600 leading-relaxed font-poppins text-sm border-t border-[#D4AF37]/10 pt-4 group-open:bg-[#8B1538]/5">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* FINAL CTA — Strengthened */}
      {/* ============================================================ */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[#0F172A]" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#8B1538] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>
        {/* Floating glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-px h-5 bg-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#D4AF37] font-semibold">
              LOVEVERSE
            </span>
            <div className="w-px h-5 bg-[#D4AF37]" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-playfair leading-[0.95] mb-4">
            Every Love Story
            <br />
            <span className="bg-gradient-to-r from-[#BE185D] to-[#D4AF37] bg-clip-text text-transparent">
              Deserves Beautiful Words
            </span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-6xl mx-auto">
            Whether you're writing your first love letter or your hundredth, let your heart guide your words.
          </p>
          <p className="text-gray-500 text-sm mb-8">
            <Star className="w-4 h-4 text-[#D4AF37] inline-block -mt-0.5 mr-1" fill="currentColor" />
            100,000+ readers trust LoveVerse
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#categories"
              className="px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl font-medium hover:bg-white/20 transition-all shadow-xl inline-flex items-center gap-2"
            >
              Browse Letters
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/love-letter-generator"
              className="px-8 py-4 bg-gradient-to-r from-[#8B1538] to-[#BE185D] text-white rounded-2xl font-medium hover:from-[#6E112D] hover:to-[#A61B4A] transition-all shadow-xl shadow-[#8B1538]/20 inline-flex items-center gap-2"
            >
              <Wand2 className="w-4 h-4" />
              Generate Letter
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}