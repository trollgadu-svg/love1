import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import DateIdeasLocationPage, { LocationData } from "@/components/dateIdeas/DateIdeasLocationPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),
  title: optimizedTitle || "25 Best Date Ideas In Mumbai (2026) | LoveVerse",
  description:
    "From Marine Drive sunsets and luxury rooftop dinners to hidden cafés and romantic staycations, discover the most unforgettable date ideas in Mumbai for couples. Explore 25 curated romantic experiences in the city of dreams.",
  keywords: [
    "date ideas in mumbai",
    "romantic places in mumbai for couples",
    "mumbai date ideas",
    "romantic things to do in mumbai",
    "couple activities in mumbai",
    "mumbai romantic spots",
    "loveverse mumbai dates",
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
    canonical: "https://myloveverse.com/date-ideas/mumbai",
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
    title: "25 Best Date Ideas In Mumbai For Couples (2026)",
    description:
      "From Marine Drive sunsets and luxury rooftop dinners to hidden cafés and romantic staycations, discover the most unforgettable date ideas in Mumbai.",
    url: "https://myloveverse.com/date-ideas/mumbai",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Mumbai", "Date Ideas", "Romantic Places Mumbai", "Couple Activities Mumbai"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1590650516494-0c7e4a4dd67e?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Date Ideas In Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Date Ideas In Mumbai For Couples (2026)",
    description:
      "Explore romantic date ideas in Mumbai with beachside dining, Marine Drive walks, rooftop bars and luxury couple experiences.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?q=80&w=1800&auto=format&fit=crop",
        alt: "Date Ideas In Mumbai",
      },
    ],
  },
};

const mumbaiData: LocationData = {
  slug: "mumbai",
  city: "Mumbai",
  seoTitle: "25 Best Date Ideas In Mumbai For Couples (2026) | LoveVerse",
  seoDescription:
    "From Marine Drive sunsets and luxury rooftop dinners to hidden cafés and romantic staycations, discover the most unforgettable date ideas in Mumbai for couples.",
  heroTitle: "Best Date Ideas In Mumbai",
  heroText:
    "From Marine Drive sunsets and luxury rooftop dinners to hidden cafés and romantic staycations, discover the most unforgettable date ideas in Mumbai for couples.",
  heroImage:
    "https://images.unsplash.com/photo-1590650516494-0c7e4a4dd67e?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Date Ideas In Mumbai",
  editorIntro:
    "Mumbai, the city of dreams, is also one of India's most romantic destinations. From the iconic Marine Drive sunset walk and candlelit dinners overlooking the Arabian Sea to cozy Bandra cafés and luxurious staycations, Mumbai offers couples an incredible variety of date experiences. Whether you're looking for glamorous nights out in BKC or peaceful morning walks at the Gateway of India, our curated guide features 25 unforgettable date ideas in Mumbai that will help you create beautiful memories with your special someone in Maximum City.",

  topDateIdeas: [
    {
      title: "Marine Drive Sunset Walk",
      description: "Stroll along the Queen's Necklace as the sun sets over the Arabian Sea. One of Mumbai's most iconic romantic experiences.",
      image: "https://images.unsplash.com/photo-1563903530908-af12d6415a2b?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Bandra Seaface Date",
      description: "Enjoy a peaceful evening at Bandra Bandstand with the sea breeze and stunning skyline views. Perfect for quiet conversations.",
      image: "https://images.unsplash.com/photo-1590650516494-0c7e4a4dd67e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Luxury Dinner At BKC",
      description: "Experience fine dining at one of BKC's world-class restaurants with panoramic views and exquisite cuisine.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Gateway Of India Evening",
      description: "Visit the iconic Gateway with your partner, enjoy horse carriage rides and ferry trips to Elephanta Caves.",
      image: "https://images.unsplash.com/photo-1567157577861-959c1520e7c1?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Yacht Dinner Experience",
      description: "Book a private yacht dinner cruise along Mumbai's coastline for a truly luxurious and romantic evening on the water.",
      image: "https://images.unsplash.com/photo-1485735662985-b5c1133042f8?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Juhu Beach Sunset",
      description: "Walk hand-in-hand along Juhu Beach, enjoy street food, and watch the sunset paint the sky in golden hues.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Art Gallery Date",
      description: "Explore contemporary art at Jehangir Art Gallery or Kala Ghoda, followed by coffee at a nearby café.",
      image: "https://images.unsplash.com/photo-1492691527719-f9d1a23fb0e1?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Couple Spa Day",
      description: "Indulge in a luxury couple spa treatment at one of Mumbai's finest wellness retreats for ultimate relaxation.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Coffee Date In Bandra",
      description: "Explore Bandra's charming café culture with your partner. From specialty coffee houses to cute bakeries.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Romantic Staycation",
      description: "Book a luxury hotel room with sea views at The Taj or St. Regis for a memorable romantic getaway in the city.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
  ],

  luxuryExperiences: [
    {
      title: "Private Rooftop Dinner at The St. Regis",
      description: "Dine under the stars at one of Mumbai's highest rooftop restaurants with stunning 360-degree views of the city skyline and Arabian Sea.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Luxury Spa Day at The Oberoi",
      description: "Experience world-class couple spa treatments with ocean views, private steam rooms, and personalized wellness therapies.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Helicopter Ride Over Mumbai",
      description: "Take a private helicopter tour over Mumbai's coastline, witnessing the city from a breathtaking aerial perspective.",
      image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
  ],

  budgetDateIdeas: [
    {
      title: "Marine Drive Ice Cream Date",
      description: "Grab iconic ice cream from K. Rustom & Co. and enjoy it while walking along Marine Drive.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Crawford Market Browsing",
      description: "Explore the vibrant Crawford Market hand-in-hand, discovering fresh flowers, fruits, and unique finds.",
      image: "https://images.unsplash.com/photo-1517451330947-7809deb78f7e?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Kamala Nehru Park Picnic",
      description: "Pack a simple picnic and enjoy a relaxing afternoon at Kamala Nehru Park with views of the Hanging Gardens.",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
  ],

  dateIdeasByTime: [
    {
      title: "Sunrise Walk At Marine Drive",
      description: "Start your day with a peaceful sunrise walk along the Queen's Necklace.",
      image: "https://images.unsplash.com/photo-1563903530908-af12d6415a2b?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Afternoon Art & Coffee",
      description: "Visit Kala Ghoda's art galleries followed by specialty coffee at a heritage café.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Sunset At Bandstand",
      description: "Join couples at Bandra Bandstand for a romantic sunset with the sea breeze.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Late Night Rooftop Drinks",
      description: "End your evening with craft cocktails at a chic rooftop bar overlooking the city lights.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
  ],

  perfectFor: [
    "Sunset Walks",
    "Luxury Dining",
    "Café Hopping",
    "Beach Dates",
    "Art Lovers",
    "Staycations",
    "Nightlife",
    "Spa Retreats",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Mumbai for couples?",
      answer:
        "The most romantic places in Mumbai for couples include Marine Drive for sunset walks, Bandra Bandstand for sea-facing evenings, Gateway of India for heritage romance, Juhu Beach for relaxed vibes, and the luxury restaurants in BKC for fine dining experiences.",
    },
    {
      question: "What are some budget-friendly date ideas in Mumbai?",
      answer:
        "Budget-friendly date ideas in Mumbai include walking along Marine Drive with ice cream from K. Rustom, exploring Crawford Market, having a picnic at Kamala Nehru Park, visiting Chhatrapati Shivaji Maharaj Vastu Sangrahalaya museum, and enjoying street food at Juhu Beach.",
    },
    {
      question: "What are good monsoon date ideas in Mumbai?",
      answer:
        "Mumbai's monsoon offers unique date experiences: coffee dates at Bandra's cozy cafés, lunch at a sea-facing restaurant in Marine Drive, visiting the Prithvi Theatre for a play, couple spa day at a luxury hotel, or enjoying pakoras and chai at a rooftop café while watching the rain.",
    },
    {
      question: "Where can I go for a luxury date in Mumbai?",
      answer:
        "For a luxury date in Mumbai, book dinner at AER or By The Mekong in Worli, enjoy a couple spa at The Oberoi, take a private yacht cruise from Gateway of India, stay at The Taj Mahal Palace, or experience a helicopter tour over the city skyline.",
    },
    {
      question: "What are the best sunset date spots in Mumbai?",
      answer:
        "The best sunset date spots in Mumbai are Marine Drive (Queen's Necklace), Bandra Bandstand, Worli Seaface, Juhu Beach, and the rooftop bars at hotels like The St. Regis, Four Seasons, and The Taj with Arabian Sea views.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
  ],
};

export default function MumbaiDateIdeasPage() {
  return <DateIdeasLocationPage data={mumbaiData} />;
}