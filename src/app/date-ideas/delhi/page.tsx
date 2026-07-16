import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import DateIdeasLocationPage, { LocationData } from "@/components/dateIdeas/DateIdeasLocationPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),
  title: optimizedTitle || "25 Best Date Ideas In Delhi (2026) | LoveVerse",
  description:
    "Explore romantic places in Delhi with luxury restaurants, heritage walks, rooftop evenings and unforgettable date experiences. Discover 25 curated date ideas in India's capital.",
  keywords: [
    "date ideas in delhi",
    "romantic places in delhi for couples",
    "delhi date ideas",
    "romantic things to do in delhi",
    "couple activities in delhi",
    "delhi romantic spots",
    "loveverse delhi dates",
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
    canonical: "https://myloveverse.com/date-ideas/delhi",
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
    title: "25 Best Date Ideas In Delhi For Couples (2026)",
    description:
      "Explore romantic places in Delhi with luxury restaurants, heritage walks, rooftop evenings and unforgettable date experiences.",
    url: "https://myloveverse.com/date-ideas/delhi",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Delhi", "Date Ideas", "Romantic Places Delhi", "Couple Activities Delhi"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Date Ideas In Delhi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Date Ideas In Delhi For Couples (2026)",
    description:
      "Explore romantic places in Delhi with luxury restaurants, heritage walks, rooftop evenings and unforgettable date experiences.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1800&auto=format&fit=crop",
        alt: "Date Ideas In Delhi",
      },
    ],
  },
};

const delhiData: LocationData = {
  slug: "delhi",
  city: "Delhi",
  seoTitle: "25 Best Date Ideas In Delhi For Couples (2026) | LoveVerse",
  seoDescription:
    "Explore romantic places in Delhi with luxury restaurants, heritage walks, rooftop evenings and unforgettable date experiences. Discover 25 curated date ideas in India's capital.",
  heroTitle: "Best Date Ideas In Delhi",
  heroText:
    "Explore romantic places in Delhi with luxury restaurants, heritage walks, rooftop evenings and unforgettable date experiences.",
  heroImage:
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Date Ideas In Delhi",
  editorIntro:
    "Delhi, India's magnificent capital, is a city of contrasts where centuries-old heritage meets modern romance. From evening strolls around India Gate and peaceful walks through Lodhi Garden's historical tombs to luxury dining at Connaught Place's finest restaurants and rooftop bars with stunning city views, Delhi offers couples an incredible range of date experiences. Whether you're exploring the vibrant streets of Old Delhi, enjoying a couple spa day at a world-class hotel, or watching a play at the Kamani Auditorium, our curated guide features 25 unforgettable date ideas in Delhi that will help you and your partner create magical memories in this historic city.",

  topDateIdeas: [
    {
      title: "India Gate Evening",
      description: "Enjoy a romantic evening at India Gate with lush lawns, street food, and the beautifully illuminated arch at night.",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Lodhi Garden Date",
      description: "Stroll hand-in-hand through Lodhi Garden's historical tombs, flowering trees, and peaceful walking paths.",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Luxury Dinner",
      description: "Experience fine dining at Delhi's premier restaurants in Connaught Place, Khan Market, or Aerocity.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Rooftop Date Night",
      description: "Dine under the stars at one of Delhi's chic rooftop bars and restaurants with panoramic city views.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Couple Spa Day",
      description: "Indulge in world-class couple spa treatments at Delhi's luxury hotels like The Imperial or The Oberoi.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Heritage Walk",
      description: "Explore Delhi's rich history together with guided heritage walks through Mehrauli or Shahjahanabad.",
      image: "https://images.unsplash.com/photo-1492691527719-f9d1a23fb0e1?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Coffee Date",
      description: "Visit Delhi's vibrant café scene in Hauz Khas Village or Khan Market for specialty coffee and great conversations.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Weekend Resort",
      description: "Escape the city with a romantic weekend at a luxury resort on Delhi's outskirts like Neemrana or Heritage Village.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Art Gallery Visit",
      description: "Explore contemporary art together at Delhi's galleries like the National Gallery of Modern Art.",
      image: "https://images.unsplash.com/photo-1492691527719-f9d1a23fb0e1?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Romantic Picnic",
      description: "Pack a picnic and spend a relaxing afternoon at the serene Garden of Five Senses or Sanjay Van.",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
  ],

  luxuryExperiences: [
    {
      title: "Dinner at Bukhara - ITC Maurya",
      description: "Experience one of the world's best restaurants with legendary North-West Frontier cuisine and royal ambiance.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Luxury Spa at The Imperial",
      description: "World-class couple spa treatments with colonial-era elegance and personalized wellness therapies.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Private Dinner at The Oberoi",
      description: "Dine with a view of the Delhi Golf Course and Qutub Minar at one of the city's most luxurious hotels.",
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
  ],

  budgetDateIdeas: [
    {
      title: "India Gate Picnic",
      description: "Enjoy an inexpensive evening at India Gate with street food like golgappa and chuski from nearby vendors.",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Hauz Khas Village Walk",
      description: "Explore the bohemian Hauz Khas Village with its lakeside park, art galleries, and affordable cafés.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Chandni Chowk Food Tour",
      description: "Embark on a culinary adventure through Chandni Chowk's legendary street food scene together.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
  ],

  dateIdeasByTime: [
    {
      title: "Morning Walk At Lodhi Garden",
      description: "Start your day with a peaceful morning walk through Lodhi Garden's serene pathways.",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Afternoon Museum Date",
      description: "Explore the National Museum or National Gallery of Modern Art in the afternoon.",
      image: "https://images.unsplash.com/photo-1492691527719-f9d1a23fb0e1?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Sunset At Hauz Khas",
      description: "Watch the sunset over Hauz Khas Lake from the Deer Park with your partner.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Night At Connaught Place",
      description: "Dine and drink at CP's iconic restaurants and bars with the colonnaded architecture lit up at night.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
  ],

  perfectFor: [
    "Heritage Walks",
    "Rooftop Dining",
    "Park Dates",
    "Fine Dining",
    "Art Lovers",
    "Food Tours",
    "Nightlife",
    "Staycations",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Delhi for couples?",
      answer:
        "The most romantic places in Delhi for couples include India Gate for evening strolls, Lodhi Garden for peaceful walks, Hauz Khas Village for bohemian vibes and lake views, Connaught Place for dining, and the luxury hotels in Aerocity for fine dining experiences.",
    },
    {
      question: "What are some budget-friendly date ideas in Delhi?",
      answer:
        "Budget-friendly date ideas in Delhi include picnicking at India Gate, exploring Hauz Khas Village, going on a Chandni Chowk food tour, visiting the National Museum, walking through Sunder Nursery, and enjoying sunset at the Garden of Five Senses.",
    },
    {
      question: "What are good evening date ideas in Delhi?",
      answer:
        "Evening date ideas in Delhi include dinner at a rooftop restaurant in Connaught Place, drinks at The Piano Man jazz club, a play at Kamani Auditorium or Shri Ram Centre, dinner cruise on the Delhi Haat or Dilli Haat, and night walks through Lodhi Garden.",
    },
    {
      question: "Where can I go for a luxury date in Delhi?",
      answer:
        "For a luxury date in Delhi, book dinner at Bukhara (ITC Maurya) or Indian Accent, enjoy a couple spa at The Imperial or The Oberoi, stay at The Lodhi for a boutique luxury experience, or dine at The Three Sixty Degrees for revolving restaurant views.",
    },
    {
      question: "What are best winter date ideas in Delhi?",
      answer:
        "Winter date ideas in Delhi include picnics at Lodhi Garden, enjoying Delhi's iconic winter street food at Dilli Haat, visiting the Qutub Minar on a sunny afternoon, taking a heritage walk through Mehrauli Archaeological Park, and enjoying rooftop dining under the clear winter sky.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
  ],
};

export default function DelhiDateIdeasPage() {
  return <DateIdeasLocationPage data={delhiData} />;
}