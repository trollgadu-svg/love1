import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import DateIdeasLocationPage, { LocationData } from "@/components/dateIdeas/DateIdeasLocationPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),
  title: optimizedTitle || "25 Romantic Date Ideas In Bali (2026) | LoveVerse",
  description:
    "Private villas, tropical sunsets and unforgettable island experiences make Bali one of the world's most romantic destinations. Discover 25 curated romantic date ideas in Bali for couples.",
  keywords: [
    "romantic date ideas in bali",
    "bali date ideas for couples",
    "romantic things to do in bali",
    "bali sunset date",
    "ubud romantic experiences",
    "loveverse bali dates",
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
    canonical: "https://myloveverse.com/date-ideas/bali",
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
    title: "25 Romantic Date Ideas In Bali For Couples (2026)",
    description:
      "Private villas, tropical sunsets and unforgettable island experiences make Bali one of the world's most romantic destinations. Discover 25 curated romantic date ideas in Bali for couples.",
    url: "https://myloveverse.com/date-ideas/bali",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Bali", "Indonesia", "Romantic Date Ideas", "Ubud", "Seminyak"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Romantic Date Ideas In Bali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Romantic Date Ideas In Bali For Couples (2026)",
    description:
      "Private villas, tropical sunsets and unforgettable island experiences make Bali one of the world's most romantic destinations.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
        alt: "Romantic Date Ideas In Bali",
      },
    ],
  },
};

const baliData: LocationData = {
  slug: "bali",
  city: "Bali",
  seoTitle: "25 Romantic Date Ideas In Bali For Couples (2026) | LoveVerse",
  seoDescription:
    "Private villas, tropical sunsets and unforgettable island experiences make Bali one of the world's most romantic destinations. Discover 25 curated romantic date ideas in Bali for couples.",
  heroTitle: "Romantic Date Ideas In Bali",
  heroText:
    "Private villas, tropical sunsets and unforgettable island experiences make Bali one of the world's most romantic destinations.",
  heroImage:
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Date Ideas In Bali",
  editorIntro:
    "Bali, the Island of the Gods, is a tropical paradise that has captivated couples for generations. From private pool villas surrounded by lush rice terraces in Ubud and romantic beachfront dinners in Seminyak to breathtaking sunset views at Uluwatu's cliffside temples and rejuvenating couple spa experiences using ancient Balinese traditions, Bali offers an unparalleled romantic escape. Whether you're enjoying a floating breakfast in your private pool, exploring hidden waterfalls together, or sailing into the sunset on a private cruise, this curated guide features 25 unforgettable date ideas in Bali that will make your romantic island getaway absolutely magical.",

  topDateIdeas: [
    {
      title: "Private Pool Villa",
      description: "Stay in a luxurious private pool villa surrounded by tropical gardens for the ultimate romantic escape.",
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Floating Breakfast",
      description: "Enjoy a picture-perfect floating breakfast in your private pool, a quintessential Bali romantic experience.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Beach Dinner",
      description: "Dine on the sand with your toes in the water at a romantic beachfront restaurant in Seminyak or Jimbaran.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Temple Sunset",
      description: "Watch the sunset from Uluwatu Temple perched on a cliff, followed by traditional Kecak fire dance performance.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Couple Spa",
      description: "Experience world-renowned Balinese couple spa treatments with flower baths and traditional massage therapies.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Waterfall Adventure",
      description: "Visit hidden waterfalls like Tegenungan or Sekumpul with your partner for a refreshing tropical adventure.",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Rice Terrace Walk",
      description: "Stroll through the emerald-green Tegallalang Rice Terraces hand-in-hand, a UNESCO World Heritage site.",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Luxury Resort Stay",
      description: "Book a luxury resort in Ubud or Seminyak with infinity pools overlooking jungles or the ocean.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Sunset Cruise",
      description: "Sail into the Bali sunset on a private catamaran with champagne, canapés, and live music.",
      image: "https://images.unsplash.com/photo-1485735662985-b5c1133042f8?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Island Hopping",
      description: "Explore the nearby islands of Nusa Penida or the Gili Islands for pristine beaches and snorkeling adventures.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
  ],

  luxuryExperiences: [
    {
      title: "Private Villa with Butler",
      description: "Ultra-luxury villa experience with private butler, infinity pool, and personalized dining under the stars.",
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Couple Spa at Fivelements",
      description: "Award-winning holistic couple spa retreat in Ubud with Ayurvedic treatments and river-view therapy rooms.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Private Yacht Charter",
      description: "Charter a luxury yacht for a private day trip exploring Bali's coastline, snorkeling spots, and hidden beaches.",
      image: "https://images.unsplash.com/photo-1485735662985-b5c1133042f8?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
  ],

  budgetDateIdeas: [
    {
      title: "Ubud Market Browsing",
      description: "Explore the vibrant Ubud Art Market hand-in-hand, discovering handmade crafts, batik, and souvenirs.",
      image: "https://images.unsplash.com/photo-1517451330947-7809deb78f7e?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Beach Day at Seminyak",
      description: "Spend a relaxing day at Seminyak Beach with sunbeds, coconut water, and stunning ocean views.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Temple Tour",
      description: "Visit Bali's beautiful temples like Tanah Lot and Uluwatu together, a cultural and spiritual experience.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
  ],

  dateIdeasByTime: [
    {
      title: "Sunrise at Mount Batur",
      description: "Hike Mount Batur together for sunrise and watch the sun rise over the clouds and Lake Batur.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Afternoon Rice Terrace Walk",
      description: "Explore the Tegallalang Rice Terraces in the golden afternoon light for stunning photos.",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Uluwatu Sunset",
      description: "Watch the legendary Bali sunset from Uluwatu Temple with its dramatic cliffside setting.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Seminyak Nightlife",
      description: "Enjoy Bali's vibrant nightlife with beach clubs, live music, and cocktails by the ocean.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
  ],

  perfectFor: [
    "Beach Dates",
    "Private Villas",
    "Sunset Views",
    "Spa Retreats",
    "Waterfall Tours",
    "Island Hopping",
    "Cultural Tours",
    "Luxury Stays",
  ],

  faqData: [
    {
      question: "What are the most romantic places in Bali for couples?",
      answer:
        "The most romantic places in Bali for couples include Ubud for jungle romance and rice terraces, Seminyak for sunset beach clubs and fine dining, Uluwatu for cliffside temple sunsets, Jimbaran Bay for beachfront seafood dinners, and Nusa Dua for luxury resort stays with pristine beaches.",
    },
    {
      question: "What are some budget-friendly date ideas in Bali?",
      answer:
        "Budget-friendly date ideas in Bali include exploring Ubud Art Market, visiting temples like Tanah Lot and Uluwatu, having a beach day at Seminyak or Sanur, hiking Mount Batur for sunrise, exploring the Tegallalang Rice Terraces, and enjoying affordable traditional Balinese massage together.",
    },
    {
      question: "What are good evening date ideas in Bali?",
      answer:
        "Evening date ideas in Bali include dinner at a Jimbaran Bay seafood restaurant with your feet in the sand, sunset cocktails at La Plancha or Rock Bar in Uluwatu, attending a traditional Kecak dance at Uluwatu Temple, beach club evenings in Seminyak, and private dinner in a rice terrace in Ubud.",
    },
    {
      question: "Where can I go for a luxury date in Bali?",
      answer:
        "For a luxury date in Bali, book a private pool villa at Hanging Gardens Ubud or Bulgari Resort, enjoy a couple spa at Fivelements or Spa Ubud, take a private yacht charter from Benoa Harbour, dine at Mozaic Ubud or Métis Restaurant, or stay at an ultra-luxury resort in Nusa Dua.",
    },
    {
      question: "What are best sunrise activities for couples in Bali?",
      answer:
        "The best sunrise activities for couples in Bali include hiking Mount Batur to watch the sunrise from the volcano summit, sunrise photography at the Tegallalang Rice Terraces, morning yoga sessions in Ubud, a sunrise dolphin tour at Lovina Beach, and early morning temple visits before the crowds arrive.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Santorini", href: "/date-ideas/santorini" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
  ],
};

export default function BaliDateIdeasPage() {
  return <DateIdeasLocationPage data={baliData} />;
}