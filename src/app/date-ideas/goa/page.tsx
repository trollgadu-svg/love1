import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import DateIdeasLocationPage, { LocationData } from "@/components/dateIdeas/DateIdeasLocationPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),
  title: optimizedTitle || "25 Best Date Ideas In Goa (2026) | LoveVerse",
  description:
    "From private beach dinners and luxury resorts to sunset cruises and hidden cafés, Goa is one of India's most romantic destinations. Discover 25 curated date ideas in Goa for couples.",
  keywords: [
    "date ideas in goa",
    "romantic places in goa for couples",
    "goa date ideas",
    "romantic things to do in goa",
    "couple activities in goa",
    "goa romantic spots",
    "loveverse goa dates",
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
    canonical: "https://myloveverse.com/date-ideas/goa",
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
    title: "25 Best Date Ideas In Goa For Couples (2026)",
    description:
      "From private beach dinners and luxury resorts to sunset cruises and hidden cafés, discover the most romantic date ideas in Goa for couples.",
    url: "https://myloveverse.com/date-ideas/goa",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Goa", "Date Ideas", "Romantic Places Goa", "Couple Activities Goa"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Date Ideas In Goa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Date Ideas In Goa (2026) | LoveVerse",
    description:
      "From private beach dinners and luxury resorts to sunset cruises and hidden cafés, discover the most romantic date ideas in Goa for couples.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop",
        alt: "Date Ideas In Goa",
      },
    ],
  },
};

const goaData: LocationData = {
  slug: "goa",
  city: "Goa",
  seoTitle: "25 Best Date Ideas In Goa For Couples (2026) | LoveVerse",
  seoDescription:
    "From private beach dinners and luxury resorts to sunset cruises and hidden cafés, Goa is one of India's most romantic destinations. Discover 25 curated date ideas in Goa for couples.",
  heroTitle: "Best Date Ideas In Goa",
  heroText:
    "From private beach dinners and luxury resorts to sunset cruises and hidden cafés, Goa is one of India's most romantic destinations for couples.",
  heroImage:
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Date Ideas In Goa",
  editorIntro:
    "Goa, with its sun-kissed beaches, swaying palm trees, and relaxed Portuguese-colonial charm, is undoubtedly one of India's most romantic destinations. From golden sunsets at Anjuna Beach and candlelit dinners on the sand at Candolim to luxurious resort stays in North Goa and peaceful beach shack breakfasts in South Goa, the state offers couples an idyllic escape. Whether you're cruising along the Mandovi River at sunset, exploring the historic streets of Old Goa, enjoying a couple spa day, or taking a day trip to the pristine Butterfly Beach, this curated guide features 25 unforgettable date ideas in Goa that will help you and your partner create beautiful beachside memories.",

  topDateIdeas: [
    {
      title: "Beach Sunset Date",
      description: "Watch the golden sunset over the Arabian Sea from Anjuna, Baga, or Palolem Beach with your loved one.",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Private Villa Stay",
      description: "Book a luxurious private villa with a pool in North or South Goa for the ultimate romantic retreat.",
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Luxury Resort Weekend",
      description: "Stay at a world-class beach resort with infinity pools, private beach access, and couple spa packages.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Sunset Cruise",
      description: "Sail on a romantic sunset cruise along the Mandovi River with live music, drinks, and stunning views.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Beach Shack Dinner",
      description: "Enjoy fresh seafood and chilled drinks at a charming beach shack with your toes in the sand.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Couple Spa Day",
      description: "Indulge in rejuvenating couple spa treatments using Ayurvedic therapies at a beachfront wellness retreat.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Old Goa Walk",
      description: "Explore the historic churches and architecture of Old Goa, including the magnificent Basilica of Bom Jesus.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Water Sports Date",
      description: "Enjoy thrilling water sports together like parasailing, jet skiing, and banana boat rides at Calangute Beach.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Island Picnic",
      description: "Take a boat to Butterfly Beach or Grande Island for a private picnic on pristine, secluded sands.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Candlelight Beach Dinner",
      description: "Book a private candlelight dinner setup on the beach with personalized menu and flower decorations.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
  ],

  luxuryExperiences: [
    {
      title: "Suite at W Goa",
      description: "Ultra-luxury beachfront suite at W Goa with private plunge pool, butler service, and world-class dining.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Private Candlelight Dinner",
      description: "Personalized beachfront dining experience with private chef, flower petals, and under-the-stars ambiance.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Luxury Yacht Charter",
      description: "Charter a private luxury yacht for a day exploring Goa's coastline, hidden beaches, and dolphins.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
  ],

  budgetDateIdeas: [
    {
      title: "Beach Hopping",
      description: "Explore Goa's beautiful beaches together - from popular Baga to serene Ashwem and quiet Kakolem.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Anjuna Flea Market",
      description: "Browse the iconic Wednesday Anjuna Flea Market hand-in-hand for unique souvenirs and bohemian finds.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Café Hopping in Assagao",
      description: "Explore Assagao's trendy cafés serving artisanal coffee, healthy bowls, and delicious baked treats.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
  ],

  dateIdeasByTime: [
    {
      title: "Sunrise At Palolem",
      description: "Watch the sunrise over Palolem's crescent-shaped beach from a kayak or beachside shack.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Afternoon Spa Retreat",
      description: "Enjoy a relaxing afternoon couple spa session at a beachfront Ayurvedic wellness center.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Sunset At Anjuna",
      description: "Experience the legendary Anjuna sunset with drum circles and a vibrant beachside atmosphere.",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Night At Tito's Lane",
      description: "Dance the night away at Goa's famous clubs and bars on Tito's Lane in Baga.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
  ],

  perfectFor: [
    "Beach Dates",
    "Sunset Views",
    "Water Sports",
    "Luxury Resorts",
    "Café Culture",
    "Spa Retreats",
    "Nightlife",
    "Island Trips",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Goa for couples?",
      answer:
        "The best romantic places in Goa for couples include Anjuna Beach for sunset drum circles, Palolem Beach for serene beauty, Candolim for luxury beach shacks, Assagao for charming cafés, Old Goa for heritage walks, and the secluded Butterfly Beach for private picnics away from crowds.",
    },
    {
      question: "What are some budget-friendly date ideas in Goa?",
      answer:
        "Budget-friendly date ideas in Goa include beach hopping across North and South Goa, exploring the Anjuna Flea Market, café hopping in Assagao, visiting Old Goa's churches, taking a spice plantation tour, walking through Fontainhas' colorful Latin Quarter, and enjoying street food at Mapusa Market.",
    },
    {
      question: "What are good evening date ideas in Goa?",
      answer:
        "Evening date ideas in Goa include sunset cruises on the Mandovi River, dinner at a beach shack in Candolim, cocktails at a beach club in Anjuna, attending a silent disco or trance party, enjoying live music at a beachside bar in Baga, and private candlelit dinners on the sand.",
    },
    {
      question: "Where can I go for a luxury date in Goa?",
      answer:
        "For a luxury date in Goa, book a suite at W Goa or Taj Fort Aguada, enjoy a private candlelight dinner on the beach, charter a luxury yacht from Panjim, dine at Bomra's or Jamun in Assagao, or experience a world-class couple spa at Alila Diwa or The Leela.",
    },
    {
      question: "Which part of Goa is best for couples - North or South?",
      answer:
        "North Goa is best for couples seeking vibrant nightlife, beach parties, bustling markets, and trendy cafés, while South Goa offers peaceful secluded beaches, luxury resorts, quiet sunsets, and a more relaxed romantic atmosphere. Many couples choose to split their stay between both regions.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
  ],
};

export default function GoaDateIdeasPage() {
  return <DateIdeasLocationPage data={goaData} />;
}