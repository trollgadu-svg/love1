import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import DateIdeasLocationPage, { LocationData } from "@/components/dateIdeas/DateIdeasLocationPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),
  title: optimizedTitle || "25 Romantic Date Ideas In Santorini (2026) | LoveVerse",
  description:
    "Whitewashed villages, cliffside sunsets and luxury suites create the perfect romantic escape in Santorini. Discover 25 curated romantic date ideas for couples.",
  keywords: [
    "romantic date ideas in santorini",
    "santorini date ideas for couples",
    "santorini sunset date",
    "romantic things to do in santorini",
    "greek island date ideas",
    "loveverse santorini dates",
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
    canonical: "https://myloveverse.com/date-ideas/santorini",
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
    title: "25 Romantic Date Ideas In Santorini For Couples (2026)",
    description:
      "Whitewashed villages, cliffside sunsets and luxury suites create the perfect romantic escape in Santorini. Discover 25 curated romantic date ideas for couples.",
    url: "https://myloveverse.com/date-ideas/santorini",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Santorini", "Greek Islands", "Romantic Date Ideas", "Oia Sunset"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic Date Ideas In Santorini",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas In Santorini (2026) | LoveVerse",
    description:
      "Whitewashed villages, cliffside sunsets and luxury suites create the perfect romantic escape in Santorini.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic Date Ideas In Santorini",
      },
    ],
  },
};

const santoriniData: LocationData = {
  slug: "santorini",
  city: "Santorini",
  seoTitle: "25 Romantic Date Ideas In Santorini For Couples (2026) | LoveVerse",
  seoDescription:
    "Whitewashed villages, cliffside sunsets and luxury suites create the perfect romantic escape in Santorini. Discover 25 curated romantic date ideas for couples.",
  heroTitle: "Romantic Date Ideas In Santorini",
  heroText:
    "Whitewashed villages, cliffside sunsets and luxury suites create the perfect romantic escape in Santorini.",
  heroImage:
    "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Date Ideas In Santorini",
  editorIntro:
    "Santorini is the crown jewel of the Greek Islands and one of the world's most iconic romantic destinations. With its iconic blue-domed churches, whitewashed villages clinging to dramatic cliffs, and legendary sunsets that paint the sky in shades of gold and pink, this volcanic island is a dream destination for couples. From watching the sunset in Oia from a private balcony and sailing on a catamaran around the caldera to wine tasting at ancient vineyards and staying in a luxurious cave suite carved into the cliffside, this curated guide features 25 unforgettable date ideas in Santorini that will create memories to last a lifetime.",

  topDateIdeas: [
    {
      title: "Oia Sunset",
      description: "Watch the world-famous Santorini sunset from Oia's historic castle ruins with your loved one by your side.",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Private Catamaran Cruise",
      description: "Sail around the Santorini caldera on a private catamaran, visiting hot springs and volcanic islands.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Wine Tasting",
      description: "Visit Santorini's renowned vineyards and taste distinctive volcanic wines like Assyrtiko and Vinsanto.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Cliffside Dinner",
      description: "Dine at a romantic cliffside restaurant in Oia or Fira with breathtaking caldera sunset views.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Luxury Cave Suite",
      description: "Stay in a luxurious cave suite carved into the cliff with a private infinity pool overlooking the Aegean Sea.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Couple Photoshoot",
      description: "Capture your love story with a professional photoshoot at Santorini's most stunning blue-domed locations.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Beach Date",
      description: "Visit Santorini's unique volcanic beaches like Red Beach, White Beach, or Perissa's black sand beach.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Volcano Tour",
      description: "Take a boat tour to Nea Kameni volcano and hike to the crater together for a unique adventure.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Infinity Pool Evening",
      description: "Enjoy sunset cocktails in your private infinity pool overlooking the caldera and the sparkling Aegean Sea.",
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Greek Cooking Class",
      description: "Learn to make traditional Greek dishes together in a hands-on cooking class overlooking the caldera.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
  ],

  luxuryExperiences: [
    {
      title: "Private Catamaran at Sunset",
      description: "Luxury catamaran charter with private chef, open bar, and front-row seats to the famous caldera sunset.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Suite at Canaves Oia Suites",
      description: "Ultra-luxury cave suite with private plunge pool, caldera views, and personalized butler service.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Private Wine Tour",
      description: "Exclusive wine tour of Santorini's best vineyards with a private sommelier and gourmet food pairings.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
  ],

  budgetDateIdeas: [
    {
      title: "Fira to Oia Hike",
      description: "Hike the scenic coastal trail from Fira to Oia together, passing through stunning blue-domed villages.",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Sunset at Skaros Rock",
      description: "Watch the sunset from Skaros Rock in Imerovigli, one of Santorini's best free viewpoints.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Pyrgos Village Explore",
      description: "Discover the charming and less-crowded village of Pyrgos with its winding alleys and castle ruins.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
  ],

  dateIdeasByTime: [
    {
      title: "Sunrise at Amoudi Bay",
      description: "Watch the sunrise over the caldera from the peaceful fishing port of Amoudi Bay.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Afternoon Wine Tour",
      description: "Visit Santorini's wine museums and vineyards in the golden afternoon light.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Oia Sunset Golden Hour",
      description: "Experience the legendary Oia sunset from the best viewpoints as the sky turns golden.",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Night in Fira Town",
      description: "Explore Fira's nightlife with cocktail bars and restaurants with caldera views under the stars.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
  ],

  perfectFor: [
    "Sunset Views",
    "Sailing Trips",
    "Wine Tasting",
    "Luxury Suites",
    "Beach Days",
    "Photoshoots",
    "Greek Cuisine",
    "Volcano Tours",
  ],

  faqData: [
    {
      question: "What are the most romantic places in Santorini for couples?",
      answer:
        "The most romantic places in Santorini for couples include Oia Castle for sunset, Fira's caldera-edge walking path, Imerovigli for luxury suites with infinity pools, Amoudi Bay for fresh seafood by the water, and the villages of Pyrgos and Megalochori for quiet romantic exploration away from crowds.",
    },
    {
      question: "What are some budget-friendly date ideas in Santorini?",
      answer:
        "Budget-friendly date ideas in Santorini include hiking the Fira to Oia coastal trail, watching sunset from Skaros Rock, exploring Pyrgos Village, visiting the Archaeological Museum of Thera, having a picnic with local cheese and tomatoes overlooking the caldera, and swimming at the volcanic beaches.",
    },
    {
      question: "What are good evening date ideas in Santorini?",
      answer:
        "Evening date ideas in Santorini include sunset cocktails at a cliffside bar in Oia or Fira, dinner at a traditional Greek taverna in Amoudi Bay, a sunset catamaran cruise with champagne, stargazing from your private infinity pool, and exploring Fira's boutique shops and bars at night.",
    },
    {
      question: "Where can I go for a luxury date in Santorini?",
      answer:
        "For a luxury date in Santorini, book a suite at Canaves Oia Suites or Grace Hotel, enjoy a private catamaran cruise around the caldera, dine at Selene restaurant in Pyrgos, take a private helicopter tour over the island, or book a couple spa treatment at Andronis Concept Wellness Resort.",
    },
    {
      question: "When is the best time to visit Santorini as a couple?",
      answer:
        "The best time to visit Santorini as a couple is from late April to early June and September to October when the weather is warm, crowds are smaller, and prices are more reasonable. July and August are peak season with the best weather but larger crowds and higher prices.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
  ],
};

export default function SantoriniDateIdeasPage() {
  return <DateIdeasLocationPage data={santoriniData} />;
}