import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),

  title:
    "75+ Proposal Love Letters & Romantic Proposal Messages (2026) | LoveVerse",

  description:
    "Explore 75+ proposal love letters, romantic proposal messages, heartfelt proposal letter examples, and emotional templates to help you propose with confidence and love.",

  keywords: [
    "proposal love letters",
    "proposal love letter",
    "love proposal letter",
    "proposal letter",
    "romantic proposal letter",
    "proposal message",
    "marriage proposal letter",
    "proposal messages",
    "proposal text",
    "proposal ideas",
    "proposal speech",
    "proposal message for girlfriend",
    "proposal message for boyfriend",
    "proposal letter for girlfriend",
    "proposal letter for boyfriend",
    "romantic proposal message",
    "how to propose",
    "proposal words",
    "proposal quotes",
    "love letters",
    "romantic love letters",
    "love letter examples",
    "proposal templates",
    "proposal wishes",
    "love proposal messages",
  ],

  authors: [
    {
      name: "LoveVerse Editorial Team",
    },
  ],

  creator: "LoveVerse",

  publisher: "LoveVerse",

  applicationName: "LoveVerse",

  category: "Love Letters",

  alternates: {
    canonical:
      "https://myloveverse.com/love-letters/proposal-love-letters",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  openGraph: {
    title:
      "75+ Proposal Love Letters & Romantic Proposal Messages",

    description:
      "Discover romantic proposal love letters, proposal messages, heartfelt examples, and emotional templates to help you express your feelings beautifully.",

    url:
      "https://myloveverse.com/love-letters/proposal-love-letters",

    siteName: "LoveVerse",

    locale: "en_US",

    type: "article",

    images: [
      {
        url: "/og/proposal-love-letters.jpg",
        width: 1200,
        height: 630,
        alt: "Proposal Love Letters and Romantic Proposal Messages",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "75+ Proposal Love Letters & Romantic Proposal Messages",

    description:
      "Find romantic proposal love letters, proposal messages, and heartfelt examples to create the perfect proposal.",

    images: [
      "/og/proposal-love-letters.jpg",
    ],
  },

  other: {
    "theme-color": "#ec4899",
  },
};

const proposalLetters = [
  {
    title: "For Her — The Heartfelt Proposal",
    content:
      "My love, from the moment I met you, my life has been painted with shades of happiness I never knew existed. Every laugh we have shared, every dream we have built together, and every challenge we have faced has only made my love for you grow deeper... I cannot imagine a future where you are not by my side. So today, I ask you with all my heart — will you marry me?",
  },
  {
    title: "For Him — A Love That Defies Words",
    content:
      "I never believed in fairy tales until you walked into my life. You are my safe place, my biggest cheerleader, and the most incredible partner I could have ever hoped for. With you, I have found a love that feels like coming home... I want to spend the rest of my life making you feel as loved as you make me feel. Will you make me the happiest person alive and marry me?",
  },
  {
    title: "Short & Sweet Proposal Letter",
    content:
      "You are the reason I smile, the reason I dream, and the reason I believe in forever. Let's make it official. Will you marry me?",
  },
  {
    title: "The Story of Us Proposal",
    content:
      "Remember our first date? I knew then that you were someone extraordinary. Every chapter of our story has been more beautiful than the last, and I am so excited for the countless chapters we have yet to write together. Starting with the most important question I will ever ask... Will you marry me?",
  },
  {
    title: "A Promise of Forever",
    content:
      "I promise to love you fiercely, to support you endlessly, and to stand by you through every storm and every sunshine. I promise to be your partner, your best friend, and your home. All I need is you to say yes. Will you marry me?",
  },
  {
    title: "For My Best Friend",
    content:
      "You are not just my love — you are my best friend. The one I turn to in every moment of joy and every moment of need. Life with you is an adventure I never want to end. So let's make it official, forever. Will you marry me?",
  },
  {
    title: "Long Distance Proposal Letter",
    content:
      "The miles between us have only made my heart grow fonder. Every video call, every text, every moment of waiting has been worth it because I know that our love can withstand any distance. I cannot wait for the day when we no longer have to say goodbye. But first, I need to ask you... Will you marry me?",
  },
  {
    title: "A Letter to My Soulmate",
    content:
      "I believe that souls recognize each other, and from the moment I met you, mine knew it had found its perfect match. You complete me in ways I didn't know I needed. You are my everything, and I want to spend the rest of my life showing you just how much you mean to me. Will you marry me?",
  },
  {
    title: "The Simple Proposal",
    content:
      "Life with you is the most beautiful thing I have ever experienced. I don't need grand gestures or fancy words. All I need is you. So, with all my heart, I ask: Will you be mine forever? Will you marry me?",
  },
  {
    title: "For the Love of My Life",
    content:
      "You are the love of my life — my past, my present, and my future. Every moment with you feels like a blessing, and every day I fall more in love with you. I want to spend the rest of my life making you happy. There is nothing I want more than to call you my husband/wife. Will you marry me?",
  },
];

export default function ProposalLoveLettersPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#faf5ff] via-white to-[#fdf2f8]">
      {/* Hero */}
      <section className="relative px-4 pt-20 pb-12 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#09122C] mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff2f7b] to-[#ec4899]">
              Proposal Love Letters
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Heartfelt love letters and romantic messages to help you propose with confidence and love.
          </p>
        </div>
      </section>

      {/* Letters */}
      <section className="max-w-4xl mx-auto px-4 pb-20 space-y-10">
        {proposalLetters.map((letter, idx) => (
          <article
            key={idx}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-[#ff2f7b]/10"
          >
            <h2 className="text-2xl font-bold text-[#09122C] mb-4">
              {letter.title}
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {letter.content}
            </p>
          </article>
        ))}
      </section>

      {/* Footer */}
      <section className="text-center pb-16 px-4">
        <p className="text-gray-500 text-sm">
          Make it personal — add your own memories, inside jokes, and special moments to make your
          proposal truly unique. ❤️
        </p>
      </section>
    </main>
  );
}