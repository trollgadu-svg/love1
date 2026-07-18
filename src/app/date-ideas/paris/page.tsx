import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import DateIdeasLocationPage, { LocationData } from "@/components/dateIdeas/DateIdeasLocationPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),
  title: optimizedTitle || "25 Best Romantic Date Ideas In Paris (2026) | LoveVerse",
  description:
    "The city of love offers unforgettable date experiences, from Seine cruises to Eiffel Tower sunsets and candlelit dinners. Discover 25 curated romantic date ideas in Paris for couples.",
  keywords: [
    "romantic date ideas in paris",
    "paris date ideas for couples",
    "romantic things to do in paris",
    "eiffel tower date",
    "seine river cruise date",
    "loveverse paris dates",
  ],
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Date Ideas",

  authors: [
    {
      name: "LoveVerse Editorial Team",
      url: "https://myloveverse.com/authors/loveverse-editorial-team",
    },
  ],

  alternates: {
    canonical: "https://myloveverse.com/date-ideas/paris",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "25 Most Romantic Date Ideas In Paris For Couples (2026)",
    description:
      "The city of love offers unforgettable date experiences, from Seine cruises to Eiffel Tower sunsets and candlelit dinners. Discover 25 curated romantic date ideas in Paris for couples.",
    url: "https://myloveverse.com/date-ideas/paris",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Paris", "Romantic Date Ideas", "Eiffel Tower", "Seine Cruise"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic Date Ideas In Paris",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Romantic Date Ideas In Paris (2026) | LoveVerse",
    description:
      "The city of love offers unforgettable date experiences, from Seine cruises to Eiffel Tower sunsets and candlelit dinners.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic Date Ideas In Paris",
      },
    ],
  },
};

const parisData: LocationData = {
  slug: "paris",
  city: "Paris",
  seoTitle: "25 Most Romantic Date Ideas In Paris For Couples (2026)",
  seoDescription:
    "The city of love offers unforgettable date experiences, from Seine cruises to Eiffel Tower sunsets and candlelit dinners. Discover 25 curated romantic date ideas in Paris for couples.",
  heroTitle: "Most Romantic Date Ideas In Paris",
  heroText:
    "The city of love offers unforgettable date experiences, from Seine cruises to Eiffel Tower sunsets and candlelit dinners.",
  heroImage:
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Date Ideas In Paris",
  editorIntro:
    "Paris, the eternal city of love, is the ultimate destination for romantic dates. From the iconic Eiffel Tower sparkling at night and sunset cruises along the Seine to intimate wine tastings in hidden cellars and candlelit dinners in Montmartre's charming bistros, every corner of Paris whispers romance. Whether you're strolling through the Tuileries Garden hand-in-hand, exploring world-class art at the Louvre, or enjoying a private photoshoot capturing your love against the city's stunning backdrop, this curated guide features 25 unforgettable date ideas in Paris that will make your romantic getaway truly magical.",

  topDateIdeas: [
    {
      title: "Seine River Cruise",
      description: "Glide along the Seine at sunset with the love of your life, passing under illuminated bridges past Notre-Dame and the Eiffel Tower.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Eiffel Tower Picnic",
      description: "Pack a classic French picnic with baguette, cheese, and wine and enjoy it on the Champ de Mars with the Eiffel Tower as your backdrop.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Montmartre Walk",
      description: "Explore the artistic heart of Paris with a stroll through Montmartre's cobblestone streets, Sacré-Cœur, and Place du Tertre.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Luxury Rooftop Dinner",
      description: "Dine at one of Paris's Michelin-starred rooftop restaurants with breathtaking views of the city's iconic skyline.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Louvre Date",
      description: "Spend a romantic day exploring the world's greatest museum hand-in-hand, from the Mona Lisa to the Venus de Milo.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "French Wine Tasting",
      description: "Enjoy a private wine tasting session in a traditional Parisian cellar, sampling Bordeaux, Burgundy, and Champagne.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Sunset Cruise",
      description: "Book a private sunset cruise on the Seine with champagne, canapés, and the city's monuments lighting up one by one.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Couple Photoshoot",
      description: "Capture your love story with a professional couple photoshoot at Paris's most romantic locations.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Private Garden Walk",
      description: "Explore the hidden gems of Paris's secret gardens, from the romantic rose garden in Parc de Bagatelle to the serene Jardin du Luxembourg.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Luxury Hotel Stay",
      description: "Book a suite at a legendary Parisian palace hotel like The Ritz, Le Meurice, or Hôtel Plaza Athénée for the ultimate romantic experience.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
  ],

  luxuryExperiences: [
    {
      title: "Dinner at Le Jules Verne",
      description: "Michelin-starred dining inside the Eiffel Tower itself, with unparalleled views of Paris from the second floor.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Couple Spa at Spa Valmont",
      description: "World-class couple spa treatments at The Ritz Paris with gold-leaf facials and personalized wellness journeys.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Private Champagne Tasting",
      description: "Exclusive Champagne tasting experience in a historic Reims cellar with a private sommelier and gourmet pairings.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
  ],

  budgetDateIdeas: [
    {
      title: "Boulangerie Breakfast",
      description: "Start your day with fresh croissants and pain au chocolat from a local boulangerie in a charming Parisian square.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Musée d'Orsay Visit",
      description: "Explore Impressionist masterpieces at the stunning Musée d'Orsay housed in a former railway station.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Shakespeare & Company",
      description: "Browse the legendary English-language bookstore on the Left Bank, a cozy and romantic spot for book-loving couples.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
  ],

  dateIdeasByTime: [
    {
      title: "Morning Croissant Run",
      description: "Start your day at a traditional French bakery for fresh croissants and café au lait.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Afternoon Museum Date",
      description: "Explore world-class art at Musée d'Orsay or Centre Pompidou in the relaxed afternoon hours.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Eiffel Tower Sunset",
      description: "Watch the sun set behind the Eiffel Tower from the Trocadéro Gardens before the hourly sparkle show.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Late Night Seine Stroll",
      description: "Take a moonlit walk along the Seine, past the illuminated Notre-Dame and Pont Neuf.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
  ],

  perfectFor: [
    "Seine Cruises",
    "Fine Dining",
    "Art Lovers",
    "Wine Tasting",
    "Sunset Views",
    "Photoshoots",
    "Garden Walks",
    "Luxury Stays",
  ],

  faqData: [
    {
      question: "What are the most romantic places in Paris for couples?",
      answer:
        "The most romantic places in Paris for couples include the Eiffel Tower and Champ de Mars for picnics, Seine River for sunset cruises, Montmartre for artistic charm, Jardin du Luxembourg for garden walks, Pont Neuf for kissing traditions, and the hidden Passage des Panoramas for vintage Parisian atmosphere.",
    },
    {
      question: "What are some budget-friendly date ideas in Paris?",
      answer:
        "Budget-friendly date ideas in Paris include having a picnic with fresh baguette and cheese from a local market, exploring free museums on the first Sunday of the month, wandering through Montmartre, visiting Shakespeare & Company, and enjoying the view from the top of Galeries Lafayette's rooftop terrace.",
    },
    {
      question: "What are good evening date ideas in Paris?",
      answer:
        "Evening date ideas in Paris include a Seine river cruise at sunset, dinner in a traditional bistro in Le Marais, watching the Eiffel Tower sparkle on the hour, exploring Montmartre's evening artists' square, attending a concert at Sainte-Chapelle, and enjoying cocktails at a rooftop bar with views of the city.",
    },
    {
      question: "Where can I go for a luxury date in Paris?",
      answer:
        "For a luxury date in Paris, book dinner at Le Jules Verne inside the Eiffel Tower, enjoy a couple spa at The Ritz Paris, stay at Hôtel Plaza Athénée with its iconic flower-covered balcony, take a private helicopter tour over the city, or charter a private yacht for a Seine dinner cruise.",
    },
    {
      question: "What are the best proposal spots in Paris?",
      answer:
        "The most romantic proposal spots in Paris include the Eiffel Tower at sunset, the Love Lock Bridge (Pont des Arts), the Tuileries Garden, the Sacré-Cœur Basilica viewpoint, the Jardin du Luxembourg's Medici Fountain, and a private Seine dinner cruise with the city illuminated at night.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
    { name: "Date Ideas In Santorini", href: "/date-ideas/santorini" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
  ],
};

export default function ParisDateIdeasPage() {
  return <DateIdeasLocationPage data={parisData} />;
}