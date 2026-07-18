import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import DateIdeasLocationPage, { LocationData } from "@/components/dateIdeas/DateIdeasLocationPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),
  title: optimizedTitle || "25 Best Date Ideas In Hyderabad (2026) | LoveVerse",
  description:
    "Discover romantic date spots in Hyderabad from lakeside evenings and luxury dining to unforgettable couple experiences. Explore 25 curated date ideas in the City of Pearls.",
  keywords: [
    "date ideas in hyderabad",
    "romantic places in hyderabad for couples",
    "hyderabad date ideas",
    "romantic things to do in hyderabad",
    "couple activities in hyderabad",
    "hyderabad romantic spots",
    "loveverse hyderabad dates",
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
    canonical: "https://myloveverse.com/date-ideas/hyderabad",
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
    title: "25 Best Date Ideas In Hyderabad For Couples (2026)",
    description:
      "Discover romantic date spots in Hyderabad from lakeside evenings and luxury dining to unforgettable couple experiences.",
    url: "https://myloveverse.com/date-ideas/hyderabad",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Hyderabad", "Date Ideas", "Romantic Places Hyderabad", "Couple Activities Hyderabad"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Date Ideas In Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Date Ideas In Hyderabad (2026) | LoveVerse",
    description:
      "Discover romantic date ideas in Hyderabad with luxury dining, heritage walks, Hussain Sagar sunsets and memorable couple experiences.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
        alt: "Date Ideas In Hyderabad",
      },
    ],
  },
};

const hyderabadData: LocationData = {
  slug: "hyderabad",
  city: "Hyderabad",
  seoTitle: "25 Best Date Ideas In Hyderabad For Couples (2026) | LoveVerse",
  seoDescription:
    "Discover romantic date spots in Hyderabad from lakeside evenings and luxury dining to unforgettable couple experiences. Explore 25 curated date ideas in the City of Pearls.",
  heroTitle: "Best Date Ideas In Hyderabad",
  heroText:
    "Discover romantic date spots in Hyderabad from lakeside evenings and luxury dining to unforgettable couple experiences.",
  heroImage:
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Date Ideas In Hyderabad",
  editorIntro:
    "Hyderabad, the City of Pearls, blends rich history with modern romance like no other Indian city. From peaceful evenings at Hussain Sagar Lake and moonlit walks around the historic Charminar to luxury dining experiences in Banjara Hills and adventurous day trips to Ramoji Film City, the city offers couples a wonderfully diverse range of date options. Whether you're savoring authentic Hyderabadi biryani together, watching the sunset over Golconda Fort, or enjoying a couple spa day at a luxury resort, our curated guide features 25 unforgettable date ideas in Hyderabad that celebrate love in this magnificent city.",

  topDateIdeas: [
    {
      title: "Hussain Sagar Lake Date",
      description: "Enjoy a peaceful evening at Hussain Sagar Lake with a boat ride and stunning sunset views over the Buddha statue.",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Charminar Night Walk",
      description: "Explore the historic Charminar area at night with your partner, soaking in the vibrant bazaar atmosphere and street food.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Luxury Dinner At Banjara Hills",
      description: "Dine at Hyderabad's finest restaurants in Banjara Hills with exquisite cuisine and elegant ambiance.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Golconda Sunset",
      description: "Watch the sunset from Golconda Fort, followed by the spectacular light and sound show with your partner.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Boat Ride Date",
      description: "Take a romantic boat ride on Hussain Sagar or book a private dinner cruise on the lake for a magical evening.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Couple Spa Day",
      description: "Indulge in a luxury couple spa experience at one of Hyderabad's premium wellness retreats.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Coffee Date",
      description: "Explore Hyderabad's growing café culture in Jubilee Hills and Banjara Hills with specialty coffee and artisanal desserts.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Movie Night Experience",
      description: "Catch a movie at Hyderabad's luxurious multiplexes like AMB Cinemas or PVR with premium lounge seating.",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Resort Staycation",
      description: "Book a romantic weekend at a luxury resort on the outskirts of Hyderabad for a peaceful getaway.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Ramoji Film City Date",
      description: "Spend a fun-filled day at Ramoji Film City exploring themed gardens, shows, and attractions together.",
      image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
  ],

  luxuryExperiences: [
    {
      title: "Dinner at The Fisherman's Wharf",
      description: "A luxurious waterfront dining experience with Goan-Portuguese cuisine, live music, and romantic lakeside ambiance.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Luxury Spa at The Park Hyderabad",
      description: "World-class couple spa treatments with personalized therapies in a serene luxury hotel setting.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Private Yacht Dinner",
      description: "Experience a private yacht dinner cruise on Hussain Sagar with gourmet catering and stunning city lights.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
  ],

  budgetDateIdeas: [
    {
      title: "Charminar Street Food",
      description: "Explore the legendary street food around Charminar - from Irani chai to iconic Hyderabadi biryani.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Necklace Road Walk",
      description: "Enjoy a romantic walk along Necklace Road with Hussain Sagar Lake views and lush gardens.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Salar Jung Museum Visit",
      description: "Explore one of India's largest museums hand-in-hand, discovering art and artifacts from around the world.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
  ],

  dateIdeasByTime: [
    {
      title: "Morning Biryani Date",
      description: "Start your day with Hyderabad's famous biryani at a legendary restaurant like Paradise or Bawarchi.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Afternoon Museum Walk",
      description: "Explore the Salar Jung Museum or Chowmahalla Palace in the cool afternoon hours.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Golconda Sunset Show",
      description: "Watch the sunset from Golconda Fort followed by the famous light and sound show.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Late Night Café Hopping",
      description: "Visit Hyderabad's late-night cafés in Jubilee Hills for dessert and conversations under the stars.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
  ],

  perfectFor: [
    "Lakeside Dates",
    "Heritage Walks",
    "Luxury Dining",
    "Street Food",
    "Sunset Views",
    "Spa Retreats",
    "Movie Dates",
    "Staycations",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Hyderabad for couples?",
      answer:
        "The best romantic places in Hyderabad for couples include Hussain Sagar Lake for lakeside evenings, Golconda Fort for sunset views and historical romance, Charminar for vibrant night walks, Banjara Hills for luxury dining, and Necklace Road for peaceful strolls by the water.",
    },
    {
      question: "What are some budget-friendly date ideas in Hyderabad?",
      answer:
        "Budget-friendly date ideas in Hyderabad include exploring Charminar's street food scene, walking along Necklace Road, visiting Salar Jung Museum, enjoying Irani chai at a traditional café, picnicking at Lumbini Park, and watching the sunset from Golconda Fort.",
    },
    {
      question: "What are good evening date ideas in Hyderabad?",
      answer:
        "Evening date ideas in Hyderabad include dinner cruises on Hussain Sagar, dining at rooftop restaurants in Banjara Hills, exploring the illuminated Charminar area, catching a movie at AMB Cinemas, and enjoying live music at Hard Rock Cafe or The Park's nightlife.",
    },
    {
      question: "Where can I go for a luxury date in Hyderabad?",
      answer:
        "For a luxury date in Hyderabad, book dinner at The Fisherman's Wharf or Jewels of The Park, enjoy a couple spa at The Park or ITC Kohenur, take a private yacht cruise on Hussain Sagar, or stay at the luxurious Taj Falaknuma Palace for an unforgettable experience.",
    },
    {
      question: "What are the best café dates in Hyderabad?",
      answer:
        "The best café dates in Hyderabad include Roast24 in Jubilee Hills for specialty coffee, Conçu in Banjara Hills for artisanal desserts, The Coffee Cup for cozy vibes, Autumn Leaf Café for a garden setting, and The Chocolate Room for sweet indulgence.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
  ],
};

export default function HyderabadDateIdeasPage() {
  return <DateIdeasLocationPage data={hyderabadData} />;
}